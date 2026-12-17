// Shared, server-only community trend. Never return individual play histories.
const TREND_DAY=86400000, TREND_TTL=60000;
const TREND_GAMES=new Set('tennis pong hockey snakes sumo ttt react tug curling blocks target spot spinner clash memory sudoku chess pool mini micro ice racing bball elf kicker volley fabrik ludo nereid maumau poker blackjack kristall tdefense solitaire quiz robotforge pulsecircuit superbowling viergewinnt schiffeversenken driftduell garagerepublic precisionparking puzzleatlas trafficcontrol werwolf'.split(' '));
export function scoreTrend(users,now){
 const today=Math.floor(now/TREND_DAY),scores=new Map();
 for(const user of Object.values(users||{})){
  const latest=new Map();
  for(const [date,entries] of Object.entries(user?.recentPlaytime||{})){
   if(!/^\d{5}$/.test(date))continue;
   const age=today-Number(date);
   if(age<0||age>6||!entries||typeof entries!=='object')continue;
   const weight=2**(-age/2);
   for(const [game,seconds] of Object.entries(entries)){
    if(!TREND_GAMES.has(game)||!Number.isSafeInteger(seconds)||seconds<=0||seconds>86400)continue;
    // Cap one account's daily influence, not its stored playtime.
    const current=scores.get(game)||{game,score:0,seconds:0,players:0};
    current.score+=Math.min(seconds,21600)/60*weight;
    current.seconds+=seconds;
    scores.set(game,current);
    latest.set(game,Math.min(latest.get(game)??Infinity,age));
   }
  }
  for(const [game,age] of latest){
   const current=scores.get(game);
   current.players++;
   current.score+=2*2**(-age/2);
  }
 }
 return [...scores.values()].sort((a,b)=>b.score-a.score||b.seconds-a.seconds||(a.game<b.game?-1:a.game>b.game?1:0));
}
let trendInFlight=null;
const trendPath='globalTrendV1';
function usableTrend(value){return value&&Number.isSafeInteger(value.updatedAt)&&value.updatedAt>0&&(value.game===null||TREND_GAMES.has(value.game));}
export async function refreshTrendSnapshot(db,now=Date.now()){
 const current=await db(trendPath,'GET',undefined,{'X-Firebase-ETag':'true'});
 const old=usableTrend(current.value)?current.value:null;
 if(old&&now-old.updatedAt<TREND_TTL)return old;
 try{
  // Existing data is stored per account. Aggregate on the server, never in the browser.
  const users=(await db('users')).value;
  const winner=scoreTrend(users,now)[0];
  const next={game:winner?.game??old?.game??null,updatedAt:now,measured:!!winner};
  // All server instances publish one common snapshot; a concurrent winner is reused.
  const saved=await db(trendPath,'PUT',next,{'If-Match':current.etag??'null_etag'});
  if(saved.ok)return next;
  const shared=(await db(trendPath)).value;
  if(usableTrend(shared))return shared;
  throw Error('Trend snapshot conflict');
 }catch(error){if(old)return old;throw error;}
}
export async function trendResponse(getDb){
 const headers={'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Cache-Control':'public, max-age=15'};
 try{
  if(!trendInFlight)trendInFlight=Promise.resolve().then(getDb).then(db=>refreshTrendSnapshot(db)).finally(()=>{trendInFlight=null});
  const snapshot=await trendInFlight;
  return new Response(JSON.stringify({game:snapshot.game,updatedAt:snapshot.updatedAt,measured:snapshot.measured===true}),{headers});
 }catch(_){
  return new Response(JSON.stringify({error:'Trend unavailable'}),{status:503,headers:{...headers,'Cache-Control':'no-store'}});
 }
}
