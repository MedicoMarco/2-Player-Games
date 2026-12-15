'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const d=fs.readFileSync('app/dashboard.js','utf8');
const code=d.slice(d.indexOf('const prestigeBanners='),d.indexOf('function profileXpPanel('));
const p=vm.runInNewContext(code+';({prestigeBanners,xpForAchievements,xpLevel,bannerAvailable})',{ACI:Object.fromEntries(Array.from({length:60},(_,i)=>[i,1])),profileBanners:{linen:'Leinen'}});
assert.equal(Object.keys(p.prestigeBanners).length,20);
assert.equal(p.xpForAchievements(0),0);assert.equal(p.xpForAchievements(3),300);assert.equal(p.xpForAchievements(-1),0);assert.equal(p.xpForAchievements(NaN),0);assert.equal(p.xpForAchievements(1000),6000);
assert.equal(p.xpLevel(0),1);assert.equal(p.xpLevel(2),2);
const rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules.users.$uid.profileCard.banner['.validate'];
assert.equal(fs.readFileSync('firebase/database.rules.json','utf8'),fs.readFileSync('firebase/database.rules.copy.txt','utf8'));
const css=fs.readFileSync('app/dashboard.css','utf8');
for(const [id,b] of Object.entries(p.prestigeBanners)){
 assert.equal(p.bannerAvailable(id,b.need-1),false);assert.equal(p.bannerAvailable(id,b.need),true);
 assert.ok(css.includes('[data-banner='+id+']'));assert.ok(rules.includes("newData.val() === '"+id+"' && root.child('users').child($uid).child('profileStats').child('achievements').val() >= "+b.need));
}
assert.equal(p.bannerAvailable('linen',0),true);assert.equal(p.bannerAvailable('unknown',100),false);
console.log('XP, all 20 banner thresholds, CSS and matching rules passed.');
