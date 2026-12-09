var mh=0,Fl=1,gh=2;var Ol=1,_h=2,Rn=3,kn=0,Xt=1,Lt=2,Xn=0,Ti=1,Bl=2,zl=3,kl=4,xh=5,li=100,vh=101,yh=102,Mh=103,bh=104,Sh=200,wh=201,Eh=202,Th=203,Ma=204,ba=205,Ah=206,Rh=207,Ch=208,Ih=209,Ph=210,Dh=211,Lh=212,Uh=213,Nh=214,Za=0,Ja=1,Ka=2,Ai=3,$a=4,ja=5,Qa=6,eo=7,Vl=0,Fh=1,Oh=2,qn=0,Bh=1,zh=2,kh=3,Vh=4,Hh=5,Gh=6,Wh=7;var Hl=300,Li=301,Ui=302,to=303,no=304,Ar=306,Sa=1e3,oi=1001,wa=1002,Jt=1003,Xh=1004;var Rr=1005;var xn=1006,io=1007;var ui=1008;var Mn=1009,Gl=1010,Wl=1011,ws=1012,so=1013,di=1014,bn=1015,Es=1016,ro=1017,ao=1018,Ts=1020,Xl=35902,ql=35899,Yl=1021,Zl=1022,cn=1023,ds=1026,As=1027,oo=1028,lo=1029,Jl=1030,co=1031;var ho=1033,Cr=33776,Ir=33777,Pr=33778,Dr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,xo=37496,vo=37808,yo=37809,Mo=37810,bo=37811,So=37812,wo=37813,Eo=37814,To=37815,Ao=37816,Ro=37817,Co=37818,Io=37819,Po=37820,Do=37821,Lo=36492,Uo=36494,No=36495,Fo=36283,Oo=36284,Bo=36285,zo=36286;var er=2300,Ea=2301,va=2302,El=2400,Tl=2401,Al=2402;var qh=3200,Yh=3201;var Kl=0,Zh=1,Yn="",Dt="srgb",Ri="srgb-linear",tr="linear",st="srgb";var Ei=7680;var Rl=519,Jh=512,Kh=513,$h=514,$l=515,jh=516,Qh=517,eu=518,tu=519,Cl=35044;var jl="300 es",_n=2e3,nr=2001;var Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,Ta=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Md(i,e){return(i%e+e)%e}function tl(i,e,t){return(1-t)*i+t*e}function Xs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],_=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(d!==x||c!==f||l!==m||h!==_){let g=1-o,p=c*f+l*m+h*_+d*x,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let I=Math.sqrt(S),R=Math.atan2(I,p*E);g=Math.sin(g*R)/I,o=Math.sin(o*R)/I}let v=o*E;if(c=c*g+f*v,l=l*g+m*v,h=h*g+_*v,d=d*g+x*v,g===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=I,l*=I,h*=I,d*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*d+c*m-l*f,e[t+1]=c*_+h*f+l*d-o*m,e[t+2]=l*_+h*m+o*f-c*d,e[t+3]=h*_-o*d-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d+f*m*_;break;case"YZX":this._x=f*h*d+l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d-f*m*_;break;case"XZY":this._x=f*h*d-l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new Z,Vc=new Hn,We=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],g=s[3],p=s[6],E=s[1],S=s[4],v=s[7],I=s[2],R=s[5],U=s[8];return r[0]=a*x+o*E+c*I,r[3]=a*g+o*S+c*R,r[6]=a*p+o*v+c*U,r[1]=l*x+h*E+d*I,r[4]=l*g+h*S+d*R,r[7]=l*p+h*v+d*U,r[2]=f*x+m*E+_*I,r[5]=f*g+m*S+_*R,r[8]=f*p+m*v+_*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,m=l*r-a*c,_=t*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new We;function Ql(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=fs("canvas");return i.style.display="block",i}var Hc={};function ps(i){i in Hc||(Hc[i]=!0,console.warn(i))}function iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){let i={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ri]:{primaries:e,whitePoint:n,transfer:tr,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var tt=bd();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=fs("canvas")),$i.width=e.width,$i.height=e.height;let s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sd=0,ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wd=0,rl=new Z,Wt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=xn,a=ui,o=cn,c=Mn,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Lr(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Hl;Wt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],_=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(m+1)/2,I=(p+1)/2,R=(h+f)/4,U=(d+x)/4,N=(_+g)/4;return S>v&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=U/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=N/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=U/r,s=N/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(d-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Wt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),$r.subVectors(this.max,qs),ji.subVectors(e.a,qs),Qi.subVectors(e.b,qs),es.subVectors(e.c,qs),ei.subVectors(Qi,ji),ti.subVectors(es,Qi),Mi.subVectors(ji,es);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Mi.z,Mi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Mi.z,0,-Mi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Mi.y,Mi.x,0];return!al(t,ji,Qi,es,$r)||(t=[1,0,0,0,1,0,0,0,1],!al(t,ji,Qi,es,$r))?!1:(jr.crossVectors(ei,ti),t=[jr.x,jr.y,jr.z],al(t,ji,Qi,es,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],pn=new Z,Kr=new an,ji=new Z,Qi=new Z,es=new Z,ei=new Z,ti=new Z,Mi=new Z,qs=new Z,$r=new Z,jr=new Z,bi=new Z;function al(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ed=new an,Ys=new Z,ol=new Z,Gn=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ed.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(ol)),this.expandByPoint(Ys.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nn=new Z,ll=new Z,Qr=new Z,ni=new Z,cl=new Z,ea=new Z,hl=new Z,sr=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ll.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=ni.dot(this.direction),c=-ni.dot(Qr),l=ni.lengthSq(),h=Math.abs(1-a*a),d,f,m,_;if(h>0)if(d=a*c-o,f=a*o-c,_=r*h,d>=0)if(f>=-_)if(f<=_){let x=1/h;d*=x,f*=x,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ll).addScaledVector(Qr,f),m}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){cl.subVectors(t,e),ea.subVectors(n,e),hl.crossVectors(cl,ea);let a=this.direction.dot(hl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let c=o*this.direction.dot(ea.crossVectors(ni,ea));if(c<0)return null;let l=o*this.direction.dot(cl.cross(ni));if(l<0||c+l>a)return null;let h=-o*ni.dot(hl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,c,l,h,d,f,m,_,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,f,m,_,x,g)}set(e,t,n,s,r,a,o,c,l,h,d,f,m,_,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*d,_=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=m+_*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=_+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,m=c*d,_=l*h,x=l*d;t[0]=f+x*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,m=c*d,_=l*h,x=l*d;t[0]=f-x*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,m=a*d,_=o*h,x=o*d;t[0]=c*h,t[4]=_*l-m,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=x-f*d,t[8]=_*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*d+_,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*c,m=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=a*h,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Td,e,Ad)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ii.crossVectors(n,$t),ii.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ii.crossVectors(n,$t)),ii.normalize(),ta.crossVectors($t,ii),s[0]=ii.x,s[4]=ta.x,s[8]=$t.x,s[1]=ii.y,s[5]=ta.y,s[9]=$t.y,s[2]=ii.z,s[6]=ta.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],g=n[10],p=n[14],E=n[3],S=n[7],v=n[11],I=n[15],R=s[0],U=s[4],N=s[8],b=s[12],M=s[1],O=s[5],q=s[9],G=s[13],P=s[2],B=s[6],V=s[10],ee=s[14],W=s[3],fe=s[7],ve=s[11],ge=s[15];return r[0]=a*R+o*M+c*P+l*W,r[4]=a*U+o*O+c*B+l*fe,r[8]=a*N+o*q+c*V+l*ve,r[12]=a*b+o*G+c*ee+l*ge,r[1]=h*R+d*M+f*P+m*W,r[5]=h*U+d*O+f*B+m*fe,r[9]=h*N+d*q+f*V+m*ve,r[13]=h*b+d*G+f*ee+m*ge,r[2]=_*R+x*M+g*P+p*W,r[6]=_*U+x*O+g*B+p*fe,r[10]=_*N+x*q+g*V+p*ve,r[14]=_*b+x*G+g*ee+p*ge,r[3]=E*R+S*M+v*P+I*W,r[7]=E*U+S*O+v*B+I*fe,r[11]=E*N+S*q+v*V+I*ve,r[15]=E*b+S*G+v*ee+I*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],m=e[14],_=e[3],x=e[7],g=e[11],p=e[15];return _*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*m-n*c*m)+x*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+g*(+t*l*d-t*o*m-r*a*d+n*a*m+r*o*h-n*l*h)+p*(-s*o*h-t*c*d+t*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],m=e[11],_=e[12],x=e[13],g=e[14],p=e[15],E=d*g*l-x*f*l+x*c*m-o*g*m-d*c*p+o*f*p,S=_*f*l-h*g*l-_*c*m+a*g*m+h*c*p-a*f*p,v=h*x*l-_*d*l+_*o*m-a*x*m-h*o*p+a*d*p,I=_*d*c-h*x*c-_*o*f+a*x*f+h*o*g-a*d*g,R=t*E+n*S+s*v+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=E*U,e[1]=(x*f*r-d*g*r-x*s*m+n*g*m+d*s*p-n*f*p)*U,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*U,e[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*m-n*c*m)*U,e[4]=S*U,e[5]=(h*g*r-_*f*r+_*s*m-t*g*m-h*s*p+t*f*p)*U,e[6]=(_*c*r-a*g*r-_*s*l+t*g*l+a*s*p-t*c*p)*U,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*m+t*c*m)*U,e[8]=v*U,e[9]=(_*d*r-h*x*r-_*n*m+t*x*m+h*n*p-t*d*p)*U,e[10]=(a*x*r-_*o*r+_*n*l-t*x*l-a*n*p+t*o*p)*U,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*m-t*o*m)*U,e[12]=I*U,e[13]=(h*x*s-_*d*s+_*n*f-t*x*f-h*n*g+t*d*g)*U,e[14]=(_*o*s-a*x*s-_*n*c+t*x*c+a*n*g-t*o*g)*U,e[15]=(a*d*s-h*o*s+h*n*c-t*d*c-a*n*f+t*o*f)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,m=r*h,_=r*d,x=a*h,g=a*d,p=o*d,E=c*l,S=c*h,v=c*d,I=n.x,R=n.y,U=n.z;return s[0]=(1-(x+p))*I,s[1]=(m+v)*I,s[2]=(_-S)*I,s[3]=0,s[4]=(m-v)*R,s[5]=(1-(f+p))*R,s[6]=(g+E)*R,s[7]=0,s[8]=(_+S)*U,s[9]=(g-E)*U,s[10]=(1-(f+x))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);let l=1/r,h=1/a,d=1/o;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=_n,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),_,x;if(c)_=r/(a-r),x=a*r/(a-r);else if(o===_n)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),_,x;if(c)_=1/(a-r),x=a/(a-r);else if(o===_n)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new Z,mn=new ut,Td=new Z(0,0,0),Ad=new Z(1,1,1),ii=new Z,ta=new Z,$t=new Z,Xc=new ut,qc=new Hn,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,Yc=new Z,ns=new Hn,Fn=new ut,na=new Z,Zs=new Z,Cd=new Z,Id=new Hn,Zc=new Z(1,0,0),Jc=new Z(0,1,0),Kc=new Z(0,0,1),$c={type:"added"},Pd={type:"removed"},is={type:"childadded",child:null},ul={type:"childremoved",child:null},Et=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new vn,n=new Hn,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new We}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Zs,na,this.up):Fn.lookAt(na,Zs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Fn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new Z(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new Z,On=new Z,dl=new Z,Bn=new Z,ss=new Z,rs=new Z,jc=new Z,fl=new Z,pl=new Z,ml=new Z,gl=new mt,_l=new mt,xl=new mt,ai=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),On.subVectors(n,t),dl.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(On),c=gn.dot(dl),l=On.dot(On),h=On.dot(dl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*h)*f,_=(a*h-o*c)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return gl.setScalar(0),_l.setScalar(0),xl.setScalar(0),gl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(_l,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),On.subVectors(e,t),gn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),gn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),fl.subVectors(e,n);let c=ss.dot(fl),l=rs.dot(fl);if(c<=0&&l<=0)return t.copy(n);pl.subVectors(e,s);let h=ss.dot(pl),d=rs.dot(pl);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ss,a);ml.subVectors(e,r);let m=ss.dot(ml),_=rs.dot(ml);if(_>=0&&m<=_)return t.copy(r);let x=m*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(rs,o);let g=h*_-m*d;if(g<=0&&d-h>=0&&m-_>=0)return jc.subVectors(r,s),o=(d-h)/(d-h+(m-_)),t.copy(s).addScaledVector(jc,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ia={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Md(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vl(a,r,e+1/3),this.g=vl(a,r,e),this.b=vl(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return tt.workingToColorSpace(Ft.copy(this),e),Math.round(Qe(Ft.r*255,0,255))*65536+Math.round(Qe(Ft.g*255,0,255))*256+Math.round(Qe(Ft.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Dt){tt.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,s=Ft.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ia);let n=tl(si.h,ia.h,t),s=tl(si.s,ia.s,t),r=tl(si.l,ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new qe;qe.NAMES=su;var Dd=0,Wn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Ti,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=ba,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ar=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new Z,sa=new $e,Ld=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var or=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ud=0,rn=new ut,yl=new Et,as=new Z,jt=new an,Js=new an,Rt=new Z,Ct=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ql(e)?lr:or)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(jt.min,Js.min),jt.expandByPoint(Rt),Rt.addVectors(jt.max,Js.max),jt.expandByPoint(Rt)):(jt.expandByPoint(Js.min),jt.expandByPoint(Js.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rt.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(e,l),Rt.add(as)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new Z,c[N]=new Z;let l=new Z,h=new Z,d=new Z,f=new $e,m=new $e,_=new $e,x=new Z,g=new Z;function p(N,b,M){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,M),h.sub(l),d.sub(l),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(O),o[N].add(x),o[b].add(x),o[M].add(x),c[N].add(g),c[b].add(g),c[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,b=E.length;N<b;++N){let M=E[N],O=M.start,q=M.count;for(let G=O,P=O+q;G<P;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let S=new Z,v=new Z,I=new Z,R=new Z;function U(N){I.fromBufferAttribute(s,N),R.copy(I);let b=o[N];S.copy(b),S.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(R,b);let O=v.dot(c[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,O)}for(let N=0,b=E.length;N<b;++N){let M=E[N],O=M.start,q=M.count;for(let G=O,P=O+q;G<P;G+=3)U(e.getX(G+0)),U(e.getX(G+1)),U(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,l=new Z,h=new Z,d=new Z;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),m=0,_=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let p=0;p<h;p++)f[_++]=l[m++]}return new Bt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new ut,Si=new sr,ra=new Gn,eh=new Z,aa=new Z,oa=new Z,la=new Z,Ml=new Z,ca=new Z,th=new Z,ha=new Z,xt=class extends Et{constructor(e=new Ct,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ml.fromBufferAttribute(d,e),a?ca.addScaledVector(Ml,h):ca.addScaledVector(Ml.sub(t),h))}t.add(ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(ra.containsPoint(Si.origin)===!1&&(Si.intersectSphere(ra,eh)===null||Si.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(Qc.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],p=a[g.materialIndex],E=Math.max(g.start,m.start),S=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,I=S;v<I;v+=3){let R=o.getX(v),U=o.getX(v+1),N=o.getX(v+2);s=ua(this,p,e,n,l,h,d,R,U,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){let E=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);s=ua(this,a,e,n,l,h,d,E,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],p=a[g.materialIndex],E=Math.max(g.start,m.start),S=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,I=S;v<I;v+=3){let R=v,U=v+1,N=v+2;s=ua(this,p,e,n,l,h,d,R,U,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){let E=g,S=g+1,v=g+2;s=ua(this,a,e,n,l,h,d,E,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Nd(i,e,t,n,s,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===kn,o),c===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:i}}function ua(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,aa),i.getVertexPosition(c,oa),i.getVertexPosition(l,la);let h=Nd(i,e,t,n,aa,oa,la,th);if(h){let d=new Z;ai.getBarycoord(th,aa,oa,la,d),s&&(h.uv=ai.getInterpolatedAttribute(s,o,c,l,d,new $e)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,c,l,d,new $e)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,c,l,d,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new Z,materialIndex:0};ai.getNormal(aa,oa,la,f.normal),h.face=f,h.barycoord=d}return h}var An=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function _(x,g,p,E,S,v,I,R,U,N,b){let M=v/U,O=I/N,q=v/2,G=I/2,P=R/2,B=U+1,V=N+1,ee=0,W=0,fe=new Z;for(let ve=0;ve<V;ve++){let ge=ve*O-G;for(let Re=0;Re<B;Re++){let Le=Re*M-q;fe[x]=Le*E,fe[g]=ge*S,fe[p]=P,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[g]=0,fe[p]=R>0?1:-1,h.push(fe.x,fe.y,fe.z),d.push(Re/U),d.push(1-ve/N),ee+=1}}for(let ve=0;ve<N;ve++)for(let ge=0;ge<U;ge++){let Re=f+ge+B*ve,Le=f+ge+B*(ve+1),Fe=f+(ge+1)+B*(ve+1),ze=f+(ge+1)+B*ve;c.push(Re,Le,ze),c.push(Le,Fe,ze),W+=6}o.addGroup(m,W,b),m+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function Fd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var ru={clone:Ni,merge:zt},Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cr=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new Z,nh=new $e,ih=new $e,Ot=class extends cr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,nh,ih),t.subVectors(ih,nh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},os=-90,ls=1,Ia=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(os,ls,e,t);s.layers=this.layers,this.add(s);let r=new Ot(os,ls,e,t);r.layers=this.layers,this.add(r);let a=new Ot(os,ls,e,t);a.layers=this.layers,this.add(a);let o=new Ot(os,ls,e,t);o.layers=this.layers,this.add(o);let c=new Ot(os,ls,e,t);c.layers=this.layers,this.add(c);let l=new Ot(os,ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},hr=class extends Wt{constructor(e=[],t=Li,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Xn});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=xn),new Ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ur=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var dr=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Da=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Jt,h=Jt,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new ut,sh=new ut,da=[],rh=new an,kd=new ut,Ks=new xt,$s=new Gn,Ci=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),rh.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),$s.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),sh.multiplyMatrices(n,cs),Ks.matrixWorld=sh,Ks.raycast(e,da);for(let a=0,o=da.length;a<o;a++){let c=da[a];c.instanceId=r,c.object=this,t.push(c)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,oo,bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bl=new Z,Vd=new Z,Hd=new We,En=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bl.subVectors(n,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hd.getNormalMatrix(e),s=this.coplanarPoint(bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new Gn,Gd=new $e(.5,.5),fa=new Z,_s=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],m=r[7],_=r[8],x=r[9],g=r[10],p=r[11],E=r[12],S=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-a,m-h,p-_,I-E).normalize(),s[1].setComponents(l+a,m+h,p+_,I+E).normalize(),s[2].setComponents(l+o,m+d,p+x,I+S).normalize(),s[3].setComponents(l-o,m-d,p-x,I-S).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,m-f,p-g,I-v).normalize();else if(s[4].setComponents(l-c,m-f,p-g,I-v).normalize(),t===_n)s[5].setComponents(l+c,m+f,p+g,I+v).normalize();else if(t===nr)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);let t=Gd.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ii=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new Z,Ua=new Z,ah=new ut,js=new sr,pa=new Gn,Sl=new Z,oh=new Z,xs=class extends Et{constructor(e=new Ct,t=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=La.distanceTo(Ua);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;ah.copy(s).invert(),js.copy(e.ray).applyMatrix4(ah);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=l){let p=h.getX(x),E=h.getX(x+1),S=ma(this,e,js,c,p,E,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(_-1),g=h.getX(m),p=ma(this,e,js,c,x,g,_-1);p&&t.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=l){let p=ma(this,e,js,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ma(this,e,js,c,_-1,m,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ma(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(La.fromBufferAttribute(o,s),Ua.fromBufferAttribute(o,r),t.distanceSqToSegment(La,Ua,Sl,oh)>n)return;Sl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sl);if(!(l<e.near||l>e.far))return{distance:l,point:oh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var lh=new Z,ch=new Z,vs=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lh.fromBufferAttribute(t,s),ch.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lh.distanceTo(ch);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends Wt{constructor(e,t,n=di,s,r,a,o=Jt,c=Jt,l,h=ds,d=1){if(h!==ds&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var on=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],_=0,x=[],g=n/2,p=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(m,2));function E(){let v=new Z,I=new Z,R=0,U=(t-e)/n;for(let N=0;N<=r;N++){let b=[],M=N/r,O=M*(t-e)+e;for(let q=0;q<=s;q++){let G=q/s,P=G*c+o,B=Math.sin(P),V=Math.cos(P);I.x=O*B,I.y=-M*n+g,I.z=O*V,d.push(I.x,I.y,I.z),v.set(B,U,V).normalize(),f.push(v.x,v.y,v.z),m.push(G,1-M),b.push(_++)}x.push(b)}for(let N=0;N<s;N++)for(let b=0;b<r;b++){let M=x[b][N],O=x[b+1][N],q=x[b+1][N+1],G=x[b][N+1];(e>0||b!==0)&&(h.push(M,O,G),R+=3),(t>0||b!==r-1)&&(h.push(O,q,G),R+=3)}l.addGroup(p,R,0),p+=R}function S(v){let I=_,R=new $e,U=new Z,N=0,b=v===!0?e:t,M=v===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,g*M,0),f.push(0,M,0),m.push(.5,.5),_++;let O=_;for(let q=0;q<=s;q++){let P=q/s*c+o,B=Math.cos(P),V=Math.sin(P);U.x=b*V,U.y=g*M,U.z=b*B,d.push(U.x,U.y,U.z),f.push(0,M,0),R.x=B*.5+.5,R.y=V*.5*M+.5,m.push(R.x,R.y),_++}for(let q=0;q<s;q++){let G=I+q,P=O+q;v===!0?h.push(P,P+1,G):h.push(P+1,P,G),N+=3}l.addGroup(p,N,v===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends on{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let S=new Z,v=new Z,I=new Z;for(let R=0;R<t.length;R+=3)m(t[R+0],S),m(t[R+1],v),m(t[R+2],I),c(S,v,I,E)}function c(E,S,v,I){let R=I+1,U=[];for(let N=0;N<=R;N++){U[N]=[];let b=E.clone().lerp(v,N/R),M=S.clone().lerp(v,N/R),O=R-N;for(let q=0;q<=O;q++)q===0&&N===R?U[N][q]=b:U[N][q]=b.clone().lerp(M,q/O)}for(let N=0;N<R;N++)for(let b=0;b<2*(R-N)-1;b++){let M=Math.floor(b/2);b%2===0?(f(U[N][M+1]),f(U[N+1][M]),f(U[N][M])):(f(U[N][M+1]),f(U[N+1][M+1]),f(U[N+1][M]))}}function l(E){let S=new Z;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(E),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let E=new Z;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let v=g(E)/2/Math.PI+.5,I=p(E)/Math.PI+.5;a.push(v,1-I)}_(),d()}function d(){for(let E=0;E<a.length;E+=6){let S=a[E+0],v=a[E+2],I=a[E+4],R=Math.max(S,v,I),U=Math.min(S,v,I);R>.9&&U<.1&&(S<.2&&(a[E+0]+=1),v<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function m(E,S){let v=E*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function _(){let E=new Z,S=new Z,v=new Z,I=new Z,R=new $e,U=new $e,N=new $e;for(let b=0,M=0;b<r.length;b+=9,M+=6){E.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),R.set(a[M+0],a[M+1]),U.set(a[M+2],a[M+3]),N.set(a[M+4],a[M+5]),I.copy(E).add(S).add(v).divideScalar(3);let O=g(I);x(R,M+0,E,O),x(U,M+2,S,O),x(N,M+4,v,O)}}function x(E,S,v,I){I<0&&E.x===1&&(a[S]=E.x-1),v.x===0&&v.z===0&&(a[S]=I/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};function Wd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=au(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Jd(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let m=i[f],_=i[f+1];m<o&&(o=m),_<c&&(c=_),m>h&&(h=m),_>d&&(d=_)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return gr(r,a,t,o,c,l,0),a}function au(i,e,t,n,s){let r;if(s===of(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hh(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(xr(r),r=r.next),r}function Pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||pt(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ef(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?qd(i,n,s,r):Xd(i)){e.push(c.i,i.i,l.i),xr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Yd(Pi(i),e),gr(i,e,t,n,s,r,2)):a===2&&Zd(i,e,t,n,s,r):gr(Pi(i),e,t,n,s,r,1);break}}}function Xd(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),m=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&Qs(s,o,r,c,a,l,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function qd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,m=Math.min(o,c,l),_=Math.min(h,d,f),x=Math.max(o,c,l),g=Math.max(h,d,f),p=Il(m,_,e,t,n),E=Il(x,g,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=E;){if(S.x>=m&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==a&&Qs(o,h,c,d,l,f,S.x,S.y)&&pt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=m&&v.x<=x&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&Qs(o,h,c,d,l,f,v.x,v.y)&&pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=m&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==a&&Qs(o,h,c,d,l,f,S.x,S.y)&&pt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=E;){if(v.x>=m&&v.x<=x&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&Qs(o,h,c,d,l,f,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Yd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ms(n,s)&&lu(n,t,t.next,s)&&_r(n,s)&&_r(s,n)&&(e.push(n.i,t.i,s.i),xr(t),xr(t.next),t=i=s),t=t.next}while(t!==i);return Pi(t)}function Zd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let c=cu(a,o);a=Pi(a,a.next),c=Pi(c,c.next),gr(a,e,t,n,s,r,0),gr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=au(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(nf(l))}s.sort(Kd);for(let r=0;r<s.length;r++)t=$d(s[r],t);return t}function Kd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $d(i,e){let t=jd(i,e);if(!t)return e;let n=cu(t,i);return Pi(n,n.next),Pi(t,t.next)}function jd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ou(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);_r(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Qd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Qd(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function ef(i,e,t,n){let s=i;do s.z===0&&(s.z=Il(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tf(s)}function tf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Il(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function nf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ou(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Qs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ou(i,e,t,n,s,r,a,o)}function sf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rf(i,e)&&(_r(i,e)&&_r(e,i)&&af(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||Ms(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function lu(i,e,t,n){let s=_a(pt(i,e,t)),r=_a(pt(i,e,n)),a=_a(pt(t,n,i)),o=_a(pt(t,n,e));return!!(s!==r&&a!==o||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||a===0&&ga(t,i,n)||o===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function rf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _r(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function af(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cu(i,e){let t=Pl(i.i,i.x,i.y),n=Pl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hh(i,e,t,n){let s=Pl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(e,t,n=2){return Wd(e,t,n)}},vr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];uh(e),dh(n,e);let a=e.length;t.forEach(uh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,dh(n,t[c]);let o=Dl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function uh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bs=class i extends Na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yr=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,m=[],_=[],x=[],g=[];for(let p=0;p<h;p++){let E=p*f-a;for(let S=0;S<l;S++){let v=S*d-r;_.push(v,-E,0),x.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){let S=E+l*p,v=E+l*(p+1),I=E+1+l*(p+1),R=E+1+l*p;m.push(S,v,R),m.push(v,I,R)}this.setIndex(m),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ln=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fa=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,o=2*t-n;break;case Al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:a=e,c=2*n-t;break;case Al:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),x=_*_,g=x*_,p=-f*g+2*f*x-f*_,E=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,S=(-1-m)*g+(1.5+m)*x+.5*_,v=m*g-m*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+E*a[l+I]+S*a[c+I]+v*a[d+I];return r}},za=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},ka=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&lf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let _=0;_!==n;++_){let x=t[d+_];if(x!==t[f+_]||x!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=Ea;var ci=class extends Qt{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=er;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var Ha=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var Ga=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mr=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends Qt{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=er;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],_=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hu=new Xa,Ss=class{constructor(e){this.manager=e!==void 0?e:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=new WeakMap,qa=class extends Ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ya.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=hs.get(a);d===void 0&&(d=[],hs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=fs("img");function c(){h(),t&&t(this);let d=hs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onLoad&&m.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),ya.remove(`image:${e}`);let f=hs.get(this)||[];for(let m=0;m<f.length;m++){let _=f[m];_.onError&&_.onError(d)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ya.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var br=class extends Ss{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,a=new qa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wr=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wl=new ut,fh=new Z,ph=new Z,Ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Er=class extends cr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends Ll{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ya=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tc="\\[\\]\\.:\\/",cf=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",hf="[^"+tc.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",nc),df=/(WCOD+)?/.source.replace("WCOD",hf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),mf=new RegExp("^"+uf+df+ff+pf+"$"),gf=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Nl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);function ic(i,e,t,n){let s=_f(n);switch(t){case Yl:return i*e;case oo:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case Zl:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lo:case Uo:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _f(i){switch(i){case Mn:case Gl:return{byteLength:1,components:1};case ws:case Wl:case Es:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case di:case so:case bn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){let _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let x=d[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:yf,alphahash_pars_fragment:Mf,alphamap_fragment:bf,alphamap_pars_fragment:Sf,alphatest_fragment:wf,alphatest_pars_fragment:Ef,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:If,beginnormal_vertex:Pf,bsdfs:Df,iridescence_fragment:Lf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Vf,color_vertex:Hf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:Kf,colorspace_pars_fragment:$f,envmap_fragment:jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:dp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:Mp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ep,map_fragment:Tp,map_pars_fragment:Ap,map_particle_fragment:Rp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Dp,morphcolor_vertex:Lp,morphnormal_vertex:Up,morphtarget_pars_vertex:Np,morphtarget_vertex:Fp,normal_fragment_begin:Op,normal_fragment_maps:Bp,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:$p,dithering_pars_fragment:jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:xm,background_vert:vm,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:bm,cube_vert:Sm,cube_frag:wm,depth_vert:Em,depth_frag:Tm,distanceRGBA_vert:Am,distanceRGBA_frag:Rm,equirect_vert:Cm,equirect_frag:Im,linedashed_vert:Pm,linedashed_frag:Dm,meshbasic_vert:Lm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:km,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:Zm,shadow_vert:Jm,shadow_frag:Km,sprite_vert:$m,sprite_frag:jm},Ee={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Cn={basic:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:zt([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:zt([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:zt([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:zt([Ee.lights,Ee.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Cn.physical={uniforms:zt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ko={r:0,b:0,g:0},Fi=new vn,Qm=new ut;function eg(i,e,t,n,s,r,a){let o=new qe(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function _(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,I=_(S);I===null?p(o,c):I&&I.isColor&&(p(I,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,v){let I=_(v);I&&(I.isCubeTexture||I.mapping===Ar)?(h===void 0&&(h=new xt(new An(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ni(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(Fi)),h.material.toneMapped=tt.getTransfer(I.colorSpace)!==st,(d!==I||f!==I.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new xt(new yr(2,2),new yn({name:"BackgroundMaterial",uniforms:Ni(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(I.colorSpace)!==st,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,v){S.getRGB(ko,ec(i)),n.buffers.color.setClear(ko.r,ko.g,ko.b,v,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:x,addToRenderList:g,dispose:E}}function tg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,O,q,G,P){let B=!1,V=d(G,q,O);r!==V&&(r=V,l(r.object)),B=m(M,G,q,P),B&&_(M,G,q,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(M,O,q,G),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,O,q){let G=q.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let B=P[O.id];B===void 0&&(B={},P[O.id]=B);let V=B[G];return V===void 0&&(V=f(c()),B[G]=V),V}function f(M){let O=[],q=[],G=[];for(let P=0;P<t;P++)O[P]=0,q[P]=0,G[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:G,object:M,attributes:{},index:null}}function m(M,O,q,G){let P=r.attributes,B=O.attributes,V=0,ee=q.getAttributes();for(let W in ee)if(ee[W].location>=0){let ve=P[W],ge=B[W];if(ge===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ve===void 0||ve.attribute!==ge||ge&&ve.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function _(M,O,q,G){let P={},B=O.attributes,V=0,ee=q.getAttributes();for(let W in ee)if(ee[W].location>=0){let ve=B[W];ve===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor));let ge={};ge.attribute=ve,ve&&ve.data&&(ge.data=ve.data),P[W]=ge,V++}r.attributes=P,r.attributesNum=V,r.index=G}function x(){let M=r.newAttributes;for(let O=0,q=M.length;O<q;O++)M[O]=0}function g(M){p(M,0)}function p(M,O){let q=r.newAttributes,G=r.enabledAttributes,P=r.attributeDivisors;q[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),P[M]!==O&&(i.vertexAttribDivisor(M,O),P[M]=O)}function E(){let M=r.newAttributes,O=r.enabledAttributes;for(let q=0,G=O.length;q<G;q++)O[q]!==M[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function S(M,O,q,G,P,B,V){V===!0?i.vertexAttribIPointer(M,O,q,P,B):i.vertexAttribPointer(M,O,q,G,P,B)}function v(M,O,q,G){x();let P=G.attributes,B=q.getAttributes(),V=O.defaultAttributeValues;for(let ee in B){let W=B[ee];if(W.location>=0){let fe=P[ee];if(fe===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){let ve=fe.normalized,ge=fe.itemSize,Re=e.get(fe);if(Re===void 0)continue;let Le=Re.buffer,Fe=Re.type,ze=Re.bytesPerElement,le=Fe===i.INT||Fe===i.UNSIGNED_INT||fe.gpuType===so;if(fe.isInterleavedBufferAttribute){let he=fe.data,Me=he.stride,Pe=fe.offset;if(he.isInstancedInterleavedBuffer){for(let we=0;we<W.locationSize;we++)p(W.location+we,he.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let we=0;we<W.locationSize;we++)g(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let we=0;we<W.locationSize;we++)S(W.location+we,ge/W.locationSize,Fe,ve,Me*ze,(Pe+ge/W.locationSize*we)*ze,le)}else{if(fe.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)p(W.location+he,fe.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let he=0;he<W.locationSize;he++)g(W.location+he);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let he=0;he<W.locationSize;he++)S(W.location+he,ge/W.locationSize,Fe,ve,ge*ze,ge/W.locationSize*he*ze,le)}}else if(V!==void 0){let ve=V[ee];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(W.location,ve);break;case 3:i.vertexAttrib3fv(W.location,ve);break;case 4:i.vertexAttrib4fv(W.location,ve);break;default:i.vertexAttrib1fv(W.location,ve)}}}}E()}function I(){N();for(let M in n){let O=n[M];for(let q in O){let G=O[q];for(let P in G)h(G[P].object),delete G[P];delete O[q]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let O=n[M.id];for(let q in O){let G=O[q];for(let P in G)h(G[P].object),delete G[P];delete O[q]}delete n[M.id]}function U(M){for(let O in n){let q=n[O];if(q[M.id]===void 0)continue;let G=q[M.id];for(let P in G)h(G[P].object),delete G[P];delete q[M.id]}}function N(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function ng(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];t.update(m,n,1)}function c(l,h,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ig(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==cn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let N=U===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Mn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==bn&&!N)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:I,maxSamples:R}}function sg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,S=E*4,v=p.clippingState||null;c.value=v,v=h(_,f,S,m);for(let I=0;I!==S;++I)v[I]=t[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,_){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,_!==!0||g===null){let p=m+x*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=m;S!==x;++S,v+=4)a.copy(d[S]).applyMatrix4(E,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function rg(i){let e=new WeakMap;function t(a,o){return o===to?a.mapping=Li:o===no&&(a.mapping=Ui),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===to||o===no)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Pa(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Cs=4,uu=[.125,.215,.35,.446,.526,.582],zi=20,sc=new Er,du=new qe,rc=null,ac=0,oc=0,lc=!1,Bi=(1+Math.sqrt(5))/2,Rs=1/Bi,fu=[new Z(-Bi,Rs,0),new Z(Bi,Rs,0),new Z(-Rs,0,Bi),new Z(Rs,0,Bi),new Z(0,Bi,-Rs),new Z(0,Bi,Rs),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],ag=new Z,Go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ag}=r;rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=lc,e.scissorTest=!1,Vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Es,format:cn,colorSpace:Ri,depthBuffer:!1},s=pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=lg(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,sc)}_sceneToCubeUV(e,t,n,s,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(du),d.toneMapping=qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new ar({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new xt(new An,x),p=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,p=!0):(x.color.copy(du),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):v===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let I=this._cubeSize;Vo(s,v*I,S>2?I:0,I,I),d.setRenderTarget(s),p&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Vo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,sc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fu[(s-r-1)%fu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zi-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],E=0;for(let U=0;U<zi;++U){let N=U/x,b=Math.exp(-N*N/2);p.push(b),U===0?E+=b:U<g&&(E+=2*b)}for(let U=0;U<p.length;U++)p[U]=p[U]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-n;let v=this._sizeLods[s],I=3*v*(s>S-Cs?s-S+Cs:0),R=4*(this._cubeSize-v);Vo(t,I,R,3*v,2*v),c.setRenderTarget(t),c.render(d,sc)}};function og(i){let e=[],t=[],n=[],s=i,r=i-Cs+1+uu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Cs?c=uu[a-i+Cs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,g=2,p=1,E=new Float32Array(x*_*m),S=new Float32Array(g*_*m),v=new Float32Array(p*_*m);for(let R=0;R<m;R++){let U=R%3*2/3-1,N=R>2?0:-1,b=[U,N,0,U+2/3,N,0,U+2/3,N+1,0,U,N,0,U+2/3,N+1,0,U,N+1,0];E.set(b,x*_*R),S.set(f,g*_*R);let M=[R,R,R,R,R,R];v.set(M,p*_*R)}let I=new Ct;I.setAttribute("position",new Bt(E,x)),I.setAttribute("uv",new Bt(S,g)),I.setAttribute("faceIndex",new Bt(v,p)),e.push(I),s>Cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pu(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lg(i,e,t){let n=new Float32Array(zi),s=new Z(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function mu(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function gu(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function cg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===to||c===no,h=c===Li||c===Ui;if(l||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Go(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Go(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function l(d){let f=[],m=d.index,_=d.attributes.position,x=0;if(m!==null){let E=m.array;x=m.version;for(let S=0,v=E.length;S<v;S+=3){let I=E[S+0],R=E[S+1],U=E[S+2];f.push(I,R,R,U,U,I)}}else if(_!==void 0){let E=_.array;x=_.version;for(let S=0,v=E.length/3-1;S<v;S+=3){let I=S+0,R=S+1,U=S+2;f.push(I,R,R,U,U,I)}}else return;let g=new(Ql(f)?lr:or)(f,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function dg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function l(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),t.update(m,n,_))}function h(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];t.update(g,n,1)}function d(f,m,_,x){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let p=0;for(let E=0;E<_;E++)p+=m[E]*x[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;m===!0&&(S=1),_===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*I*4*d),U=new ir(R,v,I,d);U.type=bn,U.needsUpdate=!0;let N=S*4;for(let M=0;M<d;M++){let O=g[M],q=p[M],G=E[M],P=v*I*4*M;for(let B=0;B<O.count;B++){let V=B*N;m===!0&&(s.fromBufferAttribute(O,B),R[P+V+0]=s.x,R[P+V+1]=s.y,R[P+V+2]=s.z,R[P+V+3]=0),_===!0&&(s.fromBufferAttribute(q,B),R[P+V+4]=s.x,R[P+V+5]=s.y,R[P+V+6]=s.z,R[P+V+7]=0),x===!0&&(s.fromBufferAttribute(G,B),R[P+V+8]=s.x,R[P+V+9]=s.y,R[P+V+10]=s.z,R[P+V+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:U,size:new $e(v,I)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Nu=new Wt,_u=new pr(1,1),Fu=new ir,Ou=new Ca,Bu=new hr,xu=[],vu=[],yu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),At(t,n)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),At(t,n)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),At(t,n)}}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_u.compareFunction=$l,r=_u):r=Nu,t.setTexture2D(e||r,s)}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ou,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bu,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fu,s)}function Ng(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return vg;case 35674:return yg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ug}}function Fg(i,e){i.uniform1fv(this.addr,e)}function Og(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Bg(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function zg(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function kg(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vg(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hg(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Wg(i,e){i.uniform2iv(this.addr,e)}function Xg(i,e){i.uniform3iv(this.addr,e)}function qg(i,e){i.uniform4iv(this.addr,e)}function Yg(i,e){i.uniform1uiv(this.addr,e)}function Zg(i,e){i.uniform2uiv(this.addr,e)}function Jg(i,e){i.uniform3uiv(this.addr,e)}function Kg(i,e){i.uniform4uiv(this.addr,e)}function $g(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Nu,r[a])}function jg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ou,r[a])}function Qg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bu,r[a])}function e0(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fu,r[a])}function t0(i){switch(i){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e0}}var hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ng(t.type)}},uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t0(t.type)}},dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Su(i,e){i.seq.push(e),i.map[e.id]=e}function n0(i,e,t){let n=i.name,s=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Su(t,l===void 0?new hc(o,i,e):new uc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new dc(o),Su(t,d)),t=d}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);n0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function wu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i0=37297,s0=0;function r0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Eu=new We;function a0(i){tt._getMatrix(Eu,tt.workingColorSpace,i);let e=`mat3( ${Eu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case tr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r0(i.getShaderSource(e),o)}else return r}function o0(i,e){let t=a0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l0(i,e){let t;switch(e){case Bh:t="Linear";break;case zh:t="Reinhard";break;case kh:t="Cineon";break;case Vh:t="ACESFilmic";break;case Gh:t="AgX";break;case Wh:t="Neutral";break;case Hh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new Z;function c0(){tt.getLuminanceCoefficients(Ho);let i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function u0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ur(i){return i!==""}function Au(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(f0,m0)}var p0=new Map;function m0(i,e){let t=Ze[e];if(t===void 0){let n=p0.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(g0,_0)}function _0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function x0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function v0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ui:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ui:e="ENVMAP_MODE_REFRACTION";break}return e}function M0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Fh:e="ENVMAP_BLENDING_MIX";break;case Oh:e="ENVMAP_BLENDING_ADD";break}return e}function b0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function S0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=x0(t),l=v0(t),h=y0(t),d=M0(t),f=b0(t),m=h0(t),_=u0(r),x=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ur).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(g=[Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==qn?l0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=fc(a),a=Au(a,t),a=Ru(a,t),o=fc(o),o=Au(o,t),o=Ru(o,t),a=Cu(a),o=Cu(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+g+a,v=E+p+o,I=wu(s,s.VERTEX_SHADER,S),R=wu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function U(O){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(I)||"",P=s.getShaderInfoLog(R)||"",B=q.trim(),V=G.trim(),ee=P.trim(),W=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,R);else{let ve=Tu(s,I,"vertex"),ge=Tu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+B+`
`+ve+`
`+ge)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||ee==="")&&(fe=!1);fe&&(O.diagnostics={runnable:W,programLog:B,vertexShader:{log:V,prefix:g},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(I),s.deleteShader(R),N=new Is(s,x),b=d0(s,x)}let N;this.getUniforms=function(){return N===void 0&&U(this),N};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,i0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=R,this}var w0=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mc(e),t.set(e,n)),n}},mc=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function E0(i,e,t,n,s,r,a){let o=new rr,c=new pc,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,O,q,G){let P=q.fog,B=G.geometry,V=b.isMeshStandardMaterial?q.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),W=ee&&ee.mapping===Ar?ee.image.height:null,fe=_[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ve=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ge=ve!==void 0?ve.length:0,Re=0;B.morphAttributes.position!==void 0&&(Re=1),B.morphAttributes.normal!==void 0&&(Re=2),B.morphAttributes.color!==void 0&&(Re=3);let Le,Fe,ze,le;if(fe){let Ge=Cn[fe];Le=Ge.vertexShader,Fe=Ge.fragmentShader}else Le=b.vertexShader,Fe=b.fragmentShader,c.update(b),ze=c.getVertexShaderID(b),le=c.getFragmentShaderID(b);let he=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Pe=G.isInstancedMesh===!0,we=G.isBatchedMesh===!0,Oe=!!b.map,z=!!b.matcap,w=!!ee,ue=!!b.aoMap,ce=!!b.lightMap,xe=!!b.bumpMap,_e=!!b.normalMap,Te=!!b.displacementMap,be=!!b.emissiveMap,Ue=!!b.metalnessMap,Xe=!!b.roughnessMap,je=b.anisotropy>0,C=b.clearcoat>0,y=b.dispersion>0,j=b.iridescence>0,u=b.sheen>0,A=b.transmission>0,L=je&&!!b.anisotropyMap,F=C&&!!b.clearcoatMap,k=C&&!!b.clearcoatNormalMap,$=C&&!!b.clearcoatRoughnessMap,te=j&&!!b.iridescenceMap,X=j&&!!b.iridescenceThicknessMap,H=u&&!!b.sheenColorMap,ne=u&&!!b.sheenRoughnessMap,ie=!!b.specularMap,Q=!!b.specularColorMap,me=!!b.specularIntensityMap,D=A&&!!b.transmissionMap,de=A&&!!b.thicknessMap,J=!!b.gradientMap,pe=!!b.alphaMap,se=b.alphaTest>0,ae=!!b.alphaHash,Se=!!b.extensions,Ce=qn;b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Ye={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:Fe,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:we,batchingColor:we&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ri,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:z,envMap:w,envMapMode:w&&ee.mapping,envMapCubeUVHeight:W,aoMap:ue,lightMap:ce,bumpMap:xe,normalMap:_e,displacementMap:f&&Te,emissiveMap:be,normalMapObjectSpace:_e&&b.normalMapType===Zh,normalMapTangentSpace:_e&&b.normalMapType===Kl,metalnessMap:Ue,roughnessMap:Xe,anisotropy:je,anisotropyMap:L,clearcoat:C,clearcoatMap:F,clearcoatNormalMap:k,clearcoatRoughnessMap:$,dispersion:y,iridescence:j,iridescenceMap:te,iridescenceThicknessMap:X,sheen:u,sheenColorMap:H,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Q,specularIntensityMap:me,transmission:A,transmissionMap:D,thicknessMap:de,gradientMap:J,opaque:b.transparent===!1&&b.blending===Ti&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:se,alphaHash:ae,combine:b.combine,mapUv:Oe&&x(b.map.channel),aoMapUv:ue&&x(b.aoMap.channel),lightMapUv:ce&&x(b.lightMap.channel),bumpMapUv:xe&&x(b.bumpMap.channel),normalMapUv:_e&&x(b.normalMap.channel),displacementMapUv:Te&&x(b.displacementMap.channel),emissiveMapUv:be&&x(b.emissiveMap.channel),metalnessMapUv:Ue&&x(b.metalnessMap.channel),roughnessMapUv:Xe&&x(b.roughnessMap.channel),anisotropyMapUv:L&&x(b.anisotropyMap.channel),clearcoatMapUv:F&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:k&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:H&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(b.sheenRoughnessMap.channel),specularMapUv:ie&&x(b.specularMap.channel),specularColorMapUv:Q&&x(b.specularColorMap.channel),specularIntensityMapUv:me&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:de&&x(b.thicknessMap.channel),alphaMapUv:pe&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||je),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(Oe||pe),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===st,decodeVideoTextureEmissive:be&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===st,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Lt,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Se&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&b.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let O in b.defines)M.push(O),M.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(E(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function E(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let M=_[b.type],O;if(M){let q=Cn[M];O=ru.clone(q.uniforms)}else O=b.uniforms;return O}function I(b,M){let O;for(let q=0,G=h.length;q<G;q++){let P=h[q];if(P.cacheKey===M){O=P,++O.usedTimes;break}}return O===void 0&&(O=new S0(i,M,b,r),h.push(O)),O}function R(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function U(b){c.remove(b)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:R,releaseShaderCache:U,programs:h,dispose:N}}function T0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,m,_,x,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,f,m,_,x,g){let p=a(d,f,m,_,x,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,f,m,_,x,g){let p=a(d,f,m,_,x,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||A0),n.length>1&&n.sort(f||Pu),s.length>1&&s.sort(f||Pu)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function R0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Du,i.set(n,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new qe};break;case"SpotLight":t={position:new Z,direction:new Z,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function I0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P0=0;function D0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new C0,t=I0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let s=new Z,r=new ut,a=new ut;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,_=0,x=0,g=0,p=0,E=0,S=0,v=0,I=0,R=0,U=0;l.sort(D0);for(let b=0,M=l.length;b<M;b++){let O=l[b],q=O.color,G=O.intensity,P=O.distance,B=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=q.r*G,d+=q.g*G,f+=q.b*G;else if(O.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(O.sh.coefficients[V],G);U++}else if(O.isDirectionalLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ee=O.shadow,W=t.get(O);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=O.shadow.matrix,E++}n.directional[m]=V,m++}else if(O.isSpotLight){let V=e.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(q).multiplyScalar(G),V.distance=P,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,n.spot[x]=V;let ee=O.shadow;if(O.map&&(n.spotLightMap[I]=O.map,I++,ee.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[x]=ee.matrix,O.castShadow){let W=t.get(O);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=B,v++}x++}else if(O.isRectAreaLight){let V=e.get(O);V.color.copy(q).multiplyScalar(G),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),n.rectArea[g]=V,g++}else if(O.isPointLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let ee=O.shadow,W=t.get(O);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=O.shadow.matrix,S++}n.point[_]=V,_++}else if(O.isHemisphereLight){let V=e.get(O);V.skyColor.copy(O.color).multiplyScalar(G),V.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==m||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==E||N.numPointShadows!==S||N.numSpotShadows!==v||N.numSpotMaps!==I||N.numLightProbes!==U)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=U,N.directionalLength=m,N.pointLength=_,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=E,N.numPointShadows=S,N.numSpotShadows=v,N.numSpotMaps=I,N.numLightProbes=U,n.version=P0++)}function c(l,h){let d=0,f=0,m=0,_=0,x=0,g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let S=l[p];if(S.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Lu(i){let e=new L0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function U0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lu(i),e.set(s,[o])):r>=a.length?(o=new Lu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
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
}`;function O0(i,e,t){let n=new _s,s=new $e,r=new $e,a=new mt,o=new Fa({depthPacking:Yh}),c=new Oa,l={},h=t.maxTextureSize,d={[kn]:Xt,[Xt]:kn,[Lt]:Lt},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:N0,fragmentShader:F0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ct;_.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let p=this.type;this.render=function(R,U,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Xn),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=p!==Rn&&this.type===Rn,P=p===Rn&&this.type!==Rn;for(let B=0,V=R.length;B<V;B++){let ee=R[B],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let fe=W.getFrameExtents();if(s.multiply(fe),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,W.mapSize.y=r.y)),W.map===null||G===!0||P===!0){let ge=this.type!==Rn?{minFilter:Jt,magFilter:Jt}:{};W.map!==null&&W.map.dispose(),W.map=new Tn(s.x,s.y,ge),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ve=W.getViewportCount();for(let ge=0;ge<ve;ge++){let Re=W.getViewport(ge);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),q.viewport(a),W.updateMatrices(ee,ge),n=W.getFrustum(),v(U,N,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Rn&&E(W,N),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,O)};function E(R,U){let N=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(U,null,N,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(U,null,N,m,x,null)}function S(R,U,N,b){let M=null,O=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)M=O;else if(M=N.isPointLight===!0?c:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let q=M.uuid,G=U.uuid,P=l[q];P===void 0&&(P={},l[q]=P);let B=P[G];B===void 0&&(B=M.clone(),P[G]=B,U.addEventListener("dispose",I)),M=B}if(M.visible=U.visible,M.wireframe=U.wireframe,b===Rn?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:d[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let q=i.properties.get(M);q.light=N}return M}function v(R,U,N,b,M){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Rn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let G=e.update(R),P=R.material;if(Array.isArray(P)){let B=G.groups;for(let V=0,ee=B.length;V<ee;V++){let W=B[V],fe=P[W.materialIndex];if(fe&&fe.visible){let ve=S(R,fe,b,M);R.onBeforeShadow(i,R,U,N,G,ve,W),i.renderBufferDirect(N,null,G,ve,R,W),R.onAfterShadow(i,R,U,N,G,ve,W)}}}else if(P.visible){let B=S(R,P,b,M);R.onBeforeShadow(i,R,U,N,G,B,null),i.renderBufferDirect(N,null,G,B,R,null),R.onAfterShadow(i,R,U,N,G,B,null)}}let q=R.children;for(let G=0,P=q.length;G<P;G++)v(q[G],U,N,b,M)}function I(R){R.target.removeEventListener("dispose",I);for(let N in l){let b=l[N],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var B0={[Za]:Ja,[Ka]:Qa,[$a]:eo,[Ai]:ja,[Ja]:Za,[Qa]:Ka,[eo]:$a,[ja]:Ai};function z0(i,e){function t(){let D=!1,de=new mt,J=null,pe=new mt(0,0,0,0);return{setMask:function(se){J!==se&&!D&&(i.colorMask(se,se,se,se),J=se)},setLocked:function(se){D=se},setClear:function(se,ae,Se,Ce,Ye){Ye===!0&&(se*=Ce,ae*=Ce,Se*=Ce),de.set(se,ae,Se,Ce),pe.equals(de)===!1&&(i.clearColor(se,ae,Se,Ce),pe.copy(de))},reset:function(){D=!1,J=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,de=!1,J=null,pe=null,se=null;return{setReversed:function(ae){if(de!==ae){let Se=e.get("EXT_clip_control");ae?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),de=ae;let Ce=se;se=null,this.setClear(Ce)}},getReversed:function(){return de},setTest:function(ae){ae?he(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ae){J!==ae&&!D&&(i.depthMask(ae),J=ae)},setFunc:function(ae){if(de&&(ae=B0[ae]),pe!==ae){switch(ae){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=ae}},setLocked:function(ae){D=ae},setClear:function(ae){se!==ae&&(de&&(ae=1-ae),i.clearDepth(ae),se=ae)},reset:function(){D=!1,J=null,pe=null,se=null,de=!1}}}function s(){let D=!1,de=null,J=null,pe=null,se=null,ae=null,Se=null,Ce=null,Ye=null;return{setTest:function(Ge){D||(Ge?he(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Ge){de!==Ge&&!D&&(i.stencilMask(Ge),de=Ge)},setFunc:function(Ge,bt,_t){(J!==Ge||pe!==bt||se!==_t)&&(i.stencilFunc(Ge,bt,_t),J=Ge,pe=bt,se=_t)},setOp:function(Ge,bt,_t){(ae!==Ge||Se!==bt||Ce!==_t)&&(i.stencilOp(Ge,bt,_t),ae=Ge,Se=bt,Ce=_t)},setLocked:function(Ge){D=Ge},setClear:function(Ge){Ye!==Ge&&(i.clearStencil(Ge),Ye=Ge)},reset:function(){D=!1,de=null,J=null,pe=null,se=null,ae=null,Se=null,Ce=null,Ye=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,E=null,S=null,v=null,I=null,R=null,U=new qe(0,0,0),N=0,b=!1,M=null,O=null,q=null,G=null,P=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=ee>=2);let fe=null,ve={},ge=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Le=new mt().fromArray(ge),Fe=new mt().fromArray(Re);function ze(D,de,J,pe){let se=new Uint8Array(4),ae=i.createTexture();i.bindTexture(D,ae),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<J;Se++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(de+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ae}let le={};le[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ai),xe(!1),_e(Fl),he(i.CULL_FACE),ue(Xn);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Me(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Pe(D,de){return d[D]!==de?(i.bindFramebuffer(D,de),d[D]=de,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=de),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=de),!0):!1}function we(D,de){let J=m,pe=!1;if(D){J=f.get(de),J===void 0&&(J=[],f.set(de,J));let se=D.textures;if(J.length!==se.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Se=se.length;ae<Se;ae++)J[ae]=i.COLOR_ATTACHMENT0+ae;J.length=se.length,pe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,pe=!0);pe&&i.drawBuffers(J)}function Oe(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let z={[li]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[yh]:i.FUNC_REVERSE_SUBTRACT};z[Mh]=i.MIN,z[bh]=i.MAX;let w={[Sh]:i.ZERO,[wh]:i.ONE,[Eh]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Dh]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[Uh]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(D,de,J,pe,se,ae,Se,Ce,Ye,Ge){if(D===Xn){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(he(i.BLEND),x=!0),D!==xh){if(D!==g||Ge!==b){if((p!==li||v!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,v=li),Ge)switch(D){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,S=null,I=null,R=null,U.set(0,0,0),N=0,g=D,b=Ge}return}se=se||de,ae=ae||J,Se=Se||pe,(de!==p||se!==v)&&(i.blendEquationSeparate(z[de],z[se]),p=de,v=se),(J!==E||pe!==S||ae!==I||Se!==R)&&(i.blendFuncSeparate(w[J],w[pe],w[ae],w[Se]),E=J,S=pe,I=ae,R=Se),(Ce.equals(U)===!1||Ye!==N)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ye),U.copy(Ce),N=Ye),g=D,b=!1}function ce(D,de){D.side===Lt?Me(i.CULL_FACE):he(i.CULL_FACE);let J=D.side===Xt;de&&(J=!J),xe(J),D.blending===Ti&&D.transparent===!1?ue(Xn):ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function _e(D){D!==mh?(he(i.CULL_FACE),D!==O&&(D===Fl?i.cullFace(i.BACK):D===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),O=D}function Te(D){D!==q&&(V&&i.lineWidth(D),q=D)}function be(D,de,J){D?(he(i.POLYGON_OFFSET_FILL),(G!==de||P!==J)&&(i.polygonOffset(de,J),G=de,P=J)):Me(i.POLYGON_OFFSET_FILL)}function Ue(D){D?he(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Xe(D){D===void 0&&(D=i.TEXTURE0+B-1),fe!==D&&(i.activeTexture(D),fe=D)}function je(D,de,J){J===void 0&&(fe===null?J=i.TEXTURE0+B-1:J=fe);let pe=ve[J];pe===void 0&&(pe={type:void 0,texture:void 0},ve[J]=pe),(pe.type!==D||pe.texture!==de)&&(fe!==J&&(i.activeTexture(J),fe=J),i.bindTexture(D,de||le[D]),pe.type=D,pe.texture=de)}function C(){let D=ve[fe];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function u(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function A(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(D){Le.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Le.copy(D))}function ne(D){Fe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Fe.copy(D))}function ie(D,de){let J=l.get(de);J===void 0&&(J=new WeakMap,l.set(de,J));let pe=J.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(de,D.name),J.set(D,pe))}function Q(D,de){let pe=l.get(de).get(D);c.get(de)!==pe&&(i.uniformBlockBinding(de,pe,D.__bindingPointIndex),c.set(de,pe))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,ve={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,E=null,S=null,v=null,I=null,R=null,U=new qe(0,0,0),N=0,b=!1,M=null,O=null,q=null,G=null,P=null,Le.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Me,bindFramebuffer:Pe,drawBuffers:we,useProgram:Oe,setBlending:ue,setMaterial:ce,setFlipSided:xe,setCullFace:_e,setLineWidth:Te,setPolygonOffset:be,setScissorTest:Ue,activeTexture:Xe,bindTexture:je,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:j,texImage2D:te,texImage3D:X,updateUBOMapping:ie,uniformBlockBinding:Q,texStorage2D:k,texStorage3D:$,texSubImage2D:u,texSubImage3D:A,compressedTexSubImage2D:L,compressedTexSubImage3D:F,scissor:H,viewport:ne,reset:me}}function k0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):fs("canvas")}function x(C,y,j){let u=1,A=je(C);if((A.width>j||A.height>j)&&(u=j/Math.max(A.width,A.height)),u<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let L=Math.floor(u*A.width),F=Math.floor(u*A.height);d===void 0&&(d=_(L,F));let k=y?_(L,F):d;return k.width=L,k.height=F,k.getContext("2d").drawImage(C,0,0,L,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+L+"x"+F+")."),k}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,y,j,u,A=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let L=y;if(y===i.RED&&(j===i.FLOAT&&(L=i.R32F),j===i.HALF_FLOAT&&(L=i.R16F),j===i.UNSIGNED_BYTE&&(L=i.R8)),y===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(L=i.R8UI),j===i.UNSIGNED_SHORT&&(L=i.R16UI),j===i.UNSIGNED_INT&&(L=i.R32UI),j===i.BYTE&&(L=i.R8I),j===i.SHORT&&(L=i.R16I),j===i.INT&&(L=i.R32I)),y===i.RG&&(j===i.FLOAT&&(L=i.RG32F),j===i.HALF_FLOAT&&(L=i.RG16F),j===i.UNSIGNED_BYTE&&(L=i.RG8)),y===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(L=i.RG8UI),j===i.UNSIGNED_SHORT&&(L=i.RG16UI),j===i.UNSIGNED_INT&&(L=i.RG32UI),j===i.BYTE&&(L=i.RG8I),j===i.SHORT&&(L=i.RG16I),j===i.INT&&(L=i.RG32I)),y===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(L=i.RGB8UI),j===i.UNSIGNED_SHORT&&(L=i.RGB16UI),j===i.UNSIGNED_INT&&(L=i.RGB32UI),j===i.BYTE&&(L=i.RGB8I),j===i.SHORT&&(L=i.RGB16I),j===i.INT&&(L=i.RGB32I)),y===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),j===i.UNSIGNED_INT&&(L=i.RGBA32UI),j===i.BYTE&&(L=i.RGBA8I),j===i.SHORT&&(L=i.RGBA16I),j===i.INT&&(L=i.RGBA32I)),y===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),y===i.RGBA){let F=A?tr:tt.getTransfer(u);j===i.FLOAT&&(L=i.RGBA32F),j===i.HALF_FLOAT&&(L=i.RGBA16F),j===i.UNSIGNED_BYTE&&(L=F===st?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function v(C,y){let j;return C?y===null||y===di||y===Ts?j=i.DEPTH24_STENCIL8:y===bn?j=i.DEPTH32F_STENCIL8:y===ws&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===di||y===Ts?j=i.DEPTH_COMPONENT24:y===bn?j=i.DEPTH_COMPONENT32F:y===ws&&(j=i.DEPTH_COMPONENT16),j}function I(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Jt&&C.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function R(C){let y=C.target;y.removeEventListener("dispose",R),N(y),y.isVideoTexture&&h.delete(y)}function U(C){let y=C.target;y.removeEventListener("dispose",U),M(y)}function N(C){let y=n.get(C);if(y.__webglInit===void 0)return;let j=C.source,u=f.get(j);if(u){let A=u[y.__cacheKey];A.usedTimes--,A.usedTimes===0&&b(C),Object.keys(u).length===0&&f.delete(j)}n.remove(C)}function b(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let j=C.source,u=f.get(j);delete u[y.__cacheKey],a.memory.textures--}function M(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let u=0;u<6;u++){if(Array.isArray(y.__webglFramebuffer[u]))for(let A=0;A<y.__webglFramebuffer[u].length;A++)i.deleteFramebuffer(y.__webglFramebuffer[u][A]);else i.deleteFramebuffer(y.__webglFramebuffer[u]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[u])}else{if(Array.isArray(y.__webglFramebuffer))for(let u=0;u<y.__webglFramebuffer.length;u++)i.deleteFramebuffer(y.__webglFramebuffer[u]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let u=0;u<y.__webglColorRenderbuffer.length;u++)y.__webglColorRenderbuffer[u]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[u]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let j=C.textures;for(let u=0,A=j.length;u<A;u++){let L=n.get(j[u]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(j[u])}n.remove(C)}let O=0;function q(){O=0}function G(){let C=O;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function P(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function B(C,y){let j=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let u=C.image;if(u===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(u.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(j,C,y);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+y)}function V(C,y){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){le(j,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+y)}function ee(C,y){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){le(j,C,y);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+y)}function W(C,y){let j=n.get(C);if(C.version>0&&j.__version!==C.version){he(j,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+y)}let fe={[Sa]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},ve={[Jt]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[io]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ge={[Jh]:i.NEVER,[tu]:i.ALWAYS,[Kh]:i.LESS,[$l]:i.LEQUAL,[$h]:i.EQUAL,[eu]:i.GEQUAL,[jh]:i.GREATER,[Qh]:i.NOTEQUAL};function Re(C,y){if(y.type===bn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xn||y.magFilter===io||y.magFilter===Rr||y.magFilter===ui||y.minFilter===xn||y.minFilter===io||y.minFilter===Rr||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,fe[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,fe[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,fe[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ve[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ve[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==Rr&&y.minFilter!==ui||y.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Le(C,y){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",R));let u=y.source,A=f.get(u);A===void 0&&(A={},f.set(u,A));let L=P(y);if(L!==C.__cacheKey){A[L]===void 0&&(A[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),A[L].usedTimes++;let F=A[C.__cacheKey];F!==void 0&&(A[C.__cacheKey].usedTimes--,F.usedTimes===0&&b(y)),C.__cacheKey=L,C.__webglTexture=A[L].texture}return j}function Fe(C,y,j){return Math.floor(Math.floor(C/j)/y)}function ze(C,y,j,u){let L=C.updateRanges;if(L.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,j,u,y.data);else{L.sort((X,H)=>X.start-H.start);let F=0;for(let X=1;X<L.length;X++){let H=L[F],ne=L[X],ie=H.start+H.count,Q=Fe(ne.start,y.width,4),me=Fe(H.start,y.width,4);ne.start<=ie+1&&Q===me&&Fe(ne.start+ne.count-1,y.width,4)===Q?H.count=Math.max(H.count,ne.start+ne.count-H.start):(++F,L[F]=ne)}L.length=F+1;let k=i.getParameter(i.UNPACK_ROW_LENGTH),$=i.getParameter(i.UNPACK_SKIP_PIXELS),te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let X=0,H=L.length;X<H;X++){let ne=L[X],ie=Math.floor(ne.start/4),Q=Math.ceil(ne.count/4),me=ie%y.width,D=Math.floor(ie/y.width),de=Q,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,me,D,de,J,j,u,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,k),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$),i.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function le(C,y,j){let u=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(u=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(u=i.TEXTURE_3D);let A=Le(C,y),L=y.source;t.bindTexture(u,C.__webglTexture,i.TEXTURE0+j);let F=n.get(L);if(L.version!==F.__version||A===!0){t.activeTexture(i.TEXTURE0+j);let k=tt.getPrimaries(tt.workingColorSpace),$=y.colorSpace===Yn?null:tt.getPrimaries(y.colorSpace),te=y.colorSpace===Yn||k===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let X=x(y.image,!1,s.maxTextureSize);X=Xe(y,X);let H=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),ie=S(y.internalFormat,H,ne,y.colorSpace,y.isVideoTexture);Re(u,y);let Q,me=y.mipmaps,D=y.isVideoTexture!==!0,de=F.__version===void 0||A===!0,J=L.dataReady,pe=I(y,X);if(y.isDepthTexture)ie=v(y.format===As,y.type),de&&(D?t.texStorage2D(i.TEXTURE_2D,1,ie,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,ie,X.width,X.height,0,H,ne,null));else if(y.isDataTexture)if(me.length>0){D&&de&&t.texStorage2D(i.TEXTURE_2D,pe,ie,me[0].width,me[0].height);for(let se=0,ae=me.length;se<ae;se++)Q=me[se],D?J&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Q.width,Q.height,H,ne,Q.data):t.texImage2D(i.TEXTURE_2D,se,ie,Q.width,Q.height,0,H,ne,Q.data);y.generateMipmaps=!1}else D?(de&&t.texStorage2D(i.TEXTURE_2D,pe,ie,X.width,X.height),J&&ze(y,X,H,ne)):t.texImage2D(i.TEXTURE_2D,0,ie,X.width,X.height,0,H,ne,X.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ie,me[0].width,me[0].height,X.depth);for(let se=0,ae=me.length;se<ae;se++)if(Q=me[se],y.format!==cn)if(H!==null)if(D){if(J)if(y.layerUpdates.size>0){let Se=ic(Q.width,Q.height,y.format,y.type);for(let Ce of y.layerUpdates){let Ye=Q.data.subarray(Ce*Se/Q.data.BYTES_PER_ELEMENT,(Ce+1)*Se/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ce,Q.width,Q.height,1,H,Ye)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,X.depth,H,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ie,Q.width,Q.height,X.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,X.depth,H,ne,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ie,Q.width,Q.height,X.depth,0,H,ne,Q.data)}else{D&&de&&t.texStorage2D(i.TEXTURE_2D,pe,ie,me[0].width,me[0].height);for(let se=0,ae=me.length;se<ae;se++)Q=me[se],y.format!==cn?H!==null?D?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Q.width,Q.height,H,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ie,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?J&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Q.width,Q.height,H,ne,Q.data):t.texImage2D(i.TEXTURE_2D,se,ie,Q.width,Q.height,0,H,ne,Q.data)}else if(y.isDataArrayTexture)if(D){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ie,X.width,X.height,X.depth),J)if(y.layerUpdates.size>0){let se=ic(X.width,X.height,y.format,y.type);for(let ae of y.layerUpdates){let Se=X.data.subarray(ae*se/X.data.BYTES_PER_ELEMENT,(ae+1)*se/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,X.width,X.height,1,H,ne,Se)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,H,ne,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,X.width,X.height,X.depth,0,H,ne,X.data);else if(y.isData3DTexture)D?(de&&t.texStorage3D(i.TEXTURE_3D,pe,ie,X.width,X.height,X.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,H,ne,X.data)):t.texImage3D(i.TEXTURE_3D,0,ie,X.width,X.height,X.depth,0,H,ne,X.data);else if(y.isFramebufferTexture){if(de)if(D)t.texStorage2D(i.TEXTURE_2D,pe,ie,X.width,X.height);else{let se=X.width,ae=X.height;for(let Se=0;Se<pe;Se++)t.texImage2D(i.TEXTURE_2D,Se,ie,se,ae,0,H,ne,null),se>>=1,ae>>=1}}else if(me.length>0){if(D&&de){let se=je(me[0]);t.texStorage2D(i.TEXTURE_2D,pe,ie,se.width,se.height)}for(let se=0,ae=me.length;se<ae;se++)Q=me[se],D?J&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,H,ne,Q):t.texImage2D(i.TEXTURE_2D,se,ie,H,ne,Q);y.generateMipmaps=!1}else if(D){if(de){let se=je(X);t.texStorage2D(i.TEXTURE_2D,pe,ie,se.width,se.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,H,ne,X)}else t.texImage2D(i.TEXTURE_2D,0,ie,H,ne,X);g(y)&&p(u),F.__version=L.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function he(C,y,j){if(y.image.length!==6)return;let u=Le(C,y),A=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let L=n.get(A);if(A.version!==L.__version||u===!0){t.activeTexture(i.TEXTURE0+j);let F=tt.getPrimaries(tt.workingColorSpace),k=y.colorSpace===Yn?null:tt.getPrimaries(y.colorSpace),$=y.colorSpace===Yn||F===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let te=y.isCompressedTexture||y.image[0].isCompressedTexture,X=y.image[0]&&y.image[0].isDataTexture,H=[];for(let ae=0;ae<6;ae++)!te&&!X?H[ae]=x(y.image[ae],!0,s.maxCubemapSize):H[ae]=X?y.image[ae].image:y.image[ae],H[ae]=Xe(y,H[ae]);let ne=H[0],ie=r.convert(y.format,y.colorSpace),Q=r.convert(y.type),me=S(y.internalFormat,ie,Q,y.colorSpace),D=y.isVideoTexture!==!0,de=L.__version===void 0||u===!0,J=A.dataReady,pe=I(y,ne);Re(i.TEXTURE_CUBE_MAP,y);let se;if(te){D&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,me,ne.width,ne.height);for(let ae=0;ae<6;ae++){se=H[ae].mipmaps;for(let Se=0;Se<se.length;Se++){let Ce=se[Se];y.format!==cn?ie!==null?D?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,0,0,Ce.width,Ce.height,ie,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,me,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,0,0,Ce.width,Ce.height,ie,Q,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,me,Ce.width,Ce.height,0,ie,Q,Ce.data)}}}else{if(se=y.mipmaps,D&&de){se.length>0&&pe++;let ae=je(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,me,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(X){D?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,H[ae].width,H[ae].height,ie,Q,H[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,me,H[ae].width,H[ae].height,0,ie,Q,H[ae].data);for(let Se=0;Se<se.length;Se++){let Ye=se[Se].image[ae].image;D?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,0,0,Ye.width,Ye.height,ie,Q,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,me,Ye.width,Ye.height,0,ie,Q,Ye.data)}}else{D?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ie,Q,H[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,me,ie,Q,H[ae]);for(let Se=0;Se<se.length;Se++){let Ce=se[Se];D?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,0,0,ie,Q,Ce.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,me,ie,Q,Ce.image[ae])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),L.__version=A.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Me(C,y,j,u,A,L){let F=r.convert(j.format,j.colorSpace),k=r.convert(j.type),$=S(j.internalFormat,F,k,j.colorSpace),te=n.get(y),X=n.get(j);if(X.__renderTarget=y,!te.__hasExternalTextures){let H=Math.max(1,y.width>>L),ne=Math.max(1,y.height>>L);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?t.texImage3D(A,L,$,H,ne,y.depth,0,F,k,null):t.texImage2D(A,L,$,H,ne,0,F,k,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,u,A,X.__webglTexture,0,Te(y)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,u,A,X.__webglTexture,L),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(C,y,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let u=y.depthTexture,A=u&&u.isDepthTexture?u.type:null,L=v(y.stencilBuffer,A),F=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=Te(y);be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,L,y.width,y.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,L,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,L,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,C)}else{let u=y.textures;for(let A=0;A<u.length;A++){let L=u[A],F=r.convert(L.format,L.colorSpace),k=r.convert(L.type),$=S(L.internalFormat,F,k,L.colorSpace),te=Te(y);j&&be(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,$,y.width,y.height):be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let u=n.get(y.depthTexture);u.__renderTarget=y,(!u.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),B(y.depthTexture,0);let A=u.__webglTexture,L=Te(y);if(y.depthTexture.format===ds)be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0);else if(y.depthTexture.format===As)be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0);else throw new Error("Unknown depthTexture format")}function Oe(C){let y=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let u=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),u){let A=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,u.removeEventListener("dispose",A)};u.addEventListener("dispose",A),y.__depthDisposeCallback=A}y.__boundDepthTexture=u}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let u=C.texture.mipmaps;u&&u.length>0?we(y.__webglFramebuffer[0],C):we(y.__webglFramebuffer,C)}else if(j){y.__webglDepthbuffer=[];for(let u=0;u<6;u++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[u]),y.__webglDepthbuffer[u]===void 0)y.__webglDepthbuffer[u]=i.createRenderbuffer(),Pe(y.__webglDepthbuffer[u],C,!1);else{let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=y.__webglDepthbuffer[u];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,L)}}else{let u=C.texture.mipmaps;if(u&&u.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Pe(y.__webglDepthbuffer,C,!1);else{let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,L)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function z(C,y,j){let u=n.get(C);y!==void 0&&Me(u.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Oe(C)}function w(C){let y=C.texture,j=n.get(C),u=n.get(y);C.addEventListener("dispose",U);let A=C.textures,L=C.isWebGLCubeRenderTarget===!0,F=A.length>1;if(F||(u.__webglTexture===void 0&&(u.__webglTexture=i.createTexture()),u.__version=y.version,a.memory.textures++),L){j.__webglFramebuffer=[];for(let k=0;k<6;k++)if(y.mipmaps&&y.mipmaps.length>0){j.__webglFramebuffer[k]=[];for(let $=0;$<y.mipmaps.length;$++)j.__webglFramebuffer[k][$]=i.createFramebuffer()}else j.__webglFramebuffer[k]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){j.__webglFramebuffer=[];for(let k=0;k<y.mipmaps.length;k++)j.__webglFramebuffer[k]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(F)for(let k=0,$=A.length;k<$;k++){let te=n.get(A[k]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let k=0;k<A.length;k++){let $=A[k];j.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[k]);let te=r.convert($.format,$.colorSpace),X=r.convert($.type),H=S($.internalFormat,te,X,$.colorSpace,C.isXRRenderTarget===!0),ne=Te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,H,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,j.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){t.bindTexture(i.TEXTURE_CUBE_MAP,u.__webglTexture),Re(i.TEXTURE_CUBE_MAP,y);for(let k=0;k<6;k++)if(y.mipmaps&&y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Me(j.__webglFramebuffer[k][$],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,$);else Me(j.__webglFramebuffer[k],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(F){for(let k=0,$=A.length;k<$;k++){let te=A[k],X=n.get(te),H=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,X.__webglTexture),Re(H,te),Me(j.__webglFramebuffer,C,te,i.COLOR_ATTACHMENT0+k,H,0),g(te)&&p(H)}t.unbindTexture()}else{let k=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,u.__webglTexture),Re(k,y),y.mipmaps&&y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Me(j.__webglFramebuffer[$],C,y,i.COLOR_ATTACHMENT0,k,$);else Me(j.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,k,0);g(y)&&p(k),t.unbindTexture()}C.depthBuffer&&Oe(C)}function ue(C){let y=C.textures;for(let j=0,u=y.length;j<u;j++){let A=y[j];if(g(A)){let L=E(C),F=n.get(A).__webglTexture;t.bindTexture(L,F),p(L),t.unbindTexture()}}}let ce=[],xe=[];function _e(C){if(C.samples>0){if(be(C)===!1){let y=C.textures,j=C.width,u=C.height,A=i.COLOR_BUFFER_BIT,L=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(C),k=y.length>1;if(k)for(let te=0;te<y.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer);let $=C.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let te=0;te<y.length;te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[te]);let X=n.get(y[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,j,u,0,0,j,u,A,i.NEAREST),c===!0&&(ce.length=0,xe.length=0,ce.push(i.COLOR_ATTACHMENT0+te),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ce.push(L),xe.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let te=0;te<y.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,F.__webglColorRenderbuffer[te]);let X=n.get(y[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function be(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Xe(C,y){let j=C.colorSpace,u=C.format,A=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==Ri&&j!==Yn&&(tt.getTransfer(j)===st?(u!==cn||A!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),y}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=q,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=z,this.setupRenderTarget=w,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=be}function V0(i,e){function t(n,s=Yn){let r,a=tt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===Zl)return i.RGB;if(n===cn)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Cr||n===Ir||n===Pr||n===Dr)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===_o)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vo||n===yo||n===Mo||n===bo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Uo||n===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:H0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,_=null,x=typeof XRWebGLBinding<"u",g=new gc,p={},E=t.getContextAttributes(),S=null,v=null,I=[],R=[],U=new $e,N=null,b=new Ot;b.viewport=new mt;let M=new Ot;M.viewport=new mt;let O=[b,M],q=new Ya,G=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let he=I[le];return he===void 0&&(he=new gs,I[le]=he),he.getTargetRaySpace()},this.getControllerGrip=function(le){let he=I[le];return he===void 0&&(he=new gs,I[le]=he),he.getGripSpace()},this.getHand=function(le){let he=I[le];return he===void 0&&(he=new gs,I[le]=he),he.getHandSpace()};function B(le){let he=R.indexOf(le.inputSource);if(he===-1)return;let Me=I[he];Me!==void 0&&(Me.update(le.inputSource,le.frame,l||a),Me.dispatchEvent({type:le.type,data:le.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let le=0;le<I.length;le++){let he=R[le];he!==null&&(R[le]=null,I[le].disconnect(he))}G=null,P=null,g.reset();for(let le in p)delete p[le];e.setRenderTarget(S),m=null,f=null,d=null,s=null,v=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),E.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(U),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Pe=null,we=null;E.depth&&(we=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=E.stencil?As:ds,Pe=E.stencil?Ts:di);let Oe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Tn(f.textureWidth,f.textureHeight,{format:cn,type:Mn,depthTexture:new pr(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Tn(m.framebufferWidth,m.framebufferHeight,{format:cn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(le){for(let he=0;he<le.removed.length;he++){let Me=le.removed[he],Pe=R.indexOf(Me);Pe>=0&&(R[Pe]=null,I[Pe].disconnect(Me))}for(let he=0;he<le.added.length;he++){let Me=le.added[he],Pe=R.indexOf(Me);if(Pe===-1){for(let Oe=0;Oe<I.length;Oe++)if(Oe>=R.length){R.push(Me),Pe=Oe;break}else if(R[Oe]===null){R[Oe]=Me,Pe=Oe;break}if(Pe===-1)break}let we=I[Pe];we&&we.connect(Me)}}let W=new Z,fe=new Z;function ve(le,he,Me){W.setFromMatrixPosition(he.matrixWorld),fe.setFromMatrixPosition(Me.matrixWorld);let Pe=W.distanceTo(fe),we=he.projectionMatrix.elements,Oe=Me.projectionMatrix.elements,z=we[14]/(we[10]-1),w=we[14]/(we[10]+1),ue=(we[9]+1)/we[5],ce=(we[9]-1)/we[5],xe=(we[8]-1)/we[0],_e=(Oe[8]+1)/Oe[0],Te=z*xe,be=z*_e,Ue=Pe/(-xe+_e),Xe=Ue*-xe;if(he.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(Xe),le.translateZ(Ue),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),we[10]===-1)le.projectionMatrix.copy(he.projectionMatrix),le.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let je=z+Ue,C=w+Ue,y=Te-Xe,j=be+(Pe-Xe),u=ue*w/C*je,A=ce*w/C*je;le.projectionMatrix.makePerspective(y,j,u,A,je,C),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function ge(le,he){he===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(he.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let he=le.near,Me=le.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),q.near=M.near=b.near=he,q.far=M.far=b.far=Me,(G!==q.near||P!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),G=q.near,P=q.far),q.layers.mask=le.layers.mask|6,b.layers.mask=q.layers.mask&3,M.layers.mask=q.layers.mask&5;let Pe=le.parent,we=q.cameras;ge(q,Pe);for(let Oe=0;Oe<we.length;Oe++)ge(we[Oe],Pe);we.length===2?ve(q,b,M):q.projectionMatrix.copy(b.projectionMatrix),Re(le,q,Pe)};function Re(le,he,Me){Me===null?le.matrix.copy(he.matrixWorld):(le.matrix.copy(Me.matrixWorld),le.matrix.invert(),le.matrix.multiply(he.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(he.projectionMatrix),le.projectionMatrixInverse.copy(he.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Ta*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(le){c=le,f!==null&&(f.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(le){return p[le]};let Le=null;function Fe(le,he){if(h=he.getViewerPose(l||a),_=he,h!==null){let Me=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let Pe=!1;Me.length!==q.cameras.length&&(q.cameras.length=0,Pe=!0);for(let w=0;w<Me.length;w++){let ue=Me[w],ce=null;if(m!==null)ce=m.getViewport(ue);else{let _e=d.getViewSubImage(f,ue);ce=_e.viewport,w===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let xe=O[w];xe===void 0&&(xe=new Ot,xe.layers.enable(w),xe.viewport=new mt,O[w]=xe),xe.matrix.fromArray(ue.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ue.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ce.x,ce.y,ce.width,ce.height),w===0&&(q.matrix.copy(xe.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Pe===!0&&q.cameras.push(xe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let w=d.getDepthInformation(Me[0]);w&&w.isValid&&w.texture&&g.init(w,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let w=0;w<Me.length;w++){let ue=Me[w].camera;if(ue){let ce=p[ue];ce||(ce=new mr,p[ue]=ce);let xe=d.getCameraImage(ue);ce.sourceTexture=xe}}}}for(let Me=0;Me<I.length;Me++){let Pe=R[Me],we=I[Me];Pe!==null&&we!==void 0&&we.update(Pe,he,l||a)}Le&&Le(le,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),_=null}let ze=new Uu;ze.setAnimationLoop(Fe),this.setAnimationLoop=function(le){Le=le},this.dispose=function(){}}},Oi=new vn,W0=new ut;function X0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ec(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,E,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,v=E.envMapRotation;S&&(g.envMap.value=S,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Oi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let v=S.program;n.uniformBlockBinding(E,v)}function l(E,S){let v=s[E.id];v===void 0&&(_(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",g));let I=S.program;n.updateUBOMapping(E,I);let R=e.render.frame;r[E.id]!==R&&(f(E),r[E.id]=R)}function h(E){let S=d();E.__bindingPointIndex=S;let v=i.createBuffer(),I=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],v=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,U=v.length;R<U;R++){let N=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,M=N.length;b<M;b++){let O=N[b];if(m(O,R,b,I)===!0){let q=O.__offset,G=Array.isArray(O.value)?O.value:[O.value],P=0;for(let B=0;B<G.length;B++){let V=G[B],ee=x(V);typeof V=="number"||typeof V=="boolean"?(O.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,q+P,O.__data)):V.isMatrix3?(O.__data[0]=V.elements[0],O.__data[1]=V.elements[1],O.__data[2]=V.elements[2],O.__data[3]=0,O.__data[4]=V.elements[3],O.__data[5]=V.elements[4],O.__data[6]=V.elements[5],O.__data[7]=0,O.__data[8]=V.elements[6],O.__data[9]=V.elements[7],O.__data[10]=V.elements[8],O.__data[11]=0):(V.toArray(O.__data,P),P+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,S,v,I){let R=E.value,U=S+"_"+v;if(I[U]===void 0)return typeof R=="number"||typeof R=="boolean"?I[U]=R:I[U]=R.clone(),!0;{let N=I[U];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return I[U]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function _(E){let S=E.uniforms,v=0,I=16;for(let U=0,N=S.length;U<N;U++){let b=Array.isArray(S[U])?S[U]:[S[U]];for(let M=0,O=b.length;M<O;M++){let q=b[M],G=Array.isArray(q.value)?q.value:[q.value];for(let P=0,B=G.length;P<B;P++){let V=G[P],ee=x(V),W=v%I,fe=W%ee.boundary,ve=W+fe;v+=fe,ve!==0&&I-ve<ee.storage&&(v+=I-ve),q.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=ee.storage}}}let R=v%I;return R>0&&(v+=I-R),E.__size=v,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){let S=E.target;S.removeEventListener("dispose",g);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Wo=class{constructor(e={}){let{canvas:t=nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,I=!1;this._outputColorSpace=Dt;let R=0,U=0,N=null,b=-1,M=null,O=new mt,q=new mt,G=null,P=new qe(0),B=0,V=t.width,ee=t.height,W=1,fe=null,ve=null,ge=new mt(0,0,V,ee),Re=new mt(0,0,V,ee),Le=!1,Fe=new _s,ze=!1,le=!1,he=new ut,Me=new Z,Pe=new mt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function z(){return N===null?W:1}let w=n;function ue(T,Y){return t.getContext(T,Y)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",se,!1),w===null){let Y="webgl2";if(w=ue(Y,T),w===null)throw ue(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ce,xe,_e,Te,be,Ue,Xe,je,C,y,j,u,A,L,F,k,$,te,X,H,ne,ie,Q,me;function D(){ce=new hg(w),ce.init(),ie=new V0(w,ce),xe=new ig(w,ce,e,ie),_e=new z0(w,ce),xe.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Te=new fg(w),be=new T0,Ue=new k0(w,ce,_e,be,xe,ie,Te),Xe=new rg(v),je=new cg(v),C=new vf(w),Q=new tg(w,C),y=new ug(w,C,Te,Q),j=new mg(w,y,C,Te),X=new pg(w,xe,Ue),k=new sg(be),u=new E0(v,Xe,je,ce,xe,Q,k),A=new X0(v,be),L=new R0,F=new U0(ce),te=new eg(v,Xe,je,_e,j,m,c),$=new O0(v,j,xe),me=new q0(w,Te,xe,_e),H=new ng(w,ce,Te),ne=new dg(w,ce,Te),Te.programs=u.programs,v.capabilities=xe,v.extensions=ce,v.properties=be,v.renderLists=L,v.shadowMap=$,v.state=_e,v.info=Te}D();let de=new _c(v,w);this.xr=de,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let T=ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(V,ee,!1))},this.getSize=function(T){return T.set(V,ee)},this.setSize=function(T,Y,re=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,ee=Y,t.width=Math.floor(T*W),t.height=Math.floor(Y*W),re===!0&&(t.style.width=T+"px",t.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(V*W,ee*W).floor()},this.setDrawingBufferSize=function(T,Y,re){V=T,ee=Y,W=re,t.width=Math.floor(T*re),t.height=Math.floor(Y*re),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,Y,re,oe){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,Y,re,oe),_e.viewport(O.copy(ge).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,Y,re,oe){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,Y,re,oe),_e.scissor(q.copy(Re).multiplyScalar(W).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){_e.setScissorTest(Le=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){ve=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,re=!0){let oe=0;if(T){let K=!1;if(N!==null){let ye=N.texture.format;K=ye===ho||ye===co||ye===lo}if(K){let ye=N.texture.type,Ae=ye===Mn||ye===di||ye===ws||ye===Ts||ye===ro||ye===ao,De=te.getClearColor(),Ie=te.getClearAlpha(),Ve=De.r,He=De.g,Be=De.b;Ae?(_[0]=Ve,_[1]=He,_[2]=Be,_[3]=Ie,w.clearBufferuiv(w.COLOR,0,_)):(x[0]=Ve,x[1]=He,x[2]=Be,x[3]=Ie,w.clearBufferiv(w.COLOR,0,x))}else oe|=w.COLOR_BUFFER_BIT}Y&&(oe|=w.DEPTH_BUFFER_BIT),re&&(oe|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),te.dispose(),L.dispose(),F.dispose(),be.dispose(),Xe.dispose(),je.dispose(),j.dispose(),Q.dispose(),me.dispose(),u.dispose(),de.dispose(),de.removeEventListener("sessionstart",_t),de.removeEventListener("sessionend",Ln),kt.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=Te.autoReset,Y=$.enabled,re=$.autoUpdate,oe=$.needsUpdate,K=$.type;D(),Te.autoReset=T,$.enabled=Y,$.autoUpdate=re,$.needsUpdate=oe,$.type=K}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){let Y=T.target;Y.removeEventListener("dispose",ae),Se(Y)}function Se(T){Ce(T),be.remove(T)}function Ce(T){let Y=be.get(T).programs;Y!==void 0&&(Y.forEach(function(re){u.releaseProgram(re)}),T.isShaderMaterial&&u.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,re,oe,K,ye){Y===null&&(Y=we);let Ae=K.isMesh&&K.matrixWorld.determinant()<0,De=Zr(T,Y,re,oe,K);_e.setMaterial(oe,Ae);let Ie=re.index,Ve=1;if(oe.wireframe===!0){if(Ie=y.getWireframeAttribute(re),Ie===void 0)return;Ve=2}let He=re.drawRange,Be=re.attributes.position,Ke=He.start*Ve,nt=(He.start+He.count)*Ve;ye!==null&&(Ke=Math.max(Ke,ye.start*Ve),nt=Math.min(nt,(ye.start+ye.count)*Ve)),Ie!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,Ie.count)):Be!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,Be.count));let ft=nt-Ke;if(ft<0||ft===1/0)return;Q.setup(K,oe,De,re,Ie);let at,it=H;if(Ie!==null&&(at=C.get(Ie),it=ne,it.setIndex(at)),K.isMesh)oe.wireframe===!0?(_e.setLineWidth(oe.wireframeLinewidth*z()),it.setMode(w.LINES)):it.setMode(w.TRIANGLES);else if(K.isLine){let ke=oe.linewidth;ke===void 0&&(ke=1),_e.setLineWidth(ke*z()),K.isLineSegments?it.setMode(w.LINES):K.isLineLoop?it.setMode(w.LINE_LOOP):it.setMode(w.LINE_STRIP)}else K.isPoints?it.setMode(w.POINTS):K.isSprite&&it.setMode(w.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))it.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ke=K._multiDrawStarts,lt=K._multiDrawCounts,et=K._multiDrawCount,Vt=Ie?C.get(Ie).bytesPerElement:1,Qn=be.get(oe).currentProgram.getUniforms();for(let Ut=0;Ut<et;Ut++)Qn.setValue(w,"_gl_DrawID",Ut),it.render(ke[Ut]/Vt,lt[Ut])}else if(K.isInstancedMesh)it.renderInstances(Ke,ft,K.count);else if(re.isInstancedBufferGeometry){let ke=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,lt=Math.min(re.instanceCount,ke);it.renderInstances(Ke,ft,lt)}else it.render(Ke,ft)};function Ye(T,Y,re){T.transparent===!0&&T.side===Lt&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,Zi(T,Y,re),T.side=kn,T.needsUpdate=!0,Zi(T,Y,re),T.side=Lt):Zi(T,Y,re)}this.compile=function(T,Y,re=null){re===null&&(re=T),p=F.get(re),p.init(Y),S.push(p),re.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),T!==re&&T.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let oe=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ye=K.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){let De=ye[Ae];Ye(De,re,K),oe.add(De)}else Ye(ye,re,K),oe.add(ye)}),p=S.pop(),oe},this.compileAsync=function(T,Y,re=null){let oe=this.compile(T,Y,re);return new Promise(K=>{function ye(){if(oe.forEach(function(Ae){be.get(Ae).currentProgram.isReady()&&oe.delete(Ae)}),oe.size===0){K(T);return}setTimeout(ye,10)}ce.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ge=null;function bt(T){Ge&&Ge(T)}function _t(){kt.stop()}function Ln(){kt.start()}let kt=new Uu;kt.setAnimationLoop(bt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(T){Ge=T,de.setAnimationLoop(T),T===null?kt.stop():kt.start()},de.addEventListener("sessionstart",_t),de.addEventListener("sessionend",Ln),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,Y,N),p=F.get(T,S.length),p.init(Y),S.push(p),he.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Fe.setFromProjectionMatrix(he,_n,Y.reversedDepth),le=this.localClippingEnabled,ze=k.init(this.clippingPlanes,le),g=L.get(T,E.length),g.init(),E.push(g),de.enabled===!0&&de.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&wn(ye,Y,-1/0,v.sortObjects)}wn(T,Y,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(fe,ve),Oe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Oe&&te.addToRenderList(g,T),this.info.render.frame++,ze===!0&&k.beginShadows();let re=p.state.shadowsArray;$.render(re,T,Y),ze===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,K=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let ye=Y.cameras;if(K.length>0)for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];Kn(oe,K,T,Ie)}Oe&&te.render(T);for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];Yi(g,T,Ie,Ie.viewport)}}else K.length>0&&Kn(oe,K,T,Y),Oe&&te.render(T),Yi(g,T,Y);N!==null&&U===0&&(Ue.updateMultisampleRenderTarget(N),Ue.updateRenderTargetMipmap(N)),T.isScene===!0&&T.onAfterRender(v,T,Y),Q.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],ze===!0&&k.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function wn(T,Y,re,oe){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Fe.intersectsSprite(T)){oe&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);let Ae=j.update(T),De=T.material;De.visible&&g.push(T,Ae,De,re,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Fe.intersectsObject(T))){let Ae=j.update(T),De=T.material;if(oe&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Pe.copy(Ae.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(De)){let Ie=Ae.groups;for(let Ve=0,He=Ie.length;Ve<He;Ve++){let Be=Ie[Ve],Ke=De[Be.materialIndex];Ke&&Ke.visible&&g.push(T,Ae,Ke,re,Pe.z,Be)}}else De.visible&&g.push(T,Ae,De,re,Pe.z,null)}}let ye=T.children;for(let Ae=0,De=ye.length;Ae<De;Ae++)wn(ye[Ae],Y,re,oe)}function Yi(T,Y,re,oe){let K=T.opaque,ye=T.transmissive,Ae=T.transparent;p.setupLightsView(re),ze===!0&&k.setGlobalState(v.clippingPlanes,re),oe&&_e.viewport(O.copy(oe)),K.length>0&&xi(K,Y,re),ye.length>0&&xi(ye,Y,re),Ae.length>0&&xi(Ae,Y,re),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Kn(T,Y,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Tn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Es:Mn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[oe.id],Ae=oe.viewport||O;ye.setSize(Ae.z*v.transmissionResolutionScale,Ae.w*v.transmissionResolutionScale);let De=v.getRenderTarget(),Ie=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(P),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Oe&&te.render(re);let He=v.toneMapping;v.toneMapping=qn;let Be=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),ze===!0&&k.setGlobalState(v.clippingPlanes,oe),xi(T,re,oe),Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let nt=0,ft=Y.length;nt<ft;nt++){let at=Y[nt],it=at.object,ke=at.geometry,lt=at.material,et=at.group;if(lt.side===Lt&&it.layers.test(oe.layers)){let Vt=lt.side;lt.side=Xt,lt.needsUpdate=!0,$n(it,re,oe,ke,lt,et),lt.side=Vt,lt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye))}v.setRenderTarget(De,Ie,Ve),v.setClearColor(P,B),Be!==void 0&&(oe.viewport=Be),v.toneMapping=He}function xi(T,Y,re){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,ye=T.length;K<ye;K++){let Ae=T[K],De=Ae.object,Ie=Ae.geometry,Ve=Ae.group,He=Ae.material;He.allowOverride===!0&&oe!==null&&(He=oe),De.layers.test(re.layers)&&$n(De,Y,re,Ie,He,Ve)}}function $n(T,Y,re,oe,K,ye){T.onBeforeRender(v,Y,re,oe,K,ye),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(v,Y,re,oe,T,ye),K.transparent===!0&&K.side===Lt&&K.forceSinglePass===!1?(K.side=Xt,K.needsUpdate=!0,v.renderBufferDirect(re,Y,oe,K,T,ye),K.side=kn,K.needsUpdate=!0,v.renderBufferDirect(re,Y,oe,K,T,ye),K.side=Lt):v.renderBufferDirect(re,Y,oe,K,T,ye),T.onAfterRender(v,Y,re,oe,K,ye)}function Zi(T,Y,re){Y.isScene!==!0&&(Y=we);let oe=be.get(T),K=p.state.lights,ye=p.state.shadowsArray,Ae=K.state.version,De=u.getParameters(T,K.state,ye,Y,re),Ie=u.getProgramCacheKey(De),Ve=oe.programs;oe.environment=T.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(T.isMeshStandardMaterial?je:Xe).get(T.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",ae),Ve=new Map,oe.programs=Ve);let He=Ve.get(Ie);if(He!==void 0){if(oe.currentProgram===He&&oe.lightsStateVersion===Ae)return Gs(T,De),He}else De.uniforms=u.getUniforms(T),T.onBeforeCompile(De,v),He=u.acquireProgram(De,Ie),Ve.set(Ie,He),oe.uniforms=De.uniforms;let Be=oe.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=k.uniform),Gs(T,De),oe.needsLights=Ki(T),oe.lightsStateVersion=Ae,oe.needsLights&&(Be.ambientLightColor.value=K.state.ambient,Be.lightProbe.value=K.state.probe,Be.directionalLights.value=K.state.directional,Be.directionalLightShadows.value=K.state.directionalShadow,Be.spotLights.value=K.state.spot,Be.spotLightShadows.value=K.state.spotShadow,Be.rectAreaLights.value=K.state.rectArea,Be.ltc_1.value=K.state.rectAreaLTC1,Be.ltc_2.value=K.state.rectAreaLTC2,Be.pointLights.value=K.state.point,Be.pointLightShadows.value=K.state.pointShadow,Be.hemisphereLights.value=K.state.hemi,Be.directionalShadowMap.value=K.state.directionalShadowMap,Be.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Be.spotShadowMap.value=K.state.spotShadowMap,Be.spotLightMatrix.value=K.state.spotLightMatrix,Be.spotLightMap.value=K.state.spotLightMap,Be.pointShadowMap.value=K.state.pointShadowMap,Be.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=He,oe.uniformsList=null,He}function Hs(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Gs(T,Y){let re=be.get(T);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function Zr(T,Y,re,oe,K){Y.isScene!==!0&&(Y=we),Ue.resetTextureUnits();let ye=Y.fog,Ae=oe.isMeshStandardMaterial?Y.environment:null,De=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ri,Ie=(oe.isMeshStandardMaterial?je:Xe).get(oe.envMap||Ae),Ve=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,He=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Be=!!re.morphAttributes.position,Ke=!!re.morphAttributes.normal,nt=!!re.morphAttributes.color,ft=qn;oe.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ft=v.toneMapping);let at=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,it=at!==void 0?at.length:0,ke=be.get(oe),lt=p.state.lights;if(ze===!0&&(le===!0||T!==M)){let It=T===M&&oe.id===b;k.setState(oe,T,It)}let et=!1;oe.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==lt.state.version||ke.outputColorSpace!==De||K.isBatchedMesh&&ke.batching===!1||!K.isBatchedMesh&&ke.batching===!0||K.isBatchedMesh&&ke.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ke.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ke.instancing===!1||!K.isInstancedMesh&&ke.instancing===!0||K.isSkinnedMesh&&ke.skinning===!1||!K.isSkinnedMesh&&ke.skinning===!0||K.isInstancedMesh&&ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ke.instancingMorph===!1&&K.morphTexture!==null||ke.envMap!==Ie||oe.fog===!0&&ke.fog!==ye||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==k.numPlanes||ke.numIntersection!==k.numIntersection)||ke.vertexAlphas!==Ve||ke.vertexTangents!==He||ke.morphTargets!==Be||ke.morphNormals!==Ke||ke.morphColors!==nt||ke.toneMapping!==ft||ke.morphTargetsCount!==it)&&(et=!0):(et=!0,ke.__version=oe.version);let Vt=ke.currentProgram;et===!0&&(Vt=Zi(oe,Y,K));let Qn=!1,Ut=!1,vi=!1,ct=Vt.getUniforms(),Ht=ke.uniforms;if(_e.useProgram(Vt.program)&&(Qn=!0,Ut=!0,vi=!0),oe.id!==b&&(b=oe.id,Ut=!0),Qn||M!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ct.setValue(w,"projectionMatrix",T.projectionMatrix),ct.setValue(w,"viewMatrix",T.matrixWorldInverse);let Pt=ct.map.cameraPosition;Pt!==void 0&&Pt.setValue(w,Me.setFromMatrixPosition(T.matrixWorld)),xe.logarithmicDepthBuffer&&ct.setValue(w,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&ct.setValue(w,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ut=!0,vi=!0)}if(K.isSkinnedMesh){ct.setOptional(w,K,"bindMatrix"),ct.setOptional(w,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ct.setValue(w,"boneTexture",It.boneTexture,Ue))}K.isBatchedMesh&&(ct.setOptional(w,K,"batchingTexture"),ct.setValue(w,"batchingTexture",K._matricesTexture,Ue),ct.setOptional(w,K,"batchingIdTexture"),ct.setValue(w,"batchingIdTexture",K._indirectTexture,Ue),ct.setOptional(w,K,"batchingColorTexture"),K._colorsTexture!==null&&ct.setValue(w,"batchingColorTexture",K._colorsTexture,Ue));let Gt=re.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&X.update(K,re,Vt),(Ut||ke.receiveShadow!==K.receiveShadow)&&(ke.receiveShadow=K.receiveShadow,ct.setValue(w,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Ht.envMap.value=Ie,Ht.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&(Ht.envMapIntensity.value=Y.environmentIntensity),Ut&&(ct.setValue(w,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&Ji(Ht,vi),ye&&oe.fog===!0&&A.refreshFogUniforms(Ht,ye),A.refreshMaterialUniforms(Ht,oe,W,ee,p.state.transmissionRenderTarget[T.id]),Is.upload(w,Hs(ke),Ht,Ue)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Is.upload(w,Hs(ke),Ht,Ue),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&ct.setValue(w,"center",K.center),ct.setValue(w,"modelViewMatrix",K.modelViewMatrix),ct.setValue(w,"normalMatrix",K.normalMatrix),ct.setValue(w,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let It=oe.uniformsGroups;for(let Pt=0,Ws=It.length;Pt<Ws;Pt++){let yi=It[Pt];me.update(yi,Vt),me.bind(yi,Vt)}}return Vt}function Ji(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function Ki(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,Y,re){let oe=be.get(T);oe.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),be.get(T.texture).__webglTexture=Y,be.get(T.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){let re=be.get(T);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0};let Jr=w.createFramebuffer();this.setRenderTarget=function(T,Y=0,re=0){N=T,R=Y,U=re;let oe=!0,K=null,ye=!1,Ae=!1;if(T){let Ie=be.get(T);if(Ie.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(w.FRAMEBUFFER,null),oe=!1;else if(Ie.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(Ie.__hasExternalTextures)Ue.rebindTextures(T,be.get(T.texture).__webglTexture,be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(Ie.__boundDepthTexture!==Be){if(Be!==null&&be.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);let He=be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[Y])?K=He[Y][re]:K=He[Y],ye=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?K=be.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[re]:K=He,O.copy(T.viewport),q.copy(T.scissor),G=T.scissorTest}else O.copy(ge).multiplyScalar(W).floor(),q.copy(Re).multiplyScalar(W).floor(),G=Le;if(re!==0&&(K=Jr),_e.bindFramebuffer(w.FRAMEBUFFER,K)&&oe&&_e.drawBuffers(T,K),_e.viewport(O),_e.scissor(q),_e.setScissorTest(G),ye){let Ie=be.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie.__webglTexture,re)}else if(Ae){let Ie=Y;for(let Ve=0;Ve<T.textures.length;Ve++){let He=be.get(T.textures[Ve]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ve,He.__webglTexture,re,Ie)}}else if(T!==null&&re!==0){let Ie=be.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ie.__webglTexture,re)}b=-1},this.readRenderTargetPixels=function(T,Y,re,oe,K,ye,Ae,De=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){_e.bindFramebuffer(w.FRAMEBUFFER,Ie);try{let Ve=T.textures[De],He=Ve.format,Be=Ve.type;if(!xe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-oe&&re>=0&&re<=T.height-K&&(T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+De),w.readPixels(Y,re,oe,K,ie.convert(He),ie.convert(Be),ye))}finally{let Ve=N!==null?be.get(N).__webglFramebuffer:null;_e.bindFramebuffer(w.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,Y,re,oe,K,ye,Ae,De=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(Y>=0&&Y<=T.width-oe&&re>=0&&re<=T.height-K){_e.bindFramebuffer(w.FRAMEBUFFER,Ie);let Ve=T.textures[De],He=Ve.format,Be=Ve.type;if(!xe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ke),w.bufferData(w.PIXEL_PACK_BUFFER,ye.byteLength,w.STREAM_READ),T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+De),w.readPixels(Y,re,oe,K,ie.convert(He),ie.convert(Be),0);let nt=N!==null?be.get(N).__webglFramebuffer:null;_e.bindFramebuffer(w.FRAMEBUFFER,nt);let ft=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await iu(w,ft,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ke),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ye),w.deleteBuffer(Ke),w.deleteSync(ft),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,re=0){let oe=Math.pow(2,-re),K=Math.floor(T.image.width*oe),ye=Math.floor(T.image.height*oe),Ae=Y!==null?Y.x:0,De=Y!==null?Y.y:0;Ue.setTexture2D(T,0),w.copyTexSubImage2D(w.TEXTURE_2D,re,0,0,Ae,De,K,ye),_e.unbindTexture()};let Qo=w.createFramebuffer(),jn=w.createFramebuffer();this.copyTextureToTexture=function(T,Y,re=null,oe=null,K=0,ye=null){ye===null&&(K!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=K,K=0):ye=0);let Ae,De,Ie,Ve,He,Be,Ke,nt,ft,at=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(re!==null)Ae=re.max.x-re.min.x,De=re.max.y-re.min.y,Ie=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,He=re.min.y,Be=re.isBox3?re.min.z:0;else{let Gt=Math.pow(2,-K);Ae=Math.floor(at.width*Gt),De=Math.floor(at.height*Gt),T.isDataArrayTexture?Ie=at.depth:T.isData3DTexture?Ie=Math.floor(at.depth*Gt):Ie=1,Ve=0,He=0,Be=0}oe!==null?(Ke=oe.x,nt=oe.y,ft=oe.z):(Ke=0,nt=0,ft=0);let it=ie.convert(Y.format),ke=ie.convert(Y.type),lt;Y.isData3DTexture?(Ue.setTexture3D(Y,0),lt=w.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ue.setTexture2DArray(Y,0),lt=w.TEXTURE_2D_ARRAY):(Ue.setTexture2D(Y,0),lt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,Y.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,Y.unpackAlignment);let et=w.getParameter(w.UNPACK_ROW_LENGTH),Vt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Qn=w.getParameter(w.UNPACK_SKIP_PIXELS),Ut=w.getParameter(w.UNPACK_SKIP_ROWS),vi=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,at.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,at.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ve),w.pixelStorei(w.UNPACK_SKIP_ROWS,He),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Be);let ct=T.isDataArrayTexture||T.isData3DTexture,Ht=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let Gt=be.get(T),It=be.get(Y),Pt=be.get(Gt.__renderTarget),Ws=be.get(It.__renderTarget);_e.bindFramebuffer(w.READ_FRAMEBUFFER,Pt.__webglFramebuffer),_e.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ws.__webglFramebuffer);for(let yi=0;yi<Ie;yi++)ct&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,be.get(T).__webglTexture,K,Be+yi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,be.get(Y).__webglTexture,ye,ft+yi)),w.blitFramebuffer(Ve,He,Ae,De,Ke,nt,Ae,De,w.DEPTH_BUFFER_BIT,w.NEAREST);_e.bindFramebuffer(w.READ_FRAMEBUFFER,null),_e.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||be.has(T)){let Gt=be.get(T),It=be.get(Y);_e.bindFramebuffer(w.READ_FRAMEBUFFER,Qo),_e.bindFramebuffer(w.DRAW_FRAMEBUFFER,jn);for(let Pt=0;Pt<Ie;Pt++)ct?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Gt.__webglTexture,K,Be+Pt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Gt.__webglTexture,K),Ht?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,It.__webglTexture,ye,ft+Pt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,It.__webglTexture,ye),K!==0?w.blitFramebuffer(Ve,He,Ae,De,Ke,nt,Ae,De,w.COLOR_BUFFER_BIT,w.NEAREST):Ht?w.copyTexSubImage3D(lt,ye,Ke,nt,ft+Pt,Ve,He,Ae,De):w.copyTexSubImage2D(lt,ye,Ke,nt,Ve,He,Ae,De);_e.bindFramebuffer(w.READ_FRAMEBUFFER,null),_e.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Ht?T.isDataTexture||T.isData3DTexture?w.texSubImage3D(lt,ye,Ke,nt,ft,Ae,De,Ie,it,ke,at.data):Y.isCompressedArrayTexture?w.compressedTexSubImage3D(lt,ye,Ke,nt,ft,Ae,De,Ie,it,at.data):w.texSubImage3D(lt,ye,Ke,nt,ft,Ae,De,Ie,it,ke,at):T.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ye,Ke,nt,Ae,De,it,ke,at.data):T.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ye,Ke,nt,at.width,at.height,it,at.data):w.texSubImage2D(w.TEXTURE_2D,ye,Ke,nt,Ae,De,it,ke,at);w.pixelStorei(w.UNPACK_ROW_LENGTH,et),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Vt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Qn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ut),w.pixelStorei(w.UNPACK_SKIP_IMAGES,vi),ye===0&&Y.generateMipmaps&&w.generateMipmap(lt),_e.unbindTexture()},this.initRenderTarget=function(T){be.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){R=0,U=0,N=null,_e.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var zu=[[.68,.9,.96,.93,.84,.83,.42,.28,.66,0],[.64,.94,.98,.91,.73,.6,.33,.32,.61,0],[.78,.98,1,.95,.89,.76,.39,.29,.62,1],[.59,.94,1,.99,.77,.53,.3,.39,.72,1],[.53,.99,.83,.99,.66,.42,.26,.38,.69,1],[.73,.94,.97,.94,.85,.66,.32,.29,.65,0],[.6,.95,.96,.92,.78,.47,.23,.33,.62,0],[.5,.98,1,.98,.7,.42,.28,.4,.73,1],[.5,.96,.92,1,.74,.4,.28,.38,.74,1],[.76,1,.97,1,.88,.69,.38,.29,.64,1],[.62,.98,.99,.98,.83,.58,.32,.34,.72,1],[.49,1,.9,1,.68,.39,.28,.39,.76,1],[.7,.99,.71,1,.78,.33,.27,.39,.72,1],[.16,.24,.52,.56,.27,.3,.22,.4,.68,1]];function vc(i,e,t){let n=new wt,s=[],r=[],[a,o,c]=i.size,l=zu[t]||zu[0],h=!!i.formula,d=!!i.gravel,f=e.upgrades.includes("aero"),m=d?.355:h?.345:Math.min(.345,c*.29),_=h?.31:Math.min(.28,a*.145),x=d?.23:h?.075:Math.max(.09,c*.105),g=(ge,Re=0,Le=.65)=>{let Fe=new ln({color:ge,metalness:Re,roughness:Le});return r.push(Fe),Fe},p=g(globalThis.GarageRepublicModel.COLORS[e.color],.35,.35),E=g(2506313,.45,.22),S=g(2106408,.1,.76),v=g(1579547,0,.98),I=g(10266027,.78,.35),R=g(5132370,.65,.55),U=g(12790053,.15,.25),N=g(14477805,.3,.2);function b(ge,Re,Le,Fe=0,ze=0,le=0){let he=new xt(Re,Le);return he.position.set(Fe,ze,le),ge.add(he),he}function M(ge,Re,Le,Fe,ze,le,he,Me=n){return b(Me,new An(ge,Re,Le),Fe,ze,le,he)}function O(ge,Re){let Le=[],Fe=[];for(let[he,Me,Pe,we]of ge){let Oe=Math.min(.1,Me*.22),z=(we-Pe)*.24;for(let[w,ue]of[[-Me+Oe,Pe],[-Me,Pe+z],[-Me,we-z],[-Me+Oe,we],[Me-Oe,we],[Me,we-z],[Me,Pe+z],[Me-Oe,Pe]])Le.push(w,ue,he)}for(let he=0;he<ge.length-1;he++)for(let Me=0;Me<8;Me++){let Pe=he*8+Me,we=he*8+(Me+1)%8,Oe=Pe+8,z=we+8;Fe.push(Pe,we,Oe,we,z,Oe)}for(let he=1;he<7;he++)Fe.push(0,he+1,he,(ge.length-1)*8,(ge.length-1)*8+he,(ge.length-1)*8+he+1);let ze=new Ct;ze.setAttribute("position",new ot(Le,3)),ze.setIndex(Fe),ze.computeVertexNormals();let le=b(n,ze,Re);return le.material.side=Lt,le}let q=i.physics.wheelbase/2,G=c*(h?.39:d?.58:.51),P=a*.5;O([[-o*.5,P*l[4],x,G*.76],[-o*.42,P*l[3],x,G*.93],[-q,P*l[3],x,G],[-o*.03,P*l[2],x,G*.95],[q,P*l[1],x,G*.9],[o*.43,P*l[1]*.87,x,G*.67],[o*.5,P*l[0],x,G*.54]],p);let B=-o*l[7],V=o*(.5-l[8])+o*.16,ee=P*l[5],W=V-B;O([[B,ee*.83,G*.96,G*1.04],[B+W*.28,ee,G*.98,c*.91],[B+W*.68,ee*.87,G*.98,c],[V,ee*.89,G*.96,G*1.04]],E),!h&&t!==6&&M(ee*1.65,.045,Math.max(.22,(V-B)*.55),p,0,c*.975,(V+B)/2);let fe=P-_*.5;for(let ge of[-q,q])for(let Re of[-1,1]){let Le=new wt;Le.position.set(Re*fe,m,ge),n.add(Le);let Fe=new wt;Le.add(Fe);let ze=b(Fe,new on(m,m,_,24),v);ze.rotation.z=Math.PI/2;let le=b(Fe,new on(m*.69,m*.69,.032,20),I,Re*(_/2+.011));le.rotation.z=Math.PI/2;let he=b(Fe,new on(m*.23,m*.23,.045,12),R,Re*(_/2+.033));he.rotation.z=Math.PI/2;for(let Me=0;Me<(e.upgrades.includes("tires")?10:5);Me++){let Pe=e.upgrades.includes("tires")?10:5,we=Me*Math.PI*2/Pe,Oe=M(.026,m*.46,.033,R,Re*(_/2+.029),Math.cos(we)*m*.35,Math.sin(we)*m*.35,Fe);Oe.rotation.x=we}s.push({pivot:Le,roll:Fe,front:ge>0,radius:m})}if(!h){for(let ge of[-1,1])M(a*.22,.065,.09,N,ge*a*.27,G*.66,o*.47),M(a*.24,.065,.07,U,ge*a*.29,G*.84,-o*.476),M(.1,.065,.19,S,ge*a*.42,G*.99,V-.08);M(a*.45,.09,.07,S,0,x+.07,o*.488)}if(l[9]||f){let ge=-o*.43,Re=Math.min(c*.94,G+.25);for(let Le of[-1,1])M(.065,Re-G+.04,.12,S,Le*a*.27,(Re+G)/2,ge);M(a*.88,.06,o*.083,S,0,Re,ge)}if((h||f)&&M(a*(h?.98:.89),.055,o*.083,S,0,x+.035,o*.45),h){M(a*.57,.09,o*.34,S,0,x+.055,-o*.02);for(let ge of[-1,1])M(a*.18,c*.28,o*.26,p,ge*a*.24,c*.2,-o*.045)}let ve=new an().setFromObject(n);return n.userData.modelIndex=t,n.userData.bounds=ve.getSize(new Z).toArray(),n.userData.wheelbase=i.physics.wheelbase,{group:n,wheels:s,radius:m,axle:q,track:fe*2,materials:r}}function ku(i){let e=new wt,t=new Map,n=new Set(["bench","information","lamp","bin","shelter","water","bikeRack"]),s=c=>(t.has(c)||t.set(c,new ln({color:c,roughness:.8})),t.get(c)),r=6186600,a=9202502,o=11117979;for(let c of i){if(!n.has(c.type)||!Array.isArray(c.p)||c.p.length!==3||!c.p.every(Number.isFinite)||!Number.isFinite(c.yawDeg))throw Error("Invalid scenery object");let l=new wt;l.position.set(...c.p),l.rotation.y=c.yawDeg*Math.PI/180;let h=(f,m,_,x,g,p,E)=>{let S=new xt(new An(f,m,_),s(E));S.position.set(x,g,p),l.add(S)},d=(f,m,_,x,g,p)=>{let E=new xt(new on(f,f,m,8),s(p));E.position.set(_,x,g),l.add(E)};switch(c.type){case"bench":for(let f of[-.65,.65])h(.12,.45,.43,f,.225,0,r),h(.07,.82,.08,f,.41,-.22,r);for(let f=0;f<4;f++)h(1.7,.045,.095,0,.46,-.15+f*.1,a);for(let f=0;f<3;f++)h(1.7,.1,.045,0,.6+f*.115,-.24,a);break;case"information":for(let f of[-.45,.45])h(.065,1.8,.065,f,.9,0,r);h(1.16,.81,.065,0,1.45,0,r),h(1.08,.73,.02,0,1.45,.043,14868950),h(.9,.1,.015,0,1.72,.058,5862785);for(let f=0;f<4;f++)h(.74,.035,.01,0,1.53-f*.1,.058,10527904);break;case"lamp":d(.07,5.1,0,2.55,0,r),h(.7,.1,.12,.32,5.04,0,r),h(.29,.09,.18,.65,4.99,0,14935772);break;case"bin":d(.24,.8,0,.4,0,4805714),d(.27,.055,0,.825,0,r),h(.22,.045,.13,0,.86,0,2435368);break;case"shelter":for(let f of[-1.25,1.25])for(let m of[-.8,.8])h(.11,2.3,.11,f,1.15,m,r);h(2.85,.13,1.95,0,2.36,0,7568247),h(2.55,1.5,.07,0,1.22,-.8,a),h(2.3,.09,.4,0,.49,-.55,a);break;case"water":d(.11,1.1,0,.55,0,r),h(.28,.11,.28,0,1.1,0,o);break;case"bikeRack":for(let f of[-.5,0,.5])h(.055,.65,.055,f,.325,-.25,r),h(.055,.65,.055,f,.325,.25,r),h(.055,.055,.55,f,.65,0,r);break}l.userData.sourceId=c.id,e.add(l)}return e.userData.objectCount=i.length,e}function Vu({button:i,dialog:e,canvas:t,caption:n,previous:s,next:r,close:a,manifest:o,index:c,track:l,getStation:h,onMove:d}){if(!o||!l)return i.hidden=!0,null;let f=0,m=0,_=t.getContext("2d"),x=S=>(S%l.planarLength+l.planarLength)%l.planarLength,g=new Map;function p(S){if(g.has(S))return g.get(S);let v=c.get(S);if(!v)return Promise.reject(Error("Missing image"));let I=new Promise((R,U)=>{let N=new Image;N.onload=()=>R(N),N.onerror=()=>U(Error("Luftbild konnte nicht geladen werden")),N.src="assets/pavement/"+v.file});return g.set(S,I),g.size>4&&g.delete(g.keys().next().value),I}async function E(){let S=++f,v=o.stepM,I=o.halfWidthM,R=200,U=o.size[0],N=3;t.width=U*N*2,t.height=R*N,_.imageSmoothingEnabled=!1,_.fillStyle="#242b30",_.fillRect(0,0,t.width,t.height);let b=m-R*v/2;n.textContent="Lade Luftbildausschnitt \u2026";let M=Array.from({length:R},(O,q)=>{let G=x(b+(q+.5)*v),P=Math.floor(G/o.chunkM);return{d:G,key:P,row:Math.floor((G-P*o.chunkM)/v)}});try{let O=[...new Set(M.map(G=>G.key))],q=new Map(await Promise.all(O.map(async G=>[G,await p(G)])));if(S!==f||!e.open)return;for(let[G,P]of M.entries()){let B=q.get(P.key);if(B.naturalWidth!==U||P.row<0||P.row>=B.naturalHeight)throw Error("Ung\xFCltige Bildregistrierung");for(let V of[0,U*N])_.drawImage(B,0,P.row,U,1,V,G*N,U*N,N)}for(let G of[-1,1]){_.beginPath(),_.strokeStyle="#ffde45",_.lineWidth=2;for(let[P,B]of M.entries()){let V=l.widthAt(l.distanceAtPlanar(B.d),G),ee=U*N+(I+G*V)/v*N;P===0?_.moveTo(ee,P*N):_.lineTo(ee,P*N)}_.stroke()}_.strokeStyle="#60e5ed",_.lineWidth=1,_.beginPath(),_.moveTo(U*N*1.5,0),_.lineTo(U*N*1.5,t.height),_.stroke(),n.textContent="Originalfarben (links) \xB7 Kandidatenkanten gelb, Mittellinie cyan (rechts). "+Math.round(m)+" m der Spielreferenz \xB7 40 m Ausschnitt \xB7 20 cm Quelldaten, dreifach vergr\xF6\xDFert. Keine Vermessung."}catch(O){S===f&&(n.textContent=O.message)}}return i.onclick=()=>{m=x(h()),e.showModal(),E()},s.onclick=()=>{m=x(m-40),E()},r.onclick=()=>{m=x(m+40),E()},a.onclick=()=>e.close(),e.addEventListener("close",()=>{f++,d(m)}),{hide(){e.open&&e.close(),i.hidden=!0},show(){i.hidden=!1}}}var Hu=new ys(1,1,7,2),Gu=new ys(1,1,5,1),Nr=new bs(1,1),Wu=new bs(1,0),Xu=new on(.13,.21,1,5),qu=new Set([Hu,Gu,Nr,Wu,Xu]),Ds=Nr.attributes.position;for(let i=0;i<Ds.count;i++){let e=Ds.getX(i),t=Ds.getY(i),n=Ds.getZ(i),s=1+.09*Math.sin(e*7+t*5+n*9);Ds.setXYZ(i,e*s,Math.max(-1,Math.min(1,t*s)),n*s)}Ds.needsUpdate=!0;Nr.computeVertexNormals();Nr.computeBoundingSphere();function Y0(i){return i.leafType==="needleleaved"?"conifer":i.leafType==="broadleaved"?"broadleaf":i.variant%6<2?"conifer":"broadleaf"}function Yu(i,e,t){let n={conifer:[],broadleaf:[]};for(let d of i){if(!Array.isArray(d.p)||d.p.length!==3||!d.p.every(Number.isFinite)||!Number.isFinite(d.height)||d.height<=0||!Number.isFinite(d.variant))throw Error("Invalid tree");n[Y0(d)].push(d)}let s=new wt,r=new wt,a=new Z,o=new Ci(Xu,t,i.length),c=new Et,l=new qe,h=0;for(let[d,f]of Object.entries(n)){if(!f.length)continue;let m=d==="conifer",_=new Ci(m?Hu:Nr,e,f.length),x=new Ci(m?Gu:Wu,e,f.length);f.forEach((g,p)=>{let[E,S,v]=g.p,I=g.height,R=g.variant,U=I*(m?.15+.014*(R%5):.23+.014*(R%4)),N=m?I*.75:I*.36,b=m?I*.625:I*.64;c.position.set(E,S+b,v),c.scale.set(U,N,U*(.84+.04*(R%4))),c.rotation.set(0,R*1.07,0),c.updateMatrix(),_.setMatrixAt(p,c.matrix),x.setMatrixAt(p,c.matrix),l.setHSL(m?.3+R%3*.008:.24+R%4*.013,m?.37:.43,.24+R%4*.04),_.setColorAt(p,l),x.setColorAt(p,l);let M=I*(m?.46:.49);c.position.set(E,S+M*.5,v),c.scale.set(m?.78:1.15,M,m?.78:1.15),c.updateMatrix(),o.setMatrixAt(h++,c.matrix),a.add(new Z(E,S,v))});for(let g of[_,x])g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.computeBoundingSphere();s.add(_),r.add(x)}return o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),a.multiplyScalar(1/Math.max(1,i.length)),r.visible=!1,{crowns:s,trunks:o,far:r,center:a,count:i.length,coniferCount:n.conifer.length,broadleafCount:n.broadleaf.length}}(function(i){"use strict";let t=["#d7ad72","#58a7ae","#a84236","#d2d7d2","#6c6388","#5b7a59","#303b48","#c89057"],n=["Champagner","Petrolblau","Oxidrot","Kieselwei\xDF","Aubergine","Salbeigr\xFCn","Schiefer","Kupfer"],s=[{visualId:"meran-t1",physics:{mass:1080,front:.62,drive:"FWD",wheelbase:2.57,cg:.54,spring:.6,damper:.65,steer:.99,inertia:.9,aero:.04,torque:.96,peak:.58,shift:.21,gears:[.3,.48,.68,.86,1.05],gravel:.85},name:"Meran T1",style:"Kompakt \xB7 Frontantrieb",cost:0,partFactor:1,tier:0,speed:43,power:9.5,turn:1.04,brake:17,size:[1.71,3.83,1.43],shape:0},{visualId:"talvo-s2",physics:{mass:1190,front:.53,drive:"RWD",wheelbase:2.57,cg:.44,spring:.79,damper:.78,steer:1.1,inertia:.86,aero:.08,torque:1.02,peak:.7,shift:.19,gears:[.29,.45,.62,.8,.95,1.07],gravel:.85},name:"Talvo S2",style:"Coup\xE9 \xB7 Leichtbau",cost:11500,partFactor:1.4,tier:1,speed:53,power:11.5,turn:1.1,brake:19,size:[1.82,4.14,1.29],shape:1},{visualId:"varda-r4",physics:{mass:1315,front:.56,drive:"AWD",wheelbase:2.7,cg:.59,spring:.54,damper:.92,steer:1.15,inertia:1.04,aero:.1,torque:1.08,peak:.61,shift:.18,gears:[.27,.42,.58,.76,.93,1.06],gravel:1.17,track:1.7266,travel:.18,ride:.245},name:"Varda R4",style:"Rallye \xB7 Allrad",cost:26e3,partFactor:1.9,tier:2,speed:55,power:12.3,turn:1.04,brake:20,size:[1.94,4.12,1.5],shape:2,gravel:!0},{visualId:"orvi-k8",physics:{mass:1490,front:.52,drive:"RWD",wheelbase:2.87,cg:.4,spring:.88,damper:.87,steer:.94,inertia:1.08,aero:.21,torque:1.02,peak:.73,shift:.16,gears:[.28,.45,.61,.78,.94,1.07],gravel:.79},name:"Orvi K8",style:"GT \xB7 Heckantrieb",cost:55e3,partFactor:2.8,tier:3,speed:67,power:14.8,turn:1.16,brake:23,size:[1.96,4.56,1.24],shape:3},{visualId:"ivaro-p1",physics:{mass:1110,front:.44,drive:"RWD",wheelbase:3.01,cg:.31,spring:.98,damper:.97,steer:1.17,inertia:.83,aero:.47,torque:1.05,peak:.82,shift:.13,gears:[.25,.39,.53,.68,.83,.96,1.07],gravel:.73},name:"Ivaro P1",style:"Prototyp \xB7 Mittelmotor",cost:11e4,partFactor:4.2,tier:4,speed:78,power:17.2,turn:1.25,brake:26,size:[2.01,4.7,1.07],shape:4},{visualId:"novera-v6",physics:{mass:1710,front:.58,drive:"AWD",wheelbase:2.98,cg:.52,spring:.71,damper:.75,steer:.88,inertia:1.24,aero:.08,torque:1.06,peak:.54,shift:.18,gears:[.26,.39,.53,.67,.81,.94,1.07],gravel:.84},name:"Novera V6",style:"Sportlimousine \xB7 Allrad",cost:16500,partFactor:1.6,tier:1,speed:56,power:12,turn:1.04,brake:20,size:[1.88,4.65,1.42],shape:0,design:5},{visualId:"kairo-rs",physics:{mass:1015,front:.49,drive:"RWD",wheelbase:2.63,cg:.4,spring:.78,damper:.88,steer:1.32,inertia:.72,aero:.07,torque:1.01,peak:.73,shift:.17,gears:[.31,.49,.66,.82,.96,1.07],gravel:.87},name:"Kairo RS",style:"Roadster \xB7 Heckantrieb",cost:39e3,partFactor:2.3,tier:2,speed:62,power:13.6,turn:1.19,brake:22,size:[1.87,4.02,1.18],shape:1,design:6},{visualId:"velaris-v12",physics:{mass:1430,front:.42,drive:"RWD",wheelbase:2.97,cg:.36,spring:.91,damper:.89,steer:1.12,inertia:.96,aero:.29,torque:1.07,peak:.79,shift:.14,gears:[.27,.41,.55,.69,.83,.95,1.07],gravel:.76},name:"Velaris V12",style:"Supersport \xB7 Mittelmotor",cost:9e4,partFactor:3.5,tier:3,speed:75,power:16,turn:1.2,brake:25,size:[2.02,4.72,1.13],shape:3,design:7},{visualId:"aethon-x",physics:{mass:1570,front:.43,drive:"AWD",wheelbase:3.22,cg:.33,spring:.95,damper:.94,steer:1,inertia:1.1,aero:.43,torque:1.12,peak:.65,shift:.12,gears:[.24,.37,.5,.63,.77,.91,1.07],gravel:.75},name:"Aethon X",style:"Hypercar \xB7 Carbon-Monocoque",cost:19e4,partFactor:5.5,tier:4,speed:85,power:19.1,turn:1.28,brake:28,size:[2.06,4.91,1.06],shape:4,design:8},{visualId:"bravik-r6",physics:{mass:1350,front:.55,drive:"AWD",wheelbase:2.66,cg:.575,spring:.62,damper:1.02,steer:1.23,inertia:.95,aero:.14,torque:1.13,peak:.58,shift:.14,gears:[.25,.4,.55,.72,.9,1.07],gravel:1.21,track:1.791,travel:.16,ride:.235},name:"Bravik R6",style:"Rallye-Coup\xE9 \xB7 Allrad",cost:15e4,partFactor:4.8,tier:5,speed:64,power:15.2,turn:1.19,brake:24,size:[1.99,4.23,1.46],shape:2,design:9,gravel:!0},{visualId:"solis-gt",physics:{mass:1775,front:.52,drive:"RWD",wheelbase:3,cg:.42,spring:.83,damper:.91,steer:.91,inertia:1.25,aero:.23,torque:1.1,peak:.57,shift:.15,gears:[.25,.39,.53,.68,.82,.95,1.07],gravel:.8},name:"Solis GT",style:"Langstrecken-GT \xB7 V8",cost:3e5,partFactor:6.3,tier:5,speed:80,power:17.5,turn:1.26,brake:27,size:[2.04,4.76,1.21],shape:3,design:10},{visualId:"obsidian-r",physics:{mass:1810,front:.46,drive:"AWD",wheelbase:3.1,cg:.32,spring:.96,damper:.98,steer:.96,inertia:1.19,aero:.56,torque:1.17,peak:.49,shift:.1,gears:[.23,.36,.49,.62,.76,.9,1.07],gravel:.74},name:"Obsidian R",style:"Hypercar \xB7 Hybrid-Allrad",cost:72e4,partFactor:9,tier:7,speed:88,power:21.1,turn:1.32,brake:29,size:[2.08,4.88,1.04],shape:4,design:11},{visualId:"zenith-lmh",name:"Zenith LMH",style:"Le-Mans-Prototyp \xB7 Hybrid-Allrad",cost:115e4,partFactor:12,tier:8,speed:94,power:23.2,turn:1.46,brake:32,size:[2.04,5.08,1.1],shape:4,design:12,engineLayout:"rear",physics:{mass:1120,front:.47,drive:"AWD",wheelbase:3.15,cg:.31,spring:1.08,damper:1.08,steer:1.12,inertia:.87,aero:.83,torque:1.19,peak:.68,shift:.085,gears:[.22,.34,.47,.59,.72,.87,1.07],gravel:.69}},{visualId:"vortex-f1",name:"Vortex F1",style:"Formel-Rennwagen \xB7 Carbon-Monocoque",cost:195e4,partFactor:17,tier:9,speed:98,power:26,turn:1.66,brake:36,size:[2,5.42,1.06],shape:4,design:13,formula:!0,engineLayout:"rear",physics:{mass:810,front:.46,drive:"RWD",wheelbase:3.46,cg:.27,spring:1.21,damper:1.14,steer:1.28,inertia:.73,aero:1.12,torque:1.22,peak:.81,shift:.06,gears:[.21,.33,.45,.58,.71,.86,1.07],gravel:.61}}],r={tires:{name:"Sportreifen",group:"R\xE4der",cost:1600,description:"Mehr Grip am Kurvenausgang und auf nasser Fahrbahn."},brakes:{name:"Sportbremsen",group:"Bremsen",cost:1950,description:"K\xFCrzerer Bremsweg mit gr\xF6\xDFeren Scheiben und neuen Bel\xE4gen."},chassis:{name:"Gewindefahrwerk",group:"Fahrwerk",cost:1800,description:"Pr\xE4ziseres Einlenken und stabileres Fahrverhalten."},diff:{name:"Sperrdifferenzial",group:"Antrieb",cost:2700,description:"Mehr Traktion beim Beschleunigen aus engen Kurven."},engine:{name:"Sportansaugung",group:"Motor",cost:2200,description:"Verbessert Gasannahme und Durchzug."},turbo:{name:"Turbolader",group:"Motor",cost:3900,description:"Mehr Leistung und h\xF6here Endgeschwindigkeit.",tier:1},cooling:{name:"Aluminiumk\xFChler",group:"Motor",cost:2050,description:"H\xE4lt die Leistung auch bei l\xE4ngerer Vollgasfahrt stabil.",tier:1},gearbox:{name:"Renngetriebe",group:"Antrieb",cost:4800,description:"Engere G\xE4nge f\xFCr deutlich bessere Beschleunigung.",tier:2},weight:{name:"Leichtbaupaket",group:"Innenraum",cost:2400,description:"Weniger Gewicht f\xFCr schnellere Richtungswechsel.",tier:1},aero:{name:"Aero-Paket",group:"Karosserie",cost:3600,description:"Mehr Anpressdruck in schnellen Kurven.",tier:2}},a={wheel:["Serienrad","Sportfelge mit Niederquerschnittsreifen"],rotor:["Serienbremsscheibe","Gelochte Sportscheibe"],pads:["Serienbel\xE4ge","Sportbremsbel\xE4ge"],strut:["Serienfederbein","Gewindefederbein"],intake:["Serienfilterkasten","Offener Sportluftfilter"],hose:["Serienansaugschlauch","Verst\xE4rkter Silikonschlauch"],turbo:["Serienlader","Hochleistungslader"],seal:["Alte Dichtung","Neue Flanschdichtung"],cooling:["Serienk\xFChler","Aluminium-Rennk\xFChler"],diff:["Seriendifferenzial","Sperrdifferenzial"],gearbox:["Seriengetriebe","Renngetriebe"],seat:["Seriensitz","Carbon-Schalensitz"],wing:["Serienfl\xFCgel","Carbon-Heckfl\xFCgel"],mount:["Serienhalter","Fl\xFCgelhalterung"],splitter:["Seriensplitter","Carbon-Frontsplitter"],motor:["Gebrauchter \xD6lfilter","Neuer \xD6lfilter"]},o=(z,w)=>Object.fromEntries(w.map(ue=>[ue,_(z?.[ue],0,999,0)]).filter(([,ue])=>ue>0)),c=[{id:"balance",name:"Ausgewogen",description:"Serienabstimmung f\xFCr jede Strecke."},{id:"short",name:"Kurze \xDCbersetzung",description:"Kr\xE4ftigerer Antritt bei etwas weniger Endgeschwindigkeit."},{id:"grip",name:"Kurvenabstimmung",description:"Mehr Stabilit\xE4t und ein ruhigeres Heck."}],l={skin:["#f3c9a6","#c08d6b","#925f45","#603e35"],hair:["#242426","#765341","#ba8f56","#cac0b2"],suit:["#32566a","#88493d","#73815e","#434954"],head:["Kurzhaar","Locken","Seitenscheitel","Helm"]},h={s:1,h:0,o:0,a:0},d=[{name:"Hafenstra\xDFe",series:"Stra\xDFenrennen",setting:"Industriehafen",theme:"port",surface:"Asphalt",width:6.5,length:1740,target:1,limit:54,required:1,purse:1500,pace:30.3,turns:[[150,200,.0068],[548,194,-.0081],[942,255,.0055],[1400,210,-.0067]],hills:[[470,360,3],[1300,360,2]],scene:0},{name:"Kesselberg",series:"Club-Sprint",setting:"Bergstra\xDFe",theme:"alpine",surface:"Asphalt",width:5.7,length:2340,target:1,limit:64,required:2,purse:3200,pace:34.2,turns:[[210,215,-.0092],[465,234,.0105],[780,185,-.0119],[1095,285,.0066],[1570,245,.0103],[1940,252,-.0098]],hills:[[200,1050,43],[1270,860,29]],scene:1},{name:"Schieferwald",series:"Rallye",setting:"Wald und Steinbruch",theme:"forest",surface:"Schotter",width:5.2,length:2710,target:1,limit:76,required:2,purse:6e3,pace:37.2,turns:[[185,225,.0089],[505,230,-.0103],[824,200,.0106],[1140,219,-.0087],[1490,195,.01],[1805,266,-.0067],[2310,230,.0107]],hills:[[300,680,16],[1230,580,22],[1880,650,12]],scene:2},{name:"Bernstein-Ring",series:"GT-Meisterschaft",setting:"Permanenter Rundkurs",theme:"circuit",surface:"Asphalt",width:8.1,length:3490,target:1,limit:79,required:2,purse:11e3,pace:42.5,circuit:[[0,0],[0,310],[27,550],[172,665],[329,691],[461,602],[479,461],[378,365],[488,253],[516,72],[432,-132],[229,-243],[62,-213],[0,-108]],hills:[[1150,660,11],[2430,680,8]],scene:3},{name:"Nachtbogen",series:"Prototypen-Finale",setting:"Internationaler Rundkurs",theme:"night",surface:"Asphalt",width:9.3,length:4250,target:1,limit:92,required:1,purse:18500,pace:48.2,circuit:[[0,0],[0,455],[34,685],[171,792],[354,793],[474,713],[415,594],[495,495],[645,502],[807,389],[828,201],[691,104],[634,-106],[485,-256],[284,-282],[94,-174],[0,-98]],hills:[[860,740,14],[2380,850,17]],scene:4},{name:"Costa Aurelia",series:"K\xFCsten-Sprint",setting:"Mediterrane K\xFCstenstra\xDFe",surface:"Asphalt",width:6.4,length:3180,target:1,limit:110,required:2,purse:36e3,pace:37.5,scene:1,theme:"coast",turns:[[180,270,.0055],[520,220,-.009],[850,280,.006],[1190,260,-.0095],[1550,300,.0048],[1930,230,-.0079],[2360,260,.009],[2780,200,-.006]],hills:[[350,850,21],[1500,1e3,31]]},{name:"Redstone Canyon",series:"W\xFCsten-Rallye",setting:"Sandstein-Canyon und trockene Flussbetten",surface:"Schotter",width:5.8,length:3650,target:1,limit:125,required:2,purse:58e3,pace:37.5,scene:2,theme:"desert",turns:[[190,230,.008],[510,280,-.009],[890,230,.0085],[1280,270,-.006],[1700,220,.009],[2040,270,-.0095],[2430,280,.007],[2850,260,-.007],[3280,230,.006]],hills:[[240,900,23],[1500,850,38],[2700,620,19]]},{name:"Metropolis GP",series:"Hypercar-Meisterschaft",setting:"N\xE4chtlicher Stadtkurs",surface:"Asphalt",width:9.1,length:4650,target:1,limit:150,required:2,purse:9e4,pace:45.5,scene:4,theme:"city",circuit:[[0,0],[0,430],[40,680],[310,740],[510,650],[515,420],[430,265],[620,230],[760,100],[790,-130],[650,-310],[360,-330],[130,-240],[0,-110]],hills:[[1050,680,8],[2900,750,14]]},{name:"N\xFCrburgring GP",series:"Grand-Prix-Finale",setting:"Eifel \xB7 vollst\xE4ndiger Grand-Prix-Kurs",surface:"Asphalt",width:7.5,length:5148,target:1,limit:160,required:1,purse:145e3,pace:39,scene:3,theme:"nurburgring",geoReference:!0,circuit:[[0,0],[-278.03,-283.28],[-335.73,-339.95],[-363.51,-361.4],[-390.58,-381.52],[-450.91,-422.86],[-463.56,-424.52],[-471.59,-420.19],[-475.64,-410.19],[-472.94,-395.85],[-464.62,-364.18],[-451.27,-336.51],[-424.76,-288.39],[-422.63,-276.94],[-423.27,-262.49],[-428.24,-246.71],[-439.04,-232.04],[-450.06,-222.38],[-463.34,-215.6],[-478.62,-212.48],[-489.14,-212.93],[-553.01,-222.38],[-582.08,-230.27],[-607.87,-238.49],[-626.84,-250.16],[-637.28,-259.72],[-641.76,-269.61],[-641.97,-284.39],[-638.92,-298.72],[-626.13,-310.84],[-609.01,-315.84],[-578.45,-314.28],[-561.61,-314.95],[-551.81,-319.62],[-542.5,-330.28],[-540.65,-342.73],[-543.14,-373.51],[-548.47,-419.19],[-561.33,-493.43],[-568.29,-531.1],[-574.62,-563.44],[-580.58,-585.22],[-605.67,-660.9],[-627.91,-733.8],[-635.37,-756.36],[-636.72,-767.7],[-637.57,-778.48],[-634.37,-792.59],[-629.26,-804.6],[-621.58,-816.82],[-610.36,-827.6],[-602.4,-832.71],[-568.79,-848.72],[-528.64,-867.16],[-516.99,-875.83],[-510.67,-885.83],[-507.68,-894.72],[-507.18,-905.5],[-508.18,-911.5],[-512.02,-924.84],[-524.66,-937.07],[-574.9,-963.63],[-641.26,-1001.08],[-672.88,-1021.75],[-704.5,-1044.2],[-753.39,-1088.54],[-779.32,-1113.99],[-803.41,-1143.66],[-826.72,-1173.89],[-847.89,-1205.23],[-886.33,-1270.35],[-898.55,-1282.8],[-912.34,-1287.8],[-924.27,-1288.02],[-937.42,-1284.02],[-948.57,-1275.68],[-956.25,-1264.46],[-959.02,-1251.24],[-958.73,-1238.46],[-953.76,-1225.67],[-933.44,-1205.12],[-769.3,-1041.31],[-749.98,-1021.97],[-742.66,-1010.63],[-735.84,-995.19],[-731.01,-977.07],[-730.01,-952.73],[-733.85,-931.06],[-745.15,-897.28],[-747.99,-879.94],[-747.99,-851.27],[-742.94,-828.04],[-670.68,-602.67],[-639.27,-504.43],[-628.62,-465.98],[-630.61,-453.2],[-638.42,-438.3],[-644.11,-431.97],[-651.57,-427.86],[-775.56,-373.07],[-789.77,-360.85],[-797.44,-348.73],[-801.78,-334.29],[-802.77,-314.28],[-799.71,-301.17],[-792.47,-286.61],[-775.49,-264.83],[-670.04,-137.47],[-565.59,-10.45],[-554.29,-1.44],[-539.87,9],[-520.4,18.23],[-445.23,39.79],[-113.4,126.8],[-109.28,130.8],[-108.78,137.25],[-111.77,147.92],[-114.54,160.81],[-112.27,169.92],[-98.13,178.26],[-41.92,203.82],[-6.82,213.71],[113.54,241.71],[131.02,241.71],[147.01,233.82],[158.88,220.82],[164.85,208.93],[167.19,197.59],[167.05,180.81],[161.72,164.92],[2.56,2.56]],elevationProfile:[[0,0],[180,3.8],[450,-3.56],[650,-6.8],[800,-9.5],[925,-13.1],[1070,-14.5],[1230,-13.5],[1450,-18],[1680,-28],[1860,-34],[2050,-41],[2250,-46.5],[2480,-51.2],[2600,-49.4],[2820,-39],[3020,-29],[3300,-16],[3450,-11],[3670,-8],[4038,-19.76],[4200,-15],[4510,-8],[4610,-5.5],[4800,1.8],[4980,3.8],[5148,0]],widthProfile:[[0,7.5],[440,7.5],[550,8.7],[640,10.7],[780,9.5],[900,9.2],[1060,8.8],[1210,7.7],[1350,6.2],[1600,5.8],[1700,6.3],[1880,6],[2030,5.6],[2330,5.2],[2460,6.1],[2570,5.8],[2850,5.4],[3e3,5.6],[3300,5.8],[3440,6.2],[3650,6.2],[3880,6],[4070,6],[4430,6.4],[4520,6.7],[4560,6.4],[4670,6.7],[4890,7.1],[5050,7.5],[5148,7.5]],cornerMarkers:[{n:1,name:"Haug-Haken",d:642,sourceIndex:8},{n:2,name:"AMG Arena \u2013 Eingang",d:804,sourceIndex:13},{n:3,name:"AMG Arena \u2013 Links",d:1095,sourceIndex:27},{n:4,name:"AMG Arena \u2013 Ausgang",d:1212,sourceIndex:34},{n:5,name:"Kurve 5",d:1684,sourceIndex:48},{n:6,name:"Ford-Kurve",d:1879,sourceIndex:57},{n:7,name:"Goodyear-Kehre (Dunlop)",d:2476,sourceIndex:76},{n:8,name:"Michael-Schumacher-S \u2013 Links",d:2860,sourceIndex:85},{n:9,name:"Michael-Schumacher-S \u2013 Rechts",d:2990,sourceIndex:90},{n:10,name:"Ravenol-Kurve",d:3437,sourceIndex:96},{n:11,name:"Bit-Kurve",d:3635,sourceIndex:102},{n:12,name:"ADVAN-Bogen",d:4065,sourceIndex:110},{n:13,name:"NGK-Schikane \u2013 Links",d:4525,sourceIndex:115},{n:14,name:"NGK-Schikane \u2013 Rechts",d:4563,sourceIndex:119},{n:15,name:"Coca-Cola-Kurve",d:4888,sourceIndex:127}],source:"bacinger/f1-circuits (MIT)",hills:[],elevationDatum:623.95,elevationSource:{status:"estimated",method:"reference anchors, periodic monotone cubic",datum:"approximate absolute height"},runoffZones:[[510,744,-1,7,23,4,.78],[568,742,1,1.6,0,4,.9],[744,936,1,7,8,3,.78],[765,917,-1,1.8,0,3,.8],[948,1178,1,4,9,4,.75],[996,1157,-1,1.4,0,3,.85],[1146,1287,-1,6,9,3,.75],[1160,1280,1,1.6,0,3,.75],[1575,1788,1,3,15,4,.78],[1625,1778,-1,1.4,0,3,.85],[1750,1966,-1,4,16,5,.8],[1800,1945,1,1.6,0,3,.85],[2310,2598,-1,5,26,4,.82],[2380,2575,1,1.8,0,3,.85],[2750,2944,1,3.4,9,4,.8],[2800,2934,-1,1.7,0,3,.9],[2932,3065,-1,2.4,8,4,.75],[2940,3054,1,1.2,0,3,.82],[3318,3500,1,4,11,4,.75],[3380,3478,-1,1.6,0,3,.8],[3510,3750,-1,4,18,4,.75],[3580,3733,1,1.7,0,3,.8],[3990,4150,-1,3.5,12,4,.7],[4030,4140,1,1.2,0,3,.7],[4445,4547,1,5,10,3,1],[4490,4540,-1,2.8,0,3,1.1],[4530,4640,-1,6,7,3,1],[4540,4630,1,2.7,0,3,1.1],[4750,4980,-1,4,11,4,.75],[4790,4950,1,1.4,0,3,.8]],pit:{start:5025,end:365,width:7.8,side:1,wallOffset:1.15}},{name:"Alpenring GP",series:"Alpine Grand Prix",setting:"Permanente Rennstrecke \xB7 Alpenvorland",surface:"Asphalt",width:8.1,length:4820,target:1,limit:160,required:2,purse:105e3,pace:47,scene:3,theme:"alpine-gp",geoReference:!0,fictionalGP:!0,circuit:[[0,0],[0,310],[0,650],[45,780],[160,825],[285,775],[360,640],[420,505],[560,460],[715,510],[825,445],[840,300],[735,180],[565,155],[455,80],[435,-50],[545,-200],[505,-350],[340,-440],[180,-415],[45,-310],[0,-190]],elevationProfile:[[0,0],[400,1],[900,14],[1450,24],[1900,13],[2400,4],[2900,-9],[3400,-16],[3900,-4],[4400,0],[4820,0]],widthProfile:[[0,8.4],[630,8.4],[1e3,7.6],[1800,7.2],[2600,8],[3400,7.5],[4200,8.2],[4820,8.4]],hills:[],pit:{start:4680,end:340,width:7.8,side:1,wallOffset:1.15}},{name:"Solara GP",series:"Internationales Grand Prix Masters",setting:"Mediterranes Hochplateau \xB7 Rennsportanlage",surface:"Asphalt",width:8.5,length:5280,target:1,limit:170,required:2,purse:125e3,pace:49,scene:3,theme:"solara-gp",geoReference:!0,fictionalGP:!0,circuit:[[0,0],[0,400],[0,780],[50,910],[185,975],[395,970],[560,910],[640,765],[570,635],[440,625],[370,515],[450,400],[640,370],[810,470],[960,420],[1070,275],[1070,90],[960,-80],[775,-140],[660,-270],[560,-415],[370,-470],[190,-395],[55,-280],[0,-160]],elevationProfile:[[0,0],[500,3],[1100,12],[1600,17],[2200,7],[2800,0],[3400,-8],[4e3,-4],[4700,2],[5280,0]],widthProfile:[[0,9],[700,9],[1400,8],[2200,7.5],[3e3,8.5],[4100,7.8],[4800,9],[5280,9]],hills:[],pit:{start:5140,end:365,width:8,side:1,wallOffset:1.15}}],f=(z,w,ue)=>Math.min(ue,Math.max(w,z)),m=(z,w,ue,ce=w)=>Number.isFinite(z)?f(z,w,ue):ce,_=(...z)=>Math.floor(m(...z)),x=(z,w=z%t.length)=>({id:"car-"+z,model:z,color:w,km:0,wear:0,setup:"balance",parts:{}}),g=z=>typeof z=="string"&&/^[a-f0-9]{64}$/.test(z);function p(z){let w={};for(let[ue,ce]of Object.entries(z&&typeof z=="object"?z:{}).filter(([xe])=>g(xe)).slice(-4)){let xe={};for(let _e=0;_e<s.length;_e++){let Te=ce?.[_e];if(!Te||typeof Te!="object")continue;let be=m(Te.solo,0,1800),Ue=m(Te.race,0,1800),Xe=_(Te.bestPlace,0,5),je=_(Te.wins,0,999999),C=_(Te.finishes,0,999999);(be||Ue)&&(xe[_e]={solo:be>=150?be:0,race:Ue>=150?Ue:0,bestPlace:Xe,wins:Math.min(je,C),finishes:C})}w[ue]=xe}return w}function E(z,w,ue,ce){if(!g(w)||!Number.isInteger(ue)||!s[ue]||!ce||!Number.isFinite(ce.time)||ce.time<150||ce.time>1800||![1,5].includes(ce.slots)||!Number.isInteger(ce.place)||ce.place<1||ce.place>ce.slots)return!1;let xe=p(z.nordschleife),_e=xe[w]||{},Te=_e[ue]||{solo:0,race:0,bestPlace:0,wins:0,finishes:0},be=ce.slots===1?"solo":"race",Ue=Math.round(ce.time*100)/100;return Te[be]=Math.min(Te[be]||Ue,Ue),ce.slots===5&&(Te.bestPlace=Math.min(Te.bestPlace||ce.place,ce.place),Te.finishes=Math.min(999999,Te.finishes+1),ce.place===1&&(Te.wins=Math.min(Te.finishes,Te.wins+1))),_e[ue]=Te,delete xe[w],xe[w]=_e,z.nordschleife=p(xe),!0}let S=Object.freeze({required:2,purse:24e4,length:20832.12423558603,minTier:7,minUpgrades:5});function v(z){let w=_(z?.finishes,0,999999);return{finishes:w,wins:_(z?.wins,0,Math.min(w,999999)),bestTime:m(z?.bestTime,0,1800),bestPlace:_(z?.bestPlace,0,5)}}function I(z,w=z.selected){let ue=G(z,w);return!!ue&&z.job?.car!==ue.id&&N.every(ce=>z.results[ce].qualified>=d[ce].required)&&s[ue.model].tier>=S.minTier&&Fe(ue).upgrades.length>=S.minUpgrades}function R(z,w,ue){if(!I(z,w)||ue?.slots!==5||!Number.isInteger(ue.place)||ue.place<1||ue.place>5||!Number.isFinite(ue.time)||ue.time<150||ue.time>1800)return 0;let ce=G(z,w),xe=v(z.nordschleifeFinal);xe.finishes=Math.min(999999,xe.finishes+1),ue.place===1&&(xe.wins=Math.min(xe.finishes,xe.wins+1)),xe.bestTime=Math.min(xe.bestTime||ue.time,ue.time),xe.bestPlace=Math.min(xe.bestPlace||ue.place,ue.place),z.nordschleifeFinal=xe;let _e=Math.round(S.purse*[1,.7,.5,.32,.2][ue.place-1]);return z.cash=Math.min(99999999,z.cash+_e),z.races=Math.min(9999999,z.races+1),ce.km=Math.min(1e7,ce.km+S.length/1e3),ce.wear=Math.min(85,ce.wear+16),_e}function U(z){let w=[1,2,3,4].includes(z?.version)?z:{},ue=w.version===1,ce=s.map((be,Ue)=>{let Xe=Array.isArray(w.cars)&&w.cars.find(je=>je?.model===Ue);return Xe?{...x(Ue),color:_(Xe.color,0,t.length-1,Ue%t.length),wear:_(Xe.wear,0,85),km:m(Xe.km,0,1e7),setup:c.find(je=>je.id===Xe.setup)?.id??"balance",parts:Object.fromEntries(Object.keys(r).filter(je=>Xe.parts?.[je]===!0).map(je=>[je,!0]))}:Ue===0?x(0):null}).filter(Boolean),xe=d.map((be,Ue)=>{let Xe=w.results?.[Ue],je=[9,11,12,13,15][Ue],C=[3,3,3,2,1][Ue],y=ue?Xe?.points>=je?C:0:_(Xe?.place,0,5),j=w.version===4?_(Xe?.qualified,0,be.required):y&&y<=C?be.required:0;return{place:y,time:ue?0:m(Xe?.time,0,360),qualified:j,legacyTimes:[0,1].map(u=>m((ue?Xe?.times:Xe?.legacyTimes)?.[u],0,180))}}),_e=null,Te=w.job;return ce.some(be=>be.id===Te?.car)&&(Object.hasOwn(r,Te.id)||["service","paint"].includes(Te.id))&&(_e={id:Te.id,car:Te.car,paint:_(Te.paint,0,t.length-1),price:_(Te.price,0,2e5),step:_(Te.step,0,150),revision:Te.revision===3?3:Te.revision===2?2:1,fromStock:Te.fromStock===!0&&Object.hasOwn(r,Te.id)}),{version:4,cash:_(w.cash,0,99999999,4e3),garage:_(w.garage,0,2),tools:_(w.tools,0,1),races:_(w.races,0,9999999),selected:ce.some(be=>be.id===w.selected)?w.selected:ce[0].id,avatar:le(w.avatar),results:xe,cars:ce,job:_e,nordschleife:p(w.nordschleife),nordschleifeFinal:v(w.nordschleifeFinal),inventory:{new:o(w.inventory?.new,Object.keys(r)),old:o(w.inventory?.old,Object.keys(a))}}}let N=Object.freeze([0,1,2,3,4,5,6,7,9,10,8]),b=z=>N.indexOf(z);function M(z){return N.find(w=>z.results[w].qualified<d[w].required)??N.at(-1)}function O(z,w){return b(w)>=0&&(b(w)<=b(M(z))||z.results[w].qualified>=d[w].required)}let q=(z,w)=>b(M(z))>b(w),G=(z,w=z.selected)=>z.cars.find(ue=>ue.id===w),P=z=>[2,6,s.length][z.garage],B=z=>[4300,8100,0][z.garage],V=(z,w)=>Math.max(50,Math.ceil(w.wear*(z.tools?5:8)));function ee(z,w){let ue=r[w],ce=s[z?.model];return ue&&ce?Math.round(ue.cost*ce.partFactor/50)*50:0}function W(z,w){return Math.max(0,ee(z,w)-(r[w]?.cost||0))}function fe(z,w,ue,ce){if(!w||z.job)return 0;if(ue==="service")return w.wear?V(z,w):0;if(ue==="paint")return Number.isInteger(ce)&&t[ce]&&ce!==w.color?450:0;let xe=Object.hasOwn(r,ue)&&r[ue];return xe&&!w.parts[ue]&&(!xe.tier||xe.tier<=b(M(z)))?ee(w,ue):0}function ve(z,w){if(!Object.hasOwn(r,w)||z.job)return!1;let ue=r[w];return ue.cost>z.cash||(ue.tier||0)>b(M(z))||(z.inventory.new[w]||0)>=99?!1:(z.cash-=ue.cost,z.inventory.new[w]=(z.inventory.new[w]||0)+1,!0)}function ge(z,w,ue,ce,xe=!1){let _e=fe(z,w,ue,ce);if(!_e||xe&&(!Object.hasOwn(r,ue)||!z.inventory.new[ue]))return!1;let Te=xe?W(w,ue):_e;return Te>z.cash?!1:(xe&&z.inventory.new[ue]--,z.cash-=Te,z.job={id:ue,car:w.id,paint:ce??0,price:Te,step:0,revision:s[w.model].formula?3:2,fromStock:xe},!0)}function Re(z,w){let ue=z.job;if(!ue)return!1;let ce=G(z,ue.car);if(w){ue.id==="paint"?ce.color=ue.paint:ue.id==="service"?ce.wear=0:ce.parts[ue.id]=!0;let xe=i.GarageRepublicWork;if(xe){let _e=xe.plan(ue.id,ue.revision);for(let[Te,be]of Object.entries(xe.inventory({...ue,step:_e.length},_e).old))z.inventory.old[Te]=Math.min(999,(z.inventory.old[Te]||0)+be)}}else ue.fromStock&&(z.inventory.new[ue.id]=(z.inventory.new[ue.id]||0)+1),z.cash+=ue.price;return z.job=null,!0}function Le(z,w){if(z.job)return!1;let ue=s[w];if(ue){if(ue.tier>b(M(z))||z.cars.length>=P(z)||z.cars.some(xe=>xe.model===w)||ue.cost>z.cash)return!1;z.cash-=ue.cost;let ce=x(w);z.cars.push(ce),z.selected=ce.id}else if(w==="garage"&&B(z)&&z.cash>=B(z))z.cash-=B(z),z.garage++;else if(w==="tools"&&!z.tools&&z.cash>=1450)z.cash-=1450,z.tools=1;else return!1;return!0}function Fe(z){return{model:z.model,color:z.color,wear:z.wear,setup:z.setup,upgrades:Object.keys(r).filter(w=>z.parts[w])}}function ze(z){return!z||!Number.isInteger(z.model)||!s[z.model]||!Number.isInteger(z.color)||!t[z.color]||!Number.isInteger(z.wear)||z.wear<0||z.wear>85||!c.some(w=>w.id===z.setup)||!Array.isArray(z.upgrades)||z.upgrades.length>Object.keys(r).length||z.upgrades.some(w=>!Object.hasOwn(r,w))?null:{model:z.model,color:z.color,wear:z.wear,setup:z.setup,upgrades:[...new Set(z.upgrades)]}}function le(z){return{s:_(z?.s,0,3,h.s),h:_(z?.h,0,3,h.h),o:_(z?.o,0,3,h.o),a:_(z?.a,0,3,h.a)}}function he(z,w){let ue=G(z);return{m:ue.model,c:ue.color,...le(z.avatar),open:!!w}}function Me(z){return!z||!Number.isInteger(z.m)||!s[z.m]||!Number.isInteger(z.c)||!t[z.c]||typeof z.open!="boolean"||["s","h","o","a"].some(w=>!Number.isInteger(z[w])||z[w]<0||z[w]>3)?null:{m:z.m,c:z.c,...le(z),open:z.open}}function Pe(z,w){let ue=s[z.model],ce=Xe=>Number(z.upgrades.includes(Xe)),xe=z.setup==="short",_e=ue.physics,Te=z.setup==="grip",be=_e.mass*(1-.075*ce("weight"));return{physics:{..._e,mass:be,cg:_e.cg*(1-.09*ce("chassis")-.025*ce("weight")),spring:_e.spring+.13*ce("chassis"),damper:_e.damper+.12*ce("chassis"),steer:_e.steer+.09*ce("chassis")+.06*ce("weight"),inertia:_e.inertia*(1-.1*ce("weight")),aero:_e.aero+.16*ce("aero"),shift:_e.shift*(1-.29*ce("gearbox")),gears:_e.gears.map((Xe,je)=>je===_e.gears.length-1?Xe:Xe*(1-.045*ce("gearbox"))),diff:ce("diff"),gripSetup:Te?1:0},speed:ue.speed+3*ce("engine")+8*ce("turbo")+3*ce("gearbox")-3*xe-z.wear*.065,power:ue.power+1.4*ce("engine")+2.4*ce("turbo")+2.3*ce("gearbox")+1.25*ce("weight")+1.8*xe-z.wear*.052,turn:ue.turn+.19*ce("tires")+.13*ce("chassis")+.1*ce("weight")+.14*ce("aero")+(z.setup==="grip"?.13:0)-(w.scene===2&&!ue.gravel?.21:0),brake:ue.brake+6*ce("brakes")+2*ce("tires"),traction:1+.17*ce("diff")+(ue.gravel?.12:0),fluids:ce("cooling")}}function we(z,w,ue,ce){let xe=G(z,ue);if(!xe||!ce)return 0;let _e=d[w],Te=z.results[w],be=Math.round(_e.purse*[1,.7,.5,.32,.2][ce.place-1]);return Te.place=Math.min(Te.place||ce.place,ce.place),Te.time=Math.min(Te.time||ce.time,ce.time),Oe(_e,ce)&&(Te.qualified=Math.min(_e.required,Te.qualified+1)),z.cash+=be,z.races++,xe.km+=_e.length/1e3,xe.wear=Math.min(85,xe.wear+3+w),be}function Oe(z,w){return!!w&&w.place===1}i.GarageRepublicModel={CURRENCY:"\xA4",COLORS:t,PAINT_NAMES:n,MODELS:s,UPGRADES:r,SETUPS:c,AVATAR:l,COURSES:d,CAREER_ORDER:N,careerRank:b,courseUnlocked:O,careerAdvanced:q,clamp:f,load:U,unlocked:M,carOf:G,capacity:P,garagePrice:B,partPrice:ee,stockSurcharge:W,jobPrice:fe,orderJob:ge,closeJob:Re,buyKit:ve,PART_LABELS:a,purchase:Le,spec:Fe,validSpec:ze,tune:Pe,settle:we,qualifies:Oe,recordNordschleife:E,cleanNordschleife:p,NORDSCHLEIFE_FINAL:S,nordschleifeEligible:I,settleNordschleifeFinal:R,avatarOf:le,cardOf:he,validCard:Me}})(globalThis);(function(i){"use strict";let e=i.GarageRepublicModel,{clamp:t}=e,n=1/120,s=3,r=Math.PI*2,a=(u,A,L)=>u+(A-u)*L,o={left:1,right:2,gas:4,brake:8,shift:16,recover:32},c=[{id:"sprint",name:"Streckenduell",value:3},{id:"drag",name:"Drag Race \xB7 \xBC Meile",value:5},{id:"time",name:"Zeitduell",value:7}],l=u=>c.find(A=>A.id===u)??c[0],h=u=>Number.isInteger(u)&&u>=0&&u<=63?u:0,d=u=>((u+Math.PI)%r+r)%r-Math.PI,f=[3,2,6,5],m=[1.9,-1.9,1.9,-1.9],_=["d","x","v","vx","finish","heat","hit","yaw","steering","gear","rpm","shiftLag","resetFor","slip","roll","pitch","load"],x=15,g=e.MODELS.map(({size:[u,A]})=>[u*.49,A*.49]),p=(u,A)=>u.widthAt?u.widthAt(A):u.width,E=(u,A)=>(A%u.length+u.length)%u.length,S=u=>(u=t(u,0,1),u*u*(3-2*u));function v(u,A,L){let F=E(u,A),k=L<0?-1:1,$=u.nordschleifeDevelopment?u.widthAt(A,k):p(u,A);if(u.nordschleifeDevelopment&&u.collisionAt){let D=u.collisionAt(A,k).distance,de=Math.min($+.7,D);return{road:$,kerb:0,asphalt:de,gravel:de,grass:D,barrier:D,pit:0}}let te=.7,X=0,H=3,ne=0;for(let[D,de,J,pe,se,ae,Se]of u.runoffZones||[]){if(J!==k||F<D-22||F>de+22)continue;let Ce=S(Math.min((F-D+22)/34,(de+22-F)/34));te=Math.max(te,.7+(pe-.7)*Ce),X=Math.max(X,se*Ce),H=Math.max(H,3+(ae-3)*Ce),ne=Math.max(ne,Se*Ce)}let ie=u.pit;if(ie&&k===ie.side&&(F>=ie.start||F<=ie.end)){let D=Math.min(F>=ie.start?S((F-ie.start)/36):1,F<=ie.end?S((ie.end-F)/36):1),de=$+1.15,J=$+3.7+(1.15-3.7)*D;return{road:$,kerb:0,asphalt:$+.7,gravel:$+.7,grass:$+3.7,barrier:J,pit:D,pitInner:J+.65,pitOuter:J+.65+ie.width*D}}let me=Math.max(te,ne+.18);return{road:$,kerb:ne,asphalt:$+me,gravel:$+me+X,grass:$+me+X+H,barrier:$+me+X+H,pit:0}}function I(u,A,L){if(!u.geoReference||u.drag)return Math.abs(L)>p(u,A)-.77?"grass":u.scene===2?"dirt":"road";let F=v(u,A,Math.sign(L)),k=Math.abs(L);if(k<=F.road)return"road";let $=u.nordschleifeDevelopment?u.shoulderMaterialAt?.(A,L):null;return $||(k<=F.road+F.kerb?"kerb":k<=F.asphalt?"runoff":k<=F.gravel?"gravel":"grass")}function R(u,A,L){return u.geoReference&&!u.drag?v(u,A,L).barrier:u.drag?u.width+(L>0&&u.scene>=3&&(A<220||A>u.length-240)?4.18:.94):u.scene===2?u.width+(u.theme==="desert"?6.5:5):u.theme==="coast"&&L>0?u.width+2.6:u.width+(L>0&&u.scene>=3&&(A<220||A>u.length-240)?4.18:3.4)}function U(u,A){return u.turns.reduce((L,[F,k,$])=>L+(A>F&&A<F+k?Math.sin((A-F)/k*Math.PI)**1.35*$:0),0)}function N(u,A,L){let F=(L%A+A)%A,k=0;for(;k<u.length-2&&u[k+1][0]<F;)k++;let[$,te]=u[k],[X,H]=u[k+1],ne=t((F-$)/(X-$),0,1);return te+(H-te)*ne*ne*(3-2*ne)}let b=new WeakMap;function M(u,A){if(!Array.isArray(u)||u.length<4||u[0][0]!==0||u.at(-1)[0]!==A||u.at(-1)[1]!==u[0][1]||u.some((H,ne)=>!Array.isArray(H)||H.length!==2||!H.every(Number.isFinite)||ne>0&&H[0]<=u[ne-1][0]))throw Error("Invalid closed elevation profile");let L=u.length-1,F=[],k=[],$=[];for(let H=0;H<L;H++)F.push(u[H+1][0]-u[H][0]),k.push((u[H+1][1]-u[H][1])/F[H]);for(let H=0;H<L;H++){let ne=(H+L-1)%L,ie=k[ne],Q=k[H];if(ie*Q<=0){$.push(0);continue}let me=2*F[H]+F[ne],D=F[H]+2*F[ne];$.push((me+D)/(me/ie+D/Q))}$.push($[0]);let te=F.map((H,ne)=>{let ie=u[ne][1],Q=u[ne+1][1]-ie,me=$[ne]*H,D=$[ne+1]*H;return{d:u[ne][0],h:H,y:ie,a:me,b:3*Q-2*me-D,c:-2*Q+me+D}});function X(H){let ne=(H%A+A)%A,ie=0,Q=L-1;for(;ie<Q;){let de=Math.ceil((ie+Q)/2);te[de].d<=ne?ie=de:Q=de-1}let me=te[ie],D=(ne-me.d)/me.h;return{y:me.y+D*(me.a+D*(me.b+D*me.c)),grade:(me.a+D*(2*me.b+3*D*me.c))/me.h}}return{sample:X,at:H=>X(H).y,gradeAt:H=>X(H).grade}}function O(u,A){if(u.elevationProfile)return b.has(u)||b.set(u,M(u.elevationProfile,u.length)),b.get(u).at(A);let L=u.circuit?(A%u.length+u.length)%u.length:A;return u.hills.reduce((F,[k,$,te])=>F+(L>k&&L<k+$?Math.sin((L-k)/$*Math.PI)**2*te:0),0)}function q(u,A,L,F,k){return A.map(($,te)=>.5*(2*$+(L[te]-u[te])*k+(2*u[te]-5*$+4*L[te]-F[te])*k*k+(3*$-u[te]-3*L[te]+F[te])*k*k*k))}function G(u){let A=u.circuit,L=A.length,F=[],k=J=>A[(J%L+L)%L],$=J=>{let pe=k(J-1),se=k(J),ae=k(J+1),Se=Math.hypot(se[0]-pe[0],se[1]-pe[1]),Ce=Math.hypot(ae[0]-se[0],ae[1]-se[1]),Ye=(se[0]-pe[0])/Se+(ae[0]-se[0])/Ce,Ge=(se[1]-pe[1])/Se+(ae[1]-se[1])/Ce,bt=Math.hypot(Ye,Ge)||1;return[Ye/bt,Ge/bt]};for(let J=0;J<L;J++){let pe=k(J),se=k(J+1),ae=Math.hypot(se[0]-pe[0],se[1]-pe[1]),Se=$(J),Ce=$(J+1),Ye=Math.max(4,Math.ceil(ae/1.5)),Ge=Math.min(ae,Math.hypot(pe[0]-k(J-1)[0],pe[1]-k(J-1)[1])*2.5),bt=Math.min(ae,Math.hypot(se[0]-k(J+2)[0],se[1]-k(J+2)[1])*2.5);for(let _t=0;_t<Ye;_t++){let Ln=_t/Ye,kt=Ln*Ln,wn=kt*Ln;F.push(pe.map((Yi,Kn)=>(2*wn-3*kt+1)*Yi+(wn-2*kt+Ln)*Se[Kn]*Ge+(-2*wn+3*kt)*se[Kn]+(wn-kt)*Ce[Kn]*bt))}}let te=0,X=F.map(([J,pe],se)=>{let[ae,Se]=F[(se+1)%F.length],Ce=ae-J,Ye=Se-pe,Ge=Math.hypot(Ce,Ye),bt=te;return te+=Ge,{x:J,z:pe,dx:Ce,dz:Ye,length:Ge,offset:bt}}),H=u.length/te,ne=8,ie=new Uint32Array(Math.ceil(te/ne)+1);for(let J=0,pe=0;J<ie.length;J++){for(;pe+1<X.length&&X[pe+1].offset<=J*ne;)pe++;ie[J]=pe}function Q(J){let pe=(J/H%te+te)%te,se=Math.floor(pe/ne),ae=ie[se],Se=Math.min(X.length-1,ie[se+1]);for(;ae<Se;){let Ge=Math.ceil((ae+Se)/2);X[Ge].offset<=pe?ae=Ge:Se=Ge-1}let Ce=X[ae],Ye=(pe-Ce.offset)/Ce.length;return{x:(Ce.x+Ce.dx*Ye)*H,z:(Ce.z+Ce.dz*Ye)*H}}function me(J){let pe=Q(J-2.5),se=Q(J+2.5);return Math.atan2(se.x-pe.x,se.z-pe.z)}let D=J=>d(me(J+5)-me(J-5))/10,de=M(u.elevationProfile,u.length);return{...u,sourceLength:te,sampleCount:X.length,widthAt:J=>N(u.widthProfile,u.length,J),heightAt:de.at,gradeAt:de.gradeAt,curvatureAt:D,at(J){return{...Q(J),heading:me(J),y:de.at(J),k:D(J)}}}}function P(u){if(u.geoReference){let X=G(u);if(!u.fictionalGP)return X;let H=[];for(let ne=50;ne<X.length-50;ne+=8){let ie=X.at(ne).k;Math.abs(ie)<.0045||[-24,-16,-8,8,16,24].some(Q=>Math.abs(X.at(ne+Q).k)>Math.abs(ie))||(H.length&&ne-H.at(-1).d<95?Math.abs(ie)>Math.abs(H.at(-1).k)&&(H[H.length-1]={d:ne,k:ie}):H.push({d:ne,k:ie}))}return X.cornerMarkers=H.map(({d:ne,k:ie},Q)=>({d:ne,n:Q+1,name:(ie>0?"Rechts":"Links")+"kurve "+(Q+1)})),X.runoffZones=H.flatMap(({d:ne,k:ie})=>{let Q=ie>0?-1:1,me=Math.max(0,ne-82),D=Math.min(X.length,ne+76);return[[me,D,Q,5.4,Math.min(18,8+Math.abs(ie)*230),4,.85],[me,D,-Q,1.9,0,3,.8]]}),X}let A=u.circuit,L=[];for(let X=0;X<A.length;X++){let H=ne=>A[(X+ne+A.length)%A.length];for(let ne=0;ne<90;ne++)L.push(q(H(-1),H(0),H(1),H(2),ne/90))}let F=0,k=L.map(([X,H],ne)=>{let[ie,Q]=L[(ne+1)%L.length],me=ie-X,D=Q-H,de=Math.hypot(me,D),J=F;return F+=de,{x:X,z:H,dx:me,dz:D,length:de,offset:J}}),$=u.length/F;function te(X){let H=(X/$%F+F)%F,ne=0,ie=k.length-1;for(;ne<ie;){let D=Math.ceil((ne+ie)/2);k[D].offset<=H?ne=D:ie=D-1}let Q=k[ne],me=(H-Q.offset)/Q.length;return{x:(Q.x+Q.dx*me)*$,z:(Q.z+Q.dz*me)*$,heading:Math.atan2(Q.dx,Q.dz)}}return{...u,at(X){let H=te(X),ne=te(X-4),ie=te(X+4);return{...H,y:O(u,X),k:d(ie.heading-ne.heading)/8}}}}function B(u){if(u.circuit)return P(u);let A=0,L=-90,F=0,k=-90,$=[];for(let te=k;te<u.length+720;te+=s)$.push({x:A,y:O(u,te),z:L,heading:F,k:U(u,te)}),F+=U(u,te+s*.5)*s,A+=Math.sin(F)*s,L+=Math.cos(F)*s;return{...u,at(te){let X=t((te-k)/s,0,$.length-1.00001),H=Math.floor(X),ne=X-H,ie=$[H],Q=$[H+1];return{x:ie.x+(Q.x-ie.x)*ne,y:ie.y+(Q.y-ie.y)*ne,z:ie.z+(Q.z-ie.z)*ne,heading:ie.heading+(Q.heading-ie.heading)*ne,k:ie.k+(Q.k-ie.k)*ne}}}}let V=e.COURSES.map(B),ee=e.COURSES.map(u=>B({...u,circuit:null,geoReference:!1,fictionalGP:!1,elevationProfile:null,widthProfile:null,cornerMarkers:null,runoffZones:null,pit:null,name:u.name+" \xB7 Drag Strip",series:"Drag Race",length:402.336,width:6.4,turns:[],hills:[],surface:"Asphalt",scene:u.scene<3?0:u.scene,theme:"drag",drag:!0})),W=[null,{models:[0,1,5,1],parts:["tires","engine"],pace:36,corner:.81},{models:[1,2,2,2],parts:["tires","chassis","diff"],pace:40,corner:.81},{models:[3,6,3,7],parts:["tires","chassis","engine"],pace:49,corner:.83},{models:[3,4,7,8],parts:["tires","chassis","engine","brakes"],pace:54,corner:.84},{models:[7,10,6,8],parts:["tires","chassis","engine","brakes"],pace:63,corner:.9},{models:[2,9,2,9],parts:["tires","chassis","diff","engine","brakes","weight"],pace:46,corner:.88},{models:[8,10,7,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff"],pace:65,corner:.91},{models:[8,11,10,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff","weight"],pace:47,corner:.85},{models:[11,8,10,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff","weight"],pace:49,corner:.86},{models:[11,8,11,11],parts:["tires","chassis","aero","engine","turbo","brakes","diff","weight","gearbox"],pace:50,corner:.87}];function fe(u,A,L=!1,F="sprint"){F=L?l(F).id:"sprint";let k=F==="drag"?ee[u]:V[u],$=L?2:5,te=Array.from({length:$},(X,H)=>{let ne=!L&&H>0,ie=W[u],Q=ne?ie?ie.models[H-1]:Math.min(e.MODELS.length-1,Math.max(0,u-(H%3===0?1:0))):A[H].model,me=ne?{model:Q,color:f[H-1],wear:0,setup:ie?"grip":"balance",upgrades:ie?ie.parts.slice(0,ie.parts.length-(H===1?2:H===3?1:0)):[]}:A[H];return{id:H,bot:ne,profile:me,stats:e.tune(me,k),d:L?0:-Math.floor(H/2)*10,x:L?H?1.8:-1.8:H===0?-1.9:m[H-1],v:0,vx:0,finish:0,heat:0,hit:0,yaw:0,steering:0,gear:1,rpm:0,shiftLag:0,shiftHeld:!1,resetFor:0,resetHeld:!1,impactX:0,slip:0,roll:0,pitch:0,load:0}});return{index:u,track:k,cars:te,online:L,mode:F,countdown:3,elapsed:0,done:!1,acc:0,seq:0,last:-1}}function ve(u,A,L=!1,F=!1){if(!u?.nordschleifeDevelopment||typeof u.roadAt!="function"||!Number.isFinite(u.length)||u.length<=0)throw Error("Development track required");let k=e.validSpec(A);if(!k)throw Error("Invalid development vehicle");let $=fe(8,[k],!1);$.track=u,F&&(L=!0),L||($.cars=$.cars.slice(0,1));let te=$.cars[0];if(te.stats=e.tune(k,u),te.d=0,te.x=0,L)for(let X=1;X<$.cars.length;X++){let H=$.cars[X],ne=F?{model:[11,12,11,13][X-1],color:(k.color+X)%e.COLORS.length,wear:0,setup:"grip",upgrades:Object.keys(e.UPGRADES).filter(Q=>X!==1||Q!=="gearbox")}:null;H.profile=ne||{...k,color:(k.color+X)%e.COLORS.length,upgrades:[...k.upgrades]},H.stats=e.tune(H.profile,u),H.d=-X*8;let ie=e.MODELS[H.profile.model].size[0]/2+.2;H.x=t(X%2?1.5:-1.5,-u.widthAt(H.d,-1)+ie,u.widthAt(H.d,1)-ie)}return $.development=!0,$.nordschleifeCareer=F,$}function ge(u,A,L="sprint"){if(!u?.nordschleifeDevelopment||typeof u.roadAt!="function"||!Number.isFinite(u.length)||u.length<2e4||u.length>21500)throw Error("Nordschleife development track required");if(!Array.isArray(A)||A.length!==2)throw Error("Two vehicle profiles required");let F=A.map($=>e.validSpec($));if(F.some($=>!$))throw Error("Invalid duel vehicle");if(!["sprint","time"].includes(L))throw Error("Unsupported duel mode");let k=fe(8,F,!0,L);k.track=u,k.development=!0;for(let $ of k.cars){$.stats=e.tune($.profile,u);let te=e.MODELS[$.profile.model].size[0]/2+.2;$.d=0,$.x=t($.id?1.8:-1.8,-u.widthAt(0,-1)+te,u.widthAt(0,1)-te)}return k}function Re(u,A,L,F,k){let $=u.stats.speed,te=u.stats.physics,X=te.gears;u.shiftLag=Math.max(0,u.shiftLag-k);let H=$*X[u.gear-1];if(u.rpm=t(.17+u.v/Math.max(1,H)*.83+(A&&u.v<3?.13:0),.16,1.1),F.drag?L&&!u.shiftHeld:u.rpm>.95&&u.shiftLag===0){if(u.gear<X.length){let Q=u.rpm>=.83&&u.rpm<=1.035;u.shiftLag=F.drag?Q?te.shift:te.shift+.37:te.shift,u.gear++}}else!F.drag&&u.gear>1&&u.shiftLag===0&&u.v<$*X[u.gear-2]*.74&&u.gear--;u.shiftHeld=L;let ne=.93+.13*Math.exp(-(((u.rpm-te.peak)/.4)**2)),ie=t((.36/X[u.gear-1])**.1,.91,1.08);return{cap:F.drag?H:$,torque:(u.shiftLag>0?.3:F.drag&&u.rpm>1.035?.065:1)*ne*ie*te.torque}}let Le=(u,A)=>Math.min(.72,u.aero*(A/55)**2),Fe=u=>1+t((.48-u.cg)*.3,-.04,.055),ze=(u,A,L=1)=>u.turn*L*Fe(u.physics)*(1+.6*Le(u.physics,A)*Math.min(1,L));function le(u,A,L=1){return 9.4*1.28*ze(u,A,L)}function he(u,A,L=1){if(A<8e-4)return u.speed;let F=le(u,0,L)*.86,k=u.physics,$=.6*Math.min(1,L),te=A-F*$*k.aero/3025,X=te>0?Math.sqrt(F/te):1/0,H=Math.sqrt(F*(1+$*.72)/A);return Math.min(u.speed,X,H)}function Me(u,A,L=1,F=1){let k=u.physics,$=t((1450/k.mass)**.1,.93,1.08),te=L*u.turn*(1+.3*k.aero*t((A/65)**2,0,1.65));return Math.min(u.brake*$,9.81*te*(.8+u.brake*.012)*F)}function Pe(u,A,L=1,F=0,k=0){let $=A*A*Math.abs(k)/Math.max(1,le(u,A,L)*.95),te=Math.sqrt(1-Math.min(.8,$*$*.36)),X=.65+A*.018+A*A*(14e-5+Le(u.physics,A)*25e-6);return Math.max(.5,Me(u,A,L,te)+X+9.81*F)}function we(u,A,L,F,k,$){let te=u.stats,X=te.physics,H=u.v,ne=A.geoReference?I(A,u.d,u.x):null,ie=ne?{road:1,kerb:.9,runoff:.82,gravel:.4,grass:.48}[ne]??1:L?.53:F?.8*X.gravel:1,Q=Le(X,H),me=t(u.load||0,-.32,.32),D=t(X.front-me,.3,.72),de=X.drive==="AWD"?1.09:X.drive==="FWD"?.94+D*.1:.94+(1-D)*.13,J=ze(te,H,ie),pe=t((1450/X.mass)**.1,.93,1.08),se=t(1+(X.steer-1)*.27+(1-X.inertia)*.11,.87,1.17),ae=X.drive==="FWD"?1+.035*(k?1:0):X.drive==="RWD"?1-.035*(k?1:0):1;return{grip:J,front:D,driveGrip:de,massFactor:pe,lowAgility:se,gripBias:ae,downforce:Q,material:ne}}let Oe=(u,A)=>u.curvatureAt?u.curvatureAt(A):u.at(A).k;function z(u,A){if(A.drag)return u.stats.speed;let L=u.v,F=u.stats.physics,k=u.stats,te=A.scene===2?.8*F.gravel:1,X=ze(k,L,te),H=6.8*t(X,.72,1.5),ne=t(L*L/(2*H)+L*.42,45,210),ie=k.speed;for(let Q=0;Q<=ne;Q+=8){let me=Math.abs(Oe(A,u.d+Q));if(me<8e-4)continue;let D=he(k,me,te),de=Math.max(0,Q-L*.3-7);ie=Math.min(ie,Math.sqrt(D*D+2*H*de))}return ie}function w(u,A){u.x=A.drag?u.id?1.8:-1.8:0,u.yaw=0,u.steering=0,u.slip=0,u.roll=0,u.pitch=0,u.load=0,u.vx=0,u.v=0,u.gear=1,u.resetFor=1.5,u.impactX=0,u.hit=0}function ue(u,A,L,F){let k=u.stats,$=!!(L&o.gas),te=!!(L&o.brake),X=!!(L&o.recover),H=+!!(L&o.right)-+!!(L&o.left);if(X&&!u.resetHeld&&u.resetFor<=0&&w(u,A),u.resetHeld=X,u.resetFor>0){u.resetFor=Math.max(0,u.resetFor-F);return}let ne=A.at(u.d),ie=p(A,u.d)-.77,Q=A.geoReference?I(A,u.d,u.x):null,me=Q?Q==="grass"||Q==="gravel":Math.abs(u.x)>ie,D=A.scene===2&&!A.drag,de=Re(u,$,!!(L&o.shift),A,F),J=k.physics,pe=we(u,A,me,D,$,te),{grip:se,driveGrip:ae,massFactor:Se,lowAgility:Ce,gripBias:Ye,downforce:Ge}=pe,bt=J.wheelbase,_t=9.4*se*(A.drag?1:1.28)*(te?.95:1)*(1+(Ce-1)*t(1-u.v/45,0,1)),Ln=Math.atan(bt*_t/Math.max(18,u.v*u.v)),kt=t(Ln*1.45,.012,.39*Ce),wn=H*kt,Yi=H&&Math.sign(u.steering)!==H,Kn=(H?Yi?17:11.5-t(u.v/28,0,1)*2:19)*J.steer/Math.sqrt(J.inertia);u.steering+=(wn-u.steering)*(1-Math.exp(-F*Kn));let xi=u.v*Math.tan(u.steering)/bt,$n=u.v*Math.abs(xi),Zi=t(($n/_t-.63)/.85,0,1),Hs=J.drive==="FWD"?$?.23:.12:J.drive==="AWD"?.085:.035,Gs=J.drive==="RWD"&&$?.23*(1-.55*J.diff)*(1-.32*J.gripSetup):0,Zr=_t/Math.max(5,u.v),Ji=z(u,A),Ki=t(($n/_t-.6)/.9,0,1),Jr=t(xi,-Zr,Zr)*(1-Hs*Ki+Gs*Ki*.85),Qo=Math.max(0,$n-_t)*(.12+.025*J.inertia),jn=me?Q==="gravel"||!Q&&D?"gravel":"grass":null,Y=(jn?Math.min(de.cap*.38,jn==="gravel"?16:20):de.cap)*(1-Math.max(0,u.heat-.63)*.23),re=.65+u.v*.018+u.v*u.v*(14e-5+Ge*25e-6),oe=t(1-Zi*(J.drive==="FWD"?.12:J.drive==="RWD"?.07:.025)*(1-.55*J.diff),.78,1),ye=9.81*(se/ze(k,u.v)*(k.turn*(1+.3*J.aero*t((u.v/65)**2,0,1.65))))*(1+Ge*.08),Ae=J.drive==="AWD"?.96:J.drive==="FWD"?t(pe.front+.12,.54,.79):t(1-pe.front+.19,.57,.88),De=Math.sqrt(1-Math.min(.8,($n/_t)**2*.36)),Ie=A.drag||Ji>=k.speed-.5?0:t((u.v-Ji*1.12-2)*.9,0,4),Ve=A.drag||Ji>=k.speed-.5?1:t(1-Math.max(0,u.v-Ji*1.1-1)*.07,.4,1),He=$&&!te?Math.min(k.power*k.traction*de.torque*Se*ae*oe*(1-Math.min(.93,(u.v/Math.max(1,Y))**3)),ye*Ae*De)*Ve:0,Be=Math.max(Ie,te?Me(k,u.v,se/ze(k,u.v),De):0),Ke=u.v,nt=A.nordschleifeDevelopment?.25:.12,ft=A.geoReference?t(A.gradeAt?A.gradeAt(u.d):(A.at(u.d+4).y-A.at(u.d-4).y)/8,-nt,nt):0,at=jn==="gravel"?.45+.075*u.v+.009*u.v*u.v:jn==="grass"?.35+.065*u.v+.006*u.v*u.v:Q==="runoff"?.38:Q==="kerb"?.2:0,it=jn?Math.max(0,u.v-Y)*.45:0;u.v=t(u.v+(He-re-Qo-Be-at-it-9.81*ft)*F,0,jn?de.cap+10:Y+10);let ke=(u.v-Ke)/F,lt=t(ke*J.cg/(9.81*bt),-.3,.3);u.load+=(lt-u.load)*(1-Math.exp(-F*(4+5*J.damper)));let et=J.drive==="RWD"?1.18:J.drive==="FWD"?.78:.67,Vt=(D?.17:.105)*et*(1-.3*J.diff)*(1-.2*J.gripSetup),Qn=t(($n-_t)*.003+Gs*Ki*.39+Hs*Ki*.075,0,Vt)*Math.sign(u.steering)*Ye;u.slip+=(Qn-u.slip)*(1-Math.exp(-F*(D?5.5:9)*J.damper));let Ut=(Q==="kerb"?.012:Q==="gravel"?.018:Q==="grass"?.012:D&&J.travel?.009:0)*Math.sin(u.d*1.1)*Math.sin(u.d*.37)*t(u.v/24,0,1),vi=t(-Jr*u.v/9.81*J.cg*.06/(J.spring+.25)+Ut,-.095,.095),ct=t(u.load*.2/(J.spring+.25)+Ut*.65,-.065,.065),Ht=1-Math.exp(-F*(4+6*J.damper));u.roll+=(vi-u.roll)*Ht,u.pitch+=(ct-u.pitch)*Ht;let Gt=u.yaw-u.slip,It=u.v*Math.cos(Gt),Pt=u.v*Math.sin(Gt)+u.impactX,Ws=It*F/t(1-ne.k*u.x,.56,1.54);u.d=Math.max(-36,u.d+Ws),u.yaw=d(u.yaw+Jr*F-d(A.at(u.d).heading-ne.heading)),u.vx=Pt,u.x+=Pt*F,u.impactX*=Math.exp(-F*5.2),u.heat=t(u.heat+($&&u.v>Y*.72?.043:-.115)*F*(k.fluids?.45:1),0,1)}function ce(u,A,L){let{track:F,elapsed:k,cars:$}=A,te=Math.max(Math.abs(Oe(F,u.d+10)),Math.abs(Oe(F,u.d+30)),Math.abs(Oe(F,u.d+55))),X=[0,-1.7,-.4,1.2,2.5][u.id],H=u.stats.physics,ne=A.nordschleifeCareer?u.id===0?{pace:u.stats.speed*.72,corner:.87}:{pace:Math.min(u.stats.speed*.7,[0,55,59,57,62][u.id]),corner:[.87,.83,.84,.85,.85][u.id]}:W[A.index],ie=Math.min(u.stats.speed*.96,(ne?.pace??F.pace)+X+Math.sin(u.d/135+u.id)*1.8,he(u.stats,te,F.scene===2?.8*H.gravel:1)*(ne?ne.corner+(u.id-2)*.018:.78+u.id*.024)),Q=(m[u.id-1]??0)+Math.sin(u.d/76+u.id)*.49+Math.sin(k*.41+u.id)*.36,me=$.find(J=>J!==u&&!J.finish&&J.d>u.d&&J.d<u.d+5+u.v*.27&&Math.abs(J.x-Q)<1.9&&J.v+1<u.v);if(me){let J=t(me.x+(me.x<=0?2.45:-2.45),-p(F,u.d)+1.25,p(F,u.d)-1.25);$.some(pe=>pe!==u&&Math.abs(pe.d-u.d)<6&&Math.abs(pe.x-J)<1.9)||(Q=J),Math.abs(u.x-me.x)<1.85&&(ie=Math.min(ie,me.v+Math.max(0,me.d-u.d-4.9)*.95))}if(F.nordschleifeDevelopment){let pe=Math.min(F.widthAt(u.d,-1),F.widthAt(u.d+u.v*.6,-1)),se=Math.min(F.widthAt(u.d,1),F.widthAt(u.d+u.v*.6,1));Q=t(Q,-pe+1.15,se-1.15)}u.v+=t(ie-u.v,-Math.min(15,u.stats.brake*.8)*L,(7.3+u.id*.4+(ne?1.5:0))*t(u.stats.power/13,.82,ne?1.4:1.14)*L),u.vx=t((Q-u.x)*1.25,-2.7,2.7)*t(u.v/6,0,1)+u.impactX,u.x+=u.vx*L;let D=Math.atan2(u.vx,Math.max(2,u.v)),de=Math.atan(F.at(u.d+u.v*.14).k*H.wheelbase)+(D-u.yaw)*1.6;u.steering+=(t(de,-.3,.3)-u.steering)*Math.min(1,L*7),u.yaw+=d(D-u.yaw)*Math.min(1,L*6.8),u.d+=u.v*Math.cos(u.yaw)*L,u.impactX*=Math.exp(-L*4.8)}function xe(u){let[A,L]=g[u.profile.model],F=Math.sin(u.yaw),k=Math.cos(u.yaw);return{width:A,length:L,s:F,c:k}}function _e(u,A){let L=Math.sign(u.x),{width:F,length:k,s:$,c:te}=xe(u),X=R(A,u.d,L)-F*Math.abs(te)-k*Math.abs($);if(Math.abs(u.x)<=X)return;u.x=L*X;let H=u.vx*L;H<=.5||(u.v=Math.max(0,u.v-H*.54),u.impactX=t(u.impactX-H*L*.68,-8,8),u.yaw*=.77,H>1.3&&(u.hit=Math.max(u.hit,t(.19+H*.009,.2,.44))))}function Te(u,A){let L=A.x-u.x,F=A.d-u.d;if(u.finish||A.finish||u.resetFor||A.resetFor||Math.abs(L)>5||Math.abs(F)>5)return;let k=xe(u),$=xe(A),te=(se,ae,Se)=>se.width*Math.abs(ae*se.c-Se*se.s)+se.length*Math.abs(ae*se.s+Se*se.c),X=1/0,H=0,ne=0;for(let[se,ae]of[[k.c,-k.s],[k.s,k.c],[$.c,-$.s],[$.s,$.c]]){let Se=L*se+F*ae,Ce=te(k,se,ae)+te($,se,ae)-Math.abs(Se);if(Ce<=0)return;Ce<X&&(X=Ce,H=se*(Math.sign(Se)||1),ne=ae*(Math.sign(Se)||1))}let ie=u.stats.physics.mass,Q=A.stats.physics.mass,me=Q/(ie+Q),D=ie/(ie+Q),de=X+.012;u.x-=H*de*me,A.x+=H*de*D,u.d=Math.max(-36,u.d-ne*de*me),A.d=Math.max(-36,A.d+ne*de*D);let J=(u.vx-A.vx)*H+(u.v*k.c-A.v*$.c)*ne;if(J<=.2)return;let pe=Math.min(J*1.08,40);u.v=t(u.v-pe*me*ne*k.c,0,u.stats.speed+10),A.v=t(A.v+pe*D*ne*$.c,0,A.stats.speed+10),u.impactX=t(u.impactX-H*pe*me,-9,9),A.impactX=t(A.impactX+H*pe*D,-9,9);for(let[se,ae]of[[u,-1],[A,1]])se.yaw=d(se.yaw+H*ae*Math.min(.1,pe*.007/se.stats.physics.inertia)),se.v*=1-Math.min(.095,J*.009),J>1.25&&(se.hit=Math.max(se.hit,t(.18+J*.014,.2,.5)))}function be(u,A,L){if(!u.done)for(u.acc+=t(A,0,.2);u.acc>=n&&!u.done;){if(u.acc-=n,u.countdown>0){u.countdown=Math.max(0,u.countdown-n);continue}u.elapsed+=n;for(let F of u.cars)F.finish||(F.hit=Math.max(0,F.hit-n),F.bot?ce(F,u,n):ue(F,u.track,h(L[F.id]),n));if(u.mode!=="time")for(let F=0;F<u.cars.length;F++)for(let k=F+1;k<u.cars.length;k++)Te(u.cars[F],u.cars[k]);for(let F of u.cars)F.finish||(_e(F,u.track),F.d>=u.track.length&&(F.d=u.track.length,F.finish=u.elapsed));u.done=u.online?u.cars.every(F=>F.finish)||u.elapsed>=(u.development?1800:320):!!u.cars[0].finish||u.elapsed>=(u.development?1800:320)}}function Ue(u){return[...u.cars].sort((A,L)=>(A.finish||1/0)-(L.finish||1/0)||L.d-A.d||A.id-L.id)}function Xe(u,A){let L=u.cars[A];return L?.finish?{place:Ue(u).indexOf(L)+1,time:L.finish}:null}function je(u){return{seq:u.seq++,countdown:Math.round(u.countdown*100),elapsed:Math.round(u.elapsed*100),done:u.done,cars:u.cars.map(A=>_.map(L=>Math.round(A[L]*100)/100))}}function C(u,A){let L=u.development&&u.online?1800:320;return!A||!Number.isSafeInteger(A.seq)||A.seq<=u.last||typeof A.done!="boolean"||!Number.isInteger(A.countdown)||A.countdown<0||A.countdown>301||!Number.isInteger(A.elapsed)||A.elapsed<0||A.elapsed>L*100+2||!Array.isArray(A.cars)||A.cars.length!==2||A.cars.some(F=>!Array.isArray(F)||F.length!==_.length||F.some(k=>!Number.isFinite(k)||Math.abs(k)>u.track.length+10))||A.cars.some((F,k)=>F[9]>u.cars[k].stats.physics.gears.length||F[0]<-38||Math.abs(F[1])>R(u.track,F[0],Math.sign(F[1]))+.08||F[2]<0||F[2]>120||F[4]<0||F[4]>L+.02||F[5]<0||F[5]>1||Math.abs(F[7])>3.16||F[9]<1||F[9]>7||F[10]<0||F[10]>1.1||Math.abs(F[13])>.3||Math.abs(F[14])>.11||Math.abs(F[15])>.08||Math.abs(F[16])>.33)?!1:(u.last=A.seq,u.countdown=A.countdown/100,u.elapsed=A.elapsed/100,u.done=A.done,u.cars.forEach((F,k)=>_.forEach(($,te)=>{F[$]=A.cars[k][te]})),!0)}let y=new WeakMap;function j(u){if(y.has(u))return y.get(u);let A=Array.from({length:161},(D,de)=>u.at(u.length*de/160)),L=A.map(D=>D.x),F=A.map(D=>D.z),k=Math.min(...L),$=Math.max(...L),te=Math.min(...F),X=Math.max(...F),H=76/Math.max(1,$-k,X-te),ne=(k+$)/2,ie=(te+X)/2,Q=D=>[46+(D.x-ne)*H,46-(D.z-ie)*H],me={points:A.map(Q),at:D=>Q(u.at(t(D,0,u.length)))};return y.set(u,me),me}i.GarageRepublicRace={FLAG:o,MODES:c,VERSION:x,findMode:l,tracks:V,dragTracks:ee,roundAngle:d,barrier:R,create:fe,createDevelopmentRace:ve,createNordschleifeDuel:ge,step:be,order:Ue,verdict:Xe,frame:je,receive:C,courseMap:j,dynamics:we,cornerSpeed:z,widthAt:p,gpEdge:v,surfaceAt:I,lateralLimit:le,apexSpeed:he,brakeForceFor:Me,brakingDeceleration:Pe,makeElevationProfile:M}})(globalThis);(function(i){"use strict";let e=(r,a,o)=>Math.max(a,Math.min(o,r)),t=(r,a)=>(r%a+a)%a,n=r=>t(r+Math.PI,2*Math.PI)-Math.PI;function s(r,a=null,o=null,c=null){if(r?.schema!==1||r.status!=="unreviewed-road-surface-candidate"||r.crs!=="EPSG:25832"||r.verticalDatum!=="DHHN2016 (EPSG:7837)"||!Array.isArray(r.originUTM)||r.originUTM.length!==2||!r.originUTM.every(Number.isFinite)||!Array.isArray(r.rows)||r.rows.length<5)throw Error("Registered development surface required");let l=r.rows.map((P,B)=>{if(!Array.isArray(P)||P.length!==16||!P.every(Number.isFinite)||P[5]<2.4||P[5]>11||P[6]<2.4||P[6]>11||P[7]<200||P[13]>800||P.slice(7,14).some(V=>V<200||V>800)||!Number.isInteger(P[14])||P[14]<0||P[14]>2||!Number.isInteger(P[15])||P[15]<0||P[15]>15||B&&P[0]<=r.rows[B-1][0])throw Error("Invalid candidate row "+B);return P.slice()}),h=l.length-1,d=l[h][0],f=o?o.rows:null;if(o&&(o.schema!==1||o.status!=="gameplay-barrier-candidates"||o.originUTM?.length!==2||o.originUTM.some((P,B)=>P!==r.originUTM[B])||!Array.isArray(f)||f.length!==l.length||f.some((P,B)=>!Array.isArray(P)||P.length!==5||!P.every(Number.isFinite)||Math.abs(P[0]-l[B][0])>.001||P[1]<l[B][5]+.149||P[2]<l[B][6]+.149||P[1]>24.01||P[2]>24.01||![0,1,2].includes(P[3])||![0,1,2].includes(P[4]))||f.at(-1).slice(1).some((P,B)=>P!==f[0][B+1])))throw Error("Invalid collision registration");let m=c?.rows;if(c&&(c.schema!==1||c.status!=="aerial-shoulder-material-candidates"||c.originUTM?.length!==2||c.originUTM.some((P,B)=>P!==r.originUTM[B])||c.stepM!==.5||c.binsPerSide!==6||!Array.isArray(m)||m.length!==l.length||m.some((P,B)=>!Array.isArray(P)||P.length!==13||Math.abs(P[0]-l[B][0])>.001||P.slice(1).some(V=>![0,1,2].includes(V)))||m.at(-1).slice(1).some((P,B)=>P!==m[0][B+1])))throw Error("Invalid shoulder material registration");let _=new Map;if(a){if(a.schema!==1||a.status!=="local-dgm1-road-detail-candidates"||a.columns!==25||a.originUTM?.length!==2||a.originUTM.some((P,B)=>P!==r.originUTM[B])||!a.profiles)throw Error("Detail registration mismatch");for(let[P,B]of Object.entries(a.profiles)){let V=Number(P),ee=l[V];if(!Number.isInteger(V)||V<0||V>=h||!Array.isArray(B)||B.length!==25||B.some(W=>!Number.isFinite(W)||W<200||W>800)||[0,12,24].some((W,fe)=>Math.abs(B[W]-ee[[7,10,13][fe]])>.0011))throw Error("Invalid detail profile "+P);_.set(V,B.slice())}}function x(P){return _.has(P%h)||_.has((P+1)%h)?25:7}function g(P,B,V){let ee=l[P],W=2*B/(V-1)-1,fe=W<0?W*ee[5]:W*ee[6],ve=V===25?_.get(P%h):null,ge=(W+1)*3,Re=Math.min(5,Math.floor(ge)),Le=ge-Re,Fe=ve?ve[B]:ee[7+Re]*(1-Le)+ee[8+Re]*Le;return[ee[1]+ee[3]*fe,Fe,ee[2]+ee[4]*fe]}if(l[0][0]!==0||l[h].slice(1).some((P,B)=>Math.abs(P-l[0][B+1])>1e-6))throw Error("Open development surface");let p=new Float64Array(h+1);for(let P=0;P<h;P++){let B=l[P],V=l[P+1],ee=Math.hypot(V[1]-B[1],V[2]-B[2]),W=V[0]-B[0];if(W<.1||W>6||ee/W<.5||ee/W>1.02)throw Error("Invalid metric sample spacing "+P);p[P+1]=p[P]+Math.hypot(ee,V[10]-B[10])}let E=p[h],S=l[0][10];function v(P,B=p){let V=t(P,B[h]),ee=0,W=h-1;for(;ee<W;){let fe=Math.ceil((ee+W)/2);B[fe]<=V?ee=fe:W=fe-1}return[ee,(V-B[ee])/(B[ee+1]-B[ee])]}let I=Float64Array.from(l,P=>P[0]),R=(P,B,V)=>P+(B-P)*V;function U(P){let[B,V]=v(P),ee=l[B],W=l[B+1];return{x:R(ee[1],W[1],V),z:R(ee[2],W[2],V),y:R(ee[10],W[10],V)-S}}function N(P){let B=U(P-4),V=U(P+4);return Math.atan2(V.x-B.x,V.z-B.z)}let b=P=>n(N(P+5)-N(P-5))/10;function M(P){let[B,V]=v(P),ee=l[B],W=l[B+1],fe=U(P),ve=N(P);return{...fe,heading:ve,k:b(P),left:R(ee[5],W[5],V),right:R(ee[6],W[6],V),heights:ee.slice(7,14).map((ge,Re)=>R(ge,W[7+Re],V)-S),flags:ee[15]|W[15]}}function O(P,B=0){let V=M(P),ee=e(B,-V.left,V.right),[W,fe]=v(P),ve=x(W),ge=(ve-1)/2,Re=e(ee<0?ge+ge*ee/V.left:ge+ge*ee/V.right,0,ve-1),Le=Math.min(ve-2,Math.floor(Re)),Fe=Re-Le,ze=(z,w)=>{let ue=g(z,w,ve);return ue[1]-=S,ue},le=ze(W,Le),he=ze(W,Le+1),Me=ze(W+1,Le),Pe=ze(W+1,Le+1),we=le.map((z,w)=>fe+Fe<=1?z+fe*(Me[w]-z)+Fe*(he[w]-z):Pe[w]+(1-fe)*(he[w]-Pe[w])+(1-Fe)*(Me[w]-Pe[w])),Oe=B-ee;return{x:we[0]+Math.cos(V.heading)*Oe,z:we[2]-Math.sin(V.heading)*Oe,y:we[1],heading:V.heading,k:V.k,flags:V.flags}}function q(P){let[B,V]=v(P);return R(I[B],I[B+1],V)}function G(P){let[B,V]=v(P,I);return R(p[B],p[B+1],V)}return{name:"Nordschleife \xB7 Entwicklung",series:"Geometriepr\xFCfung",setting:"Eifel \xB7 vorl\xE4ufige Referenz",surface:"Asphalt",length:E,planarLength:d,elevationOrigin:S,width:4.5,scene:3,theme:"nordschleife-dev",geoReference:!0,nordschleifeDevelopment:!0,circuit:!0,target:1,limit:1800,required:1,purse:0,pace:42,turns:[],hills:[],runoffZones:[],cornerMarkers:[],originUTM:r.originUTM.slice(),sampleCount:h,at:P=>({...U(P),heading:N(P),k:b(P)}),section:M,roadAt:O,columnsAt:x,vertexAt:g,detailProfileCount:_.size,planarAt:q,distanceAtPlanar:G,curvatureAt:b,heightAt:P=>U(P).y,gradeAt:P=>{let B=U(P-4),V=U(P+4);return(V.y-B.y)/Math.max(.1,Math.hypot(V.x-B.x,V.z-B.z))},shoulderMaterialAt:m?(P,B)=>{let[V,ee]=v(P),W=B<0?-1:1,fe=W<0?5:6,ve=R(l[V][fe],l[V+1][fe],ee),ge=Math.abs(B)-ve;if(ge<=0||ge>=3)return null;let Re=1+(W>0?6:0)+Math.floor(ge/.5),Le=m[V][Re],Fe=m[V+1][Re];return Le===Fe?Le===1?"runoff":Le===2?"grass":null:null}:null,collisionAt:f?(P,B)=>{let[V,ee]=v(P),W=f[V],fe=f[V+1],ve=B<0?1:2;return{distance:R(W[ve],fe[ve],ee),source:W[ve+2]===fe[ve+2]?W[ve+2]:2}}:null,widthAt:(P,B)=>{let[V,ee]=v(P),W=l[V],fe=l[V+1],ve=R(W[5],fe[5],ee),ge=R(W[6],fe[6],ee);return B<0?ve:B>0?ge:Math.min(ve,ge)}}}i.GarageRepublicNordschleife={createTrack:s}})(globalThis);(function(i){"use strict";function e(t,n,s=10){if(t.length%3||n.length%3||!(s>0))throw Error("Invalid terrain geometry");let r=new Map,a=(o,c)=>Math.floor(o/s)+","+Math.floor(c/s);for(let o=0;o<n.length;o+=3){let c=n[o]*3,l=n[o+1]*3,h=n[o+2]*3,d=Math.min(t[c],t[l],t[h]),f=Math.max(t[c],t[l],t[h]),m=Math.min(t[c+2],t[l+2],t[h+2]),_=Math.max(t[c+2],t[l+2],t[h+2]);for(let x=Math.floor(d/s);x<=Math.floor(f/s);x++)for(let g=Math.floor(m/s);g<=Math.floor(_/s);g++){let p=x+","+g;r.has(p)||r.set(p,[]),r.get(p).push(o)}}return(o,c)=>{let l=r.get(a(o,c));if(!l)return null;let h=null;for(let d of l){let f=n[d]*3,m=n[d+1]*3,_=n[d+2]*3,x=t[m]-t[f],g=t[m+2]-t[f+2],p=t[_]-t[f],E=t[_+2]-t[f+2],S=o-t[f],v=c-t[f+2],I=x*E-g*p;if(Math.abs(I)<1e-10)continue;let R=(S*E-v*p)/I,U=(x*v-g*S)/I;if(R<-1e-5||U<-1e-5||R+U>1.00001)continue;let N=t[f+1]+R*(t[m+1]-t[f+1])+U*(t[_+1]-t[f+1]);(h===null||N>h)&&(h=N)}return h}}i.GarageRepublicGroundContact={createHeightIndex:e}})(globalThis);var Ne=i=>document.getElementById(i),yt=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);return e.json()},[Hr,ad,Hi,Fs]=await Promise.all([yt("assets/reference.json"),yt("assets/terrain/manifest.json"),yt("assets/scene/manifest.json"),yt("assets/road-preview.json")]);if(Fs.status!=="provisional-road-preview-only"||Fs.originUTM.some((i,e)=>Math.abs(i-Hr.originUTM[e])>.001)||Fs.rows.length!==Hr.samples.length)throw Error("Road preview registration mismatch");var Mt=Hr.originUTM,Wi=Hr.samples,mi=Hr.planarLengthM,sn=await yt("assets/review-config.json"),Os=sn.landmarks?await yt("assets/named-sectors.json"):null;if(Os&&(Os.status!=="landmark-review-not-survey"||Os.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Landmark registration mismatch");var tn=sn.candidateSurface?await yt("assets/road-surface-candidates.json"):null;if(tn&&(tn.status!=="unreviewed-road-surface-candidate"||tn.rows.length!==Wi.length||tn.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||tn.rows.some((i,e)=>i.length!==16||Math.abs(i[0]-Wi[e][0])>.002)))throw Error("Candidate surface registration mismatch");if(ad.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Hi.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001))throw Error("Asset registration mismatch");var qt=globalThis.GarageRepublicRace,Nc=globalThis.GarageRepublicModel,od={model:0,color:0,wear:0,setup:"grip",upgrades:[]},Fc=new URLSearchParams(location.hash.slice(1)),wc=Fc.get("session"),yc=Fc.get("surface"),Sn=Fc.get("career")==="1"&&!!wc&&window.parent!==window,ld=0,Ec=!1,zr=!1,Zo=!1,Dn=od;try{Dn=Nc.validSpec(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("vehicle")||"null"))||od}catch{}var cd=Nc.MODELS[Dn.model],Tc=sn.roadDetail?await yt("assets/road-detail.json"):null,Gr=sn.collision?await yt("assets/collision.json"):null,Jo=sn.shoulderMaterials?await yt("assets/shoulder-materials.json"):null,dt=tn?globalThis.GarageRepublicNordschleife.createTrack(tn,Tc,Gr,Jo):null,vt=new dr;vt.background=new qe("#a9c5d5");vt.fog=new ur("#a9c5d5",.00135);var un=new Wo({antialias:!0,powerPreference:"high-performance"});un.setPixelRatio(Math.min(1.7,devicePixelRatio));un.outputColorSpace=Dt;Ne("view").appendChild(un.domElement);var Pn=new Ot(64,1,.4,2500);vt.add(new wr("#d8efff","#52613a",2.1));var hd=new Tr("#fff0d4",2.1);hd.position.set(-600,1100,500);vt.add(hd);var gt=i=>new ln({color:i,roughness:1,side:Lt}),Z0=gt("#788959"),J0=gt("#c5b9a2"),K0=gt("#626164"),$0=gt("#365d37"),j0=gt("#695342"),Q0=gt("#b7b8b2"),e_=gt("#4f626d"),t_=gt("#5c6366"),n_=gt("#384d58"),i_=gt("#7c8486"),s_=gt("#999d9c"),r_=qu,zs={high:{pixel:1.7,near:340,sceneRadius:2,roadRadius:4},balanced:{pixel:1.25,near:250,sceneRadius:2,roadRadius:3},low:{pixel:1,near:170,sceneRadius:2,roadRadius:2}},_i="high",Zu=new Z,Ju=1/0;function Oc(i=!1){if(!i&&Math.abs(rt-Ju)<35)return;Ju=rt,Zu.copy(gi(rt));let e=zs[_i];for(let t of en.values()){let n=t.userData.treeLod;if(!n)continue;let s=Zu.distanceToSquared(n.center)<e.near*e.near;n.crowns.visible=s,n.trunks.visible=s,n.far.visible=!s}}var a_=new Ii({color:"#e4b124",depthTest:!0}),o_=gt("#787b78"),l_=gt("#575b5c"),c_=gt("#a2aab0"),h_=gt("#758078"),u_=gt("#b5b3a9"),d_=gt("#575b60"),f_=gt("#8f9494"),nn=sn.cutout?await yt("assets/cutout/manifest.json"):null;if(Tc&&Tc.surfaceSha256!==nn?.surfaceSha256)throw Error("Detailed surface checksum mismatch");if(Gr&&Gr.surfaceSha256!==nn?.surfaceSha256)throw Error("Collision surface checksum mismatch");if(Jo&&Jo.surfaceSha256!==nn?.surfaceSha256)throw Error("Shoulder material surface checksum mismatch");var Ls=sn.smallScenery?await yt("assets/small-scenery.json"):null;if(Ls&&(Ls.status!=="mapped-small-scenery-candidates"||Ls.surfaceSha256!==nn?.surfaceSha256||Ls.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||!Array.isArray(Ls.objects)))throw Error("Small scenery registration mismatch");var Ko=ku(Ls?.objects||[]);vt.add(Ko);var Yt=sn.curveAudit?await yt("assets/curve-audit.json"):null;if(Yt&&(Yt.status!=="full-route-geometry-review-not-survey"||Yt.surfaceSha256!==nn?.surfaceSha256||Yt.sampleCount!==dt.sampleCount||Yt.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||!Array.isArray(Yt.windows)||Yt.windows.reduce((i,e)=>i+e.sampleCount,0)!==dt.sampleCount))throw Error("Curve audit registration mismatch");var In=sn.centerlineComparison?await yt("assets/centerline-comparison.json"):null;if(In&&(In.status!=="shared-source-planar-consistency-not-survey"||In.surfaceSha256!==nn?.surfaceSha256||In.windows.length!==Yt?.windows.length||In.windows.some((i,e)=>i.startM!==Yt.windows[e].startM||i.sampleCount!==Yt.windows[e].sampleCount||!Number.isFinite(i.p95M))))throw Error("Centerline comparison registration mismatch");var Us=sn.groundColors?await yt("assets/colors/manifest.json"):null,Kt=sn.pavementColors?await yt("assets/pavement/manifest.json"):null;if(Kt&&(Kt.status!=="registered-aerial-pavement-colors-not-survey"||Kt.surfaceSha256!==nn?.surfaceSha256||Kt.chunkM!==250||Kt.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Pavement texture registration mismatch");var Wr=new Map((Kt?.chunks||[]).map(i=>[i.chunk,i])),Or=sn.roadsideDetail?await yt("assets/roadside/manifest.json"):null;if(Or&&(Or.status!=="aerial-roadside-material-only"||Or.surfaceSha256!==Kt?.surfaceSha256||Or.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Roadside detail registration mismatch");var ud=new Map((Or?.chunks||[]).map(i=>[i.chunk,i])),Gi=sn.kerbs?await yt("assets/kerbs/manifest.json"):null;if(Gi&&(Gi.status!=="illustrative-painted-kerb-candidates"||Gi.surfaceSha256!==nn?.surfaceSha256||Gi.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Gi.nominalLiftM!==.04))throw Error("Kerb registration mismatch");var Bc=new Map((Gi?.chunks||[]).map(i=>[i.chunk,i]));if(Us&&(Us.status!=="registered-aerial-ground-colors"||Us.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)||Us.resolutionM!==1||!Us.northUp))throw Error("Ground color registration mismatch");var dd=new Map((Us?.tiles||[]).map(i=>[i.tile.join(","),i])),fd=new br;if(nn&&(nn.status!=="candidate-road-cutout-not-survey"||nn.originUTM.some((i,e)=>Math.abs(i-Mt[e])>.001)))throw Error("Cutout registration mismatch");var Ac=new Map((nn?.tiles||[]).map(i=>[i.tile.join(","),i])),Ns=new Map(ad.tiles.map(i=>[i.tile.join(","),Ac.has(i.tile.join(","))?{...Ac.get(i.tile.join(",")),folder:"cutout"}:i])),Yo=new Map(Hi.chunks.map(i=>[i.chunk.join(","),i])),Zn=new Map,en=new Map,Ku=new Map,p_=new Map,rt=0,Rc=0,kr=!1,Fr=0,Xi=!1,Yr=0,Je=null,Cc=0,Ic=!1,Pc=0,ks=!1,qi=new Set,zc={ArrowUp:qt.FLAG.gas,KeyW:qt.FLAG.gas,ArrowDown:qt.FLAG.brake,KeyS:qt.FLAG.brake,ArrowLeft:qt.FLAG.left,KeyA:qt.FLAG.left,ArrowRight:qt.FLAG.right,KeyD:qt.FLAG.right,ShiftLeft:qt.FLAG.shift,ShiftRight:qt.FLAG.shift,KeyR:qt.FLAG.recover};function Vs(){Cc=0;for(let i of qi)Cc|=zc[i]||0}addEventListener("keydown",i=>{Je&&zc[i.code]&&(i.preventDefault(),qi.add(i.code),Vs())});addEventListener("keyup",i=>{zc[i.code]&&(Je&&i.preventDefault(),qi.delete(i.code),Vs())});addEventListener("blur",()=>{qi.clear(),Vs()});function gi(i){i=(i%mi+mi)%mi;let e=0,t=Wi.length-1;for(;e+1<t;){let a=e+t>>1;Wi[a][0]<=i?e=a:t=a}let n=Wi[e],s=Wi[t],r=(i-n[0])/(s[0]-n[0]);return new Z(n[1]+(s[1]-n[1])*r,n[3]+(s[3]-n[3])*r,n[2]+(s[2]-n[2])*r)}function pi(i,e,t){let n=new Ct;return n.setAttribute("position",new ot(i,3)),e&&n.setIndex(e),n.computeVertexNormals(),new xt(n,t)}function $u(i,e){let t=pi(i,e,Z0);return t.userData.heightAt=globalThis.GarageRepublicGroundContact.createHeightIndex(t.geometry.attributes.position.array,t.geometry.index.array),t}function ju(i){if(i.status==="candidate-road-cutout-not-survey"){if(!Array.isArray(i.positions)||!Array.isArray(i.indices)||i.positions.length%3||i.indices.length%3||Math.abs(i.coverageErrorM2)>.01)throw Error("Invalid terrain cutout");return $u(i.positions,i.indices)}let e=2,t=101,n=[],s=[];for(let r=0;r<t;r++)for(let a=0;a<t;a++)n.push(i.originUTM[0]-Mt[0]+a*10,i.heightBaseM+i.height[r*e*i.size+a*e]/i.unitsPerMeter,i.originUTM[1]-Mt[1]+r*10);for(let r=0;r<t-1;r++)for(let a=0;a<t-1;a++){let o=r*t+a,c=o+1,l=o+t,h=l+1;s.push(o,l,c,c,l,h)}return $u(n,s)}async function m_(i,e){let t=dd.get(e);if(!t)return;let[n,s]=t.tile.map(c=>c*1e3),r=i.geometry.attributes.position,a=new Float32Array(r.count*2);for(let c=0;c<r.count;c++)a[c*2]=(r.getX(c)+Mt[0]-n)/1e3,a[c*2+1]=(r.getZ(c)+Mt[1]-s)/1e3;i.geometry.setAttribute("uv",new Bt(a,2));let o=await fd.loadAsync("assets/colors/"+t.file);o.colorSpace=Dt,o.anisotropy=Math.min(8,un.capabilities.getMaxAnisotropy()),i.material=new ln({color:16777215,map:o,roughness:1,side:Lt}),i.userData.ownedGroundMaterial=!0}function g_(i,e,t){let n=i.rings.map(a=>a.slice(0,-1).map(([o,c])=>new $e(o,c)));if(!n.length||n[0].length<3)return;for(let a of n)for(let o=0;o<a.length;o++){let c=a[o],l=a[(o+1)%a.length];e.push(c.x,i.baseY,c.y,l.x,i.baseY,l.y,l.x,i.roofY,l.y,c.x,i.baseY,c.y,l.x,i.roofY,l.y,c.x,i.roofY,c.y)}let s=vr.triangulateShape(n[0],n.slice(1)),r=n.flat();for(let a of s)for(let o of a)t.push(r[o].x,i.roofY,r[o].y)}function __(i,e,t,n){let s=i.name||"",r=i.building||"",a=r==="hotel",o=/Werkstätten|Technische Abnahme|Box 77/.test(s)||r==="garage"||r==="industrial",c=/Tower/.test(s),l=/Ring Boulevard|Welcome-Center/.test(s);if(!a&&!o&&!c&&!l)return;let h=i.roofY-i.baseY,d=i.rings[0];if(h<2.8||d.length<4)return;let f=0;for(let m=0;m<d.length-1;m++)f+=d[m][0]*d[m+1][1]-d[m+1][0]*d[m][1];for(let m=0;m<d.length-1;m++){let I=function(N,b,M,O,q){if(M<=b||q<=O)return;let G=(W,fe)=>[_[0]+g*W/E+S,fe,_[1]+p*W/E+v],P=G(b,O),B=G(M,O),V=G(b,q),ee=G(M,q);N.push(...P,...B,...V,...B,...ee,...V)},_=d[m],x=d[m+1],g=x[0]-_[0],p=x[1]-_[1],E=Math.hypot(g,p);if(E<2)continue;let S=Math.sign(f)*p/E*.026,v=-Math.sign(f)*g/E*.026,R=i.baseY,U=i.roofY;if(o){let N=Math.floor(E/3.5);for(let b=0;b<N;b++){let M=(b+.5)*E/N;I(t,M-1.22,M+1.22,R+.25,Math.min(R+2.9,U-.55))}h>4.5&&I(e,.5,E-.5,U-2.1,U-.85)}else{let N=Math.max(1,Math.floor(h/3.2)),b=Math.max(1,Math.floor(E/(a?2.8:3.3)));for(let M=0;M<N;M++){let O=R+(M+.5)*h/N,q=Math.min(.72,h/N*.27);for(let G=0;G<b;G++){let P=(G+.5)*E/b,B=Math.min(E/b*.36,a?.83:1.28);I(e,P-B,P+B,O-q,O+q)}M>0&&I(n,.05,E-.05,R+M*h/N-.07,R+M*h/N+.07)}}I(n,.05,E-.05,U-.18,U-.045)}}function x_(i,e,t,n){for(let s=0;s+1<i.length;s++){let r=i[s],a=i[s+1],o=a[0]-r[0],c=a[2]-r[2],l=Math.hypot(o,c);if(l<.001)continue;let h=c/l*e/2,d=-o/l*e/2,f=[r[0]-h,r[1]+t,r[2]-d],m=[r[0]+h,r[1]+t,r[2]+d],_=[a[0]-h,a[1]+t,a[2]-d],x=[a[0]+h,a[1]+t,a[2]+d];n.push(...f,..._,...m,...m,..._,...x)}}function v_(i,e,t,n){let s=i.subtype||"",r=["guard_rail","crash_barrier"].includes(s),a=["fence","chain_link","wire_fence","gate","lift_gate"].includes(s),o=r?e:a?t:n;function c(l,h,d,f){o.push(l[0],l[1]+d,l[2],h[0],h[1]+d,h[2],h[0],h[1]+f,h[2],l[0],l[1]+d,l[2],h[0],h[1]+f,h[2],l[0],l[1]+f,l[2])}for(let l=0;l<i.points.length-1;l++){let h=i.points[l],d=i.points[l+1],f=d[0]-h[0],m=d[2]-h[2],_=Math.hypot(f,m);if(!(_<.001)&&(r?(c(h,d,.38,.72),c(h,d,.74,.92)):a?(c(h,d,.08,.12),c(h,d,1.52,1.57),c(h,d,.77,.8)):c(h,d,0,.9),r||a)){let x=r?2:2.5,g=Math.max(1,Math.ceil(_/x)),p=r?.1:.055,E=r?.97:1.6;for(let S=0;S<g;S++){let v=S/g,I=h[0]+f*v,R=h[2]+m*v,U=h[1]+(d[1]-h[1])*v,N=f/_*p*.5,b=m/_*p*.5;c([I-N,U,R-b],[I+N,U,R+b],0,E)}}}}function y_(i){let e=new wt,t=[],n=[],s=[],r=[],a=[],o=[],c=[],l=[],h=[[],[],[]],d=[],f=[],m=[],_=[],x=[],g=0,p=0;for(let E of i.objects)if(E.type==="tree")t.push(E);else if(E.type==="building")g_(E,n,s),__(E,d,f,m);else if(E.type==="architecture"){if(E.style!=="grandstand"||!E.meshes)throw Error("Invalid architecture");for(let[S,v]of["concrete","seat","trim"].entries()){let I=E.meshes[v];if(!Array.isArray(I)||I.length%9)throw Error("Invalid architecture mesh");for(let R of I)h[S].push(R)}g++}else if(E.type==="road"&&!E.bridge&&!E.tunnel&&E.subtype!=="raceway")x_(E.points,E.width||4,.12,r);else if(E.type==="bridgeStructure"){if(!E.meshes)throw Error("Missing bridge geometry");for(let[S,v]of[["deck",_],["structure",x]]){let I=E.meshes[S];if(!Array.isArray(I)||I.length%9||I.some(R=>!Number.isFinite(R)))throw Error("Invalid bridge mesh");for(let R of I)v.push(R)}p++}else if(E.type==="auxiliaryRaceway"){if(!Array.isArray(E.positions)||E.positions.length%9)throw Error("Invalid auxiliary raceway mesh");for(let S of E.positions)a.push(S)}else E.type==="barrier"&&v_(E,o,c,l);for(let[E,S]of[[n,J0],[s,K0],[r,o_],[a,l_],[o,c_],[c,h_],[l,u_],[h[0],Q0],[h[1],e_],[h[2],t_],[d,n_],[f,i_],[m,s_],[_,d_],[x,f_]])E.length&&e.add(pi(E,null,S));if(e.userData.architectureObjects=g,e.userData.bridgeObjects=p,e.userData.facadeTriangles=(d.length+f.length+m.length)/9,t.length){let E=Yu(t,$0,j0);e.add(E.crowns,E.trunks,E.far),e.userData.treeLod=E}return e}function Dc(i){i.traverse(e=>{e.geometry&&!r_.has(e.geometry)&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.userData.ownedGroundMaterial&&(e.material.map.dispose(),e.material.dispose())}),vt.remove(i)}async function Mc(i,e,t,n,s,r){if(t.has(i))return;if(n.has(i))return n.get(i);let a=e.get(i);if(!a)return;let o=(async()=>{let c=await yt("assets/"+(a.folder||s)+"/"+a.file),l=r(c);try{s==="terrain"&&await m_(l,i)}catch(h){throw Dc(l),h}t.set(i,l),vt.add(l)})().finally(()=>n.delete(i));return n.set(i,o),o}function Vi(i,e,t,n,s,r=[0,0]){let a=Math.floor((i+r[0])/t),o=Math.floor((e+r[1])/t),c=[];for(let l=-n;l<=n;l++)for(let h=-n;h<=n;h++){let d=a+h+","+(o+l);s.has(d)&&c.push(d)}return c}var M_=220,bc="",pd=0,md=0,Lc=!1,gd=i=>Vi(i.x,i.z,1e3,0,Ns,Mt);function _d(){if(!Xi||Lc)return!1;let i=Je?.cars[0];if(!i)return!1;let e=dt.roadAt(i.d,i.x),t=dt.roadAt(i.d+Math.max(12,i.v*.4),i.x);return[e,t].every(n=>gd(n).some(s=>Zn.has(s)))}async function $o(i=!0){let e=rt,t=gi(e),n=gi(e+M_),s=(l,h)=>[...new Set([...l,...h])],r=s(Vi(t.x,t.z,1e3,1,Ns,Mt),Vi(n.x,n.z,1e3,1,Ns,Mt)),a=s(Vi(t.x,t.z,250,zs[_i].sceneRadius,Yo),Vi(n.x,n.z,250,1,Yo)),o=r.slice().sort().join(";")+"|"+a.slice().sort().join(";");if(!i&&o===bc){Pc=e;return}let c=++Fr;bc=o,pd++,ks=!0,Lc=!1,Ne("status").textContent="Lade sichtbare Gel\xE4ndekacheln und Landschaft \u2026";try{let l=gd(t);if(await Promise.all(l.map(m=>Mc(m,Ns,Zn,Ku,"terrain",ju))),c!==Fr||(await Promise.all([...r.map(m=>Mc(m,Ns,Zn,Ku,"terrain",ju)),...a.map(m=>Mc(m,Yo,en,p_,"scene",y_))]),c!==Fr))return;let h=gi(rt),d=new Set([...r,...Vi(h.x,h.z,1e3,1,Ns,Mt)]),f=new Set([...a,...Vi(h.x,h.z,250,zs[_i].sceneRadius,Yo)]);for(let[m,_]of Zn)d.has(m)||(Dc(_),Zn.delete(m));for(let[m,_]of en)f.has(m)||(Dc(_),en.delete(m));Oc(!0),Xi=!0,Pc=e,Ne("status").textContent=Zn.size+" Gel\xE4ndekacheln \xB7 "+en.size+" Objektabschnitte geladen",window.previewReady=!0}catch(l){c===Fr&&(Lc=!0,bc="",Yr++,Ne("status").textContent="Datenfehler: "+l.message,console.error(l))}finally{c===Fr&&(ks=!1)}}var Qu=gt("#55595a"),b_=gt("#d0d0c8"),ed=new Ii({color:"#ff6545"}),fi=new Map,Bs=new Map,Jn=!1,Uc=[];if(tn){let i=[Qu,gt("#68615a"),gt("#9a5945")];for(let e=0;e<tn.rows.length-1;e++){let l=function(h,d){let f=dt.vertexAt(h,d,c);return f[1]+=.18,f},t=tn.rows[e],n=tn.rows[e+1],s=Math.floor(t[0]/250);fi.has(s)||fi.set(s,{candidate:[[],[],[]],pavement:[],uv:[],edge:[],warning:[]});let r=fi.get(s),a=t[15]|n[15],o=a&14?2:a&1?1:0,c=dt.columnsAt(e);for(let h=0;h<c-1;h++){let d=l(e,h),f=l(e,h+1),m=l(e+1,h),_=l(e+1,h+1);if(r.candidate[o].push(...d,...m,...f,...f,...m,..._),Kt){let x=(g,p)=>{let E=2*p/(c-1)-1;return[.5+(E<0?E*g[5]:E*g[6])/(2*Kt.halfWidthM),1-(g[0]-s*250)/Kt.textureLengthM]};r.pavement.push(...d,...m,...f,...f,...m,..._),r.uv.push(...x(t,h),...x(n,h),...x(t,h+1),...x(t,h+1),...x(n,h),...x(n,h+1))}}a&14&&r.warning.push(t[1],t[10]+2,t[2],n[1],n[10]+2,n[2])}for(let[e,t]of fi){if(t.candidate.forEach((n,s)=>{if(n.length){let r=pi(n,null,i[s]);vt.add(r),Uc.push(r)}}),t.warning.length){let n=new Ct;n.setAttribute("position",new ot(t.warning,3));let s=new vs(n,ed);vt.add(s),Uc.push(s)}if(t.pavement.length){let n=pi(t.pavement,null,gt("#55595a"));n.geometry.setAttribute("uv",new ot(t.uv,2)),n.visible=!1,vt.add(n),Bs.set(e,{mesh:n,texture:null,pending:null,wanted:!1})}}}else{for(let i=0;i<Fs.rows.length-1;i++){let r=function(o,c,l=.18){return[o[1]+o[4]*c,o[3]+l,o[2]+o[5]*c]},a=function(o,c,l,h,d,f){o.push(...r(e,c,f),...r(t,h,f),...r(e,l,f),...r(e,l,f),...r(t,h,f),...r(t,d,f))},e=Fs.rows[i],t=Fs.rows[i+1],n=Math.floor(e[0]/250);fi.has(n)||fi.set(n,{asphalt:[],edge:[],warning:[]});let s=fi.get(n);if(e[7]||t[7]){s.warning.push(e[1],e[3]+2,e[2],t[1],t[3]+2,t[2]);continue}a(s.asphalt,-e[6],e[6],-t[6],t[6],.18),a(s.edge,-e[6],-e[6]+.12,-t[6],-t[6]+.12,.195),a(s.edge,e[6]-.12,e[6],t[6]-.12,t[6],.195)}for(let i of fi.values())if(i.asphalt.length&&vt.add(pi(i.asphalt,null,Qu)),i.edge.length&&vt.add(pi(i.edge,null,b_)),i.warning.length){let e=new Ct;e.setAttribute("position",new ot(i.warning,3)),vt.add(new vs(e,ed))}}var jo=new xs(new Ct().setFromPoints(Wi.map(i=>new Z(i[1],i[3]+1.8,i[2]))),a_);vt.add(jo);function td(i,e){let t=ud.get(i);if(t){if(!e.wanted){e.shoulder&&(vt.remove(e.shoulder),e.shoulder.geometry.dispose(),e.shoulder.material.dispose(),e.shoulder=null);return}if(e.shoulder){e.shoulder.material.map=e.texture,e.shoulder.material.needsUpdate=!0,e.shoulder.visible=!!e.texture;return}!e.texture||e.shoulderPending||(e.shoulderPending=yt("assets/roadside/"+t.file).then(n=>{if(!e.wanted||!e.texture)return;if(n.status!=="aerial-roadside-material-only"||n.chunk!==i||!Array.isArray(n.positions)||!Array.isArray(n.uv)||n.positions.length%9||n.uv.length*3!==n.positions.length*2)throw Error("Invalid roadside detail");let s=new ln({color:16777215,map:e.texture,roughness:1,side:Lt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=pi(n.positions,null,s);r.geometry.setAttribute("uv",new ot(n.uv,2)),e.shoulder=r,vt.add(r)}).catch(n=>{Yr++,console.error(n)}).finally(()=>{e.shoulderPending=null}))}}function nd(i,e){let t=Bc.get(i);if(t){if(!e.wanted){e.kerb&&(vt.remove(e.kerb),e.kerb.geometry.dispose(),e.kerb.material.dispose(),e.kerb=null);return}e.kerb||!e.texture||e.kerbPending||(e.kerbPending=yt("assets/kerbs/"+t.file).then(n=>{if(!e.wanted||!e.texture)return;if(n.status!=="illustrative-painted-kerb-candidates"||n.chunk!==i||!Array.isArray(n.positions)||!Array.isArray(n.uv)||n.positions.length%9||n.uv.length*3!==n.positions.length*2||!n.positions.every(Number.isFinite))throw Error("Invalid kerb mesh");let s=new ln({color:16777215,map:e.texture,roughness:.92,side:Lt}),r=pi(n.positions,null,s);r.geometry.setAttribute("uv",new ot(n.uv,2));let a=r.geometry.attributes.position.array;r.userData.heightAt=globalThis.GarageRepublicGroundContact.createHeightIndex(a,Uint32Array.from({length:a.length/3},(o,c)=>c),4),e.kerb=r,vt.add(r)}).catch(n=>{Yr++,console.error(n)}).finally(()=>{e.kerbPending=null}))}}function Xr(){if(!Kt)return;let i=Wr.size,e=Math.floor(rt/250);for(let[t,n]of Bs){let s=Math.min(Math.abs(t-e),i-Math.abs(t-e));if(n.wanted=Jn&&s<=zs[_i].roadRadius,n.mesh.visible=Jn&&s<=5,n.wanted&&!n.texture&&!n.pending){let r=Wr.get(t);if(!r)continue;n.pending=fd.loadAsync("assets/pavement/"+r.file).then(a=>{if(!n.wanted){a.dispose();return}a.colorSpace=Dt,a.anisotropy=Math.min(8,un.capabilities.getMaxAnisotropy()),n.texture=a,n.mesh.material.map=a,n.mesh.material.color.setHex(16777215),n.mesh.material.needsUpdate=!0,td(t,n),nd(t,n)}).catch(a=>{Yr++,console.error(a)}).finally(()=>{n.pending=null})}td(t,n),nd(t,n),!n.wanted&&n.texture&&(n.texture.dispose(),n.texture=null,n.mesh.material.map=null,n.mesh.material.color.setHex(5593434),n.mesh.material.needsUpdate=!0)}for(let t of Uc)t.visible=!Jn;jo.visible=!Jn&&!Je}function xd(i){Jn=!!i&&!!Kt,Ne("pavement-mode").textContent=Jn?"Pr\xFCffarben anzeigen":"Luftbild-Asphalt anzeigen",Xr()}Ne("pavement-mode").disabled=!Kt;Ne("pavement-mode").onclick=()=>xd(!Jn);function fn(i,e=!0){Je&&vd(),rt=(i%mi+mi)%mi,Ne("distance").value=Math.floor(rt);let t=gi(rt),n=gi(rt-8),s=gi(rt+8),r=s.clone().sub(n);r.y=0,r.normalize(),Rc===0?(Pn.position.copy(t).addScaledVector(r,-35).add(new Z(0,21,0)),Pn.lookAt(t.clone().addScaledVector(r,48))):(Pn.position.copy(t).add(new Z(85,240,85)),Pn.lookAt(t)),Ne("station").textContent="Nordschleife \xB7 "+(rt/1e3).toFixed(3)+" km \xB7 "+t.y.toFixed(1)+" m \xFC. NHN",e&&($o(),Xr())}var Vr=vc(cd,Dn,Dn.model),dn=Vr.group;dn.visible=!1;vt.add(dn);Ne("vehicle-info").textContent=cd.name+" \xB7 "+Dn.upgrades.length+" Upgrades \xB7 "+Dn.setup;var Sc=new Z,id=new Z,qr=[];function vd(){yd?.show(),zr=!1,Ne("lap-result").hidden=!0;for(let i of qr)i.group.visible=!1;Je=null,qi.clear(),Vs(),dn.visible=!1,jo.visible=!Jn,Ne("drive").textContent=Zo?"Zum Rennkalender zur\xFCckkehren":Sn?"Finale starten":"Testfahrt starten",Ne("drive").disabled=Zo,Ne("drive-hud").hidden=!0,Ne("play").disabled=!1,Ne("race-opponents").disabled=Sn}function S_(){if(!dt||!Xi||ks||Zo)return!1;kr=!1,Ne("play").textContent="Vorschau abspielen",Ne("play").disabled=!0;let i=Sn||Ne("race-opponents").checked;if(i&&(rt=0),zr=rt<.001,Ec=!1,ld++,Ne("lap-result").hidden=!0,Je=qt.createDevelopmentRace(dt,Dn,i,Sn),Je.cars[0].d=dt.distanceAtPlanar(rt),i){for(let e of Je.cars.slice(1))if(!qr[e.id-1]){let t=vc(Nc.MODELS[e.profile.model],e.profile,e.profile.model);qr[e.id-1]=t,vt.add(t.group)}$o()}return Ic=!1,yd?.hide(),dn.visible=!0,jo.visible=!1,xd(!0),Ne("drive").textContent="Testfahrt beenden",Ne("drive-hud").hidden=!1,Ne("race-opponents").disabled=!0,!0}function hn(i,e){let t=dt.roadAt(i,e),n=dt.section(i);if(e>=-n.left&&e<=n.right)return t;let s=Math.floor((t.x+Mt[0])/1e3),r=Math.floor((t.z+Mt[1])/1e3),a=null;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=Zn.get(s+l+","+(r+c))?.userData.heightAt?.(t.x,t.z);h!=null&&(a===null||h>a)&&(a=h)}let o=!1;if(a!==null&&Bc.size){let c=Wr.size,l=Math.floor(dt.planarAt(i)/250);for(let h=-1;h<=1;h++){let d=Bs.get((l+h+c)%c)?.kerb?.userData.heightAt?.(t.x,t.z);d!=null&&d>a&&(a=d,o=!0)}}return a===null?{...t,groundMissing:!0}:{...t,y:a-dt.elevationOrigin-.18,terrainContact:!0,kerbContact:o}}function w_(i){let e=Je.cars[0];for(let t of Je.cars.slice(1)){let n=qr[t.id-1];if(!n)continue;let s=hn(t.d,t.x),r=Math.hypot(s.x-dn.position.x,s.z-dn.position.z)<300;if(n.group.visible=r,!r)continue;let a=hn(t.d+n.axle,t.x),o=hn(t.d-n.axle,t.x),c=hn(t.d,t.x-n.track/2),l=hn(t.d,t.x+n.track/2);n.group.position.set(s.x,s.y+dt.elevationOrigin+.18,s.z),n.group.rotation.set(-Math.atan2(a.y-o.y,2*n.axle),s.heading+t.yaw,Math.atan2(l.y-c.y,n.track),"YXZ");for(let h of n.wheels)h.pivot.rotation.y=h.front?t.steering:0,h.roll.rotation.x=(h.roll.rotation.x+t.v*i/h.radius)%(2*Math.PI)}}function E_(i){let e=Je.cars[0],t=e.d,n=e.x,s=hn(t,n),r=dt.elevationOrigin+.18,a=s.y+r,o=Vr.axle,c=Vr.track/2,l=hn(t+o,n),h=hn(t-o,n),d=hn(t,n-c),f=hn(t,n+c);dn.position.set(s.x,a,s.z),dn.rotation.set(-Math.atan2(l.y-h.y,2*o),s.heading+e.yaw,Math.atan2(f.y-d.y,2*c),"YXZ");for(let g of Vr.wheels)g.pivot.rotation.y=g.front?e.steering:0,g.roll.rotation.x=(g.roll.rotation.x+e.v*i/g.radius)%(2*Math.PI);w_(i),rt=e.finish?dt.planarLength:dt.planarAt(t),Ne("distance").value=Math.floor(rt);let m=s.heading+e.yaw,_=new Z(Math.sin(m),0,Math.cos(m)),x=dn.position;Sc.copy(x).addScaledVector(_,-10).add(new Z(0,4.5,0)),id.copy(x).addScaledVector(_,14).add(new Z(0,1.3,0)),Ic?Pn.position.lerp(Sc,1-Math.exp(-i*7)):(Pn.position.copy(Sc),Ic=!0),Pn.lookAt(id),Ne("station").textContent="Nordschleife \xB7 "+(t/1e3).toFixed(3)+" / "+(dt.length/1e3).toFixed(3)+" km",Ne("drive-hud").textContent=(Je.countdown>0?"Start in "+Math.ceil(Je.countdown):Math.round(e.v*3.6)+" km/h \xB7 Gang "+e.gear+" \xB7 "+Je.elapsed.toFixed(1)+" s")+(Je.cars.length>1?" \xB7 Platz "+(qt.order(Je).indexOf(e)+1)+" / "+Je.cars.length:"")+(Je.done?e.finish?" \xB7 Ziel erreicht":" \xB7 Zeitlimit":"")+(s.flags?" \xB7 unbest\xE4tigter Streckenbereich":" \xB7 Luftbildkandidat")}function T_(){if(!Je?.done||Ec)return;Ec=!0;let i=qt.verdict(Je,0),e=Ne("lap-result");if(e.hidden=!1,!i){e.textContent="Zeitlimit erreicht \xB7 keine Bestzeit";return}let t=Math.floor(i.time/60),n=(i.time%60).toFixed(2).padStart(5,"0");e.textContent=(Je.cars.length>1?"Platz "+i.place+" / "+Je.cars.length+" \xB7 ":"")+t+":"+n+(zr?" \xB7 vollst\xE4ndige Runde":" \xB7 Teilstrecken\xFCbung, keine Bestzeit"),Sn&&zr&&(Zo=!0,e.textContent+=" \xB7 F\xFCr das n\xE4chste gewertete Rennen zum Rennkalender zur\xFCckkehren."),zr&&window.parent!==window&&wc&&yc===nn?.surfaceSha256&&/^[a-f0-9]{64}$/.test(yc||"")&&window.parent.postMessage({type:"gr-nordschleife-result",session:wc,surface:yc,lap:ld,model:Dn.model,time:i.time,place:i.place,slots:Je.cars.length,career:Sn},location.origin)}if(Sn){Ne("drive").textContent="Finale starten",Ne("race-opponents").checked=!0,Ne("race-opponents").disabled=!0;for(let i of["sector","distance","back","forward","mode","play"])Ne(i).hidden=!0;Ne("vehicle-info").textContent+=" \xB7 Karrierefinale: ein vollst\xE4ndiger Rennlauf pro Start aus dem Rennkalender."}Ne("drive").disabled=!dt;Ne("drive").onclick=()=>{Je?(vd(),fn(rt)):S_()};for(let i of document.querySelectorAll("[data-key]")){let e=i.dataset.key;i.addEventListener("pointerdown",t=>{Je&&(i.setPointerCapture(t.pointerId),qi.add(e),Vs())});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,()=>{qi.delete(e),Vs()})}var Br=[];if(Os){let i=Ne("sector");for(let e of Os.sectors){let t=e.candidates.filter(s=>Number.isFinite(s.chainageM)&&s.chainageM>=0&&s.chainageM<mi);if(!t.length)continue;let n=document.createElement("optgroup");n.label=e.name;for(let s=0;s<t.length;s++){let r=t[s],a=Br.length;Br.push({sector:e.name,...r});let o=document.createElement("option");o.value=String(a),o.textContent=t.length===1?e.name:r.name+" \xB7 "+r.category+" \xB7 "+r.offsetM.toFixed(1)+" m Abstand zur Referenz",n.append(o)}i.append(n)}i.disabled=!Br.length,i.addEventListener("change",()=>{let e=Br[Number(i.value)];if(i.value===""||!e){Ne("sector-review").hidden=!0;return}fn(e.chainageM);let t=Ne("sector-review");t.hidden=!1,t.textContent=e.sector+" \u2014 OSM-Kandidat, nicht visuell best\xE4tigt. Quellenobjekt "+e.sourceId+"; "+e.unconfirmedWidthCount+" unsichere Querprofile im Pr\xFCfbereich."})}var yd=Sn?null:Vu({button:Ne("aerial-open"),dialog:Ne("aerial-dialog"),canvas:Ne("aerial-canvas"),caption:Ne("aerial-caption"),previous:Ne("aerial-previous"),next:Ne("aerial-next"),close:Ne("aerial-close"),manifest:Kt,index:Wr,track:dt,getStation:()=>rt,onMove:i=>{Je||fn(i)}});Sn&&(Ne("aerial-open").hidden=!0);var ki=Ne("curve-audit");if(Yt&&!Sn){let i=Yt.windows.map((e,t)=>({w:e,i:t})).sort((e,t)=>t.w.priority-e.w.priority||e.i-t.i);for(let{i:e,w:t}of i){let n=document.createElement("option");n.value=String(e),n.textContent="Pr\xFCfabschnitt "+(e+1)+" \xB7 "+t.priority+" Pr\xFCfflaggen"+(In?" \xB7 Referenz \u039495 "+In.windows[e].p95M.toFixed(2)+" m":""),ki.append(n)}ki.disabled=!1,ki.onchange=()=>{if(ki.value==="")return;let e=Yt.windows[Number(ki.value)];e&&(fn((e.startM+e.endM)/2),Ne("sector-review").hidden=!1,Ne("sector-review").textContent="Geometriepr\xFCfung: "+e.sampleCount+" Querprofile \xB7 "+e.reviewCounts.fallbackWidth+" Ersatzbreiten \xB7 "+e.reviewCounts.sourceReview+" Quellenwarnungen \xB7 "+e.reviewCounts.widthTransition+" Breiten\xFCberg\xE4nge \xB7 "+e.reviewCounts.gradeTransition+" H\xF6hen\xFCberg\xE4nge \xB7 "+e.reviewCounts.crossfallTransition+" Querneigungs\xFCberg\xE4nge. Nicht vermessen."+(In?" Zweite Referenz: 95 % der Abst\xE4nde \u2264 "+In.windows[Number(ki.value)].p95M.toFixed(2)+" m. Gemeinsame OSM-Grundlage.":""))}}else ki.hidden=!0;Ne("distance").max=Math.floor(mi);Ne("distance").addEventListener("change",i=>fn(+i.target.value));Ne("distance").addEventListener("input",i=>fn(+i.target.value,!1));Ne("back").onclick=()=>fn(rt-100);Ne("forward").onclick=()=>fn(rt+100);Ne("mode").onclick=()=>{Rc=1-Rc,fn(rt,!1)};Ne("play").onclick=()=>{Sn||(kr=!kr,Ne("play").textContent=kr?"Vorschau pausieren":"Vorschau abspielen")};function A_(i){zs[i]&&(_i=i,un.setPixelRatio(Math.min(zs[_i].pixel,devicePixelRatio)),kc(),Oc(!0),Xr())}Ne("graphics-quality").value=_i;Ne("graphics-quality").onchange=i=>A_(i.target.value);function kc(){un.setSize(innerWidth,innerHeight),Pn.aspect=innerWidth/innerHeight,Pn.updateProjectionMatrix()}addEventListener("resize",kc);kc();var sd=performance.now(),rd=0;un.setAnimationLoop(i=>{let e=Math.max(0,Math.min(.05,(i-sd)/1e3));if(sd=i,Je&&Xi?(Je.done||(_d()?qt.step(Je,e,[Cc]):md+=e),E_(e),T_(),!ks&&!Je.done&&Math.abs(rt-Pc)>75&&($o(!1),Xr())):kr&&Xi&&(fn(rt+e*35,!1),!ks&&Math.abs(rt-rd)>75&&(rd=rt,$o(!1),Xr())),Xi){Oc();let t=gi(rt);for(let n of Ko.children)n.visible=Math.hypot(n.position.x-t.x,n.position.z-t.z)<650}un.render(vt,Pn)});window.preview={move:fn,groundProbe:(i,e)=>{let t=hn(dt.distanceAtPlanar(i),e);return{...t,absoluteY:t.y+dt.elevationOrigin+.18}},stats:()=>({ready:Xi,errors:Yr,quality:_i,curveAuditWindows:Yt?.windowCount||0,centerlineComparisonWindows:In?.windows.length||0,curveAuditSamples:Yt?.sampleCount||0,smallSceneryCount:Ko.userData.objectCount,visibleSmallScenery:Ko.children.filter(i=>i.visible).length,streamRequests:pd,streamWaitSeconds:md,streamBusy:ks,contactReady:_d(),drawCalls:un.info.render.calls,pixelRatio:un.getPixelRatio(),broadleafTrees:[...en.values()].reduce((i,e)=>i+(e.userData.treeLod?.broadleafCount||0),0),coniferTrees:[...en.values()].reduce((i,e)=>i+(e.userData.treeLod?.coniferCount||0),0),nearTrees:[...en.values()].reduce((i,e)=>i+(e.userData.treeLod?.crowns.visible?e.userData.treeLod.count:0),0),farTrees:[...en.values()].reduce((i,e)=>i+(e.userData.treeLod?.far.visible?e.userData.treeLod.count:0),0),ground:Zn.size,scene:en.size,station:rt,triangles:un.info.render.triangles,candidateSurface:!!tn,vehicleModel:Dn.model,vehicleUpgradeCount:Dn.upgrades.length,vehicleBounds:dn.userData.bounds,vehicleWheelbase:dn.userData.wheelbase,vehicleWheelCount:Vr.wheels.length,cutoutTiles:Ac.size,groundColorTiles:dd.size,auxiliaryRacewayChunks:Hi.auxiliaryRaceways?.counts?.chunks||0,grandstands:Hi.architecture?.counts?.grandstands||0,bridgeStructures:Hi.counts.bridgeStructure||0,unresolvedBridges:Hi.gradeSeparated?.counts?.unresolvedBridges||0,unresolvedTunnels:Hi.gradeSeparated?.counts?.unresolvedTunnels||0,visibleBridges:[...en.values()].reduce((i,e)=>i+(e.userData.bridgeObjects||0),0),visibleGrandstands:[...en.values()].reduce((i,e)=>i+(e.userData.architectureObjects||0),0),facadeTriangles:[...en.values()].reduce((i,e)=>i+(e.userData.facadeTriangles||0),0),pavementChunks:Wr.size,roadsideChunks:ud.size,kerbChunks:Bc.size,kerbRanges:Gi?.ranges.length||0,shoulderMaterialCounts:Jo?.counts||null,visibleKerbs:[...Bs.values()].filter(i=>i.kerb).length,visibleRoadside:[...Bs.values()].filter(i=>i.shoulder?.visible).length,detailProfiles:dt?.detailProfileCount||0,mappedCollisionSamples:(Gr?.counts.leftMapped||0)+(Gr?.counts.rightMapped||0),realisticRoad:Jn,pavementTextures:[...Bs.values()].filter(i=>i.texture).length,landmarkCount:Os?.mappedCount||0,sectorOptions:Br.length,texturedGround:[...Zn.values()].filter(i=>i.userData.ownedGroundMaterial).length,driving:!!Je,opponents:Je?Je.cars.length-1:0,visibleRivals:qr.filter(i=>i.group.visible).length,driveLength:dt?.length,driveDistance:Je?.cars[0].d,driveSpeed:Je?.cars[0].v,contactError:Je?Math.abs(dn.position.y-(hn(Je.cars[0].d,Je.cars[0].x).y+dt.elevationOrigin+.18)):null})};tn&&(Ne("road-legend").textContent="Grau: Luftbildkandidat oder kurze Interpolation. Braun: gesch\xE4tzte Breite. Rotbraun/rot: auff\xE4llige Gel\xE4ndeh\xF6hen oder Querneigung. Alle Oberfl\xE4chen unbest\xE4tigt.");fn(0);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
