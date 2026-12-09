var uh=0,Il=1,dh=2;var Pl=1,fh=2,Rn=3,kn=0,Gt=1,Pt=2,Xn=0,Ti=1,Dl=2,Ll=3,Ul=4,ph=5,oi=100,mh=101,gh=102,_h=103,xh=104,vh=200,yh=201,Mh=202,Sh=203,ma=204,ga=205,bh=206,wh=207,Eh=208,Th=209,Ah=210,Rh=211,Ch=212,Ih=213,Ph=214,Va=0,Ha=1,Ga=2,Ai=3,Wa=4,Xa=5,qa=6,Ya=7,Nl=0,Dh=1,Lh=2,qn=0,Uh=1,Nh=2,Fh=3,Oh=4,Bh=5,zh=6,kh=7;var Fl=300,Li=301,Ui=302,Za=303,Ja=304,br=306,_a=1e3,ai=1001,xa=1002,Jt=1003,Vh=1004;var wr=1005;var gn=1006,Ka=1007;var hi=1008;var vn=1009,Ol=1010,Bl=1011,Ms=1012,$a=1013,ui=1014,yn=1015,Ss=1016,ja=1017,Qa=1018,bs=1020,zl=35902,kl=35899,Vl=1021,Hl=1022,ln=1023,hs=1026,ws=1027,eo=1028,to=1029,Gl=1030,no=1031;var io=1033,Er=33776,Tr=33777,Ar=33778,Rr=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37808,fo=37809,po=37810,mo=37811,go=37812,_o=37813,xo=37814,vo=37815,yo=37816,Mo=37817,So=37818,bo=37819,wo=37820,Eo=37821,To=36492,Ao=36494,Ro=36495,Co=36283,Io=36284,Po=36285,Do=36286;var Ks=2300,va=2301,fa=2302,vl=2400,yl=2401,Ml=2402;var Hh=3200,Gh=3201;var Wl=0,Wh=1,Yn="",Ct="srgb",Ri="srgb-linear",$s="linear",st="srgb";var Ei=7680;var Sl=519,Xh=512,qh=513,Yh=514,Xl=515,Zh=516,Jh=517,Kh=518,$h=519,bl=35044;var ql="300 es",mn=2e3,js=2001;var Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zo=Math.PI/180,ya=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function fd(i,e){return(i%e+e)%e}function Jo(i,e,t){return(1-t)*i+t*e}function Vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],_=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(d!==x||c!==f||l!==m||h!==_){let g=1-o,p=c*f+l*m+h*_+d*x,A=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let L=Math.sqrt(E),I=Math.atan2(L,p*A);g=Math.sin(g*I)/L,o=Math.sin(o*I)/L}let S=o*A;if(c=c*g+f*S,l=l*g+m*S,h=h*g+_*S,d=d*g+x*S,g===1-o){let L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*d+c*m-l*f,e[t+1]=c*_+h*f+l*d-o*m,e[t+2]=l*_+h*m+o*f-c*d,e[t+3]=h*_-o*d-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d+f*m*_;break;case"YZX":this._x=f*h*d+l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d-f*m*_;break;case"XZY":this._x=f*h*d-l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ko=new $,Oc=new Hn,Ge=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],g=s[3],p=s[6],A=s[1],E=s[4],S=s[7],L=s[2],I=s[5],N=s[8];return r[0]=a*x+o*A+c*L,r[3]=a*g+o*E+c*I,r[6]=a*p+o*S+c*N,r[1]=l*x+h*A+d*L,r[4]=l*g+h*E+d*I,r[7]=l*p+h*S+d*N,r[2]=f*x+m*A+_*L,r[5]=f*g+m*E+_*I,r[8]=f*p+m*S+_*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,m=l*r-a*c,_=t*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($o.makeScale(e,t)),this}rotate(e){return this.premultiply($o.makeRotation(-e)),this}translate(e,t){return this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$o=new Ge;function Yl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=us("canvas");return i.style.display="block",i}var Bc={};function ds(i){i in Bc||(Bc[i]=!0,console.warn(i))}function Qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ri]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:st,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var tt=pd();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,Ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=us("canvas")),Ji.width=e.width,Ji.height=e.height;let s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},md=0,fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jo(s[a].image)):r.push(jo(s[a]))}else r=jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gd=0,Qo=new $,Ht=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=gn,a=hi,o=ln,c=vn,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Cr(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Fl;Ht.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],_=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(m+1)/2,L=(p+1)/2,I=(h+f)/4,N=(d+x)/4,k=(_+g)/4;return E>S&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=I/n,r=N/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=k/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=k/r),this.set(n,s,r,t),this}let A=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(d-x)/A,this.z=(f-h)/A,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ht(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Xr.subVectors(this.max,Hs),Ki.subVectors(e.a,Hs),$i.subVectors(e.b,Hs),ji.subVectors(e.c,Hs),Qn.subVectors($i,Ki),ei.subVectors(ji,$i),Mi.subVectors(Ki,ji);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-Mi.z,Mi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,Mi.z,0,-Mi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-Mi.y,Mi.x,0];return!el(t,Ki,$i,ji,Xr)||(t=[1,0,0,0,1,0,0,0,1],!el(t,Ki,$i,ji,Xr))?!1:(qr.crossVectors(Qn,ei),t=[qr.x,qr.y,qr.z],el(t,Ki,$i,ji,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new $,new $,new $,new $,new $,new $,new $,new $],dn=new $,Wr=new rn,Ki=new $,$i=new $,ji=new $,Qn=new $,ei=new $,Mi=new $,Hs=new $,Xr=new $,qr=new $,Si=new $;function el(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=e.dot(Si),l=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var _d=new rn,Gs=new $,tl=new $,Gn=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(tl)),this.expandByPoint(Gs.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nn=new $,nl=new $,Yr=new $,ti=new $,il=new $,Zr=new $,sl=new $,er=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nl.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(nl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=ti.dot(this.direction),c=-ti.dot(Yr),l=ti.lengthSq(),h=Math.abs(1-a*a),d,f,m,_;if(h>0)if(d=a*c-o,f=a*o-c,_=r*h,d>=0)if(f>=-_)if(f<=_){let x=1/h;d*=x,f*=x,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nl).addScaledVector(Yr,f),m}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){il.subVectors(t,e),Zr.subVectors(n,e),sl.crossVectors(il,Zr);let a=this.direction.dot(sl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,e);let c=o*this.direction.dot(Zr.crossVectors(ti,Zr));if(c<0)return null;let l=o*this.direction.dot(il.cross(ti));if(l<0||c+l>a)return null;let h=-o*ti.dot(sl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,c,l,h,d,f,m,_,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,f,m,_,x,g)}set(e,t,n,s,r,a,o,c,l,h,d,f,m,_,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*d,_=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=m+_*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=_+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,m=c*d,_=l*h,x=l*d;t[0]=f+x*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,m=c*d,_=l*h,x=l*d;t[0]=f-x*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,m=a*d,_=o*h,x=o*d;t[0]=c*h,t[4]=_*l-m,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=x-f*d,t[8]=_*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*d+_,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*c,m=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=a*h,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xd,e,vd)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),ni.crossVectors(n,Kt),ni.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),ni.crossVectors(n,Kt)),ni.normalize(),Jr.crossVectors(Kt,ni),s[0]=ni.x,s[4]=Jr.x,s[8]=Kt.x,s[1]=ni.y,s[5]=Jr.y,s[9]=Kt.y,s[2]=ni.z,s[6]=Jr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],g=n[10],p=n[14],A=n[3],E=n[7],S=n[11],L=n[15],I=s[0],N=s[4],k=s[8],b=s[12],M=s[1],O=s[5],Y=s[9],X=s[13],P=s[2],B=s[6],V=s[10],Q=s[14],H=s[3],pe=s[7],ve=s[11],ge=s[15];return r[0]=a*I+o*M+c*P+l*H,r[4]=a*N+o*O+c*B+l*pe,r[8]=a*k+o*Y+c*V+l*ve,r[12]=a*b+o*X+c*Q+l*ge,r[1]=h*I+d*M+f*P+m*H,r[5]=h*N+d*O+f*B+m*pe,r[9]=h*k+d*Y+f*V+m*ve,r[13]=h*b+d*X+f*Q+m*ge,r[2]=_*I+x*M+g*P+p*H,r[6]=_*N+x*O+g*B+p*pe,r[10]=_*k+x*Y+g*V+p*ve,r[14]=_*b+x*X+g*Q+p*ge,r[3]=A*I+E*M+S*P+L*H,r[7]=A*N+E*O+S*B+L*pe,r[11]=A*k+E*Y+S*V+L*ve,r[15]=A*b+E*X+S*Q+L*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],m=e[14],_=e[3],x=e[7],g=e[11],p=e[15];return _*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*m-n*c*m)+x*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+g*(+t*l*d-t*o*m-r*a*d+n*a*m+r*o*h-n*l*h)+p*(-s*o*h-t*c*d+t*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],m=e[11],_=e[12],x=e[13],g=e[14],p=e[15],A=d*g*l-x*f*l+x*c*m-o*g*m-d*c*p+o*f*p,E=_*f*l-h*g*l-_*c*m+a*g*m+h*c*p-a*f*p,S=h*x*l-_*d*l+_*o*m-a*x*m-h*o*p+a*d*p,L=_*d*c-h*x*c-_*o*f+a*x*f+h*o*g-a*d*g,I=t*A+n*E+s*S+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return e[0]=A*N,e[1]=(x*f*r-d*g*r-x*s*m+n*g*m+d*s*p-n*f*p)*N,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*N,e[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*m-n*c*m)*N,e[4]=E*N,e[5]=(h*g*r-_*f*r+_*s*m-t*g*m-h*s*p+t*f*p)*N,e[6]=(_*c*r-a*g*r-_*s*l+t*g*l+a*s*p-t*c*p)*N,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*m+t*c*m)*N,e[8]=S*N,e[9]=(_*d*r-h*x*r-_*n*m+t*x*m+h*n*p-t*d*p)*N,e[10]=(a*x*r-_*o*r+_*n*l-t*x*l-a*n*p+t*o*p)*N,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*m-t*o*m)*N,e[12]=L*N,e[13]=(h*x*s-_*d*s+_*n*f-t*x*f-h*n*g+t*d*g)*N,e[14]=(_*o*s-a*x*s-_*n*c+t*x*c+a*n*g-t*o*g)*N,e[15]=(a*d*s-h*o*s+h*n*c-t*d*c-a*n*f+t*o*f)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,m=r*h,_=r*d,x=a*h,g=a*d,p=o*d,A=c*l,E=c*h,S=c*d,L=n.x,I=n.y,N=n.z;return s[0]=(1-(x+p))*L,s[1]=(m+S)*L,s[2]=(_-E)*L,s[3]=0,s[4]=(m-S)*I,s[5]=(1-(f+p))*I,s[6]=(g+A)*I,s[7]=0,s[8]=(_+E)*N,s[9]=(g-A)*N,s[10]=(1-(f+x))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fn.copy(this);let l=1/r,h=1/a,d=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=mn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),_,x;if(c)_=r/(a-r),x=a*r/(a-r);else if(o===mn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===js)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),_,x;if(c)_=1/(a-r),x=a/(a-r);else if(o===mn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===js)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qi=new $,fn=new ht,xd=new $(0,0,0),vd=new $(1,1,1),ni=new $,Jr=new $,Kt=new $,Vc=new ht,Hc=new Hn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yd=0,Gc=new $,es=new Hn,Fn=new ht,Kr=new $,Ws=new $,Md=new $,Sd=new Hn,Wc=new $(1,0,0),Xc=new $(0,1,0),qc=new $(0,0,1),Yc={type:"added"},bd={type:"removed"},ts={type:"childadded",child:null},rl={type:"childremoved",child:null},bt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new _n,n=new Hn,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ge}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kr.copy(e):Kr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ws,Kr,this.up):Fn.lookAt(Kr,Ws,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Fn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new $(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new $,On=new $,al=new $,Bn=new $,ns=new $,is=new $,Zc=new $,ol=new $,ll=new $,cl=new $,hl=new mt,ul=new mt,dl=new mt,ri=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),On.subVectors(n,t),al.subVectors(e,t);let a=pn.dot(pn),o=pn.dot(On),c=pn.dot(al),l=On.dot(On),h=On.dot(al),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*h)*f,_=(a*h-o*c)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(ul,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),On.subVectors(e,t),pn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),pn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),ol.subVectors(e,n);let c=ns.dot(ol),l=is.dot(ol);if(c<=0&&l<=0)return t.copy(n);ll.subVectors(e,s);let h=ns.dot(ll),d=is.dot(ll);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ns,a);cl.subVectors(e,r);let m=ns.dot(cl),_=is.dot(cl);if(_>=0&&m<=_)return t.copy(r);let x=m*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(is,o);let g=h*_-m*d;if(g<=0&&d-h>=0&&m-_>=0)return Zc.subVectors(r,s),o=(d-h)/(d-h+(m-_)),t.copy(s).addScaledVector(Zc,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},$r={h:0,s:0,l:0};function fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=fd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fl(a,r,e+1/3),this.g=fl(a,r,e),this.b=fl(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return tt.workingToColorSpace(Ut.copy(this),e),Math.round(je(Ut.r*255,0,255))*65536+Math.round(je(Ut.g*255,0,255))*256+Math.round(je(Ut.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Ct){tt.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL($r);let n=Jo(ii.h,$r.h,t),s=Jo(ii.s,$r.s,t),r=Jo(ii.l,$r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Ye;Ye.NAMES=eu;var wd=0,Wn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Ti,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nr=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new $,jr=new Qe,Ed=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var ir=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Td=0,sn=new ht,pl=new bt,ss=new $,$t=new rn,Xs=new rn,At=new $,It=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yl(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors($t.min,Xs.min),$t.expandByPoint(At),At.addVectors($t.max,Xs.max),$t.expandByPoint(At)):($t.expandByPoint(Xs.min),$t.expandByPoint(Xs.max))}$t.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)At.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(e,l),At.add(ss)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<n.count;k++)o[k]=new $,c[k]=new $;let l=new $,h=new $,d=new $,f=new Qe,m=new Qe,_=new Qe,x=new $,g=new $;function p(k,b,M){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,M),h.sub(l),d.sub(l),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(O),o[k].add(x),o[b].add(x),o[M].add(x),c[k].add(g),c[b].add(g),c[M].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let k=0,b=A.length;k<b;++k){let M=A[k],O=M.start,Y=M.count;for(let X=O,P=O+Y;X<P;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let E=new $,S=new $,L=new $,I=new $;function N(k){L.fromBufferAttribute(s,k),I.copy(L);let b=o[k];E.copy(b),E.sub(L.multiplyScalar(L.dot(b))).normalize(),S.crossVectors(I,b);let O=S.dot(c[k])<0?-1:1;a.setXYZW(k,E.x,E.y,E.z,O)}for(let k=0,b=A.length;k<b;++k){let M=A[k],O=M.start,Y=M.count;for(let X=O,P=O+Y;X<P;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,d=new $;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),m=0,_=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let p=0;p<h;p++)f[_++]=l[m++]}return new Ot(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jc=new ht,bi=new er,Qr=new Gn,Kc=new $,ea=new $,ta=new $,na=new $,ml=new $,ia=new $,$c=new $,sa=new $,xt=class extends bt{constructor(e=new It,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ml.fromBufferAttribute(d,e),a?ia.addScaledVector(ml,h):ia.addScaledVector(ml.sub(t),h))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Qr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Qr,Kc)===null||bi.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],p=a[g.materialIndex],A=Math.max(g.start,m.start),E=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let S=A,L=E;S<L;S+=3){let I=o.getX(S),N=o.getX(S+1),k=o.getX(S+2);s=ra(this,p,e,n,l,h,d,I,N,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){let A=o.getX(g),E=o.getX(g+1),S=o.getX(g+2);s=ra(this,a,e,n,l,h,d,A,E,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],p=a[g.materialIndex],A=Math.max(g.start,m.start),E=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let S=A,L=E;S<L;S+=3){let I=S,N=S+1,k=S+2;s=ra(this,p,e,n,l,h,d,I,N,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){let A=g,E=g+1,S=g+2;s=ra(this,a,e,n,l,h,d,A,E,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ad(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===kn,o),c===null)return null;sa.copy(o),sa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sa);return l<t.near||l>t.far?null:{distance:l,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ea),i.getVertexPosition(c,ta),i.getVertexPosition(l,na);let h=Ad(i,e,t,n,ea,ta,na,$c);if(h){let d=new $;ri.getBarycoord($c,ea,ta,na,d),s&&(h.uv=ri.getInterpolatedAttribute(s,o,c,l,d,new Qe)),r&&(h.uv1=ri.getInterpolatedAttribute(r,o,c,l,d,new Qe)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,c,l,d,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new $,materialIndex:0};ri.getNormal(ea,ta,na,f.normal),h.face=f,h.barycoord=d}return h}var An=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function _(x,g,p,A,E,S,L,I,N,k,b){let M=S/N,O=L/k,Y=S/2,X=L/2,P=I/2,B=N+1,V=k+1,Q=0,H=0,pe=new $;for(let ve=0;ve<V;ve++){let ge=ve*O-X;for(let Re=0;Re<B;Re++){let De=Re*M-Y;pe[x]=De*A,pe[g]=ge*E,pe[p]=P,l.push(pe.x,pe.y,pe.z),pe[x]=0,pe[g]=0,pe[p]=I>0?1:-1,h.push(pe.x,pe.y,pe.z),d.push(Re/N),d.push(1-ve/k),Q+=1}}for(let ve=0;ve<k;ve++)for(let ge=0;ge<N;ge++){let Re=f+ge+B*ve,De=f+ge+B*(ve+1),Le=f+(ge+1)+B*(ve+1),ze=f+(ge+1)+B*ve;c.push(Re,De,ze),c.push(De,Le,ze),H+=6}o.addGroup(m,H,b),m+=H,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function Rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var tu={clone:Ni,merge:Bt},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new $,jc=new Qe,Qc=new Qe,Nt=class extends rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,jc,Qc),t.subVectors(Qc,jc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,as=1,wa=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(rs,as,e,t);s.layers=this.layers,this.add(s);let r=new Nt(rs,as,e,t);r.layers=this.layers,this.add(r);let a=new Nt(rs,as,e,t);a.layers=this.layers,this.add(a);let o=new Nt(rs,as,e,t);o.layers=this.layers,this.add(o);let c=new Nt(rs,as,e,t);c.layers=this.layers,this.add(c);let l=new Nt(rs,as,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ar=class extends Ht{constructor(e=[],t=Li,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Xn});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=gn),new wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ft=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},or=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lr=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ta=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Jt,h=Jt,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new ht,eh=new ht,aa=[],th=new rn,Dd=new ht,qs=new xt,Ys=new Gn,Ci=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),th.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(th)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Ys.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),eh.multiplyMatrices(n,os),qs.matrixWorld=eh,qs.raycast(e,aa);for(let a=0,o=aa.length;a<o;a++){let c=aa[a];c.instanceId=r,c.object=this,t.push(c)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,eo,yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gl=new $,Ld=new $,Ud=new Ge,En=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gl.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new Gn,Nd=new Qe(.5,.5),oa=new $,ms=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],m=r[7],_=r[8],x=r[9],g=r[10],p=r[11],A=r[12],E=r[13],S=r[14],L=r[15];if(s[0].setComponents(l-a,m-h,p-_,L-A).normalize(),s[1].setComponents(l+a,m+h,p+_,L+A).normalize(),s[2].setComponents(l+o,m+d,p+x,L+E).normalize(),s[3].setComponents(l-o,m-d,p-x,L-E).normalize(),n)s[4].setComponents(c,f,g,S).normalize(),s[5].setComponents(l-c,m-f,p-g,L-S).normalize();else if(s[4].setComponents(l-c,m-f,p-g,L-S).normalize(),t===mn)s[5].setComponents(l+c,m+f,p+g,L+S).normalize();else if(t===js)s[5].setComponents(c,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);let t=Nd.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ii=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new $,Ra=new $,nh=new ht,Zs=new er,la=new Gn,_l=new $,ih=new $,gs=class extends bt{constructor(e=new It,t=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Aa.fromBufferAttribute(t,s-1),Ra.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Ra);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;nh.copy(s).invert(),Zs.copy(e.ray).applyMatrix4(nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=l){let p=h.getX(x),A=h.getX(x+1),E=ca(this,e,Zs,c,p,A,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(_-1),g=h.getX(m),p=ca(this,e,Zs,c,x,g,_-1);p&&t.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=l){let p=ca(this,e,Zs,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ca(this,e,Zs,c,_-1,m,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ca(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Aa.fromBufferAttribute(o,s),Ra.fromBufferAttribute(o,r),t.distanceSqToSegment(Aa,Ra,_l,ih)>n)return;_l.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_l);if(!(l<e.near||l>e.far))return{distance:l,point:ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var sh=new $,rh=new $,_s=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sh.fromBufferAttribute(t,s),rh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sh.distanceTo(rh);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends Ht{constructor(e,t,n=ui,s,r,a,o=Jt,c=Jt,l,h=hs,d=1){if(h!==hs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ur=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var an=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],_=0,x=[],g=n/2,p=0;A(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function A(){let S=new $,L=new $,I=0,N=(t-e)/n;for(let k=0;k<=r;k++){let b=[],M=k/r,O=M*(t-e)+e;for(let Y=0;Y<=s;Y++){let X=Y/s,P=X*c+o,B=Math.sin(P),V=Math.cos(P);L.x=O*B,L.y=-M*n+g,L.z=O*V,d.push(L.x,L.y,L.z),S.set(B,N,V).normalize(),f.push(S.x,S.y,S.z),m.push(X,1-M),b.push(_++)}x.push(b)}for(let k=0;k<s;k++)for(let b=0;b<r;b++){let M=x[b][k],O=x[b+1][k],Y=x[b+1][k+1],X=x[b][k+1];(e>0||b!==0)&&(h.push(M,O,X),I+=3),(t>0||b!==r-1)&&(h.push(O,Y,X),I+=3)}l.addGroup(p,I,0),p+=I}function E(S){let L=_,I=new Qe,N=new $,k=0,b=S===!0?e:t,M=S===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,g*M,0),f.push(0,M,0),m.push(.5,.5),_++;let O=_;for(let Y=0;Y<=s;Y++){let P=Y/s*c+o,B=Math.cos(P),V=Math.sin(P);N.x=b*V,N.y=g*M,N.z=b*B,d.push(N.x,N.y,N.z),f.push(0,M,0),I.x=B*.5+.5,I.y=V*.5*M+.5,m.push(I.x,I.y),_++}for(let Y=0;Y<s;Y++){let X=L+Y,P=O+Y;S===!0?h.push(P,P+1,X):h.push(P+1,P,X),k+=3}l.addGroup(p,k,S===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends an{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};function Fd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Vd(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let m=i[f],_=i[f+1];m<o&&(o=m),_<c&&(c=_),m>h&&(h=m),_>d&&(d=_)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return dr(r,a,t,o,c,l,0),a}function nu(i,e,t,n,s){let r;if(s===jd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ah(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ah(a/n|0,i[a],i[a+1],r);return r&&vs(r,r.next)&&(pr(r),r=r.next),r}function Pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vs(t,t.next)||pt(t.prev,t,t.next)===0)){if(pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&qd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Bd(i,n,s,r):Od(i)){e.push(c.i,i.i,l.i),pr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=zd(Pi(i),e),dr(i,e,t,n,s,r,2)):a===2&&kd(i,e,t,n,s,r):dr(Pi(i),e,t,n,s,r,1);break}}}function Od(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),m=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&Js(s,o,r,c,a,l,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Bd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,m=Math.min(o,c,l),_=Math.min(h,d,f),x=Math.max(o,c,l),g=Math.max(h,d,f),p=wl(m,_,e,t,n),A=wl(x,g,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=p&&S&&S.z<=A;){if(E.x>=m&&E.x<=x&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Js(o,h,c,d,l,f,E.x,E.y)&&pt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=m&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==a&&Js(o,h,c,d,l,f,S.x,S.y)&&pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=m&&E.x<=x&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Js(o,h,c,d,l,f,E.x,E.y)&&pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=A;){if(S.x>=m&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==a&&Js(o,h,c,d,l,f,S.x,S.y)&&pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vs(n,s)&&su(n,t,t.next,s)&&fr(n,s)&&fr(s,n)&&(e.push(n.i,t.i,s.i),pr(t),pr(t.next),t=i=s),t=t.next}while(t!==i);return Pi(t)}function kd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jd(a,o)){let c=ru(a,o);a=Pi(a,a.next),c=Pi(c,c.next),dr(a,e,t,n,s,r,0),dr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=nu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Zd(l))}s.sort(Hd);for(let r=0;r<s.length;r++)t=Gd(s[r],t);return t}function Hd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gd(i,e){let t=Wd(i,e);if(!t)return e;let n=ru(t,i);return Pi(n,n.next),Pi(t,t.next)}function Wd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(vs(i,t))return t;do{if(vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&iu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);fr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Xd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Xd(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function qd(i,e,t,n){let s=i;do s.z===0&&(s.z=wl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function wl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function iu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Js(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&iu(i,e,t,n,s,r,a,o)}function Jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kd(i,e)&&(fr(i,e)&&fr(e,i)&&$d(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||vs(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vs(i,e){return i.x===e.x&&i.y===e.y}function su(i,e,t,n){let s=ua(pt(i,e,t)),r=ua(pt(i,e,n)),a=ua(pt(t,n,i)),o=ua(pt(t,n,e));return!!(s!==r&&a!==o||s===0&&ha(i,t,e)||r===0&&ha(i,n,e)||a===0&&ha(t,i,n)||o===0&&ha(t,e,n))}function ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function Kd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fr(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function $d(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ru(i,e){let t=El(i.i,i.x,i.y),n=El(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ah(i,e,t,n){let s=El(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function El(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tl=class{static triangulate(e,t,n=2){return Fd(e,t,n)}},mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];oh(e),lh(n,e);let a=e.length;t.forEach(oh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,lh(n,t[c]);let o=Tl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gr=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,m=[],_=[],x=[],g=[];for(let p=0;p<h;p++){let A=p*f-a;for(let E=0;E<l;E++){let S=E*d-r;_.push(S,-A,0),x.push(0,0,1),g.push(E/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let E=A+l*p,S=A+l*(p+1),L=A+1+l*(p+1),I=A+1+l*p;m.push(E,S,I),m.push(S,L,I)}this.setIndex(m),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var on=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ca=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pa=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yl:r=e,o=2*t-n;break;case Ml:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yl:a=e,c=2*n-t;break;case Ml:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),x=_*_,g=x*_,p=-f*g+2*f*x-f*_,A=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,E=(-1-m)*g+(1.5+m)*x+.5*_,S=m*g-m*x;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+A*a[l+L]+E*a[c+L]+S*a[d+L];return r}},Da=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},La=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Qd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let _=0;_!==n;++_){let x=t[d+_];if(x!==t[f+_]||x!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=va;var li=class extends jt{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Ks;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Na=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="number";var Fa=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},_r=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends jt{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Ks;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],_=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},au=new Ba,ys=class{constructor(e){this.manager=e!==void 0?e:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=new WeakMap,za=class extends ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ls.get(a);d===void 0&&(d=[],ls.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=us("img");function c(){h(),t&&t(this);let d=ls.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onLoad&&m.onLoad(this)}ls.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),pa.remove(`image:${e}`);let f=ls.get(this)||[];for(let m=0;m<f.length;m++){let _=f[m];_.onError&&_.onError(d)}ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pa.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var xr=class extends ys{constructor(e){super(e)}load(e,t,n,s){let r=new Ht,a=new za(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yr=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xl=new ht,ch=new $,hh=new $,Al=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mr=class extends rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends Al{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ka=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jl="\\[\\]\\.:\\/",ef=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",tf="[^"+Jl.replace("\\.","")+"]",nf=/((?:WC+[\/:])*)/.source.replace("WC",Kl),sf=/(WCOD+)?/.source.replace("WCOD",tf),rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),of=new RegExp("^"+nf+sf+rf+af+"$"),lf=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(e){let t=of.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Cl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);function $l(i,e,t,n){let s=cf(n);switch(t){case Vl:return i*e;case eo:return i*e/s.components*s.byteLength;case to:return i*e/s.components*s.byteLength;case Gl:return i*e*2/s.components*s.byteLength;case no:return i*e*2/s.components*s.byteLength;case Hl:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case io:return i*e*4/s.components*s.byteLength;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(e,8)/4;case so:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case To:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Po:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cf(i){switch(i){case vn:case Ol:return{byteLength:1,components:1};case Ms:case Bl:case Ss:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case ui:case $a:case yn:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Iu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function uf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){let _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let x=d[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Of=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,up=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,am=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ym=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Im=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:_f,aomap_fragment:xf,aomap_pars_fragment:vf,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:bf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:If,color_fragment:Pf,color_pars_fragment:Df,color_pars_vertex:Lf,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:kf,emissivemap_pars_fragment:Vf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sp,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:Kf,fog_fragment:$f,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:_p,map_fragment:xp,map_pars_fragment:vp,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphinstance_vertex:wp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Ip,normal_pars_fragment:Pp,normal_pars_vertex:Dp,normal_vertex:Lp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Vp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:$p,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:hm,background_vert:um,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:_m,depth_frag:xm,distanceRGBA_vert:vm,distanceRGBA_frag:ym,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:wm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Im,meshnormal_vert:Pm,meshnormal_frag:Dm,meshphong_vert:Lm,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:km,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Wm},Te={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Cn={basic:{uniforms:Bt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Bt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Bt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Bt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Bt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Bt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Bt([Te.points,Te.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Bt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Bt([Te.common,Te.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Bt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Bt([Te.sprite,Te.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Bt([Te.common,Te.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Bt([Te.lights,Te.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Cn.physical={uniforms:Bt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Lo={r:0,b:0,g:0},Fi=new _n,Xm=new ht;function qm(i,e,t,n,s,r,a){let o=new Ye(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function _(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function x(E){let S=!1,L=_(E);L===null?p(o,c):L&&L.isColor&&(p(L,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,S){let L=_(S);L&&(L.isCubeTexture||L.mapping===br)?(h===void 0&&(h=new xt(new An(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ni(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,N,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(S.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Fi)),h.material.toneMapped=tt.getTransfer(L.colorSpace)!==st,(d!==L||f!==L.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=L,f=L.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new xt(new gr(2,2),new xn({name:"BackgroundMaterial",uniforms:Ni(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=tt.getTransfer(L.colorSpace)!==st,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||f!==L.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=L,f=L.version,m=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,S){E.getRGB(Lo,Zl(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,S,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:x,addToRenderList:g,dispose:A}}function Ym(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,O,Y,X,P){let B=!1,V=d(X,Y,O);r!==V&&(r=V,l(r.object)),B=m(M,X,Y,P),B&&_(M,X,Y,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,S(M,O,Y,X),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,O,Y){let X=Y.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let B=P[O.id];B===void 0&&(B={},P[O.id]=B);let V=B[X];return V===void 0&&(V=f(c()),B[X]=V),V}function f(M){let O=[],Y=[],X=[];for(let P=0;P<t;P++)O[P]=0,Y[P]=0,X[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:X,object:M,attributes:{},index:null}}function m(M,O,Y,X){let P=r.attributes,B=O.attributes,V=0,Q=Y.getAttributes();for(let H in Q)if(Q[H].location>=0){let ve=P[H],ge=B[H];if(ge===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ve===void 0||ve.attribute!==ge||ge&&ve.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==X}function _(M,O,Y,X){let P={},B=O.attributes,V=0,Q=Y.getAttributes();for(let H in Q)if(Q[H].location>=0){let ve=B[H];ve===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor));let ge={};ge.attribute=ve,ve&&ve.data&&(ge.data=ve.data),P[H]=ge,V++}r.attributes=P,r.attributesNum=V,r.index=X}function x(){let M=r.newAttributes;for(let O=0,Y=M.length;O<Y;O++)M[O]=0}function g(M){p(M,0)}function p(M,O){let Y=r.newAttributes,X=r.enabledAttributes,P=r.attributeDivisors;Y[M]=1,X[M]===0&&(i.enableVertexAttribArray(M),X[M]=1),P[M]!==O&&(i.vertexAttribDivisor(M,O),P[M]=O)}function A(){let M=r.newAttributes,O=r.enabledAttributes;for(let Y=0,X=O.length;Y<X;Y++)O[Y]!==M[Y]&&(i.disableVertexAttribArray(Y),O[Y]=0)}function E(M,O,Y,X,P,B,V){V===!0?i.vertexAttribIPointer(M,O,Y,P,B):i.vertexAttribPointer(M,O,Y,X,P,B)}function S(M,O,Y,X){x();let P=X.attributes,B=Y.getAttributes(),V=O.defaultAttributeValues;for(let Q in B){let H=B[Q];if(H.location>=0){let pe=P[Q];if(pe===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){let ve=pe.normalized,ge=pe.itemSize,Re=e.get(pe);if(Re===void 0)continue;let De=Re.buffer,Le=Re.type,ze=Re.bytesPerElement,oe=Le===i.INT||Le===i.UNSIGNED_INT||pe.gpuType===$a;if(pe.isInterleavedBufferAttribute){let ce=pe.data,Me=ce.stride,Ie=pe.offset;if(ce.isInstancedInterleavedBuffer){for(let we=0;we<H.locationSize;we++)p(H.location+we,ce.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<H.locationSize;we++)g(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,De);for(let we=0;we<H.locationSize;we++)E(H.location+we,ge/H.locationSize,Le,ve,Me*ze,(Ie+ge/H.locationSize*we)*ze,oe)}else{if(pe.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce,pe.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce);i.bindBuffer(i.ARRAY_BUFFER,De);for(let ce=0;ce<H.locationSize;ce++)E(H.location+ce,ge/H.locationSize,Le,ve,ge*ze,ge/H.locationSize*ce*ze,oe)}}else if(V!==void 0){let ve=V[Q];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(H.location,ve);break;case 3:i.vertexAttrib3fv(H.location,ve);break;case 4:i.vertexAttrib4fv(H.location,ve);break;default:i.vertexAttrib1fv(H.location,ve)}}}}A()}function L(){k();for(let M in n){let O=n[M];for(let Y in O){let X=O[Y];for(let P in X)h(X[P].object),delete X[P];delete O[Y]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let O=n[M.id];for(let Y in O){let X=O[Y];for(let P in X)h(X[P].object),delete X[P];delete O[Y]}delete n[M.id]}function N(M){for(let O in n){let Y=n[O];if(Y[M.id]===void 0)continue;let X=Y[M.id];for(let P in X)h(X[P].object),delete X[P];delete Y[M.id]}}function k(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function Zm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];t.update(m,n,1)}function c(l,h,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==ln&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let k=N===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==vn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==yn&&!k)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:I}}function Km(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let A=r?0:n,E=A*4,S=p.clippingState||null;c.value=S,S=h(_,f,E,m);for(let L=0;L!==E;++L)S[L]=t[L];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,_){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,_!==!0||g===null){let p=m+x*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,S=m;E!==x;++E,S+=4)a.copy(d[E]).applyMatrix4(A,o),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function $m(i){let e=new WeakMap;function t(a,o){return o===Za?a.mapping=Li:o===Ja&&(a.mapping=Ui),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Za||o===Ja)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ea(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ts=4,ou=[.125,.215,.35,.446,.526,.582],zi=20,jl=new Mr,lu=new Ye,Ql=null,ec=0,tc=0,nc=!1,Bi=(1+Math.sqrt(5))/2,Es=1/Bi,cu=[new $(-Bi,Es,0),new $(Bi,Es,0),new $(-Es,0,Bi),new $(Es,0,Bi),new $(0,Bi,-Es),new $(0,Bi,Es),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],jm=new $,Fo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jm}=r;Ql=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,ec,tc),this._renderer.xr.enabled=nc,e.scissorTest=!1,Uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Ss,format:ln,colorSpace:Ri,depthBuffer:!1},s=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=eg(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,n,s,r){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(lu),d.toneMapping=qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new nr({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new xt(new An,x),p=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,p=!0):(x.color.copy(lu),p=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):S===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let L=this._cubeSize;Uo(s,S*L,E>2?L:0,L,L),d.setRenderTarget(s),p&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Uo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,jl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cu[(s-r-1)%cu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zi-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],A=0;for(let N=0;N<zi;++N){let k=N/x,b=Math.exp(-k*k/2);p.push(b),N===0?A+=b:N<g&&(A+=2*b)}for(let N=0;N<p.length;N++)p[N]=p[N]/A;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-n;let S=this._sizeLods[s],L=3*S*(s>E-Ts?s-E+Ts:0),I=4*(this._cubeSize-S);Uo(t,L,I,3*S,2*S),c.setRenderTarget(t),c.render(d,jl)}};function Qm(i){let e=[],t=[],n=[],s=i,r=i-Ts+1+ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ts?c=ou[a-i+Ts-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,g=2,p=1,A=new Float32Array(x*_*m),E=new Float32Array(g*_*m),S=new Float32Array(p*_*m);for(let I=0;I<m;I++){let N=I%3*2/3-1,k=I>2?0:-1,b=[N,k,0,N+2/3,k,0,N+2/3,k+1,0,N,k,0,N+2/3,k+1,0,N,k+1,0];A.set(b,x*_*I),E.set(f,g*_*I);let M=[I,I,I,I,I,I];S.set(M,p*_*I)}let L=new It;L.setAttribute("position",new Ot(A,x)),L.setAttribute("uv",new Ot(E,g)),L.setAttribute("faceIndex",new Ot(S,p)),e.push(L),s>Ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hu(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function eg(i,e,t){let n=new Float32Array(zi),s=new $(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function uu(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function du(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function dc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Za||c===Ja,h=c===Li||c===Ui;if(l||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Fo(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Fo(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ng(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function l(d){let f=[],m=d.index,_=d.attributes.position,x=0;if(m!==null){let A=m.array;x=m.version;for(let E=0,S=A.length;E<S;E+=3){let L=A[E+0],I=A[E+1],N=A[E+2];f.push(L,I,I,N,N,L)}}else if(_!==void 0){let A=_.array;x=_.version;for(let E=0,S=A.length/3-1;E<S;E+=3){let L=E+0,I=E+1,N=E+2;f.push(L,I,I,N,N,L)}}else return;let g=new(Yl(f)?sr:ir)(f,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function sg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function l(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),t.update(m,n,_))}function h(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];t.update(g,n,1)}function d(f,m,_,x){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let p=0;for(let A=0;A<_;A++)p+=m[A]*x[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;m===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let I=new Float32Array(S*L*4*d),N=new Qs(I,S,L,d);N.type=yn,N.needsUpdate=!0;let k=E*4;for(let M=0;M<d;M++){let O=g[M],Y=p[M],X=A[M],P=S*L*4*M;for(let B=0;B<O.count;B++){let V=B*k;m===!0&&(s.fromBufferAttribute(O,B),I[P+V+0]=s.x,I[P+V+1]=s.y,I[P+V+2]=s.z,I[P+V+3]=0),_===!0&&(s.fromBufferAttribute(Y,B),I[P+V+4]=s.x,I[P+V+5]=s.y,I[P+V+6]=s.z,I[P+V+7]=0),x===!0&&(s.fromBufferAttribute(X,B),I[P+V+8]=s.x,I[P+V+9]=s.y,I[P+V+10]=s.z,I[P+V+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new Qe(S,L)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function og(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Pu=new Ht,fu=new hr(1,1),Du=new Qs,Lu=new ba,Uu=new ar,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Et(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),Et(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),Et(t,n)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fu.compareFunction=Xl,r=fu):r=Pu,t.setTexture2D(e||r,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lu,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Uu,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Du,s)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function Pg(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lg(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ug(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ng(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Vg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Pu,r[a])}function Wg(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lu,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uu,r[a])}function qg(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Du,r[a])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Ig;case 35666:return Pg;case 35674:return Dg;case 35675:return Lg;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ic=/(\w+)(\])?(\[|\.)?/g;function vu(i,e){i.seq.push(e),i.map[e.id]=e}function Zg(i,e,t){let n=i.name,s=n.length;for(ic.lastIndex=0;;){let r=ic.exec(n),a=ic.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vu(t,l===void 0?new sc(o,i,e):new rc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ac(o),vu(t,d)),t=d}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Zg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jg=37297,Kg=0;function $g(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mu=new Ge;function jg(i){tt._getMatrix(Mu,tt.workingColorSpace,i);let e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(e),o)}else return r}function Qg(i,e){let t=jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e0(i,e){let t;switch(e){case Uh:t="Linear";break;case Nh:t="Reinhard";break;case Fh:t="Cineon";break;case Oh:t="ACESFilmic";break;case zh:t="AgX";break;case kh:t="Neutral";break;case Bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new $;function t0(){tt.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function i0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ir(i){return i!==""}function bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(r0,o0)}var a0=new Map;function o0(i,e){let t=Ze[e];if(t===void 0){let n=a0.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(l0,c0)}function c0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function u0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ui:e="ENVMAP_TYPE_CUBE";break;case br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ui:e="ENVMAP_MODE_REFRACTION";break}return e}function f0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:e="ENVMAP_BLENDING_MULTIPLY";break;case Dh:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function p0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function m0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=h0(t),l=u0(t),h=d0(t),d=f0(t),f=p0(t),m=n0(t),_=i0(r),x=s.createProgram(),g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ir).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(g=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==qn?e0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Qg("linearToOutputTexel",t.outputColorSpace),t0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),a=oc(a),a=bu(a,t),a=wu(a,t),o=oc(o),o=bu(o,t),o=wu(o,t),a=Eu(a),o=Eu(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=A+g+a,S=A+p+o,L=yu(s,s.VERTEX_SHADER,E),I=yu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,L),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function N(O){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(L)||"",P=s.getShaderInfoLog(I)||"",B=Y.trim(),V=X.trim(),Q=P.trim(),H=!0,pe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,I);else{let ve=Su(s,L,"vertex"),ge=Su(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+B+`
`+ve+`
`+ge)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||Q==="")&&(pe=!1);pe&&(O.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:g},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(L),s.deleteShader(I),k=new As(s,x),b=s0(s,x)}let k;this.getUniforms=function(){return k===void 0&&N(this),k};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Jg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=I,this}var g0=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cc(e),t.set(e,n)),n}},cc=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function _0(i,e,t,n,s,r,a){let o=new tr,c=new lc,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,O,Y,X){let P=Y.fog,B=X.geometry,V=b.isMeshStandardMaterial?Y.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=Q&&Q.mapping===br?Q.image.height:null,pe=_[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ve=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ge=ve!==void 0?ve.length:0,Re=0;B.morphAttributes.position!==void 0&&(Re=1),B.morphAttributes.normal!==void 0&&(Re=2),B.morphAttributes.color!==void 0&&(Re=3);let De,Le,ze,oe;if(pe){let qe=Cn[pe];De=qe.vertexShader,Le=qe.fragmentShader}else De=b.vertexShader,Le=b.fragmentShader,c.update(b),ze=c.getVertexShaderID(b),oe=c.getFragmentShaderID(b);let ce=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ie=X.isInstancedMesh===!0,we=X.isBatchedMesh===!0,Oe=!!b.map,z=!!b.matcap,y=!!Q,ue=!!b.aoMap,ae=!!b.lightMap,xe=!!b.bumpMap,_e=!!b.normalMap,Ae=!!b.displacementMap,be=!!b.emissiveMap,Ue=!!b.metalnessMap,We=!!b.roughnessMap,$e=b.anisotropy>0,C=b.clearcoat>0,v=b.dispersion>0,u=b.iridescence>0,T=b.sheen>0,D=b.transmission>0,R=$e&&!!b.anisotropyMap,J=C&&!!b.clearcoatMap,W=C&&!!b.clearcoatNormalMap,te=C&&!!b.clearcoatRoughnessMap,j=u&&!!b.iridescenceMap,F=u&&!!b.iridescenceThicknessMap,K=T&&!!b.sheenColorMap,se=T&&!!b.sheenRoughnessMap,re=!!b.specularMap,ie=!!b.specularColorMap,me=!!b.specularIntensityMap,U=D&&!!b.transmissionMap,G=D&&!!b.thicknessMap,he=!!b.gradientMap,fe=!!b.alphaMap,de=b.alphaTest>0,le=!!b.alphaHash,Se=!!b.extensions,Ne=qn;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let Xe={shaderID:pe,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:Le,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:we,batchingColor:we&&X._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&X.instanceColor!==null,instancingMorph:Ie&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ri,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:z,envMap:y,envMapMode:y&&Q.mapping,envMapCubeUVHeight:H,aoMap:ue,lightMap:ae,bumpMap:xe,normalMap:_e,displacementMap:f&&Ae,emissiveMap:be,normalMapObjectSpace:_e&&b.normalMapType===Wh,normalMapTangentSpace:_e&&b.normalMapType===Wl,metalnessMap:Ue,roughnessMap:We,anisotropy:$e,anisotropyMap:R,clearcoat:C,clearcoatMap:J,clearcoatNormalMap:W,clearcoatRoughnessMap:te,dispersion:v,iridescence:u,iridescenceMap:j,iridescenceThicknessMap:F,sheen:T,sheenColorMap:K,sheenRoughnessMap:se,specularMap:re,specularColorMap:ie,specularIntensityMap:me,transmission:D,transmissionMap:U,thicknessMap:G,gradientMap:he,opaque:b.transparent===!1&&b.blending===Ti&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:de,alphaHash:le,combine:b.combine,mapUv:Oe&&x(b.map.channel),aoMapUv:ue&&x(b.aoMap.channel),lightMapUv:ae&&x(b.lightMap.channel),bumpMapUv:xe&&x(b.bumpMap.channel),normalMapUv:_e&&x(b.normalMap.channel),displacementMapUv:Ae&&x(b.displacementMap.channel),emissiveMapUv:be&&x(b.emissiveMap.channel),metalnessMapUv:Ue&&x(b.metalnessMap.channel),roughnessMapUv:We&&x(b.roughnessMap.channel),anisotropyMapUv:R&&x(b.anisotropyMap.channel),clearcoatMapUv:J&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:W&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:F&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:K&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&x(b.sheenRoughnessMap.channel),specularMapUv:re&&x(b.specularMap.channel),specularColorMapUv:ie&&x(b.specularColorMap.channel),specularIntensityMapUv:me&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:G&&x(b.thicknessMap.channel),alphaMapUv:fe&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||$e),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!B.attributes.uv&&(Oe||fe),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:X.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===st,decodeVideoTextureEmissive:be&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===st,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pt,flipSided:b.side===Gt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Se&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&b.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let O in b.defines)M.push(O),M.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(A(M,b),E(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function A(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function E(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){let M=_[b.type],O;if(M){let Y=Cn[M];O=tu.clone(Y.uniforms)}else O=b.uniforms;return O}function L(b,M){let O;for(let Y=0,X=h.length;Y<X;Y++){let P=h[Y];if(P.cacheKey===M){O=P,++O.usedTimes;break}}return O===void 0&&(O=new m0(i,M,b,r),h.push(O)),O}function I(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function N(b){c.remove(b)}function k(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:I,releaseShaderCache:N,programs:h,dispose:k}}function x0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function v0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,m,_,x,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,f,m,_,x,g){let p=a(d,f,m,_,x,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,f,m,_,x,g){let p=a(d,f,m,_,x,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||v0),n.length>1&&n.sort(f||Au),s.length>1&&s.sort(f||Au)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function y0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function M0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Ye};break;case"SpotLight":t={position:new $,direction:new $,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function S0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b0=0;function w0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E0(i){let e=new M0,t=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);let s=new $,r=new ht,a=new ht;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,_=0,x=0,g=0,p=0,A=0,E=0,S=0,L=0,I=0,N=0;l.sort(w0);for(let b=0,M=l.length;b<M;b++){let O=l[b],Y=O.color,X=O.intensity,P=O.distance,B=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=Y.r*X,d+=Y.g*X,f+=Y.b*X;else if(O.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(O.sh.coefficients[V],X);N++}else if(O.isDirectionalLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Q=O.shadow,H=t.get(O);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=O.shadow.matrix,A++}n.directional[m]=V,m++}else if(O.isSpotLight){let V=e.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(Y).multiplyScalar(X),V.distance=P,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,n.spot[x]=V;let Q=O.shadow;if(O.map&&(n.spotLightMap[L]=O.map,L++,Q.updateMatrices(O),O.castShadow&&I++),n.spotLightMatrix[x]=Q.matrix,O.castShadow){let H=t.get(O);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=B,S++}x++}else if(O.isRectAreaLight){let V=e.get(O);V.color.copy(Y).multiplyScalar(X),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),n.rectArea[g]=V,g++}else if(O.isPointLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let Q=O.shadow,H=t.get(O);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=O.shadow.matrix,E++}n.point[_]=V,_++}else if(O.isHemisphereLight){let V=e.get(O);V.skyColor.copy(O.color).multiplyScalar(X),V.groundColor.copy(O.groundColor).multiplyScalar(X),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let k=n.hash;(k.directionalLength!==m||k.pointLength!==_||k.spotLength!==x||k.rectAreaLength!==g||k.hemiLength!==p||k.numDirectionalShadows!==A||k.numPointShadows!==E||k.numSpotShadows!==S||k.numSpotMaps!==L||k.numLightProbes!==N)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,k.directionalLength=m,k.pointLength=_,k.spotLength=x,k.rectAreaLength=g,k.hemiLength=p,k.numDirectionalShadows=A,k.numPointShadows=E,k.numSpotShadows=S,k.numSpotMaps=L,k.numLightProbes=N,n.version=b0++)}function c(l,h){let d=0,f=0,m=0,_=0,x=0,g=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let E=l[p];if(E.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(E.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(E.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Cu(i){let e=new E0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function T0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cu(i),e.set(s,[o])):r>=a.length?(o=new Cu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function C0(i,e,t){let n=new ms,s=new Qe,r=new Qe,a=new mt,o=new Ca({depthPacking:Gh}),c=new Ia,l={},h=t.maxTextureSize,d={[kn]:Gt,[Gt]:kn,[Pt]:Pt},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:A0,fragmentShader:R0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new It;_.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let p=this.type;this.render=function(I,N,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Xn),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=p!==Rn&&this.type===Rn,P=p===Rn&&this.type!==Rn;for(let B=0,V=I.length;B<V;B++){let Q=I[B],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let pe=H.getFrameExtents();if(s.multiply(pe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,H.mapSize.y=r.y)),H.map===null||X===!0||P===!0){let ge=this.type!==Rn?{minFilter:Jt,magFilter:Jt}:{};H.map!==null&&H.map.dispose(),H.map=new Tn(s.x,s.y,ge),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ve=H.getViewportCount();for(let ge=0;ge<ve;ge++){let Re=H.getViewport(ge);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),Y.viewport(a),H.updateMatrices(Q,ge),n=H.getFrustum(),S(N,k,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Rn&&A(H,k),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,O)};function A(I,N){let k=e.update(x);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(N,null,k,f,x,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(N,null,k,m,x,null)}function E(I,N,k,b){let M=null,O=k.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)M=O;else if(M=k.isPointLight===!0?c:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let Y=M.uuid,X=N.uuid,P=l[Y];P===void 0&&(P={},l[Y]=P);let B=P[X];B===void 0&&(B=M.clone(),P[X]=B,N.addEventListener("dispose",L)),M=B}if(M.visible=N.visible,M.wireframe=N.wireframe,b===Rn?M.side=N.shadowSide!==null?N.shadowSide:N.side:M.side=N.shadowSide!==null?N.shadowSide:d[N.side],M.alphaMap=N.alphaMap,M.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,M.map=N.map,M.clipShadows=N.clipShadows,M.clippingPlanes=N.clippingPlanes,M.clipIntersection=N.clipIntersection,M.displacementMap=N.displacementMap,M.displacementScale=N.displacementScale,M.displacementBias=N.displacementBias,M.wireframeLinewidth=N.wireframeLinewidth,M.linewidth=N.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=i.properties.get(M);Y.light=k}return M}function S(I,N,k,b,M){if(I.visible===!1)return;if(I.layers.test(N.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Rn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld);let X=e.update(I),P=I.material;if(Array.isArray(P)){let B=X.groups;for(let V=0,Q=B.length;V<Q;V++){let H=B[V],pe=P[H.materialIndex];if(pe&&pe.visible){let ve=E(I,pe,b,M);I.onBeforeShadow(i,I,N,k,X,ve,H),i.renderBufferDirect(k,null,X,ve,I,H),I.onAfterShadow(i,I,N,k,X,ve,H)}}}else if(P.visible){let B=E(I,P,b,M);I.onBeforeShadow(i,I,N,k,X,B,null),i.renderBufferDirect(k,null,X,B,I,null),I.onAfterShadow(i,I,N,k,X,B,null)}}let Y=I.children;for(let X=0,P=Y.length;X<P;X++)S(Y[X],N,k,b,M)}function L(I){I.target.removeEventListener("dispose",L);for(let k in l){let b=l[k],M=I.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var I0={[Va]:Ha,[Ga]:qa,[Wa]:Ya,[Ai]:Xa,[Ha]:Va,[qa]:Ga,[Ya]:Wa,[Xa]:Ai};function P0(i,e){function t(){let U=!1,G=new mt,he=null,fe=new mt(0,0,0,0);return{setMask:function(de){he!==de&&!U&&(i.colorMask(de,de,de,de),he=de)},setLocked:function(de){U=de},setClear:function(de,le,Se,Ne,Xe){Xe===!0&&(de*=Ne,le*=Ne,Se*=Ne),G.set(de,le,Se,Ne),fe.equals(G)===!1&&(i.clearColor(de,le,Se,Ne),fe.copy(G))},reset:function(){U=!1,he=null,fe.set(-1,0,0,0)}}}function n(){let U=!1,G=!1,he=null,fe=null,de=null;return{setReversed:function(le){if(G!==le){let Se=e.get("EXT_clip_control");le?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),G=le;let Ne=de;de=null,this.setClear(Ne)}},getReversed:function(){return G},setTest:function(le){le?ce(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(le){he!==le&&!U&&(i.depthMask(le),he=le)},setFunc:function(le){if(G&&(le=I0[le]),fe!==le){switch(le){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=le}},setLocked:function(le){U=le},setClear:function(le){de!==le&&(G&&(le=1-le),i.clearDepth(le),de=le)},reset:function(){U=!1,he=null,fe=null,de=null,G=!1}}}function s(){let U=!1,G=null,he=null,fe=null,de=null,le=null,Se=null,Ne=null,Xe=null;return{setTest:function(qe){U||(qe?ce(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(qe){G!==qe&&!U&&(i.stencilMask(qe),G=qe)},setFunc:function(qe,_t,Rt){(he!==qe||fe!==_t||de!==Rt)&&(i.stencilFunc(qe,_t,Rt),he=qe,fe=_t,de=Rt)},setOp:function(qe,_t,Rt){(le!==qe||Se!==_t||Ne!==Rt)&&(i.stencilOp(qe,_t,Rt),le=qe,Se=_t,Ne=Rt)},setLocked:function(qe){U=qe},setClear:function(qe){Xe!==qe&&(i.clearStencil(qe),Xe=qe)},reset:function(){U=!1,G=null,he=null,fe=null,de=null,le=null,Se=null,Ne=null,Xe=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,A=null,E=null,S=null,L=null,I=null,N=new Ye(0,0,0),k=0,b=!1,M=null,O=null,Y=null,X=null,P=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Q>=2);let pe=null,ve={},ge=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),De=new mt().fromArray(ge),Le=new mt().fromArray(Re);function ze(U,G,he,fe){let de=new Uint8Array(4),le=i.createTexture();i.bindTexture(U,le),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<he;Se++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(G+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return le}let oe={};oe[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Ai),xe(!1),_e(Il),ce(i.CULL_FACE),ue(Xn);function ce(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Me(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ie(U,G){return d[U]!==G?(i.bindFramebuffer(U,G),d[U]=G,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=G),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=G),!0):!1}function we(U,G){let he=m,fe=!1;if(U){he=f.get(G),he===void 0&&(he=[],f.set(G,he));let de=U.textures;if(he.length!==de.length||he[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Se=de.length;le<Se;le++)he[le]=i.COLOR_ATTACHMENT0+le;he.length=de.length,fe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,fe=!0);fe&&i.drawBuffers(he)}function Oe(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let z={[oi]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};z[_h]=i.MIN,z[xh]=i.MAX;let y={[vh]:i.ZERO,[yh]:i.ONE,[Mh]:i.SRC_COLOR,[ma]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[Eh]:i.DST_COLOR,[bh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[wh]:i.ONE_MINUS_DST_ALPHA,[Rh]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(U,G,he,fe,de,le,Se,Ne,Xe,qe){if(U===Xn){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),U!==ph){if(U!==g||qe!==b){if((p!==oi||S!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,S=oi),qe)switch(U){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,E=null,L=null,I=null,N.set(0,0,0),k=0,g=U,b=qe}return}de=de||G,le=le||he,Se=Se||fe,(G!==p||de!==S)&&(i.blendEquationSeparate(z[G],z[de]),p=G,S=de),(he!==A||fe!==E||le!==L||Se!==I)&&(i.blendFuncSeparate(y[he],y[fe],y[le],y[Se]),A=he,E=fe,L=le,I=Se),(Ne.equals(N)===!1||Xe!==k)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Xe),N.copy(Ne),k=Xe),g=U,b=!1}function ae(U,G){U.side===Pt?Me(i.CULL_FACE):ce(i.CULL_FACE);let he=U.side===Gt;G&&(he=!he),xe(he),U.blending===Ti&&U.transparent===!1?ue(Xn):ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let fe=U.stencilWrite;o.setTest(fe),fe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function _e(U){U!==uh?(ce(i.CULL_FACE),U!==O&&(U===Il?i.cullFace(i.BACK):U===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),O=U}function Ae(U){U!==Y&&(V&&i.lineWidth(U),Y=U)}function be(U,G,he){U?(ce(i.POLYGON_OFFSET_FILL),(X!==G||P!==he)&&(i.polygonOffset(G,he),X=G,P=he)):Me(i.POLYGON_OFFSET_FILL)}function Ue(U){U?ce(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function We(U){U===void 0&&(U=i.TEXTURE0+B-1),pe!==U&&(i.activeTexture(U),pe=U)}function $e(U,G,he){he===void 0&&(pe===null?he=i.TEXTURE0+B-1:he=pe);let fe=ve[he];fe===void 0&&(fe={type:void 0,texture:void 0},ve[he]=fe),(fe.type!==U||fe.texture!==G)&&(pe!==he&&(i.activeTexture(he),pe=he),i.bindTexture(U,G||oe[U]),fe.type=U,fe.texture=G)}function C(){let U=ve[pe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function u(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function T(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function R(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(U){De.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),De.copy(U))}function se(U){Le.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Le.copy(U))}function re(U,G){let he=l.get(G);he===void 0&&(he=new WeakMap,l.set(G,he));let fe=he.get(U);fe===void 0&&(fe=i.getUniformBlockIndex(G,U.name),he.set(U,fe))}function ie(U,G){let fe=l.get(G).get(U);c.get(G)!==fe&&(i.uniformBlockBinding(G,fe,U.__bindingPointIndex),c.set(G,fe))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pe=null,ve={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,A=null,E=null,S=null,L=null,I=null,N=new Ye(0,0,0),k=0,b=!1,M=null,O=null,Y=null,X=null,P=null,De.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Me,bindFramebuffer:Ie,drawBuffers:we,useProgram:Oe,setBlending:ue,setMaterial:ae,setFlipSided:xe,setCullFace:_e,setLineWidth:Ae,setPolygonOffset:be,setScissorTest:Ue,activeTexture:We,bindTexture:$e,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:u,texImage2D:j,texImage3D:F,updateUBOMapping:re,uniformBlockBinding:ie,texStorage2D:W,texStorage3D:te,texSubImage2D:T,texSubImage3D:D,compressedTexSubImage2D:R,compressedTexSubImage3D:J,scissor:K,viewport:se,reset:me}}function D0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return m?new OffscreenCanvas(C,v):us("canvas")}function x(C,v,u){let T=1,D=$e(C);if((D.width>u||D.height>u)&&(T=u/Math.max(D.width,D.height)),T<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let R=Math.floor(T*D.width),J=Math.floor(T*D.height);d===void 0&&(d=_(R,J));let W=v?_(R,J):d;return W.width=R,W.height=J,W.getContext("2d").drawImage(C,0,0,R,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+R+"x"+J+")."),W}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,v,u,T,D=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let R=v;if(v===i.RED&&(u===i.FLOAT&&(R=i.R32F),u===i.HALF_FLOAT&&(R=i.R16F),u===i.UNSIGNED_BYTE&&(R=i.R8)),v===i.RED_INTEGER&&(u===i.UNSIGNED_BYTE&&(R=i.R8UI),u===i.UNSIGNED_SHORT&&(R=i.R16UI),u===i.UNSIGNED_INT&&(R=i.R32UI),u===i.BYTE&&(R=i.R8I),u===i.SHORT&&(R=i.R16I),u===i.INT&&(R=i.R32I)),v===i.RG&&(u===i.FLOAT&&(R=i.RG32F),u===i.HALF_FLOAT&&(R=i.RG16F),u===i.UNSIGNED_BYTE&&(R=i.RG8)),v===i.RG_INTEGER&&(u===i.UNSIGNED_BYTE&&(R=i.RG8UI),u===i.UNSIGNED_SHORT&&(R=i.RG16UI),u===i.UNSIGNED_INT&&(R=i.RG32UI),u===i.BYTE&&(R=i.RG8I),u===i.SHORT&&(R=i.RG16I),u===i.INT&&(R=i.RG32I)),v===i.RGB_INTEGER&&(u===i.UNSIGNED_BYTE&&(R=i.RGB8UI),u===i.UNSIGNED_SHORT&&(R=i.RGB16UI),u===i.UNSIGNED_INT&&(R=i.RGB32UI),u===i.BYTE&&(R=i.RGB8I),u===i.SHORT&&(R=i.RGB16I),u===i.INT&&(R=i.RGB32I)),v===i.RGBA_INTEGER&&(u===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),u===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),u===i.UNSIGNED_INT&&(R=i.RGBA32UI),u===i.BYTE&&(R=i.RGBA8I),u===i.SHORT&&(R=i.RGBA16I),u===i.INT&&(R=i.RGBA32I)),v===i.RGB&&(u===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),u===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),v===i.RGBA){let J=D?$s:tt.getTransfer(T);u===i.FLOAT&&(R=i.RGBA32F),u===i.HALF_FLOAT&&(R=i.RGBA16F),u===i.UNSIGNED_BYTE&&(R=J===st?i.SRGB8_ALPHA8:i.RGBA8),u===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),u===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return(R===i.R16F||R===i.R32F||R===i.RG16F||R===i.RG32F||R===i.RGBA16F||R===i.RGBA32F)&&e.get("EXT_color_buffer_float"),R}function S(C,v){let u;return C?v===null||v===ui||v===bs?u=i.DEPTH24_STENCIL8:v===yn?u=i.DEPTH32F_STENCIL8:v===Ms&&(u=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===bs?u=i.DEPTH_COMPONENT24:v===yn?u=i.DEPTH_COMPONENT32F:v===Ms&&(u=i.DEPTH_COMPONENT16),u}function L(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Jt&&C.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function I(C){let v=C.target;v.removeEventListener("dispose",I),k(v),v.isVideoTexture&&h.delete(v)}function N(C){let v=C.target;v.removeEventListener("dispose",N),M(v)}function k(C){let v=n.get(C);if(v.__webglInit===void 0)return;let u=C.source,T=f.get(u);if(T){let D=T[v.__cacheKey];D.usedTimes--,D.usedTimes===0&&b(C),Object.keys(T).length===0&&f.delete(u)}n.remove(C)}function b(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let u=C.source,T=f.get(u);delete T[v.__cacheKey],a.memory.textures--}function M(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(v.__webglFramebuffer[T]))for(let D=0;D<v.__webglFramebuffer[T].length;D++)i.deleteFramebuffer(v.__webglFramebuffer[T][D]);else i.deleteFramebuffer(v.__webglFramebuffer[T]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[T])}else{if(Array.isArray(v.__webglFramebuffer))for(let T=0;T<v.__webglFramebuffer.length;T++)i.deleteFramebuffer(v.__webglFramebuffer[T]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let T=0;T<v.__webglColorRenderbuffer.length;T++)v.__webglColorRenderbuffer[T]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[T]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let u=C.textures;for(let T=0,D=u.length;T<D;T++){let R=n.get(u[T]);R.__webglTexture&&(i.deleteTexture(R.__webglTexture),a.memory.textures--),n.remove(u[T])}n.remove(C)}let O=0;function Y(){O=0}function X(){let C=O;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function P(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function B(C,v){let u=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&u.__version!==C.version){let T=C.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(u,C,v);return}}else C.isExternalTexture&&(u.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,u.__webglTexture,i.TEXTURE0+v)}function V(C,v){let u=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&u.__version!==C.version){oe(u,C,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,u.__webglTexture,i.TEXTURE0+v)}function Q(C,v){let u=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&u.__version!==C.version){oe(u,C,v);return}t.bindTexture(i.TEXTURE_3D,u.__webglTexture,i.TEXTURE0+v)}function H(C,v){let u=n.get(C);if(C.version>0&&u.__version!==C.version){ce(u,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,u.__webglTexture,i.TEXTURE0+v)}let pe={[_a]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},ve={[Jt]:i.NEAREST,[Vh]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},ge={[Xh]:i.NEVER,[$h]:i.ALWAYS,[qh]:i.LESS,[Xl]:i.LEQUAL,[Yh]:i.EQUAL,[Kh]:i.GEQUAL,[Zh]:i.GREATER,[Jh]:i.NOTEQUAL};function Re(C,v){if(v.type===yn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===gn||v.magFilter===Ka||v.magFilter===wr||v.magFilter===hi||v.minFilter===gn||v.minFilter===Ka||v.minFilter===wr||v.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,pe[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,pe[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,pe[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ve[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Jt||v.minFilter!==wr&&v.minFilter!==hi||v.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let u=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,u.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function De(C,v){let u=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",I));let T=v.source,D=f.get(T);D===void 0&&(D={},f.set(T,D));let R=P(v);if(R!==C.__cacheKey){D[R]===void 0&&(D[R]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,u=!0),D[R].usedTimes++;let J=D[C.__cacheKey];J!==void 0&&(D[C.__cacheKey].usedTimes--,J.usedTimes===0&&b(v)),C.__cacheKey=R,C.__webglTexture=D[R].texture}return u}function Le(C,v,u){return Math.floor(Math.floor(C/u)/v)}function ze(C,v,u,T){let R=C.updateRanges;if(R.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,u,T,v.data);else{R.sort((F,K)=>F.start-K.start);let J=0;for(let F=1;F<R.length;F++){let K=R[J],se=R[F],re=K.start+K.count,ie=Le(se.start,v.width,4),me=Le(K.start,v.width,4);se.start<=re+1&&ie===me&&Le(se.start+se.count-1,v.width,4)===ie?K.count=Math.max(K.count,se.start+se.count-K.start):(++J,R[J]=se)}R.length=J+1;let W=i.getParameter(i.UNPACK_ROW_LENGTH),te=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let F=0,K=R.length;F<K;F++){let se=R[F],re=Math.floor(se.start/4),ie=Math.ceil(se.count/4),me=re%v.width,U=Math.floor(re/v.width),G=ie,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,me,U,G,he,u,T,v.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,W),i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function oe(C,v,u){let T=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(T=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(T=i.TEXTURE_3D);let D=De(C,v),R=v.source;t.bindTexture(T,C.__webglTexture,i.TEXTURE0+u);let J=n.get(R);if(R.version!==J.__version||D===!0){t.activeTexture(i.TEXTURE0+u);let W=tt.getPrimaries(tt.workingColorSpace),te=v.colorSpace===Yn?null:tt.getPrimaries(v.colorSpace),j=v.colorSpace===Yn||W===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let F=x(v.image,!1,s.maxTextureSize);F=We(v,F);let K=r.convert(v.format,v.colorSpace),se=r.convert(v.type),re=E(v.internalFormat,K,se,v.colorSpace,v.isVideoTexture);Re(T,v);let ie,me=v.mipmaps,U=v.isVideoTexture!==!0,G=J.__version===void 0||D===!0,he=R.dataReady,fe=L(v,F);if(v.isDepthTexture)re=S(v.format===ws,v.type),G&&(U?t.texStorage2D(i.TEXTURE_2D,1,re,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,re,F.width,F.height,0,K,se,null));else if(v.isDataTexture)if(me.length>0){U&&G&&t.texStorage2D(i.TEXTURE_2D,fe,re,me[0].width,me[0].height);for(let de=0,le=me.length;de<le;de++)ie=me[de],U?he&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,K,se,ie.data):t.texImage2D(i.TEXTURE_2D,de,re,ie.width,ie.height,0,K,se,ie.data);v.generateMipmaps=!1}else U?(G&&t.texStorage2D(i.TEXTURE_2D,fe,re,F.width,F.height),he&&ze(v,F,K,se)):t.texImage2D(i.TEXTURE_2D,0,re,F.width,F.height,0,K,se,F.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&G&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,re,me[0].width,me[0].height,F.depth);for(let de=0,le=me.length;de<le;de++)if(ie=me[de],v.format!==ln)if(K!==null)if(U){if(he)if(v.layerUpdates.size>0){let Se=$l(ie.width,ie.height,v.format,v.type);for(let Ne of v.layerUpdates){let Xe=ie.data.subarray(Ne*Se/ie.data.BYTES_PER_ELEMENT,(Ne+1)*Se/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ne,ie.width,ie.height,1,K,Xe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,F.depth,K,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,re,ie.width,ie.height,F.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,F.depth,K,se,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,re,ie.width,ie.height,F.depth,0,K,se,ie.data)}else{U&&G&&t.texStorage2D(i.TEXTURE_2D,fe,re,me[0].width,me[0].height);for(let de=0,le=me.length;de<le;de++)ie=me[de],v.format!==ln?K!==null?U?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,K,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,de,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?he&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,K,se,ie.data):t.texImage2D(i.TEXTURE_2D,de,re,ie.width,ie.height,0,K,se,ie.data)}else if(v.isDataArrayTexture)if(U){if(G&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,re,F.width,F.height,F.depth),he)if(v.layerUpdates.size>0){let de=$l(F.width,F.height,v.format,v.type);for(let le of v.layerUpdates){let Se=F.data.subarray(le*de/F.data.BYTES_PER_ELEMENT,(le+1)*de/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,F.width,F.height,1,K,se,Se)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,K,se,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,F.width,F.height,F.depth,0,K,se,F.data);else if(v.isData3DTexture)U?(G&&t.texStorage3D(i.TEXTURE_3D,fe,re,F.width,F.height,F.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,K,se,F.data)):t.texImage3D(i.TEXTURE_3D,0,re,F.width,F.height,F.depth,0,K,se,F.data);else if(v.isFramebufferTexture){if(G)if(U)t.texStorage2D(i.TEXTURE_2D,fe,re,F.width,F.height);else{let de=F.width,le=F.height;for(let Se=0;Se<fe;Se++)t.texImage2D(i.TEXTURE_2D,Se,re,de,le,0,K,se,null),de>>=1,le>>=1}}else if(me.length>0){if(U&&G){let de=$e(me[0]);t.texStorage2D(i.TEXTURE_2D,fe,re,de.width,de.height)}for(let de=0,le=me.length;de<le;de++)ie=me[de],U?he&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K,se,ie):t.texImage2D(i.TEXTURE_2D,de,re,K,se,ie);v.generateMipmaps=!1}else if(U){if(G){let de=$e(F);t.texStorage2D(i.TEXTURE_2D,fe,re,de.width,de.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,se,F)}else t.texImage2D(i.TEXTURE_2D,0,re,K,se,F);g(v)&&p(T),J.__version=R.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ce(C,v,u){if(v.image.length!==6)return;let T=De(C,v),D=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+u);let R=n.get(D);if(D.version!==R.__version||T===!0){t.activeTexture(i.TEXTURE0+u);let J=tt.getPrimaries(tt.workingColorSpace),W=v.colorSpace===Yn?null:tt.getPrimaries(v.colorSpace),te=v.colorSpace===Yn||J===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let j=v.isCompressedTexture||v.image[0].isCompressedTexture,F=v.image[0]&&v.image[0].isDataTexture,K=[];for(let le=0;le<6;le++)!j&&!F?K[le]=x(v.image[le],!0,s.maxCubemapSize):K[le]=F?v.image[le].image:v.image[le],K[le]=We(v,K[le]);let se=K[0],re=r.convert(v.format,v.colorSpace),ie=r.convert(v.type),me=E(v.internalFormat,re,ie,v.colorSpace),U=v.isVideoTexture!==!0,G=R.__version===void 0||T===!0,he=D.dataReady,fe=L(v,se);Re(i.TEXTURE_CUBE_MAP,v);let de;if(j){U&&G&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,me,se.width,se.height);for(let le=0;le<6;le++){de=K[le].mipmaps;for(let Se=0;Se<de.length;Se++){let Ne=de[Se];v.format!==ln?re!==null?U?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,0,0,Ne.width,Ne.height,re,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,me,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,0,0,Ne.width,Ne.height,re,ie,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,me,Ne.width,Ne.height,0,re,ie,Ne.data)}}}else{if(de=v.mipmaps,U&&G){de.length>0&&fe++;let le=$e(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,me,le.width,le.height)}for(let le=0;le<6;le++)if(F){U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,K[le].width,K[le].height,re,ie,K[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,me,K[le].width,K[le].height,0,re,ie,K[le].data);for(let Se=0;Se<de.length;Se++){let Xe=de[Se].image[le].image;U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,0,0,Xe.width,Xe.height,re,ie,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,me,Xe.width,Xe.height,0,re,ie,Xe.data)}}else{U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,re,ie,K[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,me,re,ie,K[le]);for(let Se=0;Se<de.length;Se++){let Ne=de[Se];U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,0,0,re,ie,Ne.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,me,re,ie,Ne.image[le])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),R.__version=D.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Me(C,v,u,T,D,R){let J=r.convert(u.format,u.colorSpace),W=r.convert(u.type),te=E(u.internalFormat,J,W,u.colorSpace),j=n.get(v),F=n.get(u);if(F.__renderTarget=v,!j.__hasExternalTextures){let K=Math.max(1,v.width>>R),se=Math.max(1,v.height>>R);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,R,te,K,se,v.depth,0,J,W,null):t.texImage2D(D,R,te,K,se,0,J,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,T,D,F.__webglTexture,0,Ae(v)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,T,D,F.__webglTexture,R),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,v,u){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let T=v.depthTexture,D=T&&T.isDepthTexture?T.type:null,R=S(v.stencilBuffer,D),J=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=Ae(v);be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,R,v.width,v.height):u?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,R,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,R,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,C)}else{let T=v.textures;for(let D=0;D<T.length;D++){let R=T[D],J=r.convert(R.format,R.colorSpace),W=r.convert(R.type),te=E(R.internalFormat,J,W,R.colorSpace),j=Ae(v);u&&be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,te,v.width,v.height):be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,te,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,te,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=n.get(v.depthTexture);T.__renderTarget=v,(!T.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),B(v.depthTexture,0);let D=T.__webglTexture,R=Ae(v);if(v.depthTexture.format===hs)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else if(v.depthTexture.format===ws)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function Oe(C){let v=n.get(C),u=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let T=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),T){let D=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,T.removeEventListener("dispose",D)};T.addEventListener("dispose",D),v.__depthDisposeCallback=D}v.__boundDepthTexture=T}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(u)throw new Error("target.depthTexture not supported in Cube render targets");let T=C.texture.mipmaps;T&&T.length>0?we(v.__webglFramebuffer[0],C):we(v.__webglFramebuffer,C)}else if(u){v.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[T]),v.__webglDepthbuffer[T]===void 0)v.__webglDepthbuffer[T]=i.createRenderbuffer(),Ie(v.__webglDepthbuffer[T],C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=v.__webglDepthbuffer[T];i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,R)}}else{let T=C.texture.mipmaps;if(T&&T.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ie(v.__webglDepthbuffer,C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,R)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function z(C,v,u){let T=n.get(C);v!==void 0&&Me(T.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),u!==void 0&&Oe(C)}function y(C){let v=C.texture,u=n.get(C),T=n.get(v);C.addEventListener("dispose",N);let D=C.textures,R=C.isWebGLCubeRenderTarget===!0,J=D.length>1;if(J||(T.__webglTexture===void 0&&(T.__webglTexture=i.createTexture()),T.__version=v.version,a.memory.textures++),R){u.__webglFramebuffer=[];for(let W=0;W<6;W++)if(v.mipmaps&&v.mipmaps.length>0){u.__webglFramebuffer[W]=[];for(let te=0;te<v.mipmaps.length;te++)u.__webglFramebuffer[W][te]=i.createFramebuffer()}else u.__webglFramebuffer[W]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){u.__webglFramebuffer=[];for(let W=0;W<v.mipmaps.length;W++)u.__webglFramebuffer[W]=i.createFramebuffer()}else u.__webglFramebuffer=i.createFramebuffer();if(J)for(let W=0,te=D.length;W<te;W++){let j=n.get(D[W]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){u.__webglMultisampledFramebuffer=i.createFramebuffer(),u.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,u.__webglMultisampledFramebuffer);for(let W=0;W<D.length;W++){let te=D[W];u.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,u.__webglColorRenderbuffer[W]);let j=r.convert(te.format,te.colorSpace),F=r.convert(te.type),K=E(te.internalFormat,j,F,te.colorSpace,C.isXRRenderTarget===!0),se=Ae(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,K,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,u.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(u.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(u.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(R){t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture),Re(i.TEXTURE_CUBE_MAP,v);for(let W=0;W<6;W++)if(v.mipmaps&&v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Me(u.__webglFramebuffer[W][te],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,te);else Me(u.__webglFramebuffer[W],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);g(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){for(let W=0,te=D.length;W<te;W++){let j=D[W],F=n.get(j),K=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,F.__webglTexture),Re(K,j),Me(u.__webglFramebuffer,C,j,i.COLOR_ATTACHMENT0+W,K,0),g(j)&&p(K)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,T.__webglTexture),Re(W,v),v.mipmaps&&v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Me(u.__webglFramebuffer[te],C,v,i.COLOR_ATTACHMENT0,W,te);else Me(u.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,W,0);g(v)&&p(W),t.unbindTexture()}C.depthBuffer&&Oe(C)}function ue(C){let v=C.textures;for(let u=0,T=v.length;u<T;u++){let D=v[u];if(g(D)){let R=A(C),J=n.get(D).__webglTexture;t.bindTexture(R,J),p(R),t.unbindTexture()}}}let ae=[],xe=[];function _e(C){if(C.samples>0){if(be(C)===!1){let v=C.textures,u=C.width,T=C.height,D=i.COLOR_BUFFER_BIT,R=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(C),W=v.length>1;if(W)for(let j=0;j<v.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer);let te=C.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let j=0;j<v.length;j++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[j]);let F=n.get(v[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,u,T,0,0,u,T,D,i.NEAREST),c===!0&&(ae.length=0,xe.length=0,ae.push(i.COLOR_ATTACHMENT0+j),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ae.push(R),xe.push(R),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let j=0;j<v.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,J.__webglColorRenderbuffer[j]);let F=n.get(v[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ae(C){return Math.min(s.maxSamples,C.samples)}function be(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ue(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function We(C,v){let u=C.colorSpace,T=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||u!==Ri&&u!==Yn&&(tt.getTransfer(u)===st?(T!==ln||D!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",u)),v}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=z,this.setupRenderTarget=y,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=be}function L0(i,e){function t(n,s=Yn){let r,a=tt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===ln)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===eo)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Gl)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Er||n===Tr||n===Ar||n===Rr)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Ao||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Io||n===Po||n===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ur(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:U0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,_=null,x=typeof XRWebGLBinding<"u",g=new hc,p={},A=t.getContextAttributes(),E=null,S=null,L=[],I=[],N=new Qe,k=null,b=new Nt;b.viewport=new mt;let M=new Nt;M.viewport=new mt;let O=[b,M],Y=new ka,X=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ce=L[oe];return ce===void 0&&(ce=new ps,L[oe]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let ce=L[oe];return ce===void 0&&(ce=new ps,L[oe]=ce),ce.getGripSpace()},this.getHand=function(oe){let ce=L[oe];return ce===void 0&&(ce=new ps,L[oe]=ce),ce.getHandSpace()};function B(oe){let ce=I.indexOf(oe.inputSource);if(ce===-1)return;let Me=L[ce];Me!==void 0&&(Me.update(oe.inputSource,oe.frame,l||a),Me.dispatchEvent({type:oe.type,data:oe.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let oe=0;oe<L.length;oe++){let ce=I[oe];ce!==null&&(I[oe]=null,L[oe].disconnect(ce))}X=null,P=null,g.reset();for(let oe in p)delete p[oe];e.setRenderTarget(E),m=null,f=null,d=null,s=null,S=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),A.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(N),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ie=null,we=null;A.depth&&(we=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=A.stencil?ws:hs,Ie=A.stencil?bs:ui);let Oe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tn(f.textureWidth,f.textureHeight,{format:ln,type:vn,depthTexture:new hr(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Tn(m.framebufferWidth,m.framebufferHeight,{format:ln,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(oe){for(let ce=0;ce<oe.removed.length;ce++){let Me=oe.removed[ce],Ie=I.indexOf(Me);Ie>=0&&(I[Ie]=null,L[Ie].disconnect(Me))}for(let ce=0;ce<oe.added.length;ce++){let Me=oe.added[ce],Ie=I.indexOf(Me);if(Ie===-1){for(let Oe=0;Oe<L.length;Oe++)if(Oe>=I.length){I.push(Me),Ie=Oe;break}else if(I[Oe]===null){I[Oe]=Me,Ie=Oe;break}if(Ie===-1)break}let we=L[Ie];we&&we.connect(Me)}}let H=new $,pe=new $;function ve(oe,ce,Me){H.setFromMatrixPosition(ce.matrixWorld),pe.setFromMatrixPosition(Me.matrixWorld);let Ie=H.distanceTo(pe),we=ce.projectionMatrix.elements,Oe=Me.projectionMatrix.elements,z=we[14]/(we[10]-1),y=we[14]/(we[10]+1),ue=(we[9]+1)/we[5],ae=(we[9]-1)/we[5],xe=(we[8]-1)/we[0],_e=(Oe[8]+1)/Oe[0],Ae=z*xe,be=z*_e,Ue=Ie/(-xe+_e),We=Ue*-xe;if(ce.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(We),oe.translateZ(Ue),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),we[10]===-1)oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let $e=z+Ue,C=y+Ue,v=Ae-We,u=be+(Ie-We),T=ue*y/C*$e,D=ae*y/C*$e;oe.projectionMatrix.makePerspective(v,u,T,D,$e,C),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function ge(oe,ce){ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ce=oe.near,Me=oe.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),Y.near=M.near=b.near=ce,Y.far=M.far=b.far=Me,(X!==Y.near||P!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),X=Y.near,P=Y.far),Y.layers.mask=oe.layers.mask|6,b.layers.mask=Y.layers.mask&3,M.layers.mask=Y.layers.mask&5;let Ie=oe.parent,we=Y.cameras;ge(Y,Ie);for(let Oe=0;Oe<we.length;Oe++)ge(we[Oe],Ie);we.length===2?ve(Y,b,M):Y.projectionMatrix.copy(b.projectionMatrix),Re(oe,Y,Ie)};function Re(oe,ce,Me){Me===null?oe.matrix.copy(ce.matrixWorld):(oe.matrix.copy(Me.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ce.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ya*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(oe){c=oe,f!==null&&(f.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(oe){return p[oe]};let De=null;function Le(oe,ce){if(h=ce.getViewerPose(l||a),_=ce,h!==null){let Me=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ie=!1;Me.length!==Y.cameras.length&&(Y.cameras.length=0,Ie=!0);for(let y=0;y<Me.length;y++){let ue=Me[y],ae=null;if(m!==null)ae=m.getViewport(ue);else{let _e=d.getViewSubImage(f,ue);ae=_e.viewport,y===0&&(e.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(S))}let xe=O[y];xe===void 0&&(xe=new Nt,xe.layers.enable(y),xe.viewport=new mt,O[y]=xe),xe.matrix.fromArray(ue.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ue.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ae.x,ae.y,ae.width,ae.height),y===0&&(Y.matrix.copy(xe.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ie===!0&&Y.cameras.push(xe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let y=d.getDepthInformation(Me[0]);y&&y.isValid&&y.texture&&g.init(y,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let y=0;y<Me.length;y++){let ue=Me[y].camera;if(ue){let ae=p[ue];ae||(ae=new ur,p[ue]=ae);let xe=d.getCameraImage(ue);ae.sourceTexture=xe}}}}for(let Me=0;Me<L.length;Me++){let Ie=I[Me],we=L[Me];Ie!==null&&we!==void 0&&we.update(Ie,ce,l||a)}De&&De(oe,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let ze=new Iu;ze.setAnimationLoop(Le),this.setAnimationLoop=function(oe){De=oe},this.dispose=function(){}}},Oi=new _n,F0=new ht;function O0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,E,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,A,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),E=A.envMap,S=A.envMapRotation;E&&(g.envMap.value=E,Oi.copy(S),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Oi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,E){let S=E.program;n.uniformBlockBinding(A,S)}function l(A,E){let S=s[A.id];S===void 0&&(_(A),S=h(A),s[A.id]=S,A.addEventListener("dispose",g));let L=E.program;n.updateUBOMapping(A,L);let I=e.render.frame;r[A.id]!==I&&(f(A),r[A.id]=I)}function h(A){let E=d();A.__bindingPointIndex=E;let S=i.createBuffer(),L=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let E=s[A.id],S=A.uniforms,L=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let I=0,N=S.length;I<N;I++){let k=Array.isArray(S[I])?S[I]:[S[I]];for(let b=0,M=k.length;b<M;b++){let O=k[b];if(m(O,I,b,L)===!0){let Y=O.__offset,X=Array.isArray(O.value)?O.value:[O.value],P=0;for(let B=0;B<X.length;B++){let V=X[B],Q=x(V);typeof V=="number"||typeof V=="boolean"?(O.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,Y+P,O.__data)):V.isMatrix3?(O.__data[0]=V.elements[0],O.__data[1]=V.elements[1],O.__data[2]=V.elements[2],O.__data[3]=0,O.__data[4]=V.elements[3],O.__data[5]=V.elements[4],O.__data[6]=V.elements[5],O.__data[7]=0,O.__data[8]=V.elements[6],O.__data[9]=V.elements[7],O.__data[10]=V.elements[8],O.__data[11]=0):(V.toArray(O.__data,P),P+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,E,S,L){let I=A.value,N=E+"_"+S;if(L[N]===void 0)return typeof I=="number"||typeof I=="boolean"?L[N]=I:L[N]=I.clone(),!0;{let k=L[N];if(typeof I=="number"||typeof I=="boolean"){if(k!==I)return L[N]=I,!0}else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function _(A){let E=A.uniforms,S=0,L=16;for(let N=0,k=E.length;N<k;N++){let b=Array.isArray(E[N])?E[N]:[E[N]];for(let M=0,O=b.length;M<O;M++){let Y=b[M],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let P=0,B=X.length;P<B;P++){let V=X[P],Q=x(V),H=S%L,pe=H%Q.boundary,ve=H+pe;S+=pe,ve!==0&&L-ve<Q.storage&&(S+=L-ve),Y.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=Q.storage}}}let I=S%L;return I>0&&(S+=L-I),A.__size=S,A.__cache={},this}function x(A){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function g(A){let E=A.target;E.removeEventListener("dispose",g);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Oo=class{constructor(e={}){let{canvas:t=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,A=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1;this._outputColorSpace=Ct;let I=0,N=0,k=null,b=-1,M=null,O=new mt,Y=new mt,X=null,P=new Ye(0),B=0,V=t.width,Q=t.height,H=1,pe=null,ve=null,ge=new mt(0,0,V,Q),Re=new mt(0,0,V,Q),De=!1,Le=new ms,ze=!1,oe=!1,ce=new ht,Me=new $,Ie=new mt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function z(){return k===null?H:1}let y=n;function ue(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),y===null){let q="webgl2";if(y=ue(q,w),y===null)throw ue(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,xe,_e,Ae,be,Ue,We,$e,C,v,u,T,D,R,J,W,te,j,F,K,se,re,ie,me;function U(){ae=new ng(y),ae.init(),re=new L0(y,ae),xe=new Jm(y,ae,e,re),_e=new P0(y,ae),xe.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Ae=new rg(y),be=new x0,Ue=new D0(y,ae,_e,be,xe,re,Ae),We=new $m(S),$e=new tg(S),C=new uf(y),ie=new Ym(y,C),v=new ig(y,C,Ae,ie),u=new og(y,v,C,Ae),F=new ag(y,xe,Ue),W=new Km(be),T=new _0(S,We,$e,ae,xe,ie,W),D=new O0(S,be),R=new y0,J=new T0(ae),j=new qm(S,We,$e,_e,u,m,c),te=new C0(S,u,xe),me=new B0(y,Ae,xe,_e),K=new Zm(y,ae,Ae),se=new sg(y,ae,Ae),Ae.programs=T.programs,S.capabilities=xe,S.extensions=ae,S.properties=be,S.renderLists=R,S.shadowMap=te,S.state=_e,S.info=Ae}U();let G=new uc(S,y);this.xr=G,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(V,Q,!1))},this.getSize=function(w){return w.set(V,Q)},this.setSize=function(w,q,ee=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Q=q,t.width=Math.floor(w*H),t.height=Math.floor(q*H),ee===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(V*H,Q*H).floor()},this.setDrawingBufferSize=function(w,q,ee){V=w,Q=q,H=ee,t.width=Math.floor(w*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(O)},this.getViewport=function(w){return w.copy(ge)},this.setViewport=function(w,q,ee,ne){w.isVector4?ge.set(w.x,w.y,w.z,w.w):ge.set(w,q,ee,ne),_e.viewport(O.copy(ge).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Re)},this.setScissor=function(w,q,ee,ne){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,q,ee,ne),_e.scissor(Y.copy(Re).multiplyScalar(H).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(w){_e.setScissorTest(De=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){ve=w},this.getClearColor=function(w){return w.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,ee=!0){let ne=0;if(w){let Z=!1;if(k!==null){let ye=k.texture.format;Z=ye===io||ye===no||ye===to}if(Z){let ye=k.texture.type,Ee=ye===vn||ye===ui||ye===Ms||ye===bs||ye===ja||ye===Qa,Pe=j.getClearColor(),Ce=j.getClearAlpha(),ke=Pe.r,He=Pe.g,Fe=Pe.b;Ee?(_[0]=ke,_[1]=He,_[2]=Fe,_[3]=Ce,y.clearBufferuiv(y.COLOR,0,_)):(x[0]=ke,x[1]=He,x[2]=Fe,x[3]=Ce,y.clearBufferiv(y.COLOR,0,x))}else ne|=y.COLOR_BUFFER_BIT}q&&(ne|=y.DEPTH_BUFFER_BIT),ee&&(ne|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),j.dispose(),R.dispose(),J.dispose(),be.dispose(),We.dispose(),$e.dispose(),u.dispose(),ie.dispose(),me.dispose(),T.dispose(),G.dispose(),G.removeEventListener("sessionstart",Rt),G.removeEventListener("sessionend",bn),qt.stop()};function he(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=Ae.autoReset,q=te.enabled,ee=te.autoUpdate,ne=te.needsUpdate,Z=te.type;U(),Ae.autoReset=w,te.enabled=q,te.autoUpdate=ee,te.needsUpdate=ne,te.type=Z}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let q=w.target;q.removeEventListener("dispose",le),Se(q)}function Se(w){Ne(w),be.remove(w)}function Ne(w){let q=be.get(w).programs;q!==void 0&&(q.forEach(function(ee){T.releaseProgram(ee)}),w.isShaderMaterial&&T.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,ee,ne,Z,ye){q===null&&(q=we);let Ee=Z.isMesh&&Z.matrixWorld.determinant()<0,Pe=Yi(w,q,ee,ne,Z);_e.setMaterial(ne,Ee);let Ce=ee.index,ke=1;if(ne.wireframe===!0){if(Ce=v.getWireframeAttribute(ee),Ce===void 0)return;ke=2}let He=ee.drawRange,Fe=ee.attributes.position,Je=He.start*ke,nt=(He.start+He.count)*ke;ye!==null&&(Je=Math.max(Je,ye.start*ke),nt=Math.min(nt,(ye.start+ye.count)*ke)),Ce!==null?(Je=Math.max(Je,0),nt=Math.min(nt,Ce.count)):Fe!=null&&(Je=Math.max(Je,0),nt=Math.min(nt,Fe.count));let ut=nt-Je;if(ut<0||ut===1/0)return;ie.setup(Z,ne,Pe,ee,Ce);let rt,it=K;if(Ce!==null&&(rt=C.get(Ce),it=se,it.setIndex(rt)),Z.isMesh)ne.wireframe===!0?(_e.setLineWidth(ne.wireframeLinewidth*z()),it.setMode(y.LINES)):it.setMode(y.TRIANGLES);else if(Z.isLine){let Be=ne.linewidth;Be===void 0&&(Be=1),_e.setLineWidth(Be*z()),Z.isLineSegments?it.setMode(y.LINES):Z.isLineLoop?it.setMode(y.LINE_LOOP):it.setMode(y.LINE_STRIP)}else Z.isPoints?it.setMode(y.POINTS):Z.isSprite&&it.setMode(y.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))it.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Be=Z._multiDrawStarts,lt=Z._multiDrawCounts,et=Z._multiDrawCount,zt=Ce?C.get(Ce).bytesPerElement:1,Ln=be.get(ne).currentProgram.getUniforms();for(let kt=0;kt<et;kt++)Ln.setValue(y,"_gl_DrawID",kt),it.render(Be[kt]/zt,lt[kt])}else if(Z.isInstancedMesh)it.renderInstances(Je,ut,Z.count);else if(ee.isInstancedBufferGeometry){let Be=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,lt=Math.min(ee.instanceCount,Be);it.renderInstances(Je,ut,lt)}else it.render(Je,ut)};function Xe(w,q,ee){w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=Gt,w.needsUpdate=!0,xi(w,q,ee),w.side=kn,w.needsUpdate=!0,xi(w,q,ee),w.side=Pt):xi(w,q,ee)}this.compile=function(w,q,ee=null){ee===null&&(ee=w),p=J.get(ee),p.init(q),E.push(p),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),w!==ee&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let ne=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ye=Z.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){let Pe=ye[Ee];Xe(Pe,ee,Z),ne.add(Pe)}else Xe(ye,ee,Z),ne.add(ye)}),p=E.pop(),ne},this.compileAsync=function(w,q,ee=null){let ne=this.compile(w,q,ee);return new Promise(Z=>{function ye(){if(ne.forEach(function(Ee){be.get(Ee).currentProgram.isReady()&&ne.delete(Ee)}),ne.size===0){Z(w);return}setTimeout(ye,10)}ae.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let qe=null;function _t(w){qe&&qe(w)}function Rt(){qt.stop()}function bn(){qt.start()}let qt=new Iu;qt.setAnimationLoop(_t),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(w){qe=w,G.setAnimationLoop(w),w===null?qt.stop():qt.start()},G.addEventListener("sessionstart",Rt),G.addEventListener("sessionend",bn),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(q),q=G.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,q,k),p=J.get(w,E.length),p.init(q),E.push(p),ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Le.setFromProjectionMatrix(ce,mn,q.reversedDepth),oe=this.localClippingEnabled,ze=W.init(this.clippingPlanes,oe),g=R.get(w,A.length),g.init(),A.push(g),G.enabled===!0&&G.isPresenting===!0){let ye=S.xr.getDepthSensingMesh();ye!==null&&_i(ye,q,-1/0,S.sortObjects)}_i(w,q,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(pe,ve),Oe=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Oe&&j.addToRenderList(g,w),this.info.render.frame++,ze===!0&&W.beginShadows();let ee=p.state.shadowsArray;te.render(ee,w,q),ze===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,Z=g.transmissive;if(p.setupLights(),q.isArrayCamera){let ye=q.cameras;if(Z.length>0)for(let Ee=0,Pe=ye.length;Ee<Pe;Ee++){let Ce=ye[Ee];Bs(ne,Z,w,Ce)}Oe&&j.render(w);for(let Ee=0,Pe=ye.length;Ee<Pe;Ee++){let Ce=ye[Ee];$n(g,w,Ce,Ce.viewport)}}else Z.length>0&&Bs(ne,Z,w,q),Oe&&j.render(w),$n(g,w,q);k!==null&&N===0&&(Ue.updateMultisampleRenderTarget(k),Ue.updateRenderTargetMipmap(k)),w.isScene===!0&&w.onAfterRender(S,w,q),ie.resetDefaultState(),b=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],ze===!0&&W.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function _i(w,q,ee,ne){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Le.intersectsSprite(w)){ne&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ce);let Ee=u.update(w),Pe=w.material;Pe.visible&&g.push(w,Ee,Pe,ee,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Le.intersectsObject(w))){let Ee=u.update(w),Pe=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ie.copy(Ee.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(ce)),Array.isArray(Pe)){let Ce=Ee.groups;for(let ke=0,He=Ce.length;ke<He;ke++){let Fe=Ce[ke],Je=Pe[Fe.materialIndex];Je&&Je.visible&&g.push(w,Ee,Je,ee,Ie.z,Fe)}}else Pe.visible&&g.push(w,Ee,Pe,ee,Ie.z,null)}}let ye=w.children;for(let Ee=0,Pe=ye.length;Ee<Pe;Ee++)_i(ye[Ee],q,ee,ne)}function $n(w,q,ee,ne){let Z=w.opaque,ye=w.transmissive,Ee=w.transparent;p.setupLightsView(ee),ze===!0&&W.setGlobalState(S.clippingPlanes,ee),ne&&_e.viewport(O.copy(ne)),Z.length>0&&wn(Z,q,ee),ye.length>0&&wn(ye,q,ee),Ee.length>0&&wn(Ee,q,ee),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Bs(w,q,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Tn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Ss:vn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ne.id],Ee=ne.viewport||O;ye.setSize(Ee.z*S.transmissionResolutionScale,Ee.w*S.transmissionResolutionScale);let Pe=S.getRenderTarget(),Ce=S.getActiveCubeFace(),ke=S.getActiveMipmapLevel();S.setRenderTarget(ye),S.getClearColor(P),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),Oe&&j.render(ee);let He=S.toneMapping;S.toneMapping=qn;let Fe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),ze===!0&&W.setGlobalState(S.clippingPlanes,ne),wn(w,ee,ne),Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let nt=0,ut=q.length;nt<ut;nt++){let rt=q[nt],it=rt.object,Be=rt.geometry,lt=rt.material,et=rt.group;if(lt.side===Pt&&it.layers.test(ne.layers)){let zt=lt.side;lt.side=Gt,lt.needsUpdate=!0,Hr(it,ee,ne,Be,lt,et),lt.side=zt,lt.needsUpdate=!0,Je=!0}}Je===!0&&(Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye))}S.setRenderTarget(Pe,Ce,ke),S.setClearColor(P,B),Fe!==void 0&&(ne.viewport=Fe),S.toneMapping=He}function wn(w,q,ee){let ne=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,ye=w.length;Z<ye;Z++){let Ee=w[Z],Pe=Ee.object,Ce=Ee.geometry,ke=Ee.group,He=Ee.material;He.allowOverride===!0&&ne!==null&&(He=ne),Pe.layers.test(ee.layers)&&Hr(Pe,q,ee,Ce,He,ke)}}function Hr(w,q,ee,ne,Z,ye){w.onBeforeRender(S,q,ee,ne,Z,ye),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(S,q,ee,ne,w,ye),Z.transparent===!0&&Z.side===Pt&&Z.forceSinglePass===!1?(Z.side=Gt,Z.needsUpdate=!0,S.renderBufferDirect(ee,q,ne,Z,w,ye),Z.side=kn,Z.needsUpdate=!0,S.renderBufferDirect(ee,q,ne,Z,w,ye),Z.side=Pt):S.renderBufferDirect(ee,q,ne,Z,w,ye),w.onAfterRender(S,q,ee,ne,Z,ye)}function xi(w,q,ee){q.isScene!==!0&&(q=we);let ne=be.get(w),Z=p.state.lights,ye=p.state.shadowsArray,Ee=Z.state.version,Pe=T.getParameters(w,Z.state,ye,q,ee),Ce=T.getProgramCacheKey(Pe),ke=ne.programs;ne.environment=w.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(w.isMeshStandardMaterial?$e:We).get(w.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",le),ke=new Map,ne.programs=ke);let He=ke.get(Ce);if(He!==void 0){if(ne.currentProgram===He&&ne.lightsStateVersion===Ee)return ks(w,Pe),He}else Pe.uniforms=T.getUniforms(w),w.onBeforeCompile(Pe,S),He=T.acquireProgram(Pe,Ce),ke.set(Ce,He),ne.uniforms=Pe.uniforms;let Fe=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=W.uniform),ks(w,Pe),ne.needsLights=Gr(w),ne.lightsStateVersion=Ee,ne.needsLights&&(Fe.ambientLightColor.value=Z.state.ambient,Fe.lightProbe.value=Z.state.probe,Fe.directionalLights.value=Z.state.directional,Fe.directionalLightShadows.value=Z.state.directionalShadow,Fe.spotLights.value=Z.state.spot,Fe.spotLightShadows.value=Z.state.spotShadow,Fe.rectAreaLights.value=Z.state.rectArea,Fe.ltc_1.value=Z.state.rectAreaLTC1,Fe.ltc_2.value=Z.state.rectAreaLTC2,Fe.pointLights.value=Z.state.point,Fe.pointLightShadows.value=Z.state.pointShadow,Fe.hemisphereLights.value=Z.state.hemi,Fe.directionalShadowMap.value=Z.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Fe.spotShadowMap.value=Z.state.spotShadowMap,Fe.spotLightMatrix.value=Z.state.spotLightMatrix,Fe.spotLightMap.value=Z.state.spotLightMap,Fe.pointShadowMap.value=Z.state.pointShadowMap,Fe.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=He,ne.uniformsList=null,He}function zs(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=As.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function ks(w,q){let ee=be.get(w);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function Yi(w,q,ee,ne,Z){q.isScene!==!0&&(q=we),Ue.resetTextureUnits();let ye=q.fog,Ee=ne.isMeshStandardMaterial?q.environment:null,Pe=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ri,Ce=(ne.isMeshStandardMaterial?$e:We).get(ne.envMap||Ee),ke=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,He=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Fe=!!ee.morphAttributes.position,Je=!!ee.morphAttributes.normal,nt=!!ee.morphAttributes.color,ut=qn;ne.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ut=S.toneMapping);let rt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,it=rt!==void 0?rt.length:0,Be=be.get(ne),lt=p.state.lights;if(ze===!0&&(oe===!0||w!==M)){let Tt=w===M&&ne.id===b;W.setState(ne,w,Tt)}let et=!1;ne.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==lt.state.version||Be.outputColorSpace!==Pe||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==Ce||ne.fog===!0&&Be.fog!==ye||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==W.numPlanes||Be.numIntersection!==W.numIntersection)||Be.vertexAlphas!==ke||Be.vertexTangents!==He||Be.morphTargets!==Fe||Be.morphNormals!==Je||Be.morphColors!==nt||Be.toneMapping!==ut||Be.morphTargetsCount!==it)&&(et=!0):(et=!0,Be.__version=ne.version);let zt=Be.currentProgram;et===!0&&(zt=xi(ne,q,Z));let Ln=!1,kt=!1,vi=!1,ot=zt.getUniforms(),Vt=Be.uniforms;if(_e.useProgram(zt.program)&&(Ln=!0,kt=!0,vi=!0),ne.id!==b&&(b=ne.id,kt=!0),Ln||M!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ot.setValue(y,"projectionMatrix",w.projectionMatrix),ot.setValue(y,"viewMatrix",w.matrixWorldInverse);let Dt=ot.map.cameraPosition;Dt!==void 0&&Dt.setValue(y,Me.setFromMatrixPosition(w.matrixWorld)),xe.logarithmicDepthBuffer&&ot.setValue(y,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&ot.setValue(y,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,kt=!0,vi=!0)}if(Z.isSkinnedMesh){ot.setOptional(y,Z,"bindMatrix"),ot.setOptional(y,Z,"bindMatrixInverse");let Tt=Z.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ot.setValue(y,"boneTexture",Tt.boneTexture,Ue))}Z.isBatchedMesh&&(ot.setOptional(y,Z,"batchingTexture"),ot.setValue(y,"batchingTexture",Z._matricesTexture,Ue),ot.setOptional(y,Z,"batchingIdTexture"),ot.setValue(y,"batchingIdTexture",Z._indirectTexture,Ue),ot.setOptional(y,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ot.setValue(y,"batchingColorTexture",Z._colorsTexture,Ue));let Yt=ee.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&F.update(Z,ee,zt),(kt||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,ot.setValue(y,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Vt.envMap.value=Ce,Vt.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(Vt.envMapIntensity.value=q.environmentIntensity),kt&&(ot.setValue(y,"toneMappingExposure",S.toneMappingExposure),Be.needsLights&&Zi(Vt,vi),ye&&ne.fog===!0&&D.refreshFogUniforms(Vt,ye),D.refreshMaterialUniforms(Vt,ne,H,Q,p.state.transmissionRenderTarget[w.id]),As.upload(y,zs(Be),Vt,Ue)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(As.upload(y,zs(Be),Vt,Ue),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&ot.setValue(y,"center",Z.center),ot.setValue(y,"modelViewMatrix",Z.modelViewMatrix),ot.setValue(y,"normalMatrix",Z.normalMatrix),ot.setValue(y,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Tt=ne.uniformsGroups;for(let Dt=0,Yo=Tt.length;Dt<Yo;Dt++){let yi=Tt[Dt];me.update(yi,zt),me.bind(yi,zt)}}return zt}function Zi(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function Gr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,q,ee){let ne=be.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),be.get(w.texture).__webglTexture=q,be.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let ee=be.get(w);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0};let qo=y.createFramebuffer();this.setRenderTarget=function(w,q=0,ee=0){k=w,I=q,N=ee;let ne=!0,Z=null,ye=!1,Ee=!1;if(w){let Ce=be.get(w);if(Ce.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(y.FRAMEBUFFER,null),ne=!1;else if(Ce.__webglFramebuffer===void 0)Ue.setupRenderTarget(w);else if(Ce.__hasExternalTextures)Ue.rebindTextures(w,be.get(w.texture).__webglTexture,be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Fe=w.depthTexture;if(Ce.__boundDepthTexture!==Fe){if(Fe!==null&&be.has(Fe)&&(w.width!==Fe.image.width||w.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ee=!0);let He=be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[q])?Z=He[q][ee]:Z=He[q],ye=!0):w.samples>0&&Ue.useMultisampledRTT(w)===!1?Z=be.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[ee]:Z=He,O.copy(w.viewport),Y.copy(w.scissor),X=w.scissorTest}else O.copy(ge).multiplyScalar(H).floor(),Y.copy(Re).multiplyScalar(H).floor(),X=De;if(ee!==0&&(Z=qo),_e.bindFramebuffer(y.FRAMEBUFFER,Z)&&ne&&_e.drawBuffers(w,Z),_e.viewport(O),_e.scissor(Y),_e.setScissorTest(X),ye){let Ce=be.get(w.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,ee)}else if(Ee){let Ce=q;for(let ke=0;ke<w.textures.length;ke++){let He=be.get(w.textures[ke]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+ke,He.__webglTexture,ee,Ce)}}else if(w!==null&&ee!==0){let Ce=be.get(w.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Ce.__webglTexture,ee)}b=-1},this.readRenderTargetPixels=function(w,q,ee,ne,Z,ye,Ee,Pe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce){_e.bindFramebuffer(y.FRAMEBUFFER,Ce);try{let ke=w.textures[Pe],He=ke.format,Fe=ke.type;if(!xe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-ne&&ee>=0&&ee<=w.height-Z&&(w.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Pe),y.readPixels(q,ee,ne,Z,re.convert(He),re.convert(Fe),ye))}finally{let ke=k!==null?be.get(k).__webglFramebuffer:null;_e.bindFramebuffer(y.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,q,ee,ne,Z,ye,Ee,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce)if(q>=0&&q<=w.width-ne&&ee>=0&&ee<=w.height-Z){_e.bindFramebuffer(y.FRAMEBUFFER,Ce);let ke=w.textures[Pe],He=ke.format,Fe=ke.type;if(!xe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Je),y.bufferData(y.PIXEL_PACK_BUFFER,ye.byteLength,y.STREAM_READ),w.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Pe),y.readPixels(q,ee,ne,Z,re.convert(He),re.convert(Fe),0);let nt=k!==null?be.get(k).__webglFramebuffer:null;_e.bindFramebuffer(y.FRAMEBUFFER,nt);let ut=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Qh(y,ut,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Je),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,ye),y.deleteBuffer(Je),y.deleteSync(ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,ee=0){let ne=Math.pow(2,-ee),Z=Math.floor(w.image.width*ne),ye=Math.floor(w.image.height*ne),Ee=q!==null?q.x:0,Pe=q!==null?q.y:0;Ue.setTexture2D(w,0),y.copyTexSubImage2D(y.TEXTURE_2D,ee,0,0,Ee,Pe,Z,ye),_e.unbindTexture()};let jn=y.createFramebuffer(),Fc=y.createFramebuffer();this.copyTextureToTexture=function(w,q,ee=null,ne=null,Z=0,ye=null){ye===null&&(Z!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=Z,Z=0):ye=0);let Ee,Pe,Ce,ke,He,Fe,Je,nt,ut,rt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(ee!==null)Ee=ee.max.x-ee.min.x,Pe=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,ke=ee.min.x,He=ee.min.y,Fe=ee.isBox3?ee.min.z:0;else{let Yt=Math.pow(2,-Z);Ee=Math.floor(rt.width*Yt),Pe=Math.floor(rt.height*Yt),w.isDataArrayTexture?Ce=rt.depth:w.isData3DTexture?Ce=Math.floor(rt.depth*Yt):Ce=1,ke=0,He=0,Fe=0}ne!==null?(Je=ne.x,nt=ne.y,ut=ne.z):(Je=0,nt=0,ut=0);let it=re.convert(q.format),Be=re.convert(q.type),lt;q.isData3DTexture?(Ue.setTexture3D(q,0),lt=y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ue.setTexture2DArray(q,0),lt=y.TEXTURE_2D_ARRAY):(Ue.setTexture2D(q,0),lt=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,q.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,q.unpackAlignment);let et=y.getParameter(y.UNPACK_ROW_LENGTH),zt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Ln=y.getParameter(y.UNPACK_SKIP_PIXELS),kt=y.getParameter(y.UNPACK_SKIP_ROWS),vi=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,rt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,rt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,ke),y.pixelStorei(y.UNPACK_SKIP_ROWS,He),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Fe);let ot=w.isDataArrayTexture||w.isData3DTexture,Vt=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Yt=be.get(w),Tt=be.get(q),Dt=be.get(Yt.__renderTarget),Yo=be.get(Tt.__renderTarget);_e.bindFramebuffer(y.READ_FRAMEBUFFER,Dt.__webglFramebuffer),_e.bindFramebuffer(y.DRAW_FRAMEBUFFER,Yo.__webglFramebuffer);for(let yi=0;yi<Ce;yi++)ot&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,be.get(w).__webglTexture,Z,Fe+yi),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,be.get(q).__webglTexture,ye,ut+yi)),y.blitFramebuffer(ke,He,Ee,Pe,Je,nt,Ee,Pe,y.DEPTH_BUFFER_BIT,y.NEAREST);_e.bindFramebuffer(y.READ_FRAMEBUFFER,null),_e.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||be.has(w)){let Yt=be.get(w),Tt=be.get(q);_e.bindFramebuffer(y.READ_FRAMEBUFFER,jn),_e.bindFramebuffer(y.DRAW_FRAMEBUFFER,Fc);for(let Dt=0;Dt<Ce;Dt++)ot?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Yt.__webglTexture,Z,Fe+Dt):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Yt.__webglTexture,Z),Vt?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Tt.__webglTexture,ye,ut+Dt):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Tt.__webglTexture,ye),Z!==0?y.blitFramebuffer(ke,He,Ee,Pe,Je,nt,Ee,Pe,y.COLOR_BUFFER_BIT,y.NEAREST):Vt?y.copyTexSubImage3D(lt,ye,Je,nt,ut+Dt,ke,He,Ee,Pe):y.copyTexSubImage2D(lt,ye,Je,nt,ke,He,Ee,Pe);_e.bindFramebuffer(y.READ_FRAMEBUFFER,null),_e.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Vt?w.isDataTexture||w.isData3DTexture?y.texSubImage3D(lt,ye,Je,nt,ut,Ee,Pe,Ce,it,Be,rt.data):q.isCompressedArrayTexture?y.compressedTexSubImage3D(lt,ye,Je,nt,ut,Ee,Pe,Ce,it,rt.data):y.texSubImage3D(lt,ye,Je,nt,ut,Ee,Pe,Ce,it,Be,rt):w.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,ye,Je,nt,Ee,Pe,it,Be,rt.data):w.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,ye,Je,nt,rt.width,rt.height,it,rt.data):y.texSubImage2D(y.TEXTURE_2D,ye,Je,nt,Ee,Pe,it,Be,rt);y.pixelStorei(y.UNPACK_ROW_LENGTH,et),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,zt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ln),y.pixelStorei(y.UNPACK_SKIP_ROWS,kt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,vi),ye===0&&q.generateMipmaps&&y.generateMipmap(lt),_e.unbindTexture()},this.initRenderTarget=function(w){be.get(w).__webglFramebuffer===void 0&&Ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ue.setTextureCube(w,0):w.isData3DTexture?Ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ue.setTexture2DArray(w,0):Ue.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){I=0,N=0,k=null,_e.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Nu=[[.68,.9,.96,.93,.84,.83,.42,.28,.66,0],[.64,.94,.98,.91,.73,.6,.33,.32,.61,0],[.78,.98,1,.95,.89,.76,.39,.29,.62,1],[.59,.94,1,.99,.77,.53,.3,.39,.72,1],[.53,.99,.83,.99,.66,.42,.26,.38,.69,1],[.73,.94,.97,.94,.85,.66,.32,.29,.65,0],[.6,.95,.96,.92,.78,.47,.23,.33,.62,0],[.5,.98,1,.98,.7,.42,.28,.4,.73,1],[.5,.96,.92,1,.74,.4,.28,.38,.74,1],[.76,1,.97,1,.88,.69,.38,.29,.64,1],[.62,.98,.99,.98,.83,.58,.32,.34,.72,1],[.49,1,.9,1,.68,.39,.28,.39,.76,1],[.7,.99,.71,1,.78,.33,.27,.39,.72,1],[.16,.24,.52,.56,.27,.3,.22,.4,.68,1]];function pc(i,e,t){let n=new Ft,s=[],r=[],[a,o,c]=i.size,l=Nu[t]||Nu[0],h=!!i.formula,d=!!i.gravel,f=e.upgrades.includes("aero"),m=d?.355:h?.345:Math.min(.345,c*.29),_=h?.31:Math.min(.28,a*.145),x=d?.23:h?.075:Math.max(.09,c*.105),g=(ge,Re=0,De=.65)=>{let Le=new on({color:ge,metalness:Re,roughness:De});return r.push(Le),Le},p=g(globalThis.GarageRepublicModel.COLORS[e.color],.35,.35),A=g(2506313,.45,.22),E=g(2106408,.1,.76),S=g(1579547,0,.98),L=g(10266027,.78,.35),I=g(5132370,.65,.55),N=g(12790053,.15,.25),k=g(14477805,.3,.2);function b(ge,Re,De,Le=0,ze=0,oe=0){let ce=new xt(Re,De);return ce.position.set(Le,ze,oe),ge.add(ce),ce}function M(ge,Re,De,Le,ze,oe,ce,Me=n){return b(Me,new An(ge,Re,De),Le,ze,oe,ce)}function O(ge,Re){let De=[],Le=[];for(let[ce,Me,Ie,we]of ge){let Oe=Math.min(.1,Me*.22),z=(we-Ie)*.24;for(let[y,ue]of[[-Me+Oe,Ie],[-Me,Ie+z],[-Me,we-z],[-Me+Oe,we],[Me-Oe,we],[Me,we-z],[Me,Ie+z],[Me-Oe,Ie]])De.push(y,ue,ce)}for(let ce=0;ce<ge.length-1;ce++)for(let Me=0;Me<8;Me++){let Ie=ce*8+Me,we=ce*8+(Me+1)%8,Oe=Ie+8,z=we+8;Le.push(Ie,we,Oe,we,z,Oe)}for(let ce=1;ce<7;ce++)Le.push(0,ce+1,ce,(ge.length-1)*8,(ge.length-1)*8+ce,(ge.length-1)*8+ce+1);let ze=new It;ze.setAttribute("position",new dt(De,3)),ze.setIndex(Le),ze.computeVertexNormals();let oe=b(n,ze,Re);return oe.material.side=Pt,oe}let Y=i.physics.wheelbase/2,X=c*(h?.39:d?.58:.51),P=a*.5;O([[-o*.5,P*l[4],x,X*.76],[-o*.42,P*l[3],x,X*.93],[-Y,P*l[3],x,X],[-o*.03,P*l[2],x,X*.95],[Y,P*l[1],x,X*.9],[o*.43,P*l[1]*.87,x,X*.67],[o*.5,P*l[0],x,X*.54]],p);let B=-o*l[7],V=o*(.5-l[8])+o*.16,Q=P*l[5],H=V-B;O([[B,Q*.83,X*.96,X*1.04],[B+H*.28,Q,X*.98,c*.91],[B+H*.68,Q*.87,X*.98,c],[V,Q*.89,X*.96,X*1.04]],A),!h&&t!==6&&M(Q*1.65,.045,Math.max(.22,(V-B)*.55),p,0,c*.975,(V+B)/2);let pe=P-_*.5;for(let ge of[-Y,Y])for(let Re of[-1,1]){let De=new Ft;De.position.set(Re*pe,m,ge),n.add(De);let Le=new Ft;De.add(Le);let ze=b(Le,new an(m,m,_,24),S);ze.rotation.z=Math.PI/2;let oe=b(Le,new an(m*.69,m*.69,.032,20),L,Re*(_/2+.011));oe.rotation.z=Math.PI/2;let ce=b(Le,new an(m*.23,m*.23,.045,12),I,Re*(_/2+.033));ce.rotation.z=Math.PI/2;for(let Me=0;Me<(e.upgrades.includes("tires")?10:5);Me++){let Ie=e.upgrades.includes("tires")?10:5,we=Me*Math.PI*2/Ie,Oe=M(.026,m*.46,.033,I,Re*(_/2+.029),Math.cos(we)*m*.35,Math.sin(we)*m*.35,Le);Oe.rotation.x=we}s.push({pivot:De,roll:Le,front:ge>0,radius:m})}if(!h){for(let ge of[-1,1])M(a*.22,.065,.09,k,ge*a*.27,X*.66,o*.47),M(a*.24,.065,.07,N,ge*a*.29,X*.84,-o*.476),M(.1,.065,.19,E,ge*a*.42,X*.99,V-.08);M(a*.45,.09,.07,E,0,x+.07,o*.488)}if(l[9]||f){let ge=-o*.43,Re=Math.min(c*.94,X+.25);for(let De of[-1,1])M(.065,Re-X+.04,.12,E,De*a*.27,(Re+X)/2,ge);M(a*.88,.06,o*.083,E,0,Re,ge)}if((h||f)&&M(a*(h?.98:.89),.055,o*.083,E,0,x+.035,o*.45),h){M(a*.57,.09,o*.34,E,0,x+.055,-o*.02);for(let ge of[-1,1])M(a*.18,c*.28,o*.26,p,ge*a*.24,c*.2,-o*.045)}let ve=new rn().setFromObject(n);return n.userData.modelIndex=t,n.userData.bounds=ve.getSize(new $).toArray(),n.userData.wheelbase=i.physics.wheelbase,{group:n,wheels:s,radius:m,axle:Y,track:pe*2,materials:r}}function Fu(i){let e=new Ft,t=new Map,n=new Set(["bench","information","lamp","bin","shelter","water","bikeRack"]),s=c=>(t.has(c)||t.set(c,new on({color:c,roughness:.8})),t.get(c)),r=6186600,a=9202502,o=11117979;for(let c of i){if(!n.has(c.type)||!Array.isArray(c.p)||c.p.length!==3||!c.p.every(Number.isFinite)||!Number.isFinite(c.yawDeg))throw Error("Invalid scenery object");let l=new Ft;l.position.set(...c.p),l.rotation.y=c.yawDeg*Math.PI/180;let h=(f,m,_,x,g,p,A)=>{let E=new xt(new An(f,m,_),s(A));E.position.set(x,g,p),l.add(E)},d=(f,m,_,x,g,p)=>{let A=new xt(new an(f,f,m,8),s(p));A.position.set(_,x,g),l.add(A)};switch(c.type){case"bench":for(let f of[-.65,.65])h(.12,.45,.43,f,.225,0,r),h(.07,.82,.08,f,.41,-.22,r);for(let f=0;f<4;f++)h(1.7,.045,.095,0,.46,-.15+f*.1,a);for(let f=0;f<3;f++)h(1.7,.1,.045,0,.6+f*.115,-.24,a);break;case"information":for(let f of[-.45,.45])h(.065,1.8,.065,f,.9,0,r);h(1.16,.81,.065,0,1.45,0,r),h(1.08,.73,.02,0,1.45,.043,14868950),h(.9,.1,.015,0,1.72,.058,5862785);for(let f=0;f<4;f++)h(.74,.035,.01,0,1.53-f*.1,.058,10527904);break;case"lamp":d(.07,5.1,0,2.55,0,r),h(.7,.1,.12,.32,5.04,0,r),h(.29,.09,.18,.65,4.99,0,14935772);break;case"bin":d(.24,.8,0,.4,0,4805714),d(.27,.055,0,.825,0,r),h(.22,.045,.13,0,.86,0,2435368);break;case"shelter":for(let f of[-1.25,1.25])for(let m of[-.8,.8])h(.11,2.3,.11,f,1.15,m,r);h(2.85,.13,1.95,0,2.36,0,7568247),h(2.55,1.5,.07,0,1.22,-.8,a),h(2.3,.09,.4,0,.49,-.55,a);break;case"water":d(.11,1.1,0,.55,0,r),h(.28,.11,.28,0,1.1,0,o);break;case"bikeRack":for(let f of[-.5,0,.5])h(.055,.65,.055,f,.325,-.25,r),h(.055,.65,.055,f,.325,.25,r),h(.055,.055,.55,f,.65,0,r);break}l.userData.sourceId=c.id,e.add(l)}return e.userData.objectCount=i.length,e}(function(i){"use strict";let t=["#d7ad72","#58a7ae","#a84236","#d2d7d2","#6c6388","#5b7a59","#303b48","#c89057"],n=["Champagner","Petrolblau","Oxidrot","Kieselwei\xDF","Aubergine","Salbeigr\xFCn","Schiefer","Kupfer"],s=[{visualId:"meran-t1",physics:{mass:1080,front:.62,drive:"FWD",wheelbase:2.57,cg:.54,spring:.6,damper:.65,steer:.99,inertia:.9,aero:.04,torque:.96,peak:.58,shift:.21,gears:[.3,.48,.68,.86,1.05],gravel:.85},name:"Meran T1",style:"Kompakt \xB7 Frontantrieb",cost:0,partFactor:1,tier:0,speed:43,power:9.5,turn:1.04,brake:17,size:[1.71,3.83,1.43],shape:0},{visualId:"talvo-s2",physics:{mass:1190,front:.53,drive:"RWD",wheelbase:2.57,cg:.44,spring:.79,damper:.78,steer:1.1,inertia:.86,aero:.08,torque:1.02,peak:.7,shift:.19,gears:[.29,.45,.62,.8,.95,1.07],gravel:.85},name:"Talvo S2",style:"Coup\xE9 \xB7 Leichtbau",cost:11500,partFactor:1.4,tier:1,speed:53,power:11.5,turn:1.1,brake:19,size:[1.82,4.14,1.29],shape:1},{visualId:"varda-r4",physics:{mass:1315,front:.56,drive:"AWD",wheelbase:2.7,cg:.59,spring:.54,damper:.92,steer:1.15,inertia:1.04,aero:.1,torque:1.08,peak:.61,shift:.18,gears:[.27,.42,.58,.76,.93,1.06],gravel:1.17,track:1.7266,travel:.18,ride:.245},name:"Varda R4",style:"Rallye \xB7 Allrad",cost:26e3,partFactor:1.9,tier:2,speed:55,power:12.3,turn:1.04,brake:20,size:[1.94,4.12,1.5],shape:2,gravel:!0},{visualId:"orvi-k8",physics:{mass:1490,front:.52,drive:"RWD",wheelbase:2.87,cg:.4,spring:.88,damper:.87,steer:.94,inertia:1.08,aero:.21,torque:1.02,peak:.73,shift:.16,gears:[.28,.45,.61,.78,.94,1.07],gravel:.79},name:"Orvi K8",style:"GT \xB7 Heckantrieb",cost:55e3,partFactor:2.8,tier:3,speed:67,power:14.8,turn:1.16,brake:23,size:[1.96,4.56,1.24],shape:3},{visualId:"ivaro-p1",physics:{mass:1110,front:.44,drive:"RWD",wheelbase:3.01,cg:.31,spring:.98,damper:.97,steer:1.17,inertia:.83,aero:.47,torque:1.05,peak:.82,shift:.13,gears:[.25,.39,.53,.68,.83,.96,1.07],gravel:.73},name:"Ivaro P1",style:"Prototyp \xB7 Mittelmotor",cost:11e4,partFactor:4.2,tier:4,speed:78,power:17.2,turn:1.25,brake:26,size:[2.01,4.7,1.07],shape:4},{visualId:"novera-v6",physics:{mass:1710,front:.58,drive:"AWD",wheelbase:2.98,cg:.52,spring:.71,damper:.75,steer:.88,inertia:1.24,aero:.08,torque:1.06,peak:.54,shift:.18,gears:[.26,.39,.53,.67,.81,.94,1.07],gravel:.84},name:"Novera V6",style:"Sportlimousine \xB7 Allrad",cost:16500,partFactor:1.6,tier:1,speed:56,power:12,turn:1.04,brake:20,size:[1.88,4.65,1.42],shape:0,design:5},{visualId:"kairo-rs",physics:{mass:1015,front:.49,drive:"RWD",wheelbase:2.63,cg:.4,spring:.78,damper:.88,steer:1.32,inertia:.72,aero:.07,torque:1.01,peak:.73,shift:.17,gears:[.31,.49,.66,.82,.96,1.07],gravel:.87},name:"Kairo RS",style:"Roadster \xB7 Heckantrieb",cost:39e3,partFactor:2.3,tier:2,speed:62,power:13.6,turn:1.19,brake:22,size:[1.87,4.02,1.18],shape:1,design:6},{visualId:"velaris-v12",physics:{mass:1430,front:.42,drive:"RWD",wheelbase:2.97,cg:.36,spring:.91,damper:.89,steer:1.12,inertia:.96,aero:.29,torque:1.07,peak:.79,shift:.14,gears:[.27,.41,.55,.69,.83,.95,1.07],gravel:.76},name:"Velaris V12",style:"Supersport \xB7 Mittelmotor",cost:9e4,partFactor:3.5,tier:3,speed:75,power:16,turn:1.2,brake:25,size:[2.02,4.72,1.13],shape:3,design:7},{visualId:"aethon-x",physics:{mass:1570,front:.43,drive:"AWD",wheelbase:3.22,cg:.33,spring:.95,damper:.94,steer:1,inertia:1.1,aero:.43,torque:1.12,peak:.65,shift:.12,gears:[.24,.37,.5,.63,.77,.91,1.07],gravel:.75},name:"Aethon X",style:"Hypercar \xB7 Carbon-Monocoque",cost:19e4,partFactor:5.5,tier:4,speed:85,power:19.1,turn:1.28,brake:28,size:[2.06,4.91,1.06],shape:4,design:8},{visualId:"bravik-r6",physics:{mass:1350,front:.55,drive:"AWD",wheelbase:2.66,cg:.575,spring:.62,damper:1.02,steer:1.23,inertia:.95,aero:.14,torque:1.13,peak:.58,shift:.14,gears:[.25,.4,.55,.72,.9,1.07],gravel:1.21,track:1.791,travel:.16,ride:.235},name:"Bravik R6",style:"Rallye-Coup\xE9 \xB7 Allrad",cost:15e4,partFactor:4.8,tier:5,speed:64,power:15.2,turn:1.19,brake:24,size:[1.99,4.23,1.46],shape:2,design:9,gravel:!0},{visualId:"solis-gt",physics:{mass:1775,front:.52,drive:"RWD",wheelbase:3,cg:.42,spring:.83,damper:.91,steer:.91,inertia:1.25,aero:.23,torque:1.1,peak:.57,shift:.15,gears:[.25,.39,.53,.68,.82,.95,1.07],gravel:.8},name:"Solis GT",style:"Langstrecken-GT \xB7 V8",cost:3e5,partFactor:6.3,tier:5,speed:80,power:17.5,turn:1.26,brake:27,size:[2.04,4.76,1.21],shape:3,design:10},{visualId:"obsidian-r",physics:{mass:1810,front:.46,drive:"AWD",wheelbase:3.1,cg:.32,spring:.96,damper:.98,steer:.96,inertia:1.19,aero:.56,torque:1.17,peak:.49,shift:.1,gears:[.23,.36,.49,.62,.76,.9,1.07],gravel:.74},name:"Obsidian R",style:"Hypercar \xB7 Hybrid-Allrad",cost:72e4,partFactor:9,tier:7,speed:88,power:21.1,turn:1.32,brake:29,size:[2.08,4.88,1.04],shape:4,design:11},{visualId:"zenith-lmh",name:"Zenith LMH",style:"Le-Mans-Prototyp \xB7 Hybrid-Allrad",cost:115e4,partFactor:12,tier:8,speed:94,power:23.2,turn:1.46,brake:32,size:[2.04,5.08,1.1],shape:4,design:12,engineLayout:"rear",physics:{mass:1120,front:.47,drive:"AWD",wheelbase:3.15,cg:.31,spring:1.08,damper:1.08,steer:1.12,inertia:.87,aero:.83,torque:1.19,peak:.68,shift:.085,gears:[.22,.34,.47,.59,.72,.87,1.07],gravel:.69}},{visualId:"vortex-f1",name:"Vortex F1",style:"Formel-Rennwagen \xB7 Carbon-Monocoque",cost:195e4,partFactor:17,tier:9,speed:98,power:26,turn:1.66,brake:36,size:[2,5.42,1.06],shape:4,design:13,formula:!0,engineLayout:"rear",physics:{mass:810,front:.46,drive:"RWD",wheelbase:3.46,cg:.27,spring:1.21,damper:1.14,steer:1.28,inertia:.73,aero:1.12,torque:1.22,peak:.81,shift:.06,gears:[.21,.33,.45,.58,.71,.86,1.07],gravel:.61}}],r={tires:{name:"Sportreifen",group:"R\xE4der",cost:1600,description:"Mehr Grip am Kurvenausgang und auf nasser Fahrbahn."},brakes:{name:"Sportbremsen",group:"Bremsen",cost:1950,description:"K\xFCrzerer Bremsweg mit gr\xF6\xDFeren Scheiben und neuen Bel\xE4gen."},chassis:{name:"Gewindefahrwerk",group:"Fahrwerk",cost:1800,description:"Pr\xE4ziseres Einlenken und stabileres Fahrverhalten."},diff:{name:"Sperrdifferenzial",group:"Antrieb",cost:2700,description:"Mehr Traktion beim Beschleunigen aus engen Kurven."},engine:{name:"Sportansaugung",group:"Motor",cost:2200,description:"Verbessert Gasannahme und Durchzug."},turbo:{name:"Turbolader",group:"Motor",cost:3900,description:"Mehr Leistung und h\xF6here Endgeschwindigkeit.",tier:1},cooling:{name:"Aluminiumk\xFChler",group:"Motor",cost:2050,description:"H\xE4lt die Leistung auch bei l\xE4ngerer Vollgasfahrt stabil.",tier:1},gearbox:{name:"Renngetriebe",group:"Antrieb",cost:4800,description:"Engere G\xE4nge f\xFCr deutlich bessere Beschleunigung.",tier:2},weight:{name:"Leichtbaupaket",group:"Innenraum",cost:2400,description:"Weniger Gewicht f\xFCr schnellere Richtungswechsel.",tier:1},aero:{name:"Aero-Paket",group:"Karosserie",cost:3600,description:"Mehr Anpressdruck in schnellen Kurven.",tier:2}},a={wheel:["Serienrad","Sportfelge mit Niederquerschnittsreifen"],rotor:["Serienbremsscheibe","Gelochte Sportscheibe"],pads:["Serienbel\xE4ge","Sportbremsbel\xE4ge"],strut:["Serienfederbein","Gewindefederbein"],intake:["Serienfilterkasten","Offener Sportluftfilter"],hose:["Serienansaugschlauch","Verst\xE4rkter Silikonschlauch"],turbo:["Serienlader","Hochleistungslader"],seal:["Alte Dichtung","Neue Flanschdichtung"],cooling:["Serienk\xFChler","Aluminium-Rennk\xFChler"],diff:["Seriendifferenzial","Sperrdifferenzial"],gearbox:["Seriengetriebe","Renngetriebe"],seat:["Seriensitz","Carbon-Schalensitz"],wing:["Serienfl\xFCgel","Carbon-Heckfl\xFCgel"],mount:["Serienhalter","Fl\xFCgelhalterung"],splitter:["Seriensplitter","Carbon-Frontsplitter"],motor:["Gebrauchter \xD6lfilter","Neuer \xD6lfilter"]},o=(z,y)=>Object.fromEntries(y.map(ue=>[ue,_(z?.[ue],0,999,0)]).filter(([,ue])=>ue>0)),c=[{id:"balance",name:"Ausgewogen",description:"Serienabstimmung f\xFCr jede Strecke."},{id:"short",name:"Kurze \xDCbersetzung",description:"Kr\xE4ftigerer Antritt bei etwas weniger Endgeschwindigkeit."},{id:"grip",name:"Kurvenabstimmung",description:"Mehr Stabilit\xE4t und ein ruhigeres Heck."}],l={skin:["#f3c9a6","#c08d6b","#925f45","#603e35"],hair:["#242426","#765341","#ba8f56","#cac0b2"],suit:["#32566a","#88493d","#73815e","#434954"],head:["Kurzhaar","Locken","Seitenscheitel","Helm"]},h={s:1,h:0,o:0,a:0},d=[{name:"Hafenstra\xDFe",series:"Stra\xDFenrennen",setting:"Industriehafen",theme:"port",surface:"Asphalt",width:6.5,length:1740,target:1,limit:54,required:1,purse:1500,pace:30.3,turns:[[150,200,.0068],[548,194,-.0081],[942,255,.0055],[1400,210,-.0067]],hills:[[470,360,3],[1300,360,2]],scene:0},{name:"Kesselberg",series:"Club-Sprint",setting:"Bergstra\xDFe",theme:"alpine",surface:"Asphalt",width:5.7,length:2340,target:1,limit:64,required:2,purse:3200,pace:34.2,turns:[[210,215,-.0092],[465,234,.0105],[780,185,-.0119],[1095,285,.0066],[1570,245,.0103],[1940,252,-.0098]],hills:[[200,1050,43],[1270,860,29]],scene:1},{name:"Schieferwald",series:"Rallye",setting:"Wald und Steinbruch",theme:"forest",surface:"Schotter",width:5.2,length:2710,target:1,limit:76,required:2,purse:6e3,pace:37.2,turns:[[185,225,.0089],[505,230,-.0103],[824,200,.0106],[1140,219,-.0087],[1490,195,.01],[1805,266,-.0067],[2310,230,.0107]],hills:[[300,680,16],[1230,580,22],[1880,650,12]],scene:2},{name:"Bernstein-Ring",series:"GT-Meisterschaft",setting:"Permanenter Rundkurs",theme:"circuit",surface:"Asphalt",width:8.1,length:3490,target:1,limit:79,required:2,purse:11e3,pace:42.5,circuit:[[0,0],[0,310],[27,550],[172,665],[329,691],[461,602],[479,461],[378,365],[488,253],[516,72],[432,-132],[229,-243],[62,-213],[0,-108]],hills:[[1150,660,11],[2430,680,8]],scene:3},{name:"Nachtbogen",series:"Prototypen-Finale",setting:"Internationaler Rundkurs",theme:"night",surface:"Asphalt",width:9.3,length:4250,target:1,limit:92,required:1,purse:18500,pace:48.2,circuit:[[0,0],[0,455],[34,685],[171,792],[354,793],[474,713],[415,594],[495,495],[645,502],[807,389],[828,201],[691,104],[634,-106],[485,-256],[284,-282],[94,-174],[0,-98]],hills:[[860,740,14],[2380,850,17]],scene:4},{name:"Costa Aurelia",series:"K\xFCsten-Sprint",setting:"Mediterrane K\xFCstenstra\xDFe",surface:"Asphalt",width:6.4,length:3180,target:1,limit:110,required:2,purse:36e3,pace:37.5,scene:1,theme:"coast",turns:[[180,270,.0055],[520,220,-.009],[850,280,.006],[1190,260,-.0095],[1550,300,.0048],[1930,230,-.0079],[2360,260,.009],[2780,200,-.006]],hills:[[350,850,21],[1500,1e3,31]]},{name:"Redstone Canyon",series:"W\xFCsten-Rallye",setting:"Sandstein-Canyon und trockene Flussbetten",surface:"Schotter",width:5.8,length:3650,target:1,limit:125,required:2,purse:58e3,pace:37.5,scene:2,theme:"desert",turns:[[190,230,.008],[510,280,-.009],[890,230,.0085],[1280,270,-.006],[1700,220,.009],[2040,270,-.0095],[2430,280,.007],[2850,260,-.007],[3280,230,.006]],hills:[[240,900,23],[1500,850,38],[2700,620,19]]},{name:"Metropolis GP",series:"Hypercar-Meisterschaft",setting:"N\xE4chtlicher Stadtkurs",surface:"Asphalt",width:9.1,length:4650,target:1,limit:150,required:2,purse:9e4,pace:45.5,scene:4,theme:"city",circuit:[[0,0],[0,430],[40,680],[310,740],[510,650],[515,420],[430,265],[620,230],[760,100],[790,-130],[650,-310],[360,-330],[130,-240],[0,-110]],hills:[[1050,680,8],[2900,750,14]]},{name:"N\xFCrburgring GP",series:"Grand-Prix-Finale",setting:"Eifel \xB7 vollst\xE4ndiger Grand-Prix-Kurs",surface:"Asphalt",width:7.5,length:5148,target:1,limit:160,required:1,purse:145e3,pace:39,scene:3,theme:"nurburgring",geoReference:!0,circuit:[[0,0],[-278.03,-283.28],[-335.73,-339.95],[-363.51,-361.4],[-390.58,-381.52],[-450.91,-422.86],[-463.56,-424.52],[-471.59,-420.19],[-475.64,-410.19],[-472.94,-395.85],[-464.62,-364.18],[-451.27,-336.51],[-424.76,-288.39],[-422.63,-276.94],[-423.27,-262.49],[-428.24,-246.71],[-439.04,-232.04],[-450.06,-222.38],[-463.34,-215.6],[-478.62,-212.48],[-489.14,-212.93],[-553.01,-222.38],[-582.08,-230.27],[-607.87,-238.49],[-626.84,-250.16],[-637.28,-259.72],[-641.76,-269.61],[-641.97,-284.39],[-638.92,-298.72],[-626.13,-310.84],[-609.01,-315.84],[-578.45,-314.28],[-561.61,-314.95],[-551.81,-319.62],[-542.5,-330.28],[-540.65,-342.73],[-543.14,-373.51],[-548.47,-419.19],[-561.33,-493.43],[-568.29,-531.1],[-574.62,-563.44],[-580.58,-585.22],[-605.67,-660.9],[-627.91,-733.8],[-635.37,-756.36],[-636.72,-767.7],[-637.57,-778.48],[-634.37,-792.59],[-629.26,-804.6],[-621.58,-816.82],[-610.36,-827.6],[-602.4,-832.71],[-568.79,-848.72],[-528.64,-867.16],[-516.99,-875.83],[-510.67,-885.83],[-507.68,-894.72],[-507.18,-905.5],[-508.18,-911.5],[-512.02,-924.84],[-524.66,-937.07],[-574.9,-963.63],[-641.26,-1001.08],[-672.88,-1021.75],[-704.5,-1044.2],[-753.39,-1088.54],[-779.32,-1113.99],[-803.41,-1143.66],[-826.72,-1173.89],[-847.89,-1205.23],[-886.33,-1270.35],[-898.55,-1282.8],[-912.34,-1287.8],[-924.27,-1288.02],[-937.42,-1284.02],[-948.57,-1275.68],[-956.25,-1264.46],[-959.02,-1251.24],[-958.73,-1238.46],[-953.76,-1225.67],[-933.44,-1205.12],[-769.3,-1041.31],[-749.98,-1021.97],[-742.66,-1010.63],[-735.84,-995.19],[-731.01,-977.07],[-730.01,-952.73],[-733.85,-931.06],[-745.15,-897.28],[-747.99,-879.94],[-747.99,-851.27],[-742.94,-828.04],[-670.68,-602.67],[-639.27,-504.43],[-628.62,-465.98],[-630.61,-453.2],[-638.42,-438.3],[-644.11,-431.97],[-651.57,-427.86],[-775.56,-373.07],[-789.77,-360.85],[-797.44,-348.73],[-801.78,-334.29],[-802.77,-314.28],[-799.71,-301.17],[-792.47,-286.61],[-775.49,-264.83],[-670.04,-137.47],[-565.59,-10.45],[-554.29,-1.44],[-539.87,9],[-520.4,18.23],[-445.23,39.79],[-113.4,126.8],[-109.28,130.8],[-108.78,137.25],[-111.77,147.92],[-114.54,160.81],[-112.27,169.92],[-98.13,178.26],[-41.92,203.82],[-6.82,213.71],[113.54,241.71],[131.02,241.71],[147.01,233.82],[158.88,220.82],[164.85,208.93],[167.19,197.59],[167.05,180.81],[161.72,164.92],[2.56,2.56]],elevationProfile:[[0,0],[180,3.8],[450,-3.56],[650,-6.8],[800,-9.5],[925,-13.1],[1070,-14.5],[1230,-13.5],[1450,-18],[1680,-28],[1860,-34],[2050,-41],[2250,-46.5],[2480,-51.2],[2600,-49.4],[2820,-39],[3020,-29],[3300,-16],[3450,-11],[3670,-8],[4038,-19.76],[4200,-15],[4510,-8],[4610,-5.5],[4800,1.8],[4980,3.8],[5148,0]],widthProfile:[[0,7.5],[440,7.5],[550,8.7],[640,10.7],[780,9.5],[900,9.2],[1060,8.8],[1210,7.7],[1350,6.2],[1600,5.8],[1700,6.3],[1880,6],[2030,5.6],[2330,5.2],[2460,6.1],[2570,5.8],[2850,5.4],[3e3,5.6],[3300,5.8],[3440,6.2],[3650,6.2],[3880,6],[4070,6],[4430,6.4],[4520,6.7],[4560,6.4],[4670,6.7],[4890,7.1],[5050,7.5],[5148,7.5]],cornerMarkers:[{n:1,name:"Haug-Haken",d:642,sourceIndex:8},{n:2,name:"AMG Arena \u2013 Eingang",d:804,sourceIndex:13},{n:3,name:"AMG Arena \u2013 Links",d:1095,sourceIndex:27},{n:4,name:"AMG Arena \u2013 Ausgang",d:1212,sourceIndex:34},{n:5,name:"Kurve 5",d:1684,sourceIndex:48},{n:6,name:"Ford-Kurve",d:1879,sourceIndex:57},{n:7,name:"Goodyear-Kehre (Dunlop)",d:2476,sourceIndex:76},{n:8,name:"Michael-Schumacher-S \u2013 Links",d:2860,sourceIndex:85},{n:9,name:"Michael-Schumacher-S \u2013 Rechts",d:2990,sourceIndex:90},{n:10,name:"Ravenol-Kurve",d:3437,sourceIndex:96},{n:11,name:"Bit-Kurve",d:3635,sourceIndex:102},{n:12,name:"ADVAN-Bogen",d:4065,sourceIndex:110},{n:13,name:"NGK-Schikane \u2013 Links",d:4525,sourceIndex:115},{n:14,name:"NGK-Schikane \u2013 Rechts",d:4563,sourceIndex:119},{n:15,name:"Coca-Cola-Kurve",d:4888,sourceIndex:127}],source:"bacinger/f1-circuits (MIT)",hills:[],elevationDatum:623.95,elevationSource:{status:"estimated",method:"reference anchors, periodic monotone cubic",datum:"approximate absolute height"},runoffZones:[[510,744,-1,7,23,4,.78],[568,742,1,1.6,0,4,.9],[744,936,1,7,8,3,.78],[765,917,-1,1.8,0,3,.8],[948,1178,1,4,9,4,.75],[996,1157,-1,1.4,0,3,.85],[1146,1287,-1,6,9,3,.75],[1160,1280,1,1.6,0,3,.75],[1575,1788,1,3,15,4,.78],[1625,1778,-1,1.4,0,3,.85],[1750,1966,-1,4,16,5,.8],[1800,1945,1,1.6,0,3,.85],[2310,2598,-1,5,26,4,.82],[2380,2575,1,1.8,0,3,.85],[2750,2944,1,3.4,9,4,.8],[2800,2934,-1,1.7,0,3,.9],[2932,3065,-1,2.4,8,4,.75],[2940,3054,1,1.2,0,3,.82],[3318,3500,1,4,11,4,.75],[3380,3478,-1,1.6,0,3,.8],[3510,3750,-1,4,18,4,.75],[3580,3733,1,1.7,0,3,.8],[3990,4150,-1,3.5,12,4,.7],[4030,4140,1,1.2,0,3,.7],[4445,4547,1,5,10,3,1],[4490,4540,-1,2.8,0,3,1.1],[4530,4640,-1,6,7,3,1],[4540,4630,1,2.7,0,3,1.1],[4750,4980,-1,4,11,4,.75],[4790,4950,1,1.4,0,3,.8]],pit:{start:5025,end:365,width:7.8,side:1,wallOffset:1.15}},{name:"Alpenring GP",series:"Alpine Grand Prix",setting:"Permanente Rennstrecke \xB7 Alpenvorland",surface:"Asphalt",width:8.1,length:4820,target:1,limit:160,required:2,purse:105e3,pace:47,scene:3,theme:"alpine-gp",geoReference:!0,fictionalGP:!0,circuit:[[0,0],[0,310],[0,650],[45,780],[160,825],[285,775],[360,640],[420,505],[560,460],[715,510],[825,445],[840,300],[735,180],[565,155],[455,80],[435,-50],[545,-200],[505,-350],[340,-440],[180,-415],[45,-310],[0,-190]],elevationProfile:[[0,0],[400,1],[900,14],[1450,24],[1900,13],[2400,4],[2900,-9],[3400,-16],[3900,-4],[4400,0],[4820,0]],widthProfile:[[0,8.4],[630,8.4],[1e3,7.6],[1800,7.2],[2600,8],[3400,7.5],[4200,8.2],[4820,8.4]],hills:[],pit:{start:4680,end:340,width:7.8,side:1,wallOffset:1.15}},{name:"Solara GP",series:"Internationales Grand Prix Masters",setting:"Mediterranes Hochplateau \xB7 Rennsportanlage",surface:"Asphalt",width:8.5,length:5280,target:1,limit:170,required:2,purse:125e3,pace:49,scene:3,theme:"solara-gp",geoReference:!0,fictionalGP:!0,circuit:[[0,0],[0,400],[0,780],[50,910],[185,975],[395,970],[560,910],[640,765],[570,635],[440,625],[370,515],[450,400],[640,370],[810,470],[960,420],[1070,275],[1070,90],[960,-80],[775,-140],[660,-270],[560,-415],[370,-470],[190,-395],[55,-280],[0,-160]],elevationProfile:[[0,0],[500,3],[1100,12],[1600,17],[2200,7],[2800,0],[3400,-8],[4e3,-4],[4700,2],[5280,0]],widthProfile:[[0,9],[700,9],[1400,8],[2200,7.5],[3e3,8.5],[4100,7.8],[4800,9],[5280,9]],hills:[],pit:{start:5140,end:365,width:8,side:1,wallOffset:1.15}}],f=(z,y,ue)=>Math.min(ue,Math.max(y,z)),m=(z,y,ue,ae=y)=>Number.isFinite(z)?f(z,y,ue):ae,_=(...z)=>Math.floor(m(...z)),x=(z,y=z%t.length)=>({id:"car-"+z,model:z,color:y,km:0,wear:0,setup:"balance",parts:{}}),g=z=>typeof z=="string"&&/^[a-f0-9]{64}$/.test(z);function p(z){let y={};for(let[ue,ae]of Object.entries(z&&typeof z=="object"?z:{}).filter(([xe])=>g(xe)).slice(-4)){let xe={};for(let _e=0;_e<s.length;_e++){let Ae=ae?.[_e];if(!Ae||typeof Ae!="object")continue;let be=m(Ae.solo,0,1800),Ue=m(Ae.race,0,1800),We=_(Ae.bestPlace,0,5),$e=_(Ae.wins,0,999999),C=_(Ae.finishes,0,999999);(be||Ue)&&(xe[_e]={solo:be>=150?be:0,race:Ue>=150?Ue:0,bestPlace:We,wins:Math.min($e,C),finishes:C})}y[ue]=xe}return y}function A(z,y,ue,ae){if(!g(y)||!Number.isInteger(ue)||!s[ue]||!ae||!Number.isFinite(ae.time)||ae.time<150||ae.time>1800||![1,5].includes(ae.slots)||!Number.isInteger(ae.place)||ae.place<1||ae.place>ae.slots)return!1;let xe=p(z.nordschleife),_e=xe[y]||{},Ae=_e[ue]||{solo:0,race:0,bestPlace:0,wins:0,finishes:0},be=ae.slots===1?"solo":"race",Ue=Math.round(ae.time*100)/100;return Ae[be]=Math.min(Ae[be]||Ue,Ue),ae.slots===5&&(Ae.bestPlace=Math.min(Ae.bestPlace||ae.place,ae.place),Ae.finishes=Math.min(999999,Ae.finishes+1),ae.place===1&&(Ae.wins=Math.min(Ae.finishes,Ae.wins+1))),_e[ue]=Ae,delete xe[y],xe[y]=_e,z.nordschleife=p(xe),!0}let E=Object.freeze({required:2,purse:24e4,length:20832.12423558603,minTier:7,minUpgrades:5});function S(z){let y=_(z?.finishes,0,999999);return{finishes:y,wins:_(z?.wins,0,Math.min(y,999999)),bestTime:m(z?.bestTime,0,1800),bestPlace:_(z?.bestPlace,0,5)}}function L(z,y=z.selected){let ue=X(z,y);return!!ue&&z.job?.car!==ue.id&&k.every(ae=>z.results[ae].qualified>=d[ae].required)&&s[ue.model].tier>=E.minTier&&Le(ue).upgrades.length>=E.minUpgrades}function I(z,y,ue){if(!L(z,y)||ue?.slots!==5||!Number.isInteger(ue.place)||ue.place<1||ue.place>5||!Number.isFinite(ue.time)||ue.time<150||ue.time>1800)return 0;let ae=X(z,y),xe=S(z.nordschleifeFinal);xe.finishes=Math.min(999999,xe.finishes+1),ue.place===1&&(xe.wins=Math.min(xe.finishes,xe.wins+1)),xe.bestTime=Math.min(xe.bestTime||ue.time,ue.time),xe.bestPlace=Math.min(xe.bestPlace||ue.place,ue.place),z.nordschleifeFinal=xe;let _e=Math.round(E.purse*[1,.7,.5,.32,.2][ue.place-1]);return z.cash=Math.min(99999999,z.cash+_e),z.races=Math.min(9999999,z.races+1),ae.km=Math.min(1e7,ae.km+E.length/1e3),ae.wear=Math.min(85,ae.wear+16),_e}function N(z){let y=[1,2,3,4].includes(z?.version)?z:{},ue=y.version===1,ae=s.map((be,Ue)=>{let We=Array.isArray(y.cars)&&y.cars.find($e=>$e?.model===Ue);return We?{...x(Ue),color:_(We.color,0,t.length-1,Ue%t.length),wear:_(We.wear,0,85),km:m(We.km,0,1e7),setup:c.find($e=>$e.id===We.setup)?.id??"balance",parts:Object.fromEntries(Object.keys(r).filter($e=>We.parts?.[$e]===!0).map($e=>[$e,!0]))}:Ue===0?x(0):null}).filter(Boolean),xe=d.map((be,Ue)=>{let We=y.results?.[Ue],$e=[9,11,12,13,15][Ue],C=[3,3,3,2,1][Ue],v=ue?We?.points>=$e?C:0:_(We?.place,0,5),u=y.version===4?_(We?.qualified,0,be.required):v&&v<=C?be.required:0;return{place:v,time:ue?0:m(We?.time,0,360),qualified:u,legacyTimes:[0,1].map(T=>m((ue?We?.times:We?.legacyTimes)?.[T],0,180))}}),_e=null,Ae=y.job;return ae.some(be=>be.id===Ae?.car)&&(Object.hasOwn(r,Ae.id)||["service","paint"].includes(Ae.id))&&(_e={id:Ae.id,car:Ae.car,paint:_(Ae.paint,0,t.length-1),price:_(Ae.price,0,2e5),step:_(Ae.step,0,150),revision:Ae.revision===3?3:Ae.revision===2?2:1,fromStock:Ae.fromStock===!0&&Object.hasOwn(r,Ae.id)}),{version:4,cash:_(y.cash,0,99999999,4e3),garage:_(y.garage,0,2),tools:_(y.tools,0,1),races:_(y.races,0,9999999),selected:ae.some(be=>be.id===y.selected)?y.selected:ae[0].id,avatar:oe(y.avatar),results:xe,cars:ae,job:_e,nordschleife:p(y.nordschleife),nordschleifeFinal:S(y.nordschleifeFinal),inventory:{new:o(y.inventory?.new,Object.keys(r)),old:o(y.inventory?.old,Object.keys(a))}}}let k=Object.freeze([0,1,2,3,4,5,6,7,9,10,8]),b=z=>k.indexOf(z);function M(z){return k.find(y=>z.results[y].qualified<d[y].required)??k.at(-1)}function O(z,y){return b(y)>=0&&(b(y)<=b(M(z))||z.results[y].qualified>=d[y].required)}let Y=(z,y)=>b(M(z))>b(y),X=(z,y=z.selected)=>z.cars.find(ue=>ue.id===y),P=z=>[2,6,s.length][z.garage],B=z=>[4300,8100,0][z.garage],V=(z,y)=>Math.max(50,Math.ceil(y.wear*(z.tools?5:8)));function Q(z,y){let ue=r[y],ae=s[z?.model];return ue&&ae?Math.round(ue.cost*ae.partFactor/50)*50:0}function H(z,y){return Math.max(0,Q(z,y)-(r[y]?.cost||0))}function pe(z,y,ue,ae){if(!y||z.job)return 0;if(ue==="service")return y.wear?V(z,y):0;if(ue==="paint")return Number.isInteger(ae)&&t[ae]&&ae!==y.color?450:0;let xe=Object.hasOwn(r,ue)&&r[ue];return xe&&!y.parts[ue]&&(!xe.tier||xe.tier<=b(M(z)))?Q(y,ue):0}function ve(z,y){if(!Object.hasOwn(r,y)||z.job)return!1;let ue=r[y];return ue.cost>z.cash||(ue.tier||0)>b(M(z))||(z.inventory.new[y]||0)>=99?!1:(z.cash-=ue.cost,z.inventory.new[y]=(z.inventory.new[y]||0)+1,!0)}function ge(z,y,ue,ae,xe=!1){let _e=pe(z,y,ue,ae);if(!_e||xe&&(!Object.hasOwn(r,ue)||!z.inventory.new[ue]))return!1;let Ae=xe?H(y,ue):_e;return Ae>z.cash?!1:(xe&&z.inventory.new[ue]--,z.cash-=Ae,z.job={id:ue,car:y.id,paint:ae??0,price:Ae,step:0,revision:s[y.model].formula?3:2,fromStock:xe},!0)}function Re(z,y){let ue=z.job;if(!ue)return!1;let ae=X(z,ue.car);if(y){ue.id==="paint"?ae.color=ue.paint:ue.id==="service"?ae.wear=0:ae.parts[ue.id]=!0;let xe=i.GarageRepublicWork;if(xe){let _e=xe.plan(ue.id,ue.revision);for(let[Ae,be]of Object.entries(xe.inventory({...ue,step:_e.length},_e).old))z.inventory.old[Ae]=Math.min(999,(z.inventory.old[Ae]||0)+be)}}else ue.fromStock&&(z.inventory.new[ue.id]=(z.inventory.new[ue.id]||0)+1),z.cash+=ue.price;return z.job=null,!0}function De(z,y){if(z.job)return!1;let ue=s[y];if(ue){if(ue.tier>b(M(z))||z.cars.length>=P(z)||z.cars.some(xe=>xe.model===y)||ue.cost>z.cash)return!1;z.cash-=ue.cost;let ae=x(y);z.cars.push(ae),z.selected=ae.id}else if(y==="garage"&&B(z)&&z.cash>=B(z))z.cash-=B(z),z.garage++;else if(y==="tools"&&!z.tools&&z.cash>=1450)z.cash-=1450,z.tools=1;else return!1;return!0}function Le(z){return{model:z.model,color:z.color,wear:z.wear,setup:z.setup,upgrades:Object.keys(r).filter(y=>z.parts[y])}}function ze(z){return!z||!Number.isInteger(z.model)||!s[z.model]||!Number.isInteger(z.color)||!t[z.color]||!Number.isInteger(z.wear)||z.wear<0||z.wear>85||!c.some(y=>y.id===z.setup)||!Array.isArray(z.upgrades)||z.upgrades.length>Object.keys(r).length||z.upgrades.some(y=>!Object.hasOwn(r,y))?null:{model:z.model,color:z.color,wear:z.wear,setup:z.setup,upgrades:[...new Set(z.upgrades)]}}function oe(z){return{s:_(z?.s,0,3,h.s),h:_(z?.h,0,3,h.h),o:_(z?.o,0,3,h.o),a:_(z?.a,0,3,h.a)}}function ce(z,y){let ue=X(z);return{m:ue.model,c:ue.color,...oe(z.avatar),open:!!y}}function Me(z){return!z||!Number.isInteger(z.m)||!s[z.m]||!Number.isInteger(z.c)||!t[z.c]||typeof z.open!="boolean"||["s","h","o","a"].some(y=>!Number.isInteger(z[y])||z[y]<0||z[y]>3)?null:{m:z.m,c:z.c,...oe(z),open:z.open}}function Ie(z,y){let ue=s[z.model],ae=We=>Number(z.upgrades.includes(We)),xe=z.setup==="short",_e=ue.physics,Ae=z.setup==="grip",be=_e.mass*(1-.075*ae("weight"));return{physics:{..._e,mass:be,cg:_e.cg*(1-.09*ae("chassis")-.025*ae("weight")),spring:_e.spring+.13*ae("chassis"),damper:_e.damper+.12*ae("chassis"),steer:_e.steer+.09*ae("chassis")+.06*ae("weight"),inertia:_e.inertia*(1-.1*ae("weight")),aero:_e.aero+.16*ae("aero"),shift:_e.shift*(1-.29*ae("gearbox")),gears:_e.gears.map((We,$e)=>$e===_e.gears.length-1?We:We*(1-.045*ae("gearbox"))),diff:ae("diff"),gripSetup:Ae?1:0},speed:ue.speed+3*ae("engine")+8*ae("turbo")+3*ae("gearbox")-3*xe-z.wear*.065,power:ue.power+1.4*ae("engine")+2.4*ae("turbo")+2.3*ae("gearbox")+1.25*ae("weight")+1.8*xe-z.wear*.052,turn:ue.turn+.19*ae("tires")+.13*ae("chassis")+.1*ae("weight")+.14*ae("aero")+(z.setup==="grip"?.13:0)-(y.scene===2&&!ue.gravel?.21:0),brake:ue.brake+6*ae("brakes")+2*ae("tires"),traction:1+.17*ae("diff")+(ue.gravel?.12:0),fluids:ae("cooling")}}function we(z,y,ue,ae){let xe=X(z,ue);if(!xe||!ae)return 0;let _e=d[y],Ae=z.results[y],be=Math.round(_e.purse*[1,.7,.5,.32,.2][ae.place-1]);return Ae.place=Math.min(Ae.place||ae.place,ae.place),Ae.time=Math.min(Ae.time||ae.time,ae.time),Oe(_e,ae)&&(Ae.qualified=Math.min(_e.required,Ae.qualified+1)),z.cash+=be,z.races++,xe.km+=_e.length/1e3,xe.wear=Math.min(85,xe.wear+3+y),be}function Oe(z,y){return!!y&&y.place===1}i.GarageRepublicModel={CURRENCY:"\xA4",COLORS:t,PAINT_NAMES:n,MODELS:s,UPGRADES:r,SETUPS:c,AVATAR:l,COURSES:d,CAREER_ORDER:k,careerRank:b,courseUnlocked:O,careerAdvanced:Y,clamp:f,load:N,unlocked:M,carOf:X,capacity:P,garagePrice:B,partPrice:Q,stockSurcharge:H,jobPrice:pe,orderJob:ge,closeJob:Re,buyKit:ve,PART_LABELS:a,purchase:De,spec:Le,validSpec:ze,tune:Ie,settle:we,qualifies:Oe,recordNordschleife:A,cleanNordschleife:p,NORDSCHLEIFE_FINAL:E,nordschleifeEligible:L,settleNordschleifeFinal:I,avatarOf:oe,cardOf:ce,validCard:Me}})(globalThis);(function(i){"use strict";let e=i.GarageRepublicModel,{clamp:t}=e,n=1/120,s=3,r=Math.PI*2,a=(u,T,D)=>u+(T-u)*D,o={left:1,right:2,gas:4,brake:8,shift:16,recover:32},c=[{id:"sprint",name:"Streckenduell",value:3},{id:"drag",name:"Drag Race \xB7 \xBC Meile",value:5},{id:"time",name:"Zeitduell",value:7}],l=u=>c.find(T=>T.id===u)??c[0],h=u=>Number.isInteger(u)&&u>=0&&u<=63?u:0,d=u=>((u+Math.PI)%r+r)%r-Math.PI,f=[3,2,6,5],m=[1.9,-1.9,1.9,-1.9],_=["d","x","v","vx","finish","heat","hit","yaw","steering","gear","rpm","shiftLag","resetFor","slip","roll","pitch","load"],x=15,g=e.MODELS.map(({size:[u,T]})=>[u*.49,T*.49]),p=(u,T)=>u.widthAt?u.widthAt(T):u.width,A=(u,T)=>(T%u.length+u.length)%u.length,E=u=>(u=t(u,0,1),u*u*(3-2*u));function S(u,T,D){let R=A(u,T),J=D<0?-1:1,W=u.nordschleifeDevelopment?u.widthAt(T,J):p(u,T);if(u.nordschleifeDevelopment&&u.collisionAt){let me=u.collisionAt(T,J).distance,U=Math.min(W+.7,me);return{road:W,kerb:0,asphalt:U,gravel:U,grass:me,barrier:me,pit:0}}let te=.7,j=0,F=3,K=0;for(let[me,U,G,he,fe,de,le]of u.runoffZones||[]){if(G!==J||R<me-22||R>U+22)continue;let Se=E(Math.min((R-me+22)/34,(U+22-R)/34));te=Math.max(te,.7+(he-.7)*Se),j=Math.max(j,fe*Se),F=Math.max(F,3+(de-3)*Se),K=Math.max(K,le*Se)}let se=u.pit;if(se&&J===se.side&&(R>=se.start||R<=se.end)){let me=Math.min(R>=se.start?E((R-se.start)/36):1,R<=se.end?E((se.end-R)/36):1),U=W+1.15,G=W+3.7+(1.15-3.7)*me;return{road:W,kerb:0,asphalt:W+.7,gravel:W+.7,grass:W+3.7,barrier:G,pit:me,pitInner:G+.65,pitOuter:G+.65+se.width*me}}let ie=Math.max(te,K+.18);return{road:W,kerb:K,asphalt:W+ie,gravel:W+ie+j,grass:W+ie+j+F,barrier:W+ie+j+F,pit:0}}function L(u,T,D){if(!u.geoReference||u.drag)return Math.abs(D)>p(u,T)-.77?"grass":u.scene===2?"dirt":"road";let R=S(u,T,Math.sign(D)),J=Math.abs(D);if(J<=R.road)return"road";let W=u.nordschleifeDevelopment?u.shoulderMaterialAt?.(T,D):null;return W||(J<=R.road+R.kerb?"kerb":J<=R.asphalt?"runoff":J<=R.gravel?"gravel":"grass")}function I(u,T,D){return u.geoReference&&!u.drag?S(u,T,D).barrier:u.drag?u.width+(D>0&&u.scene>=3&&(T<220||T>u.length-240)?4.18:.94):u.scene===2?u.width+(u.theme==="desert"?6.5:5):u.theme==="coast"&&D>0?u.width+2.6:u.width+(D>0&&u.scene>=3&&(T<220||T>u.length-240)?4.18:3.4)}function N(u,T){return u.turns.reduce((D,[R,J,W])=>D+(T>R&&T<R+J?Math.sin((T-R)/J*Math.PI)**1.35*W:0),0)}function k(u,T,D){let R=(D%T+T)%T,J=0;for(;J<u.length-2&&u[J+1][0]<R;)J++;let[W,te]=u[J],[j,F]=u[J+1],K=t((R-W)/(j-W),0,1);return te+(F-te)*K*K*(3-2*K)}let b=new WeakMap;function M(u,T){if(!Array.isArray(u)||u.length<4||u[0][0]!==0||u.at(-1)[0]!==T||u.at(-1)[1]!==u[0][1]||u.some((F,K)=>!Array.isArray(F)||F.length!==2||!F.every(Number.isFinite)||K>0&&F[0]<=u[K-1][0]))throw Error("Invalid closed elevation profile");let D=u.length-1,R=[],J=[],W=[];for(let F=0;F<D;F++)R.push(u[F+1][0]-u[F][0]),J.push((u[F+1][1]-u[F][1])/R[F]);for(let F=0;F<D;F++){let K=(F+D-1)%D,se=J[K],re=J[F];if(se*re<=0){W.push(0);continue}let ie=2*R[F]+R[K],me=R[F]+2*R[K];W.push((ie+me)/(ie/se+me/re))}W.push(W[0]);let te=R.map((F,K)=>{let se=u[K][1],re=u[K+1][1]-se,ie=W[K]*F,me=W[K+1]*F;return{d:u[K][0],h:F,y:se,a:ie,b:3*re-2*ie-me,c:-2*re+ie+me}});function j(F){let K=(F%T+T)%T,se=0,re=D-1;for(;se<re;){let U=Math.ceil((se+re)/2);te[U].d<=K?se=U:re=U-1}let ie=te[se],me=(K-ie.d)/ie.h;return{y:ie.y+me*(ie.a+me*(ie.b+me*ie.c)),grade:(ie.a+me*(2*ie.b+3*me*ie.c))/ie.h}}return{sample:j,at:F=>j(F).y,gradeAt:F=>j(F).grade}}function O(u,T){if(u.elevationProfile)return b.has(u)||b.set(u,M(u.elevationProfile,u.length)),b.get(u).at(T);let D=u.circuit?(T%u.length+u.length)%u.length:T;return u.hills.reduce((R,[J,W,te])=>R+(D>J&&D<J+W?Math.sin((D-J)/W*Math.PI)**2*te:0),0)}function Y(u,T,D,R,J){return T.map((W,te)=>.5*(2*W+(D[te]-u[te])*J+(2*u[te]-5*W+4*D[te]-R[te])*J*J+(3*W-u[te]-3*D[te]+R[te])*J*J*J))}function X(u){let T=u.circuit,D=T.length,R=[],J=G=>T[(G%D+D)%D],W=G=>{let he=J(G-1),fe=J(G),de=J(G+1),le=Math.hypot(fe[0]-he[0],fe[1]-he[1]),Se=Math.hypot(de[0]-fe[0],de[1]-fe[1]),Ne=(fe[0]-he[0])/le+(de[0]-fe[0])/Se,Xe=(fe[1]-he[1])/le+(de[1]-fe[1])/Se,qe=Math.hypot(Ne,Xe)||1;return[Ne/qe,Xe/qe]};for(let G=0;G<D;G++){let he=J(G),fe=J(G+1),de=Math.hypot(fe[0]-he[0],fe[1]-he[1]),le=W(G),Se=W(G+1),Ne=Math.max(4,Math.ceil(de/1.5)),Xe=Math.min(de,Math.hypot(he[0]-J(G-1)[0],he[1]-J(G-1)[1])*2.5),qe=Math.min(de,Math.hypot(fe[0]-J(G+2)[0],fe[1]-J(G+2)[1])*2.5);for(let _t=0;_t<Ne;_t++){let Rt=_t/Ne,bn=Rt*Rt,qt=bn*Rt;R.push(he.map((_i,$n)=>(2*qt-3*bn+1)*_i+(qt-2*bn+Rt)*le[$n]*Xe+(-2*qt+3*bn)*fe[$n]+(qt-bn)*Se[$n]*qe))}}let te=0,j=R.map(([G,he],fe)=>{let[de,le]=R[(fe+1)%R.length],Se=de-G,Ne=le-he,Xe=Math.hypot(Se,Ne),qe=te;return te+=Xe,{x:G,z:he,dx:Se,dz:Ne,length:Xe,offset:qe}}),F=u.length/te,K=8,se=new Uint32Array(Math.ceil(te/K)+1);for(let G=0,he=0;G<se.length;G++){for(;he+1<j.length&&j[he+1].offset<=G*K;)he++;se[G]=he}function re(G){let he=(G/F%te+te)%te,fe=Math.floor(he/K),de=se[fe],le=Math.min(j.length-1,se[fe+1]);for(;de<le;){let Xe=Math.ceil((de+le)/2);j[Xe].offset<=he?de=Xe:le=Xe-1}let Se=j[de],Ne=(he-Se.offset)/Se.length;return{x:(Se.x+Se.dx*Ne)*F,z:(Se.z+Se.dz*Ne)*F}}function ie(G){let he=re(G-2.5),fe=re(G+2.5);return Math.atan2(fe.x-he.x,fe.z-he.z)}let me=G=>d(ie(G+5)-ie(G-5))/10,U=M(u.elevationProfile,u.length);return{...u,sourceLength:te,sampleCount:j.length,widthAt:G=>k(u.widthProfile,u.length,G),heightAt:U.at,gradeAt:U.gradeAt,curvatureAt:me,at(G){return{...re(G),heading:ie(G),y:U.at(G),k:me(G)}}}}function P(u){if(u.geoReference){let j=X(u);if(!u.fictionalGP)return j;let F=[];for(let K=50;K<j.length-50;K+=8){let se=j.at(K).k;Math.abs(se)<.0045||[-24,-16,-8,8,16,24].some(re=>Math.abs(j.at(K+re).k)>Math.abs(se))||(F.length&&K-F.at(-1).d<95?Math.abs(se)>Math.abs(F.at(-1).k)&&(F[F.length-1]={d:K,k:se}):F.push({d:K,k:se}))}return j.cornerMarkers=F.map(({d:K,k:se},re)=>({d:K,n:re+1,name:(se>0?"Rechts":"Links")+"kurve "+(re+1)})),j.runoffZones=F.flatMap(({d:K,k:se})=>{let re=se>0?-1:1,ie=Math.max(0,K-82),me=Math.min(j.length,K+76);return[[ie,me,re,5.4,Math.min(18,8+Math.abs(se)*230),4,.85],[ie,me,-re,1.9,0,3,.8]]}),j}let T=u.circuit,D=[];for(let j=0;j<T.length;j++){let F=K=>T[(j+K+T.length)%T.length];for(let K=0;K<90;K++)D.push(Y(F(-1),F(0),F(1),F(2),K/90))}let R=0,J=D.map(([j,F],K)=>{let[se,re]=D[(K+1)%D.length],ie=se-j,me=re-F,U=Math.hypot(ie,me),G=R;return R+=U,{x:j,z:F,dx:ie,dz:me,length:U,offset:G}}),W=u.length/R;function te(j){let F=(j/W%R+R)%R,K=0,se=J.length-1;for(;K<se;){let me=Math.ceil((K+se)/2);J[me].offset<=F?K=me:se=me-1}let re=J[K],ie=(F-re.offset)/re.length;return{x:(re.x+re.dx*ie)*W,z:(re.z+re.dz*ie)*W,heading:Math.atan2(re.dx,re.dz)}}return{...u,at(j){let F=te(j),K=te(j-4),se=te(j+4);return{...F,y:O(u,j),k:d(se.heading-K.heading)/8}}}}function B(u){if(u.circuit)return P(u);let T=0,D=-90,R=0,J=-90,W=[];for(let te=J;te<u.length+720;te+=s)W.push({x:T,y:O(u,te),z:D,heading:R,k:N(u,te)}),R+=N(u,te+s*.5)*s,T+=Math.sin(R)*s,D+=Math.cos(R)*s;return{...u,at(te){let j=t((te-J)/s,0,W.length-1.00001),F=Math.floor(j),K=j-F,se=W[F],re=W[F+1];return{x:se.x+(re.x-se.x)*K,y:se.y+(re.y-se.y)*K,z:se.z+(re.z-se.z)*K,heading:se.heading+(re.heading-se.heading)*K,k:se.k+(re.k-se.k)*K}}}}let V=e.COURSES.map(B),Q=e.COURSES.map(u=>B({...u,circuit:null,geoReference:!1,fictionalGP:!1,elevationProfile:null,widthProfile:null,cornerMarkers:null,runoffZones:null,pit:null,name:u.name+" \xB7 Drag Strip",series:"Drag Race",length:402.336,width:6.4,turns:[],hills:[],surface:"Asphalt",scene:u.scene<3?0:u.scene,theme:"drag",drag:!0})),H=[null,{models:[0,1,5,1],parts:["tires","engine"],pace:36,corner:.81},{models:[1,2,2,2],parts:["tires","chassis","diff"],pace:40,corner:.81},{models:[3,6,3,7],parts:["tires","chassis","engine"],pace:49,corner:.83},{models:[3,4,7,8],parts:["tires","chassis","engine","brakes"],pace:54,corner:.84},{models:[7,10,6,8],parts:["tires","chassis","engine","brakes"],pace:63,corner:.9},{models:[2,9,2,9],parts:["tires","chassis","diff","engine","brakes","weight"],pace:46,corner:.88},{models:[8,10,7,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff"],pace:65,corner:.91},{models:[8,11,10,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff","weight"],pace:47,corner:.85},{models:[11,8,10,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff","weight"],pace:49,corner:.86},{models:[11,8,11,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff","weight","gearbox"],pace:50,corner:.87}];function pe(u,T,D=!1,R="sprint"){R=D?l(R).id:"sprint";let J=R==="drag"?Q[u]:V[u],W=D?2:5,te=Array.from({length:W},(j,F)=>{let K=!D&&F>0,se=H[u],re=K?se?se.models[F-1]:Math.min(e.MODELS.length-1,Math.max(0,u-(F%3===0?1:0))):T[F].model,ie=K?{model:re,color:f[F-1],wear:0,setup:se?"grip":"balance",upgrades:se?se.parts.slice(0,se.parts.length-(F===1?2:F===3?1:0)):[]}:T[F];return{id:F,bot:K,profile:ie,stats:e.tune(ie,J),d:D?0:-Math.floor(F/2)*10,x:D?F?1.8:-1.8:F===0?-1.9:m[F-1],v:0,vx:0,finish:0,heat:0,hit:0,yaw:0,steering:0,gear:1,rpm:0,shiftLag:0,shiftHeld:!1,resetFor:0,resetHeld:!1,impactX:0,slip:0,roll:0,pitch:0,load:0}});return{index:u,track:J,cars:te,online:D,mode:R,countdown:3,elapsed:0,done:!1,acc:0,seq:0,last:-1}}function ve(u,T,D=!1,R=!1){if(!u?.nordschleifeDevelopment||typeof u.roadAt!="function"||!Number.isFinite(u.length)||u.length<=0)throw Error("Development track required");let J=e.validSpec(T);if(!J)throw Error("Invalid development vehicle");let W=pe(8,[J],!1);W.track=u,R&&(D=!0),D||(W.cars=W.cars.slice(0,1));let te=W.cars[0];if(te.stats=e.tune(J,u),te.d=0,te.x=0,D)for(let j=1;j<W.cars.length;j++){let F=W.cars[j],K=R?{model:[11,12,11,13][j-1],color:(J.color+j)%e.COLORS.length,wear:0,setup:"grip",upgrades:Object.keys(e.UPGRADES).filter(re=>j!==1||re!=="gearbox")}:null;F.profile=K||{...J,color:(J.color+j)%e.COLORS.length,upgrades:[...J.upgrades]},F.stats=e.tune(F.profile,u),F.d=-j*8;let se=e.MODELS[F.profile.model].size[0]/2+.2;F.x=t(j%2?1.5:-1.5,-u.widthAt(F.d,-1)+se,u.widthAt(F.d,1)-se)}return W.development=!0,W.nordschleifeCareer=R,W}function ge(u,T,D,R,J){let W=u.stats.speed,te=u.stats.physics,j=te.gears;u.shiftLag=Math.max(0,u.shiftLag-J);let F=W*j[u.gear-1];if(u.rpm=t(.17+u.v/Math.max(1,F)*.83+(T&&u.v<3?.13:0),.16,1.1),R.drag?D&&!u.shiftHeld:u.rpm>.95&&u.shiftLag===0){if(u.gear<j.length){let re=u.rpm>=.83&&u.rpm<=1.035;u.shiftLag=R.drag?re?te.shift:te.shift+.37:te.shift,u.gear++}}else!R.drag&&u.gear>1&&u.shiftLag===0&&u.v<W*j[u.gear-2]*.74&&u.gear--;u.shiftHeld=D;let K=.93+.13*Math.exp(-(((u.rpm-te.peak)/.4)**2)),se=t((.36/j[u.gear-1])**.1,.91,1.08);return{cap:R.drag?F:W,torque:(u.shiftLag>0?.3:R.drag&&u.rpm>1.035?.065:1)*K*se*te.torque}}let Re=(u,T)=>Math.min(.72,u.aero*(T/55)**2),De=u=>1+t((.48-u.cg)*.3,-.04,.055),Le=(u,T,D=1)=>u.turn*D*De(u.physics)*(1+.6*Re(u.physics,T)*Math.min(1,D));function ze(u,T,D=1){return 9.4*1.28*Le(u,T,D)}function oe(u,T,D=1){if(T<8e-4)return u.speed;let R=ze(u,0,D)*.86,J=u.physics,W=.6*Math.min(1,D),te=T-R*W*J.aero/3025,j=te>0?Math.sqrt(R/te):1/0,F=Math.sqrt(R*(1+W*.72)/T);return Math.min(u.speed,j,F)}function ce(u,T,D=1,R=1){let J=u.physics,W=t((1450/J.mass)**.1,.93,1.08),te=D*u.turn*(1+.3*J.aero*t((T/65)**2,0,1.65));return Math.min(u.brake*W,9.81*te*(.8+u.brake*.012)*R)}function Me(u,T,D=1,R=0,J=0){let W=T*T*Math.abs(J)/Math.max(1,ze(u,T,D)*.95),te=Math.sqrt(1-Math.min(.8,W*W*.36)),j=.65+T*.018+T*T*(14e-5+Re(u.physics,T)*25e-6);return Math.max(.5,ce(u,T,D,te)+j+9.81*R)}function Ie(u,T,D,R,J,W){let te=u.stats,j=te.physics,F=u.v,K=T.geoReference?L(T,u.d,u.x):null,se=K?{road:1,kerb:.9,runoff:.82,gravel:.4,grass:.48}[K]??1:D?.53:R?.8*j.gravel:1,re=Re(j,F),ie=t(u.load||0,-.32,.32),me=t(j.front-ie,.3,.72),U=j.drive==="AWD"?1.09:j.drive==="FWD"?.94+me*.1:.94+(1-me)*.13,G=Le(te,F,se),he=t((1450/j.mass)**.1,.93,1.08),fe=t(1+(j.steer-1)*.27+(1-j.inertia)*.11,.87,1.17),de=j.drive==="FWD"?1+.035*(J?1:0):j.drive==="RWD"?1-.035*(J?1:0):1;return{grip:G,front:me,driveGrip:U,massFactor:he,lowAgility:fe,gripBias:de,downforce:re,material:K}}let we=(u,T)=>u.curvatureAt?u.curvatureAt(T):u.at(T).k;function Oe(u,T){if(T.drag)return u.stats.speed;let D=u.v,R=u.stats.physics,J=u.stats,te=T.scene===2?.8*R.gravel:1,j=Le(J,D,te),F=6.8*t(j,.72,1.5),K=t(D*D/(2*F)+D*.42,45,210),se=J.speed;for(let re=0;re<=K;re+=8){let ie=Math.abs(we(T,u.d+re));if(ie<8e-4)continue;let me=oe(J,ie,te),U=Math.max(0,re-D*.3-7);se=Math.min(se,Math.sqrt(me*me+2*F*U))}return se}function z(u,T){u.x=T.drag?u.id?1.8:-1.8:0,u.yaw=0,u.steering=0,u.slip=0,u.roll=0,u.pitch=0,u.load=0,u.vx=0,u.v=0,u.gear=1,u.resetFor=1.5,u.impactX=0,u.hit=0}function y(u,T,D,R){let J=u.stats,W=!!(D&o.gas),te=!!(D&o.brake),j=!!(D&o.recover),F=+!!(D&o.right)-+!!(D&o.left);if(j&&!u.resetHeld&&u.resetFor<=0&&z(u,T),u.resetHeld=j,u.resetFor>0){u.resetFor=Math.max(0,u.resetFor-R);return}let K=T.at(u.d),se=p(T,u.d)-.77,re=T.geoReference?L(T,u.d,u.x):null,ie=re?re==="grass"||re==="gravel":Math.abs(u.x)>se,me=T.scene===2&&!T.drag,U=ge(u,W,!!(D&o.shift),T,R),G=J.physics,he=Ie(u,T,ie,me,W,te),{grip:fe,driveGrip:de,massFactor:le,lowAgility:Se,gripBias:Ne,downforce:Xe}=he,qe=G.wheelbase,_t=9.4*fe*(T.drag?1:1.28)*(te?.95:1)*(1+(Se-1)*t(1-u.v/45,0,1)),Rt=Math.atan(qe*_t/Math.max(18,u.v*u.v)),bn=t(Rt*1.45,.012,.39*Se),qt=F*bn,_i=F&&Math.sign(u.steering)!==F,$n=(F?_i?17:11.5-t(u.v/28,0,1)*2:19)*G.steer/Math.sqrt(G.inertia);u.steering+=(qt-u.steering)*(1-Math.exp(-R*$n));let Bs=u.v*Math.tan(u.steering)/qe,wn=u.v*Math.abs(Bs),Hr=t((wn/_t-.63)/.85,0,1),xi=G.drive==="FWD"?W?.23:.12:G.drive==="AWD"?.085:.035,zs=G.drive==="RWD"&&W?.23*(1-.55*G.diff)*(1-.32*G.gripSetup):0,ks=_t/Math.max(5,u.v),Yi=Oe(u,T),Zi=t((wn/_t-.6)/.9,0,1),Gr=t(Bs,-ks,ks)*(1-xi*Zi+zs*Zi*.85),qo=Math.max(0,wn-_t)*(.12+.025*G.inertia),jn=ie?re==="gravel"||!re&&me?"gravel":"grass":null,w=(jn?Math.min(U.cap*.38,jn==="gravel"?16:20):U.cap)*(1-Math.max(0,u.heat-.63)*.23),q=.65+u.v*.018+u.v*u.v*(14e-5+Xe*25e-6),ee=t(1-Hr*(G.drive==="FWD"?.12:G.drive==="RWD"?.07:.025)*(1-.55*G.diff),.78,1),Z=9.81*(fe/Le(J,u.v)*(J.turn*(1+.3*G.aero*t((u.v/65)**2,0,1.65))))*(1+Xe*.08),ye=G.drive==="AWD"?.96:G.drive==="FWD"?t(he.front+.12,.54,.79):t(1-he.front+.19,.57,.88),Ee=Math.sqrt(1-Math.min(.8,(wn/_t)**2*.36)),Pe=T.drag||Yi>=J.speed-.5?0:t((u.v-Yi*1.12-2)*.9,0,4),Ce=T.drag||Yi>=J.speed-.5?1:t(1-Math.max(0,u.v-Yi*1.1-1)*.07,.4,1),ke=W&&!te?Math.min(J.power*J.traction*U.torque*le*de*ee*(1-Math.min(.93,(u.v/Math.max(1,w))**3)),Z*ye*Ee)*Ce:0,He=Math.max(Pe,te?ce(J,u.v,fe/Le(J,u.v),Ee):0),Fe=u.v,Je=T.nordschleifeDevelopment?.25:.12,nt=T.geoReference?t(T.gradeAt?T.gradeAt(u.d):(T.at(u.d+4).y-T.at(u.d-4).y)/8,-Je,Je):0,ut=jn==="gravel"?.45+.075*u.v+.009*u.v*u.v:jn==="grass"?.35+.065*u.v+.006*u.v*u.v:re==="runoff"?.38:re==="kerb"?.2:0,rt=jn?Math.max(0,u.v-w)*.45:0;u.v=t(u.v+(ke-q-qo-He-ut-rt-9.81*nt)*R,0,jn?U.cap+10:w+10);let it=(u.v-Fe)/R,Be=t(it*G.cg/(9.81*qe),-.3,.3);u.load+=(Be-u.load)*(1-Math.exp(-R*(4+5*G.damper)));let lt=G.drive==="RWD"?1.18:G.drive==="FWD"?.78:.67,et=(me?.17:.105)*lt*(1-.3*G.diff)*(1-.2*G.gripSetup),zt=t((wn-_t)*.003+zs*Zi*.39+xi*Zi*.075,0,et)*Math.sign(u.steering)*Ne;u.slip+=(zt-u.slip)*(1-Math.exp(-R*(me?5.5:9)*G.damper));let Ln=(re==="kerb"?.012:re==="gravel"?.018:re==="grass"?.012:me&&G.travel?.009:0)*Math.sin(u.d*1.1)*Math.sin(u.d*.37)*t(u.v/24,0,1),kt=t(-Gr*u.v/9.81*G.cg*.06/(G.spring+.25)+Ln,-.095,.095),vi=t(u.load*.2/(G.spring+.25)+Ln*.65,-.065,.065),ot=1-Math.exp(-R*(4+6*G.damper));u.roll+=(kt-u.roll)*ot,u.pitch+=(vi-u.pitch)*ot;let Vt=u.yaw-u.slip,Yt=u.v*Math.cos(Vt),Tt=u.v*Math.sin(Vt)+u.impactX,Dt=Yt*R/t(1-K.k*u.x,.56,1.54);u.d=Math.max(-36,u.d+Dt),u.yaw=d(u.yaw+Gr*R-d(T.at(u.d).heading-K.heading)),u.vx=Tt,u.x+=Tt*R,u.impactX*=Math.exp(-R*5.2),u.heat=t(u.heat+(W&&u.v>w*.72?.043:-.115)*R*(J.fluids?.45:1),0,1)}function ue(u,T,D){let{track:R,elapsed:J,cars:W}=T,te=Math.max(Math.abs(we(R,u.d+10)),Math.abs(we(R,u.d+30)),Math.abs(we(R,u.d+55))),j=[0,-1.7,-.4,1.2,2.5][u.id],F=u.stats.physics,K=T.nordschleifeCareer?u.id===0?{pace:u.stats.speed*.72,corner:.87}:{pace:Math.min(u.stats.speed*.7,[0,55,59,57,62][u.id]),corner:[.87,.83,.84,.85,.85][u.id]}:H[T.index],se=Math.min(u.stats.speed*.96,(K?.pace??R.pace)+j+Math.sin(u.d/135+u.id)*1.8,oe(u.stats,te,R.scene===2?.8*F.gravel:1)*(K?K.corner+(u.id-2)*.018:.78+u.id*.024)),re=(m[u.id-1]??0)+Math.sin(u.d/76+u.id)*.49+Math.sin(J*.41+u.id)*.36,ie=W.find(G=>G!==u&&!G.finish&&G.d>u.d&&G.d<u.d+5+u.v*.27&&Math.abs(G.x-re)<1.9&&G.v+1<u.v);if(ie){let G=t(ie.x+(ie.x<=0?2.45:-2.45),-p(R,u.d)+1.25,p(R,u.d)-1.25);W.some(he=>he!==u&&Math.abs(he.d-u.d)<6&&Math.abs(he.x-G)<1.9)||(re=G),Math.abs(u.x-ie.x)<1.85&&(se=Math.min(se,ie.v+Math.max(0,ie.d-u.d-4.9)*.95))}if(R.nordschleifeDevelopment){let he=Math.min(R.widthAt(u.d,-1),R.widthAt(u.d+u.v*.6,-1)),fe=Math.min(R.widthAt(u.d,1),R.widthAt(u.d+u.v*.6,1));re=t(re,-he+1.15,fe-1.15)}u.v+=t(se-u.v,-Math.min(15,u.stats.brake*.8)*D,(7.3+u.id*.4+(K?1.5:0))*t(u.stats.power/13,.82,K?1.4:1.14)*D),u.vx=t((re-u.x)*1.25,-2.7,2.7)*t(u.v/6,0,1)+u.impactX,u.x+=u.vx*D;let me=Math.atan2(u.vx,Math.max(2,u.v)),U=Math.atan(R.at(u.d+u.v*.14).k*F.wheelbase)+(me-u.yaw)*1.6;u.steering+=(t(U,-.3,.3)-u.steering)*Math.min(1,D*7),u.yaw+=d(me-u.yaw)*Math.min(1,D*6.8),u.d+=u.v*Math.cos(u.yaw)*D,u.impactX*=Math.exp(-D*4.8)}function ae(u){let[T,D]=g[u.profile.model],R=Math.sin(u.yaw),J=Math.cos(u.yaw);return{width:T,length:D,s:R,c:J}}function xe(u,T){let D=Math.sign(u.x),{width:R,length:J,s:W,c:te}=ae(u),j=I(T,u.d,D)-R*Math.abs(te)-J*Math.abs(W);if(Math.abs(u.x)<=j)return;u.x=D*j;let F=u.vx*D;F<=.5||(u.v=Math.max(0,u.v-F*.54),u.impactX=t(u.impactX-F*D*.68,-8,8),u.yaw*=.77,F>1.3&&(u.hit=Math.max(u.hit,t(.19+F*.009,.2,.44))))}function _e(u,T){let D=T.x-u.x,R=T.d-u.d;if(u.finish||T.finish||u.resetFor||T.resetFor||Math.abs(D)>5||Math.abs(R)>5)return;let J=ae(u),W=ae(T),te=(fe,de,le)=>fe.width*Math.abs(de*fe.c-le*fe.s)+fe.length*Math.abs(de*fe.s+le*fe.c),j=1/0,F=0,K=0;for(let[fe,de]of[[J.c,-J.s],[J.s,J.c],[W.c,-W.s],[W.s,W.c]]){let le=D*fe+R*de,Se=te(J,fe,de)+te(W,fe,de)-Math.abs(le);if(Se<=0)return;Se<j&&(j=Se,F=fe*(Math.sign(le)||1),K=de*(Math.sign(le)||1))}let se=u.stats.physics.mass,re=T.stats.physics.mass,ie=re/(se+re),me=se/(se+re),U=j+.012;u.x-=F*U*ie,T.x+=F*U*me,u.d=Math.max(-36,u.d-K*U*ie),T.d=Math.max(-36,T.d+K*U*me);let G=(u.vx-T.vx)*F+(u.v*J.c-T.v*W.c)*K;if(G<=.2)return;let he=Math.min(G*1.08,40);u.v=t(u.v-he*ie*K*J.c,0,u.stats.speed+10),T.v=t(T.v+he*me*K*W.c,0,T.stats.speed+10),u.impactX=t(u.impactX-F*he*ie,-9,9),T.impactX=t(T.impactX+F*he*me,-9,9);for(let[fe,de]of[[u,-1],[T,1]])fe.yaw=d(fe.yaw+F*de*Math.min(.1,he*.007/fe.stats.physics.inertia)),fe.v*=1-Math.min(.095,G*.009),G>1.25&&(fe.hit=Math.max(fe.hit,t(.18+G*.014,.2,.5)))}function Ae(u,T,D){if(!u.done)for(u.acc+=t(T,0,.2);u.acc>=n&&!u.done;){if(u.acc-=n,u.countdown>0){u.countdown=Math.max(0,u.countdown-n);continue}u.elapsed+=n;for(let R of u.cars)R.finish||(R.hit=Math.max(0,R.hit-n),R.bot?ue(R,u,n):y(R,u.track,h(D[R.id]),n));if(u.mode!=="time")for(let R=0;R<u.cars.length;R++)for(let J=R+1;J<u.cars.length;J++)_e(u.cars[R],u.cars[J]);for(let R of u.cars)R.finish||(xe(R,u.track),R.d>=u.track.length&&(R.d=u.track.length,R.finish=u.elapsed));u.done=u.online?u.cars.every(R=>R.finish)||u.elapsed>=320:!!u.cars[0].finish||u.elapsed>=(u.development?1800:320)}}function be(u){return[...u.cars].sort((T,D)=>(T.finish||1/0)-(D.finish||1/0)||D.d-T.d||T.id-D.id)}function Ue(u,T){let D=u.cars[T];return D?.finish?{place:be(u).indexOf(D)+1,time:D.finish}:null}function We(u){return{seq:u.seq++,countdown:Math.round(u.countdown*100),elapsed:Math.round(u.elapsed*100),done:u.done,cars:u.cars.map(T=>_.map(D=>Math.round(T[D]*100)/100))}}function $e(u,T){return!T||!Number.isSafeInteger(T.seq)||T.seq<=u.last||typeof T.done!="boolean"||!Number.isInteger(T.countdown)||T.countdown<0||T.countdown>301||!Number.isInteger(T.elapsed)||T.elapsed<0||T.elapsed>32002||!Array.isArray(T.cars)||T.cars.length!==2||T.cars.some(D=>!Array.isArray(D)||D.length!==_.length||D.some(R=>!Number.isFinite(R)||Math.abs(R)>u.track.length+10))||T.cars.some((D,R)=>D[9]>u.cars[R].stats.physics.gears.length||D[0]<-38||Math.abs(D[1])>I(u.track,D[0],Math.sign(D[1]))+.08||D[2]<0||D[2]>120||D[4]<0||D[4]>320||D[5]<0||D[5]>1||Math.abs(D[7])>3.16||D[9]<1||D[9]>7||D[10]<0||D[10]>1.1||Math.abs(D[13])>.3||Math.abs(D[14])>.11||Math.abs(D[15])>.08||Math.abs(D[16])>.33)?!1:(u.last=T.seq,u.countdown=T.countdown/100,u.elapsed=T.elapsed/100,u.done=T.done,u.cars.forEach((D,R)=>_.forEach((J,W)=>{D[J]=T.cars[R][W]})),!0)}let C=new WeakMap;function v(u){if(C.has(u))return C.get(u);let T=Array.from({length:161},(me,U)=>u.at(u.length*U/160)),D=T.map(me=>me.x),R=T.map(me=>me.z),J=Math.min(...D),W=Math.max(...D),te=Math.min(...R),j=Math.max(...R),F=76/Math.max(1,W-J,j-te),K=(J+W)/2,se=(te+j)/2,re=me=>[46+(me.x-K)*F,46-(me.z-se)*F],ie={points:T.map(re),at:me=>re(u.at(t(me,0,u.length)))};return C.set(u,ie),ie}i.GarageRepublicRace={FLAG:o,MODES:c,VERSION:x,findMode:l,tracks:V,dragTracks:Q,roundAngle:d,barrier:I,create:pe,createDevelopmentRace:ve,step:Ae,order:be,verdict:Ue,frame:We,receive:$e,courseMap:v,dynamics:Ie,cornerSpeed:Oe,widthAt:p,gpEdge:S,surfaceAt:L,lateralLimit:ze,apexSpeed:oe,brakeForceFor:ce,brakingDeceleration:Me,makeElevationProfile:M}})(globalThis);(function(i){"use strict";let e=(r,a,o)=>Math.max(a,Math.min(o,r)),t=(r,a)=>(r%a+a)%a,n=r=>t(r+Math.PI,2*Math.PI)-Math.PI;function s(r,a=null,o=null,c=null){if(r?.schema!==1||r.status!=="unreviewed-road-surface-candidate"||r.crs!=="EPSG:25832"||r.verticalDatum!=="DHHN2016 (EPSG:7837)"||!Array.isArray(r.originUTM)||r.originUTM.length!==2||!r.originUTM.every(Number.isFinite)||!Array.isArray(r.rows)||r.rows.length<5)throw Error("Registered development surface required");let l=r.rows.map((P,B)=>{if(!Array.isArray(P)||P.length!==16||!P.every(Number.isFinite)||P[5]<2.4||P[5]>11||P[6]<2.4||P[6]>11||P[7]<200||P[13]>800||P.slice(7,14).some(V=>V<200||V>800)||!Number.isInteger(P[14])||P[14]<0||P[14]>2||!Number.isInteger(P[15])||P[15]<0||P[15]>15||B&&P[0]<=r.rows[B-1][0])throw Error("Invalid candidate row "+B);return P.slice()}),h=l.length-1,d=l[h][0],f=o?o.rows:null;if(o&&(o.schema!==1||o.status!=="gameplay-barrier-candidates"||o.originUTM?.length!==2||o.originUTM.some((P,B)=>P!==r.originUTM[B])||!Array.isArray(f)||f.length!==l.length||f.some((P,B)=>!Array.isArray(P)||P.length!==5||!P.every(Number.isFinite)||Math.abs(P[0]-l[B][0])>.001||P[1]<l[B][5]+.149||P[2]<l[B][6]+.149||P[1]>24.01||P[2]>24.01||![0,1,2].includes(P[3])||![0,1,2].includes(P[4]))||f.at(-1).slice(1).some((P,B)=>P!==f[0][B+1])))throw Error("Invalid collision registration");let m=c?.rows;if(c&&(c.schema!==1||c.status!=="aerial-shoulder-material-candidates"||c.originUTM?.length!==2||c.originUTM.some((P,B)=>P!==r.originUTM[B])||c.stepM!==.5||c.binsPerSide!==6||!Array.isArray(m)||m.length!==l.length||m.some((P,B)=>!Array.isArray(P)||P.length!==13||Math.abs(P[0]-l[B][0])>.001||P.slice(1).some(V=>![0,1,2].includes(V)))||m.at(-1).slice(1).some((P,B)=>P!==m[0][B+1])))throw Error("Invalid shoulder material registration");let _=new Map;if(a){if(a.schema!==1||a.status!=="local-dgm1-road-detail-candidates"||a.columns!==25||a.originUTM?.length!==2||a.originUTM.some((P,B)=>P!==r.originUTM[B])||!a.profiles)throw Error("Detail registration mismatch");for(let[P,B]of Object.entries(a.profiles)){let V=Number(P),Q=l[V];if(!Number.isInteger(V)||V<0||V>=h||!Array.isArray(B)||B.length!==25||B.some(H=>!Number.isFinite(H)||H<200||H>800)||[0,12,24].some((H,pe)=>Math.abs(B[H]-Q[[7,10,13][pe]])>.0011))throw Error("Invalid detail profile "+P);_.set(V,B.slice())}}function x(P){return _.has(P%h)||_.has((P+1)%h)?25:7}function g(P,B,V){let Q=l[P],H=2*B/(V-1)-1,pe=H<0?H*Q[5]:H*Q[6],ve=V===25?_.get(P%h):null,ge=(H+1)*3,Re=Math.min(5,Math.floor(ge)),De=ge-Re,Le=ve?ve[B]:Q[7+Re]*(1-De)+Q[8+Re]*De;return[Q[1]+Q[3]*pe,Le,Q[2]+Q[4]*pe]}if(l[0][0]!==0||l[h].slice(1).some((P,B)=>Math.abs(P-l[0][B+1])>1e-6))throw Error("Open development surface");let p=new Float64Array(h+1);for(let P=0;P<h;P++){let B=l[P],V=l[P+1],Q=Math.hypot(V[1]-B[1],V[2]-B[2]),H=V[0]-B[0];if(H<.1||H>6||Q/H<.5||Q/H>1.02)throw Error("Invalid metric sample spacing "+P);p[P+1]=p[P]+Math.hypot(Q,V[10]-B[10])}let A=p[h],E=l[0][10];function S(P,B=p){let V=t(P,B[h]),Q=0,H=h-1;for(;Q<H;){let pe=Math.ceil((Q+H)/2);B[pe]<=V?Q=pe:H=pe-1}return[Q,(V-B[Q])/(B[Q+1]-B[Q])]}let L=Float64Array.from(l,P=>P[0]),I=(P,B,V)=>P+(B-P)*V;function N(P){let[B,V]=S(P),Q=l[B],H=l[B+1];return{x:I(Q[1],H[1],V),z:I(Q[2],H[2],V),y:I(Q[10],H[10],V)-E}}function k(P){let B=N(P-4),V=N(P+4);return Math.atan2(V.x-B.x,V.z-B.z)}let b=P=>n(k(P+5)-k(P-5))/10;function M(P){let[B,V]=S(P),Q=l[B],H=l[B+1],pe=N(P),ve=k(P);return{...pe,heading:ve,k:b(P),left:I(Q[5],H[5],V),right:I(Q[6],H[6],V),heights:Q.slice(7,14).map((ge,Re)=>I(ge,H[7+Re],V)-E),flags:Q[15]|H[15]}}function O(P,B=0){let V=M(P),Q=e(B,-V.left,V.right),[H,pe]=S(P),ve=x(H),ge=(ve-1)/2,Re=e(Q<0?ge+ge*Q/V.left:ge+ge*Q/V.right,0,ve-1),De=Math.min(ve-2,Math.floor(Re)),Le=Re-De,ze=(z,y)=>{let ue=g(z,y,ve);return ue[1]-=E,ue},oe=ze(H,De),ce=ze(H,De+1),Me=ze(H+1,De),Ie=ze(H+1,De+1),we=oe.map((z,y)=>pe+Le<=1?z+pe*(Me[y]-z)+Le*(ce[y]-z):Ie[y]+(1-pe)*(ce[y]-Ie[y])+(1-Le)*(Me[y]-Ie[y])),Oe=B-Q;return{x:we[0]+Math.cos(V.heading)*Oe,z:we[2]-Math.sin(V.heading)*Oe,y:we[1],heading:V.heading,k:V.k,flags:V.flags}}function Y(P){let[B,V]=S(P);return I(L[B],L[B+1],V)}function X(P){let[B,V]=S(P,L);return I(p[B],p[B+1],V)}return{name:"Nordschleife \xB7 Entwicklung",series:"Geometriepr\xFCfung",setting:"Eifel \xB7 vorl\xE4ufige Referenz",surface:"Asphalt",length:A,planarLength:d,elevationOrigin:E,width:4.5,scene:3,theme:"nordschleife-dev",geoReference:!0,nordschleifeDevelopment:!0,circuit:!0,target:1,limit:1800,required:1,purse:0,pace:42,turns:[],hills:[],runoffZones:[],cornerMarkers:[],originUTM:r.originUTM.slice(),sampleCount:h,at:P=>({...N(P),heading:k(P),k:b(P)}),section:M,roadAt:O,columnsAt:x,vertexAt:g,detailProfileCount:_.size,planarAt:Y,distanceAtPlanar:X,curvatureAt:b,heightAt:P=>N(P).y,gradeAt:P=>{let B=N(P-4),V=N(P+4);return(V.y-B.y)/Math.max(.1,Math.hypot(V.x-B.x,V.z-B.z))},shoulderMaterialAt:m?(P,B)=>{let[V,Q]=S(P),H=B<0?-1:1,pe=H<0?5:6,ve=I(l[V][pe],l[V+1][pe],Q),ge=Math.abs(B)-ve;if(ge<=0||ge>=3)return null;let Re=1+(H>0?6:0)+Math.floor(ge/.5),De=m[V][Re],Le=m[V+1][Re];return De===Le?De===1?"runoff":De===2?"grass":null:null}:null,collisionAt:f?(P,B)=>{let[V,Q]=S(P),H=f[V],pe=f[V+1],ve=B<0?1:2;return{distance:I(H[ve],pe[ve],Q),source:H[ve+2]===pe[ve+2]?H[ve+2]:2}}:null,widthAt:(P,B)=>{let[V,Q]=S(P),H=l[V],pe=l[V+1],ve=I(H[5],pe[5],Q),ge=I(H[6],pe[6],Q);return B<0?ve:B>0?ge:Math.min(ve,ge)}}}i.GarageRepublicNordschleife={createTrack:s}})(globalThis);(function(i){"use strict";function e(t,n,s=10){if(t.length%3||n.length%3||!(s>0))throw Error("Invalid terrain geometry");let r=new Map,a=(o,c)=>Math.floor(o/s)+","+Math.floor(c/s);for(let o=0;o<n.length;o+=3){let c=n[o]*3,l=n[o+1]*3,h=n[o+2]*3,d=Math.min(t[c],t[l],t[h]),f=Math.max(t[c],t[l],t[h]),m=Math.min(t[c+2],t[l+2],t[h+2]),_=Math.max(t[c+2],t[l+2],t[h+2]);for(let x=Math.floor(d/s);x<=Math.floor(f/s);x++)for(let g=Math.floor(m/s);g<=Math.floor(_/s);g++){let p=x+","+g;r.has(p)||r.set(p,[]),r.get(p).push(o)}}return(o,c)=>{let l=r.get(a(o,c));if(!l)return null;let h=null;for(let d of l){let f=n[d]*3,m=n[d+1]*3,_=n[d+2]*3,x=t[m]-t[f],g=t[m+2]-t[f+2],p=t[_]-t[f],A=t[_+2]-t[f+2],E=o-t[f],S=c-t[f+2],L=x*A-g*p;if(Math.abs(L)<1e-10)continue;let I=(E*A-S*p)/L,N=(x*S-g*E)/L;if(I<-1e-5||N<-1e-5||I+N>1.00001)continue;let k=t[f+1]+I*(t[m+1]-t[f+1])+N*(t[_+1]-t[f+1]);(h===null||k>h)&&(h=k)}return h}}i.GarageRepublicGroundContact={createHeightIndex:e}})(globalThis);var Ve=i=>document.getElementById(i),yt=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);return e.json()},[Or,Ku,Hi,Ds]=await Promise.all([yt("assets/reference.json"),yt("assets/terrain/manifest.json"),yt("assets/scene/manifest.json"),yt("assets/road-preview.json")]);if(Ds.status!=="provisional-road-preview-only"||Ds.originUTM.some((i,e)=>Math.abs(i-Or.originUTM[e])>.001)||Ds.rows.length!==Or.samples.length)throw Error("Road preview registration mismatch");var Mt=Or.originUTM,Wi=Or.samples,pi=Or.planarLengthM,nn=await yt("assets/review-config.json"),Ls=nn.landmarks?await yt("assets/named-sectors.json"):null;if(Ls&&(Ls.status!=="landmark-review-not-survey"||Ls.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Landmark registration mismatch");var Qt=nn.candidateSurface?await yt("assets/road-surface-candidates.json"):null;if(Qt&&(Qt.status!=="unreviewed-road-surface-candidate"||Qt.rows.length!==Wi.length||Qt.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Qt.rows.some((i,e)=>i.length!==16||Math.abs(i[0]-Wi[e][0])>.002)))throw Error("Candidate surface registration mismatch");if(Ku.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Hi.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001))throw Error("Asset registration mismatch");var Wt=globalThis.GarageRepublicRace,Ic=globalThis.GarageRepublicModel,$u={model:0,color:0,wear:0,setup:"grip",upgrades:[]},Pc=new URLSearchParams(location.hash.slice(1)),vc=Pc.get("session"),mc=Pc.get("surface"),Kn=Pc.get("career")==="1"&&!!vc&&window.parent!==window,ju=0,yc=!1,Ur=!1,ko=!1,Dn=$u;try{Dn=Ic.validSpec(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("vehicle")||"null"))||$u}catch{}var Qu=Ic.MODELS[Dn.model],Mc=nn.roadDetail?await yt("assets/road-detail.json"):null,Br=nn.collision?await yt("assets/collision.json"):null,Vo=nn.shoulderMaterials?await yt("assets/shoulder-materials.json"):null,ft=Qt?globalThis.GarageRepublicNordschleife.createTrack(Qt,Mc,Br,Vo):null,vt=new lr;vt.background=new Ye("#a9c5d5");vt.fog=new or("#a9c5d5",.00135);var hn=new Oo({antialias:!0,powerPreference:"high-performance"});hn.setPixelRatio(Math.min(1.7,devicePixelRatio));hn.outputColorSpace=Ct;Ve("view").appendChild(hn.domElement);var Pn=new Nt(64,1,.4,2500);vt.add(new yr("#d8efff","#52613a",2.1));var ed=new Sr("#fff0d4",2.1);ed.position.set(-600,1100,500);vt.add(ed);var gt=i=>new on({color:i,roughness:1,side:Pt}),z0=gt("#788959"),k0=gt("#c5b9a2"),V0=gt("#626164"),Ou=gt("#365d37"),H0=gt("#695342"),G0=gt("#b7b8b2"),W0=gt("#4f626d"),X0=gt("#5c6366"),q0=gt("#384d58"),Y0=gt("#7c8486"),Z0=gt("#999d9c"),td=new xs(1,1,7,2),nd=new an(.13,.21,1,5),id=new xs(1,1,5,1),J0=new Set([td,nd,id]),Ns={high:{pixel:1.7,near:340,sceneRadius:2,roadRadius:4},balanced:{pixel:1.25,near:250,sceneRadius:2,roadRadius:3},low:{pixel:1,near:170,sceneRadius:2,roadRadius:2}},gi="high",Bu=new $,zu=1/0;function Dc(i=!1){if(!i&&Math.abs(at-zu)<35)return;zu=at,Bu.copy(mi(at));let e=Ns[gi];for(let t of Mn.values()){let n=t.userData.treeLod;if(!n)continue;let s=Bu.distanceToSquared(n.center)<e.near*e.near;n.crowns.visible=s,n.trunks.visible=s,n.far.visible=!s}}var K0=new Ii({color:"#e4b124",depthTest:!0}),$0=gt("#787b78"),j0=gt("#575b5c"),Q0=gt("#a2aab0"),e_=gt("#758078"),t_=gt("#b5b3a9"),n_=gt("#575b60"),i_=gt("#8f9494"),tn=nn.cutout?await yt("assets/cutout/manifest.json"):null;if(Mc&&Mc.surfaceSha256!==tn?.surfaceSha256)throw Error("Detailed surface checksum mismatch");if(Br&&Br.surfaceSha256!==tn?.surfaceSha256)throw Error("Collision surface checksum mismatch");if(Vo&&Vo.surfaceSha256!==tn?.surfaceSha256)throw Error("Shoulder material surface checksum mismatch");var Cs=nn.smallScenery?await yt("assets/small-scenery.json"):null;if(Cs&&(Cs.status!=="mapped-small-scenery-candidates"||Cs.surfaceSha256!==tn?.surfaceSha256||Cs.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||!Array.isArray(Cs.objects)))throw Error("Small scenery registration mismatch");var Ho=Fu(Cs?.objects||[]);vt.add(Ho);var Xt=nn.curveAudit?await yt("assets/curve-audit.json"):null;if(Xt&&(Xt.status!=="full-route-geometry-review-not-survey"||Xt.surfaceSha256!==tn?.surfaceSha256||Xt.sampleCount!==ft.sampleCount||Xt.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||!Array.isArray(Xt.windows)||Xt.windows.reduce((i,e)=>i+e.sampleCount,0)!==ft.sampleCount))throw Error("Curve audit registration mismatch");var In=nn.centerlineComparison?await yt("assets/centerline-comparison.json"):null;if(In&&(In.status!=="shared-source-planar-consistency-not-survey"||In.surfaceSha256!==tn?.surfaceSha256||In.windows.length!==Xt?.windows.length||In.windows.some((i,e)=>i.startM!==Xt.windows[e].startM||i.sampleCount!==Xt.windows[e].sampleCount||!Number.isFinite(i.p95M))))throw Error("Centerline comparison registration mismatch");var Is=nn.groundColors?await yt("assets/colors/manifest.json"):null,en=nn.pavementColors?await yt("assets/pavement/manifest.json"):null;if(en&&(en.status!=="registered-aerial-pavement-colors-not-survey"||en.surfaceSha256!==tn?.surfaceSha256||en.chunkM!==250||en.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Pavement texture registration mismatch");var Go=new Map((en?.chunks||[]).map(i=>[i.chunk,i])),Dr=nn.roadsideDetail?await yt("assets/roadside/manifest.json"):null;if(Dr&&(Dr.status!=="aerial-roadside-material-only"||Dr.surfaceSha256!==en?.surfaceSha256||Dr.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Roadside detail registration mismatch");var sd=new Map((Dr?.chunks||[]).map(i=>[i.chunk,i])),Gi=nn.kerbs?await yt("assets/kerbs/manifest.json"):null;if(Gi&&(Gi.status!=="illustrative-painted-kerb-candidates"||Gi.surfaceSha256!==tn?.surfaceSha256||Gi.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Gi.nominalLiftM!==.04))throw Error("Kerb registration mismatch");var Lc=new Map((Gi?.chunks||[]).map(i=>[i.chunk,i]));if(Is&&(Is.status!=="registered-aerial-ground-colors"||Is.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Is.resolutionM!==1||!Is.northUp))throw Error("Ground color registration mismatch");var rd=new Map((Is?.tiles||[]).map(i=>[i.tile.join(","),i])),ad=new xr;if(tn&&(tn.status!=="candidate-road-cutout-not-survey"||tn.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Cutout registration mismatch");var Sc=new Map((tn?.tiles||[]).map(i=>[i.tile.join(","),i])),Ps=new Map(Ku.tiles.map(i=>[i.tile.join(","),Sc.has(i.tile.join(","))?{...Sc.get(i.tile.join(",")),folder:"cutout"}:i])),zo=new Map(Hi.chunks.map(i=>[i.chunk.join(","),i])),Zn=new Map,Mn=new Map,ku=new Map,s_=new Map,at=0,bc=0,Nr=!1,Pr=0,Xi=!1,Vr=0,Ke=null,wc=0,Ec=!1,Tc=0,Fs=!1,qi=new Set,Uc={ArrowUp:Wt.FLAG.gas,KeyW:Wt.FLAG.gas,ArrowDown:Wt.FLAG.brake,KeyS:Wt.FLAG.brake,ArrowLeft:Wt.FLAG.left,KeyA:Wt.FLAG.left,ArrowRight:Wt.FLAG.right,KeyD:Wt.FLAG.right,ShiftLeft:Wt.FLAG.shift,ShiftRight:Wt.FLAG.shift,KeyR:Wt.FLAG.recover};function Os(){wc=0;for(let i of qi)wc|=Uc[i]||0}addEventListener("keydown",i=>{Ke&&Uc[i.code]&&(i.preventDefault(),qi.add(i.code),Os())});addEventListener("keyup",i=>{Uc[i.code]&&(Ke&&i.preventDefault(),qi.delete(i.code),Os())});addEventListener("blur",()=>{qi.clear(),Os()});function mi(i){i=(i%pi+pi)%pi;let e=0,t=Wi.length-1;for(;e+1<t;){let a=e+t>>1;Wi[a][0]<=i?e=a:t=a}let n=Wi[e],s=Wi[t],r=(i-n[0])/(s[0]-n[0]);return new $(n[1]+(s[1]-n[1])*r,n[3]+(s[3]-n[3])*r,n[2]+(s[2]-n[2])*r)}function fi(i,e,t){let n=new It;return n.setAttribute("position",new dt(i,3)),e&&n.setIndex(e),n.computeVertexNormals(),new xt(n,t)}function Vu(i,e){let t=fi(i,e,z0);return t.userData.heightAt=globalThis.GarageRepublicGroundContact.createHeightIndex(t.geometry.attributes.position.array,t.geometry.index.array),t}function Hu(i){if(i.status==="candidate-road-cutout-not-survey"){if(!Array.isArray(i.positions)||!Array.isArray(i.indices)||i.positions.length%3||i.indices.length%3||Math.abs(i.coverageErrorM2)>.01)throw Error("Invalid terrain cutout");return Vu(i.positions,i.indices)}let e=2,t=101,n=[],s=[];for(let r=0;r<t;r++)for(let a=0;a<t;a++)n.push(i.originUTM[0]-Mt[0]+a*10,i.heightBaseM+i.height[r*e*i.size+a*e]/i.unitsPerMeter,i.originUTM[1]-Mt[1]+r*10);for(let r=0;r<t-1;r++)for(let a=0;a<t-1;a++){let o=r*t+a,c=o+1,l=o+t,h=l+1;s.push(o,l,c,c,l,h)}return Vu(n,s)}async function r_(i,e){let t=rd.get(e);if(!t)return;let[n,s]=t.tile.map(c=>c*1e3),r=i.geometry.attributes.position,a=new Float32Array(r.count*2);for(let c=0;c<r.count;c++)a[c*2]=(r.getX(c)+Mt[0]-n)/1e3,a[c*2+1]=(r.getZ(c)+Mt[1]-s)/1e3;i.geometry.setAttribute("uv",new Ot(a,2));let o=await ad.loadAsync("assets/colors/"+t.file);o.colorSpace=Ct,o.anisotropy=Math.min(8,hn.capabilities.getMaxAnisotropy()),i.material=new on({color:16777215,map:o,roughness:1,side:Pt}),i.userData.ownedGroundMaterial=!0}function a_(i,e,t){let n=i.rings.map(a=>a.slice(0,-1).map(([o,c])=>new Qe(o,c)));if(!n.length||n[0].length<3)return;for(let a of n)for(let o=0;o<a.length;o++){let c=a[o],l=a[(o+1)%a.length];e.push(c.x,i.baseY,c.y,l.x,i.baseY,l.y,l.x,i.roofY,l.y,c.x,i.baseY,c.y,l.x,i.roofY,l.y,c.x,i.roofY,c.y)}let s=mr.triangulateShape(n[0],n.slice(1)),r=n.flat();for(let a of s)for(let o of a)t.push(r[o].x,i.roofY,r[o].y)}function o_(i,e,t,n){let s=i.name||"",r=i.building||"",a=r==="hotel",o=/Werkstätten|Technische Abnahme|Box 77/.test(s)||r==="garage"||r==="industrial",c=/Tower/.test(s),l=/Ring Boulevard|Welcome-Center/.test(s);if(!a&&!o&&!c&&!l)return;let h=i.roofY-i.baseY,d=i.rings[0];if(h<2.8||d.length<4)return;let f=0;for(let m=0;m<d.length-1;m++)f+=d[m][0]*d[m+1][1]-d[m+1][0]*d[m][1];for(let m=0;m<d.length-1;m++){let L=function(k,b,M,O,Y){if(M<=b||Y<=O)return;let X=(H,pe)=>[_[0]+g*H/A+E,pe,_[1]+p*H/A+S],P=X(b,O),B=X(M,O),V=X(b,Y),Q=X(M,Y);k.push(...P,...B,...V,...B,...Q,...V)},_=d[m],x=d[m+1],g=x[0]-_[0],p=x[1]-_[1],A=Math.hypot(g,p);if(A<2)continue;let E=Math.sign(f)*p/A*.026,S=-Math.sign(f)*g/A*.026,I=i.baseY,N=i.roofY;if(o){let k=Math.floor(A/3.5);for(let b=0;b<k;b++){let M=(b+.5)*A/k;L(t,M-1.22,M+1.22,I+.25,Math.min(I+2.9,N-.55))}h>4.5&&L(e,.5,A-.5,N-2.1,N-.85)}else{let k=Math.max(1,Math.floor(h/3.2)),b=Math.max(1,Math.floor(A/(a?2.8:3.3)));for(let M=0;M<k;M++){let O=I+(M+.5)*h/k,Y=Math.min(.72,h/k*.27);for(let X=0;X<b;X++){let P=(X+.5)*A/b,B=Math.min(A/b*.36,a?.83:1.28);L(e,P-B,P+B,O-Y,O+Y)}M>0&&L(n,.05,A-.05,I+M*h/k-.07,I+M*h/k+.07)}}L(n,.05,A-.05,N-.18,N-.045)}}function l_(i,e,t,n){for(let s=0;s+1<i.length;s++){let r=i[s],a=i[s+1],o=a[0]-r[0],c=a[2]-r[2],l=Math.hypot(o,c);if(l<.001)continue;let h=c/l*e/2,d=-o/l*e/2,f=[r[0]-h,r[1]+t,r[2]-d],m=[r[0]+h,r[1]+t,r[2]+d],_=[a[0]-h,a[1]+t,a[2]-d],x=[a[0]+h,a[1]+t,a[2]+d];n.push(...f,..._,...m,...m,..._,...x)}}function c_(i,e,t,n){let s=i.subtype||"",r=["guard_rail","crash_barrier"].includes(s),a=["fence","chain_link","wire_fence","gate","lift_gate"].includes(s),o=r?e:a?t:n;function c(l,h,d,f){o.push(l[0],l[1]+d,l[2],h[0],h[1]+d,h[2],h[0],h[1]+f,h[2],l[0],l[1]+d,l[2],h[0],h[1]+f,h[2],l[0],l[1]+f,l[2])}for(let l=0;l<i.points.length-1;l++){let h=i.points[l],d=i.points[l+1],f=d[0]-h[0],m=d[2]-h[2],_=Math.hypot(f,m);if(!(_<.001)&&(r?(c(h,d,.38,.72),c(h,d,.74,.92)):a?(c(h,d,.08,.12),c(h,d,1.52,1.57),c(h,d,.77,.8)):c(h,d,0,.9),r||a)){let x=r?2:2.5,g=Math.max(1,Math.ceil(_/x)),p=r?.1:.055,A=r?.97:1.6;for(let E=0;E<g;E++){let S=E/g,L=h[0]+f*S,I=h[2]+m*S,N=h[1]+(d[1]-h[1])*S,k=f/_*p*.5,b=m/_*p*.5;c([L-k,N,I-b],[L+k,N,I+b],0,A)}}}}function h_(i){let e=new Ft,t=[],n=[],s=[],r=[],a=[],o=[],c=[],l=[],h=[[],[],[]],d=[],f=[],m=[],_=[],x=[],g=0,p=0;for(let A of i.objects)if(A.type==="tree")t.push(A);else if(A.type==="building")a_(A,n,s),o_(A,d,f,m);else if(A.type==="architecture"){if(A.style!=="grandstand"||!A.meshes)throw Error("Invalid architecture");for(let[E,S]of["concrete","seat","trim"].entries()){let L=A.meshes[S];if(!Array.isArray(L)||L.length%9)throw Error("Invalid architecture mesh");for(let I of L)h[E].push(I)}g++}else if(A.type==="road"&&!A.bridge&&!A.tunnel&&A.subtype!=="raceway")l_(A.points,A.width||4,.12,r);else if(A.type==="bridgeStructure"){if(!A.meshes)throw Error("Missing bridge geometry");for(let[E,S]of[["deck",_],["structure",x]]){let L=A.meshes[E];if(!Array.isArray(L)||L.length%9||L.some(I=>!Number.isFinite(I)))throw Error("Invalid bridge mesh");for(let I of L)S.push(I)}p++}else if(A.type==="auxiliaryRaceway"){if(!Array.isArray(A.positions)||A.positions.length%9)throw Error("Invalid auxiliary raceway mesh");for(let E of A.positions)a.push(E)}else A.type==="barrier"&&c_(A,o,c,l);for(let[A,E]of[[n,k0],[s,V0],[r,$0],[a,j0],[o,Q0],[c,e_],[l,t_],[h[0],G0],[h[1],W0],[h[2],X0],[d,q0],[f,Y0],[m,Z0],[_,n_],[x,i_]])A.length&&e.add(fi(A,null,E));if(e.userData.architectureObjects=g,e.userData.bridgeObjects=p,e.userData.facadeTriangles=(d.length+f.length+m.length)/9,t.length){let A=new Ci(td,Ou,t.length),E=new Ci(nd,H0,t.length),S=new Ci(id,Ou,t.length),L=new $,I=new bt,N=new Ye;t.forEach((k,b)=>{let[M,O,Y]=k.p,X=k.height,P=X*(.18+.014*(k.variant%5));I.position.set(M,O+X*.63,Y),I.scale.set(P,X*.74,P),I.rotation.y=k.variant*1.07,I.updateMatrix(),A.setMatrixAt(b,I.matrix),N.setHSL(.28+k.variant%6*.008,.31+k.variant%3*.07,.23+k.variant%4*.045),A.setColorAt(b,N),S.setMatrixAt(b,I.matrix),S.setColorAt(b,N),L.add(new $(M,O,Y)),I.position.set(M,O+X*.22,Y),I.scale.set(1,X*.44,1),I.updateMatrix(),E.setMatrixAt(b,I.matrix)}),L.multiplyScalar(1/t.length),S.visible=!1,e.add(A,E,S),e.userData.treeLod={crowns:A,trunks:E,far:S,center:L,count:t.length}}return e}function Ac(i){i.traverse(e=>{e.geometry&&!J0.has(e.geometry)&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.userData.ownedGroundMaterial&&(e.material.map.dispose(),e.material.dispose())}),vt.remove(i)}async function gc(i,e,t,n,s,r){if(t.has(i))return;if(n.has(i))return n.get(i);let a=e.get(i);if(!a)return;let o=(async()=>{let c=await yt("assets/"+(a.folder||s)+"/"+a.file),l=r(c);try{s==="terrain"&&await r_(l,i)}catch(h){throw Ac(l),h}t.set(i,l),vt.add(l)})().finally(()=>n.delete(i));return n.set(i,o),o}function Vi(i,e,t,n,s,r=[0,0]){let a=Math.floor((i+r[0])/t),o=Math.floor((e+r[1])/t),c=[];for(let l=-n;l<=n;l++)for(let h=-n;h<=n;h++){let d=a+h+","+(o+l);s.has(d)&&c.push(d)}return c}var u_=220,_c="",od=0,ld=0,Rc=!1,cd=i=>Vi(i.x,i.z,1e3,0,Ps,Mt);function hd(){if(!Xi||Rc)return!1;let i=Ke?.cars[0];if(!i)return!1;let e=ft.roadAt(i.d,i.x),t=ft.roadAt(i.d+Math.max(12,i.v*.4),i.x);return[e,t].every(n=>cd(n).some(s=>Zn.has(s)))}async function Wo(i=!0){let e=at,t=mi(e),n=mi(e+u_),s=(l,h)=>[...new Set([...l,...h])],r=s(Vi(t.x,t.z,1e3,1,Ps,Mt),Vi(n.x,n.z,1e3,1,Ps,Mt)),a=s(Vi(t.x,t.z,250,Ns[gi].sceneRadius,zo),Vi(n.x,n.z,250,1,zo)),o=r.slice().sort().join(";")+"|"+a.slice().sort().join(";");if(!i&&o===_c){Tc=e;return}let c=++Pr;_c=o,od++,Fs=!0,Rc=!1,Ve("status").textContent="Lade sichtbare Gel\xE4ndekacheln und Landschaft \u2026";try{let l=cd(t);if(await Promise.all(l.map(m=>gc(m,Ps,Zn,ku,"terrain",Hu))),c!==Pr||(await Promise.all([...r.map(m=>gc(m,Ps,Zn,ku,"terrain",Hu)),...a.map(m=>gc(m,zo,Mn,s_,"scene",h_))]),c!==Pr))return;let h=mi(at),d=new Set([...r,...Vi(h.x,h.z,1e3,1,Ps,Mt)]),f=new Set([...a,...Vi(h.x,h.z,250,Ns[gi].sceneRadius,zo)]);for(let[m,_]of Zn)d.has(m)||(Ac(_),Zn.delete(m));for(let[m,_]of Mn)f.has(m)||(Ac(_),Mn.delete(m));Dc(!0),Xi=!0,Tc=e,Ve("status").textContent=Zn.size+" Gel\xE4ndekacheln \xB7 "+Mn.size+" Objektabschnitte geladen",window.previewReady=!0}catch(l){c===Pr&&(Rc=!0,_c="",Vr++,Ve("status").textContent="Datenfehler: "+l.message,console.error(l))}finally{c===Pr&&(Fs=!1)}}var Gu=gt("#55595a"),d_=gt("#d0d0c8"),Wu=new Ii({color:"#ff6545"}),di=new Map,Us=new Map,Jn=!1,Cc=[];if(Qt){let i=[Gu,gt("#68615a"),gt("#9a5945")];for(let e=0;e<Qt.rows.length-1;e++){let l=function(h,d){let f=ft.vertexAt(h,d,c);return f[1]+=.18,f},t=Qt.rows[e],n=Qt.rows[e+1],s=Math.floor(t[0]/250);di.has(s)||di.set(s,{candidate:[[],[],[]],pavement:[],uv:[],edge:[],warning:[]});let r=di.get(s),a=t[15]|n[15],o=a&14?2:a&1?1:0,c=ft.columnsAt(e);for(let h=0;h<c-1;h++){let d=l(e,h),f=l(e,h+1),m=l(e+1,h),_=l(e+1,h+1);if(r.candidate[o].push(...d,...m,...f,...f,...m,..._),en){let x=(g,p)=>{let A=2*p/(c-1)-1;return[.5+(A<0?A*g[5]:A*g[6])/(2*en.halfWidthM),1-(g[0]-s*250)/en.textureLengthM]};r.pavement.push(...d,...m,...f,...f,...m,..._),r.uv.push(...x(t,h),...x(n,h),...x(t,h+1),...x(t,h+1),...x(n,h),...x(n,h+1))}}a&14&&r.warning.push(t[1],t[10]+2,t[2],n[1],n[10]+2,n[2])}for(let[e,t]of di){if(t.candidate.forEach((n,s)=>{if(n.length){let r=fi(n,null,i[s]);vt.add(r),Cc.push(r)}}),t.warning.length){let n=new It;n.setAttribute("position",new dt(t.warning,3));let s=new _s(n,Wu);vt.add(s),Cc.push(s)}if(t.pavement.length){let n=fi(t.pavement,null,gt("#55595a"));n.geometry.setAttribute("uv",new dt(t.uv,2)),n.visible=!1,vt.add(n),Us.set(e,{mesh:n,texture:null,pending:null,wanted:!1})}}}else{for(let i=0;i<Ds.rows.length-1;i++){let r=function(o,c,l=.18){return[o[1]+o[4]*c,o[3]+l,o[2]+o[5]*c]},a=function(o,c,l,h,d,f){o.push(...r(e,c,f),...r(t,h,f),...r(e,l,f),...r(e,l,f),...r(t,h,f),...r(t,d,f))},e=Ds.rows[i],t=Ds.rows[i+1],n=Math.floor(e[0]/250);di.has(n)||di.set(n,{asphalt:[],edge:[],warning:[]});let s=di.get(n);if(e[7]||t[7]){s.warning.push(e[1],e[3]+2,e[2],t[1],t[3]+2,t[2]);continue}a(s.asphalt,-e[6],e[6],-t[6],t[6],.18),a(s.edge,-e[6],-e[6]+.12,-t[6],-t[6]+.12,.195),a(s.edge,e[6]-.12,e[6],t[6]-.12,t[6],.195)}for(let i of di.values())if(i.asphalt.length&&vt.add(fi(i.asphalt,null,Gu)),i.edge.length&&vt.add(fi(i.edge,null,d_)),i.warning.length){let e=new It;e.setAttribute("position",new dt(i.warning,3)),vt.add(new _s(e,Wu))}}var Xo=new gs(new It().setFromPoints(Wi.map(i=>new $(i[1],i[3]+1.8,i[2]))),K0);vt.add(Xo);function Xu(i,e){let t=sd.get(i);if(t){if(!e.wanted){e.shoulder&&(vt.remove(e.shoulder),e.shoulder.geometry.dispose(),e.shoulder.material.dispose(),e.shoulder=null);return}if(e.shoulder){e.shoulder.material.map=e.texture,e.shoulder.material.needsUpdate=!0,e.shoulder.visible=!!e.texture;return}!e.texture||e.shoulderPending||(e.shoulderPending=yt("assets/roadside/"+t.file).then(n=>{if(!e.wanted||!e.texture)return;if(n.status!=="aerial-roadside-material-only"||n.chunk!==i||!Array.isArray(n.positions)||!Array.isArray(n.uv)||n.positions.length%9||n.uv.length*3!==n.positions.length*2)throw Error("Invalid roadside detail");let s=new on({color:16777215,map:e.texture,roughness:1,side:Pt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=fi(n.positions,null,s);r.geometry.setAttribute("uv",new dt(n.uv,2)),e.shoulder=r,vt.add(r)}).catch(n=>{Vr++,console.error(n)}).finally(()=>{e.shoulderPending=null}))}}function qu(i,e){let t=Lc.get(i);if(t){if(!e.wanted){e.kerb&&(vt.remove(e.kerb),e.kerb.geometry.dispose(),e.kerb.material.dispose(),e.kerb=null);return}e.kerb||!e.texture||e.kerbPending||(e.kerbPending=yt("assets/kerbs/"+t.file).then(n=>{if(!e.wanted||!e.texture)return;if(n.status!=="illustrative-painted-kerb-candidates"||n.chunk!==i||!Array.isArray(n.positions)||!Array.isArray(n.uv)||n.positions.length%9||n.uv.length*3!==n.positions.length*2||!n.positions.every(Number.isFinite))throw Error("Invalid kerb mesh");let s=new on({color:16777215,map:e.texture,roughness:.92,side:Pt}),r=fi(n.positions,null,s);r.geometry.setAttribute("uv",new dt(n.uv,2));let a=r.geometry.attributes.position.array;r.userData.heightAt=globalThis.GarageRepublicGroundContact.createHeightIndex(a,Uint32Array.from({length:a.length/3},(o,c)=>c),4),e.kerb=r,vt.add(r)}).catch(n=>{Vr++,console.error(n)}).finally(()=>{e.kerbPending=null}))}}function zr(){if(!en)return;let i=Go.size,e=Math.floor(at/250);for(let[t,n]of Us){let s=Math.min(Math.abs(t-e),i-Math.abs(t-e));if(n.wanted=Jn&&s<=Ns[gi].roadRadius,n.mesh.visible=Jn&&s<=5,n.wanted&&!n.texture&&!n.pending){let r=Go.get(t);if(!r)continue;n.pending=ad.loadAsync("assets/pavement/"+r.file).then(a=>{if(!n.wanted){a.dispose();return}a.colorSpace=Ct,a.anisotropy=Math.min(8,hn.capabilities.getMaxAnisotropy()),n.texture=a,n.mesh.material.map=a,n.mesh.material.color.setHex(16777215),n.mesh.material.needsUpdate=!0,Xu(t,n),qu(t,n)}).catch(a=>{Vr++,console.error(a)}).finally(()=>{n.pending=null})}Xu(t,n),qu(t,n),!n.wanted&&n.texture&&(n.texture.dispose(),n.texture=null,n.mesh.material.map=null,n.mesh.material.color.setHex(5593434),n.mesh.material.needsUpdate=!0)}for(let t of Cc)t.visible=!Jn;Xo.visible=!Jn&&!Ke}function ud(i){Jn=!!i&&!!en,Ve("pavement-mode").textContent=Jn?"Pr\xFCffarben anzeigen":"Luftbild-Asphalt anzeigen",zr()}Ve("pavement-mode").disabled=!en;Ve("pavement-mode").onclick=()=>ud(!Jn);function Sn(i,e=!0){Ke&&dd(),at=(i%pi+pi)%pi,Ve("distance").value=Math.floor(at);let t=mi(at),n=mi(at-8),s=mi(at+8),r=s.clone().sub(n);r.y=0,r.normalize(),bc===0?(Pn.position.copy(t).addScaledVector(r,-35).add(new $(0,21,0)),Pn.lookAt(t.clone().addScaledVector(r,48))):(Pn.position.copy(t).add(new $(85,240,85)),Pn.lookAt(t)),Ve("station").textContent="Nordschleife \xB7 "+(at/1e3).toFixed(3)+" km \xB7 "+t.y.toFixed(1)+" m \xFC. NHN",e&&(Wo(),zr())}var Fr=pc(Qu,Dn,Dn.model),un=Fr.group;un.visible=!1;vt.add(un);Ve("vehicle-info").textContent=Qu.name+" \xB7 "+Dn.upgrades.length+" Upgrades \xB7 "+Dn.setup;var xc=new $,Yu=new $,kr=[];function dd(){Ur=!1,Ve("lap-result").hidden=!0;for(let i of kr)i.group.visible=!1;Ke=null,qi.clear(),Os(),un.visible=!1,Xo.visible=!Jn,Ve("drive").textContent=ko?"Zum Rennkalender zur\xFCckkehren":Kn?"Finale starten":"Testfahrt starten",Ve("drive").disabled=ko,Ve("drive-hud").hidden=!0,Ve("play").disabled=!1,Ve("race-opponents").disabled=Kn}function f_(){if(!ft||!Xi||Fs||ko)return!1;Nr=!1,Ve("play").textContent="Vorschau abspielen",Ve("play").disabled=!0;let i=Kn||Ve("race-opponents").checked;if(i&&(at=0),Ur=at<.001,yc=!1,ju++,Ve("lap-result").hidden=!0,Ke=Wt.createDevelopmentRace(ft,Dn,i,Kn),Ke.cars[0].d=ft.distanceAtPlanar(at),i){for(let e of Ke.cars.slice(1))if(!kr[e.id-1]){let t=pc(Ic.MODELS[e.profile.model],e.profile,e.profile.model);kr[e.id-1]=t,vt.add(t.group)}Wo()}return Ec=!1,un.visible=!0,Xo.visible=!1,ud(!0),Ve("drive").textContent="Testfahrt beenden",Ve("drive-hud").hidden=!1,Ve("race-opponents").disabled=!0,!0}function cn(i,e){let t=ft.roadAt(i,e),n=ft.section(i);if(e>=-n.left&&e<=n.right)return t;let s=Math.floor((t.x+Mt[0])/1e3),r=Math.floor((t.z+Mt[1])/1e3),a=null;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=Zn.get(s+l+","+(r+c))?.userData.heightAt?.(t.x,t.z);h!=null&&(a===null||h>a)&&(a=h)}let o=!1;if(a!==null&&Lc.size){let c=Go.size,l=Math.floor(ft.planarAt(i)/250);for(let h=-1;h<=1;h++){let d=Us.get((l+h+c)%c)?.kerb?.userData.heightAt?.(t.x,t.z);d!=null&&d>a&&(a=d,o=!0)}}return a===null?{...t,groundMissing:!0}:{...t,y:a-ft.elevationOrigin-.18,terrainContact:!0,kerbContact:o}}function p_(i){let e=Ke.cars[0];for(let t of Ke.cars.slice(1)){let n=kr[t.id-1];if(!n)continue;let s=cn(t.d,t.x),r=Math.hypot(s.x-un.position.x,s.z-un.position.z)<300;if(n.group.visible=r,!r)continue;let a=cn(t.d+n.axle,t.x),o=cn(t.d-n.axle,t.x),c=cn(t.d,t.x-n.track/2),l=cn(t.d,t.x+n.track/2);n.group.position.set(s.x,s.y+ft.elevationOrigin+.18,s.z),n.group.rotation.set(-Math.atan2(a.y-o.y,2*n.axle),s.heading+t.yaw,Math.atan2(l.y-c.y,n.track),"YXZ");for(let h of n.wheels)h.pivot.rotation.y=h.front?t.steering:0,h.roll.rotation.x=(h.roll.rotation.x+t.v*i/h.radius)%(2*Math.PI)}}function m_(i){let e=Ke.cars[0],t=e.d,n=e.x,s=cn(t,n),r=ft.elevationOrigin+.18,a=s.y+r,o=Fr.axle,c=Fr.track/2,l=cn(t+o,n),h=cn(t-o,n),d=cn(t,n-c),f=cn(t,n+c);un.position.set(s.x,a,s.z),un.rotation.set(-Math.atan2(l.y-h.y,2*o),s.heading+e.yaw,Math.atan2(f.y-d.y,2*c),"YXZ");for(let g of Fr.wheels)g.pivot.rotation.y=g.front?e.steering:0,g.roll.rotation.x=(g.roll.rotation.x+e.v*i/g.radius)%(2*Math.PI);p_(i),at=e.finish?ft.planarLength:ft.planarAt(t),Ve("distance").value=Math.floor(at);let m=s.heading+e.yaw,_=new $(Math.sin(m),0,Math.cos(m)),x=un.position;xc.copy(x).addScaledVector(_,-10).add(new $(0,4.5,0)),Yu.copy(x).addScaledVector(_,14).add(new $(0,1.3,0)),Ec?Pn.position.lerp(xc,1-Math.exp(-i*7)):(Pn.position.copy(xc),Ec=!0),Pn.lookAt(Yu),Ve("station").textContent="Nordschleife \xB7 "+(t/1e3).toFixed(3)+" / "+(ft.length/1e3).toFixed(3)+" km",Ve("drive-hud").textContent=(Ke.countdown>0?"Start in "+Math.ceil(Ke.countdown):Math.round(e.v*3.6)+" km/h \xB7 Gang "+e.gear+" \xB7 "+Ke.elapsed.toFixed(1)+" s")+(Ke.cars.length>1?" \xB7 Platz "+(Wt.order(Ke).indexOf(e)+1)+" / "+Ke.cars.length:"")+(Ke.done?e.finish?" \xB7 Ziel erreicht":" \xB7 Zeitlimit":"")+(s.flags?" \xB7 unbest\xE4tigter Streckenbereich":" \xB7 Luftbildkandidat")}function g_(){if(!Ke?.done||yc)return;yc=!0;let i=Wt.verdict(Ke,0),e=Ve("lap-result");if(e.hidden=!1,!i){e.textContent="Zeitlimit erreicht \xB7 keine Bestzeit";return}let t=Math.floor(i.time/60),n=(i.time%60).toFixed(2).padStart(5,"0");e.textContent=(Ke.cars.length>1?"Platz "+i.place+" / "+Ke.cars.length+" \xB7 ":"")+t+":"+n+(Ur?" \xB7 vollst\xE4ndige Runde":" \xB7 Teilstrecken\xFCbung, keine Bestzeit"),Kn&&Ur&&(ko=!0,e.textContent+=" \xB7 F\xFCr das n\xE4chste gewertete Rennen zum Rennkalender zur\xFCckkehren."),Ur&&window.parent!==window&&vc&&mc===tn?.surfaceSha256&&/^[a-f0-9]{64}$/.test(mc||"")&&window.parent.postMessage({type:"gr-nordschleife-result",session:vc,surface:mc,lap:ju,model:Dn.model,time:i.time,place:i.place,slots:Ke.cars.length,career:Kn},location.origin)}if(Kn){Ve("drive").textContent="Finale starten",Ve("race-opponents").checked=!0,Ve("race-opponents").disabled=!0;for(let i of["sector","distance","back","forward","mode","play"])Ve(i).hidden=!0;Ve("vehicle-info").textContent+=" \xB7 Karrierefinale: ein vollst\xE4ndiger Rennlauf pro Start aus dem Rennkalender."}Ve("drive").disabled=!ft;Ve("drive").onclick=()=>{Ke?(dd(),Sn(at)):f_()};for(let i of document.querySelectorAll("[data-key]")){let e=i.dataset.key;i.addEventListener("pointerdown",t=>{Ke&&(i.setPointerCapture(t.pointerId),qi.add(e),Os())});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,()=>{qi.delete(e),Os()})}var Lr=[];if(Ls){let i=Ve("sector");for(let e of Ls.sectors){let t=e.candidates.filter(s=>Number.isFinite(s.chainageM)&&s.chainageM>=0&&s.chainageM<pi);if(!t.length)continue;let n=document.createElement("optgroup");n.label=e.name;for(let s=0;s<t.length;s++){let r=t[s],a=Lr.length;Lr.push({sector:e.name,...r});let o=document.createElement("option");o.value=String(a),o.textContent=t.length===1?e.name:r.name+" \xB7 "+r.category+" \xB7 "+r.offsetM.toFixed(1)+" m Abstand zur Referenz",n.append(o)}i.append(n)}i.disabled=!Lr.length,i.addEventListener("change",()=>{let e=Lr[Number(i.value)];if(i.value===""||!e){Ve("sector-review").hidden=!0;return}Sn(e.chainageM);let t=Ve("sector-review");t.hidden=!1,t.textContent=e.sector+" \u2014 OSM-Kandidat, nicht visuell best\xE4tigt. Quellenobjekt "+e.sourceId+"; "+e.unconfirmedWidthCount+" unsichere Querprofile im Pr\xFCfbereich."})}var ki=Ve("curve-audit");if(Xt&&!Kn){let i=Xt.windows.map((e,t)=>({w:e,i:t})).sort((e,t)=>t.w.priority-e.w.priority||e.i-t.i);for(let{i:e,w:t}of i){let n=document.createElement("option");n.value=String(e),n.textContent="Pr\xFCfabschnitt "+(e+1)+" \xB7 "+t.priority+" Pr\xFCfflaggen"+(In?" \xB7 Referenz \u039495 "+In.windows[e].p95M.toFixed(2)+" m":""),ki.append(n)}ki.disabled=!1,ki.onchange=()=>{if(ki.value==="")return;let e=Xt.windows[Number(ki.value)];e&&(Sn((e.startM+e.endM)/2),Ve("sector-review").hidden=!1,Ve("sector-review").textContent="Geometriepr\xFCfung: "+e.sampleCount+" Querprofile \xB7 "+e.reviewCounts.fallbackWidth+" Ersatzbreiten \xB7 "+e.reviewCounts.sourceReview+" Quellenwarnungen \xB7 "+e.reviewCounts.widthTransition+" Breiten\xFCberg\xE4nge \xB7 "+e.reviewCounts.gradeTransition+" H\xF6hen\xFCberg\xE4nge \xB7 "+e.reviewCounts.crossfallTransition+" Querneigungs\xFCberg\xE4nge. Nicht vermessen."+(In?" Zweite Referenz: 95 % der Abst\xE4nde \u2264 "+In.windows[Number(ki.value)].p95M.toFixed(2)+" m. Gemeinsame OSM-Grundlage.":""))}}else ki.hidden=!0;Ve("distance").max=Math.floor(pi);Ve("distance").addEventListener("change",i=>Sn(+i.target.value));Ve("distance").addEventListener("input",i=>Sn(+i.target.value,!1));Ve("back").onclick=()=>Sn(at-100);Ve("forward").onclick=()=>Sn(at+100);Ve("mode").onclick=()=>{bc=1-bc,Sn(at,!1)};Ve("play").onclick=()=>{Kn||(Nr=!Nr,Ve("play").textContent=Nr?"Vorschau pausieren":"Vorschau abspielen")};function __(i){Ns[i]&&(gi=i,hn.setPixelRatio(Math.min(Ns[gi].pixel,devicePixelRatio)),Nc(),Dc(!0),zr())}Ve("graphics-quality").value=gi;Ve("graphics-quality").onchange=i=>__(i.target.value);function Nc(){hn.setSize(innerWidth,innerHeight),Pn.aspect=innerWidth/innerHeight,Pn.updateProjectionMatrix()}addEventListener("resize",Nc);Nc();var Zu=performance.now(),Ju=0;hn.setAnimationLoop(i=>{let e=Math.max(0,Math.min(.05,(i-Zu)/1e3));if(Zu=i,Ke&&Xi?(Ke.done||(hd()?Wt.step(Ke,e,[wc]):ld+=e),m_(e),g_(),!Fs&&!Ke.done&&Math.abs(at-Tc)>75&&(Wo(!1),zr())):Nr&&Xi&&(Sn(at+e*35,!1),!Fs&&Math.abs(at-Ju)>75&&(Ju=at,Wo(!1),zr())),Xi){Dc();let t=mi(at);for(let n of Ho.children)n.visible=Math.hypot(n.position.x-t.x,n.position.z-t.z)<650}hn.render(vt,Pn)});window.preview={move:Sn,groundProbe:(i,e)=>{let t=cn(ft.distanceAtPlanar(i),e);return{...t,absoluteY:t.y+ft.elevationOrigin+.18}},stats:()=>({ready:Xi,errors:Vr,quality:gi,curveAuditWindows:Xt?.windowCount||0,centerlineComparisonWindows:In?.windows.length||0,curveAuditSamples:Xt?.sampleCount||0,smallSceneryCount:Ho.userData.objectCount,visibleSmallScenery:Ho.children.filter(i=>i.visible).length,streamRequests:od,streamWaitSeconds:ld,streamBusy:Fs,contactReady:hd(),drawCalls:hn.info.render.calls,pixelRatio:hn.getPixelRatio(),nearTrees:[...Mn.values()].reduce((i,e)=>i+(e.userData.treeLod?.crowns.visible?e.userData.treeLod.count:0),0),farTrees:[...Mn.values()].reduce((i,e)=>i+(e.userData.treeLod?.far.visible?e.userData.treeLod.count:0),0),ground:Zn.size,scene:Mn.size,station:at,triangles:hn.info.render.triangles,candidateSurface:!!Qt,vehicleModel:Dn.model,vehicleUpgradeCount:Dn.upgrades.length,vehicleBounds:un.userData.bounds,vehicleWheelbase:un.userData.wheelbase,vehicleWheelCount:Fr.wheels.length,cutoutTiles:Sc.size,groundColorTiles:rd.size,auxiliaryRacewayChunks:Hi.auxiliaryRaceways?.counts?.chunks||0,grandstands:Hi.architecture?.counts?.grandstands||0,bridgeStructures:Hi.counts.bridgeStructure||0,unresolvedBridges:Hi.gradeSeparated?.counts?.unresolvedBridges||0,unresolvedTunnels:Hi.gradeSeparated?.counts?.unresolvedTunnels||0,visibleBridges:[...Mn.values()].reduce((i,e)=>i+(e.userData.bridgeObjects||0),0),visibleGrandstands:[...Mn.values()].reduce((i,e)=>i+(e.userData.architectureObjects||0),0),facadeTriangles:[...Mn.values()].reduce((i,e)=>i+(e.userData.facadeTriangles||0),0),pavementChunks:Go.size,roadsideChunks:sd.size,kerbChunks:Lc.size,kerbRanges:Gi?.ranges.length||0,shoulderMaterialCounts:Vo?.counts||null,visibleKerbs:[...Us.values()].filter(i=>i.kerb).length,visibleRoadside:[...Us.values()].filter(i=>i.shoulder?.visible).length,detailProfiles:ft?.detailProfileCount||0,mappedCollisionSamples:(Br?.counts.leftMapped||0)+(Br?.counts.rightMapped||0),realisticRoad:Jn,pavementTextures:[...Us.values()].filter(i=>i.texture).length,landmarkCount:Ls?.mappedCount||0,sectorOptions:Lr.length,texturedGround:[...Zn.values()].filter(i=>i.userData.ownedGroundMaterial).length,driving:!!Ke,opponents:Ke?Ke.cars.length-1:0,visibleRivals:kr.filter(i=>i.group.visible).length,driveLength:ft?.length,driveDistance:Ke?.cars[0].d,driveSpeed:Ke?.cars[0].v,contactError:Ke?Math.abs(un.position.y-(cn(Ke.cars[0].d,Ke.cars[0].x).y+ft.elevationOrigin+.18)):null})};Qt&&(Ve("road-legend").textContent="Grau: Luftbildkandidat oder kurze Interpolation. Braun: gesch\xE4tzte Breite. Rotbraun/rot: auff\xE4llige Gel\xE4ndeh\xF6hen oder Querneigung. Alle Oberfl\xE4chen unbest\xE4tigt.");Sn(0);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
