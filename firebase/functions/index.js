'use strict';
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {onSchedule}=require('firebase-functions/v2/scheduler');
const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getDatabase}=require('firebase-admin/database');
const {cleanup}=require('./cleanup.cjs');
initializeApp({databaseURL:'https://play2gether-c4e05-default-rtdb.europe-west1.firebasedatabase.app'});
const options={region:'europe-west1',timeoutSeconds:120,memory:'256MiB'};
exports.deleteOwnAccount=onCall(options,async request=>{
  if(!request.auth)throw new HttpsError('unauthenticated','Bitte anmelden.');
  const uid=request.auth.uid;
  if(Date.now()/1000-Number(request.auth.token.auth_time||0)>300)throw new HttpsError('failed-precondition','Bitte das aktuelle Passwort erneut bestätigen.');
  const db=getDatabase(),auth=getAuth();
  // The UID comes exclusively from the verified token, never from request.data.
  // Temporary lock prevents other sessions and other players recreating deleted data.
  await db.ref('deletionLocks/'+uid).set(Date.now()+2*60*60*1000);
  try{
    await db.ref().transaction(data=>cleanup(data||{},uid));
    try{await auth.deleteUser(uid)}catch(e){if(e.code!=='auth/user-not-found')throw e}
    return {deleted:true};
  }catch(e){
    // Keep lock so a retry cannot resurrect data. Scheduled job completes cleanup.
    console.error('Account cleanup failed:',e.code||'unknown');
    throw new HttpsError('internal','Löschung noch nicht abgeschlossen. Bitte erneut versuchen.');
  }
});
exports.finishAccountDeletion=onSchedule({...options,schedule:'every 60 minutes'},async()=>{
  const db=getDatabase(),auth=getAuth();
  const locks=(await db.ref('deletionLocks').get()).val()||{};
  for(const [uid,expiry] of Object.entries(locks)){
    if(expiry>Date.now())continue;
    // Retry failed auth deletion before removing the temporary lock.
    let existed=false;
    try{await auth.getUser(uid);existed=true}catch(e){if(e.code!=='auth/user-not-found')throw e}
    if(existed){
      await auth.deleteUser(uid);
      // Tokens issued during a failed deletion must expire before lifting the lock.
      await db.ref('deletionLocks/'+uid).set(Date.now()+2*60*60*1000);
      continue;
    }
    await db.ref().transaction(data=>{
      if(!data)return data;
      cleanup(data,uid);
      if(data.deletionLocks)delete data.deletionLocks[uid];
      return data;
    });
  }
});

Object.assign(exports,require('./push'));

const matchResults=require('./match-results.cjs');
exports.confirmMatchResult=onCall({...options,timeoutSeconds:20},async request=>{
 if(!request.auth)throw new HttpsError('unauthenticated','Bitte anmelden.');
 const input=request.data,uid=request.auth.uid,db=getDatabase(),now=Date.now();
 if(!input||typeof input.mid!=='string'||!/^[A-Za-z0-9_-]{20,128}$/.test(input.mid))throw new HttpsError('invalid-argument','Ungültiges Match.');
 const match=(await db.ref('matches/'+input.mid).get()).val();
 const claim=matchResults.validateSubmission(input,uid,match,now);
 if(!claim)throw new HttpsError('failed-precondition','Match nicht mehr aktiv oder Ergebnis ungültig.');
 const valid=async()=>{const checks=await Promise.all([db.ref('users/'+claim.host+'/name').get(),db.ref('users/'+claim.guest+'/name').get(),db.ref('deletionLocks/'+claim.host).get(),db.ref('deletionLocks/'+claim.guest).get(),db.ref('friends/'+claim.host+'/'+claim.guest).get(),db.ref('friends/'+claim.guest+'/'+claim.host).get(),db.ref('blocked/'+claim.host+'/'+claim.guest).get(),db.ref('blocked/'+claim.guest+'/'+claim.host).get()]);return checks[0].exists()&&checks[1].exists()&&!checks[2].exists()&&!checks[3].exists()&&checks[4].exists()&&checks[5].exists()&&!checks[6].exists()&&!checks[7].exists()};
 if(!await valid())throw new HttpsError('permission-denied','Keine gültige Match-Berechtigung.');
 const ref=db.ref('confirmedMatches/'+claim.mid);
 const tx=await ref.transaction(current=>matchResults.reduceClaims(current,claim,now));
 if(!tx.committed)throw new HttpsError('failed-precondition','Ergebnis wurde bereits anders gemeldet oder ist abgelaufen.');
 const row=tx.snapshot.val()?.rounds?.[String(claim.round)];
 const entries=matchResults.receipts(claim,row);
 if(!entries)return {status:row?.host!==undefined&&row?.guest!==undefined?'disputed':'pending'};
 if(!await valid())throw new HttpsError('permission-denied','Match-Berechtigung nicht mehr gültig.');
 // Stable receipt paths make retries idempotent and both accounts are updated atomically.
 await db.ref().update(entries);
 return {status:'confirmed'};
});
exports.expireConfirmedMatches=onSchedule({...options,schedule:'every 60 minutes'},async()=>{
 const db=getDatabase(),snap=await db.ref('confirmedMatches').orderByChild('expiresAt').endAt(Date.now()).limitToFirst(500).get(),updates={};
 snap.forEach(child=>{updates['confirmedMatches/'+child.key]=null});
 if(Object.keys(updates).length)await db.ref().update(updates);
});
