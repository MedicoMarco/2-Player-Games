'use strict';
window.WW_API='https://2-player-games.pages.dev/api/werwolf/';
if(location.origin==='https://2-player-games.pages.dev')window.WW_API='/api/werwolf/';
// Uses the same username mapping as Play2Gether. Passwords go to Firebase only.
window.WWAccount={enabled:false,user:null,auth:null,async init(){
 const config=await this.readResponse(await fetch(window.WW_API+'config',{cache:'no-store'}));
 this.enabled=!!config.account;
 if(!this.enabled)throw Error('Online-Server nicht verfügbar.');
 try{const bridge=window.parent!==window&&window.parent.WerwolfView?.account?.(window);if(bridge){this.embedded=true;this.bridge=bridge;const user=bridge.user();if(user){this.user=user;return;}throw Error('Bitte melde dich zuerst bei Play2Gether an.');}}catch(e){if(this.embedded)throw e;}
 if(!window.isSecureContext)throw Error('Für Konten ist HTTPS erforderlich.');
 const load=src=>new Promise((resolve,reject)=>{let script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=()=>reject(Error('Firebase konnte nicht geladen werden.'));document.head.append(script)});
 const base='https://www.gstatic.com/firebasejs/10.12.2/';
 await load(base+'firebase-app-compat.js');await load(base+'firebase-auth-compat.js');
 firebase.initializeApp({apiKey:'AIzaSyAxc-cOxcn5cz18KVpnmby3znZgkTGQ8oc',authDomain:'play2gether-c4e05.firebaseapp.com',projectId:'play2gether-c4e05',appId:'1:793044718330:web:78d2fa5447245265e06f43'},'werwolf-preview');
 this.auth=firebase.app('werwolf-preview').auth();
 await new Promise((resolve,reject)=>{let unsubscribe=this.auth.onAuthStateChanged(u=>{this.user=u;unsubscribe();resolve()},reject)});
},async readResponse(res){
 const unavailable=()=>Error('Werwolf-Server nicht erreichbar. Bitte versuche es später erneut (HTTP '+res.status+').');
 if(!/^application\/json(?:\s*;|$)/i.test(res.headers.get('Content-Type')||''))throw unavailable();
 let data;try{data=await res.json();}catch{throw unavailable();}
 if(!data||typeof data!=='object'||Array.isArray(data))throw unavailable();
 if(!res.ok){if(typeof data.error!=='string')throw unavailable();throw Object.assign(Error(data.error),{status:res.status});}
 return data;
},async login(name,password){let c=await this.auth.signInWithEmailAndPassword(name.trim().toLowerCase()+'@spieler.2pg.invalid',password);this.user=c.user;},async logout(){await this.auth.signOut();this.user=null;},async token(){if(this.bridge){const u=this.bridge.user();if(!u||u.uid!==this.user?.uid)throw Error('Konto gewechselt. Bitte öffne Werwolf erneut.');return this.bridge.token();}if(!this.user)throw Error('Bitte anmelden.');return this.user.getIdToken();},name(){return this.user?.name||this.user?.email?.split('@')[0]||''}};
