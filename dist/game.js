(()=>{var td="flyaplane.settings.v1",R0={quality:"medium",shadows:!0,fov:62,mouseSens:1,invertY:!1,volume:.8,voice:!0,trees:"normal",controlSens:1,assist:!0},Qe={...R0};function ed(){try{let i=localStorage.getItem(td);i&&Object.assign(Qe,JSON.parse(i))}catch{}return Qe}function nd(){try{localStorage.setItem(td,JSON.stringify(Qe))}catch{}}var zc={few:.4,normal:1,many:1.8};var Fd=0,Sh=1,Ud=2;var Cs=1,Od=2,_r=3,bi=0,je=1,Ye=2,Ps=0,yr=1,bh=2,Eh=3,wh=4,Bd=5;var Is=100,kd=101,zd=102,Hd=103,Gd=104,Vd=200,Wd=201,Xd=202,qd=203,Th=204,Ah=205,Yd=206,Zd=207,$d=208,Kd=209,Jd=210,Qd=211,jd=212,tf=213,ef=214,Co=0,Po=1,Io=2,ar=3,Lo=4,Do=5,No=6,Fo=7,Na=0,nf=1,sf=2,Ei=0,Rh=1,Ch=2,Ph=3,Ih=4,Lh=5,Dh=6,Nh=7;var Fh=300,Ls=301,vr=302,hl=303,ul=304,Bi=1e3,vi=1001,Uo=1002,fn=1003,rf=1004;var Fa=1005;var An=1006,dl=1007;var Vi=1008;var Nn=1009,Uh=1010,Oh=1011,Mr=1012,fl=1013,ci=1014,ei=1015,hi=1016,pl=1017,ml=1018,Ds=1020,Bh=35902,kh=35899,zh=1021,Hh=1022,ui=1023,ki=1026,Wi=1027,gl=1028,xl=1029,ls=1030,_l=1031;var yl=1033,Ua=33776,Oa=33777,Ba=33778,ka=33779,vl=35840,Ml=35841,Sl=35842,bl=35843,El=36196,wl=37492,Tl=37496,Al=37488,Rl=37489,za=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Fl=37813,Ul=37814,Ol=37815,Bl=37816,kl=37817,zl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Ha=36285,$l=36286;var ta=2300,Oo=2301,Ao=2302,hh=2303,uh=2400,dh=2401,fh=2402;var af=3200;var Ga=0,of=1,Xi="",xn="srgb",ea="srgb-linear",na="linear",Pe="srgb";var Ro=7680;var lf=519,cf=512,hf=513,uf=514,Gh=515,df=516,ff=517,Vh=518,Wh=519,pf=35044,Xh=35048;var qh="300 es",Qn=2e3,or=2001;function C0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=ia("canvas");return i.style.display="block",i}var id={},lr=null;function Yh(...i){let t="THREE."+i.shift();lr?lr("log",t,...i):console.log(t,...i)}function gf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=gf(i);let t="THREE."+i.shift();if(lr)lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=gf(i);let t="THREE."+i.shift();if(lr)lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $r(...i){let t=i.join(" ");t in id||(id[t]=!0,Kt(...i))}function xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _f={[Co]:Co,[Io]:No,[Lo]:Lo,[ar]:Do,[Po]:Po,[No]:Io,[Fo]:Fo,[Do]:ar},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,Kr=Math.PI/180,cr=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Zh(i,t){return(i%t+t)%t}function I0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function L0(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function D0(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function N0(i,t=1){return t-Math.abs(Zh(i,t*2)-t)}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function U0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function B0(i,t){return i+Math.random()*(t-i)}function k0(i){return i*(.5-Math.random())}function z0(i){i!==void 0&&(sd=i);let t=sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function H0(i){return i*Kr}function G0(i){return i*cr}function V0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function W0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vf(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $e={DEG2RAD:Kr,RAD2DEG:cr,generateUUID:Ns,clamp:ge,euclideanModulo:Zh,mapLinear:I0,inverseLerp:L0,lerp:Jr,damp:D0,pingpong:N0,smoothstep:F0,smootherstep:U0,randInt:O0,randFloat:B0,randFloatSpread:k0,seededRandom:z0,degToRad:H0,radToDeg:G0,isPowerOfTwo:V0,ceilPowerOfTwo:W0,floorPowerOfTwo:$h,setQuaternionFromProperEuler:X0,normalize:vf,denormalize:yf},nu=class nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var vt=nu,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==d||h!==p){let x=c*f+l*d+h*p+u*y;x<0&&(f=-f,d=-d,p=-p,y=-y,x=-x);let m=1-o;if(x<.9995){let _=Math.acos(x),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+y*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var L=iu,Hc=new L,rd=new Ve,su=class su{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],x=s[3],m=s[6],_=s[1],b=s[4],v=s[7],S=s[2],T=s[5],g=s[8];return r[0]=a*y+o*_+c*S,r[3]=a*x+o*b+c*T,r[6]=a*m+o*v+c*g,r[1]=l*y+h*_+u*S,r[4]=l*x+h*b+u*T,r[7]=l*m+h*v+u*g,r[2]=f*y+d*_+p*S,r[5]=f*x+d*b+p*T,r[8]=f*m+d*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return $r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return $r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return $r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var ee=su,Gc=new ee,ad=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:ad,fromXYZ:od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:ad,fromXYZ:od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var ye=q0();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=ia("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Z0=0,Wc=new L,Rn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=An,a=Vi,o=ui,c=Nn,l=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ns(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Fh;Rn.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],x=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(d+1)/2,S=(m+1)/2,T=(h+f)/4,g=(u+y)/4,M=(p+x)/4;return b>v&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=g/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var We=ru,ko=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cl=class cl{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,y,x)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,y,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-y*l,e[9]=-o*c,e[2]=y-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f+y*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=y+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f-y*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($0,t,K0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ki.crossVectors(n,kn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ki.crossVectors(n,kn)),Ki.normalize(),io.crossVectors(kn,Ki),s[0]=Ki.x,s[4]=io.x,s[8]=kn.x,s[1]=Ki.y,s[5]=io.y,s[9]=kn.y,s[2]=Ki.z,s[6]=io.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],x=n[10],m=n[14],_=n[3],b=n[7],v=n[11],S=n[15],T=s[0],g=s[4],M=s[8],E=s[12],A=s[1],C=s[5],N=s[9],O=s[13],P=s[2],F=s[6],D=s[10],B=s[14],X=s[3],H=s[7],$=s[11],j=s[15];return r[0]=a*T+o*A+c*P+l*X,r[4]=a*g+o*C+c*F+l*H,r[8]=a*M+o*N+c*D+l*$,r[12]=a*E+o*O+c*B+l*j,r[1]=h*T+u*A+f*P+d*X,r[5]=h*g+u*C+f*F+d*H,r[9]=h*M+u*N+f*D+d*$,r[13]=h*E+u*O+f*B+d*j,r[2]=p*T+y*A+x*P+m*X,r[6]=p*g+y*C+x*F+m*H,r[10]=p*M+y*N+x*D+m*$,r[14]=p*E+y*O+x*B+m*j,r[3]=_*T+b*A+v*P+S*X,r[7]=_*g+b*C+v*F+S*H,r[11]=_*M+b*N+v*D+S*$,r[15]=_*E+b*O+v*B+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],x=t[11],m=t[15],_=c*d-l*f,b=o*d-l*u,v=o*f-c*u,S=a*d-l*h,T=a*f-c*h,g=a*u-o*h;return e*(y*_-x*b+m*v)-n*(p*_-x*S+m*T)+s*(p*b-y*S+m*g)-r*(p*v-y*T+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],x=t[14],m=t[15],_=e*o-n*a,b=e*c-s*a,v=e*l-r*a,S=n*c-s*o,T=n*l-r*o,g=s*l-r*c,M=h*y-u*p,E=h*x-f*p,A=h*m-d*p,C=u*x-f*y,N=u*m-d*y,O=f*m-d*x,P=_*O-b*N+v*C+S*A-T*E+g*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(o*O-c*N+l*C)*F,t[1]=(s*N-n*O-r*C)*F,t[2]=(y*g-x*T+m*S)*F,t[3]=(f*T-u*g-d*S)*F,t[4]=(c*A-a*O-l*E)*F,t[5]=(e*O-s*A+r*E)*F,t[6]=(x*v-p*g-m*b)*F,t[7]=(h*g-f*v+d*b)*F,t[8]=(a*N-o*A+l*M)*F,t[9]=(n*A-e*N-r*M)*F,t[10]=(p*T-y*v+m*_)*F,t[11]=(u*v-h*T-d*_)*F,t[12]=(o*E-a*C-c*M)*F,t[13]=(e*C-n*E+s*M)*F,t[14]=(y*b-p*S-x*_)*F,t[15]=(h*S-u*b+f*_)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,y=a*h,x=a*u,m=o*u,_=c*l,b=c*h,v=c*u,S=n.x,T=n.y,g=n.z;return s[0]=(1-(y+m))*S,s[1]=(d+v)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+m))*T,s[6]=(x+_)*T,s[7]=0,s[8]=(p+b)*g,s[9]=(x-_)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,u=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(c)p=r/(a-r),y=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===or)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(c)p=1/(a-r),y=a/(a-r);else if(o===Qn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===or)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cl.prototype.isMatrix4=!0;var ie=cl,qs=new L,si=new ie,$0=new L(0,0,0),K0=new L(1,1,1),Ki=new L,io=new L,kn=new L,ld=new ie,cd=new Ve,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cd.setFromEuler(this),this.setFromQuaternion(cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,hd=new L,Ys=new Ve,Li=new ie,so=new L,Gr=new L,Q0=new L,j0=new Ve,ud=new L(1,0,0),dd=new L(0,1,0),fd=new L(0,0,1),pd={type:"added"},tm={type:"removed"},Zs={type:"childadded",child:null},Xc={type:"childremoved",child:null},Re=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new bn,n=new Ve,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new ee}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(ud,t)}rotateY(t){return this.rotateOnAxis(dd,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return hd.copy(t).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ud,t)}translateY(t){return this.translateOnAxis(dd,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Gr,so,this.up):Li.lookAt(so,Gr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Li),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new L(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),m=this._getHandJoint(l,y);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ro={h:0,s:0,l:0};function qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Zh(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qc(a,r,t+1/3),this.g=qc(a,r,t),this.b=qc(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ye.workingToColorSpace(Sn.copy(this),t),Math.round(ge(Sn.r*255,0,255))*65536+Math.round(ge(Sn.g*255,0,255))*256+Math.round(ge(Sn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=xn){ye.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(ro);let n=Jr(Ji.h,ro.h,e),s=Jr(Ji.s,ro.s,e),r=Jr(Ji.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Pt;Pt.NAMES=Mf;var aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new L,Di=new L,Yc=new L,Ni=new L,$s=new L,Ks=new L,md=new L,Zc=new L,$c=new L,Kc=new L,Jc=new We,Qc=new We,jc=new We,es=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Di.subVectors(n,e),Yc.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Di),c=ri.dot(Yc),l=Di.dot(Di),h=Di.dot(Yc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jc.setScalar(0),Qc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Di.subVectors(t,e),ri.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Ks.subVectors(r,n),Zc.subVectors(t,n);let c=$s.dot(Zc),l=Ks.dot(Zc);if(c<=0&&l<=0)return e.copy(n);$c.subVectors(t,s);let h=$s.dot($c),u=Ks.dot($c);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector($s,a);Kc.subVectors(t,r);let d=$s.dot(Kc),p=Ks.dot(Kc);if(p>=0&&d<=p)return e.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Ks,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return md.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(md,o);let m=1/(x+y+f);return a=y*m,o=f*m,e.copy(n).addScaledVector($s,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),oo.subVectors(this.max,Vr),Js.subVectors(t.a,Vr),Qs.subVectors(t.b,Vr),js.subVectors(t.c,Vr),Qi.subVectors(Qs,Js),ji.subVectors(js,Qs),Ms.subVectors(Js,js);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-Ms.z,Ms.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,Ms.z,0,-Ms.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-Ms.y,Ms.x,0];return!th(e,Js,Qs,js,oo)||(e=[1,0,0,0,1,0,0,0,1],!th(e,Js,Qs,js,oo))?!1:(lo.crossVectors(Qi,ji),e=[lo.x,lo.y,lo.z],th(e,Js,Qs,js,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new L,new L,new L,new L,new L,new L,new L,new L],ai=new L,ao=new Si,Js=new L,Qs=new L,js=new L,Qi=new L,ji=new L,Ms=new L,Vr=new L,oo=new L,lo=new L,Ss=new L;function th(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=t.dot(Ss),l=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nn=new L,co=new vt,nm=0,rn=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?Kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.array)}};var la=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ca=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},im=new Si,Wr=new L,eh=new L,ns=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):im.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(eh)),this.expandByPoint(Wr.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sm=0,Jn=new ie,nh=new Re,tr=new L,zn=new Si,Xr=new Si,dn=new L,He=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(zn.min,Xr.min),zn.expandByPoint(dn),dn.addVectors(zn.max,Xr.max),zn.expandByPoint(dn)):(zn.expandByPoint(Xr.min),zn.expandByPoint(Xr.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(t,l),dn.add(tr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new L,c[E]=new L;let h=new L,u=new L,f=new L,d=new vt,p=new vt,y=new vt,x=new L,m=new L;function _(E,A,C){l[E]=l[A]=l[C]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let N=1/(p.x*y.y-y.x*p.y);isFinite(N)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(N),o[E].add(x),o[A].add(x),o[C].add(x),c[E].add(m),c[A].add(m),c[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,A=b.length;E<A;++E){let C=b[E],N=C.start,O=C.count;for(let P=N,F=N+O;P<F;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new L,S=new L,T=new L,g=new L;function M(E){T.fromBufferAttribute(s,E),g.copy(T);let A=o[E];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),S.crossVectors(g,A);let N=S.dot(c[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,N)}for(let E=0,A=n.count;E<A;++E)l[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new rn(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new L,rm=new L,am=new ee,oi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ih.subVectors(n,e).cross(rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||am.getNormalMatrix(t),s=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},om=0,zi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=yr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Ah,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new L,sh=new L,ho=new L,uo=new L,Ho=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sh.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),uo.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),c=-uo.dot(ho),l=uo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(ho,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,y=e.y-a.y,x=e.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,v=Math.abs(c),S=Math.abs(l),T=Math.abs(h),g,M,E,A,C,N,O,P,F,D,B,X;if(v>=S&&v>=T?(E=c,N=u,F=p,X=m,c>=0?(g=l,M=h,A=f,C=d,O=y,P=x,D=_,B=b):(g=h,M=l,A=d,C=f,O=x,P=y,D=b,B=_)):S>=T?(E=l,N=f,F=y,X=_,l>=0?(g=h,M=c,A=d,C=u,O=x,P=p,D=b,B=m):(g=c,M=h,A=u,C=d,O=p,P=x,D=m,B=b)):(E=h,N=d,F=x,X=b,h>=0?(g=c,M=l,A=u,C=f,O=p,P=y,D=m,B=_):(g=l,M=c,A=f,C=u,O=y,P=p,D=_,B=m)),E===0)return null;let H=g/E,$=M/E,j=1/E,Et=A-H*N,kt=C-$*N,Q=O-H*F,ft=P-$*F,wt=D-H*X,Vt=B-$*X,rt=wt*ft-Vt*Q,zt=Et*Vt-kt*wt,Ce=Q*kt-ft*Et;if(s){if(rt<0||zt<0||Ce<0)return null}else if((rt<0||zt<0||Ce<0)&&(rt>0||zt>0||Ce>0))return null;let qt=rt+zt+Ce;if(qt===0)return null;let se=j*(rt*N+zt*F+Ce*X);return(qt>0?se<0:se>0)?null:this.at(se/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gd=new ie,bs=new Ho,fo=new ns,xd=new L,po=new L,mo=new L,go=new L,rh=new L,xo=new L,_d=new L,_o=new L,Wt=class extends Re{constructor(t=new He,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(rh.fromBufferAttribute(u,t),a?xo.addScaledVector(rh,h):xo.addScaledVector(rh.sub(e),h))}e.add(xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(fo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(fo,xd)===null||bs.origin.distanceToSquared(xd)>(t.far-t.near)**2))&&(gd.copy(r).invert(),bs.copy(t.ray).applyMatrix4(gd),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,d.start),b=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,S=b;v<S;v+=3){let T=o.getX(v),g=o.getX(v+1),M=o.getX(v+2);s=yo(this,m,t,n,l,h,u,T,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=p,m=y;x<m;x+=3){let _=o.getX(x),b=o.getX(x+1),v=o.getX(x+2);s=yo(this,a,t,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,d.start),b=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,S=b;v<S;v+=3){let T=v,g=v+1,M=v+2;s=yo(this,m,t,n,l,h,u,T,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let x=p,m=y;x<m;x+=3){let _=x,b=x+1,v=x+2;s=yo(this,a,t,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function lm(i,t,e,n,s,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===bi,o),c===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_o);return l<e.near||l>e.far?null:{distance:l,point:_o.clone(),object:i}}function yo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,po),i.getVertexPosition(c,mo),i.getVertexPosition(l,go);let h=lm(i,t,e,n,po,mo,go,_d);if(h){let u=new L;es.getBarycoord(_d,po,mo,go,u),s&&(h.uv=es.getInterpolatedAttribute(s,o,c,l,u,new vt)),r&&(h.uv1=es.getInterpolatedAttribute(r,o,c,l,u,new vt)),a&&(h.normal=es.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};es.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}var ha=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=fn,h=fn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new ie,yd=new ie,vo=[],vd=new Si,cm=new ie,qr=new Wt,Yr=new ns,is=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),vd.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Yr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),yd.multiplyMatrices(n,er),qr.matrixWorld=yd,qr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let c=vo[a];c.instanceId=r,c.object=this,e.push(c)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,gl,ei));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Es=new ns,hm=new vt(.5,.5),Mo=new L,ss=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],x=r[10],m=r[11],_=r[12],b=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,d-h,m-p,S-_).normalize(),s[1].setComponents(l+a,d+h,m+p,S+_).normalize(),s[2].setComponents(l+o,d+u,m+y,S+b).normalize(),s[3].setComponents(l-o,d-u,m-y,S-b).normalize(),n)s[4].setComponents(c,f,x,v).normalize(),s[5].setComponents(l-c,d-f,m-x,S-v).normalize();else if(s[4].setComponents(l-c,d-f,m-x,S-v).normalize(),e===Qn)s[5].setComponents(l+c,d+f,m+x,S+v).normalize();else if(e===or)s[5].setComponents(c,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=hm.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new ie,Go=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ua=class extends Rn{constructor(t=[],e=Ls,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},da=class extends Rn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Rn{constructor(t,e,n=ci,s,r,a,o=fn,c=fn,l,h=ki,u=1){if(h!==ki&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Hi{constructor(t,e=ci,n=Ls,s,r,a=fn,o=fn,c,l=ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pe=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function p(y,x,m,_,b,v,S,T,g,M,E){let A=v/g,C=S/M,N=v/2,O=S/2,P=T/2,F=g+1,D=M+1,B=0,X=0,H=new L;for(let $=0;$<D;$++){let j=$*C-O;for(let Et=0;Et<F;Et++){let kt=Et*A-N;H[y]=kt*_,H[x]=j*b,H[m]=P,l.push(H.x,H.y,H.z),H[y]=0,H[x]=0,H[m]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(Et/g),u.push(1-$/M),B+=1}}for(let $=0;$<M;$++)for(let j=0;j<g;j++){let Et=f+j+F*$,kt=f+j+F*($+1),Q=f+(j+1)+F*($+1),ft=f+(j+1)+F*$;c.push(Et,kt,ft),c.push(kt,Q,ft),X+=6}o.addGroup(d,X,E),d+=X,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ts=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new L,h=new vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ft=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],x=n/2,m=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function _(){let v=new L,S=new L,T=0,g=(e-t)/n;for(let M=0;M<=r;M++){let E=[],A=M/r,C=A*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,P=O*c+o,F=Math.sin(P),D=Math.cos(P);S.x=C*F,S.y=-A*n+x,S.z=C*D,u.push(S.x,S.y,S.z),v.set(F,g,D).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-A),E.push(p++)}y.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let A=y[E][M],C=y[E+1][M],N=y[E+1][M+1],O=y[E][M+1];(t>0||E!==0)&&(h.push(A,C,O),T+=3),(e>0||E!==r-1)&&(h.push(C,N,O),T+=3)}l.addGroup(m,T,0),m+=T}function b(v){let S=p,T=new vt,g=new L,M=0,E=v===!0?t:e,A=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,x*A,0),f.push(0,A,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let P=N/s*c+o,F=Math.cos(P),D=Math.sin(P);g.x=E*D,g.y=x*A,g.z=E*F,u.push(g.x,g.y,g.z),f.push(0,A,0),T.x=F*.5+.5,T.y=D*.5*A+.5,d.push(T.x,T.y),p++}for(let N=0;N<s;N++){let O=S+N,P=C+N;v===!0?h.push(P,P+1,O):h.push(P+1,P,O),M+=3}l.addGroup(m,M,v===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},an=class i extends Ft{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new L,v=new L,S=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],v),d(e[T+2],S),c(b,v,S,_)}function c(_,b,v,S){let T=S+1,g=[];for(let M=0;M<=T;M++){g[M]=[];let E=_.clone().lerp(v,M/T),A=b.clone().lerp(v,M/T),C=T-M;for(let N=0;N<=C;N++)N===0&&M===T?g[M][N]=E:g[M][N]=E.clone().lerp(A,N/C)}for(let M=0;M<T;M++)for(let E=0;E<2*(T-M)-1;E++){let A=Math.floor(E/2);E%2===0?(f(g[M][A+1]),f(g[M+1][A]),f(g[M][A])):(f(g[M][A+1]),f(g[M+1][A+1]),f(g[M+1][A]))}}function l(_){let b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new L;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=x(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],S=a[_+4],T=Math.max(b,v,S),g=Math.min(b,v,S);T>.9&&g<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let v=_*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let _=new L,b=new L,v=new L,S=new L,T=new vt,g=new vt,M=new vt;for(let E=0,A=0;E<r.length;E+=9,A+=6){_.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),T.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),S.copy(_).add(b).add(v).divideScalar(3);let C=x(S);y(T,A+0,_,C),y(g,A+2,b,C),y(M,A+4,v,C)}}function y(_,b,v,S){S<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=S/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new vt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Sd=new L,bd=new L,ah=new Jh,oh=new Jh,lh=new Jh,Wo=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),l=bd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),ah.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,x),oh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,x),lh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,x)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ah.calc(c),oh.calc(c),lh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function um(i,t){let e=1-i;return e*e*t}function dm(i,t){return 2*(1-i)*i*t}function fm(i,t){return i*i*t}function Qr(i,t,e,n){return um(i,t)+dm(i,e)+fm(i,n)}function pm(i,t){let e=1-i;return e*e*e*t}function mm(i,t){let e=1-i;return 3*e*e*i*t}function gm(i,t){return 3*(1-i)*i*i*t}function xm(i,t){return i*i*i*t}function jr(i,t,e,n,s){return pm(i,t)+mm(i,e)+gm(i,n)+xm(i,s)}var ga=class extends Gn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Gn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y),jr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Gn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Gn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Gn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Gn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ed(o,c.x,l.x,h.x,u.x),Ed(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Wo,CubicBezierCurve:ga,CubicBezierCurve3:Xo,EllipseCurve:fr,LineCurve:xa,LineCurve3:qo,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Yo,SplineCurve:ya}),Zo=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ph[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},As=class extends Zo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ga(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new fr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pr=class extends As{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new As().fromJSON(s))}return this}};function _m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=bm(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return va(r,a,e,o,c,l,0),a}function Sf(i,t,e,n,s){let r;if(s===Nm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=wd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=wd(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(Sa(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||qe(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Rm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?vm(i,n,s,r):ym(i)){t.push(c.i,i.i,l.i),Sa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Mm(Rs(i),t),va(i,t,e,n,s,r,2)):a===2&&Sm(i,t,e,n,s,r):va(Rs(i),t,e,n,s,r,1);break}}}function ym(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Zr(s,o,r,c,a,l,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),y=Math.max(o,c,l),x=Math.max(h,u,f),m=mh(d,p,t,e,n),_=mh(y,x,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=m&&v&&v.z<=_;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=x&&b!==s&&b!==a&&Zr(o,h,c,u,l,f,b.x,b.y)&&qe(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=x&&v!==s&&v!==a&&Zr(o,h,c,u,l,f,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=x&&b!==s&&b!==a&&Zr(o,h,c,u,l,f,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=x&&v!==s&&v!==a&&Zr(o,h,c,u,l,f,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Mm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&Ef(n,e,e.next,s)&&Ma(n,s)&&Ma(s,n)&&(t.push(n.i,e.i,s.i),Sa(e),Sa(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function Sm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Im(a,o)){let c=wf(a,o);a=Rs(a,a.next),c=Rs(c,c.next),va(a,t,e,n,s,r,0),va(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Sf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Pm(l))}s.sort(Em);for(let r=0;r<s.length;r++)e=wm(s[r],e);return e}function Em(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wm(i,t){let e=Tm(i,t);if(!e)return t;let n=wf(e,i);return Rs(n,n.next),Rs(e,e.next)}function Tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&bf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ma(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Am(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Am(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Rm(i,t,e,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cm(s)}function Cm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bf(i,t,e,n,s,r,a,o)}function Im(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lm(i,t)&&(Ma(i,t)&&Ma(t,i)&&Dm(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||mr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=bo(qe(i,t,e)),r=bo(qe(i,t,n)),a=bo(qe(e,n,i)),o=bo(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&So(i,e,t)||r===0&&So(i,n,t)||a===0&&So(e,i,n)||o===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function Lm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ma(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Dm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wf(i,t){let e=gh(i.i,i.x,i.y),n=gh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=gh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xh=class{static triangulate(t,e,n=2){return _m(t,e,n)}},ws=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Td(t),Ad(n,t);let a=t.length;e.forEach(Td);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ad(n,e[c]);let o=xh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ba=class i extends He{constructor(t=new pr([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Fm,b,v=!1,S,T,g,M;if(m){b=m.getSpacedPoints(h),v=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,nt),T=new L,g=new L,M=new L}f||(x=0,d=0,p=0,y=0);let E=o.extractPoints(l),A=E.shape,C=E.holes;if(!ws.isClockWise(A)){A=A.reverse();for(let nt=0,pt=C.length;nt<pt;nt++){let mt=C[nt];ws.isClockWise(mt)&&(C[nt]=mt.reverse())}}function O(nt){let mt=10000000000000001e-36,It=nt[0];for(let _t=1;_t<=nt.length;_t++){let jt=_t%nt.length,Nt=nt[jt],ae=Nt.x-It.x,le=Nt.y-It.y,ve=ae*ae+le*le,k=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(It.x),Math.abs(It.y)),Ge=mt*k*k;if(ve<=Ge){nt.splice(jt,1),_t--;continue}It=Nt}}O(A),C.forEach(O);let P=C.length,F=A;for(let nt=0;nt<P;nt++){let pt=C[nt];A=A.concat(pt)}function D(nt,pt,mt){return pt||Qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,mt)}let B=A.length;function X(nt,pt,mt){let It,_t,jt,Nt=nt.x-pt.x,ae=nt.y-pt.y,le=mt.x-nt.x,ve=mt.y-nt.y,k=Nt*Nt+ae*ae,Ge=Nt*ve-ae*le;if(Math.abs(Ge)>Number.EPSILON){let it=Math.sqrt(k),Zt=Math.sqrt(le*le+ve*ve),ct=pt.x-ae/it,Me=pt.y+Nt/it,Rt=mt.x-ve/Zt,Ht=mt.y+le/Zt,I=((Rt-ct)*ve-(Ht-Me)*le)/(Nt*ve-ae*le);It=ct+Nt*I-nt.x,_t=Me+ae*I-nt.y;let w=It*It+_t*_t;if(w<=2)return new vt(It,_t);jt=Math.sqrt(w/2)}else{let it=!1;Nt>Number.EPSILON?le>Number.EPSILON&&(it=!0):Nt<-Number.EPSILON?le<-Number.EPSILON&&(it=!0):Math.sign(ae)===Math.sign(ve)&&(it=!0),it?(It=-ae,_t=Nt,jt=Math.sqrt(k)):(It=Nt,_t=ae,jt=Math.sqrt(k/2))}return new vt(It/jt,_t/jt)}let H=[];for(let nt=0,pt=F.length,mt=pt-1,It=nt+1;nt<pt;nt++,mt++,It++)mt===pt&&(mt=0),It===pt&&(It=0),H[nt]=X(F[nt],F[mt],F[It]);let $=[],j,Et=H.concat();for(let nt=0,pt=P;nt<pt;nt++){let mt=C[nt];j=[];for(let It=0,_t=mt.length,jt=_t-1,Nt=It+1;It<_t;It++,jt++,Nt++)jt===_t&&(jt=0),Nt===_t&&(Nt=0),j[It]=X(mt[It],mt[jt],mt[Nt]);$.push(j),Et=Et.concat(j)}let kt;if(x===0)kt=ws.triangulateShape(F,C);else{let nt=[],pt=[];for(let mt=0;mt<x;mt++){let It=mt/x,_t=d*Math.cos(It*Math.PI/2),jt=p*Math.sin(It*Math.PI/2)+y;for(let Nt=0,ae=F.length;Nt<ae;Nt++){let le=D(F[Nt],H[Nt],jt);zt(le.x,le.y,-_t),It===0&&nt.push(le)}for(let Nt=0,ae=P;Nt<ae;Nt++){let le=C[Nt];j=$[Nt];let ve=[];for(let k=0,Ge=le.length;k<Ge;k++){let it=D(le[k],j[k],jt);zt(it.x,it.y,-_t),It===0&&ve.push(it)}It===0&&pt.push(ve)}}kt=ws.triangulateShape(nt,pt)}let Q=kt.length,ft=p+y;for(let nt=0;nt<B;nt++){let pt=f?D(A[nt],Et[nt],ft):A[nt];v?(g.copy(S.normals[0]).multiplyScalar(pt.x),T.copy(S.binormals[0]).multiplyScalar(pt.y),M.copy(b[0]).add(g).add(T),zt(M.x,M.y,M.z)):zt(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<B;pt++){let mt=f?D(A[pt],Et[pt],ft):A[pt];v?(g.copy(S.normals[nt]).multiplyScalar(mt.x),T.copy(S.binormals[nt]).multiplyScalar(mt.y),M.copy(b[nt]).add(g).add(T),zt(M.x,M.y,M.z)):zt(mt.x,mt.y,u/h*nt)}for(let nt=x-1;nt>=0;nt--){let pt=nt/x,mt=d*Math.cos(pt*Math.PI/2),It=p*Math.sin(pt*Math.PI/2)+y;for(let _t=0,jt=F.length;_t<jt;_t++){let Nt=D(F[_t],H[_t],It);zt(Nt.x,Nt.y,u+mt)}for(let _t=0,jt=C.length;_t<jt;_t++){let Nt=C[_t];j=$[_t];for(let ae=0,le=Nt.length;ae<le;ae++){let ve=D(Nt[ae],j[ae],It);v?zt(ve.x,ve.y+b[h-1].y,b[h-1].x+mt):zt(ve.x,ve.y,u+mt)}}}wt(),Vt();function wt(){let nt=s.length/3;if(f){let pt=0,mt=B*pt;for(let It=0;It<Q;It++){let _t=kt[It];Ce(_t[2]+mt,_t[1]+mt,_t[0]+mt)}pt=h+x*2,mt=B*pt;for(let It=0;It<Q;It++){let _t=kt[It];Ce(_t[0]+mt,_t[1]+mt,_t[2]+mt)}}else{for(let pt=0;pt<Q;pt++){let mt=kt[pt];Ce(mt[2],mt[1],mt[0])}for(let pt=0;pt<Q;pt++){let mt=kt[pt];Ce(mt[0]+B*h,mt[1]+B*h,mt[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function Vt(){let nt=s.length/3,pt=0;rt(F,pt),pt+=F.length;for(let mt=0,It=C.length;mt<It;mt++){let _t=C[mt];rt(_t,pt),pt+=_t.length}n.addGroup(nt,s.length/3-nt,1)}function rt(nt,pt){let mt=nt.length;for(;--mt>=0;){let It=mt,_t=mt-1;_t<0&&(_t=nt.length-1);for(let jt=0,Nt=h+x*2;jt<Nt;jt++){let ae=B*jt,le=B*(jt+1),ve=pt+It+ae,k=pt+_t+ae,Ge=pt+_t+le,it=pt+It+le;qt(ve,k,Ge,it)}}}function zt(nt,pt,mt){c.push(nt),c.push(pt),c.push(mt)}function Ce(nt,pt,mt){se(nt),se(pt),se(mt);let It=s.length/3,_t=_.generateTopUV(n,s,It-3,It-2,It-1);fe(_t[0]),fe(_t[1]),fe(_t[2])}function qt(nt,pt,mt,It){se(nt),se(pt),se(It),se(pt),se(mt),se(It);let _t=s.length/3,jt=_.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);fe(jt[0]),fe(jt[1]),fe(jt[3]),fe(jt[1]),fe(jt[2]),fe(jt[3])}function se(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function fe(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ph[s.type]().fromJSON(s)),new i(n,t.options)}},Fm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,c),new vt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new vt(a,1-c),new vt(l,1-u),new vt(f,1-p),new vt(y,1-m)]:[new vt(o,1-c),new vt(h,1-u),new vt(d,1-p),new vt(x,1-m)]}};function Um(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jn=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ea=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},on=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],y=[],x=[];for(let m=0;m<h;m++){let _=m*f-a;for(let b=0;b<l;b++){let v=b*u-r;p.push(v,-_,0),y.push(0,0,1),x.push(b/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let b=_+l*m,v=_+l*(m+1),S=_+1+l*(m+1),T=_+1+l*m;d.push(b,v,T),d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gi=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new L,p=new vt;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let m=r+x/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let x=y*(n+1);for(let m=0;m<n;m++){let _=m+x,b=_,v=_+n+1,S=_+n+2,T=_+1;o.push(b,v,T),o.push(v,S,T)}}this.setIndex(o),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var li=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,f=new L,d=[],p=[],y=[],x=[];for(let m=0;m<=n;m++){let _=[],b=m/n,v=a+b*o,S=t*Math.cos(v),T=Math.sqrt(t*t-S*S),g=0;m===0&&a===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let E=M/e,A=s+E*r;u.x=-T*Math.cos(A),u.y=S,u.z=T*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),x.push(E+g,1-b),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let b=h[m][_+1],v=h[m][_],S=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&d.push(b,v,T),(m!==n-1||c<Math.PI)&&d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new L,d=new L,p=new L;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(x))*Math.cos(_),d.y=(t+e*Math.cos(x))*Math.sin(_),d.z=e*Math.sin(x),l.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let m=(s+1)*y+x-1,_=(s+1)*(y-1)+x-1,b=(s+1)*(y-1)+x,v=(s+1)*y+x;c.push(m,_,v),c.push(_,b,v)}this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Tf={clone:Fs,merge:En},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ta=class extends zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ue=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=t,o=2*e-n;break;case fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,c=2*n-e;break;case fh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,x=y*p,m=-f*x+2*f*y-f*p,_=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*p+1,b=(-1-d)*x+(1.5+d)*y+.5*p,v=d*x-d*y;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[l+S]+b*a[c+S]+v*a[u+S];return r}},jo=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},tl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends rs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),y=1-p;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let y=a[l+p],x=a[c+p],m=d*f+p*2,_=u[m],b=u[m+1],v=t*f+p*2,S=h[v],T=h[v+1],g=Hm(n,e,_,S,s);r[p]=Af(g,y,b,T,x)}return r}};function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=zm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(Pd(this.settings.inTangents,t),Pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&P0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Oo;var as=class extends Vn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ta;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ve.slerpFlat(r,0,a,l-o,a,l,c);return r}},Aa=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Vn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ta;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new al,ol=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ch=new ie,Id=new L,Ld=new L,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wo=new L,To=new Ve,yi=new L,Pa=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,To,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wo,To,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new L,Dd=new vt,Nd=new vt,_n=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Nd),e.subVectors(Nd,Dd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _h=class extends Ca{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Ia=class extends gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},La=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends Ca{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ir=-90,sr=1,xr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new _n(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new _n(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new _n(ir,sr,t,e);o.layers=this.layers,this.add(o);let c=new _n(ir,sr,t,e);c.layers=this.layers,this.add(c);let l=new _n(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ll=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jh="\\[\\]\\.:\\/",Gm=new RegExp("["+jh+"]","g"),tu="[^"+jh+"]",Vm="[^"+jh.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",tu),Xm=/(WCOD+)?/.source.replace("WCOD",Vm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Zm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),$m=["material","materials","bones","map"],vh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=vh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var au=class au{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};au.prototype.isMatrix2=!0;var Mh=au;function eu(i,t,e,n){let s=Km(n);switch(e){case zh:return i*t;case gl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case El:case wl:case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case za:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case Nn:case Uh:return{byteLength:1,components:1};case Mr:case Oh:case hi:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case ci:case fl:case ei:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ig(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Gx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,M_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,E_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,w_=`#define PHONG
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
}`,T_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,C_=`#define TOON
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
}`,P_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,I_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,F_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Sg,color_fragment:bg,color_pars_fragment:Eg,color_pars_vertex:wg,color_vertex:Tg,common:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Pg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ng,envmap_fragment:Fg,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:$g,envmap_vertex:kg,fog_vertex:zg,fog_pars_vertex:Hg,fog_fragment:Gg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Zg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:jg,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:dx,map_particle_pars_fragment:fx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:yx,morphtarget_vertex:vx,normal_fragment_begin:Mx,normal_fragment_maps:Sx,normal_pars_fragment:bx,normal_pars_vertex:Ex,normal_vertex:wx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Px,opaque_fragment:Ix,packing:Lx,premultiplied_alpha_fragment:Dx,project_vertex:Nx,dithering_fragment:Fx,dithering_pars_fragment:Ux,roughnessmap_fragment:Ox,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:zx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Gx,skinbase_vertex:Vx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:Zx,tonemapping_fragment:$x,tonemapping_pars_fragment:Kx,transmission_fragment:Jx,transmission_pars_fragment:Qx,uv_pars_fragment:jx,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:l_,depth_vert:c_,depth_frag:h_,distance_vert:u_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:y_,meshlambert_frag:v_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:E_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:P_,points_vert:I_,points_frag:L_,shadow_vert:D_,shadow_frag:N_,sprite_vert:F_,sprite_frag:U_},At={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ti={basic:{uniforms:En([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:En([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:En([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:En([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:En([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Pt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:En([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:En([At.points,At.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:En([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:En([At.common,At.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:En([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:En([At.sprite,At.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:En([At.common,At.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:En([At.lights,At.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Kl={r:0,b:0,g:0},O_=new ie,Jf=new ee;Jf.set(-1,0,0,0,1,0,0,0,1);function B_(i,t,e,n,s,r){let a=new Pt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let v=_.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(_){let b=!1,v=d(_);v===null?x(a,o):v&&v.isColor&&(x(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,b){let v=d(b);v&&v.isCubeTexture?(l===void 0&&(l=new Wt(new pe(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Fs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jf),l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Pe,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Wt(new on(2,2),new ti({name:"BackgroundMaterial",uniforms:Fs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function x(_,b){_.getRGB(Kl,Qh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,x(a,o)},render:p,addToRenderList:y,dispose:m}}function k_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,O,P,F){let D=!1,B=u(C,P,O,N);r!==B&&(r=B,l(r.object)),D=d(C,P,O,F),D&&p(C,P,O,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(C,N,O,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,O,P){let F=P.wireframe===!0,D=n[N.id];D===void 0&&(D={},n[N.id]=D);let B=C.isInstancedMesh===!0?C.id:0,X=D[B];X===void 0&&(X={},D[B]=X);let H=X[O.id];H===void 0&&(H={},X[O.id]=H);let $=H[F];return $===void 0&&($=f(c()),H[F]=$),$}function f(C){let N=[],O=[],P=[];for(let F=0;F<e;F++)N[F]=0,O[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:P,object:C,attributes:{},index:null}}function d(C,N,O,P){let F=r.attributes,D=N.attributes,B=0,X=O.getAttributes();for(let H in X)if(X[H].location>=0){let j=F[H],Et=D[H];if(Et===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor)),j===void 0||j.attribute!==Et||Et&&j.data!==Et.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(C,N,O,P){let F={},D=N.attributes,B=0,X=O.getAttributes();for(let H in X)if(X[H].location>=0){let j=D[H];j===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let Et={};Et.attribute=j,j&&j.data&&(Et.data=j.data),F[H]=Et,B++}r.attributes=F,r.attributesNum=B,r.index=P}function y(){let C=r.newAttributes;for(let N=0,O=C.length;N<O;N++)C[N]=0}function x(C){m(C,0)}function m(C,N){let O=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;O[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),F[C]!==N&&(i.vertexAttribDivisor(C,N),F[C]=N)}function _(){let C=r.newAttributes,N=r.enabledAttributes;for(let O=0,P=N.length;O<P;O++)N[O]!==C[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function b(C,N,O,P,F,D,B){B===!0?i.vertexAttribIPointer(C,N,O,F,D):i.vertexAttribPointer(C,N,O,P,F,D)}function v(C,N,O,P){y();let F=P.attributes,D=O.getAttributes(),B=N.defaultAttributeValues;for(let X in D){let H=D[X];if(H.location>=0){let $=F[X];if($===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let j=$.normalized,Et=$.itemSize,kt=t.get($);if(kt===void 0)continue;let Q=kt.buffer,ft=kt.type,wt=kt.bytesPerElement,Vt=ft===i.INT||ft===i.UNSIGNED_INT||$.gpuType===fl;if($.isInterleavedBufferAttribute){let rt=$.data,zt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Ce=$.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let qt=0;qt<H.locationSize;qt++)m(H.location+qt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let qt=0;qt<H.locationSize;qt++)x(H.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let qt=0;qt<H.locationSize;qt++)b(H.location+qt,Et/H.locationSize,ft,j,zt*wt,(Ce+Et/H.locationSize*qt)*wt,Vt)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt,$.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<H.locationSize;rt++)x(H.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let rt=0;rt<H.locationSize;rt++)b(H.location+rt,Et/H.locationSize,ft,j,Et*wt,Et/H.locationSize*rt*wt,Vt)}}else if(B!==void 0){let j=B[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}_()}function S(){E();for(let C in n){let N=n[C];for(let O in N){let P=N[O];for(let F in P){let D=P[F];for(let B in D)h(D[B].object),delete D[B];delete P[F]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let O in N){let P=N[O];for(let F in P){let D=P[F];for(let B in D)h(D[B].object),delete D[B];delete P[F]}}delete n[C.id]}function g(C){for(let N in n){let O=n[N];for(let P in O){let F=O[P];if(F[C.id]===void 0)continue;let D=F[C.id];for(let B in D)h(D[B].object),delete D[B];delete F[C.id]}}}function M(C){for(let N in n){let O=n[N],P=C.isInstancedMesh===!0?C.id:0,F=O[P];if(F!==void 0){for(let D in F){let B=F[D];for(let X in B)h(B[X].object),delete B[X];delete F[D]}delete O[P],Object.keys(O).length===0&&delete n[N]}}}function E(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function z_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==ei&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:T}}function G_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,b=_*4,v=m.clippingState||null;c.value=v,v=h(p,f,b,d);for(let S=0;S!==b;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=c.value,p!==!0||x===null){let m=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let b=0,v=d;b!==y;++b,v+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(x,v),x[v+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Xa=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ps});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=An),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Cf=256,V_=3,W_=20,Qf=256,jf=16,X_=3,q_=new L,Y_=new Pt,Ql=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Wt(new pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=q_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Y_));let x=new xr(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cf,$h(t))}_fromTexture(t,e){t.mapping===Ls||t.mapping===vr?this._setSize(t.image.length===0?Cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pf(t,!1,!1),n=Math.log2(t)-V_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ls||t.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=$_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-X_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Pf(i,t,e){return new Xa(i,{minFilter:Vi,generateMipmaps:t,type:hi,colorSpace:ea,depthBuffer:e})}function qa(i,t,e){return new ti({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:je,blending:Ps,depthTest:!1,depthWrite:!1})}function Z_(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $_(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K_(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function If(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lf(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===hl||d===ul)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Xa(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===hl||d===ul,y=d===Ls||d===vr;if(p||y){let x=e.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ql(i)),x=p?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Ql(i)),x=p?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,d){return d===hl?f.mapping=Ls:d===ul&&(f.mapping=vr),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$r("WebGLRenderer: "+n+" extension not supported."),s}}}function j_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(p){let y=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let _=y!==null?y.array.length:x.array.length/3-1,b=x.count>=65535?ca:la,v=new b(Math.ceil(_/3)*6,1),S=v.array;if(y!==null){let g=y.array;m=y.version;for(let M=0,E=0;M<_;M+=3){let A=g[M+0],C=g[M+1],N=g[M+2];S[E++]=A,S[E++]=C,S[E++]=C,S[E++]=N,S[E++]=N,S[E++]=A}}else{m=x.version;for(let g=0,M=0;g<_;g+=3){let E=g+0,A=g+1,C=g+2;S[M++]=E,S[M++]=A,S[M++]=A,S[M++]=C,S[M++]=C,S[M++]=E}}v.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function f(p){let y=r.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function ty(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let x=0;x<d;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ey(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ny(i,t,e){let n=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=o.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*S*4*u),g=new sa(T,v,S,u);g.type=ei,g.needsUpdate=!0;let M=b*4;for(let A=0;A<u;A++){let C=x[A],N=m[A],O=_[A],P=v*S*4*A;for(let F=0;F<C.count;F++){let D=F*M;d===!0&&(s.fromBufferAttribute(C,F),T[P+D+0]=s.x,T[P+D+1]=s.y,T[P+D+2]=s.z,T[P+D+3]=0),p===!0&&(s.fromBufferAttribute(N,F),T[P+D+4]=s.x,T[P+D+5]=s.y,T[P+D+6]=s.z,T[P+D+7]=0),y===!0&&(s.fromBufferAttribute(O,F),T[P+D+8]=s.x,T[P+D+9]=s.y,T[P+D+10]=s.z,T[P+D+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new vt(v,S)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function iy(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sy={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function ry(i,t,e,n,s,r){let a=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new He;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(h,u),d=new La(-1,1,1,-1,0,1),p=null,y=null,x=!1,m,_=null,b=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),c!==null&&c.setSize(S,T);for(let g=0;g<b.length;g++){let M=b[g];M.setSize&&M.setSize(S,T)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let T=a.width,g=a.height;b.length>0&&o===null&&(o=new Hn(T,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new Hn(T,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(E=>E.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Hi(T,g),r===!0&&(l.format=Wi,l.type=Ds)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let E=0;E<b.length;E++){let A=b[E];A.setSize&&A.setSize(T,g),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,T){if(x||S.toneMapping===Ei&&b.length===0)return!1;if(_=T,T!==null){let g=T.width,M=T.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=m,x=!0;let g=a,M=o;for(let E=0;E<b.length;E++){let A=b[E];A.enabled!==!1&&(A.render(S,M,g,T),A.needsSwap!==!1&&(g=M,M=M===o?c:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,u.defines={},ye.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");let E=sy[y];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(_),S.render(f,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tp=new Rn,ep=new Hi(1,1),np=new fa(1),ip=new sa,sp=new zo,rp=new ua,Df=[],Nf=[],Ff=new Float32Array(16),Uf=new Float32Array(9),Of=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),cn(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),cn(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),cn(e,n)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(ep):r=tp,e.setTexture2D(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sp,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(np):r=rp,e.setTextureCube(t||r,s)}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ip,s)}function wy(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(i,t){i.uniform1fv(this.addr,t)}function Ay(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Cy(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Iy(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ly(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dy(i,t){i.uniform1iv(this.addr,t)}function Ny(i,t){i.uniform2iv(this.addr,t)}function Fy(i,t){i.uniform3iv(this.addr,t)}function Uy(i,t){i.uniform4iv(this.addr,t)}function Oy(i,t){i.uniform1uiv(this.addr,t)}function By(i,t){i.uniform2uiv(this.addr,t)}function ky(i,t){i.uniform3uiv(this.addr,t)}function zy(i,t){i.uniform4uiv(this.addr,t)}function Hy(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(ep):a=tp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sp,r[a])}function Vy(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(np):a=rp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wy(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ip,r[a])}function Xy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return By;case 36295:return ky;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Bf(i,t){i.seq.push(t),i.map[t.id]=t}function qy(i,t,e){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bf(e,l===void 0?new cu(o,i,t):new hu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uu(o),Bf(e,u)),e=u}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);qy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yy=37297,Zy=0;function $y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zf=new ee;function Ky(i){ye._getMatrix(zf,ye.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$y(i.getShaderSource(t),o)}else return r}function Jy(i,t){let e=Ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Nh]:"Neutral",[Lh]:"Custom"};function jy(i,t){let e=Qy[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new L;function t1(){ye.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function n1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wa(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(s1,r1)}function r1(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(a1,o1)}function o1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var l1={[Cs]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function c1(i){return l1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h1={[vr]:"ENVMAP_MODE_REFRACTION"};function u1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[Na]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function f1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function p1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=c1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u1(e),u=f1(e),f=e1(e),d=n1(r),p=s.createProgram(),y,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),x.length>0&&(x+=`
`)):(y=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),x=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?de.tonemapping_pars_fragment:"",e.toneMapping!==Ei?jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),t1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=du(a),a=Gf(a,e),a=Vf(a,e),o=du(o),o=Gf(o,e),o=Vf(o,e),a=Wf(a),o=Wf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=m+y+a,b=m+x+o,v=kf(s,s.VERTEX_SHADER,_),S=kf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(S)||"",P=C.trim(),F=N.trim(),D=O.trim(),B=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let H=Hf(s,v,"vertex"),$=Hf(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+H+`
`+$)}else P!==""?Kt("WebGLProgram: Program Info Log:",P):(F===""||D==="")&&(X=!1);X&&(A.diagnostics={runnable:B,programLog:P,vertexShader:{log:F,prefix:y},fragmentShader:{log:D,prefix:x}})}s.deleteShader(v),s.deleteShader(S),g=new Sr(s,p),M=i1(s,p)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,Yy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var m1=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=m1++,this.code=t,this.usedTimes=0}};function g1(i){return i===ls||i===za||i===Ha}function x1(i,t,e,n,s,r){let a=new ra,o=new fu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,M,E,A,C,N){let O=A.fog,P=C.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||F,D),X=f[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Kt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=$!==void 0?$.length:0,Et=0;P.morphAttributes.position!==void 0&&(Et=1),P.morphAttributes.normal!==void 0&&(Et=2),P.morphAttributes.color!==void 0&&(Et=3);let kt,Q,ft,wt;if(X){let Tt=Ti[X];kt=Tt.vertexShader,Q=Tt.fragmentShader}else{kt=g.vertexShader,Q=g.fragmentShader;let Tt=o.getVertexShaderStage(g),De=o.getFragmentShaderStage(g);o.update(g,Tt,De),ft=Tt.id,wt=De.id}let Vt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),zt=C.isInstancedMesh===!0,Ce=C.isBatchedMesh===!0,qt=!!g.map,se=!!g.matcap,fe=!!B,nt=fe&&B.isPMREMTexture===!0,pt=!!g.aoMap,mt=!!g.lightMap,It=!!g.bumpMap&&g.wireframe===!1,_t=!!g.normalMap,jt=!!g.displacementMap,Nt=!!g.emissiveMap,ae=!!g.metalnessMap,le=!!g.roughnessMap,ve=g.anisotropy>0,k=g.clearcoat>0,Ge=g.diffuseRoughness>0,it=g.dispersion>0,Zt=g.retroreflectivity>0,ct=g.iridescence>0,Me=g.sheen>0,Rt=g.transmission>0,Ht=ve&&!!g.anisotropyMap,I=k&&!!g.clearcoatMap,w=k&&!!g.clearcoatNormalMap,G=k&&!!g.clearcoatRoughnessMap,ot=Ge&&!!g.diffuseRoughnessMap,et=ct&&!!g.iridescenceMap,lt=ct&&!!g.iridescenceThicknessMap,st=Me&&!!g.sheenColorMap,Y=Me&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ht=!!g.specularColorMap,U=!!g.specularIntensityMap,tt=Rt&&!!g.transmissionMap,J=Rt&&!!g.thicknessMap,yt=!!g.gradientMap,gt=!!g.alphaMap,Mt=g.alphaTest>0,Xt=!!g.alphaHash,ce=!!g.extensions,ut=Ei;g.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Yt=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,oe={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:kt,fragmentShader:Q,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Ce,batchingColor:Ce&&C._colorsTexture!==null,instancing:zt,instancingColor:zt&&C.instanceColor!==null,instancingMorph:zt&&C.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qt,matcap:se,envMap:fe,envMapMode:fe&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?Yt.length-1:null,envMapSize:nt?Yt[0].width:null,aoMap:pt,lightMap:mt,bumpMap:It,normalMap:_t,displacementMap:jt,emissiveMap:Nt,normalMapObjectSpace:_t&&g.normalMapType===of,normalMapTangentSpace:_t&&g.normalMapType===Ga,packedNormalMap:_t&&g.normalMapType===Ga&&g1(g.normalMap.format),metalnessMap:ae,roughnessMap:le,anisotropy:ve,anisotropyMap:Ht,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ge,diffuseRoughnessMap:ot,dispersion:it,retroreflection:Zt,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:Me,sheenColorMap:st,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ht,specularIntensityMap:U,transmission:Rt,transmissionMap:tt,thicknessMap:J,gradientMap:yt,opaque:g.transparent===!1&&g.blending===yr&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:Mt,alphaHash:Xt,combine:g.combine,mapUv:qt&&d(g.map.channel),aoMapUv:pt&&d(g.aoMap.channel),lightMapUv:mt&&d(g.lightMap.channel),bumpMapUv:It&&d(g.bumpMap.channel),normalMapUv:_t&&d(g.normalMap.channel),displacementMapUv:jt&&d(g.displacementMap.channel),emissiveMapUv:Nt&&d(g.emissiveMap.channel),metalnessMapUv:ae&&d(g.metalnessMap.channel),roughnessMapUv:le&&d(g.roughnessMap.channel),anisotropyMapUv:Ht&&d(g.anisotropyMap.channel),clearcoatMapUv:I&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:st&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(g.sheenRoughnessMap.channel),specularMapUv:Z&&d(g.specularMap.channel),specularColorMapUv:ht&&d(g.specularColorMap.channel),specularIntensityMapUv:U&&d(g.specularIntensityMap.channel),transmissionMapUv:tt&&d(g.transmissionMap.channel),thicknessMapUv:J&&d(g.thicknessMap.channel),alphaMapUv:gt&&d(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_t||ve),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(qt||gt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&_t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:qt&&g.map.isVideoTexture===!0&&ye.getTransfer(g.map.colorSpace)===Pe,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&ye.getTransfer(g.emissiveMap.colorSpace)===Pe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ye,flipSided:g.side===je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)M.push(E),M.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(x(M,g),m(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let M=f[g.type],E;if(M){let A=Ti[M];E=Tf.clone(A.uniforms)}else E=g.uniforms;return E}function b(g,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new p1(i,M,g,s),l.push(E),h.set(M,E)),E}function v(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:T}}function _1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,x,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=x,_.group=m),t++,_}function c(f,d,p,y,x,m,_){_.reversedDepth===!0&&(x=-x);let b=o(f,d,p,y,x,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function l(f,d,p,y,x,m){let _=o(f,d,p,y,x,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||y1),n.length>1&&n.sort(d||qf),s.length>1&&s.sort(d||qf)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function v1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yf,i.set(n,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function M1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Pt};break;case"SpotLight":e={position:new L,direction:new L,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b1=0;function E1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){let t=new M1,e=S1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new ie,a=new ie;function o(l){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,y=0,x=0,m=0,_=0,b=0,v=0,S=0,T=0,g=0,M=0,E=0,A=0;l.sort(E1);for(let N=0,O=l.length;N<O;N++){let P=l[N],F=P.color,D=P.intensity,B=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ls?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*D,u+=F.g*D,f+=F.b*D;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],D);A++}else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=X;let Et=$.getViewportCount();for(let kt=0;kt<Et;kt++)n.sunShadowMatrix[y+kt]=$.getMatrix(kt),n.sunShadowCascade[y+kt]=$._cascadeData[kt];y+=Et,p++}n.sun[d]=H,d++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.directionalShadow[x]=j,n.directionalShadowMap[x]=X,n.directionalShadowMatrix[x]=P.shadow.matrix,S++}n.directional[x]=H,x++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(D),H.distance=B,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;let $=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,$.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=X,g++}_++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(F).multiplyScalar(D),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=H,b++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=H,m++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(D),H.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[v]=H,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==x||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==b||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==M||C.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.sunLength=d,C.directionalLength=x,C.pointLength=m,C.spotLength=_,C.rectAreaLength=b,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=M,C.numLightProbes=A,n.version=b1++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,x=0,m=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let v=l[_];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Zf(i){let t=new w1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function T1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zf(i),t.set(s,[o])):r>=a.length?(o=new Zf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],P1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],$f=new ie,Va=new L,lu=new L;function I1(i,t,e){let n=new ss,s=new vt,r=new vt,a=new We,o=new Ko,c=new Jo,l={},h=e.maxTextureSize,u={[bi]:je,[je]:bi,[Ye]:Ye},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(T,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===Od&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=T.length;P<F;P++){let D=T[P],B=D.shadow;if(B===void 0){Kt("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===_r){if(D.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Hn(s.x,s.y,{format:ls,type:hi,minFilter:An,magFilter:An,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new Hi(s.x,s.y,ei),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=ki,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn}else D.isPointLight?(B.map=new Xa(s.x),B.map.depthTexture=new fa(s.x,ci)):(B.map=new Hn(s.x,s.y),B.map.depthTexture=new Hi(s.x,s.y,ci)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=ki,this.type===Cs?(B.map.depthTexture.compareFunction=H?Vh:Gh,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();D.isPointLight!==!0&&B.updateMatrices(D,M);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let Et=0;Et<$;Et++){let kt=B.getCamera(Et);if(D.isPointLight){let Q=B.camera,ft=B.matrix,wt=D.distance||Q.far;wt!==Q.far&&(Q.far=wt,Q.updateProjectionMatrix()),Va.setFromMatrixPosition(D.matrixWorld),Q.position.copy(Va),lu.copy(Q.position),lu.add(C1[Et]),Q.up.copy(P1[Et]),Q.lookAt(lu),Q.updateMatrixWorld(),ft.makeTranslation(-Va.x,-Va.y,-Va.z),$f.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix($f,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(B.map),i.clear());let Q=B.getViewport(Et);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(a)}n=B.getFrustum(Et),v(g,M,kt,D,j,this.type)}B.isPointLightShadow!==!0&&this.type===_r&&_(B,M),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(E,A,C)};function _(T,g){let M=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Hn(s.x,s.y,{format:ls,type:hi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,d,y,null)}function b(T,g,M,E){let A=null,C=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=A.uuid,O=g.uuid,P=l[N];P===void 0&&(P={},l[N]=P);let F=P[O];F===void 0&&(F=A.clone(),P[O]=F,g.addEventListener("dispose",S)),A=F}if(A.visible=g.visible,A.wireframe=g.wireframe,E===_r?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=M}return A}function v(T,g,M,E,A,C){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===_r)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=t.update(T),F=T.material;if(Array.isArray(F)){let D=P.groups;for(let B=0,X=D.length;B<X;B++){let H=D[B],$=F[H.materialIndex];if($&&$.visible){let j=b(T,$,E,C);T.onBeforeShadow(i,T,g,M,P,j,H),i.renderBufferDirect(M,null,P,j,T,H),T.onAfterShadow(i,T,g,M,P,j,H)}}}else if(F.visible){let D=b(T,F,E,C);T.onBeforeShadow(i,T,g,M,P,D,null),i.renderBufferDirect(M,null,P,D,T,null),T.onAfterShadow(i,T,g,M,P,D,null)}}let O=T.children;for(let P=0,F=O.length;P<F;P++)v(O[P],g,M,E,A,C)}function S(T){T.target.removeEventListener("dispose",S);for(let M in l){let E=l[M],A=T.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function L1(i,t){function e(){let U=!1,tt=new We,J=null,yt=new We(0,0,0,0);return{setMask:function(gt){J!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),J=gt)},setLocked:function(gt){U=gt},setClear:function(gt,Mt,Xt,ce,ut){ut===!0&&(gt*=ce,Mt*=ce,Xt*=ce),tt.set(gt,Mt,Xt,ce),yt.equals(tt)===!1&&(i.clearColor(gt,Mt,Xt,ce),yt.copy(tt))},reset:function(){U=!1,J=null,yt.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,J=null,yt=null,gt=null;return{setReversed:function(Mt){if(tt!==Mt){let Xt=t.get("EXT_clip_control");Mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let ce=gt;gt=null,this.setClear(ce)}},getReversed:function(){return tt},setTest:function(Mt){Mt?rt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Mt){J!==Mt&&!U&&(i.depthMask(Mt),J=Mt)},setFunc:function(Mt){if(tt&&(Mt=_f[Mt]),yt!==Mt){switch(Mt){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){gt!==Mt&&(gt=Mt,tt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){U=!1,J=null,yt=null,gt=null,tt=!1}}}function s(){let U=!1,tt=null,J=null,yt=null,gt=null,Mt=null,Xt=null,ce=null,ut=null;return{setTest:function(Yt){U||(Yt?rt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Yt){tt!==Yt&&!U&&(i.stencilMask(Yt),tt=Yt)},setFunc:function(Yt,oe,Tt){(J!==Yt||yt!==oe||gt!==Tt)&&(i.stencilFunc(Yt,oe,Tt),J=Yt,yt=oe,gt=Tt)},setOp:function(Yt,oe,Tt){(Mt!==Yt||Xt!==oe||ce!==Tt)&&(i.stencilOp(Yt,oe,Tt),Mt=Yt,Xt=oe,ce=Tt)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ut!==Yt&&(i.clearStencil(Yt),ut=Yt)},reset:function(){U=!1,tt=null,J=null,yt=null,gt=null,Mt=null,Xt=null,ce=null,ut=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,x=!1,m=null,_=null,b=null,v=null,S=null,T=null,g=null,M=new Pt(0,0,0),E=0,A=!1,C=null,N=null,O=null,P=null,F=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=X>=2);let $=null,j={},Et=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Q=new We().fromArray(Et),ft=new We().fromArray(kt);function wt(U,tt,J,yt){let gt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(U,Mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<J;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(tt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Mt}let Vt={};Vt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(ar),It(!1),_t(Sh),rt(i.CULL_FACE),pt(Ps);function rt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ce(U,tt){return f[U]!==tt?(i.bindFramebuffer(U,tt),f[U]=tt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function qt(U,tt){let J=p,yt=!1;if(U){J=d.get(tt),J===void 0&&(J=[],d.set(tt,J));let gt=U.textures;if(J.length!==gt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Xt=gt.length;Mt<Xt;Mt++)J[Mt]=i.COLOR_ATTACHMENT0+Mt;J.length=gt.length,yt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,yt=!0);yt&&i.drawBuffers(J)}function se(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let fe={[Is]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};fe[Hd]=i.MIN,fe[Gd]=i.MAX;let nt={[Vd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[Th]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Ah]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(U,tt,J,yt,gt,Mt,Xt,ce,ut,Yt){if(U===Ps){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),U!==Bd){if(U!==m||Yt!==A){if((_!==Is||S!==Is)&&(i.blendEquation(i.FUNC_ADD),_=Is,S=Is),Yt)switch(U){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}b=null,v=null,T=null,g=null,M.set(0,0,0),E=0,m=U,A=Yt}return}gt=gt||tt,Mt=Mt||J,Xt=Xt||yt,(tt!==_||gt!==S)&&(i.blendEquationSeparate(fe[tt],fe[gt]),_=tt,S=gt),(J!==b||yt!==v||Mt!==T||Xt!==g)&&(i.blendFuncSeparate(nt[J],nt[yt],nt[Mt],nt[Xt]),b=J,v=yt,T=Mt,g=Xt),(ce.equals(M)===!1||ut!==E)&&(i.blendColor(ce.r,ce.g,ce.b,ut),M.copy(ce),E=ut),m=U,A=!1}function mt(U,tt){U.side===Ye?zt(i.CULL_FACE):rt(i.CULL_FACE);let J=U.side===je;tt&&(J=!J),It(J),U.blending===yr&&U.transparent===!1?pt(Ps):pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let yt=U.stencilWrite;o.setTest(yt),yt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function _t(U){U!==Fd?(rt(i.CULL_FACE),U!==N&&(U===Sh?i.cullFace(i.BACK):U===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),N=U}function jt(U){U!==O&&(B&&i.lineWidth(U),O=U)}function Nt(U,tt,J){U?(rt(i.POLYGON_OFFSET_FILL),(P!==tt||F!==J)&&(P=tt,F=J,a.getReversed()&&(tt=-tt,J=-J),i.polygonOffset(tt,J))):zt(i.POLYGON_OFFSET_FILL)}function ae(U){U?rt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function le(U){U===void 0&&(U=i.TEXTURE0+D-1),$!==U&&(i.activeTexture(U),$=U)}function ve(U,tt,J){J===void 0&&($===null?J=i.TEXTURE0+D-1:J=$);let yt=j[J];yt===void 0&&(yt={type:void 0,texture:void 0},j[J]=yt),(yt.type!==U||yt.texture!==tt)&&($!==J&&(i.activeTexture(J),$=J),i.bindTexture(U,tt||Vt[U]),yt.type=U,yt.texture=tt)}function k(){let U=j[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Zt(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ct(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Ht(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function I(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function w(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function et(U,tt){u[U]!==tt&&(i.pixelStorei(U,tt),u[U]=tt)}function lt(U){Q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function st(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function Y(U,tt){let J=l.get(tt);J===void 0&&(J=new WeakMap,l.set(tt,J));let yt=J.get(U);yt===void 0&&(yt=i.getUniformBlockIndex(tt,U.name),i.uniformBlockBinding(tt,yt,yt),J.set(U,yt))}function Z(U,tt,J){let gt=l.get(tt).get(U);c[gt]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,J),c[gt]=J)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},f={},c={},d=new WeakMap,p=[],y=null,x=!1,m=null,_=null,b=null,v=null,S=null,T=null,g=null,M=new Pt(0,0,0),E=0,A=!1,C=null,N=null,O=null,P=null,F=null,Q.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:zt,bindFramebuffer:Ce,drawBuffers:qt,useProgram:se,setBlending:pt,setMaterial:mt,setFlipSided:It,setCullFace:_t,setLineWidth:jt,setPolygonOffset:Nt,setScissorTest:ae,activeTexture:le,bindTexture:ve,unbindTexture:k,compressedTexImage2D:Ge,compressedTexImage3D:it,texImage2D:w,texImage3D:G,pixelStorei:et,getParameter:ot,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ht,texStorage3D:I,texSubImage2D:Zt,texSubImage3D:ct,compressedTexSubImage2D:Me,compressedTexSubImage3D:Rt,scissor:lt,viewport:st,reset:ht}}function D1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return x?new OffscreenCanvas(I,w):ia("canvas")}function _(I,w,G){let ot=1,et=Ht(I);if((et.width>G||et.height>G)&&(ot=G/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(ot*et.width),st=Math.floor(ot*et.height);f===void 0&&(f=m(lt,st));let Y=w?m(lt,st):f;return Y.width=lt,Y.height=st,Y.getContext("2d").drawImage(I,0,0,lt,st),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+st+")."),Y}else return"data"in I&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function b(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,w,G,ot,et,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st;ot&&(st=t.get("EXT_texture_norm16"),st||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8),G===i.UNSIGNED_SHORT&&st&&(Y=st.R16_EXT),G===i.SHORT&&st&&(Y=st.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),w===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8),G===i.UNSIGNED_SHORT&&st&&(Y=st.RG16_EXT),G===i.SHORT&&st&&(Y=st.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&st&&(Y=st.RGB16_EXT),G===i.SHORT&&st&&(Y=st.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),w===i.RGBA){let Z=lt?na:ye.getTransfer(et);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=Z===Pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&st&&(Y=st.RGBA16_EXT),G===i.SHORT&&st&&(Y=st.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(I,w){let G;return I?w===null||w===ci||w===Ds?G=i.DEPTH24_STENCIL8:w===ei?G=i.DEPTH32F_STENCIL8:w===Mr&&(G=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ci||w===Ds?G=i.DEPTH_COMPONENT24:w===ei?G=i.DEPTH_COMPONENT32F:w===Mr&&(G=i.DEPTH_COMPONENT16),G}function M(I,w){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),y.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),y.unregister(w))}function C(I){O(I.target)}function N(I){P(I.target)}function O(I){I.removeEventListener("dispose",C),A(I),D(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",N),A(I),X(I)}function F(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):O(w))}p.clear(),u.clear()}function D(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,ot=d.get(G);if(ot){let et=ot[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(I),Object.keys(ot).length===0&&d.delete(G)}n.remove(I)}function B(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,ot=d.get(G);delete ot[w.__cacheKey],a.memory.textures--}function X(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&O(G),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let lt=0;lt<w.__webglFramebuffer[et].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[et][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ot=I.textures;for(let et=0,lt=ot.length;et<lt;et++){let st=n.get(ot[et]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(ot[et])}n.remove(I)}let H=0;function $(){H=0}function j(){return H}function Et(I){H=I}function kt(){let I=H;return I>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ft(I,w){let G=n.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ot=I.image;if(ot===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function wt(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){mt(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Vt(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){mt(G,I,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function rt(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){It(G,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let zt={[Bi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},Ce={[fn]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},qt={[cf]:i.NEVER,[Wh]:i.ALWAYS,[hf]:i.LESS,[Gh]:i.LEQUAL,[uf]:i.EQUAL,[Vh]:i.GEQUAL,[df]:i.GREATER,[ff]:i.NOTEQUAL};function se(I,w){if(w.type===ei&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===An||w.magFilter===dl||w.magFilter===Fa||w.magFilter===Vi||w.minFilter===An||w.minFilter===dl||w.minFilter===Fa||w.minFilter===Vi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,zt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,zt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,zt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ce[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ce[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==Fa&&w.minFilter!==Vi||w.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function fe(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),E(w));let ot=w.source,et=d.get(ot);et===void 0&&(et={},d.set(ot,et));let lt=Q(w);if(lt!==I.__cacheKey){et[lt]===void 0&&(et[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[lt].usedTimes++;let st=et[I.__cacheKey];st!==void 0&&(et[I.__cacheKey].usedTimes--,st.usedTimes===0&&B(w)),I.__cacheKey=lt,I.__webglTexture=et[lt].texture}return G}function nt(I,w,G){return Math.floor(Math.floor(I/G)/w)}function pt(I,w,G,ot){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ot,w.data);else{lt.sort((U,tt)=>U.start-tt.start);let st=0;for(let U=1;U<lt.length;U++){let tt=lt[st],J=lt[U],yt=tt.start+tt.count,gt=nt(J.start,w.width,4),Mt=nt(tt.start,w.width,4);J.start<=yt+1&&gt===Mt&&nt(J.start+J.count-1,w.width,4)===gt?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++st,lt[st]=J)}lt.length=st+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let U=0,tt=lt.length;U<tt;U++){let J=lt[U],yt=Math.floor(J.start/4),gt=Math.ceil(J.count/4),Mt=yt%w.width,Xt=Math.floor(yt/w.width),ce=gt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Xt,ce,ut,G,ot,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function mt(I,w,G){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);let et=fe(I,w),lt=w.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+G);let st=n.get(lt);if(lt.version!==st.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=ye.getPrimaries(ye.workingColorSpace),Yt=w.colorSpace===Xi?null:ye.getPrimaries(w.colorSpace),oe=w.colorSpace===Xi||ut===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=_(w.image,!1,s.maxTextureSize);Z=Rt(w,Z);let ht=r.convert(w.format,w.colorSpace),U=r.convert(w.type),tt=T(w.internalFormat,ht,U,w.normalized,w.colorSpace,w.isVideoTexture);se(ot,w);let J,yt=w.mipmaps,gt=w.isVideoTexture!==!0,Mt=st.__version===void 0||et===!0,Xt=lt.dataReady,ce=M(w,Z);if(w.isDepthTexture)tt=g(w.format===Wi,w.type),Mt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,tt,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,tt,Z.width,Z.height,0,ht,U,null));else if(w.isDataTexture)if(yt.length>0){gt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ce,tt,yt[0].width,yt[0].height);for(let ut=0,Yt=yt.length;ut<Yt;ut++)J=yt[ut],gt?Xt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,J.width,J.height,ht,U,J.data):e.texImage2D(i.TEXTURE_2D,ut,tt,J.width,J.height,0,ht,U,J.data);w.generateMipmaps=!1}else gt?(Mt&&e.texStorage2D(i.TEXTURE_2D,ce,tt,Z.width,Z.height),Xt&&pt(w,Z,ht,U)):e.texImage2D(i.TEXTURE_2D,0,tt,Z.width,Z.height,0,ht,U,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,tt,yt[0].width,yt[0].height,Z.depth);for(let ut=0,Yt=yt.length;ut<Yt;ut++)if(J=yt[ut],w.format!==ui)if(ht!==null)if(gt){if(Xt)if(w.layerUpdates.size>0){let oe=eu(J.width,J.height,w.format,w.type);for(let Tt of w.layerUpdates){let De=J.data.subarray(Tt*oe/J.data.BYTES_PER_ELEMENT,(Tt+1)*oe/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Tt,J.width,J.height,1,ht,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,J.width,J.height,Z.depth,ht,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,tt,J.width,J.height,Z.depth,0,J.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,J.width,J.height,Z.depth,ht,U,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,tt,J.width,J.height,Z.depth,0,ht,U,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ce,tt,yt[0].width,yt[0].height);for(let ut=0,Yt=yt.length;ut<Yt;ut++)J=yt[ut],w.format!==ui?ht!==null?gt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,tt,J.width,J.height,0,J.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Xt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,J.width,J.height,ht,U,J.data):e.texImage2D(i.TEXTURE_2D,ut,tt,J.width,J.height,0,ht,U,J.data)}else if(w.isDataArrayTexture)if(gt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,tt,Z.width,Z.height,Z.depth),Xt)if(w.layerUpdates.size>0){let ut=eu(Z.width,Z.height,w.format,w.type);for(let Yt of w.layerUpdates){let oe=Z.data.subarray(Yt*ut/Z.data.BYTES_PER_ELEMENT,(Yt+1)*ut/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Z.width,Z.height,1,ht,U,oe)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,U,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Z.width,Z.height,Z.depth,0,ht,U,Z.data);else if(w.isData3DTexture)gt?(Mt&&e.texStorage3D(i.TEXTURE_3D,ce,tt,Z.width,Z.height,Z.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,U,Z.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Z.width,Z.height,Z.depth,0,ht,U,Z.data);else if(w.isFramebufferTexture){if(Mt)if(gt)e.texStorage2D(i.TEXTURE_2D,ce,tt,Z.width,Z.height);else{let ut=Z.width,Yt=Z.height;for(let oe=0;oe<ce;oe++)e.texImage2D(i.TEXTURE_2D,oe,tt,ut,Yt,0,ht,U,null),ut>>=1,Yt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),Z.parentNode!==ut){ut.appendChild(Z),u.add(w),ut.onpaint=Yt=>{let oe=Yt.changedElements;for(let Tt of u)oe.includes(Tt.image)&&(Tt.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let oe=i.RGBA,Tt=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,Tt,De,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(gt&&Mt){let ut=Ht(yt[0]);e.texStorage2D(i.TEXTURE_2D,ce,tt,ut.width,ut.height)}for(let ut=0,Yt=yt.length;ut<Yt;ut++)J=yt[ut],gt?Xt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ht,U,J):e.texImage2D(i.TEXTURE_2D,ut,tt,ht,U,J);w.generateMipmaps=!1}else if(gt){if(Mt){let ut=Ht(Z);e.texStorage2D(i.TEXTURE_2D,ce,tt,ut.width,ut.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,U,Z)}else e.texImage2D(i.TEXTURE_2D,0,tt,ht,U,Z);b(w)&&w.mipmapsAutoUpdate===!0&&v(ot),st.__version=lt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function It(I,w,G){if(w.image.length!==6)return;let ot=fe(I,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let lt=n.get(et);if(et.version!==lt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let st=ye.getPrimaries(ye.workingColorSpace),Y=w.colorSpace===Xi?null:ye.getPrimaries(w.colorSpace),Z=w.colorSpace===Xi||st===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let Tt=0;Tt<6;Tt++)!ht&&!U?tt[Tt]=_(w.image[Tt],!0,s.maxCubemapSize):tt[Tt]=U?w.image[Tt].image:w.image[Tt],tt[Tt]=Rt(w,tt[Tt]);let J=tt[0],yt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),Mt=T(w.internalFormat,yt,gt,w.normalized,w.colorSpace),Xt=w.isVideoTexture!==!0,ce=lt.__version===void 0||ot===!0,ut=et.dataReady,Yt=M(w,J);se(i.TEXTURE_CUBE_MAP,w);let oe;if(w.isDepthTexture){if(Mt=g(w.format===Wi,w.type),ce)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,J.width,J.height,0,yt,gt,null)}else if(ht){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,Mt,J.width,J.height);for(let Tt=0;Tt<6;Tt++){oe=tt[Tt].mipmaps;for(let De=0;De<oe.length;De++){let hn=oe[De];w.format!==ui?yt!==null?Xt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,0,0,hn.width,hn.height,yt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,Mt,hn.width,hn.height,0,hn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,0,0,hn.width,hn.height,yt,gt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,Mt,hn.width,hn.height,0,yt,gt,hn.data)}}}else{if(oe=w.mipmaps,Xt&&ce){oe.length>0&&Yt++;let Tt=Ht(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(U){Xt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,tt[Tt].width,tt[Tt].height,yt,gt,tt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,tt[Tt].width,tt[Tt].height,0,yt,gt,tt[Tt].data);for(let De=0;De<oe.length;De++){let Zi=oe[De].image[Tt].image;Xt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,0,0,Zi.width,Zi.height,yt,gt,Zi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,Mt,Zi.width,Zi.height,0,yt,gt,Zi.data)}}else{Xt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,yt,gt,tt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,yt,gt,tt[Tt]);for(let De=0;De<oe.length;De++){let hn=oe[De];Xt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,0,0,yt,gt,hn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,Mt,yt,gt,hn.image[Tt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function _t(I,w,G,ot,et,lt){let st=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),Z=T(G.internalFormat,st,Y,G.normalized,G.colorSpace),ht=n.get(w),U=n.get(G);if(U.__renderTarget=w,!ht.__hasExternalTextures){let tt=Math.max(1,w.width>>lt),J=Math.max(1,w.height>>lt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,Z,tt,J,w.depth,0,st,Y,null):e.texImage2D(et,lt,Z,tt,J,0,st,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,et,U.__webglTexture,0,Zt(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,et,U.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ot=w.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,lt=g(w.stencilBuffer,et),st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(w),lt,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(w),lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,I)}else{let ot=w.textures;for(let et=0;et<ot.length;et++){let lt=ot[et],st=r.convert(lt.format,lt.colorSpace),Y=r.convert(lt.type),Z=T(lt.internalFormat,st,Y,lt.normalized,lt.colorSpace);ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(w),Z,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(I,w,G){let ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let lt=ot?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),ot?rt(w.depthTexture,0):ft(w.depthTexture,0);let st=et.__webglTexture,Y=Zt(w),Z=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ht=w.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,st,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,st,0);else if(w.depthTexture.format===Wi)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,st,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=ot}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Nt(w.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Nt(w.__webglFramebuffer[0],I,0):Nt(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),jt(w.__webglDepthbuffer[ot],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),jt(w.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,w,G){let ot=n.get(I);w!==void 0&&_t(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ae(I)}function ve(I){let w=I.texture,G=n.get(I),ot=n.get(w);I.addEventListener("dispose",N),E(I);let et=I.textures,lt=I.isWebGLCubeRenderTarget===!0,st=et.length>1;if(st||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,a.memory.textures++),lt){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let Z=0;Z<w.mipmaps.length;Z++)G.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else G.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)G.__webglFramebuffer[Y]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(st)for(let Y=0,Z=et.length;Y<Z;Y++){let ht=n.get(et[Y]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ct(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<et.length;Y++){let Z=et[Y];G.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let ht=r.convert(Z.format,Z.colorSpace),U=r.convert(Z.type),tt=T(Z.internalFormat,ht,U,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),J=Zt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)_t(G.__webglFramebuffer[Y][Z],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else _t(G.__webglFramebuffer[Y],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(st){for(let Y=0,Z=et.length;Y<Z;Y++){let ht=et[Y],U=n.get(ht),tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),se(tt,ht),_t(G.__webglFramebuffer,I,ht,i.COLOR_ATTACHMENT0+Y,tt,0),b(ht)&&v(tt)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,ot.__webglTexture),se(Y,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)_t(G.__webglFramebuffer[Z],I,w,i.COLOR_ATTACHMENT0,Y,Z);else _t(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,Y,0);b(w)?v(Y):w.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function k(I){let w=I.textures;for(let G=0,ot=w.length;G<ot;G++){let et=w[G];if(b(et)&&et.mipmapsAutoUpdate===!0){let lt=S(I),st=n.get(et).__webglTexture;e.bindTexture(lt,st),v(lt),e.unbindTexture()}}}let Ge=[];function it(I){if(I.samples>0){if(ct(I)===!1){let w=I.textures,G=I.width,ot=I.height,et=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(I),Y=w.length>1;if(Y)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[ht]);let U=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,et,i.NEAREST),c===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ge.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,st.__webglColorRenderbuffer[ht]);let U=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Zt(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Rt(I,w){let G=I.colorSpace,ot=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ea&&G!==Xi&&(ye.getTransfer(G)===Pe?(ot!==ui||et!==Nn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),w}function Ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=kt,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=Et,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Vt,this.setTextureCube=rt,this.rebindTextures=le,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct,this.dispose=F}function N1(i,t){function e(n,s=Xi){let r,a=ye.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===ui)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Ua||n===Oa||n===Ba||n===ka)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===wl||n===Tl||n===Al||n===Rl||n===za||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===wl)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Ha||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:F1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",x=new mu,m={},_=e.getContextAttributes(),b=null,v=null,S=[],T=[],g=new vt,M=null,E=null,A=new _n;A.viewport=new We;let C=new _n;C.viewport=new We;let N=[A,C],O=new ll,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ft=S[Q];return ft===void 0&&(ft=new ur,S[Q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let ft=S[Q];return ft===void 0&&(ft=new ur,S[Q]=ft),ft.getGripSpace()},this.getHand=function(Q){let ft=S[Q];return ft===void 0&&(ft=new ur,S[Q]=ft),ft.getHandSpace()};function D(Q){let ft=T.indexOf(Q.inputSource);if(ft===-1)return;let wt=S[ft];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,l||a),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Q=0;Q<S.length;Q++){let ft=T[Q];ft!==null&&(T[Q]=null,S[Q].disconnect(ft))}P=null,F=null,x.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,v=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),E!==null){let Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Vt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Wi:ki,Vt=_.stencil?Ds:ci);let zt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Hn(f.textureWidth,f.textureHeight,{format:ui,type:Nn,depthTexture:new Hi(f.textureWidth,f.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Hn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Q){for(let ft=0;ft<Q.removed.length;ft++){let wt=Q.removed[ft],Vt=T.indexOf(wt);Vt>=0&&(T[Vt]=null,S[Vt].disconnect(wt))}for(let ft=0;ft<Q.added.length;ft++){let wt=Q.added[ft],Vt=T.indexOf(wt);if(Vt===-1){for(let zt=0;zt<S.length;zt++)if(zt>=T.length){T.push(wt),Vt=zt;break}else if(T[zt]===null){T[zt]=wt,Vt=zt;break}if(Vt===-1)break}let rt=S[Vt];rt&&rt.connect(wt)}}function H(Q,ft){ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ft=Q.near,wt=Q.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),O.near=C.near=A.near=ft,O.far=C.far=A.far=wt,(P!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,F=O.far),O.layers.mask=Q.layers.mask|6,A.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let Vt=Q.parent,rt=O.cameras;H(O,Vt);for(let zt=0;zt<rt.length;zt++)H(rt[zt],Vt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,O,Vt)};function $(Q,ft,wt){wt===null?Q.matrix.copy(ft.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=cr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(Q){return m[Q]};let j=null;function Et(Q,ft){if(h=ft.getViewerPose(l||a),p=ft,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Vt=!1;wt.length!==O.cameras.length&&(O.cameras.length=0,Vt=!0);for(let qt=0;qt<wt.length;qt++){let se=wt[qt],fe=null;if(d!==null)fe=d.getViewport(se);else{let pt=u.getViewSubImage(f,se);fe=pt.viewport,qt===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let nt=N[qt];nt===void 0&&(nt=new _n,nt.layers.enable(qt),nt.viewport=new We,N[qt]=nt),nt.matrix.fromArray(se.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(se.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(fe.x,fe.y,fe.width,fe.height),qt===0&&(O.matrix.copy(nt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Vt===!0&&O.cameras.push(nt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let qt=u.getDepthInformation(wt[0]);qt&&qt.isValid&&qt.texture&&x.init(qt,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<wt.length;qt++){let se=wt[qt].camera;if(se){let fe=m[se];fe||(fe=new pa,m[se]=fe);let nt=u.getCameraImage(se);fe.sourceTexture=nt}}}}for(let wt=0;wt<S.length;wt++){let Vt=T[wt],rt=S[wt];Vt!==null&&rt!==void 0&&rt.update(Vt,ft,l||a)}j&&j(Q,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let kt=new Kf;kt.setAnimationLoop(Et),this.setAnimationLoop=function(Q){j=Q},this.dispose=function(){}}},O1=new ie,ap=new ee;ap.set(-1,0,0,0,1,0,0,0,1);function B1(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Qh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),y(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,_,b):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===je&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===je&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,v=_.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ap),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,_,b){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=b*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function y(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,t,e,n){let s={},r={};function a(_,b){let v=b.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,b){let v=s[_.id];v===void 0&&(p(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",x));let S=b.program;n.updateUBOMapping(_,S);let T=t.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let b=i.createBuffer(),v=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],v=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,g=v.length;T<g;T++){let M=v[T];if(Array.isArray(M))for(let E=0,A=M.length;E<A;E++)h(M[E],T,E,S);else h(M,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,v,S){if(f(_,b,v,S)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let M=0;for(let E=0;E<g.length;E++){let A=g[E],C=y(A,!0);u(A,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function f(_,b,v,S){let T=_.value,g=b+"_"+v;if(Array.isArray(T)){S[g]===void 0&&(S[g]=[]);let M=S[g],E=!1;for(let A=0;A<T.length;A++)d(T[A],M,A)===!0&&(E=!0);return E}return d(T,S,g)}function d(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let S=b[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let b=_.uniforms,v=0,S=16;for(let g=0,M=b.length;g<M;g++){let E=Array.isArray(b[g])?b[g]:[b[g]];for(let A=0,C=E.length;A<C;A++){let N=E[A],O=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(b[g])||Array.isArray(N.value),F=v;for(let B=0,X=O.length;B<X;B++){let H=O[B],$=y(H,P),j=v%S,Et=j%$.boundary,kt=j+Et;v+=Et,kt!==0&&S-kt<$.storage&&(v+=S-kt),B===0&&(F=v),v+=$.storage}let D=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new D((v-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let T=v%S;return T>0&&(v+=S-T),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(_){let b=_.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function H1(){return wi===null&&(wi=new ha(z1,16,16,ls,hi),wi.name="DFG_LUT",wi.minFilter=An,wi.magFilter=An,wi.wrapS=vi,wi.wrapT=vi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var jl=class{constructor(t={}){let{canvas:e=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=d,x=new Set([yl,_l,xl]),m=new Set([Nn,ci,Mr,Ds,pl,ml]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,g=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,N=null,O=null,P=null,F=null;this._outputColorSpace=xn;let D=0,B=0,X=null,H=-1,$=null,j=new We,Et=new We,kt=null,Q=new Pt(0),ft=0,wt=e.width,Vt=e.height,rt=1,zt=null,Ce=null,qt=new We(0,0,wt,Vt),se=new We(0,0,wt,Vt),fe=!1,nt=new ss,pt=new Go,mt=!1,It=!1,_t=new ie,jt=new L,Nt=new We,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ve(){return X===null?rt:1}let k=n;function Ge(R,z){return e.getContext(R,z)}let it,Zt,ct,Me,Rt,Ht,I,w,G,ot,et,lt,st,Y,Z,ht,U,tt,J,yt,gt,Mt,Xt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){let z="webgl2";if(k=Ge(z,R),k===null)throw Ge(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(R){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Qt("WebGLRenderer: "+R.message),R}function ce(){it=new Q_(k),it.init(),gt=new N1(k,it),Zt=new H_(k,it,t,gt),ct=new L1(k,it),Zt.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),O=k.createFramebuffer(),P=k.createFramebuffer(),F=k.createFramebuffer(),Me=new ey(k),Rt=new _1,Ht=new D1(k,it,ct,Rt,Zt,gt,Me),I=new J_(A),w=new ig(k),Mt=new k_(k,w),G=new j_(k,w,Me,Mt),ot=new iy(k,G,w,Mt,Me),tt=new ny(k,Zt,Ht),Z=new G_(Rt),et=new x1(A,I,it,Zt,Mt,Z),lt=new B1(A,Rt),st=new v1,Y=new T1(it),U=new B_(A,I,ct,ot,p,c),ht=new I1(A,ot,Zt),Xt=new k1(k,Me,Zt,ct),J=new z_(k,it,Me),yt=new ty(k,it,Me),Me.programs=et.programs,A.capabilities=Zt,A.extensions=it,A.properties=Rt,A.renderLists=st,A.shadowMap=ht,A.state=ct,A.info=Me}y!==Nn&&(E=new ry(y,e.width,e.height,o,s,r));let ut=new gu(A,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R!==void 0&&(rt=R,this.setSize(wt,Vt,!1))},this.getSize=function(R){return R.set(wt,Vt)},this.setSize=function(R,z,q=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=R,Vt=z,e.width=Math.floor(R*rt),e.height=Math.floor(z*rt),q===!0&&(e.style.width=R+"px",e.style.height=z+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(wt*rt,Vt*rt).floor()},this.setDrawingBufferSize=function(R,z,q){wt=R,Vt=z,rt=q,e.width=Math.floor(R*q),e.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(y===Nn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(qt)},this.setViewport=function(R,z,q,V){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,z,q,V),ct.viewport(j.copy(qt).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,z,q,V){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,z,q,V),ct.scissor(Et.copy(se).multiplyScalar(ve()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){ct.setScissorTest(fe=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){Ce=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,q=!0){let V=0;if(R){let W=!1;if(X!==null){let bt=X.texture.format;W=x.has(bt)}if(W){let bt=X.texture.type,Ut=m.has(bt),St=U.getClearColor(),Ct=U.getClearAlpha(),Gt=St.r,ne=St.g,xe=St.b;Ut?(_[0]=Gt,_[1]=ne,_[2]=xe,_[3]=Ct,k.clearBufferuiv(k.COLOR,0,_)):(b[0]=Gt,b[1]=ne,b[2]=xe,b[3]=Ct,k.clearBufferiv(k.COLOR,0,b))}else V|=k.COLOR_BUFFER_BIT}z&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),U.dispose(),st.dispose(),Y.dispose(),Ht.dispose(),Rt.dispose(),I.dispose(),ot.dispose(),G.dispose(),Mt.dispose(),Xt.dispose(),et.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Wu),ut.removeEventListener("sessionend",Xu),_s.stop()};function Yt(R){R.preventDefault(),Yh("WebGLRenderer: Context Lost."),C=!0}function oe(){Yh("WebGLRenderer: Context Restored."),C=!1;let R=Me.autoReset,z=ht.enabled,q=ht.autoUpdate,V=ht.needsUpdate,W=ht.type;ce(),Me.autoReset=R,ht.enabled=z,ht.autoUpdate=q,ht.needsUpdate=V,ht.type=W}function Tt(R){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){let z=R.target;z.removeEventListener("dispose",De),hn(z)}function hn(R){Zi(R),Rt.remove(R)}function Zi(R){let z=Rt.get(R).programs;z!==void 0&&(z.forEach(function(q){et.releaseProgram(q)}),R.isShaderMaterial&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,V,W,bt){z===null&&(z=ae);let Ut=W.isMesh&&W.matrixWorld.determinantAffine()<0,St=w0(R,z,q,V,W);ct.setMaterial(V,Ut);let Ct=q.index,Gt=1;if(V.wireframe===!0){if(Ct=G.getWireframeAttribute(q),Ct===void 0)return;Gt=2}let ne=q.drawRange,xe=q.attributes.position,Ot=ne.start*Gt,_e=(ne.start+ne.count)*Gt;bt!==null&&(Ot=Math.max(Ot,bt.start*Gt),_e=Math.min(_e,(bt.start+bt.count)*Gt)),Ct!==null?(Ot=Math.max(Ot,0),_e=Math.min(_e,Ct.count)):xe!=null&&(Ot=Math.max(Ot,0),_e=Math.min(_e,xe.count));let en=_e-Ot;if(en<0||en===1/0)return;Mt.setup(W,V,St,q,Ct);let Ue,Fe=J;if(Ct!==null&&(Ue=w.get(Ct),Fe=yt,Fe.setIndex(Ue)),W.isMesh)V.wireframe===!0?(ct.setLineWidth(V.wireframeLinewidth*ve()),Fe.setMode(k.LINES)):Fe.setMode(k.TRIANGLES);else if(W.isLine){let yn=V.linewidth;yn===void 0&&(yn=1),ct.setLineWidth(yn*ve()),W.isLineSegments?Fe.setMode(k.LINES):W.isLineLoop?Fe.setMode(k.LINE_LOOP):Fe.setMode(k.LINE_STRIP)}else W.isPoints?Fe.setMode(k.POINTS):W.isSprite&&Fe.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let yn=W._multiDrawStarts,Bt=W._multiDrawCounts,Tn=W._multiDrawCount,Ae=Ct?w.get(Ct).bytesPerElement:1,ys=Rt.get(V).currentProgram.getUniforms();for(let vn=0;vn<Tn;vn++)ys.setValue(k,"_gl_DrawID",vn),Fe.render(yn[vn]/Ae,Bt[vn])}else if(W.isInstancedMesh)Fe.renderInstances(Ot,en,W.count);else if(q.isInstancedBufferGeometry){let yn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Bt=Math.min(q.instanceCount,yn);Fe.renderInstances(Ot,en,Bt)}else Fe.render(Ot,en)};function Vu(R,z,q,V){N!==null&&R.isNodeMaterial&&N.setObject(V,R),mt===!0&&Z.setState(R,q,!1),R.transparent===!0&&R.side===Ye&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,Hr(R,z,V),R.side=bi,R.needsUpdate=!0,Hr(R,z,V),R.side=Ye):Hr(R,z,V)}this.compile=function(R,z,q=null){q===null&&(q=R),N!==null&&N.renderStart(R,z,q),T=Y.get(q),T.init(z),M.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),R!==q&&R.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),It=this.localClippingEnabled,mt=Z.init(this.clippingPlanes,It),mt===!0&&Z.setGlobalState(this.clippingPlanes,z),N!==null&&ht.render(T.state.shadowsArray,q,z);let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let St=bt[Ut];Vu(St,q,z,W),V.add(St)}else Vu(bt,q,z,W),V.add(bt)}),T=M.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(R,z,q=null){let V=this.compile(R,z,q);return new Promise(W=>{function bt(){if(V.forEach(function(Ut){let Ct=Rt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Ut)}),V.size===0){W(R);return}setTimeout(bt,10)}it.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Bc=null;function b0(R){Bc&&Bc(R)}function Wu(){_s.stop()}function Xu(){_s.start()}let _s=new Kf;_s.setAnimationLoop(b0),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(R){Bc=R,ut.setAnimationLoop(R),R===null?_s.stop():_s.start()},ut.addEventListener("sessionstart",Wu),ut.addEventListener("sessionend",Xu),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(R,z);let q=ut.enabled===!0&&ut.isPresenting===!0,V=E!==null&&(X===null||q)&&E.begin(A,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(z),z=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,z,X),T=Y.get(R,M.length),T.init(z),T.state.textureUnits=Ht.getTextureUnits(),M.push(T),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?pt.setFromArrayCamera(z):nt.setFromProjectionMatrix(_t,Qn,z.reversedDepth),It=this.localClippingEnabled,mt=Z.init(this.clippingPlanes,It),S=st.get(R,g.length),S.init(),g.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&kc(Ut,z,-1/0,A.sortObjects)}kc(R,z,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&S.sort(zt,Ce),le=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,le&&U.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),mt===!0&&Z.beginShadows();let W=T.state.shadowsArray;if(ht.render(W,R,z),mt===!0&&Z.endShadows(),(V&&E.hasRenderPass())===!1){let Ut=S.opaque,St=S.transmissive;if(T.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(St.length>0)for(let Gt=0,ne=Ct.length;Gt<ne;Gt++){let xe=Ct[Gt];Yu(Ut,St,R,xe)}le&&U.render(R);for(let Gt=0,ne=Ct.length;Gt<ne;Gt++){let xe=Ct[Gt];qu(S,R,xe,xe.viewport)}}else St.length>0&&Yu(Ut,St,R,z),le&&U.render(R),qu(S,R,z)}X!==null&&B===0&&(Ht.updateMultisampleRenderTarget(X),Ht.updateRenderTargetMipmap(X)),V&&E.end(A),R.isScene===!0&&R.onAfterRender(A,R,z),Mt.resetDefaultState(),H=-1,$=null,M.pop(),M.length>0?(T=M[M.length-1],Ht.setTextureUnits(T.state.textureUnits),mt===!0&&Z.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,N!==null&&N.renderEnd()};function kc(R,z,q,V){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let Ut=z.isArrayCamera?pt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ut)){V&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let St=ot.update(R),Ct=R.material;Ct.visible&&S.push(R,St,Ct,q,Nt.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=z.isArrayCamera?pt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let St=ot.update(R),Ct=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Nt.copy(St.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(Ct)){let Gt=St.groups;for(let ne=0,xe=Gt.length;ne<xe;ne++){let Ot=Gt[ne],_e=Ct[Ot.materialIndex];_e&&_e.visible&&S.push(R,St,_e,q,Nt.z,Ot,z)}}else Ct.visible&&S.push(R,St,Ct,q,Nt.z,null,z)}}}let bt=R.children;for(let Ut=0,St=bt.length;Ut<St;Ut++)kc(bt[Ut],z,q,V)}function qu(R,z,q,V){let{opaque:W,transmissive:bt,transparent:Ut}=R;T.setupLightsView(q),mt===!0&&Z.setGlobalState(A.clippingPlanes,q),V&&ct.viewport(j.copy(V)),W.length>0&&eo(W,z,q),bt.length>0&&eo(bt,z,q),Ut.length>0&&eo(Ut,z,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Yu(R,z,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Ot=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Hn(1,1,{generateMipmaps:!0,type:Ot?hi:Nn,minFilter:Vi,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let bt=T.state.transmissionRenderTarget[V.id],Ut=V.viewport||j;bt.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),Ct=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(Q),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),le&&U.render(q);let ne=A.toneMapping;A.toneMapping=Ei;let xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),mt===!0&&Z.setGlobalState(A.clippingPlanes,V),eo(R,q,V),Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let _e=0,en=z.length;_e<en;_e++){let Ue=z[_e],{object:Fe,geometry:yn,material:Bt,group:Tn}=Ue;if(Bt.side===Ye&&Fe.layers.test(V.layers)){let Ae=Bt.side;Bt.side=je,Bt.needsUpdate=!0,Zu(Fe,q,V,yn,Bt,Tn),Bt.side=Ae,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt))}A.setRenderTarget(St,Ct,Gt),A.setClearColor(Q,ft),xe!==void 0&&(V.viewport=xe),A.toneMapping=ne}function eo(R,z,q){let V=z.isScene===!0?z.overrideMaterial:null;for(let W=0,bt=R.length;W<bt;W++){let Ut=R[W],{object:St,geometry:Ct,group:Gt}=Ut,ne=Ut.material;ne.allowOverride===!0&&V!==null&&(ne=V),St.layers.test(q.layers)&&Zu(St,z,q,Ct,ne,Gt)}}function Zu(R,z,q,V,W,bt){N!==null&&W.isNodeMaterial&&N.setObject(R,W),R.onBeforeRender(A,z,q,V,W,bt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(A,z,q,V,R,bt),W.transparent===!0&&W.side===Ye&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,A.renderBufferDirect(q,z,V,W,R,bt),W.side=bi,W.needsUpdate=!0,A.renderBufferDirect(q,z,V,W,R,bt),W.side=Ye):A.renderBufferDirect(q,z,V,W,R,bt),R.onAfterRender(A,z,q,V,W,bt)}function $u(R){let z=0;for(let q of R)q.texture!==null&&z++;return z}function Hr(R,z,q){z.isScene!==!0&&(z=ae);let V=Rt.get(R),W=T.state.lights,bt=T.state.shadowsArray,Ut=W.state.version,St=et.getParameters(R,W.state,bt,z,q,T.state.lightProbeGridArray),Ct=et.getProgramCacheKey(St),Gt=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=I.get(R.envMap||V.environment,ne),V.envMapRotation=V.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",De),Gt=new Map,V.programs=Gt,V.programVariants=new Map);let xe=Gt.get(Ct);if(xe!==void 0){if(V.currentProgram===xe&&V.lightsStateVersion===Ut)return Ju(R,St),xe}else St.uniforms=et.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,q,St),R.onBeforeCompile(St,A),xe=et.acquireProgram(St,Ct),Gt.set(Ct,xe),V.uniforms=St.uniforms;let Ot=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=Z.uniform),Ju(R,St),V.needsLights=A0(R),V.lightsStateVersion=Ut,V.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.sunLights.value=W.state.sun,Ot.sunLightShadows.value=W.state.sunShadow,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.sunShadowMatrix.value=W.state.sunShadowMatrix,Ot.sunShadowCascade.value=W.state.sunShadowCascade,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=$u(T.state.lightProbeGridArray),V.currentProgram=xe,V.uniformsList=null,xe}function E0(R,z,q,V,W){let bt=Rt.get(R),Ut=bt.currentProgram.id+","+V+","+W,St=bt.programVariants.get(Ut);return St===void 0?(St=Hr(R,z,q),bt.programVariants.set(Ut,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=W),St}function Ku(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Sr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Ju(R,z){let q=Rt.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function w0(R,z,q,V,W){z.isScene!==!0&&(z=ae),Ht.resetTextureUnits();let bt=z.fog,Ut=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,St=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ye.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Gt=I.get(V.envMap||Ut,Ct),ne=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xe=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ot=!!q.morphAttributes.position,_e=!!q.morphAttributes.normal,en=!!q.morphAttributes.color,Ue=Ei;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ue=A.toneMapping);let Fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yn=Fe!==void 0?Fe.length:0,Bt=Rt.get(V),Tn=T.state.lights;if(mt===!0&&(It===!0||R!==$)){let Xe=R===$&&V.id===H;Z.setState(V,R,Xe)}let Ae=!1,ys=!1;V.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Tn.state.version||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Gt||V.fog===!0&&Bt.fog!==bt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Z.numPlanes||Bt.numIntersection!==Z.numIntersection)||Bt.vertexAlphas!==ne||Bt.vertexTangents!==xe||Bt.morphTargets!==Ot||Bt.morphNormals!==_e||Bt.morphColors!==en||Bt.morphTargetsCount!==yn||Bt.numLightProbeGrids!==$u(T.state.lightProbeGridArray)?Ae=!0:(Bt.outputColorSpace!==St||Bt.toneMapping!==Ue)&&(ys=!0):(Ae=!0,Bt.__version=V.version);let vn=Bt.currentProgram;(Ae===!0||ys===!0)&&(vn=ys===!0?E0(V,z,W,St,Ue):Hr(V,z,W),N&&V.isNodeMaterial&&N.onUpdateProgram(V,vn,Bt));let no=!1,$i=!1,vs=!1,Te=vn.getUniforms(),gn=Bt.uniforms;if(ct.useProgram(vn.program)&&(no=!0,$i=!0,vs=!0),V.id!==H&&(H=V.id,$i=!0),no||$!==R){ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(k,"projectionMatrix",R.projectionMatrix),Te.setValue(k,"viewMatrix",R.matrixWorldInverse);let un=Te.map.cameraPosition;un!==void 0&&un.setValue(k,jt.setFromMatrixPosition(R.matrixWorld)),Zt.logarithmicDepthBuffer&&Te.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Te.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,$i=!0,vs=!0)}if(Bt.needsLights&&(Tn.state.sunShadowMap.length>0&&Te.setValue(k,"sunShadowMap",Tn.state.sunShadowMap,Ht),Tn.state.directionalShadowMap.length>0&&Te.setValue(k,"directionalShadowMap",Tn.state.directionalShadowMap,Ht),Tn.state.spotShadowMap.length>0&&Te.setValue(k,"spotShadowMap",Tn.state.spotShadowMap,Ht),Tn.state.pointShadowMap.length>0&&Te.setValue(k,"pointShadowMap",Tn.state.pointShadowMap,Ht)),W.isSkinnedMesh){Te.setOptional(k,W,"bindMatrix"),Te.setOptional(k,W,"bindMatrixInverse");let Xe=W.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Te.setValue(k,"boneTexture",Xe.boneTexture,Ht))}W.isBatchedMesh&&(Te.setOptional(k,W,"batchingTexture"),Te.setValue(k,"batchingTexture",W._matricesTexture,Ht),Te.setOptional(k,W,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",W._indirectTexture,Ht),Te.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&Te.setValue(k,"batchingColorTexture",W._colorsTexture,Ht));let ii=q.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&tt.update(W,q,vn),($i||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,Te.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(gn.envMapIntensity.value=z.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=H1()),$i){if(Te.setValue(k,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&T0(gn,vs),bt&&V.fog===!0&&lt.refreshFogUniforms(gn,bt),lt.refreshMaterialUniforms(gn,V,rt,Vt,T.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Xe=v,un=0;for(let Ii of T.state.lightProbeGridArray)Ii.texture!==null&&(Xe.textures[un]=Ii.texture,Xe.min[un]=Ii.boundingBox.min,Xe.max[un]=Ii.boundingBox.max,Xe.resolution[un]=Ii.resolution,un++);for(let Ii in Xe)Xe[Ii].length=un;gn.probesSH.value=Xe.textures,gn.probesMin.value=Xe.min,gn.probesMax.value=Xe.max,gn.probesResolution.value=Xe.resolution}Sr.upload(k,Ku(Bt),gn,Ht)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Sr.upload(k,Ku(Bt),gn,Ht),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Te.setValue(k,"center",W.center),Te.setValue(k,"modelViewMatrix",W.modelViewMatrix),Te.setValue(k,"normalMatrix",W.normalMatrix),Te.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Xe=V.uniformsGroups;for(let un=0,Ii=Xe.length;un<Ii;un++){let ju=Xe[un];Xt.update(ju,vn),Xt.bind(ju,vn)}}return vn}function T0(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function A0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,z,q){let V=Rt.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Rt.get(R.texture).__webglTexture=z,Rt.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let q=Rt.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){X=R,D=z,B=q;let V=null,W=!1,bt=!1;if(R){let St=Rt.get(R);if(St.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),j.copy(R.viewport),Et.copy(R.scissor),kt=R.scissorTest,ct.viewport(j),ct.scissor(Et),ct.setScissorTest(kt),H=-1;return}else if(St.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(St.__hasExternalTextures)Ht.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ne=R.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&Rt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let Gt=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?V=Gt[z][q]:V=Gt[z],W=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?V=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?V=Gt[q]:V=Gt,j.copy(R.viewport),Et.copy(R.scissor),kt=R.scissorTest}else j.copy(qt).multiplyScalar(rt).floor(),Et.copy(se).multiplyScalar(rt).floor(),kt=fe;if(q!==0&&(V=O),ct.bindFramebuffer(k.FRAMEBUFFER,V)&&ct.drawBuffers(R,V),ct.viewport(j),ct.scissor(Et),ct.setScissorTest(kt),W){let St=Rt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,q)}else if(bt){let St=z;for(let Ct=0;Ct<R.textures.length;Ct++){let Gt=Rt.get(R.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,Gt.__webglTexture,q,St)}}else if(R!==null&&q!==0){let St=Rt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,q)}H=-1};function Qu(R){let z=Rt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Zt.textureFormatReadable(R.format),z.__typeReadable=Zt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,q,V,W,bt,Ut,St=0){if(!(R&&R.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){ct.bindFramebuffer(k.FRAMEBUFFER,Ct);try{let Gt=R.textures[St],ne=Gt.format,xe=Gt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let Ot=Qu(Gt);if(Ot.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-V&&q>=0&&q<=R.height-W&&k.readPixels(z,q,V,W,gt.convert(ne),gt.convert(xe),bt)}finally{let Gt=X!==null?Rt.get(X).__webglFramebuffer:null;ct.bindFramebuffer(k.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,V,W,bt,Ut,St=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(z>=0&&z<=R.width-V&&q>=0&&q<=R.height-W){ct.bindFramebuffer(k.FRAMEBUFFER,Ct);let Gt=R.textures[St],ne=Gt.format,xe=Gt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let Ot=Qu(Gt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(z,q,V,W,gt.convert(ne),gt.convert(xe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let en=X!==null?Rt.get(X).__webglFramebuffer:null;ct.bindFramebuffer(k.FRAMEBUFFER,en);let Ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xf(k,Ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(_e),k.deleteSync(Ue),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,q=0){let V=Math.pow(2,-q),W=Math.floor(R.image.width*V),bt=Math.floor(R.image.height*V),Ut=z!==null?z.x:0,St=z!==null?z.y:0;Ht.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Ut,St,W,bt),ct.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,V=null,W=0,bt=0){let Ut,St,Ct,Gt,ne,xe,Ot,_e,en,Ue=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(q!==null)Ut=q.max.x-q.min.x,St=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Gt=q.min.x,ne=q.min.y,xe=q.isBox3?q.min.z:0;else{let Te=Math.pow(2,-W);Ut=Math.floor(Ue.width*Te),St=Math.floor(Ue.height*Te),R.isDataArrayTexture?Ct=Ue.depth:R.isData3DTexture?Ct=Math.floor(Ue.depth*Te):Ct=1,Gt=0,ne=0,xe=0}V!==null?(Ot=V.x,_e=V.y,en=V.z):(Ot=0,_e=0,en=0);let Fe=gt.convert(z.format),yn=gt.convert(z.type),Bt;z.isData3DTexture?(Ht.setTexture3D(z,0),Bt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ht.setTexture2DArray(z,0),Bt=k.TEXTURE_2D_ARRAY):(Ht.setTexture2D(z,0),Bt=k.TEXTURE_2D),ct.activeTexture(k.TEXTURE0),ct.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),ct.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ct.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Tn=ct.getParameter(k.UNPACK_ROW_LENGTH),Ae=ct.getParameter(k.UNPACK_IMAGE_HEIGHT),ys=ct.getParameter(k.UNPACK_SKIP_PIXELS),vn=ct.getParameter(k.UNPACK_SKIP_ROWS),no=ct.getParameter(k.UNPACK_SKIP_IMAGES);ct.pixelStorei(k.UNPACK_ROW_LENGTH,Ue.width),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ue.height),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Gt),ct.pixelStorei(k.UNPACK_SKIP_ROWS,ne),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,xe);let $i=R.isDataArrayTexture||R.isData3DTexture,vs=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let Te=Rt.get(R),gn=Rt.get(z),ii=Rt.get(Te.__renderTarget),Xe=Rt.get(gn.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,ii.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let un=0;un<Ct;un++)$i&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,W,xe+un),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(z).__webglTexture,bt,en+un)),k.blitFramebuffer(Gt,ne,Gt+Ut,ne+St,Ot,_e,Ot+Ut,_e+St,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Rt.has(R)){let Te=Rt.get(R),gn=Rt.get(z);ct.bindFramebuffer(k.READ_FRAMEBUFFER,P),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let ii=0;ii<Ct;ii++)$i?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,W,xe+ii):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,W),vs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,bt,en+ii):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,bt),W!==0?k.blitFramebuffer(Gt,ne,Gt+Ut,ne+St,Ot,_e,Ot+Ut,_e+St,k.COLOR_BUFFER_BIT,k.NEAREST):vs?k.copyTexSubImage3D(Bt,bt,Ot,_e,en+ii,Gt,ne,Ut,St):k.copyTexSubImage2D(Bt,bt,Ot,_e,Gt,ne,Ut,St);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else vs?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Bt,bt,Ot,_e,en,Ut,St,Ct,Fe,yn,Ue.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Bt,bt,Ot,_e,en,Ut,St,Ct,Fe,Ue.data):k.texSubImage3D(Bt,bt,Ot,_e,en,Ut,St,Ct,Fe,yn,Ue):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Ot,_e,Ut,St,Fe,yn,Ue.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Ot,_e,Ue.width,Ue.height,Fe,Ue.data):k.texSubImage2D(k.TEXTURE_2D,bt,Ot,_e,Ut,St,Fe,yn,Ue);ct.pixelStorei(k.UNPACK_ROW_LENGTH,Tn),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ae),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,ys),ct.pixelStorei(k.UNPACK_SKIP_ROWS,vn),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,no),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Bt),ct.unbindTexture()},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),ct.unbindTexture()},this.resetState=function(){D=0,B=0,X=null,ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};function Fn(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var xu=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],G1=.5*(Math.sqrt(3)-1),Ya=(3-Math.sqrt(3))/6;function nc(i=1){let t=Fn(i),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),a=e[s];e[s]=e[r],e[r]=a}let n=new Uint8Array(512);for(let s=0;s<512;s++)n[s]=e[s&255];return function(r,a){let o=(r+a)*G1,c=Math.floor(r+o),l=Math.floor(a+o),h=(c+l)*Ya,u=r-(c-h),f=a-(l-h),d,p;u>f?(d=1,p=0):(d=0,p=1);let y=u-d+Ya,x=f-p+Ya,m=u-1+2*Ya,_=f-1+2*Ya,b=c&255,v=l&255,S=0,T=0,g=0,M=.5-u*u-f*f;if(M>0){let C=xu[n[b+n[v]]&7];M*=M,S=M*M*(C[0]*u+C[1]*f)}let E=.5-y*y-x*x;if(E>0){let C=xu[n[b+d+n[v+p]]&7];E*=E,T=E*E*(C[0]*y+C[1]*x)}let A=.5-m*m-_*_;if(A>0){let C=xu[n[b+1+n[v+1]]&7];A*=A,g=A*A*(C[0]*m+C[1]*_)}return 70*(S+T+g)}}var Lt=(i,t,e)=>i<t?t:i>e?e:i,op=(i,t,e)=>i+(t-i)*e;function di(i,t,e){let n=Lt((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Za(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var Ai=32e3,Oe=Ai/2,Wn=256,Un=Ai/Wn,_u=-140,mn=i=>new Pt(i),fi={seabed:mn("#c8b88a"),sand:mn("#ecdcaa"),grass:[mn("#8cc463"),mn("#82bd5c"),mn("#97cb6c")],forest:[mn("#5f9a4c"),mn("#679f50")],field:[mn("#e4cb6c"),mn("#b9d97b"),mn("#c7a876"),mn("#a8cf6a"),mn("#d9b860")],airportGrass:mn("#a2d077"),alpine:mn("#a4a86f"),rock:[mn("#9b9089"),mn("#8d8890"),mn("#a39a8e")],snow:mn("#f4f6f9")},ic=class{constructor(t=7){this.nA=nc(t),this.nB=nc(t+11),this.nC=nc(t+23),this.flatZones=[],this.heights=null}fbm(t,e,n,s){let r=1,a=1,o=0,c=0;for(let l=0;l<s;l++)o+=r*t(e*a,n*a),c+=r,r*=.5,a*=2.03;return o/c}ridged(t,e){let n=1,s=1,r=0,a=0;for(let o=0;o<4;o++){let c=1-Math.abs(this.nB(t*s,e*s));c*=c,r+=n*c,a+=n,n*=.5,s*=2.1}return r/a}landMask(t,e){let n=this.nA,s=t+1800*n(t/9e3+11.3,e/9e3-4.1),r=e+1800*n(t/9e3-7.7,e/9e3+2.9),a=Math.hypot(s/15500,r/13e3),o=di(1,.55,a),c=Math.hypot((t-12600)/1700,(e-12200)/1250);return o=Math.max(o,di(1,.45,c)*.92),o}naturalHeight(t,e){let n=this.landMask(t,e),r=18+(this.fbm(this.nA,t/4200,e/4200,5)*.5+.5)*110;r+=Math.max(0,this.fbm(this.nC,t/2500+3,e/2500,4))*170;let a=Math.hypot((t-1500)/7500,(e+5200)/4600),o=Math.hypot((t+7800)/3400,(e-2200)/3e3),c=Math.max(di(1,.18,a),.7*di(1,.25,o));return r+=c*this.ridged(t/3800,e/3800)*1550,_u+(r-_u)*n}addFlatZone(t){this.flatZones.push(t)}flatWeight(t,e){let n=0,s=0;for(let r of this.flatZones){let a=t-r.cx,o=e-r.cz,c=a*Math.sin(r.heading)-o*Math.cos(r.heading),l=a*Math.cos(r.heading)+o*Math.sin(r.heading),h=Math.max(Math.abs(c)-r.halfL,0),u=Math.max(r.tMin-l,l-r.tMax,0),f=Math.hypot(h,u),d=1-di(0,r.blend,f);d>n&&(n=d,s=r.elev)}return{w:n,elev:s}}build(){let t=Wn+1,e=new Float32Array(t*t);for(let n=0;n<t;n++)for(let s=0;s<t;s++){let r=-Oe+s*Un,a=-Oe+n*Un,o=this.naturalHeight(r,a),c=this.flatWeight(r,a);c.w>0&&(o=op(o,c.elev,c.w)),o>-1.2&&o<1.2&&(o=o>=0?1.2+o*.5:-1.2+o*.5),e[n*t+s]=o}return this.heights=e,e}heightAt(t,e){let n=(t+Oe)/Un,s=(e+Oe)/Un;if(n<0||s<0||n>=Wn||s>=Wn)return _u;let r=Math.floor(n),a=Math.floor(s),o=n-r,c=s-a,l=Wn+1,h=this.heights,u=h[a*l+r],f=h[a*l+r+1],d=h[(a+1)*l+r],p=h[(a+1)*l+r+1];return o+c<=1?u+(f-u)*o+(d-u)*c:p+(d-p)*(1-o)+(f-p)*(1-c)}normalAt(t,e,n){let s=(t+Oe)/Un,r=(e+Oe)/Un;if(s<0||r<0||s>=Wn||r>=Wn)return n.set(0,1,0);let a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=Wn+1,u=this.heights,f=u[o*h+a],d=u[o*h+a+1],p=u[(o+1)*h+a],y=u[(o+1)*h+a+1],x,m;return c+l<=1?(x=(d-f)/Un,m=(p-f)/Un):(x=(y-p)/Un,m=(y-d)/Un),n.set(-x,1,-m).normalize()}faceColor(t,e,n,s,r){let a=(Za(Math.floor(t*.37),Math.floor(n*.41))-.5)*.06,o=this.flatZones.length?this.flatWeight(t,n).w:0;if(e<-.5)r.copy(fi.seabed);else if(o>.55)r.copy(fi.airportGrass);else if(e<7)r.copy(fi.sand);else if(s<.72)r.copy(fi.rock[Math.floor(Za(t|0,n|0)*3)]);else if(e>1050+this.nC(t/900,n/900)*90)r.copy(fi.snow);else if(e>760)r.copy(fi.alpine).lerp(fi.rock[0],Lt((e-760)/400,0,.6));else{let c=this.nC(t/1700+40,n/1700-12),l=Za(Math.floor(t/520),Math.floor(n/520)),h=this.nA(t/5e3-20,n/5e3+9);c>.18&&e>20?r.copy(fi.forest[l>.5?1:0]):e<190&&s>.975&&h>.05&&l<.75?r.copy(fi.field[Math.floor(Za(Math.floor(t/520)+7,Math.floor(n/520)-3)*fi.field.length)]):r.copy(fi.grass[Math.floor(l*3)%3])}return r.offsetHSL(0,0,a),r}createMesh(){let t=Wn+1,e=this.heights,n=Wn*Wn*2,s=new Float32Array(n*9),r=new Float32Array(n*9),a=new Pt,o=new L,c=new L,l=new L,h=new L,u=new L,f=new L,d=0,p=(_,b,v,S,T,g,M,E,A)=>{o.set(_,b,v),c.set(S,T,g),l.set(M,E,A),h.subVectors(c,o),u.subVectors(l,o),f.crossVectors(h,u).normalize(),this.faceColor((_+S+M)/3,(b+T+E)/3,(v+g+A)/3,f.y,a),s.set([_,b,v,S,T,g,M,E,A],d);for(let C=0;C<3;C++)r[d+C*3]=a.r,r[d+C*3+1]=a.g,r[d+C*3+2]=a.b;d+=9};for(let _=0;_<Wn;_++)for(let b=0;b<Wn;b++){let v=-Oe+b*Un,S=v+Un,T=-Oe+_*Un,g=T+Un,M=e[_*t+b],E=e[_*t+b+1],A=e[(_+1)*t+b],C=e[(_+1)*t+b+1];p(v,M,T,v,A,g,S,E,T),p(S,E,T,v,A,g,S,C,g)}let y=new He;y.setAttribute("position",new rn(s,3)),y.setAttribute("color",new rn(r,3)),y.computeVertexNormals();let x=new ue({vertexColors:!0,flatShading:!0}),m=new Wt(y,x);return m.receiveShadow=!0,m.name="terrain",m}};function sc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new He;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=lp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=lp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function lp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new rn(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var cs=new Pt;function Cn(i,t={}){return new ue({color:i,flatShading:!0,...t})}function Pn(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.uv1&&e.deleteAttribute("uv1"),e.attributes.normal||e.computeVertexNormals();let n=e.attributes.position.count,s=new Float32Array(n*3);cs.set(t);for(let r=0;r<n;r++)s[r*3]=cs.r,s[r*3+1]=cs.g,s[r*3+2]=cs.b;return e.setAttribute("color",new rn(s,3)),e}function be(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.uv1&&e.deleteAttribute("uv1");let n=e.attributes.position,s=n.count,r=new Float32Array(s*3),a=new L,o=new L,c=new L,l=new L,h=new L;for(let u=0;u<s;u+=3){o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,u+1),l.fromBufferAttribute(n,u+2),h.copy(o).add(c).add(l).multiplyScalar(1/3),a.crossVectors(c.clone().sub(o),l.clone().sub(o)).normalize(),cs.set(t(a,h));for(let f=0;f<3;f++)r[(u+f)*3]=cs.r,r[(u+f)*3+1]=cs.g,r[(u+f)*3+2]=cs.b}return e.setAttribute("color",new rn(r,3)),e.computeVertexNormals(),e}var eE=new ie,cp=new Ve,hp=new bn,up=new L,dp=new L;function V1(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=1,c=1){return hp.set(n,s,r),cp.setFromEuler(hp),up.set(i,t,e),dp.set(a,o,c),new ie().compose(up,cp,dp)}var On=class{constructor(){this.parts=[]}add(t,e,n){let s=e===null?t:Pn(t,e);return n&&s.applyMatrix4(n),this.parts.push(s),this}addAt(t,e,n,s,r,a=0,o=0,c=0,l=1,h=1,u=1){return this.add(t,e,V1(n,s,r,a,o,c,l,h,u))}box(t,e,n,s,r,a,o,c=0,l=0,h=0){return this.addAt(new pe(t,e,n),s,r,a,o,c,l,h)}geometry(){if(!this.parts.length)return null;let t=sc(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t}mesh(t){let e=this.geometry();return e?new Wt(e,t):new dt}};function fp(i,t,e=new L(0,1,0)){let n=new L().subVectors(t,i),s=n.length();n.normalize();let r=new Ve().setFromUnitVectors(new L(0,1,0),n),a=new L().addVectors(i,t).multiplyScalar(.5);return{matrix:new ie().compose(a,r,new L(1,1,1)),len:s}}function pp(i,t){i.updateMatrixWorld(!0);let e=new ie().copy(i.matrixWorld).invert(),n=new On;return i.traverse(s=>{if(!s.isMesh||s.userData.noBake)return;let r=!1,a=s.parent;for(;a;)a.userData.noBake&&(r=!0),a=a.parent;if(r)return;let o=Array.isArray(s.material)?s.material[0]:s.material;if(o.transparent)return;let c=s.geometry.clone(),l=new ie().multiplyMatrices(e,s.matrixWorld);if(c.attributes.color){let h=c.index?c.toNonIndexed():c;h.attributes.uv&&h.deleteAttribute("uv"),h.attributes.normal||h.computeVertexNormals(),h.applyMatrix4(l),n.parts.push(h)}else n.add(c,o.color.getHex(),l)}),n.mesh(t)}function Ri(i){let t=new da(i);return t.colorSpace=xn,t.anisotropy=8,t}var rc=.25,Us=.1,mp=.18,yu=.12,Mu=[{id:"SFI",name:"Sonnenfeld International",x:1750,z:3750,heading:75,length:2200,width:40,surface:"asphalt",size:"large",side:1},{id:"SEH",name:"Seehafen",x:10250,z:-750,heading:45,length:1200,width:25,surface:"asphalt",size:"medium",side:-1},{id:"TNT",name:"Tannental",x:-8500,z:-1750,heading:135,length:950,width:22,surface:"asphalt",size:"medium",side:1},{id:"ADH",name:"Adlerhorst",x:3250,z:-3e3,heading:105,length:700,width:22,surface:"grass",size:"small",side:1},{id:"MWI",name:"M\xF6weninsel",x:12600,z:12200,heading:100,length:700,width:22,surface:"grass",size:"small",side:-1}];function gp(i){let t=Math.round((i%360+360)%360/10)%36;return t===0&&(t=36),String(t).padStart(2,"0")}function ac(i,t,e,n,s,r,a){i.fillStyle=n,i.fillRect(0,0,t,e);for(let o=0;o<r;o++){let c=(a()-.5)*s;i.fillStyle=c>0?`rgba(255,255,255,${c})`:`rgba(0,0,0,${-c})`,i.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}}function $a(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}var In=new Map;function xp(i,t,e){let n=`end-${i}-${t}-${e}`;if(In.has(n))return In.get(n);let s=512,r=2048,a=$a(s,r),o=a.getContext("2d"),c=Fn(i*1e3+t);ac(o,s,r,"#5d6068",.08,9e3,c);let l=s/i,h=r/t,u=(p,y,x,m)=>o.fillRect(p*l,(t-y-m)*h,x*l,m*h);o.fillStyle="#f2f2ec",u(1,0,.9,t),u(i-1.9,0,.9,t),u(1,1.5,i-2,1.2);let f=Math.max(2,Math.floor((i/2-5)/3.4));for(let p=0;p<f;p++)u(i/2+2.5+p*3.4,6,1.8,30),u(i/2-2.5-p*3.4-1.8,6,1.8,30);if(o.save(),o.translate(i/2*l,(t-42)*h),o.scale(l,h),o.font="bold 12px Arial, Helvetica, sans-serif",o.textAlign="center",o.textBaseline="bottom",o.save(),o.scale(i>=30?.55:.45,1),o.fillText(e,0,0),o.restore(),o.restore(),t>=200)for(let p of[3.5,6.2])u(i/2+p,150,1.6,22),u(i/2-p-1.6,150,1.6,22);t>=290&&(u(i/2+4.5,240,5,45),u(i/2-4.5-5,240,5,45));for(let p=70;p+30<t;p+=50)u(i/2-.45,p,.9,30);let d=Ri(a);return In.set(n,d),d}function W1(i){let t=`mid-${i}`;if(In.has(t))return In.get(t);let e=256,n=512,s=50,r=$a(e,n),a=r.getContext("2d");ac(a,e,n,"#5d6068",.08,2500,Fn(i));let o=e/i,c=n/s;a.fillStyle="#f2f2ec",a.fillRect(1*o,0,.9*o,n),a.fillRect((i-1.9)*o,0,.9*o,n),a.fillRect((i/2-.45)*o,10*c,.9*o,30*c);let l=Ri(r);return l.wrapT=Bi,In.set(t,l),l}function X1(){if(In.has("taxi"))return In.get("taxi");let i=$a(128,128),t=i.getContext("2d");ac(t,128,128,"#666970",.07,600,Fn(5)),t.fillStyle="#e8c330",t.fillRect(61,0,6,128);let e=Ri(i);return e.wrapT=Bi,In.set("taxi",e),e}function q1(){if(In.has("apron"))return In.get("apron");let i=$a(256,256),t=i.getContext("2d");ac(t,256,256,"#a9a8a2",.06,1500,Fn(9)),t.strokeStyle="rgba(70,70,70,0.35)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=Ri(i);return e.wrapS=e.wrapT=Bi,In.set("apron",e),e}function Y1(){if(In.has("grassrwy"))return In.get("grassrwy");let i=$a(128,256),t=i.getContext("2d");for(let s=0;s<8;s++)t.fillStyle=s%2?"#7fbf58":"#8fca66",t.fillRect(s*16,0,16,256);let e=Fn(3);for(let s=0;s<600;s++)t.fillStyle=e()>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(e()*128,e()*256,2,3);let n=Ri(i);return n.wrapT=Bi,In.set("grassrwy",n),n}var vu=class{constructor(t,e){Object.assign(this,t),this.hdgRad=$e.degToRad(t.heading),this.elev=Math.round(Math.max(10,e.naturalHeight(t.x,t.z))),this.numberA=gp(t.heading),this.numberB=gp(t.heading+180),this.surfaces=[];let n=t.width,s=t.length,r=t.side;this.runway={s0:-s/2,s1:s/2,t0:-n/2,t1:n/2};let a=t.surface==="grass"?Us:rc;this.surfaces.push({...this.runway,h:a,type:t.surface==="grass"?"grassRunway":"asphalt"});let o=(h,u)=>r>0?[h,u]:[-u,-h];if(this.taxis=[],t.size==="large"){let u=n/2+70,[f,d]=o(u-18/2,u+18/2);this.taxis.push({s0:-s/2+10,s1:s/2-10,t0:f,t1:d,along:"s"});for(let x of[-s/2+19,0,s/2-19]){let[m,_]=o(n/2,u-9);this.taxis.push({s0:x-9,s1:x+9,t0:m,t1:_,along:"t"})}let[p,y]=o(u+18/2,u+18/2+130);this.apron={s0:-260,s1:260,t0:p,t1:y}}else{let h=t.size==="medium"?15:12,u=t.size==="medium"?55:40,[f,d]=o(n/2,n/2+u);this.taxis.push({s0:-h/2,s1:h/2,t0:f,t1:d,along:"t"});let[p,y]=o(n/2+u,n/2+u+(t.size==="medium"?90:60));this.apron={s0:t.size==="medium"?-140:-80,s1:t.size==="medium"?140:80,t0:p,t1:y}}let c=t.surface==="grass"?"grassTaxi":"asphalt";for(let h of this.taxis)this.surfaces.push({...h,h:t.surface==="grass"?Us-.04:mp,type:c});this.surfaces.push({...this.apron,h:t.surface==="grass"?Us-.05:yu,type:t.surface==="grass"?"grassTaxi":"asphalt"});let l=r>0?this.apron.t1+70:this.apron.t0-70;this.buildingT=r>0?this.apron.t1:this.apron.t0,this.extent=Math.hypot(s/2+300,Math.abs(l)+300),e.addFlatZone({cx:t.x,cz:t.z,heading:this.hdgRad,halfL:s/2+260,tMin:Math.min(-n/2,l)-230,tMax:Math.max(n/2,l)+230,elev:this.elev,blend:t.size==="large"?900:650})}toLocal(t,e){let n=t-this.x,s=e-this.z;return{s:n*Math.sin(this.hdgRad)-s*Math.cos(this.hdgRad),t:n*Math.cos(this.hdgRad)+s*Math.sin(this.hdgRad)}}toWorld(t,e,n=new L){return n.x=this.x+Math.sin(this.hdgRad)*t+Math.cos(this.hdgRad)*e,n.z=this.z-Math.cos(this.hdgRad)*t+Math.sin(this.hdgRad)*e,n.y=this.elev,n}surfaceAt(t,e){let n=t-this.x,s=e-this.z;if(n*n+s*s>this.extent*this.extent)return null;let{s:r,t:a}=this.toLocal(t,e),o=null;for(let c of this.surfaces)r>=c.s0&&r<=c.s1&&a>=c.t0&&a<=c.t1&&(!o||c.h>o.h)&&(o=c);return o}build(t,e){let n=new dt;n.position.set(this.x,this.elev,this.z),n.rotation.y=-this.hdgRad,n.name=`airport-${this.id}`;let s=this.width,r=this.length,a=(_,b,v)=>{let S=_.s1-_.s0,T=_.t1-_.t0,g;_.along==="t"?(g=new on(S,T),g.rotateX(-Math.PI/2),g.rotateY(Math.PI/2)):(g=new on(T,S),g.rotateX(-Math.PI/2));let M=new Wt(g,v);return M.position.set((_.t0+_.t1)/2,b,-(_.s0+_.s1)/2),M.receiveShadow=!0,n.add(M),M};if(this.surface==="asphalt"){let _=Math.min(300,r*.32),b=r-2*_,v=new ue({map:xp(s,_,this.numberA)}),S=new ue({map:xp(s,_,this.numberB)}),T=W1(s).clone();T.repeat.set(1,b/50),T.needsUpdate=!0;let g=new ue({map:T});a({s0:-r/2,s1:-r/2+_,t0:-s/2,t1:s/2},rc,v);let M=a({s0:r/2-_,s1:r/2,t0:-s/2,t1:s/2},rc,S);M.rotation.y=Math.PI,a({s0:-r/2+_,s1:r/2-_,t0:-s/2,t1:s/2},rc,g);for(let A of this.taxis){let C=X1().clone(),N=A.along==="t"?A.t1-A.t0:A.s1-A.s0;C.repeat.set(1,N/((A.along==="t"?A.s1-A.s0:A.t1-A.t0)*1)),C.needsUpdate=!0,a(A,mp,new ue({map:C}))}let E=q1().clone();E.repeat.set((this.apron.t1-this.apron.t0)/40,(this.apron.s1-this.apron.s0)/40),E.needsUpdate=!0,a(this.apron,yu,new ue({map:E}))}else{let _=Y1().clone();_.repeat.set(1,r/60),_.needsUpdate=!0,a({...this.runway},Us,new ue({map:_}));let b=Cn("#94c96d");for(let v of this.taxis)a(v,Us-.04,b);a(this.apron,Us-.05,Cn("#a3cf7c"))}let o=new On,c=this.side,l=this.buildingT,h=_=>l+c*_;if(this.surface==="grass")for(let _=-r/2;_<=r/2+.1;_+=60)for(let b of[-s/2-1.5,s/2+1.5])o.box(.9,.35,.5,"#f4f4f0",b,.17,-_);else for(let _=-r/2;_<=r/2+.1;_+=60)for(let b of[-s/2-2,s/2+2])o.addAt(new Ft(.05,.05,.4,5),"#555",b,.2,-_),o.addAt(new Ft(.12,.12,.12,6),"#f3efe0",b,.46,-_);let u=(_,b,v,S,T,g,M)=>{o.box(S,T,v,g,b,T/2,-_);let E=new Ft(S/2,S/2,v,7,1,!1,0,Math.PI);E.rotateX(Math.PI/2).rotateZ(Math.PI/2),o.addAt(E,M,b,T,-_),o.box(.3,T*.8,v*.8,"#7d8a96",b-c*(S/2),T*.4,-_)};if(this.size==="large"){let _=h(26);o.box(24,11,150,"#eef0ec",_,5.5,0),o.box(24.6,2.6,150.6,"#5d93c6",_,7.2,0),o.box(25,.8,151,"#c9ccc8",_,11.4,0);let b={s:120,t:h(55)};o.addAt(new Ft(2.2,2.8,26,8),"#e9e6de",b.t,13,-b.s),o.addAt(new Ft(4.2,3.4,4.5,8),"#4e86b8",b.t,28.25,-b.s),o.addAt(new Ft(4.8,4.8,.8,8),"#d6d2c8",b.t,30.9,-b.s),o.addAt(new Ft(.15,.15,4,5),"#888",b.t,33.3,-b.s);for(let v of[-210,-160,170,220])u(v,h(30),40,36,13,"#d8dde2","#9fb3c4");for(let v of[260,285])o.addAt(new Ft(6,6,9,10),"#f2f2f2",h(20),4.5,-v)}else this.size==="medium"?(u(-80,h(20),28,24,9,"#e6e1d6","#b5705a"),u(-40,h(20),28,24,9,"#e6e1d6","#b5705a"),o.box(14,6,34,"#f1ede2",h(12),3,40),o.box(14.4,1.6,34.4,"#5d93c6",h(12),3.8,40),o.box(15,.6,35,"#b0675a",h(12),6.3,40),o.addAt(new Ft(1.4,1.8,12,8),"#ece8df",h(16),6,85),o.addAt(new Ft(2.8,2.4,3,8),"#4e86b8",h(16),13.5,85),o.addAt(new Ft(3.2,3.2,.6,8),"#d6d2c8",h(16),15.3,85)):(u(-30,h(16),22,20,7,"#d9c9a8","#7c9a6a"),o.box(8,4,10,"#efe7d6",h(8),2,25),o.addAt(new an(7.5,2.5,4,1),"#a45a4a",h(8),5.25,25,0,Math.PI/4,0));let f=o.mesh(Cn("#ffffff",{vertexColors:!0}));if(f.castShadow=!0,f.receiveShadow=!0,n.add(f),t){let _=this.size==="large"?5:this.size==="medium"?3:1,b=(this.apron.t0+this.apron.t1)/2;for(let v=0;v<_;v++){let S=this.apron.s0+30+v*26;if(S>this.apron.s1-20)break;let T=t(e),g=this.surface==="grass"?Us-.05:yu;T.position.set(b+c*15,g+1.18,-S),T.rotation.y=c*Math.PI/2+(e()-.5)*.3,n.add(T)}}let d=new dt,p=new Wt(new Ft(.08,.1,6,6),Cn("#d8d8d8"));p.position.y=3,d.add(p);let y=new dt;y.position.y=6,y.rotation.order="YXZ";let x=new On;for(let _=0;_<5;_++){let b=.45-_*.05,v=.45-(_+1)*.05,S=new Ft(v,b,.6,7,1,!0);x.addAt(S,_%2?"#f5f5f5":"#f06a2a",0,0,-.3-_*.6,-Math.PI/2,0,0)}let m=x.mesh(Cn("#ffffff",{vertexColors:!0,side:Ye}));return y.add(m),d.add(y),d.position.set(-c*(s/2+35),(this.surface==="grass",0),-(-r/2+160)),n.add(d),this.sockPivot=y,this.group=n,n}updateWindsock(t,e,n){if(!this.sockPivot)return;let s=$e.degToRad(t+180),r=Math.sin(n*3.1+this.x)*.05*Math.min(1,e/5);this.sockPivot.rotation.y=-(s-this.hdgRad)+r,this.sockPivot.rotation.x=-(1-Math.min(1,e/13))*1.25}};function _p(i){return Mu.map(t=>new vu(t,i))}var Er=4;function Z1(){let i=new On;return i.addAt(new Ft(.12,.16,.25,5),"#7a5a3c",0,.125,0),i.addAt(new an(.42,.55,6),"#3f7d47",0,.48,0),i.addAt(new an(.32,.45,6),"#478a4e",0,.78,0),i.geometry()}function $1(){let i=new On;return i.addAt(new Ft(.07,.1,.4,5),"#7a5a3c",0,.2,0),i.addAt(new jn(.36,0),"#6aa84f",0,.62,0),i.geometry()}function K1(i){let t=new On;t.box(1,.7,1.3,"#f3eee3",0,.35,0);let e=new Ft(.62,.62,1.42,3,1);return e.rotateX(-Math.PI/2),t.addAt(e,i,0,.7+.31,0,0,0,0,1,1,1),t.geometry()}var oc=class{constructor(t,e){this.scene=t,this.world=e,this.group=new dt,this.group.name="scenery",t.add(this.group),this.treeGroup=null,this.cloudMesh=null,this.turbines=[]}okSpot(t,e,n=6,s=1e3,r=.82,a=250){let o=this.world.terrain,c=o.heightAt(t,e);if(c<n||c>s||o.normalAt(t,e,new L).y<r)return null;for(let h of this.world.airports){let{s:u,t:f}=h.toLocal(t,e);if(Math.abs(u)<h.length/2+260+a&&f>Math.min(-h.width/2,h.buildingT)-230-a&&f<Math.max(h.width/2,h.buildingT)+230+a)return null}return c}buildTrees(t=1){this.treeGroup&&(this.group.remove(this.treeGroup),this.treeGroup.traverse(m=>m.geometry&&m.geometry.dispose()));let e=new dt;this.treeGroup=e;let n=this.world.terrain,s=Fn(1234),r=Cn("#ffffff",{vertexColors:!0}),a=[Z1(),$1()],o=[];for(let m=0;m<Er*Er*2;m++)o.push([]);let c=Math.round(14e3*t),l=Oe*2/Er,h=0,u=0;for(;u<c&&h<c*12;){h++;let m=(s()*2-1)*Oe*.85,_=(s()*2-1)*Oe*.85,b=n.nC(m/1700+40,_/1700-12),v=b>.18?.95:b>0?.18:.04;if(s()>v)continue;let S=this.okSpot(m,_,7,980,.8,120);if(S===null)continue;let T=S>420||b>.35?s()<.85?0:1:s()<.35?0:1,g=Math.min(Er-1,Math.floor((m+Oe)/l)),M=Math.min(Er-1,Math.floor((_+Oe)/l));o[(M*Er+g)*2+T].push([m,S,_,T===0?9+s()*9:7+s()*6,s()]),u++}let f=new ie,d=new Ve,p=new L,y=new L,x=new Pt;o.forEach((m,_)=>{if(!m.length)return;let b=_%2,v=new is(a[b],r,m.length);m.forEach(([S,T,g,M,E],A)=>{d.setFromAxisAngle(new L(0,1,0),E*6.28),y.set(S,T-.6,g),p.set(M*(.85+E*.3),M,M*(.85+E*.3)),f.compose(y,d,p),v.setMatrixAt(A,f),x.setHSL(0,0,.88+E*.24),v.setColorAt(A,x)}),v.castShadow=!1,v.receiveShadow=!1,v.computeBoundingSphere(),e.add(v)}),this.group.add(e)}buildVillages(){let t=Fn(777),e=this.world.terrain,n=Cn("#ffffff",{vertexColors:!0}),s=["#b8584a","#6f7f99","#9a6b4f"],r=s.map(()=>[]),a=[];for(let f of this.world.airports){let d=t()*Math.PI*2;a.push([f.x+Math.cos(d)*1700,f.z+Math.sin(d)*1700,30])}for(let f=0;f<14;f++)a.push([(t()*2-1)*11e3,(t()*2-1)*9e3,12+Math.floor(t()*20)]);for(let[f,d,p]of a){let y=p;for(let x=0;x<p*3&&y>0;x++){let m=f+(t()-.5)*700,_=d+(t()-.5)*700,b=this.okSpot(m,_,6,450,.93,80);b!==null&&(r[Math.floor(t()*s.length)].push([m,b,_,t()]),y--)}}let o=new ie,c=new Ve,l=new L,h=new L,u=new Pt;r.forEach((f,d)=>{if(!f.length)return;let p=new is(K1(s[d]),n,f.length);f.forEach(([y,x,m,_],b)=>{c.setFromAxisAngle(new L(0,1,0),Math.floor(_*4)*(Math.PI/2)+_*.3);let v=7+_*5;h.set(y,x-.8,m),l.set(v,v*(.9+_*.4),v),o.compose(h,c,l),p.setMatrixAt(b,o),u.setHSL(.08,.3,.9+_*.1),p.setColorAt(b,u)}),p.computeBoundingSphere(),this.group.add(p)})}buildLandmarks(){let t=Fn(99),e=this.world.terrain,n=Cn("#f4f4f4"),s=0;for(let o=0;o<400&&s<9;o++){let c=t()*Math.PI*2,l=8e3+t()*3500,h=Math.cos(c)*l*1.15,u=Math.sin(c)*l,f=this.okSpot(h,u,30,300,.9,600);if(f===null)continue;let d=new dt;d.position.set(h,f-1,u);let p=new Wt(new Ft(1.2,2.2,80,8),n);p.position.y=40,d.add(p);let y=new Wt(new pe(3,3,7),n);y.position.set(0,80,0),d.add(y);let x=new dt;x.position.set(0,80,-4);let m=new On;for(let _=0;_<3;_++){let b=new pe(1.6,34,.4);b.translate(0,18,0),b.rotateZ(_*Math.PI*2/3),m.add(b,"#f7f7f7")}m.addAt(new an(1.6,3,8),"#e6e6e6",0,0,-1.2,-Math.PI/2,0,0),x.add(m.mesh(Cn("#ffffff",{vertexColors:!0}))),d.add(x),d.rotation.y=-.6,this.group.add(d),this.turbines.push({rotor:x,speed:.6+t()*.4}),s++}for(let o=0;o<200;o++){let c=-4e3+t()*8e3,l=7e3+t()*4e3,h=e.heightAt(c,l);if(h<3||h>25)continue;let u=new On;for(let d=0;d<6;d++)u.addAt(new Ft(2.6-(d+1)*.15,2.6-d*.15,4,10),d%2?"#f5f5f5":"#d8453c",0,2+d*4,0);u.addAt(new Ft(2.4,2.4,.5,10),"#333",0,24.25,0),u.addAt(new Ft(1.4,1.4,2.5,10),"#ffe9a0",0,25.75,0),u.addAt(new an(2,2.2,10),"#d8453c",0,28.1,0);let f=u.mesh(Cn("#ffffff",{vertexColors:!0}));f.position.set(c,h-1,l),this.group.add(f);break}let r=new On,a=0;for(let o=0;o<400&&a<14;o++){let c=(t()*2-1)*15e3,l=(t()*2-1)*15e3;if(e.heightAt(c,l)>-8)continue;let h=t()*Math.PI*2,u=new pe(2.4,1.2,8),f=new ie().makeRotationY(h).setPosition(c,.3,l);r.add(u,"#f2efe6",f);let d=new an(2.2,9,3);d.scale(.15,1,1),r.add(d,"#ffffff",new ie().makeRotationY(h).setPosition(c,5.8,l)),a++}this.group.add(r.mesh(Cn("#ffffff",{vertexColors:!0})))}buildClouds(t="few",e=5){this.cloudMesh&&(this.group.remove(this.cloudMesh),this.cloudMesh.geometry.dispose(),this.cloudMesh=null);let n=Fn(e),s=t==="none"?0:t==="few"?55:150;if(!s)return;let r=t==="few"?1500:1050,a=new On;for(let c=0;c<s;c++){let l=(n()*2-1)*19e3,h=(n()*2-1)*19e3,u=r+n()*500,f=4+Math.floor(n()*5),d=120+n()*220;for(let p=0;p<f;p++){let y=new jn(1,1),x=d*(.6+n()*.6),m=x*(.42+n()*.2);a.addAt(y,p%3===0?"#f3f6fa":"#ffffff",l+(n()-.5)*d*2.2,u+n()*d*.25,h+(n()-.5)*d*1.4,0,n()*3,0,x,m,x*(.8+n()*.4))}}let o=new ue({vertexColors:!0,flatShading:!0,emissive:new Pt("#9aa3ad")});this.cloudMesh=a.mesh(o),this.cloudMesh.name="clouds",this.group.add(this.cloudMesh)}update(t,e){for(let n of this.turbines)n.rotor.rotation.z+=t*n.speed}};var yp={morning:{label:"Morgen",sunAz:110,sunEl:13,top:"#78a9e0",horizon:"#f3dcc6",sun:"#ffd6a6",sunI:2.3,hemiSky:"#cfe0f2",hemiGround:"#b8b2a4",hemiI:1.5,water:"#4d9cc4"},noon:{label:"Mittag",sunAz:165,sunEl:55,top:"#4a93dc",horizon:"#cbe5f6",sun:"#fff4e2",sunI:2.5,hemiSky:"#d8eafb",hemiGround:"#b3b4ad",hemiI:1.45,water:"#3d9ac6"},evening:{label:"Abend",sunAz:255,sunEl:8,top:"#5867aa",horizon:"#ffb98c",sun:"#ffaa66",sunI:2.2,hemiSky:"#b9abd2",hemiGround:"#a88d7c",hemiI:1.45,water:"#5a86b4"}},J1=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Q1=`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 sunColor;
uniform vec3 sunDir;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55));
  if (h < 0.0) col = mix(horizonColor, horizonColor * 0.92, clamp(-h * 4.0, 0.0, 1.0));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunColor * (pow(s, 900.0) * 1.6 + pow(s, 12.0) * 0.22 + pow(s, 3.0) * 0.06);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,lc=class{constructor(t){this.scene=t,this.uniforms={topColor:{value:new Pt},horizonColor:{value:new Pt},sunColor:{value:new Pt},sunDir:{value:new L(0,1,0)}};let e=new ti({uniforms:this.uniforms,vertexShader:J1,fragmentShader:Q1,side:je,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new Wt(new li(1e3,32,16),e),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,this.dome.name="sky",t.add(this.dome),this.hemi=new Ra("#ffffff","#888866",1.2),t.add(this.hemi),this.sun=new Da("#ffffff",2.5),this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-28,n.right=28,n.top=28,n.bottom=-28,n.near=1,n.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.sunDir=new L,t.fog=new aa("#cbe5f6",2500,26e3),this.preset=null}apply(t,e=1){let n=yp[t]||yp.noon;this.preset=n;let s=$e.degToRad(n.sunAz),r=$e.degToRad(n.sunEl);this.sunDir.set(Math.sin(s)*Math.cos(r),Math.sin(r),-Math.cos(s)*Math.cos(r)).normalize(),this.uniforms.topColor.value.set(n.top),this.uniforms.horizonColor.value.set(n.horizon),this.uniforms.sunColor.value.set(n.sun),this.uniforms.sunDir.value.copy(this.sunDir),this.sun.color.set(n.sun),this.sun.intensity=n.sunI,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiI,this.scene.fog.color.set(n.horizon),this.scene.fog.near=2500*e,this.scene.fog.far=26e3*e}setShadows(t,e=2048){this.sun.castShadow=t,this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}update(t,e){this.dome.position.copy(t.getWorldPosition(new L)),this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(this.sunDir,200)}};var j1={asphalt:{roll:.015,brake:.65,lat:.85,bumps:0},grassRunway:{roll:.045,brake:.38,lat:.6,bumps:.4},grassTaxi:{roll:.05,brake:.35,lat:.6,bumps:.5},grass:{roll:.07,brake:.3,lat:.55,bumps:1},water:{roll:.5,brake:.5,lat:.5,bumps:0}},cc=class{constructor(t){this.scene=t,this.terrain=new ic(7),this.airports=_p(this.terrain),this.terrain.build(),this.root=new dt,this.root.name="world",t.add(this.root),this.terrainMesh=this.terrain.createMesh(),this.root.add(this.terrainMesh),this.waterMat=new Ta({color:"#3d9ac6",specular:"#556677",shininess:40,flatShading:!0});let e=new Wt(new on(Ai*8,Ai*8),this.waterMat);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,e.name="water",this.root.add(e),this.sky=new lc(t),this.scenery=new oc(t,this),this.wind={fromDeg:240,speed:0,gust:0},this.time=0,this._n=new L}buildDetails(t,e=1){let n=Fn(42);for(let s of this.airports)this.root.add(s.build(t,n));this.scenery.buildTrees(e),this.scenery.buildVillages(),this.scenery.buildLandmarks(),this.scenery.buildClouds("few")}setEnvironment({time:t="noon",clouds:e="few",wind:n="calm"}={}){this.sky.apply(t,e==="many"?.75:1),this.waterMat.color.set(this.sky.preset.water),this.scenery.buildClouds(e,e==="many"?17:5);let s={calm:0,light:5,strong:11}[n]??0;this.wind.speed=s,this.wind.fromDeg=240+(Math.random()-.5)*60}windVector(t,e){let n=this.wind,s=$e.degToRad(n.fromDeg+180),r=this.time,a=n.speed>0?(Math.sin(r*.7)*.5+Math.sin(r*1.9+1.3)*.3+Math.sin(r*4.3)*.2)*n.speed*.25:0,o=1;if(e){let l=Math.max(0,e.y-Math.max(0,this.terrain.heightAt(e.x,e.z)));o=.55+.45*Math.min(1,l/300)}let c=(n.speed+a)*o;return t.set(Math.sin(s)*c,0,-Math.cos(s)*c),n.speed>0&&e&&(t.y=Math.sin(r*1.3+e.x*.002)*.25*n.speed*.1),t}groundAt(t,e,n){let s=this.terrain.heightAt(t,e),r="grass";n.normal=n.normal||new L,this.terrain.normalAt(t,e,n.normal);for(let a of this.airports){let o=a.surfaceAt(t,e);if(o){s=a.elev+o.h,r=o.type,n.normal.set(0,1,0);break}}return s<0&&(s=0,r="water",n.normal.set(0,1,0)),n.h=s,n.type=r,n.phys=j1[r],n}nearestAirport(t,e){let n=null,s=1/0;for(let r of this.airports){let a=Math.hypot(r.x-t,r.z-e);a<s&&(s=a,n=r)}return{airport:n,dist:s}}airportById(t){return this.airports.find(e=>e.id===t)||this.airports[0]}update(t){this.time+=t;for(let e of this.airports)e.updateWindsock(this.wind.fromDeg,this.wind.speed,this.time);this.scenery.update(t,this.time)}createMapImage(t=1024){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=new Pt;for(let o=0;o<t;o++)for(let c=0;c<t;c++){let l=-Oe+(c+.5)/t*Ai,h=-Oe+(o+.5)/t*Ai,u=this.terrain.heightAt(l,h);u<0?r.setRGB(.1,.22,.38):u<7?r.setRGB(.55,.52,.38):u<200?r.setRGB(.2+u/2e3,.36+u/3e3,.18):u<600?r.setRGB(.32+(u-200)/1600,.4,.22):u<1e3?r.setRGB(.55,.47,.36):r.setRGB(.85,.85,.88);let f=(o*t+c)*4;s.data[f]=r.r*255,s.data[f+1]=r.g*255,s.data[f+2]=r.b*255,s.data[f+3]=255}n.putImageData(s,0,0);let a=t/Ai;for(let o of this.airports){let c=o.toWorld(-o.length/2,0),l=o.toWorld(o.length/2,0);n.strokeStyle="#e8e8e8",n.lineWidth=Math.max(2,o.width*a*1.5),n.beginPath(),n.moveTo((c.x+Oe)*a,(c.z+Oe)*a),n.lineTo((l.x+Oe)*a,(l.z+Oe)*a),n.stroke()}return e}};var pi=9.81,Ne=Math.PI/180,vp=1.943844,Mp=3.28084,_E=new L(1,0,0),yE=new L(0,1,0),vE=new L(0,0,1),hc=new Ve,Su=new L,Ka=new L,uc=new L,dc=new L,wr=new L,Tr=new L,Ar=new L,tv={q:90*Math.PI/180,p:180*Math.PI/180,r:80*Math.PI/180,authority:1.5,minAcc:2.5},ni=new L,ev=new L,Xn=new L,Os=new L,bu=new L,Rr=new L,fc=new L,Cr=new L,Bs=new L,Eu=new L,hs=new L,Sp=new Ve,bp=new L,Ja={normal:new L},Ep=new L,Qa=new L;function wp(i){return 1.225*Math.pow(Math.max(.2,1-22558e-9*i),4.2559)}var pc=class{constructor(t,e){this.spec=t,this.world=e,this.pos=new L,this.vel=new L,this.quat=new Ve,this.omega=new L,this.controls={elevator:0,aileron:0,rudder:0,throttle:0,trim:0,brake:0,parkingBrake:!1},this.assist=!0,this.maneuver=!1,this.flapIndex=0,this.flapsDeg=0,this.gearDown=!0,this.gearPos=1,this.rpm=0,this.spool=0,this.ab=0,this.surf={elev:0,ail:0,rud:0},this.engineRunning=!0,this.fuel={left:t.fuel.capacity/2,right:t.fuel.capacity/2},this.wheels=t.gear.wheels.map(n=>({...n,p:new L(...n.pos),compression:0,contact:!1,wasContact:!1,spin:0})),this.restHeight=t.gear.restHeight??-Math.min(...t.gear.wheels.map(n=>n.pos[1]))-.07,this.points=t.crashPoints.map(n=>({...n,p:new L(...n.pos)})),this.crashed=!1,this.crashReason="",this.events=[],this.state={ias:0,tas:0,gs:0,alpha:0,beta:0,altFt:0,aglFt:0,vsFpm:0,vsLag:0,pitch:0,roll:0,hdg:0,track:0,turnRate:0,ball:0,onGround:!0,stall:!1,gLoad:1,surface:"asphalt",groundSpeedMs:0,mach:0},this._prevHdg=0,this._airborneTime=0,this._groundRoll=0}reset({x:t,z:e,y:n,headingDeg:s,speed:r=0,onGround:a=!0,flapIndex:o=0,throttle:c=0,pitchDeg:l=0,gearUp:h=!1}){this.crashed=!1,this.crashReason="",this.events.length=0;let u=$e.degToRad(s),f=this.spec.aero;this.flapIndex=Lt(o,0,this.spec.flaps.positions.length-1),this.flapsDeg=this.spec.flaps.positions[this.flapIndex];let d=this.spec.flaps.positions,p=d[d.length-1]>0?this.flapsDeg/d[d.length-1]:0,y=$e.degToRad(l),x=0,m=0;if(!a&&r>5){let v=.5*wp(n)*r*r,S=this.spec.mass*pi*Math.cos(y)/(v*f.S);x=Lt((S-f.CL0-f.CLflap*p)/f.CLa,-.05,.2),m=Lt(-(f.Cm0+f.Cma*x+f.Cmflap*p)/f.Cmde,-.5,.5)}let _=$e.degToRad(this.spec.gear.groundPitchDeg||0);if(this.quat.setFromEuler(new bn(a?_:y+x,-u,0,"YXZ")),this.omega.set(0,0,0),a){let v=this.world.groundAt(t,e,Ja),S=this.restHeight;if(this.spec.gear.groundPitchDeg){let T=0;for(let g of this.wheels)T=Math.min(T,Xn.copy(g.p).applyQuaternion(this.quat).y);S=-T-.05}this.pos.set(t,v.h+S,e)}else this.pos.set(t,n,e);this.vel.x=Math.sin(u)*Math.cos(y)*r,this.vel.z=-Math.cos(u)*Math.cos(y)*r,this.vel.y=Math.sin(y)*r,this.controls.elevator=0,this.controls.aileron=0,this.controls.rudder=0,this._bankHold=null,this._gammaHold=null,this._pitchI=0,this.controls.throttle=c,this.controls.trim=a?this.spec.takeoffTrim||0:m,this.controls.brake=0,this.controls.parkingBrake=!1;let b=this.spec.engine;b.type==="jet"?(this.spool=Math.min(1,c/b.milAt),this.ab=0,this.rpm=b.idleN+(100-b.idleN)*this.spool):this.rpm=c>0||!a?b.idleRpm+c*1500:b.idleRpm,this.engineRunning=!0,this.fuel.left=this.fuel.right=this.spec.fuel.capacity/2,this.gearDown=!(h&&!a&&this.spec.gear.retractable),this.gearPos=this.gearDown?1:0;for(let v of this.wheels)v.contact=v.wasContact=a,v.compression=0;this._airborneTime=a?0:30,this.state.onGround=a,this._prevHdg=s,this.state.vsLag=0,this.updateState(.016)}cycleFlaps(t=1){let e=this.spec.flaps.positions.length;return this.flapIndex=(this.flapIndex+t+e)%e,this.flapIndex}step(t){if(this.crashed){this.vel.multiplyScalar(Math.max(0,1-t*3)),this.omega.multiplyScalar(Math.max(0,1-t*3)),this.pos.addScaledVector(this.vel,t);return}let e=this.spec,n=e.aero,s=this.controls,r=this.quat;hc.copy(r).invert();let a=e.flaps.positions[this.flapIndex],o=e.flaps.speedDegPerSec*t;this.flapsMoving=Math.abs(this.flapsDeg-a)>.01,this.flapsDeg+=Lt(a-this.flapsDeg,-o,o);let c=e.flaps.positions[e.flaps.positions.length-1],l=c>0?this.flapsDeg/c:0;if(e.gear.retractable){let it=t/(e.gear.transitSec||5),Zt=this.gearDown?1:0;this.gearMoving=Math.abs(Zt-this.gearPos)>1e-4,this.gearPos+=Lt(Zt-this.gearPos,-it,it)}let h=wp(this.pos.y),u=h/1.225;this.fuel.left+this.fuel.right<=.01&&(this.engineRunning=!1);let d=e.engine;this.world.windVector(bp,this.pos),Su.copy(this.vel).sub(bp),Ka.copy(Su).applyQuaternion(hc);let p=Su.length(),y=-Ka.z,x=-Ka.y,m=Ka.x,_=p>.5?Math.atan2(x,Math.abs(y)<1e-4?1e-4:y):0,b=p>.5?Math.asin(Lt(m/p,-1,1)):0,v=.5*h*p*p,S=Math.max(216.65,288.15-.0065*this.pos.y),T=p/(20.05*Math.sqrt(S)),g,M,E=0;if(d.type==="jet"){let it=this.engineRunning?s.throttle:0,Zt=Math.min(it/d.milAt,1),ct=it>d.milAt?(it-d.milAt)/(1-d.milAt):0;this.spool+=(Zt-this.spool)*Math.min(1,t/(Zt>this.spool?d.spoolUp:d.spoolDown)),this.ab+=((this.spool>.92?ct:0)-this.ab)*Math.min(1,t/.5),this.engineRunning?(this.rpm=d.idleN+(100-d.idleN)*this.spool,g=(d.idleThrust+(d.milThrust-d.idleThrust)*this.spool+(d.abThrust-d.milThrust)*this.ab)*Math.pow(u,.75)*(d.machLapse?Math.max(.3,1+d.machLapse[0]*T+d.machLapse[1]*T*T):1+.18*T*T),E=(d.gphIdle+d.gphMil*this.spool+d.gphAb*this.ab)*u):(this.spool=0,this.ab=0,this.rpm+=(Math.min(p*.2,25)-this.rpm)*Math.min(1,t/3),g=-.004*v*n.S),M=v}else{let it=this.engineRunning?s.throttle:0,Zt=this.engineRunning?d.idleRpm+it*(d.staticRpm-d.idleRpm)+Math.min(p,70)*d.rpmPerMs*(.3+.7*it):Math.min(p,70)*12;this.rpm+=(Math.min(Zt,d.maxRpm)-this.rpm)*Math.min(1,t/.7);let ct=this.engineRunning?d.maxPower*Math.pow(u,1.1)*(.04+.96*it):0;g=Math.min(ct*d.staticThrustPerWatt,ct*d.propEfficiency/Math.max(p,1)),g-=(1-it)*p*d.windmillDrag,this.engineRunning&&(E=(d.gphIdle??1.8)+(d.gphRange??9.5)*it*u),M=v+d.slipstream*Math.max(0,g)}if(E>0){let it=E/3600*t;this.fuel.left=Math.max(0,this.fuel.left-it/2),this.fuel.right=Math.max(0,this.fuel.right-it/2)}let A=-this.omega.z,C=this.omega.x,N=-this.omega.y,O=n.S,P=n.b,F=n.c,D=n.alphaStall-l*n.flapStallReduce,B=n.CL0+n.CLflap*l+n.CLa*_,X;if(_>D){let it=n.CL0+n.CLflap*l+n.CLa*D,Zt=Lt((_-D)/(8*Ne),0,1);X=it*(1-Zt)+(n.postStallCL??1.05)*Math.sin(2*_)*Zt,X=Math.min(X,it)}else if(_<-n.alphaStallNeg){let it=n.CL0+n.CLflap*l-n.CLa*n.alphaStallNeg,Zt=Lt((-n.alphaStallNeg-_)/(8*Ne),0,1);X=it*(1-Zt)+1.05*Math.sin(2*_)*Zt}else X=B;if(e.groundSpoilers){let it=this.state.onGround&&s.throttle<.05&&p>15?1:0;this.spoilers=(this.spoilers||0)+Lt(it-(this.spoilers||0),-t,t*2),X*=1-.6*this.spoilers}let H=_>D,$=this.state.aglM??100,j=Math.max(.05,$/P),Et=16*j*j/(1+16*j*j),kt=n.CD0+(this.spoilers||0)*.08+n.CDflap*l+n.k*X*X*Et+1.1*Math.sin(_)**2+(H?.05:0)+this.gearPos*(n.CDgear||0)+(n.CDwave?n.CDwave*(di(.85,1.02,T)-.3*di(1.2,2,T)):0),Q=n.CYb*b+n.CYdr*s.rudder*(M/Math.max(v,1))*.6,ft=0;this._simT=(this._simT||0)+t,H&&p>10&&(ft=Math.sin(this._simT*11)*.02+n.stallWingDrop*Math.sign(b||.01)),uc.copy(Ka).divideScalar(Math.max(p,.001)),dc.set(0,-uc.z,uc.y);let wt=dc.length();wt>1e-6&&dc.divideScalar(wt),wr.set(0,0,0),p>.5&&(wr.addScaledVector(dc,v*O*X),wr.addScaledVector(uc,-v*O*kt),wr.x+=v*O*Q),wr.z-=g;let Vt=this.assist&&!this.state.onGround,rt=Vt&&e.fbw?e.fbw:null,zt=rt?0:s.elevator,Ce=s.aileron,qt=0;if(Vt){fc.set(1,0,0).applyQuaternion(r),Cr.set(0,1,0).applyQuaternion(r);let it=Math.atan2(-fc.y,Cr.y),Zt=Math.cos(it);if(!rt&&Math.abs(it)<1.05&&v>50&&Math.abs(s.elevator)<.6){let st=Math.max(Zt,.5),Y=e.mass*pi/(v*O),Z=(1/st-1)*Y/n.CLa,ht=pi/Math.max(p,20)*(1/st-st),U=-n.Cma*Z-n.Cmq*ht*F/(2*p);zt+=Lt(U/n.Cmde*(v/M),0,.4)}let ct=rt&&Math.abs(it)>115*Ne,Me=rt&&rt.bankHoldMax;if(Math.abs(s.aileron)>.05||Math.abs(it)>65*Ne&&!ct&&!Me?this._bankHold=null:this._bankHold===null&&Math.abs(A)<4*Ne&&(this._bankHold=Math.abs(it)<4*Ne?0:ct&&Math.abs(it)>160*Ne?Math.PI*Math.sign(it):it,Me&&Math.abs(this._bankHold)>Me&&(this._bankHold=Me*Math.sign(it))),rt){let st=0;if(Math.abs(s.aileron)>.05)st=s.aileron*rt.pMax,rt.bankMax&&!this.maneuver&&(it>rt.bankMax&&(st=Math.min(st,-(it-rt.bankMax)*2)),it<-rt.bankMax&&(st=Math.max(st,(-rt.bankMax-it)*2)));else if(this._bankHold!==null){let Z=it-this._bankHold;Z>Math.PI?Z-=2*Math.PI:Z<-Math.PI&&(Z+=2*Math.PI),st=Lt(-Z*2,-.5,.5)}let Y=-n.Clp*P/(2*Math.max(p,20)*n.Clda);Ce=Lt((st+1.5*(st-A))*Y,-1,1)}else this._bankHold!==null&&(qt=Lt(-n.assistBankHold*(it-this._bankHold),-.01,.01));let Rt=D-3*Ne,Ht=Math.max(Zt,.5),I=Math.abs(it)<1.05?pi/Math.max(p,20)*(1/Ht-Ht):0,w=C-I,G=Math.asin(Lt(this.vel.y/Math.max(this.vel.length(),1),-1,1)),ot=Math.abs(s.elevator)>.04;ot&&(this._lastHold=null);let et=rt&&rt.bankMax?rt.bankMax+6*Ne:65*Ne;if(ot||Math.abs(it)>et&&!ct||v<50)!ot&&this._gammaHold!==null&&(this._lastHold=this._gammaHold),this._gammaHold=null;else if(this._gammaHold===null){let st=G+Lt(w,-8*Ne,8*Ne)*.25;this._lastHold!=null&&Math.abs(st-this._lastHold)<12*Ne&&(st=this._lastHold),this._lastHold=null,rt?Math.abs(st)<30*Ne&&(this._gammaHold=Math.abs(st)<1.2*Ne?0:st):this._gammaHold=Math.abs(st)<1.2*Ne?0:Lt(st,-15*Ne,8*Ne)}let lt=null;if(rt&&ot){let st=Math.max(p,30),Y=rt.qMax*(this.gearPos>.5?.5:1);lt=s.elevator>0?s.elevator*Math.min(Y,(rt.gMax-1)*pi/st):s.elevator*Math.min(Y,(1-rt.gMin)*pi/st)}else if(this._gammaHold!==null){let st=(e.vspeeds.vs1*(1-l)+e.vspeeds.vs0*l)*.5144*(n.assistVminFactor??1.3),Y=s.throttle>.7?Math.min(this._gammaHold,0):-20*Ne,Z=Math.max(Y,this._gammaHold-Math.max(0,st-p)*.06);lt=rt?Lt((Z-G)*.8,-6*Ne,6*Ne):Lt((Z-G)*.5,-4*Ne,4*Ne),ct&&(lt=-lt)}else rt&&(lt=0);if(lt!==null){if(_>Rt&&(lt=Math.min(lt,-(_-Rt)*3)),rt){_>rt.alphaMax&&(lt=Math.min(lt,-(_-rt.alphaMax)*3));let ht=this.state.gLoad;ht>rt.gMax&&(lt=Math.min(lt,-(ht-rt.gMax)*.2)),ht<rt.gMin&&(lt=Math.max(lt,(rt.gMin-ht)*.2))}let st=lt-w,Y=M*O*F*n.Cmde+Math.max(0,g)*(d.tvArm||0)*(d.tvMax||0),Z=Lt((n.assistGainRef??980*O*F*n.Cmde)/Math.max(Y,1),n.assistGainMin??.4,2.5);if(rt){let ht=lt+I,U=p*ht/pi+Math.cos(G)*Zt,tt=e.mass+(this.fuel.left+this.fuel.right)*2.72-e.fuel.capacity*1.36,J=Lt((U*tt*pi/Math.max(v*O,1)-n.CL0-n.CLflap*l)/n.CLa,-n.alphaStallNeg,rt.alphaMax),yt=n.Cm0+n.Cma*J+n.Cmflap*l+n.Cmq*ht*F/(2*Math.max(p,20));zt+=Lt(-yt*v*O*F/Math.max(Y,1),-1,1)}_>Rt&&st>0||(this._pitchI=Lt(this._pitchI+st*n.assistPitchI*Z*t,-.7,.7)),zt+=st*n.assistPitchP*Z}zt+=this._pitchI,_>Rt&&(zt=Math.min(zt,.15)-(_-Rt)*3*-n.Cma/n.Cmde)}else this._gammaHold=null,this.assist&&e.fbw&&this.state.onGround&&p>30?(this._pitchI*=Math.max(0,1-t*.7),zt=Lt(s.elevator*.7+this._pitchI-C*9,-1,1)):(this.state.onGround||!this.assist)&&(this._pitchI=0);let se=Lt(zt+s.trim,-1,1),fe=n.Cnb+(Vt?n.assistCnb:0),nt=.25*h*p*O;this.surf.elev=se,this.surf.ail=Ce,this.surf.rud=s.rudder;let pt=v*O*P*(n.Clb*b+n.Clda*Ce+ft+qt)+nt*P*P*(n.Clp*A+n.Clr*N),mt=v*O*F*(n.Cm0+n.Cma*_+n.Cmflap*l)+M*O*F*n.Cmde*se+nt*F*F*n.Cmq*C+g*(d.thrustPitchArm||0)+Math.max(0,g)*(d.tvArm||0)*Math.sin(se*(d.tvMax||0)),It=v*O*P*(fe*b+n.Cnda*Ce)+M*O*P*n.Cndr*s.rudder+nt*P*P*(n.Cnr*N+n.Cnp*A)-(this.assist?0:g*(d.pFactor||0)*(this.state.onGround?1:.3));this.assist&&this.state.onGround&&e.gear.tailwheel&&Math.abs(s.rudder)<.05&&(It-=N*e.mass*9),this.maneuverActive=!1;let _t=this.maneuver&&!this.state.onGround&&p>2?e.maneuver||tv:null;if(_t){let it=e.inertia,Zt=Math.max(0,g)*(d.tvArm||0)*Math.sin(d.tvMax||0),ct=_t.authority??1.5,Me=_t.minAcc??2.5,Rt=Math.abs(s.elevator)>.04,Ht=_>D-2*Ne||_<-n.alphaStallNeg;if(Rt){let G=s.elevator*_t.q,ot=Math.max((M*O*F*n.Cmde*ct+Zt)/it[0],Me),et=Lt((G-C)*6,-ot,ot);mt=it[0]*et,this.surf.elev=Lt(et/ot,-1,1),this._gammaHold=null,this._pitchI=0,this.maneuverActive=!0}else Ht&&(mt=v*O*F*(n.Cm0+n.Cma*Math.sin(_)+n.Cmflap*l)+M*O*F*n.Cmde*s.trim+nt*F*F*n.Cmq*C,this.surf.elev=s.trim,this._gammaHold=null,this._pitchI=0,this.maneuverActive=!0);let I=Math.max((v*O*P*n.Clda*ct+Zt*.15)/it[2],Me*2),w=Math.abs(s.rudder)>.05;if(Math.abs(s.aileron)>.05){let G=Lt((s.aileron*_t.p-A)*8,-I,I);pt=it[2]*G,this.surf.ail=Lt(G/I,-1,1),this._bankHold=null,this.maneuverActive=!0}else w&&_>D?(pt=it[2]*Lt((s.rudder*_t.r*1.3-A)*4,-I,I),this._bankHold=null):Ht&&(pt=v*O*P*(n.Clb*b+ft)+nt*P*P*(n.Clp*A+n.Clr*N),this.surf.ail=0,this._bankHold=null);if(w){let G=Math.max((M*O*P*n.Cndr*ct*2+Zt*.3)/it[1],Me);It=it[1]*Lt((s.rudder*_t.r-N)*5,-G,G),this.maneuverActive=!0}}Ar.set(mt,-It,-pt),Tr.copy(wr).applyQuaternion(r),Qa.copy(Tr);let jt=e.mass+(this.fuel.left+this.fuel.right)*2.72-e.fuel.capacity*1.36;Tr.y-=jt*pi,bu.copy(this.omega).applyQuaternion(r),Rr.set(0,0,-1).applyQuaternion(r),Cr.set(0,1,0).applyQuaternion(r);let Nt=!1,ae=null,le=ev.set(0,0,0);for(let it of this.wheels){if(it.retractable&&this.gearPos<.98){it.contact=!1,it.compression=0;continue}Xn.copy(it.p).applyQuaternion(r);let Zt=this.pos.x+Xn.x,ct=this.pos.y+Xn.y,Me=this.pos.z+Xn.z,Rt=this.world.groundAt(Zt,Me,Ja),Ht=Rt.h-ct;if(it.wasContact=it.contact,Ht<=0){it.contact=!1,it.compression=0;continue}if(Rt.type==="water"){this.crash("Im Wasser gelandet");return}it.contact=!0,Nt=!0,ae=Rt.type,it.compression=Ht;let I=Rt.normal;Os.crossVectors(bu,Xn).add(this.vel);let w=Os.dot(I);if(!it.wasContact&&-w>e.gear.maxImpact){this.crash(`Fahrwerk gebrochen (${Math.round(-w*196.85)} ft/min)`);return}if(Ht>e.gear.maxCompression){this.crash("Fahrwerk zusammengebrochen");return}!it.wasContact&&it.main&&this.events.push({type:"touch",vs:w,wheel:it.name});let G=it.k*Ht-it.c*w;G<0&&(G=0);let ot=it.steer?-s.rudder*it.steer*Lt(1.2-this.state.gs/40,it.steerMin??.25,1):0;Bs.copy(Rr),ot&&Bs.applyAxisAngle(Cr,ot),Bs.addScaledVector(I,-Bs.dot(I)).normalize(),Eu.crossVectors(Bs,I).normalize();let et=Os.dot(Bs),lt=Os.dot(Eu),st=Rt.phys,Y=it.brake?Math.max(s.brake,s.parkingBrake?1:0):0,Z=st.roll+Y*st.brake,ht=Y>0?.08:.4,U=-Lt(et/ht,-1,1)*Z*G,tt=-Lt(lt/.15,-1,1)*st.lat*G;hs.copy(I).multiplyScalar(G).addScaledVector(Bs,U).addScaledVector(Eu,tt),Tr.add(hs),Qa.add(hs),ni.crossVectors(Xn,hs),le.add(ni),it.spin=et}for(let it of this.points){Xn.copy(it.p).applyQuaternion(r);let Zt=this.pos.x+Xn.x,ct=this.pos.y+Xn.y,Me=this.pos.z+Xn.z,Rt=this.world.groundAt(Zt,Me,Ja),Ht=Rt.h-ct;if(!(Ht<=0)){if(it.skid&&Rt.type!=="water"){Os.crossVectors(bu,Xn).add(this.vel);let I=Os.dot(Rt.normal);if(-I>3){this.crash(it.label);return}let w=Math.max(0,6e4*Ht-4e3*I);hs.copy(Rt.normal).multiplyScalar(w),ni.copy(Os).addScaledVector(Rt.normal,-I),ni.lengthSq()>1e-4&&hs.addScaledVector(ni.normalize(),-.5*w),Tr.add(hs),ni.crossVectors(Xn,hs),le.add(ni),this.events.push({type:"scrape"});continue}this.crash(Rt.type==="water"?"Ins Wasser gest\xFCrzt":it.label);return}}let ve=this.world.groundAt(this.pos.x,this.pos.z,Ja);if(this.pos.y<ve.h+.3){this.crash(ve.type==="water"?"Ins Wasser gest\xFCrzt":"Bodenber\xFChrung");return}this.vel.addScaledVector(Tr,t/jt),this.pos.addScaledVector(this.vel,t),ni.copy(le).applyQuaternion(hc),Ar.add(ni);let k=e.inertia;Ep.set(k[0]*this.omega.x,k[1]*this.omega.y,k[2]*this.omega.z),ni.crossVectors(this.omega,Ep),Ar.sub(ni),this.omega.x+=Ar.x/k[0]*t,this.omega.y+=Ar.y/k[1]*t,this.omega.z+=Ar.z/k[2]*t;let Ge=this.omega.length();Ge>1e-9&&(Sp.setFromAxisAngle(ni.copy(this.omega).divideScalar(Ge),Ge*t),this.quat.multiply(Sp).normalize()),this.state.onGround=Nt,ae&&(this.state.surface=ae),Nt?this._groundRoll+=t:this._groundRoll=0,Nt?this._groundRoll>1&&(this._airborneTime=0):this._airborneTime+=t,this.state.alpha=_,this.state.beta=b,this.state.tas=p,this.state.ias=p*Math.sqrt(u),this.state.stall=!Nt&&_>D-4.5*Ne&&p>8,this.state.stalled=H&&!Nt,this.state.thrust=g,Qa.divideScalar(jt).applyQuaternion(hc),this.state.ballRaw=Qa.x/pi,this.state.gLoad=Qa.y/pi,this.state.mach=T,e.gLimit&&!this.maneuver&&!Nt&&(this.state.gLoad>e.gLimit||this.state.gLoad<-e.gLimit*.5)&&this.crash(`Struktur \xFCberlastet (${this.state.gLoad.toFixed(1)} g)`)}crash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.events.push({type:"crash",reason:t,speed:this.vel.length()}))}updateState(t){let e=this.state,n=this.quat;Rr.set(0,0,-1).applyQuaternion(n),fc.set(1,0,0).applyQuaternion(n),Cr.set(0,1,0).applyQuaternion(n),e.pitch=Math.asin(Lt(Rr.y,-1,1))/Ne,e.roll=Math.atan2(-fc.y,Cr.y)/Ne;let s=Math.atan2(Rr.x,-Rr.z)/Ne;s<0&&(s+=360),e.hdg=s;let r=s-this._prevHdg;r>180&&(r-=360),r<-180&&(r+=360),t>0&&(e.turnRate+=(r/t-e.turnRate)*Math.min(1,t*4)),this._prevHdg=s,e.gs=Math.hypot(this.vel.x,this.vel.z)*vp,e.groundSpeedMs=Math.hypot(this.vel.x,this.vel.z);let a=Math.atan2(this.vel.x,-this.vel.z)/Ne;a<0&&(a+=360),e.track=e.gs>3?a:s,e.altFt=this.pos.y*Mp;let o=this.world.groundAt(this.pos.x,this.pos.z,Ja);e.aglM=this.pos.y-this.restHeight-o.h+.07,e.aglFt=e.aglM*Mp,e.vsFpm=this.vel.y*196.85,e.vsLag+=(e.vsFpm-e.vsLag)*Math.min(1,t/1.2),e.ball+=(Lt(-(e.ballRaw||0)*2.5,-1,1)-e.ball)*Math.min(1,t*3),e.iasKt=e.ias*vp,e.rpm=this.rpm,e.flapsDeg=this.flapsDeg,e.airborneTime=this._airborneTime}};var Ke="#7dff9a",Ci=Math.PI/180,wu=6.7;function me(i,t,e,n,s,r,a="center",o=us){i.fillStyle=r,i.font=`bold ${s}px ${o}`,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)}function Je(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}var Tp=i=>String(Math.round(i)%360).padStart(3,"0");function nv(i,t){let e=i.hud,n=i.eye,s=512,r=Math.round(512*e.h/e.w),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),c=Ri(a),l=new Wt(new on(e.w,e.h),new Ze({map:c,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ye}));l.position.set(e.x,e.y,e.z),l.renderOrder=8;let u=(n[2]-e.z)*s/e.w,f=s/2+(n[0]-e.x)/e.w*s,d=(e.y+e.h/2-n[1])/e.h*r,p=i.fbw,y=0,x={mesh:l};return x.update=(m,_,b)=>{if(y+=b,y<1/30)return;y=0;let v=Math.floor(performance.now()/250)%2===0;o.clearRect(0,0,s,r),o.strokeStyle=Ke,o.fillStyle=Ke,o.lineWidth=4,o.lineCap="round",o.shadowColor="rgba(0, 30, 10, 0.85)",o.shadowBlur=5;let S=m.pitch,T=m.roll;o.save(),o.beginPath(),o.rect(118,66,s-236,r-136),o.clip(),o.translate(f,d),o.rotate(-T*Ci);for(let P=-90;P<=90;P+=5){let F=P-S;if(Math.abs(F)>22)continue;let D=-Math.tan(F*Ci)*u;if(P===0){Je(o,-230,D,-45,D),Je(o,45,D,230,D);continue}let B=P>0?1:-1;o.setLineDash(P>0?[]:[12,9]),Je(o,-115,D,-42,D),Je(o,42,D,115,D),o.setLineDash([]),Je(o,-115,D,-115,D+B*12),Je(o,115,D,115,D+B*12),P%10===0&&(me(o,String(Math.abs(P)),-138,D,27,Ke),me(o,String(Math.abs(P)),138,D,27,Ke))}if(o.restore(),Je(o,f-30,d,f-15,d),Je(o,f-15,d,f-7,d+9),Je(o,f-7,d+9,f,d),Je(o,f,d,f+7,d+9),Je(o,f+7,d+9,f+15,d),Je(o,f+15,d,f+30,d),m.tas>15){let P=Lt(f+Math.tan(Lt(m.beta,-.5,.5))*u,110,s-110),F=Lt(d+Math.tan(Lt(m.alpha,-.5,.6))*u,70,r-70);o.beginPath(),o.arc(P,F,10,0,Math.PI*2),o.stroke(),Je(o,P-28,F,P-10,F),Je(o,P+10,F,P+28,F),Je(o,P,F-10,P,F-22)}let g=m.hdg;o.save(),o.beginPath(),o.rect(s/2-170,0,340,66),o.clip();for(let P=Math.floor((g-25)/5)*5;P<=g+25;P+=5){let F=s/2+(P-g)*7,D=(P%360+360)%360;Je(o,F,46,F,D%10===0?32:39),D%10===0&&me(o,String(D/10).padStart(2,"0"),F,15,27,Ke)}o.restore(),Je(o,s/2,50,s/2-9,63),Je(o,s/2,50,s/2+9,63),me(o,Tp(g),s/2,84,27,Ke),o.strokeRect(10,d-24,104,48),me(o,String(Math.round(m.iasKt)),106,d+1,38,Ke,"right"),me(o,`M ${m.mach.toFixed(2)}`,14,d+52,27,Ke,"left"),me(o,`G ${m.gLoad.toFixed(1)}`,14,d+86,27,Ke,"left"),me(o,`\u03B1 ${Math.round(m.alpha/Ci)}`,14,d+120,27,Ke,"left"),o.strokeRect(s-140,d-24,130,48),me(o,String(Math.round(m.altFt/10)*10),s-18,d+1,38,Ke,"right");let M=Math.round(m.vsLag/10)*10;me(o,`${M>=0?"+":""}${M}`,s-14,d+52,27,Ke,"right"),m.aglFt<5e3&&!m.onGround&&me(o,`R ${Math.round(m.aglFt/10)*10}`,s-14,d+86,27,Ke,"right");let E=Math.round(_.controls.throttle*100);me(o,`THR ${E}`,14,r-22,27,Ke,"left"),_.ab>.05&&me(o,"AB",150,r-22,30,Ke,"left");let A=_.gearPos>.99?"GEAR DN":_.gearPos<.01?"":"GEAR \u2195";A&&me(o,A,s-14,r-22,27,Ke,"right"),_.flapIndex>0&&me(o,_.spec.flaps.labels[_.flapIndex],s-14,r-54,24,Ke,"right"),_.controls.parkingBrake&&me(o,"PARK",s-14,r-86,24,Ke,"right"),_.maneuver?me(o,"MAN\xD6VER",14,r-54,24,Ke,"left"):_.assist||me(o,"FBW AUS",14,r-54,24,Ke,"left");let C="",N=_.fuel.left+_.fuel.right;!m.onGround&&m.vsFpm<-1e3&&m.aglFt<3e3&&m.aglFt/(-m.vsFpm/60)<6?C="PULL UP":!m.onGround&&p&&!_.maneuver&&m.alpha>p.alphaMax-3*Ci?C="AOA":p&&m.gLoad>p.gMax+.2?C="OVER G":!m.onGround&&_.gearPos<.99&&m.aglFt<1500&&m.iasKt<200&&m.vsFpm<-200?C="GEAR":_.engineRunning?N<_.spec.fuel.capacity*.1&&(C="BINGO FUEL"):C="ENGINE",C&&v&&(me(o,C,s/2,d+150,46,Ke),o.strokeRect(s/2-130,d+124,260,56));let O=t.efb&&t.efb.flash;O&&me(o,O.text.toUpperCase(),s/2,r-100,24,Ke),c.needsUpdate=!0},x}function iv(i){let e=new Be(384,384,.17,.17,{emissive:.85}),n=0,s=(r,a,o,c,l,h)=>{let u=135*Ci,f=405*Ci,d=Lt(c/110,0,1);r.lineWidth=10,r.strokeStyle="#2b3a33",r.beginPath(),r.arc(a,o,58,u,f),r.stroke(),r.strokeStyle=c>101?"#ff5a3c":"#4be37a",r.beginPath(),r.arc(a,o,58,u,u+(f-u)*d),r.stroke(),me(r,Math.round(c).toString(),a,o+2,34,"#ffffff"),me(r,h,a,o+34,16,"#9fb2a8"),r.fillStyle=l>.05?"#ff9a2a":"#262626",r.fillRect(a-34,o+66,68,26),me(r,"AB",a,o+80,18,l>.05?"#1a1a1a":"#555")};return e.update=(r,a,o)=>{if(n+=o,n<.1)return;n=0;let c=e.ctx;c.fillStyle="#050807",c.fillRect(0,0,384,384),me(c,"ENG",22,18,16,"#4be37a","left"),me(c,"N2 %",384/2,18,16,"#9fb2a8"),s(c,100,104,a.rpm,a.ab,"L"),s(c,284,104,a.rpm,a.ab,"R");let l=Lt(a.surf.elev,-1,1)*(i.engine.tvMax||0)/Ci*Math.min(1,a.spool*2);me(c,`NOZ ${l>=0?"+":""}${l.toFixed(0)}\xB0`,384/2,214,20,"#ffffff");let h=(a.fuel.left+a.fuel.right)*wu,u=(i.engine.gphIdle+i.engine.gphMil*a.spool+i.engine.gphAb*a.ab)*wu||0,f=h<i.fuel.capacity*wu*.1;me(c,"FUEL",22,252,18,"#9fb2a8","left"),me(c,`${Math.round(h/10)*10} LB`,362,252,22,f?"#ffb020":"#ffffff","right"),me(c,"FF",22,280,18,"#9fb2a8","left"),me(c,a.engineRunning?`${Math.round(u/100)*100} PPH`:"0 PPH",362,280,22,"#ffffff","right");let d=a.gearPos,p=d>.99&&a.gearDown?"#4be37a":d<.01?"#262626":"#ff3b30";["N","L","R"].forEach((y,x)=>{let m=46+x*54;c.fillStyle=p,c.fillRect(m-21,306,42,34),me(c,y,m,324,18,d<.01?"#666":"#111")}),me(c,"GEAR",100,360,14,"#9fb2a8"),me(c,"FLAPS",290,308,14,"#9fb2a8"),me(c,i.flaps.labels[a.flapIndex],290,330,20,a.flapsMoving?"#ffb020":"#ffffff"),a.controls.parkingBrake&&me(c,"PARK BRK",290,360,16,"#ffb020"),e.end()},e}function sv(){let t=new Be(384,384,.17,.17,{emissive:.85}),e=0;return t.update=(n,s,r)=>{if(e+=r,e<1/20)return;e=0;let a=t.ctx,o=384/2,c=190,l=4.2;a.save(),a.beginPath(),a.rect(0,0,384,384),a.clip(),a.translate(o,c),a.rotate(-n.roll*Ci);let h=n.pitch*l;a.fillStyle="#2f7fd6",a.fillRect(-400,-800+h,800,800),a.fillStyle="#8a5a2e",a.fillRect(-400,h,800,800),a.strokeStyle="#fff",a.lineWidth=3,Je(a,-400,h,400,h),a.lineWidth=2;for(let u=-80;u<=80;u+=10){if(!u||Math.abs(u-n.pitch)>35)continue;let f=h-u*l;Je(a,-40,f,40,f),Se(a,String(Math.abs(u)),-60,f,16),Se(a,String(Math.abs(u)),60,f,16)}a.restore(),a.strokeStyle="#ffd400",a.lineWidth=6,Je(a,o-80,c,o-30,c),Je(a,o+30,c,o+80,c),a.fillStyle="#ffd400",a.fillRect(o-4,c-4,8,8),a.fillStyle="rgba(0,0,0,0.75)",a.fillRect(0,0,384,40),a.fillRect(0,344,384,40),a.fillRect(6,c-20,92,40),a.fillRect(268,c-20,110,40),me(a,Tp(n.hdg),o,21,24,"#ffffff"),me(a,String(Math.round(n.iasKt)),90,c+1,26,"#ffffff","right"),me(a,String(Math.round(n.altFt/10)*10),370,c+1,26,"#ffffff","right"),me(a,`G ${n.gLoad.toFixed(1)}   M ${n.mach.toFixed(2)}   \u03B1 ${Math.round(n.alpha/Ci)}`,o,364,20,"#4be37a"),t.end()},t}function rv(i){let n=new Be(512,72,.26,.0366,{emissive:.9}),s=[{t:"PARK BRK",col:"#ffb020",on:(a,o)=>o.controls.parkingBrake},{t:"ENGINE",col:"#ff3b30",on:(a,o)=>!o.engineRunning},{t:"LOW FUEL",col:"#ffb020",on:(a,o)=>o.fuel.left+o.fuel.right<i.fuel.capacity*.1},{t:"AOA",col:"#ff3b30",on:a=>!a.onGround&&a.alpha>i.fbw.alphaMax-3*Ci}],r="";return n.update=(a,o)=>{let c=s.map(u=>u.on(a,o)),l=c.join();if(l===r)return;r=l;let h=n.ctx;h.fillStyle="#0d0d0d",h.fillRect(0,0,512,72),s.forEach((u,f)=>{let d=6+f*126;h.fillStyle=c[f]?u.col:"#2a2a2a",h.fillRect(d,8,118,56),Se(h,u.t,d+59,72/2+1,22,c[f]?"#111":"#5a5a5a")}),n.end()},n}function Ap(i,t,e,n){i.placeRect(iv(t),-.3,.56,.17,.17,-5.63),i.gps=i.placeRect(Pr(e,n),0,.545,.26,.179,-5.63),i.placeRect(sv(),.3,.56,.17,.17,-5.63),i.placeRect(rv(t),0,.715,.26,.0366,-5.63),i.placeEfb([-.4,.84,-5.32],[-.5,.6],.72);let r=nv(t,i);i.cp.add(r.mesh),i.hudMesh=r.mesh,i.list.push(r)}var ds=Math.PI/180,Ir=2.72,Ee="#36e05a",Bn="#ffb020",mc="#3fd2ff";var ks="#ff3b30",Ie="#ffffff",gc="#8d96a0";function $t(i,t,e,n,s,r,a="center"){i.fillStyle=r,i.font=`bold ${s}px ${us}`,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)}function tn(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}var Tu=i=>String((Math.round(i)%360+360)%360).padStart(3,"0"),sn=.21,Pp=(i,t)=>i.mass+(t.fuel.left+t.fuel.right)*Ir-i.fuel.capacity*Ir/2;function av(i){return i>.97?"TOGA":i>.85?"FLX":i>.6?"CL":i<.02?"IDLE":"MAN"}function Rp(i){let e=new Be(512,512,sn,sn,{emissive:.85}),n=i.vspeeds,s=i.fbw,r=0;return e.update=(a,o,c)=>{if(r+=c,r<1/24)return;r=0;let l=e.ctx;l.fillStyle="#05070a",l.fillRect(0,0,512,512);let h=236,u=262,f=6.2;l.save(),l.beginPath(),l.rect(96,84,284,330),l.clip(),l.translate(h,u),l.rotate(-a.roll*ds);let d=a.pitch*f;l.fillStyle="#2a7fd8",l.fillRect(-500,-1e3+d,1e3,1e3),l.fillStyle="#8a5a2e",l.fillRect(-500,d,1e3,1e3),l.strokeStyle=Ie,l.lineWidth=3,tn(l,-500,d,500,d),l.lineWidth=2;for(let D=-30;D<=30;D+=2.5){if(!D||Math.abs(D-a.pitch)>22)continue;let B=d-D*f,X=D%10===0?46:D%5===0?24:10;tn(l,-X,B,X,B),D%10===0&&($t(l,String(Math.abs(D)),-X-18,B,17,Ie),$t(l,String(Math.abs(D)),X+18,B,17,Ie))}l.restore(),l.save(),l.translate(h,u),l.strokeStyle=Ie,l.lineWidth=2,l.beginPath(),l.arc(0,0,150,-Math.PI/2-45*ds,-Math.PI/2+45*ds),l.stroke();for(let D of[-45,-30,-20,-10,0,10,20,30,45]){let B=-Math.PI/2+D*ds;tn(l,Math.cos(B)*150,Math.sin(B)*150,Math.cos(B)*(D%30===0||D===0?164:158),Math.sin(B)*(D%30===0||D===0?164:158))}if(s&&s.bankMax){l.strokeStyle=Ee;for(let D of[-1,1]){let B=-Math.PI/2+D*s.bankMax;for(let X of[146,156])tn(l,Math.cos(B-.03)*X,Math.sin(B-.03)*X,Math.cos(B+.03)*X,Math.sin(B+.03)*X)}}l.rotate(-a.roll*ds),l.fillStyle="#ffe14a",l.beginPath(),l.moveTo(0,-148),l.lineTo(-10,-132),l.lineTo(10,-132),l.closePath(),l.fill();let p=Lt(a.beta/ds,-10,10)*2.5;l.fillRect(-11+p,-128,22,6),l.restore(),l.strokeStyle="#111",l.lineWidth=9,tn(l,h-92,u,h-40,u),tn(l,h+40,u,h+92,u),l.strokeStyle="#ffe14a",l.lineWidth=5,tn(l,h-90,u,h-42,u),tn(l,h-42,u,h-42,u+14),tn(l,h+42,u,h+90,u),tn(l,h+42,u,h+42,u+14),l.fillStyle="#ffe14a",l.fillRect(h-5,u-5,10,10);let y=Math.max(30,a.iasKt),x=3.4;l.save(),l.beginPath(),l.rect(6,84,82,352),l.clip(),l.fillStyle="#3c4249",l.fillRect(6,84,82,352),l.strokeStyle=Ie,l.lineWidth=2;for(let D=Math.floor((y-60)/10)*10;D<=y+60;D+=10){if(D<30)continue;let B=u-(D-y)*x;tn(l,74,B,88,B),D%20===0&&$t(l,String(D),66,B,20,Ie,"right")}let m=n.vs0*(o.flapIndex?1.05:1.15),_=o.flapIndex?n.vfe:n.vne,b=u-(m-y)*x;l.fillStyle=Bn,l.fillRect(80,b,8,400);let v=u-(m*.9-y)*x;l.fillStyle=ks,l.fillRect(80,v,8,400);let S=u-(_-y)*x;for(let D=S;D>0;D-=14)l.fillStyle=ks,l.fillRect(80,D-7,8,7);l.restore(),l.fillStyle="#ffe14a",l.fillRect(6,u-2,94,4),l.beginPath(),l.moveTo(96,u),l.lineTo(108,u-9),l.lineTo(108,u+9),l.closePath(),l.fill(),l.fillStyle="#000",l.fillRect(8,u-19,62,38),$t(l,String(Math.round(a.iasKt)),66,u+1,28,"#ffe14a","right"),$t(l,`M.${String(Math.round(Lt(a.mach,0,.99)*100)).padStart(2,"0")}`,46,456,20,Ee);let T=a.altFt,g=.42;l.save(),l.beginPath(),l.rect(392,84,72,352),l.clip(),l.fillStyle="#3c4249",l.fillRect(392,84,72,352),l.strokeStyle=Ie,l.lineWidth=2;for(let D=Math.floor((T-500)/100)*100;D<=T+500;D+=100){let B=u-(D-T)*g;tn(l,392,B,404,B),D%500===0&&$t(l,String(Math.round(D/100)),456,B,20,Ie,"right")}let M=u+a.aglFt*g;M<440&&(l.fillStyle=ks,l.fillRect(392,M,10,400)),l.restore(),l.fillStyle="#000",l.fillRect(398,u-19,72,38),l.strokeStyle="#ffe14a",l.strokeRect(398,u-19,72,38),$t(l,String(Math.round(T/10)*10),466,u+1,22,Ee,"right"),l.fillStyle="#2a2f35",l.fillRect(474,130,34,264),l.strokeStyle=Ie,l.lineWidth=2;let E=D=>u-Math.sign(D)*Math.min(1,Math.sqrt(Math.abs(D)/6e3))*125;for(let D of[-6e3,-2e3,-1e3,0,1e3,2e3,6e3])tn(l,474,E(D),484,E(D));let A=a.vsLag;l.strokeStyle=Math.abs(A)>6e3?Bn:Ee,l.lineWidth=4,tn(l,510,u,478,E(A)),Math.abs(A)>200&&$t(l,String(Math.round(Math.abs(A)/100)),491,A>0?118:406,18,Ee),l.save(),l.beginPath(),l.rect(110,432,252,46),l.clip(),l.fillStyle="#3c4249",l.fillRect(110,432,252,46),l.strokeStyle=Ie,l.lineWidth=2;for(let D=Math.floor((a.hdg-25)/5)*5;D<=a.hdg+25;D+=5){let B=h+(D-a.hdg)*5.6,X=(D%360+360)%360;tn(l,B,432,B,X%10===0?446:440),X%10===0&&$t(l,String(X/10),B,462,18,Ie)}l.restore(),l.fillStyle="#ffe14a",l.fillRect(h-2,426,4,20),l.fillStyle="#05070a",l.fillRect(0,0,512,78),l.strokeStyle="#59616b",l.lineWidth=2;for(let D of[100,200,300,400])tn(l,D,6,D,70);let C=o.controls.throttle;$t(l,av(C),50,22,19,C>.85?Ie:Ee),$t(l,`${Math.round(C*100)}%`,50,50,17,mc),$t(l,o.flapIndex?i.flaps.labels[o.flapIndex]:"CLEAN",150,22,16,Ee),$t(l,o.gearPos>.99?"GEAR DN":o.gearPos<.01?"GEAR UP":"GEAR \u2195",150,50,16,o.gearPos>.01&&o.gearPos<.99?Bn:Ie);let N=Math.round(a.vsLag/100)*100;$t(l,a.onGround?"GND":Math.abs(N)<150?"ALT":`V/S${N>0?"+":""}${N}`,250,22,16,Ee),$t(l,`HDG ${Tu(a.hdg)}`,250,50,16,Ee),$t(l,o.spoilers>.05?"SPLR":"",350,22,18,o.spoilers>.05?Ie:Ee),o.maneuver?$t(l,"MAN\xD6VER",456,22,17,Bn):i.boeing?$t(l,"ASSIST",456,22,17,o.assist?Ee:Bn):$t(l,o.assist?"NORMAL":"DIRECT",456,22,17,o.assist?Ee:Bn);let O=i.boeing?o.assist&&!o.maneuver?"ON":"OFF":"LAW";$t(l,O,456,50,17,o.maneuver||!o.assist?Bn:Ee);let P="",F=Math.floor(performance.now()/300)%2===0;!a.onGround&&a.vsFpm<-1e3&&a.aglFt<2500&&a.aglFt/(-a.vsFpm/60)<7?P="PULL UP":!a.onGround&&!o.maneuver&&a.stall?P="STALL":!a.onGround&&o.gearPos<.99&&a.aglFt<750&&a.vsFpm<-200&&(P="L/G NOT DOWN"),P&&F&&(l.fillStyle="#000",l.fillRect(h-100,340,200,40),$t(l,P,h,361,26,ks)),e.end()},e}function Cp(i,t,e){let s=new Be(512,512,sn,sn,{emissive:.8}),r=Pr(t,e);return s.update=(a,o,c)=>{r.update(a,o,c);let l=s.ctx;l.fillStyle="#05070a",l.fillRect(0,0,512,512),l.drawImage(r.canvas,0,74,512,Math.round(512*r.canvas.height/r.canvas.width)),l.fillStyle="#05070a",l.fillRect(0,0,512,74),l.fillRect(0,427,512,100),$t(l,`GS ${Math.round(a.gs)}`,14,24,20,Ie,"left"),$t(l,`TAS ${Math.round(a.tas*1.944)}`,14,52,20,Ie,"left"),$t(l,Tu(a.hdg),512/2,30,30,"#ffe14a"),$t(l,"MAP",498,24,20,Ee,"right"),$t(l,"HDG",498,52,20,Ee,"right"),$t(l,`ALT ${Math.round(a.altFt/100)*100}`,14,470,20,mc,"left"),$t(l,`GW ${(Pp(i,o)/1e3).toFixed(1)} T`,498,470,20,Ee,"right"),s.end()},s}function ov(i){let e=new Be(512,512,sn,sn,{emissive:.85}),n=i.engine,s=0,r=i.engine.count===4,a=r?40:62,o=r?18:24,c=(l,h,u,f,d,p,y,x)=>{let m=150*ds,_=390*ds;l.lineWidth=4,l.strokeStyle=Ie,l.beginPath(),l.arc(h,u,a,m,_),l.stroke(),l.strokeStyle=ks,l.beginPath(),l.arc(h,u,a,m+(_-m)*x,_),l.stroke();let b=Lt(f/d,0,1.05),v=m+(_-m)*b;l.strokeStyle=Ee,l.lineWidth=5,tn(l,h,u,h+Math.cos(v)*(a-4),u+Math.sin(v)*(a-4));let S=r?56:74,T=r?26:34;l.fillStyle="#05070a",l.fillRect(h-6,u+6,S,T),l.strokeStyle=gc,l.lineWidth=2,l.strokeRect(h-6,u+6,S,T),$t(l,y(f),h+S-10,u+6+T/2,o,Ee,"right"),r||$t(l,p,256,u,20,Ie)};return e.update=(l,h,u)=>{if(s+=u,s<.1)return;s=0;let f=e.ctx;f.fillStyle="#05070a",f.fillRect(0,0,512,512);let d=h.engineRunning?h.rpm:Math.max(0,h.rpm),p=h.engineRunning?380+h.spool*520:40,y=r?[62,182,322,442]:[120,392];for(let T of y)c(f,T,92,d,110,"N1 %",g=>r?g.toFixed(0):g.toFixed(1),101/110),c(f,T,222,p,1100,"EGT \xB0C",g=>String(Math.round(g/5)*5),.95);r&&($t(f,"N1 %",252,40,18,Ie),$t(f,"EGT",252,170,18,Ie));let x=h.engineRunning?(n.gphIdle+n.gphMil*h.spool)*Ir/y.length:0;$t(f,"FF KG/H",256,316,18,Ie);for(let T of r?[90,180,332,422]:[120,392])$t(f,String(Math.round(x/10)*10),T,316,r?18:22,Ee);let m=(h.fuel.left+h.fuel.right)*Ir,_=m<i.fuel.capacity*Ir*.1;$t(f,"FOB:",24,362,22,Ie,"left"),$t(f,`${Math.round(m/10)*10} KG`,220,362,24,_?Bn:Ee,"right"),$t(f,"FLAP",392,346,18,Ie);let b=i.flaps.positions.length-1,v=Lt(h.flapsDeg/i.flaps.positions[b],0,1);f.strokeStyle=gc,f.lineWidth=2;for(let T=0;T<=b;T++){let g=310+T*(170/b);tn(f,g,366,g,376)}f.fillStyle=h.flapsMoving?mc:Ee,f.fillRect(310+v*170-7,360,14,14),$t(f,i.flaps.labels[h.flapIndex],392,392,18,h.flapsMoving?mc:Ee),f.strokeStyle="#59616b",tn(f,10,414,502,414);let S=[];h.controls.parkingBrake&&S.push(["PARK BRK",Ee]),h.spoilers>.05&&S.push(["GND SPLRS",Ee]),h.engineRunning||S.push(["ENG FAIL",ks]),_&&S.push(["FUEL LO LVL",Bn]),h.maneuver?S.push(["FBW OFF \u2013 MAN\xD6VER",Bn]):h.assist||S.push([i.boeing?"FLT ASSIST OFF":"DIRECT LAW",Bn]),h.gearPos>.01&&h.gearPos<.99&&S.push(["L/G IN TRANSIT",Bn]),S.slice(0,4).forEach(([T,g],M)=>$t(f,T,24+M%2*250,440+Math.floor(M/2)*32,20,g,"left")),e.end()},e}function lv(i){let e=new Be(512,512,sn,sn,{emissive:.85}),n=0,s=(r,a,o,c)=>{r.fillStyle=c;for(let l of[-26,26])r.beginPath(),r.moveTo(a+l-18,o-12),r.lineTo(a+l+18,o-12),r.lineTo(a+l,o+16),r.closePath(),r.fill()};return e.update=(r,a,o)=>{if(n+=o,n<.1)return;n=0;let c=e.ctx;c.fillStyle="#05070a",c.fillRect(0,0,512,512),$t(c,"WHEEL",18,24,24,Ie,"left"),c.strokeStyle=Ie,tn(c,18,40,110,40);let l=a.gearPos,h=l>.99&&a.gearDown?Ee:l<.01?"#22272d":ks;s(c,256,92,h),s(c,130,200,h),s(c,382,200,h),$t(c,l>.99?"GEAR DOWN":l<.01?"GEAR UP":"GEAR TRANSIT",256,150,20,l>.99?Ee:l<.01?Ie:Bn);let u=a.controls.brake>0||a.controls.parkingBrake;$t(c,"BRAKES",256,252,18,Ie);for(let d of[100,160,352,412])c.strokeStyle=gc,c.strokeRect(d-24,268,48,30),$t(c,u&&r.onGround?"ON":"--",d,284,18,u&&r.onGround?Ee:gc);a.controls.parkingBrake&&$t(c,"PARK BRK",256,320,22,Ee),$t(c,"SPLRS",256,356,18,Ie);for(let d=0;d<10;d++){let p=60+d*44+(d>=5?20:0),y=a.spoilers>.05||(d<5?a.surf.ail>.3:a.surf.ail<-.3);c.fillStyle=y?Ee:"#2a3038",c.beginPath(),c.moveTo(p,392),c.lineTo(p+30,392),c.lineTo(p+15,y?368:384),c.closePath(),c.fill()}c.strokeStyle="#59616b",tn(c,10,418,502,418);let f=(a.fuel.left+a.fuel.right)*Ir;$t(c,`GW ${Math.round(Pp(i,a)/10)*10} KG`,18,446,20,Ee,"left"),$t(c,`FOB ${Math.round(f)} KG`,494,446,20,Ee,"right"),$t(c,`G LOAD ${r.gLoad.toFixed(1)}`,18,478,20,Math.abs(r.gLoad-1)>1.2?Bn:Ee,"left"),$t(c,`CAB ALT ${Math.round(Math.min(r.altFt,8e3)/50)*50} FT`,494,478,20,Ee,"right"),e.end()},e}function cv(){let e=new Be(1024,64,.9,.0563,{emissive:.8}),n=0;return e.update=(s,r,a)=>{if(n+=a,n<.2)return;n=0;let o=e.ctx;o.fillStyle="#5a636e",o.fillRect(0,0,1024,64);let c=(l,h,u,f)=>{o.fillStyle="#0b0d10",o.fillRect(l,20,h,38),$t(o,u,l+h/2,10,13,Ie),$t(o,f,l+h/2,40,26,"#ff9a3c")};c(150,110,"SPD",String(Math.round(s.iasKt))),c(330,110,"HDG",Tu(s.hdg)),c(520,150,"ALT",String(Math.round(s.altFt/100)*100)),c(740,130,"V/S",`${s.vsLag>=0?"+":"-"}${String(Math.round(Math.abs(s.vsLag)/100)).padStart(2,"0")}oo`);for(let[l,h,u]of[[40,"FD",!0],[90,"LS",!1],[905,"AP1",!1],[965,"A/THR",!1]])o.fillStyle="#2b3036",o.fillRect(l-22,18,44,40),u&&(o.fillStyle=Ee,o.fillRect(l-12,22,24,4)),$t(o,h,l,42,14,Ie);e.end()},e}function Ip(i,t,e,n){i.placeRect(Rp(t),-.8,.315,sn,sn,-13.72),i.gps=i.placeRect(Cp(t,e,n),-.555,.315,sn,sn,-13.72),i.placeRect(ov(t),0,.315,sn,sn,-13.72),i.placeRect(lv(t),0,.07,sn,sn,-13.72),i.placeRect(Cp(t,e,n),.555,.315,sn,sn,-13.72),i.placeRect(Rp(t),.8,.315,sn,sn,-13.72),i.placeRect(cv(),0,.485,.9,.0563,-13.668,!1),i.placeEfb([-1.02,.5,-12.95],[-.35,1.05],.85)}var xc=-.4,zs='"Segoe UI", "Helvetica Neue", Arial, sans-serif',us='"Consolas", "DejaVu Sans Mono", "Courier New", monospace';function Ru(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Cu(i){return(i-90)*Math.PI/180}function Hs(i,t,e,n){let s=Cu(n);return[i+Math.cos(s)*e,t+Math.sin(s)*e]}function qn(i,t,e,n,s,r,a,o="#fff"){let[c,l]=Hs(t,e,n,r),[h,u]=Hs(t,e,s,r);i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.moveTo(c,l),i.lineTo(h,u),i.stroke()}function _c(i,t,e,n,s,r,a,o){i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.arc(t,e,n,Cu(s),Cu(r)),i.stroke()}function Se(i,t,e,n,s,r="#fff",a="bold",o=zs){i.fillStyle=r,i.font=`${a} ${s}px ${o}`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,e,n)}function Nr(i,t,e,n,s,r,a="#f4f4f4",o=18){i.save(),i.translate(t,e),i.rotate(n*Math.PI/180),i.fillStyle=a,i.beginPath(),i.moveTo(-r/2,o),i.lineTo(-r/2,-s+r*1.5),i.lineTo(0,-s),i.lineTo(r/2,-s+r*1.5),i.lineTo(r/2,o),i.closePath(),i.fill(),i.restore()}function vc(i,t,e,n=9){i.fillStyle="#222",i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill(),i.fillStyle="#555",i.beginPath(),i.arc(t,e,n*.45,0,Math.PI*2),i.fill()}function Fr(i,t){i.fillStyle="#121314",i.fillRect(0,0,t,t);let e=i.createRadialGradient(t/2,t/2,t*.1,t/2,t/2,t/2);e.addColorStop(0,"#1d1f22"),e.addColorStop(1,"#0c0d0e"),i.fillStyle=e,i.beginPath(),i.arc(t/2,t/2,t/2,0,Math.PI*2),i.fill()}var Be=class{constructor(t,e,n,s,{round:r=!1,emissive:a=.55}={}){this.canvas=Ru(t,e),this.ctx=this.canvas.getContext("2d"),this.texture=Ri(this.canvas);let o=r?new Ts(n/2,40):new on(n,s),c=new ue({map:this.texture,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:a});this.mesh=new Wt(o,c),this.mesh.receiveShadow=!0,this.meshW=n,this.meshH=s,this.static=null}bakeStatic(t){this.static=Ru(this.canvas.width,this.canvas.height),t(this.static.getContext("2d"),this.canvas.width,this.canvas.height)}begin(){return this.static&&this.ctx.drawImage(this.static,0,0),this.ctx}end(){this.texture.needsUpdate=!0}},ke=256,K=ke/2;function hv(i){let{max:t=205,arcFrom:e=40}=i||{},n=10+e*.75,s=(350-n)/(t-e);return r=>(r=Lt(r,0,t),r<e?10+r*.75:n+(r-e)*s)}function Lp(i,t){let e=new Be(ke,ke,.086,.086,{round:!0}),n=hv(t),{max:s=200,arcFrom:r=40,labelStep:a=20,labelFrom:o=40}=t||{};return e.bakeStatic(c=>{Fr(c,ke),i.vfe>0&&_c(c,K,K,104,n(i.vs0-7),n(i.vfe),9,"#f5f5f5"),_c(c,K,K,113,n(i.vs1-4),n(i.vno),9,"#2fb24c"),_c(c,K,K,113,n(i.vno),n(i.vne),9,"#f2c230"),qn(c,K,K,96,120,n(i.vne),5,"#e0322b");for(let l=r;l<=s;l+=5)qn(c,K,K,l%10?108:100,120,n(l),l%10?2:3);for(let l=o;l<=s;l+=a){let[h,u]=Hs(K,K,78,n(l));Se(c,String(l),h,u,21)}Se(c,"AIRSPEED",K,K-32,13,"#ddd"),Se(c,"KNOTS",K,K+36,14,"#ddd")}),e.update=c=>{let l=e.begin();Nr(l,K,K,n(c.iasKt),112,9),vc(l,K,K),e.end()},e}function Dp(){let i=new Be(ke,ke,.086,.086,{round:!0});return i.bakeStatic(t=>{Fr(t,ke);for(let e=0;e<50;e++)qn(t,K,K,e%5?108:96,120,e*7.2,e%5?2:4);for(let e=0;e<10;e++){let[n,s]=Hs(K,K,78,e*36);Se(t,String(e),n,s,26)}Se(t,"ALT",K,K-38,14,"#ddd"),Se(t,"100 FEET",K,K+50,11,"#ddd"),t.fillStyle="#000",t.fillRect(K+38,K-11,54,22),t.strokeStyle="#666",t.lineWidth=2,t.strokeRect(K+38,K-11,54,22),Se(t,"29.92",K+65,K+1,15,"#eee","normal",us)}),i.update=t=>{let e=i.begin(),n=Math.max(-1e3,t.altFt);Nr(e,K,K,n/1e5*360,116,3,"#e8e8e8",0),Nr(e,K,K,n/1e4*360,68,13,"#f4f4f4",14),Nr(e,K,K,n/1e3*360,110,7,"#f4f4f4",20),vc(e,K,K),i.end()},i}function Au(i){return 270+Lt(i/2e3,-1,1)*170}function uv(){let i=new Be(ke,ke,.086,.086,{round:!0});return i.bakeStatic(t=>{Fr(t,ke);for(let e=-2e3;e<=2e3;e+=100)qn(t,K,K,e%500?108:96,120,Au(e),e%500?2:4);for(let e of[0,5,10,15,20])for(let n of e?[-1,1]:[1]){let[s,r]=Hs(K,K,80,Au(n*e*100));Se(t,String(e),s,r,22)}Se(t,"UP",K-46,K-24,13,"#ddd"),Se(t,"DOWN",K-46,K+26,13,"#ddd"),Se(t,"VERTICAL SPEED",K+18,K-22,10,"#ccc"),Se(t,"100 FT/MIN",K+22,K+22,10,"#ccc")}),i.update=t=>{let e=i.begin();Nr(e,K,K,Au(t.vsLag),112,9),vc(e,K,K),i.end()},i}function dv(){let i=new Be(ke,ke,.086,.086,{round:!0,emissive:.6}),t=3.2;return i.update=e=>{let n=i.ctx;n.clearRect(0,0,ke,ke),n.save(),n.beginPath(),n.arc(K,K,K,0,Math.PI*2),n.clip(),n.translate(K,K),n.rotate(-e.roll*Math.PI/180);let s=Lt(e.pitch,-40,40)*t;n.fillStyle="#3d8fd9",n.fillRect(-300,-600+s,600,600),n.fillStyle="#8c5a2e",n.fillRect(-300,s,600,600),n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.moveTo(-300,s),n.lineTo(300,s),n.stroke(),n.lineWidth=2;for(let r=-30;r<=30;r+=5){if(!r)continue;let a=s-r*t,o=r%10?16:32;n.beginPath(),n.moveTo(-o,a),n.lineTo(o,a),n.stroke(),r%10||(Se(n,String(Math.abs(r)),-o-14,a,13),Se(n,String(Math.abs(r)),o+14,a,13))}n.fillStyle="#f5f5f5",n.beginPath(),n.moveTo(0,-96),n.lineTo(-9,-80),n.lineTo(9,-80),n.closePath(),n.fill(),n.restore(),n.strokeStyle="#111",n.lineWidth=26,n.beginPath(),n.arc(K,K,K-13,0,Math.PI*2),n.stroke();for(let r of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){let a=r===0||Math.abs(r)===30||Math.abs(r)===60;qn(n,K,K,a?102:108,124,r,a?4:2.5,r===0?"#f39c12":"#fff")}n.strokeStyle="#f39c12",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(K-62,K),n.lineTo(K-22,K),n.lineTo(K-12,K+10),n.stroke(),n.beginPath(),n.moveTo(K+62,K),n.lineTo(K+22,K),n.lineTo(K+12,K+10),n.stroke(),n.fillStyle="#f39c12",n.beginPath(),n.arc(K,K,5,0,Math.PI*2),n.fill(),n.lineCap="butt",i.end()},i}function fv(){let i=new Be(ke,ke,.086,.086,{round:!0}),t=Ru(ke,ke);{let e=t.getContext("2d");Fr(e,ke);let n={0:"N",90:"E",180:"S",270:"W"};for(let s=0;s<360;s+=5)qn(e,K,K,s%10?110:100,122,s,s%10?2:3);for(let s=0;s<360;s+=30){let[r,a]=Hs(K,K,82,s);e.save(),e.translate(r,a),e.rotate(s*Math.PI/180),Se(e,n[s]||String(s/10),0,0,n[s]?26:21,n[s]?"#fff":"#ddd"),e.restore()}}return i.update=e=>{let n=i.ctx;n.save(),n.translate(K,K),n.rotate(-e.hdg*Math.PI/180),n.drawImage(t,-K,-K),n.restore();for(let s of[45,90,135,180,225,270,315])qn(n,K,K,118,127,s,4,"#f39c12");n.fillStyle="#f39c12",n.beginPath(),n.moveTo(K,30),n.lineTo(K-9,12),n.lineTo(K+9,12),n.closePath(),n.fill(),n.fillStyle="#f4f4f4",n.fillRect(K-4,K-40,8,66),n.fillRect(K-38,K-12,76,9),n.fillRect(K-16,K+18,32,7),i.end()},i}function pv(){let i=new Be(ke,ke,.086,.086,{round:!0});return i.bakeStatic(t=>{Fr(t,ke),qn(t,K,K,92,120,270,5),qn(t,K,K,92,120,90,5),qn(t,K,K,92,120,250,5),qn(t,K,K,92,120,110,5),Se(t,"L",52,160,20),Se(t,"R",ke-52,160,20),Se(t,"TURN COORDINATOR",K,46,11,"#ddd"),Se(t,"2 MIN",K,214,12,"#ddd"),Se(t,"NO PITCH INFORMATION",K,232,8,"#aaa","normal"),t.strokeStyle="#ddd",t.lineWidth=26,t.beginPath(),t.arc(K,-40,220,Math.PI/2-.36,Math.PI/2+.36),t.stroke(),t.strokeStyle="#2a2a2a",t.lineWidth=22,t.beginPath(),t.arc(K,-40,220,Math.PI/2-.355,Math.PI/2+.355),t.stroke(),t.strokeStyle="#ddd",t.lineWidth=2;for(let e of[-16,16])t.beginPath(),t.moveTo(K+e,166),t.lineTo(K+e,192),t.stroke()}),i.update=(t,e)=>{let n=i.begin(),s=-e.omega.z*57.3,r=Lt(t.turnRate/3*20+s*.08,-32,32),a=Math.PI/2-Lt(t.ball,-1,1)*.3,o=K+Math.cos(a)*220,c=-40+Math.sin(a)*220;n.fillStyle="#0b0b0b",n.beginPath(),n.arc(o,c,10,0,Math.PI*2),n.fill(),n.fillStyle="#444",n.beginPath(),n.arc(o-3,c-3,3,0,Math.PI*2),n.fill(),n.save(),n.translate(K,K+6),n.rotate(r*Math.PI/180),n.fillStyle="#f4f4f4",n.fillRect(-92,-4,184,8),n.beginPath(),n.arc(0,0,14,0,Math.PI*2),n.fill(),n.fillRect(-3,-30,6,22),n.fillRect(-20,-32,40,5),n.restore(),i.end()},i}function Lr(i){return-125+Lt(i/3500,0,1)*250}function Np(i={green:[2100,2700],red:2700}){let t=new Be(ke,ke,.076,.076,{round:!0});return t.bakeStatic(e=>{Fr(e,ke),_c(e,K,K,112,Lr(i.green[0]),Lr(i.green[1]),10,"#2fb24c"),qn(e,K,K,98,122,Lr(i.red),5,"#e0322b");for(let n=0;n<=3500;n+=100)qn(e,K,K,n%500?110:98,122,Lr(n),n%500?2:3.5);for(let n=0;n<=35;n+=5){let[s,r]=Hs(K,K,76,Lr(n*100));Se(e,String(n),s,r,23)}Se(e,"RPM",K,K-34,15,"#ddd"),Se(e,"x100",K,K+34,12,"#bbb"),e.fillStyle="#000",e.fillRect(K-34,K+52,68,20),Se(e,"1127.4",K,K+62,14,"#eee","normal",us)}),t.update=e=>{let n=t.begin();Nr(n,K,K,Lr(e.rpm),112,9),vc(n,K,K),t.end()},t}function Fp(i=!0){let t=[{key:"fuelL",label:"FUEL L",min:0,max:26.5,green:[5,26.5],unit:"GAL"},{key:"fuelR",label:"FUEL R",min:0,max:26.5,green:[5,26.5],unit:"GAL"},{key:"oilT",label:"OIL \xB0F",min:75,max:250,green:[100,245],unit:""},{key:"oilP",label:"OIL PSI",min:0,max:115,green:[50,90],unit:""}],e=i?t:t.slice(2),n=256,s=20+e.length*52,r=new Be(n,s,.09,.09*s/n),a=96,o=236;return r.bakeStatic(c=>{c.fillStyle="#121314",c.fillRect(0,0,n,s),c.strokeStyle="#555",c.lineWidth=4,c.strokeRect(2,2,n-4,s-4),e.forEach((l,h)=>{let u=34+h*52;c.fillStyle="#ddd",c.font=`bold 18px ${zs}`,c.textAlign="left",c.textBaseline="middle",c.fillText(l.label,12,u),c.fillStyle="#333",c.fillRect(a,u-5,o-a,10);let f=a+(l.green[0]-l.min)/(l.max-l.min)*(o-a),d=a+(l.green[1]-l.min)/(l.max-l.min)*(o-a);c.fillStyle="#2fb24c",c.fillRect(f,u-5,d-f,10),l.key.startsWith("fuel")&&(c.fillStyle="#e0322b",c.fillRect(a,u-5,f-a,10)),c.fillStyle="#ddd";for(let p=0;p<=4;p++)c.fillRect(a+p*(o-a)/4-1,u+6,2,8)})}),r.update=(c,l)=>{let h=r.begin(),u=l.engineRunning,f={fuelL:l.fuel.left,fuelR:l.fuel.right,oilT:u?120+l.rpm/l.spec.engine.maxRpm*80:95,oilP:u?30+Math.min(1,l.rpm/1800)*45:0};e.forEach((d,p)=>{let y=34+p*52,x=a+Lt((f[d.key]-d.min)/(d.max-d.min),0,1)*(o-a);h.fillStyle="#f4f4f4",h.beginPath(),h.moveTo(x,y+2),h.lineTo(x-8,y-16),h.lineTo(x+8,y-16),h.closePath(),h.fill()}),r.end()},r}function Up(i){let n=new Be(512,72,.17,.024,{emissive:.9}),s=[{t:"PARK BRK",col:"#ffb020",on:(a,o)=>o.controls.parkingBrake},{t:"OIL PRESS",col:"#ff3b30",on:(a,o)=>!o.engineRunning},{t:"LOW FUEL",col:"#ffb020",on:(a,o)=>o.fuel.left+o.fuel.right<i.fuel.capacity*.15},{t:"STALL",col:"#ff3b30",on:a=>a.stall}],r="";return n.update=(a,o)=>{let c=s.map(u=>u.on(a,o)),l=c.join();if(l===r)return;r=l;let h=n.ctx;h.fillStyle="#0d0d0d",h.fillRect(0,0,512,72),s.forEach((u,f)=>{let d=6+f*126;h.fillStyle=c[f]?u.col:"#2a2a2a",h.fillRect(d,8,118,56),Se(h,u.t,d+59,72/2+1,22,c[f]?"#111":"#5a5a5a")}),n.end()},n}var Dr={x:.125,y:.08,w:.07,h:.0525,W:128,H:96,row0:16,rowStep:32};function Bp(i){let t=Dr;return t.y+t.h/2-(t.row0+i*t.rowStep)/t.H*t.h}function mv(i){let t=Dr,{W:e,H:n}=t,s=new Be(e,n,t.w,t.h),r=i.flaps.labels,a=i.flaps.positions;return s.update=(o,c)=>{let l=s.ctx;l.fillStyle="#2f3237",l.fillRect(0,0,e,n),r.forEach((f,d)=>{let p=t.row0+d*t.rowStep,y=c.flapIndex===d;y&&(l.fillStyle="#454a52",l.fillRect(2,p-13,e-30,26)),Se(l,f,50,p,17,y?"#ffffff":"#9aa0a8")});let h=0;for(let f=0;f<a.length-1;f++)c.flapsDeg>=a[f]&&(h=f+Math.min(1,(c.flapsDeg-a[f])/(a[f+1]-a[f])));let u=t.row0+h*t.rowStep;l.fillStyle="#f39c12",l.beginPath(),l.moveTo(104,u),l.lineTo(122,u-9),l.lineTo(122,u+9),l.closePath(),l.fill(),s.end()},s}function gv(){let e=new Be(256,320,.17,.2125,{emissive:.7}),n=e.ctx;n.fillStyle="#1b1c1f",n.fillRect(0,0,256,320);let s=(r,a,o,c)=>{n.fillStyle="#2a2c31",n.fillRect(6,r,244,a-6),n.fillStyle="#060807",n.fillRect(16,r+10,224,a-28),Se(n,o,40,r+a-12,10,"#9aa"),c.forEach((l,h)=>Se(n,l,256/2,r+26+h*22,19,"#41ff7a","normal",us))};return s(4,70,"AUDIO",["COM1  MKR  PA"]),s(74,92,"COM 1",["122.800  121.500","NAV 110.50  114.10"]),s(166,70,"ADF",["ADF 0372"]),s(236,80,"XPDR",["7000   ALT"]),e.end(),e.update=()=>{},e}function xv(){let e=new Be(256,96,.06,.0225,{emissive:.6}),n=0,s=0;return e.update=(r,a,o)=>{let c=r.hdg-n;c>180&&(c-=360),c<-180&&(c+=360),s+=(c*6-s*3.2)*o,n=(n+s*o+360)%360;let l=e.ctx;l.fillStyle="#e9e2cf",l.fillRect(0,0,256,96);let h=4;for(let u=-40;u<=40;u++){let f=Math.round(n)+u,d=(f%360+360)%360,p=256/2-(f-n)*h;if(d%5===0&&(l.fillStyle="#222",l.fillRect(p-1,0,2,d%10?14:22)),d%30===0){let y={0:"N",90:"E",180:"S",270:"W"}[d]||String(d/10);Se(l,y,p,56,30,"#1a1a1a")}}l.fillStyle="#d0302a",l.fillRect(256/2-2,0,4,96),e.end()},e}function Pr(i,t){let s=new Be(512,352,.19,.1306,{emissive:.8}),r=9e3,a=0;return s.update=(o,c,l)=>{if(a+=l,a<.1)return;a=0;let h=s.ctx;h.fillStyle="#0a1a2c",h.fillRect(0,0,512,352);let u=512/2,f=352*.66,d=352*.62/r,p=d*(Ai/t.width);h.save(),h.beginPath(),h.rect(0,34,512,286),h.clip(),h.translate(u,f),h.rotate(-o.track*Math.PI/180),h.translate(-(c.pos.x+Oe)*d,-(c.pos.z+Oe)*d),h.imageSmoothingEnabled=!0,h.drawImage(t,0,0,t.width*p,t.height*p);for(let b of i.airports){let v=(b.x+Oe)*d,S=(b.z+Oe)*d;h.save(),h.translate(v,S),h.rotate(o.track*Math.PI/180),h.strokeStyle="#ff4fd8",h.lineWidth=3,h.beginPath(),h.arc(0,0,10,0,Math.PI*2),h.stroke(),Se(h,b.id,0,-22,20,"#ff9bea"),h.restore()}h.restore(),h.strokeStyle="rgba(255,255,255,0.35)",h.lineWidth=1.5,h.beginPath(),h.arc(u,f,r/2*d,Math.PI,2*Math.PI),h.stroke(),Se(h,`${(r/2/1852).toFixed(1)}NM`,u+r/2*d-30,f-10,14,"#ccc","normal"),h.fillStyle="#fff",h.beginPath(),h.moveTo(u,f-16),h.lineTo(u-11,f+10),h.lineTo(u,f+4),h.lineTo(u+11,f+10),h.closePath(),h.fill(),h.fillStyle="#000",h.fillRect(0,0,512,34),h.fillRect(0,320,512,32);let y=(b,v,S,T="#fff",g="left")=>{h.fillStyle=T,h.font=`bold 20px ${us}`,h.textAlign=g,h.textBaseline="middle",h.fillText(b,v,S)};y(`GS ${String(Math.round(o.gs)).padStart(3)}KT`,8,17,"#41ff7a"),y(`TRK ${String(Math.round(o.track)%360).padStart(3,"0")}\xB0`,512/2,17,"#41ff7a","center"),y(`${String(Math.round(o.altFt)).padStart(5)}FT`,504,17,"#41ff7a","right");let x=i.nearestAirport(c.pos.x,c.pos.z),m=x.airport,_=Math.atan2(m.x-c.pos.x,-(m.z-c.pos.z))*180/Math.PI;_<0&&(_+=360),y(`NRST ${m.id} ${(x.dist/1852).toFixed(1)}NM ${String(Math.round(_)%360).padStart(3,"0")}\xB0`,8,336,"#ff9bea"),y(`ELEV ${Math.round(m.elev*3.281)}`,504,336,"#ccc","right"),s.end()},s}function Op(i,t,e){let n=t.split(" "),s=[],r="";for(let a of n){let o=r?r+" "+a:a;i.measureText(o).width>e&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function _v(){let e=new Be(768,540,.22,.1547,{emissive:.95});e.page={header:"",title:"",body:"",footer:"",progress:null,accent:"#3aa0ff"},e.flash=null,e.dirty=!0;let n=0;return e.setPage=s=>{e.page={...e.page,...s},e.dirty=!0},e.showFlash=(s,r=3,a="#ffd34d")=>{e.flash={text:s,until:performance.now()+r*1e3,color:a},e.dirty=!0},e.update=(s,r,a)=>{if(n+=a,e.flash&&performance.now()>e.flash.until&&(e.flash=null,e.dirty=!0),!e.dirty&&n<.5)return;n=0,e.dirty=!1;let o=e.ctx,c=e.page;o.fillStyle="#f4f6f8",o.fillRect(0,0,768,540),o.fillStyle=c.accent,o.fillRect(0,0,768,64),o.fillStyle="#fff",o.font=`bold 30px ${zs}`,o.textAlign="left",o.textBaseline="middle",o.fillText(c.header,22,33),c.progress&&(o.textAlign="right",o.fillText(c.progress,746,33)),o.fillStyle="#1c2733",o.font=`bold 46px ${zs}`,o.textAlign="left",o.textBaseline="top";let l=80;for(let h of Op(o,c.title,728))o.fillText(h,20,l),l+=52;o.fillStyle="#22303e",o.font=`600 39px ${zs}`,l+=6;for(let h of String(c.body).split(`
`))for(let u of Op(o,h,728))l<440&&o.fillText(u,20,l),l+=46;c.footer&&(o.fillStyle="#e3e8ee",o.fillRect(0,478,768,62),o.fillStyle="#4b5b6b",o.font=`28px ${zs}`,o.textBaseline="middle",o.fillText(c.footer,22,509)),e.flash&&(o.fillStyle=e.flash.color,o.fillRect(0,390,768,88),o.fillStyle="#111",o.font=`bold 38px ${zs}`,o.textAlign="center",o.textBaseline="middle",o.fillText(e.flash.text,768/2,434,738)),e.end()},e}var yc=class{constructor(t,e,n,s){this.spec=t,this.list=[],this.cp=e.cockpit,t.panel==="cub"?this.layoutCub(t,n,s):t.panel==="jet"?Ap(this,t,n,s):t.panel==="airbus"?Ip(this,t,n,s):this.layoutC172(t,n,s)}placeRound(t,e,n,s,r=xc){t.mesh.scale.setScalar(2*s/t.meshW),t.mesh.position.set(e,n,r+.002),this.cp.add(t.mesh);let a=new Wt(new wa(s+.001,.0055,6,28),new ue({color:"#1a1b1d"}));return a.position.set(e,n,r+.005),this.cp.add(a),this.list.push(t),t}placeRect(t,e,n,s,r,a=xc,o=!0){if(t.mesh.scale.set(s/t.meshW,r/t.meshH,1),t.mesh.position.set(e,n,a+.01),this.cp.add(t.mesh),o){let c=new Wt(new pe(s+.012,r+.012,.016),new ue({color:"#1a1b1d"}));c.position.set(e,n,a),this.cp.add(c)}return this.list.push(t),t}placeCompass(t,e,n){let s=new Wt(new pe(.075,.05,.06),new ue({color:"#1c1c1c"}));s.position.set(t,e,n-.03),this.cp.add(s);let r=xv();r.mesh.position.set(t,e,n+.0015),this.cp.add(r.mesh),this.list.push(r)}placeEfb(t,e,n=1){this.efb=_v();let s=new dt;s.position.set(...t),s.rotation.set(e[0],e[1],0,"YXZ"),s.scale.setScalar(n),this.cp.add(s);let r=new Wt(new pe(.236,.168,.01),new ue({color:"#2b2e33"}));r.position.z=-.0055,s.add(r),this.efb.mesh.position.z=5e-4,s.add(this.efb.mesh);let a=new Wt(new Ft(.008,.008,.06,6).rotateX(Math.PI/2),new ue({color:"#555"}));a.position.set(0,.03,-.04),s.add(a),this.list.push(this.efb)}layoutC172(t,e,n){let s=this.cp,r=t.vspeeds;this.placeRound(Lp(r,t.asi),-.42,.245,.043),this.placeRound(dv(),-.3,.245,.043),this.placeRound(Dp(),-.18,.245,.043),this.placeRound(pv(),-.42,.135,.043),this.placeRound(fv(),-.3,.135,.043),this.placeRound(uv(),-.18,.135,.043),this.placeRound(Np(t.engine.tach),-.065,.245,.038),this.placeRect(Fp(!0),-.065,.135,.09,.08),this.placeRect(Up(t),-.3,.314,.17,.024),this.gps=this.placeRect(Pr(e,n),.125,.205,.19,.1306),this.placeRect(gv(),.385,.19,.17,.2125),this.placeRect(mv(t),Dr.x,Dr.y,Dr.w,Dr.h);let a=new ue({color:"#d8d8d8"}),o=new ue({color:"#c0392b"});for(let l=0;l<7;l++){let h=new Wt(new pe(.016,.03,.014),l<2?o:a);h.position.set(-.52+l*.026,.02,xc+.006),s.add(h)}let c=new Wt(new Ft(.016,.016,.012,12).rotateX(Math.PI/2),new ue({color:"#888"}));c.position.set(-.5,-.05,xc+.006),s.add(c),this.placeCompass(0,.405,-.49),this.placeEfb([-.4,.462,-.43],[-.22,.32])}layoutCub(t,e,n){let s=this.cp,r=-.45,a=t.vspeeds;this.placeRound(Lp(a,t.asi),-.18,.255,.035,r),this.placeRound(Dp(),-.06,.255,.035,r),this.placeRound(Np(t.engine.tach),.06,.255,.035,r),this.placeRect(Fp(!1),.19,.255,.08,.0388,r),this.placeRect(Up(t),0,.178,.17,.024,r);let o=new Wt(new Ft(.013,.013,.012,12).rotateX(Math.PI/2),new ue({color:"#888"}));o.position.set(-.25,.18,r+.006),s.add(o);let c=new Wt(new Ft(.009,.009,.02,10).rotateX(Math.PI/2),new ue({color:"#d8d8d8"}));c.position.set(.25,.18,r+.01),s.add(c),this.placeCompass(0,.383,-.47);let l=new dt;l.position.set(.2,.42,-.5),l.rotation.set(-.13,-.29,0,"YXZ"),s.add(l);let h=Pr(e,n);h.mesh.scale.setScalar(.55),h.mesh.position.z=5e-4,l.add(h.mesh);let u=new Wt(new pe(.118,.085,.024),new ue({color:"#2a2c30"}));u.position.z=-.0125,l.add(u);let f=new Wt(new Ft(.007,.007,.07,6),new ue({color:"#333"}));f.position.set(0,-.06,-.02),l.add(f),this.list.push(h),this.gps=h,this.placeEfb([-.24,.63,-.5],[.15,.36],.8)}update(t,e){let n=t.state;for(let s of this.list)s.update(n,t,e)}};var Pu=new Map;function fs(i){return Pu.has(i)||Pu.set(i,new ue({color:i,flatShading:!0})),Pu.get(i)}var te=new ue({color:"#ffffff",vertexColors:!0,flatShading:!0});function xt(i,t,e,n=0,s=0,r=0,a=0,o=0,c=0){let l=new Wt(t,typeof e=="string"?fs(e):e);return l.position.set(n,s,r),l.rotation.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function at(i,t,e,n,s,r,a,o,c=0,l=0,h=0){return xt(i,new pe(t,e,n),s,r,a,o,c,l,h)}function we(i,t,e,n,s,r){let{matrix:a,len:o}=fp(new L(...t),new L(...e)),c=new Wt(new pe(n,o,s),typeof r=="string"?fs(r):r);return c.applyMatrix4(a),c.castShadow=c.receiveShadow=!0,i.add(c),c}function Ur(i,t){let e=[[i.x0,i.y0,i.z],[i.x1,i.y0,i.z],[i.x1,i.y1,i.z],[i.x0,i.y1,i.z],[t.x0,t.y0,t.z],[t.x1,t.y0,t.z],[t.x1,t.y1,t.z],[t.x0,t.y1,t.z]],n=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]],s=[];for(let[a,o,c,l]of n)s.push(...e[a],...e[o],...e[c],...e[a],...e[c],...e[l]);let r=new He;return r.setAttribute("position",new he(s,3)),r.computeVertexNormals(),r}function Ln(i,t,e=[]){let n=a=>a.map(([o,c])=>new vt(-o,c)),s=new pr(n(i));for(let a of e)s.holes.push(new As(n(a)));let r=new ba(s,{depth:t,bevelEnabled:!1});return r.rotateY(Math.PI/2),r}var Pi=[new L,new L,new L],kp=new L,zp=new L,Iu=new L,Hp=new L,Gp=new L;function yv(i){let t=new L;for(let e of i)t.x+=e[0],t.y+=e[1],t.z+=e[2];return t.divideScalar(i.length)}function Lu(i,t,e,n,s){Pi[0].set(...t),Pi[1].set(...e),Pi[2].set(...n),kp.subVectors(Pi[1],Pi[0]),zp.subVectors(Pi[2],Pi[0]),Iu.crossVectors(kp,zp),!(Iu.lengthSq()<1e-14)&&(Hp.copy(Pi[0]).add(Pi[1]).add(Pi[2]).divideScalar(3),Iu.dot(Hp.sub(s))<0?i.push(...t,...n,...e):i.push(...t,...e,...n))}function ps(i,{closed:t=!0,capStart:e=!1,capEnd:n=!1}={}){let s=[],r=i.map(yv);for(let c=0;c<i.length-1;c++){let l=i[c],h=i[c+1],u=r[c],f=r[c+1],d=l.length,p=t?d:d-1;for(let y=0;y<p;y++){let x=(y+1)%d;Lu(s,l[y],l[x],h[x],Gp.copy(u).multiplyScalar(2/3).addScaledVector(f,1/3)),Lu(s,l[y],h[x],h[y],Gp.copy(u).multiplyScalar(1/3).addScaledVector(f,2/3))}}let a=(c,l,h)=>{let u=l.clone().addScaledVector(h.clone().sub(l),.5),f=[l.x,l.y,l.z];for(let d=0;d<c.length;d++){let p=(d+1)%c.length;if(!t&&p===0)break;Lu(s,f,c[d],c[p],u)}};e&&a(i[0],r[0],r[1]),n&&a(i[i.length-1],r[i.length-1],r[i.length-2]);let o=new He;return o.setAttribute("position",new he(s,3)),o.computeVertexNormals(),o}function Mc(i,t){let e=i.map(([s,r])=>[s,r,t]),n=i.slice(1,-1).reverse().map(([s,r])=>[-s,r,t]);return e.concat(n)}function Vp(i,t){let e=i.map(([s,r])=>[-s,r,t]),n=i.slice(0,-1).reverse().map(([s,r])=>[s,r,t]);return e.concat(n)}var vv=[[0,0],[.4,.5],[1,0],[.4,-.5]],Gs=[[0,.5],[1,0],[0,-.5]];function wn(i,t,e,n=vv,s=[!0,!0]){let r=a=>n.map(([o,c])=>i(a.s,a.le+(a.te-a.le)*o,c*a.t));return ps([r(t),r(e)],{capStart:s[0],capEnd:s[1]})}function ms(i,t,e,n,s){let r=new L(...n),a=new L(...s),o=new dt;o.position.copy(r),o.quaternion.setFromUnitVectors(new L(1,0,0),a.clone().sub(r).normalize()),i.add(o);let c=new dt;o.add(c),t.translate(-r.x,-r.y,-r.z),t.applyQuaternion(o.quaternion.clone().invert());let l=new Wt(t,e);return l.castShadow=l.receiveShadow=!0,c.add(l),c}function Yn(i,t,e,n,s,r,a,o,c=10){let l=new dt;return l.position.set(n,s,r),i.add(l),xt(l,new Ft(t,t,e,c).rotateZ(Math.PI/2),a),xt(l,new Ft(t*.45,t*.45,e+.01,8).rotateZ(Math.PI/2),o),at(l,e+.024,t*1.5,t*.22,o,0,0,0),l}function Sc(i){let t=i.pilot||{},e=t.suit||"#3f6fa8",n="#e0b48f",s=t.helmet||"#3a2a20",r=new dt;r.position.set(...i.eye);let a=new dt;if(a.position.set(0,-.06,.06),r.add(a),xt(a,new jn(.105,1),n,0,.04,0),xt(a,new jn(.118,1).translate(0,.07,.03).scale(1,.85,1),s),t.visor)xt(a,new pe(.17,.07,.06),t.visor,0,.06,-.09);else for(let o of[-1,1])xt(a,new Ft(.05,.05,.05,8).rotateZ(Math.PI/2),"#1d1d1d",o*.11,.03,.01);at(r,.08,.1,.08,n,0,-.17,.08),at(r,.38,.5,.24,e,0,-.45,.14);for(let o of[-1,1])at(r,.14,.14,.44,e,o*.1,-.72,-.1),at(r,.12,.4,.12,e,o*.1,-.92,-.32),at(r,.12,.08,.2,"#2a2a2a",o*.1,-1.1,-.36),we(r,[o*.22,-.28,.12],[o*.24,-.52,-.08],.09,.09,e),we(r,[o*.24,-.52,-.08],[o*.15,-.48,-.34],.08,.08,e),xt(r,new jn(.045,0),t.gloves||n,o*.14,-.48,-.37);return r.userData.head=a,r.visible=!1,r}var Wp={};function Mv(i){return Wp[i]||(Wp[i]=new Ze({color:i,fog:!1}))}function Xp(i,t,e){let n=i.lights;if(!n)return()=>{};let s=new Ea(.055,0),r=(l,h,u=t,f=1)=>{let d=new Wt(s,Mv(h));return d.position.set(...l),d.scale.setScalar(f),u.add(d),d};r(n.left,"#ff2a2a"),r(n.right,"#2aff5a"),n.tail&&r(n.tail,"#ffffff",n.tailOnRudder?e.rudder:t);let a=[];if(n.strobes!==!1)for(let l of[n.left,n.right])a.push(r([l[0],l[1],l[2]+.12],"#ffffff",t,.9));let o=n.beacon?r(n.beacon,"#ff3020",t,1.2):null,c=0;for(let l of a)l.visible=!1;return l=>{c+=l;let h=c%1.1,u=h<.06||h>.16&&h<.22;for(let f of a)f.visible=u;o&&(o.visible=c%1.4<.35)}}var Du=1/240,Zn=Math.PI/180,qp=new ie,qi=new L,Yp=new L,Nu=new L,bc=new L,Sv={};function Fu(i,t,e,n){let s=t-i,r=e*n;return Math.abs(s)<=r?t:i+Math.sign(s)*r}var Ec=class{constructor(t,e,n,s){this.spec=n,this.world=e;let{root:r,parts:a}=n.build({interior:!0});this.model=r,this.parts=a,t.add(r),this.fm=new pc(n,e),this.panel=new yc(n,a,e,s),this.head=new Re,this.head.position.set(...n.eye),this.head.rotation.order="YXZ",r.add(this.head),this.look={yaw:0,pitch:-9*Zn},this.acc=0,this.shake=0,this.headOffset=new L,this.propAngle=0,this.input={elevator:0,aileron:0,rudder:0},this.view="cockpit",this.chase={yaw:0,pitch:10*Zn,dist:1,q:new Ve,ready:!1},this.pilot=Sc(n),r.add(this.pilot),this.updateLights=Xp(n,r,a)}setView(t){this.view=t,this.pilot.visible=t==="chase",this.panel.hudMesh&&(this.panel.hudMesh.visible=t!=="chase"),this.chase.ready=!1}dispose(t){t.remove(this.model),this.model.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;n&&n.map&&n.map.dispose()})}resetView(){this.look.yaw=0,this.look.pitch=-9*Zn,this.wheelZoom=0,this.chase.yaw=0,this.chase.pitch=10*Zn,this.chase.dist=1}handleInput(t,e,n){let s=this.fm,r=s.controls,a=n.controlSens||1,o=(y,x)=>(t.key(y)?1:0)-(t.key(x)?1:0),c=o("KeyS","KeyW"),l=o("KeyD","KeyA"),h=o("KeyE","KeyQ"),u=(y,x,m,_)=>Fu(y,x,(x===0||Math.sign(x)!==Math.sign(y)?_:m)*a,e);this.input.elevator=u(this.input.elevator,c,s.maneuver?3:1,s.maneuver?8:3),this.input.aileron=u(this.input.aileron,l,s.maneuver?4:2.2,s.maneuver?8:3.5),this.input.rudder=u(this.input.rudder,h,s.maneuver?4:2,s.maneuver?8:3);let f=s.state.iasKt||0,d=s.spec.fbw&&s.assist||s.maneuver?1:1-.4*Lt((f-70)/60,0,1),p=this.input.elevator;r.elevator=(.35*p+.65*p*Math.abs(p))*d,r.aileron=this.input.aileron*d,r.rudder=this.input.rudder,t.key("Space")&&(r.throttle=Math.min(1,r.throttle+.5*e)),t.shift()&&(r.throttle=Math.max(0,r.throttle-.5*e)),t.key("ArrowUp")&&(r.trim=Math.max(-.5,r.trim-.18*e)),t.key("ArrowDown")&&(r.trim=Math.min(.5,r.trim+.18*e)),r.brake=t.key("KeyB")?1:0}stepPhysics(t){this.acc+=t;let e=0;for(;this.acc>=Du&&e<16;)this.fm.step(Du),this.acc-=Du,e++;e>=16&&(this.acc=0),this.fm.updateState(t)}updateVisuals(t,e,n,s,r,a=!0){let o=this.fm,c=this.parts,l=o.controls;if(this.model.position.copy(o.pos),this.model.quaternion.copy(o.quat),c.aileronL.rotation.x=l.aileron*.35,c.aileronR.rotation.x=-l.aileron*.35,c.flapL){let m=o.flapsDeg*Zn;c.flapL.rotation.x=m,c.flapR.rotation.x=m}if(c.elevator.rotation.x=-Lt(l.elevator+l.trim*.4,-1,1)*.4,c.rudder.rotation.y=l.rudder*.4,c.tailWheel&&(c.tailWheel.rotation.y=l.rudder*.4),c.animate&&c.animate(o,l,t),c.wheels)for(let m of c.wheels){let _=o.wheels.find(b=>b.name===m.name);_&&(m.y0===void 0&&(m.y0=m.group.position.y),_.contact||(_.spin*=Math.max(0,1-t*.6)),m.group.rotation.x-=_.spin/m.r*t,m.group.position.y=m.y0+Math.min(_.compression||0,.18))}if(this.updateLights(t),this.pilot.visible){let m=this.pilot.userData.head;m.rotation.y=Fu(m.rotation.y,-l.aileron*.35-l.rudder*.2,1.5,t),m.rotation.x=Fu(m.rotation.x,l.elevator*.12,1,t)}if(c.prop){this.propAngle+=o.rpm/60*Math.PI*2*t*(o.rpm>900?.137:1),c.prop.rotation.z=this.propAngle;let m=Lt((o.rpm-500)/900,0,1);c.propDisc.material.opacity=m*(this.view==="chase"?.3:.035),c.prop.visible=m<.6}if(this.view==="chase"){this.updateChase(t,e,n,s,r,a);return}if(a&&e.parent!==this.head&&(this.head.add(e),e.position.set(0,0,0),e.quaternion.identity()),n){let[m,_,b]=n.takeMouse(),v=.0022*(s.mouseSens||1)*(r?.5:1);this.look.yaw=Lt(this.look.yaw-m*v,-160*Zn,160*Zn),this.look.pitch=Lt(this.look.pitch-_*v*(s.invertY?-1:1),-75*Zn,70*Zn),this.wheelZoom=Lt((this.wheelZoom||0)-b*.1,0,1),n.key("ArrowLeft")&&(this.look.yaw=Math.min(160*Zn,this.look.yaw+1.6*t)),n.key("ArrowRight")&&(this.look.yaw=Math.max(-160*Zn,this.look.yaw-1.6*t))}let h=o.state,u=(h.gLoad||1)-1,f=h.onGround?Math.min(1,h.groundSpeedMs/25)*(h.surface==="asphalt"?.25:1):0,d=performance.now()*.001,p=6e-4*(o.rpm/2700)+f*.004+this.shake*.03;this.headOffset.set(Math.sin(d*47)*p,Lt(-u*.012,-.03,.03)+Math.sin(d*61+1)*p,0),this.shake=Math.max(0,this.shake-t*.6),this.head.position.set(this.spec.eye[0]+this.headOffset.x,this.spec.eye[1]+this.headOffset.y,this.spec.eye[2]),this.head.rotation.set(this.look.pitch,this.look.yaw,0);let y=s.fov||62,x=r?y*.45:y*(1-(this.wheelZoom||0)*.5);Math.abs(e.fov-x)>.05&&(e.fov+=(x-e.fov)*Math.min(1,t*10),e.updateProjectionMatrix()),this.panel.update(o,t)}updateChase(t,e,n,s,r,a){let o=this.fm,c=this.chase;if(n){let[m,_,b]=n.takeMouse(),v=.0028*(s.mouseSens||1);c.yaw-=m*v,c.yaw=Math.atan2(Math.sin(c.yaw),Math.cos(c.yaw)),c.pitch=Lt(c.pitch+_*v*(s.invertY?-1:1),-60*Zn,80*Zn),c.dist=Lt(c.dist*(1+b*.12),.45,3.5),n.key("ArrowLeft")&&(c.yaw+=1.6*t),n.key("ArrowRight")&&(c.yaw-=1.6*t)}if(!a)return;e.parent!==this.model.parent&&this.model.parent.add(e),c.ready?c.q.slerp(o.quat,1-Math.exp(-t*3.5)):(c.q.copy(o.quat),c.ready=!0);let l=Math.max((this.spec.chaseDist||14)*c.dist,this.spec.aero.b*.85);bc.set(Math.sin(c.yaw)*Math.cos(c.pitch),Math.sin(c.pitch),Math.cos(c.yaw)*Math.cos(c.pitch)).multiplyScalar(l),bc.y+=l*.08,bc.applyQuaternion(c.q),qi.copy(o.pos).add(bc),Yp.set(0,l*.08,0).applyQuaternion(c.q).add(o.pos);let h=this.world.groundAt(qi.x,qi.z,Sv).h+1.2;qi.y<h&&(qi.y=h),Nu.set(0,1,0).applyQuaternion(c.q),Nu.lerp(Re.DEFAULT_UP,.35).normalize();let u=o.state,f=u.onGround?Math.min(1,u.groundSpeedMs/25)*(u.surface==="asphalt"?.25:1):0,d=performance.now()*.001,p=f*.03+this.shake*.15;this.shake=Math.max(0,this.shake-t*.6),qi.x+=Math.sin(d*37)*p,qi.y+=Math.sin(d*53+1)*p,e.position.copy(qi),qp.lookAt(qi,Yp,Nu),e.quaternion.setFromRotationMatrix(qp);let y=s.fov||62,x=r?y*.45:y;Math.abs(e.fov-x)>.05&&(e.fov+=(x-e.fov)*Math.min(1,t*10),e.updateProjectionMatrix()),this.panel.update(o,t)}};var Vs=Math.PI/180,Zp={id:"c172",name:"Cessna 172 Skyhawk",build:i=>$p(i),panel:"c172",mass:1050,inertia:[1825,2667,1285],maneuver:{q:60*Vs,p:160*Vs,r:80*Vs,authority:1.4,minAcc:3},eye:[-.27,.62,.32],chaseDist:13,lights:{left:[-5.5,.98,.3],right:[5.5,.98,.3],tail:[0,.34,.44],tailOnRudder:!0,beacon:[0,2,5.2]},aero:{S:16.2,b:11,c:1.49,CL0:.28,CLa:4.9,CLflap:.72,alphaStall:15.5*Vs,alphaStallNeg:12*Vs,flapStallReduce:2*Vs,CD0:.031,CDflap:.07,k:.054,CDgear:0,CYb:-.45,CYdr:.1,Clb:-.09,Clda:.042,Clp:-.47,Clr:.1,Cm0:.035,Cma:-.95,Cmde:.3,Cmq:-14,Cmflap:-.115,Cnb:.1,Cnda:0,Cndr:.016,Cnr:-.12,Cnp:-.01,stallWingDrop:.012,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2},engine:{maxPower:112e3,idleRpm:650,staticRpm:2300,maxRpm:2750,rpmPerMs:7,staticThrustPerWatt:.022,propEfficiency:.8,windmillDrag:3,slipstream:.12,pFactor:.04},fuel:{capacity:53},flaps:{positions:[0,10,30],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:6},gear:{retractable:!1,restHeight:1.18,maxImpact:4.3,maxCompression:.4,wheels:[{name:"nose",pos:[0,-1.25,-1.75],k:32e3,c:3200,steer:12*Vs,brake:!1},{name:"left",main:!0,pos:[-1.25,-1.25,.45],k:56e3,c:5600,brake:!0},{name:"right",main:!0,pos:[1.25,-1.25,.45],k:56e3,c:5600,brake:!0}]},crashPoints:[{pos:[-5.45,.98,.3],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[5.45,.98,.3],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[0,-1.1,-2.3],label:"Propeller hat den Boden ber\xFChrt"},{pos:[0,-.62,-1.1],label:"Bauchlandung"},{pos:[0,-.62,.9],label:"Bauchlandung"},{pos:[0,.05,4.9],label:"Heck aufgesetzt",skid:!0}],vspeeds:{vs0:40,vs1:48,vr:55,vx:62,vy:74,vfe:85,vno:129,vne:163}},Dt={white:"#f4f3ee",stripe:"#c4473a",stripe2:"#2f5d8a",interior:"#cdc4b3",interiorDark:"#8f8778",panel:"#3a3d43",glare:"#24262a",seat:"#56707e",carpet:"#4d4946",metal:"#a9aeb4",tire:"#222222",prop:"#2b2b2b",chrome:"#c9cdd2",black:"#151515",red:"#c0392b"};function $p({interior:i=!0,livery:t=0}={}){let e=new dt;e.name="c172";let n={},s=[Dt.stripe,"#2f6db0","#2e8b57","#d38a1c"][t%4],r=[[-.62,-.55],[1.3,-.55],[1.3,.9],[-.1,.9],[-.62,.38]],a=[[-.36,.14],[.6,.14],[.6,.8],[-.06,.8],[-.36,.5]],o=[[.72,.14],[1.18,.14],[1.18,.76],[.72,.8]];for(let S of[-1,1]){let T=Ln(r,.04,[a,o]);T.translate(S<0?-.6:.56,0,0);let g=S<0?1:-1,M=be(T,E=>E.x*g>.5?Dt.interior:E.x*g<-.5?Dt.white:Dt.interiorDark);xt(e,M,te),at(e,.01,.09,1.92,s,S*.605,-.02,.34),at(e,.01,.025,1.92,Dt.stripe2,S*.605,-.1,.34),i&&(at(e,.07,.05,.5,Dt.interiorDark,S*.53,.06,.35),at(e,.03,.02,.12,Dt.chrome,S*.545,.2,.02))}xt(e,be(new pe(1.16,.17,1.92).translate(0,-.535,.34),S=>S.y>.5?Dt.carpet:Dt.white),te),xt(e,be(new pe(1.24,.06,1.36).translate(0,.89,.62),S=>S.y<-.5?Dt.interior:Dt.white),te),at(e,1.24,.05,.08,Dt.white,0,.885,-.1);for(let S of[-1,1])we(e,[S*.588,.36,-.63],[S*.588,.9,-.09],.046,.04,Dt.interior);let c=Ur({z:-.62,x0:-.58,x1:.58,y0:-.6,y1:.37},{z:-2.2,x0:-.34,x1:.34,y0:-.42,y1:.12});xt(e,be(c,S=>S.z>.9?Dt.interiorDark:Dt.white),te),at(e,.18,.08,.05,Dt.black,-.16,-.32,-2.215),at(e,.18,.08,.05,Dt.black,.16,-.32,-2.215),xt(e,new Ft(.03,.03,.25,6),Dt.metal,.2,-.47,-1.6,0,0,0);let l=new dt;l.position.set(0,-.15,-2.27),e.add(l),xt(l,new an(.17,.32,8).rotateX(-Math.PI/2),Dt.white,0,0,-.16);let h=new dt;l.add(h);for(let S of[-1,1]){let T=xt(h,new pe(.1,.82,.025),Dt.prop,0,S*.52,-.05,0,S*.25,0);xt(h,new pe(.104,.1,.027),Dt.red,0,S*.88,-.05,0,S*.25,0)}n.prop=h;let u=new Ze({color:"#202020",transparent:!0,opacity:0,depthWrite:!1,side:Ye}),f=new Wt(new Gi(.17,.95,32,1),u);f.position.z=-.06,f.renderOrder=10,f.userData.noBake=!0,l.add(f),n.propDisc=f;let d=Ur({z:5,x0:-.09,x1:.09,y0:.08,y1:.42},{z:1.3,x0:-.6,x1:.6,y0:-.62,y1:.92});xt(e,be(d,S=>S.z<-.9?Dt.interiorDark:Dt.white),te),at(e,.008,.07,2.5,s,-.426,.06,2.6,-.06,.137,0),at(e,.008,.07,2.5,s,.426,.06,2.6,-.06,-.137,0),xt(e,Pn(Ln([[3.9,.4],[5,.4],[5,1.95],[4.72,1.95]],.07).translate(-.035,0,0),Dt.white),te);let p=new dt;p.position.set(0,0,5),e.add(p),xt(p,Pn(Ln([[0,.2],[.42,.32],[.36,1.95],[0,1.95]],.06).translate(-.03,0,0),s),te),n.rudder=p,at(e,3.4,.06,.62,Dt.white,0,.3,4.64);let y=new dt;y.position.set(0,.3,4.95),e.add(y),at(y,3.3,.045,.36,Dt.white,0,0,.18),n.elevator=y;let m=Ln([[-.47,.99],[-.4,1.04],[-.2,1.08],[.3,1.075],[.72,1.02],[.72,.945],[.2,.932],[-.3,.932],[-.44,.95]],11).translate(-5.5,0,0);xt(e,Pn(m,Dt.white),te);for(let S of[-1,1])at(e,.1,.18,1.22,s,S*5.53,1,.13);let _=[[0,1.02-.98],[.34,.978-.98],[0,.945-.98]],b=(S,T,g)=>{let M=new dt;return M.position.set(0,.98,.72),xt(M,Pn(Ln(_,T-S).translate(S,0,0),g),te),e.add(M),M};n.flapL=b(-2.95,-.63,Dt.white),n.flapR=b(.63,2.95,Dt.white),n.aileronL=b(-5.3,-2.97,Dt.white),n.aileronR=b(2.97,5.3,Dt.white);for(let S of[-1,1])we(e,[S*.63,-.42,.28],[S*2.6,.935,.12],.035,.1,Dt.white);at(e,.08,.02,.06,Dt.metal,-.9,1.085,-.05),at(e,.08,.02,.06,Dt.metal,.9,1.085,-.05);for(let S of[-1,1])we(e,[S*.5,-.6,.45],[S*1.2,-1,.45],.05,.09,Dt.metal),n.wheels=n.wheels||[],n.wheels.push({name:S<0?"left":"right",r:.25,group:Yn(e,.25,.14,S*1.25,-1,.45,Dt.tire,Dt.metal)}),xt(e,new li(1,8,5),(s===Dt.stripe,Dt.white),S*1.25,-.93,.42).scale.set(.12,.2,.55);return xt(e,new Ft(.04,.04,.6,6),Dt.chrome,0,-.78,-1.75),n.wheels.push({name:"nose",r:.2,group:Yn(e,.2,.12,0,-1.05,-1.75,Dt.tire,Dt.metal)}),xt(e,new li(1,8,5),Dt.white,0,-.98,-1.77).scale.set(.1,.17,.42),i&&bv(e,n),e.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),{root:e,parts:n}}function bv(i,t){let e=new dt;e.name="cockpit",e.userData.noBake=!0,i.add(e),at(e,1.11,.455,.12,Dt.panel,0,.1075,-.46),at(e,1.11,.043,.245,Dt.glare,0,.3565,-.4925),at(e,.14,.33,.24,Dt.panel,0,-.285,-.4);for(let c of[-.27,.27])at(e,.46,.1,.5,Dt.seat,c,-.2,.42),at(e,.46,.7,.1,Dt.seat,c,.17,.72,.18,0,0),at(e,.3,.16,.08,Dt.seat,c,.6,.8,.18,0,0),at(e,.3,.26,.4,Dt.interiorDark,c,-.37,.42);at(e,1,.12,.4,Dt.seat,0,-.22,1.08),at(e,1,.6,.09,Dt.seat,0,.12,1.22,.1,0,0);for(let c of[-.28,.28])at(e,.32,.012,.15,Dt.interiorDark,c,.852,-.02,.25,0,0);let n=new Wt(new on(1.2,.74),new Ze({color:"#cfe8ff",transparent:!0,opacity:.06,depthWrite:!1,side:Ye}));n.position.set(0,.635,-.36),n.rotation.x=Math.PI/4-.01,n.renderOrder=5,e.add(n),t.yokes=[];for(let c of[-.27,.27]){let l=new dt;l.position.set(c,.03,-.22),e.add(l),xt(l,new Ft(.016,.016,.36,8).rotateX(Math.PI/2),Dt.chrome,0,0,-.18);let h=new dt;l.add(h),at(h,.08,.05,.04,Dt.black,0,0,0),at(h,.3,.028,.035,Dt.black,0,-.01,.005);for(let u of[-1,1])at(h,.034,.12,.04,Dt.black,u*.15,.04,.005,0,0,-u*.12);at(h,.05,.03,.005,Dt.chrome,0,.005,.0225),t.yokes.push({group:l,head:h})}let s=new dt;s.position.set(-.03,-.04,-.4),e.add(s),xt(s,new Ft(.005,.005,.1,6).rotateX(Math.PI/2),Dt.chrome,0,0,0),xt(s,new Ft(.02,.02,.028,10).rotateX(Math.PI/2),Dt.black,0,0,.05),t.throttle=s;let r=new dt;r.position.set(.06,-.04,-.4),e.add(r),xt(r,new Ft(.005,.005,.03,6).rotateX(Math.PI/2),Dt.chrome,0,0,0),xt(r,new Ft(.017,.017,.024,10).rotateX(Math.PI/2),Dt.red,0,0,.022);let a=new dt;a.position.set(.018,.0975,-.395),e.add(a),at(a,.012,.012,.04,Dt.chrome,0,0,.02),at(a,.045,.022,.016,"#f0f0f0",0,0,.045),t.flapLever=a;let o=new dt;o.position.set(-.08,-.25,-.33),e.add(o),xt(o,new Ft(.075,.075,.018,14).rotateZ(Math.PI/2),Dt.black,0,0,0),at(o,.02,.012,.012,"#f0f0f0",0,.07,0),t.trimWheel=o,t.pedals=[];for(let[c,l]of[[-.37,-1],[-.17,1],[.17,-1],[.37,1]]){let h=new dt;h.position.set(c,-.36,-.56),e.add(h),at(h,.08,.13,.02,Dt.metal,0,0,0,-.5,0,0),xt(h,new Ft(.008,.008,.12,6),Dt.metal,0,-.08,-.03,.4,0,0),t.pedals.push({group:h,side:l,z0:-.56})}at(e,.1,.01,.1,Dt.black,0,-.445,-.18),at(e,.02,.02,.08,Dt.red,0,-.43,-.18),t.cockpit=e,t.animate=(c,l)=>{for(let h of t.yokes)h.group.position.z=-.22+l.elevator*.06,h.head.rotation.z=-l.aileron*.7;t.throttle.position.z=-.44+(1-l.throttle)*.06;for(let h of t.pedals)h.group.position.z=h.z0-l.rudder*h.side*.04;t.flapLever.position.y=Bp(c.flapIndex),t.trimWheel.rotation.x=l.trim*8}}function Kp(i=0){let{root:t,parts:e}=$p({interior:!1,livery:i});return e.propDisc.visible=!1,t}var Or=Math.PI/180,Jp={id:"cub",name:"Piper J-3 Cub",build:i=>Qp(i),panel:"cub",mass:500,inertia:[950,1450,820],maneuver:{q:70*Or,p:180*Or,r:90*Or,authority:1.4,minAcc:3.5},eye:[0,.5,.14],chaseDist:12,pilot:{suit:"#8a5a3a",helmet:"#5a3e26"},lights:{left:[-5.52,.985,.35],right:[5.52,.985,.35],tail:[0,.7,.43],tailOnRudder:!0,strobes:!1},aero:{S:16.6,b:10.74,c:1.6,CL0:.32,CLa:4.6,CLflap:0,alphaStall:15*Or,alphaStallNeg:12*Or,flapStallReduce:0,CD0:.05,CDflap:0,k:.058,CDgear:0,CYb:-.4,CYdr:.11,Clb:-.08,Clda:.036,Clp:-.45,Clr:.1,Cm0:.04,Cma:-.85,Cmde:.32,Cmq:-13,Cmflap:0,Cnb:.09,Cnda:0,Cndr:.018,Cnr:-.11,Cnp:-.01,stallWingDrop:.008,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2},engine:{maxPower:48500,idleRpm:550,staticRpm:2150,maxRpm:2350,rpmPerMs:4,staticThrustPerWatt:.023,propEfficiency:.74,windmillDrag:1.5,slipstream:.1,pFactor:.03,gphIdle:.8,gphRange:3.8,tach:{green:[1900,2300],red:2350}},fuel:{capacity:12},takeoffTrim:.2,flaps:{positions:[0],labels:["\u2014"],speedDegPerSec:1,none:!0},gear:{retractable:!1,tailwheel:!0,groundPitchDeg:12.2,maxImpact:3.6,maxCompression:.3,wheels:[{name:"left",main:!0,pos:[-.9,-1.15,-.55],k:26e3,c:2600,brake:!0},{name:"right",main:!0,pos:[.9,-1.15,-.55],k:26e3,c:2600,brake:!0},{name:"tail",pos:[0,-.1,4.3],k:9e3,c:900,steer:-25*Or,brake:!1}]},crashPoints:[{pos:[-5.37,.95,.35],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[5.37,.95,.35],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[0,-.98,-1.97],label:"Propeller hat den Boden ber\xFChrt"},{pos:[0,-.7,-.3],label:"Bauchlandung"},{pos:[0,-.55,1.4],label:"Bauchlandung"},{pos:[0,.02,4.8],label:"Heck aufgesetzt",skid:!0},{pos:[0,1.2,4.6],label:"\xDCberschlagen"},{pos:[0,1.08,.3],label:"\xDCberschlagen"}],vspeeds:{vs0:33,vs1:35,vr:35,vx:40,vy:45,vfe:0,vno:75,vne:92},asi:{max:140,arcFrom:30,labelStep:20,labelFrom:40}},Jt={yellow:"#f2c230",yellowDark:"#d9a91f",black:"#1b1b1b",interior:"#c9b896",interiorDark:"#8d7c5e",tube:"#6f6a5c",panel:"#2d2f33",seat:"#6b4f3a",floor:"#5a5048",metal:"#9ea3a8",chrome:"#c9cdd2",tire:"#222222",wood:"#8a5a2b",cyl:"#4a4c50",red:"#c0392b"},ja=[[-.45,.935],[-.42,.99],[-.3,1.04],[-.05,1.07],[.35,1.065],[.8,1.03],[1.15,.975],[1.15,.955],[.6,.905],[0,.895],[-.3,.9],[-.43,.915]];function wc(i,t,e){let n=(s,r,a)=>{let o=[];for(let c=0;c<s.length;c++){let l=s[c],h=s[(c+1)%s.length],u=r(l[0]),f=r(h[0]);if(u&&o.push(l),u!==f){let d=(a-l[0])/(h[0]-l[0]);o.push([a,l[1]+(h[1]-l[1])*d])}}return o};return n(n(i,s=>s>=t,t),s=>s<=e,e)}function Qp({interior:i=!0,livery:t=0}={}){let e=new dt;e.name="cub";let n={},s=[Jt.yellow,"#e8e2d0","#c8452f","#5d8fc9"][t%4],r=t%4===0?Jt.black:"#2a2a2a",a=[[-.78,-.72],[.9,-.72],[.9,.9],[-.45,.9],[-.78,.36]],o=[[-.62,.3],[.82,.3],[.82,.85],[-.44,.85],[-.62,.52]];for(let S of[-1,1]){let T=Ln(a,.03,[o]);T.translate(S<0?-.36:.33,0,0);let g=S<0?1:-1;xt(e,be(T,M=>M.x*g>.5?Jt.interior:M.x*g<-.5?s:Jt.interiorDark),te),at(e,.036,.56,.04,s,S*.345,.575,.12),at(e,.008,.07,1.66,r,S*.364,-.08,.06)}xt(e,be(new pe(.69,.14,1.68).translate(0,-.71,.06),S=>S.y>.5?Jt.floor:s),te);let c=Ur({z:-.78,x0:-.345,x1:.345,y0:-.66,y1:.36},{z:-1.86,x0:-.27,x1:.27,y0:-.45,y1:.2});xt(e,be(c,S=>S.z>.9?Jt.interiorDark:s),te),at(e,.4,.2,.04,Jt.black,0,-.17,-1.875);for(let S of[-1,1])for(let T of[-1.18,-1.52]){at(e,.13,.15,.17,Jt.cyl,S*.37,0,T);for(let g=0;g<4;g++)at(e,.15,.012,.15,Jt.cyl,S*.37,-.06+g*.035,T);at(e,.09,.05,.12,Jt.metal,S*.36,.1,T)}we(e,[.12,-.6,-1.5],[.16,-.78,-1.1],.04,.04,Jt.metal),xt(e,new Ft(.045,.045,.03,10),Jt.chrome,0,.345,-.98);let l=new dt;l.position.set(0,.36,-.98),e.add(l),xt(l,new Ft(.004,.004,.2,5),Jt.black,0,.1,0),at(l,.05,.006,.006,Jt.red,.02,.2,0),n.fuelWire=l;let h=new dt;h.position.set(0,-.1,-1.93),e.add(h),xt(h,new Ft(.07,.09,.1,8).rotateX(Math.PI/2),Jt.metal,0,0,0);let u=new dt;h.add(u);for(let S of[-1,1])xt(u,new pe(.11,.8,.03),Jt.wood,0,S*.47,-.04,0,S*.3,0),xt(u,new pe(.112,.08,.032),Jt.yellow,0,S*.83,-.04,0,S*.3,0);n.prop=u;let f=new Wt(new Gi(.1,.9,32,1),new Ze({color:"#3a2a1a",transparent:!0,opacity:0,depthWrite:!1,side:Ye}));f.position.z=-.05,f.renderOrder=10,f.userData.noBake=!0,h.add(f),n.propDisc=f;let d=Ur({z:4.78,x0:-.05,x1:.05,y0:.06,y1:.32},{z:.9,x0:-.36,x1:.36,y0:-.72,y1:.9});xt(e,be(d,S=>S.z<-.9?Jt.interiorDark:s),te);for(let S of[-1,1])at(e,.008,.06,3.7,r,S*.205,.06,2.78,-.062,-S*.081,0);xt(e,Pn(Ln([[3.95,.3],[4.74,.3],[4.74,1.18],[4.5,1.22]],.06).translate(-.03,0,0),s),te);let p=new dt;p.position.set(0,0,4.74),e.add(p),xt(p,Pn(Ln([[0,.06],[.22,.1],[.38,.32],[.42,.75],[.32,1.1],[0,1.22]],.05).translate(-.025,0,0),s),te),n.rudder=p,at(e,3,.05,.6,s,0,.32,4.36);let y=new dt;y.position.set(0,.32,4.66),e.add(y);for(let S of[-1,1])at(y,1.42,.04,.42,s,S*.78,0,.21);n.elevator=y;for(let S of[-1,1])we(e,[S*.05,.1,4.2],[S*1,.31,4.3],.015,.015,Jt.metal);let x=ja,m=wc(ja,-.45,.8),_=wc(ja,.8,1.15).map(([S,T])=>[S-.8,T-1]);for(let S of[-1,1]){let T=Ln(x,2.24).translate(S<0?-2.6:.36,0,0);xt(e,Pn(T,s),te);let g=Ln(m,2.77).translate(S<0?-5.37:2.6,0,0);xt(e,Pn(g,s),te),xt(e,new li(1,8,4),s,S*5.37,.985,.35).scale.set(.14,.07,.78)}let b=(S,T)=>{let g=new dt;return g.position.set(0,1,.8),xt(g,Pn(Ln(_,T-S).translate(S,0,0),s),te),e.add(g),g};n.aileronL=b(-5.33,-2.62),n.aileronR=b(2.62,5.33),xt(e,Pn(Ln(wc(ja,-.45,-.05),.72).translate(-.36,0,0),s),te),xt(e,Pn(Ln(wc(ja,.75,1.15),.72).translate(-.36,0,0),s),te);for(let S of[-1,1])we(e,[S*.36,-.62,-.42],[S*3.1,.9,-.25],.03,.07,Jt.metal),we(e,[S*.36,-.62,.55],[S*3.1,.9,.85],.03,.07,Jt.metal),we(e,[S*1.6,.06,-.35],[S*1.6,.9,-.3],.02,.02,Jt.metal);for(let S of[-1,1])we(e,[S*.28,-.72,-.8],[S*.86,-.92,-.55],.035,.035,Jt.metal),we(e,[S*.28,-.72,-.25],[S*.86,-.92,-.55],.035,.035,Jt.metal),we(e,[S*.04,-.78,-.55],[S*.86,-.92,-.55],.03,.03,Jt.metal),n.wheels=n.wheels||[],n.wheels.push({name:S<0?"left":"right",r:.23,group:Yn(e,.23,.14,S*.9,-.92,-.55,Jt.tire,Jt.yellowDark)});we(e,[0,.08,4.12],[0,-.03,4.3],.04,.012,Jt.black);let v=new dt;return v.position.set(0,-.03,4.3),e.add(v),n.wheels.push({name:"tail",r:.07,group:Yn(v,.07,.05,0,0,.02,Jt.tire,Jt.metal,8)}),n.tailWheel=v,i&&Ev(e,n,s),e.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),{root:e,parts:n}}function Ev(i,t,e){let n=new dt;n.name="cockpit",n.userData.noBake=!0,i.add(n),at(n,.66,.21,.04,Jt.panel,0,.245,-.47),at(n,.66,.02,.29,Jt.interiorDark,0,.345,-.635);let s=new Wt(new on(.68,.625),new Ze({color:"#cfe8ff",transparent:!0,opacity:.06,depthWrite:!1,side:Ye}));s.position.set(0,.628,-.613),s.rotation.x=.557,s.renderOrder=5,n.add(s),we(n,[0,.37,-.765],[0,.89,-.46],.018,.018,e);let r=new Wt(new on(.66,.78),new Ze({color:"#cfe8ff",transparent:!0,opacity:.08,depthWrite:!1,side:Ye}));r.position.set(0,1,.35),r.rotation.x=-Math.PI/2,r.renderOrder=5,n.add(r);for(let l of[-1,1])we(n,[l*.31,-.6,-.7],[l*.31,.28,.1],.02,.02,Jt.tube),we(n,[l*.31,.28,.1],[l*.31,-.6,.85],.02,.02,Jt.tube),we(n,[l*.31,.29,-.6],[l*.31,.29,.85],.02,.02,Jt.tube);at(n,.5,.08,.42,Jt.seat,0,-.42,.33),at(n,.5,.55,.07,Jt.seat,0,-.12,.58,.15,0,0),at(n,.56,.08,.42,Jt.seat,0,-.38,1.12),at(n,.56,.6,.07,Jt.seat,0,-.05,1.38,.12,0,0);let a=new dt;a.position.set(0,-.6,-.08),n.add(a),xt(a,new Ft(.012,.014,.62,8),Jt.metal,0,.31,0),xt(a,new Ft(.02,.02,.1,8),Jt.black,0,.6,0),at(a,.08,.04,.08,Jt.black,0,.02,0),t.stick=a,at(n,.03,.03,.24,Jt.interiorDark,-.31,.05,-.27);let o=new dt;o.position.set(-.29,.08,-.2),n.add(o),xt(o,new Ft(.006,.006,.05,6),Jt.chrome,0,-.025,0),xt(o,new li(.022,8,6),Jt.black,0,.005,0),t.throttle=o;let c=new dt;c.position.set(-.3,.42,.05),n.add(c),xt(c,new Ft(.04,.04,.012,10).rotateZ(Math.PI/2),Jt.black,0,0,0),at(c,.03,.01,.01,Jt.chrome,.02,.035,0),t.trimCrank=c,t.pedals=[];for(let[l,h]of[[-.12,-1],[.12,1]]){let u=new dt;u.position.set(l,-.55,-.6),n.add(u),at(u,.07,.12,.02,Jt.metal,0,0,0,-.5,0,0),at(u,.06,.03,.04,Jt.black,0,-.07,.05),t.pedals.push({group:u,side:h,z0:-.6})}t.cockpit=n,t.animate=(l,h)=>{t.stick.rotation.x=h.elevator*.28,t.stick.rotation.z=-h.aileron*.28,t.throttle.position.z=-.2-h.throttle*.1;for(let f of t.pedals)f.group.position.z=f.z0-h.rudder*f.side*.04;t.trimCrank.rotation.x=h.trim*8;let u=(l.fuel.left+l.fuel.right)/l.spec.fuel.capacity;t.fuelWire.position.y=.36-.17+u*.17}}function jp(i=0){let{root:t,parts:e}=Qp({interior:!1,livery:i});return e.propDisc.visible=!1,t}var $n=Math.PI/180,t0={id:"f22",name:"F-22 Raptor",short:"F-22 RAPTOR",build:i=>wv(i),panel:"jet",mass:25e3,inertia:[23e4,26e4,4e4],maneuver:{q:150*$n,p:300*$n,r:120*$n,authority:1.5,minAcc:2.5},eye:[0,1.1,-4.9],chaseDist:24,pilot:{suit:"#5c6448",helmet:"#e8e8e4",visor:"#1a1a22",gloves:"#2a2a2a"},lights:{left:[-6.82,-.02,3.3],right:[6.82,-.02,3.3],tail:[0,.15,9.35]},gLimit:13,fbw:{pMax:240*$n,qMax:26*$n,gMax:9,gMin:-3,alphaMax:26*$n},aero:{S:78,b:13.56,c:7,CL0:.05,CLa:3.6,CLflap:.35,alphaStall:30*$n,alphaStallNeg:18*$n,flapStallReduce:0,postStallCL:1.9,CD0:.02,CDflap:.04,k:.15,CDgear:.025,CDwave:.028,CYb:-.8,CYdr:.15,Clb:-.06,Clda:.07,Clp:-.3,Clr:.05,Cm0:0,Cma:-.3,Cmde:.45,Cmq:-6,Cmflap:-.03,Cnb:.12,Cnda:0,Cndr:.04,Cnr:-.25,Cnp:-.02,stallWingDrop:.002,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2,assistGainRef:894e3,assistGainMin:.04,assistVminFactor:1.15},engine:{type:"jet",idleN:64,milAt:.85,spoolUp:1.6,spoolDown:1.2,idleThrust:7e3,milThrust:232e3,abThrust:312e3,tvArm:8.5,tvMax:20*$n,gphIdle:150,gphMil:1900,gphAb:6e3},fuel:{capacity:2700},flaps:{positions:[0,10,25],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:12},gear:{retractable:!0,transitSec:4,maxImpact:5,maxCompression:.35,wheels:[{name:"nose",pos:[0,-2.2,-5.6],k:5e5,c:5e4,steer:25*$n,steerMin:.06,brake:!1,retractable:!0},{name:"left",main:!0,pos:[-1.6,-2.2,1.2],k:14e5,c:14e4,brake:!0,retractable:!0},{name:"right",main:!0,pos:[1.6,-2.2,1.2],k:14e5,c:14e4,brake:!0,retractable:!0}]},crashPoints:[{pos:[0,-.05,-9.3],label:"Nase hat den Boden ber\xFChrt"},{pos:[-6.78,-.02,3.3],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[6.78,-.02,3.3],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[-4.4,.12,9.1],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[4.4,.12,9.1],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[0,-.35,9.2],label:"Heck aufgesetzt",skid:!0},{pos:[0,-.66,-6.4],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-.88,-1],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-.8,4],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[-2.99,2.94,8],label:"\xDCberschlagen"},{pos:[2.99,2.94,8],label:"\xDCberschlagen"},{pos:[0,1.47,-4.6],label:"\xDCberschlagen"}],vspeeds:{vs0:105,vs1:115,vr:130,vx:200,vy:300,vfe:250,vno:600,vne:800},starts:{air:{speed:140,throttle:.2,agl:900,gearUp:!0},final:{speed:75,throttle:.2,flapIndex:2,dist:4e3}},hud:{x:0,y:1.04,z:-5.62,w:.28,h:.26},efbFooter:"Leertaste \xFCber 85 % = Nachbrenner \xB7 G Fahrwerk \xB7 F Klappen \xB7 B Bremse"},Dn={top:"#9aa1a8",side:"#878e96",bottom:"#7a8189",dark:"#2a2d31",inlet:"#16181b",nozzle:"#5e6166",nozzleIn:"#1d1e20",tire:"#1f1f1f",gear:"#d6d9dc",interior:"#3c4249",panel:"#25282c",seat:"#4a4f55",black:"#141414",yellow:"#e5c228",metal:"#9ea3a8",glare:"#1c1e21"},Yi=i=>i.y>.45?Dn.top:i.y<-.45?Dn.bottom:Dn.side,Uu=[[-9.3,[[0,0],[.015,-.02],[.03,-.05],[.015,-.08],[0,-.1]]],[-8.4,[[0,.22],[.18,.17],[.38,-.05],[.2,-.28],[0,-.33]]],[-7.2,[[0,.5],[.36,.45],[.75,0],[.42,-.48],[0,-.56]]],[-6.4,[[0,.66],[.48,.64],[.92,.05],[.55,-.6],[0,-.66]]],[-4.6,[[0,.74],[.52,.7],[1.1,.1],[.62,-.72],[0,-.8]]],[-3,[[0,.8],[.56,.74],[1.5,.2],[1,-.8],[0,-.85]]],[-1,[[0,.86],[.9,.82],[2.05,.28],[1.6,-.78],[0,-.88]]],[3,[[0,.8],[1.15,.76],[2.1,.3],[1.7,-.72],[0,-.82]]],[6.4,[[0,.6],[1.3,.55],[1.85,.28],[1.45,-.5],[0,-.58]]],[8.7,[[0,.38],[1.25,.36],[1.5,.1],[1.25,-.32],[0,-.38]]]];function wv({interior:i=!1}={}){let t=new dt,e={},n=ps(Uu.slice(0,4).map(([g,M])=>Mc(M,g)),{capEnd:!0});xt(t,be(n,g=>g.z>.9?Dn.dark:Yi(g)),te);let s=Uu.slice(3,6),r=i?ps(s.map(([g,M])=>Vp(M.slice(1),g)),{closed:!1}):ps(s.map(([g,M])=>Mc(M,g)));xt(t,be(r,Yi),te);let a=ps(Uu.slice(5).map(([g,M])=>Mc(M,g)),{capStart:!0,capEnd:!0});xt(t,be(a,(g,M)=>M.z>8.6&&g.z>.9?Dn.nozzleIn:Yi(g)),te);for(let g of[-1,1]){let M=[[[.92*g,.42,-4.75],[1.9*g,.22,-4.45],[1.85*g,-.7,-3.95],[.95*g,-.72,-4.15]],[[.95*g,.46,-3.2],[1.97*g,.27,-3.2],[1.9*g,-.74,-3.2],[.98*g,-.77,-3.2]],[[1*g,.45,-.6],[1.9*g,.27,-.6],[1.55*g,-.7,-.6],[1*g,-.72,-.6]]],E=ps(M,{capStart:!0});xt(t,be(E,(A,C)=>C.z<-3.9&&A.z<-.5?Dn.inlet:Yi(A)),te)}let o=.24,c=Math.tan(-3.25*$n),l={s0:1.7,s1:6.78,le0:-2.6,le1:2.6,te0:5.8,te1:4,t0:.22,t1:.05},h=g=>{let M=(g-l.s0)/(l.s1-l.s0);return{s:g,le:l.le0+(l.le1-l.le0)*M,te:l.te0+(l.te1-l.te0)*M,t:l.t0+(l.t1-l.t0)*M}},u=.65,f=g=>({...g,te:g.te-u});e.flaperons=[];for(let g of[-1,1]){let M=(P,F,D)=>[g*P,o+(P-l.s0)*c+D,F],E=te,A=(P,F)=>xt(t,be(wn(M,P,F),Yi),E);A(h(1.7),h(2)),A(f(h(2)),f(h(6.5))),A(h(6.5),h(6.78));let C=(P,F)=>{let D=h(P),B=h(F),X={s:P,le:D.te-u,te:D.te,t:D.t*.35},H={s:F,le:B.te-u,te:B.te,t:B.t*.35},$=be(wn(M,X,H,Gs),Yi);return ms(t,$,te,M(P,X.le,0),M(F,H.le,0))},N=C(2.02,4.3),O=C(4.32,6.48);e.flaperons.push({pivot:N,side:g}),g<0?e.aileronL=O:e.aileronR=O}let d=new dt;d.position.set(0,.12,7.8),t.add(d);for(let g of[-1,1]){let E=wn((A,C,N)=>[g*A,N,C-7.8],{s:1.25,le:6.4,te:9.3,t:.12},{s:4.4,le:8.7,te:9.6,t:.03});xt(d,be(E,Yi),te)}e.elevator=d;let p=28*$n;e.rudders=[];for(let g of[-1,1]){let M=(B,X,H)=>[g*(1.75+B*Math.sin(p))+H*Math.cos(p),.55+B*Math.cos(p)-g*H*Math.sin(p),X],E={h0:0,h1:2.7,le0:4.3,le1:6.9,te0:8.3,te1:8.2,t0:.14,t1:.04},A=B=>{let X=B/E.h1;return{s:B,le:E.le0+(E.le1-E.le0)*X,te:E.te0+(E.te1-E.te0)*X,t:E.t0+(E.t1-E.t0)*X}},C=(B,X)=>xt(t,be(wn(M,B,X),Yi),te);C(A(0),A(.3)),C(f(A(.3)),f(A(1.75))),C(A(1.75),A(2.7));let N=A(.32),O=A(1.73),P={s:.32,le:N.te-u,te:N.te,t:N.t*.35},F={s:1.73,le:O.te-u,te:O.te,t:O.t*.35},D=be(wn(M,P,F,Gs),Yi);e.rudders.push(ms(t,D,te,M(.32,P.le,0),M(1.73,F.le,0)))}e.rudder=new Re,e.nozzleFlaps=[],e.flames=[];let y=new Ze({color:"#ff8a2a"}),x=new Ze({color:"#fff0a6"});for(let g of[-1,1]){let M=g*.62;xt(t,be(new pe(.95,.56,1).translate(M,.02,8.75),N=>N.z>.9?Dn.nozzleIn:Dn.nozzle),te);for(let[N,O]of[[.3,1],[-.26,-1]]){let P=new dt;P.position.set(M,N,9.25),t.add(P),at(P,.95,.05,.5,Dn.nozzle,0,-O*.025,.25),e.nozzleFlaps.push(P)}let E=new dt;E.position.set(M,.02,9.3),E.visible=!1,E.userData.noBake=!0,t.add(E);let A=new Wt(new an(.3,3.2,7).rotateX(Math.PI/2).translate(0,0,1.6),y),C=new Wt(new an(.17,1.8,6).rotateX(Math.PI/2).translate(0,0,.92),x);E.add(A,C),e.flames.push(E)}let _=ps([[-7,[[-.4,.5],[-.36,.53],[-.2,.555],[0,.56],[.2,.555],[.36,.53],[.4,.5]]],[-6,[[-.5,.66],[-.42,.95],[-.22,1.18],[0,1.24],[.22,1.18],[.42,.95],[.5,.66]]],[-4.6,[[-.55,.7],[-.48,1.08],[-.26,1.4],[0,1.47],[.26,1.4],[.48,1.08],[.55,.7]]],[-3.2,[[-.58,.74],[-.5,1.02],[-.28,1.3],[0,1.36],[.28,1.3],[.5,1.02],[.58,.74]]],[-1.8,[[-.5,.8],[-.4,.86],[-.2,.9],[0,.91],[.2,.9],[.4,.86],[.5,.8]]]].map(([g,M])=>M.map(([E,A])=>[E,A,g])),{closed:!1}),b=new Wt(_,new ue({color:"#c9a24a",transparent:!0,opacity:.55,depthWrite:!1,side:bi})),v=new Wt(_,new Ze({color:"#ffe9b0",transparent:!0,opacity:.06,depthWrite:!1,side:je}));b.renderOrder=5,v.renderOrder=5,b.userData.noBake=!0,v.userData.noBake=!0,t.add(b,v);for(let g of[-1,1])we(t,[g*.505,.68,-6.4],[g*.565,.735,-3.05],.05,.05,Dn.dark);e.gear=[];let S=fs(Dn.tire),T=fs(Dn.gear);{let g=new dt;g.position.set(0,-.62,-5.6),t.add(g),we(g,[0,0,0],[0,-1.26,0],.11,.11,T),we(g,[0,-.3,-.25],[0,-.05,.05],.05,.05,T),e.wheels=[{name:"nose",r:.31,group:Yn(g,.31,.22,0,-1.26,0,S,T)}],e.gear.push({group:g,retract:M=>{g.rotation.x=M*1.5}});for(let M of[-1,1]){let E=new dt;E.position.set(M*.26,-.64,-5.9),t.add(E),at(E,.03,.42,1.2,Dn.bottom,0,-.21,0),e.gear.push({group:E,door:!0,retract:A=>{E.rotation.z=-M*A*1.45}})}}for(let g of[-1,1]){let M=new dt;M.position.set(g*1.25,-.72,1.2),t.add(M),we(M,[0,0,0],[g*.35,-1,0],.14,.14,T),we(M,[0,-.2,-.45],[g*.2,-.6,0],.06,.06,T),e.wheels.push({name:g<0?"left":"right",r:.48,group:Yn(M,.48,.3,g*.35,-1,0,S,T,12)}),e.gear.push({group:M,retract:A=>{M.rotation.z=-g*A*1.45}});let E=new dt;E.position.set(g*1.72,-.7,1.2),t.add(E),at(E,.03,.6,1.3,Dn.bottom,0,-.3,0),e.gear.push({group:E,door:!0,retract:A=>{E.rotation.z=g*A*1.4}})}return i&&Tv(t,e),e.animate=(g,M)=>{let E=g.surf;for(let O of e.flaperons)O.pivot.rotation.x=O.side*g.flapsDeg*$n*.9-E.ail*.3;e.aileronL.rotation.x=-E.ail*.35,e.aileronR.rotation.x=-E.ail*.35,e.elevator.rotation.x=-E.elev*.35;for(let O of e.rudders)O.rotation.x=M.rudder*.4;let A=$e.clamp(E.elev,-1,1)*(g.spec.engine.tvMax||0)*Math.min(1,g.spool*2);for(let O of e.nozzleFlaps)O.rotation.x=-A;let C=g.ab;for(let O of e.flames)O.visible=C>.03,O.rotation.x=-A,O.scale.set(.7+.3*C,.7+.3*C,.3+.7*C*(.92+Math.random()*.16));let N=1-g.gearPos;for(let O of e.gear)O.group.visible=O.door?g.gearPos>.01:g.gearPos>.03,O.retract(O.door?Math.min(1,N*3):N);if(e.stick){e.stick.rotation.x=-M.elevator*.22,e.stick.rotation.z=-M.aileron*.22,e.throttle.position.z=e.throttle.userData.z0-M.throttle*.13,e.gearHandle.rotation.x=g.gearDown?.5:-.5;for(let O of e.pedals)O.group.position.z=O.z0-M.rudder*O.side*.04}},t.traverse(g=>{g.isMesh&&!g.material.transparent&&(g.castShadow=!0,g.receiveShadow=!0)}),{root:t,parts:e}}function Tv(i,t){let e=new dt;e.name="cockpit",e.userData.noBake=!0,i.add(e);let n=Dn;for(let o of[-1,1])at(e,.03,.53,3.3,n.interior,o*.47,.415,-4.7);at(e,.95,.03,3.3,n.interior,0,.13,-4.7),at(e,.92,.42,.06,n.panel,0,.56,-5.66),at(e,.88,.04,.42,n.glare,0,.79,-5.84);for(let o of[-1,1])at(e,.14,.08,1.2,n.panel,o*.38,.6,-4.75);at(e,.16,.045,.14,n.panel,0,.83,-5.76);for(let o of[-1,1])we(e,[o*.142,.84,-5.68],[o*.145,1.172,-5.635],.006,.006,n.panel);at(e,.296,.006,.006,n.panel,0,1.175,-5.635),at(e,.5,.12,.5,n.seat,0,.4,-4.5),at(e,.5,.95,.12,n.seat,0,.9,-4.22,-.12,0,0),at(e,.34,.26,.16,n.seat,0,1.42,-4.18,-.12,0,0),at(e,.16,.05,.04,n.yellow,0,.5,-4.79),at(e,.04,.08,.04,n.black,-.07,.48,-4.79),at(e,.04,.08,.04,n.black,.07,.48,-4.79);let s=new dt;s.position.set(.38,.64,-4.95),e.add(s),xt(s,new Ft(.012,.016,.1,8),n.black,0,.05,0),at(s,.04,.09,.05,n.black,0,.13,-.005,.2,0,0),at(s,.015,.015,.015,n.yellow,0,.18,-.02),t.stick=s,at(e,.03,.02,.26,n.black,-.38,.645,-4.92);let r=new dt;r.position.set(-.38,.66,-4.82),r.userData.z0=-4.82,e.add(r);for(let o of[-.025,.025])at(r,.035,.09,.06,n.black,o,.045,0,-.25,0,0);t.throttle=r;let a=new dt;a.position.set(-.4,.42,-5.62),e.add(a),at(a,.012,.012,.08,n.metal,0,0,.04),xt(a,new Ft(.022,.022,.016,10).rotateX(Math.PI/2),"#ececec",0,0,.085),t.gearHandle=a,t.pedals=[];for(let[o,c]of[[-.15,-1],[.15,1]]){let l=new dt;l.position.set(o,.3,-5.9),e.add(l),at(l,.08,.14,.02,n.metal,0,0,0,-.4,0,0),t.pedals.push({group:l,side:c,z0:-5.9})}t.cockpit=e}var Kn=Math.PI/180,gs=[0,4,10,20,30,40,50,60,70,80,90,100,125,150,180].map(i=>i*Kn),n0=i=>i.concat(i.slice(1,-1).reverse().map(t=>2*Math.PI-t)),i0=n0(gs),e0=([i,t,e,n,s],r=1)=>(s?n0(s):i0).map(a=>new L(Math.sin(a)*t*r,n+Math.cos(a)*e*r,i)),Av=[0,1,11,12,13,14];function Rv(i){let t=gs.slice(),e=new Map(Av.map(s=>[s,gs[s]]));for(let[s,r]of Object.entries(i))e.set(+s,r);let n=[...e.keys()].sort((s,r)=>s-r);for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],o=e.get(r),c=e.get(a);for(let l=r;l<=a;l++)t[l]=o+(c-o)*(l-r)/(a-r)}return t}var Bu=[[-15.6,.04,.04,-.66],[-15.25,.62,.45,-.62],[-14.6,1.18,.8,-.55],[-13.6,1.62,1.62,-.15],[-12.2,1.92,1.98,-.04],[-11.6,1.95,2.03,-.02],[-10.5,1.98,2.07,0]],Cv=[[-15.6,.04,.04,-.45],[-15.25,.8,.75,-.38],[-14.6,1.35,1.35,-.25],[-13.6,1.72,1.8,-.12],[-12.2,1.93,2.02,-.03],[-11.6,1.96,2.05,-.01],[-10.5,1.98,2.07,0]],Pv=[-15.6,-15.25,-14.6,-14.35,-14.1,-13.85,-13.66,-13.52,-13.2,-12.9,-12.76,-12.64,-12.2,-11.75,-11.6,-10.5],Iv=[[12.5,1.72,1.78,.28],[16.5,1.12,1.15,.8],[20.2,.5,.48,1.3],[21.6,.18,.18,1.42]];function Lv(i,t){for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t>=n[0]-1e-6&&t<=s[0]+1e-6){let r=(t-n[0])/(s[0]-n[0]);return[t,n[1]+(s[1]-n[1])*r,n[2]+(s[2]-n[2])*r,n[3]+(s[3]-n[3])*r]}}return i[i.length-1]}var s0=.3,r0=.38,a0=1.22,Ou=(i,t,e,n,s)=>{let r=(i-t)/e;return r>=1||r<=-1?null:Math.min(s,Math.max(n,Math.acos(r)))};function o0(i){return Pv.map(t=>{let e=Lv(i,t);if(i!==Bu)return e;let[,,n,s]=e,r=null;if(t>-14.5&&t<-13.6){let a=Ou(s0,s,n,15*Kn,95*Kn);a&&(r={8:a})}else if(t>-13.6&&t<-11.7){let a=Ou(a0,s,n,15*Kn,60*Kn),o=Ou(r0,s,n,65*Kn,95*Kn);a&&o&&(r={5:a,9:o})}return r?[...e,Rv(r)]:e})}function l0(i){return i.z>-14.55&&i.z<-13.66?i.y>s0&&Math.abs(i.x)>.07:i.z>-13.52&&i.z<-11.75?i.y>r0&&i.y<a0&&Math.abs(i.z+12.7)>.06:!1}function c0(i,t,{inward:e=!1,scale:n=1,capStart:s=!1,capEnd:r=!1,capColour:a="#888"}={}){let o=[],c=[],l=new Pt,h=(m,_)=>{for(let b of m)o.push(b.x,b.y,b.z);l.set(_);for(let b=0;b<m.length;b++)c.push(l.r,l.g,l.b)},u=i.map(m=>e0(m,n)),f=i.map(m=>e0(m,1)),d=i0.length,p=new L;for(let m=0;m<u.length-1;m++){let _=u[m],b=u[m+1];for(let v=0;v<d;v++){let S=(v+1)%d;p.copy(f[m][v]).add(f[m][S]).add(f[m+1][v]).add(f[m+1][S]).multiplyScalar(.25);let T=t(p,v);T&&h(e?[_[v],b[S],b[v],_[v],_[S],b[S]]:[_[v],b[v],b[S],_[v],b[S],_[S]],T)}}let y=(m,_,b)=>{let v=new L(0,m.reduce((S,T)=>S+T.y,0)/m.length,_);for(let S=0;S<d;S++){let T=(S+1)%d;h(b?[v,m[T],m[S]]:[v,m[S],m[T]],a)}};s&&y(u[0],i[0][0],e),r&&y(u[u.length-1],i[i.length-1][0],!e);let x=new He;return x.setAttribute("position",new he(o,3)),x.setAttribute("color",new he(c,3)),x.computeVertexNormals(),x}function Dv([,i,t,e],n){for(let s=0;s<gs.length-1;s++){let r=e+Math.cos(gs[s])*t,a=e+Math.cos(gs[s+1])*t;if(n<=r&&n>=a){let o=Math.sin(gs[s])*i,c=Math.sin(gs[s+1])*i,l=(r-n)/(r-a);return{x:o+(c-o)*l,tilt:Math.atan2(c-o,r-a)}}}return{x:0,tilt:0}}var Tc=i=>i.tipZ+15.6*i.k,h0=(i,t)=>[t[0]*i.k,t[1]*i.k+(i.y||0),t[2]*i.k+Tc(i)];function Nv(i){let t=i.k,e=Tc(i),n=i.y||0,s=o0(i.nose==="round"?Cv:Bu).map(([o,c,l,h,u])=>[t*o+e,t*c,t*l,t*h+n,u]),r=s[s.length-1][0],a=[...new Set(i.cuts||[])].filter(o=>o>r+.05&&o<i.cylEnd-.05).sort((o,c)=>o-c);for(let o of a)s.push([o,t*1.98,t*2.07,n]);if(i.taper)for(let o of i.taper)s.push(o);else{s.push([i.cylEnd,t*1.98,t*2.07,n]);let o=i.tailStretch||1;for(let[c,l,h,u]of Iv)s.push([i.cylEnd+(c-9)*t*o,t*l,t*h,t*u+n])}return s}function Fv(i){let t=i.cockpitHull==="hump"?i.hump:i.hull;return h0(t,[-.55,.92,-12.9])}function Br(i,{interior:t=!1}={}){let e=new dt,n={},s=i.livery,r={white:"#f2f3f5",door:"#d3d9df",belly:s.belly||"#cfd5dc",window:"#1a2331",grey:"#a9b0b8",dark:"#2b2f35",fan:"#24272b",metal:"#c2c7cc",tire:"#1d1d1d",gear:"#d9dcdf",inlet:"#8d939a"},a=(E,A)=>{let C=Nv(E),N=E.k*2.07,O=E.y||0,P=Tc(E),F=new L,D=c0(C,H=>{if(A&&(F.set(H.x/E.k,(H.y-O)/E.k,(H.z-P)/E.k),l0(F)))return r.window;for(let $ of E.doors||[])if(H.z>$.z0&&H.z<$.z1&&H.y>$.y0&&H.y<$.y1&&Math.abs(H.x)>E.k*.8)return r.door;return E.cheat&&Math.abs(H.x)>E.k*1.2&&H.y>E.cheat[0]&&H.y<E.cheat[1]&&H.z>E.cheat[2]&&H.z<E.cheat[3]?s.cheat:H.y<O-N*.5?r.belly:r.white},{capEnd:!0,capColour:r.grey});xt(e,D,te);let B=[],X=[0,E.k*1.98,E.k*2.07,O];for(let H of E.rows||[]){let{x:$,tilt:j}=Dv(X,H.y);for(let Et=H.z0;Et<=H.z1+1e-6;Et+=H.step)if(!(H.skip||[]).some(([kt,Q])=>Et>kt&&Et<Q))for(let kt of[-1,1])B.push(new pe(.06,H.h,H.w).rotateZ(kt*j).translate(kt*($+.004),H.y,Et))}B.length&&xt(e,sc(B),r.window)};a(i.hull,i.cockpitHull!=="hump"),i.hump&&a(i.hump,i.cockpitHull==="hump");let o=i.wing,c=Math.tan(o.dihedral*Kn),l=(E,A,C)=>{let N=(C-E.s)/(A.s-E.s);return{s:C,le:E.le+(A.le-E.le)*N,te:E.te+(A.te-E.te)*N,t:E.t+(A.t-E.t)*N}},h=E=>E<=o.kink.s?l(o.root,o.kink,E):l(o.kink,o.tip,E),u=E=>o.y+(E-o.root.s)*c,f=E=>E.y>-.3?r.white:r.belly,d=o.tip.s,p=o.flapFrac||.24,y=E=>(h(E).te-h(E).le)*p,x=o.flapStart,m=o.kink.s,_=d*.72,b=d*.95;n.flaps=[],n.ailerons=[],n.spoilers=[];for(let E of[-1,1]){let A=(F,D,B)=>[E*F,u(F)+B,D],C=(F,D)=>xt(e,be(wn(A,F,D),f),te),N=F=>({...h(F),te:h(F).te-y(F)});C(h(o.root.s),h(x)),C(N(x),N(m)),C(N(m),N(_)),C(N(_),N(b)),C(h(b),h(d));let O=(F,D)=>{let B=h(F),X=h(D),H={s:F,le:B.te-y(F),te:B.te,t:B.t*.3},$={s:D,le:X.te-y(D),te:X.te,t:X.t*.3},j=be(wn(A,H,$,Gs),f);return ms(e,j,te,A(F,H.le,0),A(D,$.le,0))},P=.02*d/17;n.flaps.push({pivot:O(x+P,m-P),side:E}),n.flaps.push({pivot:O(m+P,_-P),side:E}),n.ailerons.push({pivot:O(_+P,b-P),side:E});for(let[F,D]of[[x+(m-x)*.25,m-P*3],[m+P*3,m+(_-m)*.85]]){let B=h(F),X=h(D),H=(B.te-B.le)*.16,$=(X.te-X.le)*.16,j=B.t*.18+.005,Et=X.t*.18+.005,kt=A(F,B.te-y(F)-H,j),Q=A(D,X.te-y(D)-$,Et),ft=[kt,Q,A(D,X.te-y(D)-.04,Et*.6),A(F,B.te-y(F)-.04,j*.6)],wt=[ft[0],ft[1],ft[2],ft[0],ft[2],ft[3]],Vt=E>0?[wt[0],wt[2],wt[1],wt[3],wt[5],wt[4]]:wt,rt=new He;rt.setAttribute("position",new he(Vt.flat(),3)),rt.computeVertexNormals(),n.spoilers.push({pivot:ms(e,be(rt,()=>r.white),te,kt,Q),side:E})}if(o.winglet){let F=o.winglet,D=o.tip;xt(e,be(wn((X,H,$)=>[E*(d+$*.2+X*Math.tan(F.cant*Kn)),u(d)+X,H],{s:0,le:D.le,te:D.te,t:D.t},{s:F.h,le:D.le+F.sweep,te:D.te+F.sweep*.4,t:D.t*.35}),()=>s.winglet),te),F.down&&xt(e,be(wn((H,$,j)=>[E*(d+j*.2),u(d)-H,$],{s:0,le:D.le,te:D.te,t:D.t},{s:F.down,le:D.le+F.sweep*.5,te:D.te,t:D.t*.4}),()=>s.winglet),te)}}{let E=i.fairing;xt(e,be(new pe(E.w,E.h,E.d).translate(0,E.y,E.z),()=>r.belly),te)}let v=new ue({color:r.inlet,side:je,flatShading:!0});for(let E of i.engines){let A=new dt;A.position.set(E.x,E.y,E.z),e.add(A);let C=E.r,N=E.len;xt(A,new Ft(C,C*.85,N,14,1,!0).rotateX(-Math.PI/2),r.white),xt(A,new Ft(C*.9,C*.79,N,14,1,!0).rotateX(-Math.PI/2),v),xt(A,new Gi(C*.9,C,14,1),r.metal,0,0,-N/2).rotation.y=Math.PI,xt(A,new Ts(C*.885,14),r.fan,0,0,-N/2+C*.46).rotation.y=Math.PI,xt(A,new an(C*.28,C*.5,10).rotateX(-Math.PI/2),r.metal,0,0,-N/2+C*.25),xt(A,new Ft(C*.6,C*.5,C,12).rotateX(-Math.PI/2),r.grey,0,-.04*C,N/2+C*.45),xt(A,new an(C*.35,C*.85,10).rotateX(Math.PI/2),r.dark,0,-.04*C,N/2+C*1.35),xt(A,new Ft(C*1.012,C*.99,C*.42,14,1,!0).rotateX(-Math.PI/2),s.band,0,0,-N/2+C*.8),at(A,C*.27,E.pylonH,N*.98,r.white,0,C*.4+E.pylonH/2,N*.2)}n.elevators=[];let S=i.hstab,T=i.fin;for(let E of[-1,1]){let A=(X,H,$)=>[E*X,S.y+(X-S.root.s)*Math.tan(S.dihedral*Kn)+$,H],C=S.root,N=S.tip,O=(C.te-C.le)*.27,P=(N.te-N.le)*.33;xt(e,be(wn(A,{...C,te:C.te-O},{...N,te:N.te-P}),()=>s.hstab||r.white),te);let F={s:C.s+.02,le:C.te-O,te:C.te,t:C.t*.3},D={s:N.s-.02,le:N.te-P,te:N.te,t:N.t*.35},B=be(wn(A,F,D,Gs),()=>s.hstab||r.white);n.elevators.push({pivot:ms(e,B,te,A(F.s,F.le,0),A(D.s,D.le,0)),side:E})}{let E=(B,X,H)=>[H,T.y+B,X],A=T.root,C=T.tip,N=(A.te-A.le)*.23,O=(C.te-C.le)*.32;xt(e,be(wn(E,{s:0,...A,te:A.te-N},{s:C.h,...C,te:C.te-O}),()=>s.tail),te);let P={s:.05,le:A.te-N,te:A.te,t:A.t*.3},F={s:C.h-.05,le:C.te-O,te:C.te,t:C.t*.35},D=be(wn(E,P,F,Gs),()=>s.tail);if(n.rudderReal=ms(e,D,te,E(P.s,P.le,0),E(F.s,F.le,0)),s.stripe){let B=C.h*.4,X=C.h*.5,H=$=>{let j=$/C.h;return{s:$,le:A.le+(C.le-A.le)*j,te:A.te-N+(C.te-O-A.te+N)*j,t:(A.t+(C.t-A.t)*j)*1.06}};xt(e,be(wn(E,H(B),H(X)),()=>s.stripe),te)}}n.elevator=new Re,n.rudder=new Re,n.aileronL=new Re,n.aileronR=new Re,n.gear=[],n.wheels=[];let g=fs(r.tire),M=fs(r.gear);{let E=i.gear.nose,A=new dt;A.position.set(0,E.y,E.z),e.add(A),we(A,[0,0,0],[0,-E.len,0],E.r*.5,E.r*.5,M),we(A,[0,-E.len*.35,-E.len*.42],[0,-E.len*.07,.07],E.r*.2,E.r*.2,M);for(let C of[-E.dx,E.dx])n.wheels.push({name:"nose",r:E.r,group:Yn(A,E.r,E.w,C,-E.len,0,g,M)});n.gear.push({group:A,retract:C=>{A.rotation.x=C*1.55}});for(let C of[-1,1]){let N=new dt;N.position.set(C*E.r*1.1,E.y-.03,E.z-E.len*.35),e.add(N),at(N,.04,E.len*.5,E.len*1.6,r.belly,0,-E.len*.25,0),n.gear.push({group:N,door:!0,retract:O=>{N.rotation.z=-C*O*1.4}})}}for(let E of i.gear.mains){let A=Math.sign(E.x)||1,C=new dt;C.position.set(E.x,E.y,E.z),e.add(C),we(C,[0,0,0],[0,-E.len,0],E.r*.45,E.r*.45,M),we(C,[-A*E.len*.75,-E.len*.07,.3*E.r],[0,-E.len*.48,0],E.r*.17,E.r*.17,M);let N=E.x<0?"left":"right";if(E.bogie==="quad"){at(C,E.w*2.6,E.r*.3,E.r*3.6,M,0,-E.len,0);for(let O of[-E.r*1.15,E.r*1.15])for(let P of[-E.w*.85,E.w*.85])n.wheels.push({name:N,r:E.r,group:Yn(C,E.r,E.w,P,-E.len,O,g,M,12)})}else{at(C,E.w*3,E.r*.3,E.r*.38,M,0,-E.len,0);for(let O of[-E.w*1.15,E.w*1.15])n.wheels.push({name:N,r:E.r,group:Yn(C,E.r,E.w,O,-E.len,0,g,M,12)})}E.retract==="fwd"?n.gear.push({group:C,retract:O=>{C.rotation.x=-O*1.5}}):n.gear.push({group:C,retract:O=>{C.rotation.z=-A*O*1.5}})}return t&&Uv(e,n,i),n.animate=(E,A)=>{let C=E.surf;for(let P of n.flaps)P.pivot.rotation.x=P.side*E.flapsDeg*Kn*.9;for(let P of n.ailerons)P.pivot.rotation.x=-C.ail*.4;let N=E.spoilers||0;for(let P of n.spoilers){let F=Math.max(0,-P.side*C.ail)*.5;P.pivot.rotation.x=-P.side*Math.max(F,N*.85)}for(let P of n.elevators)P.pivot.rotation.x=-P.side*$e.clamp(C.elev,-1,1)*.4;n.rudderReal.rotation.x=A.rudder*.45;let O=1-E.gearPos;for(let P of n.gear)P.group.visible=P.door?E.gearPos>.01:E.gearPos>.03,P.retract(P.door?Math.min(1,O*3):O);if(n.thrustLevers){for(let P of n.sticks)P.rotation.x=-A.elevator*.3,P.rotation.z=-A.aileron*.3;for(let P of n.yokes)P.column.position.z=P.z0-A.elevator*.06,P.wheel.rotation.z=-A.aileron*1.2;for(let P of n.thrustLevers)P.rotation.x=-.45+A.throttle*.9;n.gearHandle.position.y=n.gearHandle.userData.y0+(E.gearDown?-.03:.03),n.flapLever.position.z=n.flapLever.userData.z0-E.flapIndex*.04;for(let P of n.pedals)P.group.position.z=P.z0-A.rudder*P.side*.05}},e.traverse(E=>{E.isMesh&&!E.material.transparent&&(E.castShadow=!0,E.receiveShadow=!0)}),{root:e,parts:n}}function Uv(i,t,e){let n={interior:"#c8c4bb",interiorDark:"#6d6a64",panel:"#3a3f46",glare:"#23262b",seat:"#3c4656",floor:"#4b4d52",dark:"#2b2f35",metal:"#c2c7cc"},s=e.cockpitHull==="hump"?e.hump:e.hull,r=new dt;r.name="cockpit",r.userData.noBake=!0,r.position.set(0,s.y||0,Tc(s)),r.scale.setScalar(s.k),i.add(r);let a=o0(Bu).filter(([d])=>d>=-14.6-1e-6&&d<=-11.6+1e-6),o=c0(a,d=>l0(d)?null:d.y<.3?n.interiorDark:n.interior,{inward:!0,scale:.95,capStart:!0,capEnd:!0,capColour:n.interiorDark});xt(r,o,te),at(r,2.4,.06,2.25,n.floor,0,-.42,-12.775),at(r,2.1,.7,.06,n.panel,0,.1,-13.75),at(r,1.9,.07,.24,n.glare,0,.485,-13.78),at(r,.46,.39,1,n.panel,0,-.195,-13.18),t.thrustLevers=[];let c=e.engines.length,l=c===4?[-.12,-.04,.04,.12]:[-.06,.06];for(let d of l){let p=new dt;p.position.set(d,0,-13.38),r.add(p),at(p,.03,.2,.03,n.dark,0,.1,0),at(p,c===4?.06:.07,.04,.06,"#d8d8d8",0,.2,0),t.thrustLevers.push(p)}let h=new dt;h.position.set(.19,0,-13.22),h.userData.z0=-13.22,r.add(h),at(h,.03,.08,.03,n.dark,0,.04,0),at(h,.06,.03,.04,"#e8e8e8",0,.09,0),t.flapLever=h;let u=new dt;u.position.set(.3,-.05,-13.72),u.userData.y0=-.05,r.add(u),at(u,.02,.02,.06,n.metal,0,0,.03),xt(u,new Ft(.025,.025,.02,10).rotateX(Math.PI/2),"#ececec",0,0,.07),t.gearHandle=u,t.sticks=[],t.yokes=[],t.pedals=[];for(let d of[-1,1]){if(at(r,.3,.45,1,n.panel,d*1.18,-.15,-13),e.yoke){let p=new dt;p.position.set(d*.55,-.4,-13.42),r.add(p),we(p,[0,0,0],[0,.42,-.04],.05,.05,n.dark);let y=new dt;y.position.set(0,.44,-.02),p.add(y),at(y,.3,.035,.035,n.dark,0,0,0);for(let x of[-.15,.15])at(y,.035,.14,.035,n.dark,x,.055,0);t.yokes.push({column:p,wheel:y,z0:-13.42})}else{let p=new dt;p.position.set(d*1.12,.08,-13.15),r.add(p),xt(p,new Ft(.014,.02,.1,8),n.dark,0,.05,0),at(p,.045,.11,.055,n.dark,0,.14,-.005,.2,0,0),t.sticks.push(p)}at(r,.55,.12,.55,n.seat,d*.55,-.1,-12.75),at(r,.55,.85,.12,n.seat,d*.55,.38,-12.42,-.1,0,0),at(r,.3,.22,.1,n.seat,d*.55,.92,-12.36,-.1,0,0);for(let[p,y]of[[-.13,-1],[.13,1]]){let x=new dt;x.position.set(d*.55+p,-.3,-13.5),r.add(x),at(x,.09,.16,.025,n.metal,0,0,0,-.4,0,0),t.pedals.push({group:x,side:y,z0:-13.5})}}at(r,1.1,.06,1,n.panel,0,1.47,-12.75,.12,0,0);let f=Sc({eye:[.55,.92,-12.9],pilot:{suit:"#24324a",helmet:"#4a3424"}});f.visible=!0,r.add(f),t.firstOfficer=f,t.cockpit=r}function kr(i,t){let e=i.gear.nose,n=e.y-e.len-e.r,s=m=>i.gear.mains.filter(_=>Math.sign(_.x)===m),r=(m,_)=>m.reduce((b,v)=>b+_(v),0)/m.length,a=m=>[r(s(m),_=>_.x),n,r(s(m),_=>_.z)],o=i.wing,c=o.tip.s,l=o.y+(c-o.root.s)*Math.tan(o.dihedral*Kn),h=i.hull,u=h.k,f=h.tailStretch||1,d=m=>h.cylEnd+(m-9)*u*f,p=(h.y||0)-u*2.07,y=i.engines,x=[{pos:h0(h,[0,-1.2,-14.9]),label:"Nase hat den Boden ber\xFChrt"},{pos:[-c,l,o.tip.le+1],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[c,l,o.tip.le+1],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},...y.map(m=>({pos:[m.x,m.y-m.r,m.z],label:`${m.x<0?"Linkes":"Rechtes"} Triebwerk hat den Boden ber\xFChrt`})),{pos:[-i.hstab.tip.s,i.hstab.y,i.hstab.tip.le],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[i.hstab.tip.s,i.hstab.y,i.hstab.tip.le],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[0,u*(.28-1.78)+(h.y||0),d(12.5)],label:"Heck aufgesetzt (Tailstrike)",skid:!0},{pos:[0,u*(.8-1.15)+(h.y||0),d(16.5)],label:"Heck aufgesetzt (Tailstrike)",skid:!0},{pos:[0,p,h.tipZ+.4*(h.cylEnd-h.tipZ)],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,i.fairing.y-i.fairing.h/2,i.fairing.z],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,p,h.cylEnd-2],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,i.hump?i.hump.y+i.hump.k*2.07:u*2.07,h.tipZ+.45*(h.cylEnd-h.tipZ)],label:"\xDCberschlagen"},{pos:[0,i.fin.y+i.fin.tip.h,i.fin.tip.le+1],label:"\xDCberschlagen"}];return{eye:Fv(i),lights:{left:[-c-.08,l+.05,o.tip.le+(o.tip.te-o.tip.le)*.5],right:[c+.08,l+.05,o.tip.le+(o.tip.te-o.tip.le)*.5],tail:[0,u*1.42+(h.y||0),d(21.6)+.06],beacon:[0,(i.hump?i.hump.y+i.hump.k*2.07:u*2.07)+.05,-2]},gear:{retractable:!0,transitSec:t.transitSec||10,maxImpact:t.maxImpact||3.8,maxCompression:.45,wheels:[{name:"nose",pos:[0,n,e.z],k:t.noseK,c:t.noseC,steer:40*Kn,steerMin:.08,brake:!1,retractable:!0},{name:"left",main:!0,pos:a(-1),k:t.mainK,c:t.mainC,brake:!0,retractable:!0},{name:"right",main:!0,pos:a(1),k:t.mainK,c:t.mainC,brake:!0,retractable:!0}]},crashPoints:x}}var mi=Math.PI/180,u0={hull:{k:1,tipZ:-15.6,cylEnd:9,cuts:[-9.7,1.55,2.05,2.3,2.8,8,8.8],doors:[{z0:-10.5,z1:-9.7,y0:-.5,y1:1.05},{z0:8,z1:8.8,y0:-.5,y1:1.05},{z0:1.55,z1:2.05,y0:0,y1:.95},{z0:2.3,z1:2.8,y0:0,y1:.95}],rows:[{y:.45,z0:-9.2,z1:7.7,step:.5,skip:[[1.4,2.95]],h:.24,w:.17},{y:.62,z0:-10.1,z1:-10.1,step:1,h:.2,w:.15},{y:.62,z0:8.4,z1:8.4,step:1,h:.2,w:.15}]},wing:{y:-1.25,dihedral:5.5,flapFrac:.24,flapStart:1.9,root:{s:1.2,le:-3.6,te:3.05,t:.75},kink:{s:6.2,le:-1.4,te:2.7,t:.55},tip:{s:16.9,le:4.05,te:5.6,t:.18},winglet:{h:2.4,cant:10,sweep:1.95}},fairing:{w:3.4,h:.7,d:9,y:-1.9,z:.2},engines:[-1,1].map(i=>({x:i*5.75,y:-2.13,z:-4,r:1.2,len:4.3,pylonH:.75})),hstab:{y:.55,dihedral:6,root:{s:1.4,le:15.9,te:19.4,t:.32},tip:{s:6.25,le:19,te:20.5,t:.1}},fin:{y:1.35,root:{le:13.6,te:20.6,t:.4},tip:{h:6.1,le:18.6,te:21.1,t:.14}},gear:{nose:{y:-1.95,z:-11.1,len:1.42,r:.38,w:.26,dx:.24},mains:[-1,1].map(i=>({x:i*3.8,y:-1.1,z:1.5,len:2.07,r:.58,w:.4,bogie:"twin",retract:"in"}))},livery:{tail:"#1f4e9e",stripe:"#3d7fd6",band:"#1f4e9e",winglet:"#1f4e9e"}},d0={id:"a320",name:"Airbus A320neo",short:"A320NEO",build:i=>Br(u0,i),panel:"airbus",mass:58e3,inertia:[31e5,44e5,15e5],maneuver:{q:25*mi,p:60*mi,r:25*mi,authority:1.5,minAcc:.6},chaseDist:60,pilot:{suit:"#24324a",helmet:"#2e2219"},fbw:{pMax:15*mi,qMax:7*mi,gMax:2.5,gMin:-1,alphaMax:13*mi,bankMax:67*mi,bankHoldMax:33*mi},groundSpoilers:!0,aero:{S:122.6,b:35.8,c:4.29,CL0:.25,CLa:5.2,CLflap:1,alphaStall:15*mi,alphaStallNeg:12*mi,flapStallReduce:3*mi,CD0:.022,CDflap:.07,k:.04,CDgear:.02,CDwave:.03,CYb:-.9,CYdr:.2,Clb:-.1,Clda:.05,Clp:-.45,Clr:.12,Cm0:.05,Cma:-1.1,Cmde:.8,Cmq:-26,Cmflap:-.12,Cnb:.15,Cnda:0,Cndr:.06,Cnr:-.25,Cnp:-.02,stallWingDrop:.008,assistBankHold:.06,assistCnb:.1,assistPitchP:3.5,assistPitchI:1.5,assistGainRef:13e5,assistGainMin:.04,assistVminFactor:1.2},engine:{type:"jet",count:2,idleN:22,milAt:1,spoolUp:4.5,spoolDown:3,idleThrust:9e3,milThrust:24e4,abThrust:24e4,machLapse:[-.5,.25],gphIdle:180,gphMil:1900,gphAb:0},fuel:{capacity:4e3},flaps:{positions:[0,20,35],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:3},...kr(u0,{noseK:6e5,noseC:9e4,mainK:24e5,mainC:35e4}),vspeeds:{vs0:116,vs1:140,vr:145,vx:180,vy:250,vfe:200,vno:320,vne:350},starts:{air:{speed:124,throttle:.42,agl:1200,gearUp:!0},final:{speed:73,throttle:.38,flapIndex:2,dist:7e3}},efbFooter:"Schub: Leertaste/Shift \xB7 F Klappen \xB7 G Fahrwerk \xB7 B Bremse \xB7 Bodenspoiler automatisch"};var gi=Math.PI/180,ku=[[-26.6,-25.6],[-12.9,-11.9],[.4,1.4],[8.8,9.8]],zu=[[-21.2,-20.2],[-1.9,-.9],[10.2,11.2]],f0={hull:{k:1.85,tipZ:-36,cylEnd:13.4,cuts:[...ku.flat(),...zu.flat()],doors:[...ku.map(([i,t])=>({z0:i,z1:t,y0:-2.3,y1:.4})),...zu.map(([i,t])=>({z0:i,z1:t,y0:1,y1:3.2}))],rows:[{y:-.75,z0:-25,z1:11.6,step:.55,skip:ku.map(([i,t])=>[i-.2,t+.2]),h:.36,w:.24},{y:2.15,z0:-23,z1:12.2,step:.55,skip:zu.map(([i,t])=>[i-.2,t+.2]),h:.34,w:.24}]},wing:{y:-2.6,dihedral:5.6,flapFrac:.22,flapStart:4.3,root:{s:2.6,le:-14,te:6.5,t:2},kink:{s:13.5,le:-4.8,te:6,t:1.25},tip:{s:39.9,le:15.5,te:20,t:.35},winglet:{h:2,down:1.1,cant:0,sweep:1.6}},fairing:{w:7,h:1.4,d:22,y:-3.7,z:.5},engines:[-1,1].flatMap(i=>[{x:i*15.1,y:-3.78,z:-5.1,r:1.5,len:5.5,pylonH:1.8},{x:i*25.7,y:-2.5,z:3,r:1.5,len:5.5,pylonH:1.56}]),hstab:{y:1.2,dihedral:6,root:{s:1.2,le:26.5,te:33,t:.7},tip:{s:15.2,le:33.5,te:36.5,t:.22}},fin:{y:2.5,root:{le:21.5,te:35.5,t:.8},tip:{h:13,le:32,te:37.5,t:.3}},gear:{nose:{y:-3.5,z:-28,len:2.35,r:.65,w:.42,dx:.4},mains:[-1,1].flatMap(i=>[{x:i*6,y:-2.9,z:2,len:2.9,r:.7,w:.45,bogie:"quad",retract:"in"},{x:i*2.1,y:-3.6,z:5.5,len:2.2,r:.7,w:.45,bogie:"quad",retract:"fwd"}])},livery:{tail:"#0e5f78",stripe:"#e0b84a",band:"#0e5f78",winglet:"#0e5f78"}},p0={id:"a380",name:"Airbus A380",short:"A380",build:i=>Br(f0,i),panel:"airbus",mass:4e5,inertia:[85e6,13e7,55e6],maneuver:{q:15*gi,p:35*gi,r:15*gi,authority:1.5,minAcc:.3},chaseDist:125,pilot:{suit:"#24324a",helmet:"#2e2219"},fbw:{pMax:15*gi,qMax:6*gi,gMax:2.5,gMin:-1,alphaMax:13*gi,bankMax:67*gi,bankHoldMax:33*gi},groundSpoilers:!0,aero:{S:845,b:79.8,c:12,CL0:.25,CLa:5,CLflap:1,alphaStall:14.5*gi,alphaStallNeg:12*gi,flapStallReduce:3*gi,CD0:.022,CDflap:.07,k:.045,CDgear:.018,CDwave:.03,CYb:-.9,CYdr:.2,Clb:-.1,Clda:.05,Clp:-.45,Clr:.12,Cm0:.05,Cma:-1.1,Cmde:.8,Cmq:-26,Cmflap:-.12,Cnb:.15,Cnda:0,Cndr:.06,Cnr:-.25,Cnp:-.02,stallWingDrop:.006,assistBankHold:.06,assistCnb:.1,assistPitchP:3.5,assistPitchI:1.5,assistGainRef:25e6,assistGainMin:.04,assistVminFactor:1.2},engine:{type:"jet",count:4,idleN:22,milAt:1,spoolUp:5.5,spoolDown:3.5,idleThrust:32e3,milThrust:124e4,abThrust:124e4,machLapse:[-.5,.25],gphIdle:500,gphMil:5200,gphAb:0},fuel:{capacity:3e4},flaps:{positions:[0,20,35],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:2.5},...kr(f0,{noseK:65e5,noseC:7e5,mainK:16e6,mainC:22e5,transitSec:12,maxImpact:4.3}),vspeeds:{vs0:118,vs1:140,vr:150,vx:190,vy:250,vfe:200,vno:330,vne:350},starts:{air:{speed:130,throttle:.45,agl:1500,gearUp:!0},final:{speed:75,throttle:.42,flapIndex:2,dist:8e3}},efbFooter:"Schub: Leertaste/Shift \xB7 F Klappen \xB7 G Fahrwerk \xB7 B Bremse \xB7 nur lange Pisten (SFI)"};var xi=Math.PI/180,Hu=[[-26.8,-26],[-15.5,-14.7],[-1.5,-.7],[9.5,10.3]],m0={hull:{k:1.55,tipZ:-33,cylEnd:14,nose:"round",cuts:Hu.flat(),doors:Hu.map(([i,t])=>({z0:i,z1:t,y0:-1.3,y1:1.2})),cheat:[1.15,1.45,-32,18],rows:[{y:.75,z0:-27.6,z1:12,step:.55,skip:Hu.map(([i,t])=>[i-.2,t+.2]),h:.3,w:.21}]},cockpitHull:"hump",hump:{k:1,y:3.7,tipZ:-29,cylEnd:-10,taper:[[-10,1.98,2.07,3.7],[-6,1.75,1.6,3.3],[-2.5,1.2,.9,2.6],[-.5,.6,.4,2.3]],rows:[{y:4.15,z0:-24.5,z1:-11.5,step:.55,h:.24,w:.17}]},yoke:!0,wing:{y:-1.9,dihedral:7,flapFrac:.24,flapStart:3.4,root:{s:2.4,le:-11,te:5,t:1.7},kink:{s:11.5,le:-3.6,te:4.6,t:1.1},tip:{s:32.2,le:13.4,te:16.8,t:.3},winglet:{h:1.8,cant:25,sweep:1.4}},fairing:{w:6,h:1.2,d:18,y:-3.1,z:.5},engines:[-1,1].flatMap(i=>[{x:i*11.9,y:-2.77,z:-4.77,r:1.25,len:5,pylonH:1.54},{x:i*21.2,y:-1.46,z:2.87,r:1.25,len:5,pylonH:1.37}]),hstab:{y:1,dihedral:7,root:{s:1.2,le:22,te:28.5,t:.6},tip:{s:11,le:28.5,te:31.2,t:.2}},fin:{y:2.2,root:{le:19.5,te:31.5,t:.7},tip:{h:10.5,le:29,te:33.6,t:.25}},gear:{nose:{y:-2.9,z:-26,len:1.98,r:.62,w:.4,dx:.38},mains:[-1,1].flatMap(i=>[{x:i*5.3,y:-2,z:1,len:2.88,r:.62,w:.42,bogie:"quad",retract:"in"},{x:i*1.9,y:-2.8,z:4,len:2.08,r:.62,w:.42,bogie:"quad",retract:"fwd"}])},livery:{tail:"#c0392b",stripe:"#f4d03f",band:"#c0392b",winglet:"#c0392b",cheat:"#c0392b"}},g0={id:"b747",name:"Boeing 747-400",short:"B747-400",build:i=>Br(m0,i),panel:"airbus",boeing:!0,mass:3e5,inertia:[55e6,8e7,32e6],maneuver:{q:18*xi,p:40*xi,r:18*xi,authority:1.5,minAcc:.35},chaseDist:110,pilot:{suit:"#2a2a33",helmet:"#3a2a20"},fbw:{pMax:18*xi,qMax:6*xi,gMax:2.5,gMin:-1,alphaMax:13*xi,bankMax:60*xi,bankHoldMax:35*xi},groundSpoilers:!0,aero:{S:541,b:64.4,c:8.3,CL0:.25,CLa:5,CLflap:1,alphaStall:14.5*xi,alphaStallNeg:12*xi,flapStallReduce:3*xi,CD0:.023,CDflap:.07,k:.045,CDgear:.018,CDwave:.03,CYb:-.9,CYdr:.2,Clb:-.1,Clda:.05,Clp:-.45,Clr:.12,Cm0:.05,Cma:-1.1,Cmde:.8,Cmq:-26,Cmflap:-.12,Cnb:.15,Cnda:0,Cndr:.06,Cnr:-.25,Cnp:-.02,stallWingDrop:.006,assistBankHold:.06,assistCnb:.1,assistPitchP:3.5,assistPitchI:1.5,assistGainRef:11e6,assistGainMin:.04,assistVminFactor:1.2},engine:{type:"jet",count:4,idleN:22,milAt:1,spoolUp:5.5,spoolDown:3.5,idleThrust:25e3,milThrust:1e6,abThrust:1e6,machLapse:[-.5,.25],gphIdle:450,gphMil:4500,gphAb:0},fuel:{capacity:3e4},flaps:{positions:[0,20,30],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:2.5},...kr(m0,{noseK:45e5,noseC:5e5,mainK:13e6,mainC:17e5,transitSec:12,maxImpact:4.3}),vspeeds:{vs0:120,vs1:145,vr:155,vx:190,vy:250,vfe:200,vno:340,vne:365},starts:{air:{speed:130,throttle:.45,agl:1500,gearUp:!0},final:{speed:77,throttle:.42,flapIndex:2,dist:8e3}},efbFooter:"Schub: Leertaste/Shift \xB7 F Klappen \xB7 G Fahrwerk \xB7 B Bremse \xB7 nur lange Pisten (SFI)"};var Ac=class{constructor(t){this.canvas=t,this.down=new Set,this.queue=[],this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.rightDown=!1,this.leftDown=!1,this.locked=!1,this.enabled=!1;let e=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);window.addEventListener("keydown",r=>{this.enabled&&(e.has(r.code)&&r.preventDefault(),r.repeat||this.queue.push(r.code),this.down.add(r.code))}),window.addEventListener("keyup",r=>{this.down.delete(r.code)}),window.addEventListener("blur",()=>this.down.clear()),document.addEventListener("mousemove",r=>{this.enabled&&(this.locked||this.leftDown)&&(this.mouseDX+=r.movementX,this.mouseDY+=r.movementY)}),t.addEventListener("mousedown",r=>{r.button===2&&(this.rightDown=!0),r.button===0&&(this.leftDown=!0)}),window.addEventListener("mouseup",r=>{r.button===2&&(this.rightDown=!1),r.button===0&&(this.leftDown=!1)}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{this.enabled&&(this.wheel+=Math.sign(r.deltaY),r.preventDefault())},{passive:!1}),this.touches=new Map,this.pinchDist=0,this.lastTap=0,this.tapStart=null;let n=()=>{let[r,a]=[...this.touches.values()];return Math.hypot(r.x-a.x,r.y-a.y)};t.addEventListener("touchstart",r=>{r.preventDefault();for(let a of r.changedTouches)this.touches.set(a.identifier,{x:a.clientX,y:a.clientY});if(this.touches.size===2&&(this.pinchDist=n()),!!this.enabled){if(this.touches.size===3){this.queue.push("Escape"),this.tapStart=null;return}if(this.touches.size===1){let a=r.changedTouches[0];this.tapStart={x:a.clientX,y:a.clientY,time:performance.now()}}else this.tapStart=null}},{passive:!1}),t.addEventListener("touchmove",r=>{r.preventDefault();for(let a of r.changedTouches){let o=this.touches.get(a.identifier);o&&(this.enabled&&this.touches.size===1&&(this.mouseDX+=(a.clientX-o.x)*1.4,this.mouseDY+=(a.clientY-o.y)*1.4),o.x=a.clientX,o.y=a.clientY)}if(this.touches.size===2){let a=n();this.enabled&&this.pinchDist>0&&(this.wheel-=(a-this.pinchDist)/40),this.pinchDist=a}},{passive:!1});let s=r=>{r.preventDefault();for(let o of r.changedTouches)this.touches.delete(o.identifier);this.touches.size<2&&(this.pinchDist=0);let a=this.tapStart;if(this.enabled&&a&&this.touches.size===0&&r.type==="touchend"){let o=r.changedTouches[0],c=performance.now();c-a.time<250&&Math.hypot(o.clientX-a.x,o.clientY-a.y)<12&&(c-this.lastTap<350?(this.queue.push("KeyV"),this.lastTap=0):this.lastTap=c)}this.touches.size===0&&(this.tapStart=null)};t.addEventListener("touchend",s,{passive:!1}),t.addEventListener("touchcancel",s,{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t})}key(t){return this.down.has(t)}shift(){return this.down.has("ShiftLeft")||this.down.has("ShiftRight")}takePresses(){let t=this.queue;return this.queue=[],t}takeMouse(){let t=[this.mouseDX,this.mouseDY,this.wheel];return this.mouseDX=this.mouseDY=this.wheel=0,t}requestLock(){try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){document.pointerLockElement&&document.exitPointerLock()}reset(){this.down.clear(),this.queue=[],this.touches.clear(),this.pinchDist=0,this.tapStart=null,this.takeMouse()}};var Rc=class{constructor(){this.ctx=null,this.volume=.8,this.ready=!1,this._lastScrape=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination),this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=1800,this.cabin.connect(this.master);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0),r=0;for(let p=0;p<s.length;p++){let y=Math.random()*2-1;r=.98*r+.02*y,s[p]=y*.5+r*4}this.noiseBuf=n;let a=()=>{let p=e.createBufferSource();return p.buffer=n,p.loop=!0,p.start(),p};this.engOsc=e.createOscillator(),this.engOsc.type="sawtooth",this.engSub=e.createOscillator(),this.engSub.type="square",this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.Q.value=4,this.engGain=e.createGain(),this.engGain.gain.value=0;let o=e.createGain();o.gain.value=.5,this.engOsc.connect(this.engFilter),this.engSub.connect(o),o.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.cabin),this.engOsc.start(),this.engSub.start(),this.propOsc=e.createOscillator(),this.propOsc.type="triangle",this.propGain=e.createGain(),this.propGain.gain.value=0,this.propOsc.connect(this.propGain),this.propGain.connect(this.cabin),this.propOsc.start();let c=a();this.engNoiseFilter=e.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.Q.value=.8,this.engNoiseGain=e.createGain(),this.engNoiseGain.gain.value=0,c.connect(this.engNoiseFilter),this.engNoiseFilter.connect(this.engNoiseGain),this.engNoiseGain.connect(this.cabin);let l=a();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.Q.value=.6,this.windGain=e.createGain(),this.windGain.gain.value=0,l.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master);let h=a();this.rumbleFilter=e.createBiquadFilter(),this.rumbleFilter.type="lowpass",this.rumbleFilter.frequency.value=140,this.rumbleGain=e.createGain(),this.rumbleGain.gain.value=0,h.connect(this.rumbleFilter),this.rumbleFilter.connect(this.rumbleGain),this.rumbleGain.connect(this.master),this.hornOsc=e.createOscillator(),this.hornOsc.type="square",this.hornOsc.frequency.value=1550;let u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=1550,u.Q.value=3,this.hornGain=e.createGain(),this.hornGain.gain.value=0,this.hornOsc.connect(u),u.connect(this.hornGain),this.hornGain.connect(this.master),this.hornOsc.start(),this.flapOsc=e.createOscillator(),this.flapOsc.type="sawtooth",this.flapOsc.frequency.value=180;let f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=600,this.flapGain=e.createGain(),this.flapGain.gain.value=0,this.flapOsc.connect(f),f.connect(this.flapGain),this.flapGain.connect(this.master),this.flapOsc.start(),this.whineOsc=e.createOscillator(),this.whineOsc.type="sine",this.whineGain=e.createGain(),this.whineGain.gain.value=0,this.whineOsc.connect(this.whineGain),this.whineGain.connect(this.cabin),this.whineOsc.start();let d=a();this.abFilter=e.createBiquadFilter(),this.abFilter.type="lowpass",this.abFilter.frequency.value=160,this.abGain=e.createGain(),this.abGain.gain.value=0,d.connect(this.abFilter),this.abFilter.connect(this.abGain),this.abGain.connect(this.master),this.ready=!0}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}mute(t){if(!this.ready)return;let e=this.ctx.currentTime;if(t)for(let n of[this.engGain,this.propGain,this.engNoiseGain,this.windGain,this.rumbleGain,this.hornGain,this.flapGain,this.whineGain,this.abGain])n.gain.setTargetAtTime(0,e,.08)}update(t){if(!this.ready)return;let e=this.ctx.currentTime,n=t.state,s=t.rpm,r=t.engineRunning&&!t.crashed;t.spec.engine.type==="jet"?this.updateJet(t,e,r):(this.whineGain.gain.setTargetAtTime(0,e,.1),this.abGain.gain.setTargetAtTime(0,e,.1),this.updatePiston(t,e,s,r));let a=n.tas||0;this.windFilter.frequency.setTargetAtTime(400+a*18,e,.1),this.windGain.gain.setTargetAtTime(t.crashed?0:Math.min(.32,(a/60)**2*.16),e,.1);let o=n.onGround&&!t.crashed?Math.min(.5,n.groundSpeedMs/20)*(n.surface==="asphalt"?.5:1):0;this.rumbleGain.gain.setTargetAtTime(o,e,.05),this.hornGain.gain.setTargetAtTime(n.stall&&!t.crashed?.11:0,e,.03),this.flapGain.gain.setTargetAtTime(t.flapsMoving?.03:0,e,.05)}updatePiston(t,e,n,s){let r=n/60*2;this.engOsc.frequency.setTargetAtTime(Math.max(20,r),e,.05),this.engSub.frequency.setTargetAtTime(Math.max(10,r/2),e,.05),this.engFilter.frequency.setTargetAtTime(250+n*.35,e,.05);let a=s?.1+.16*t.controls.throttle+n/2700*.08:0;this.engGain.gain.setTargetAtTime(a,e,.08),this.propOsc.frequency.setTargetAtTime(Math.max(10,n/60*2),e,.05),this.propGain.gain.setTargetAtTime(s?.05+.08*(n/2700):Math.min(.04,n/2e4),e,.08),this.engNoiseFilter.frequency.setTargetAtTime(300+n*.5,e,.1),this.engNoiseGain.gain.setTargetAtTime(s?.02+.05*t.controls.throttle:0,e,.1)}updateJet(t,e,n){let s=t.spool,r=t.ab;for(let a of[this.engGain,this.propGain])a.gain.setTargetAtTime(0,e,.1);this.whineOsc.frequency.setTargetAtTime(380+t.rpm*9,e,.15),this.whineGain.gain.setTargetAtTime(n?.025+.035*s:Math.min(.02,t.rpm/1500),e,.15),this.engNoiseFilter.frequency.setTargetAtTime(220+520*s,e,.15),this.engNoiseGain.gain.setTargetAtTime(n?.04+.16*s:0,e,.2),this.abGain.gain.setTargetAtTime(n?r*.55:0,e,.25)}burst({freq:t=800,q:e=1,dur:n=.2,gain:s=.3,type:r="bandpass",toCabin:a=!1}){if(!this.ready)return;let o=this.ctx,c=o.currentTime,l=o.createBufferSource();l.buffer=this.noiseBuf;let h=o.createBiquadFilter();h.type=r,h.frequency.value=t,h.Q.value=e;let u=o.createGain();u.gain.setValueAtTime(s,c),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h),h.connect(u),u.connect(a?this.cabin:this.master),l.start(c,Math.random()),l.stop(c+n+.05)}tone(t,e,n=.12,s="sine",r=0){if(!this.ready)return;let a=this.ctx,o=a.currentTime+r,c=a.createOscillator();c.type=s,c.frequency.value=t;let l=a.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(this.master),c.start(o),c.stop(o+e+.05)}touchdown(t){this.burst({freq:2200,q:2,dur:.18+t*.2,gain:.08+t*.25}),this.burst({freq:120,q:.7,dur:.25,gain:.2+t*.4,type:"lowpass"})}scrape(){let t=performance.now();t-this._lastScrape<250||(this._lastScrape=t,this.burst({freq:1400,q:.5,dur:.3,gain:.15}))}crash(){this.burst({freq:90,q:.5,dur:1.6,gain:.9,type:"lowpass"}),this.burst({freq:900,q:.4,dur:1,gain:.5}),this.burst({freq:3e3,q:.6,dur:.6,gain:.25})}explosion(){this.burst({freq:55,q:.4,dur:3.2,gain:1,type:"lowpass"}),this.burst({freq:160,q:.5,dur:2.2,gain:.7,type:"lowpass"}),this.burst({freq:1800,q:.3,dur:1.4,gain:.35})}click(){this.burst({freq:3e3,q:4,dur:.04,gain:.12,toCabin:!0})}chime(){this.tone(880,.35,.1),this.tone(1320,.5,.08,"sine",.12)}},Cc=class{constructor(){this.enabled=!0,this.voice=null,this._pick(),window.speechSynthesis&&(window.speechSynthesis.onvoiceschanged=()=>this._pick())}_pick(){if(!window.speechSynthesis)return;let t=window.speechSynthesis.getVoices();this.voice=t.find(e=>e.lang&&e.lang.toLowerCase().startsWith("de"))||null}say(t){if(!this.enabled||!window.speechSynthesis)return;window.speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(t);e.lang="de-DE",this.voice&&(e.voice=this.voice),e.rate=1.05,window.speechSynthesis.speak(e)}stop(){window.speechSynthesis&&window.speechSynthesis.cancel()}};var Ov=i=>i.airport.elev*3.281,to=[{id:"basics",title:"Lektion 1: Cockpit & Start",desc:"Instrumente kennenlernen, Parkbremse l\xF6sen, Startlauf und Steigflug.",start:{airport:"SFI",start:"runway",parkingBrake:!0},steps:[{title:"Willkommen im Cockpit!",body:"Schau dich mit der Maus um (iPad: wischen). Rechte Maustaste zoomt (iPad: zwei Finger spreizen). Dieses Tablet zeigt dir jeden Schritt an.",check:i=>i.t>9},{title:"Die sechs Hauptinstrumente",body:`Oben: Fahrtmesser, k\xFCnstlicher Horizont, H\xF6henmesser.
Unten: Wendezeiger, Kurskreisel, Variometer.`,check:i=>i.t>10},{title:"Parkbremse l\xF6sen",body:"Dr\xFCcke P. Die gelbe Lampe PARK BRK oben am Panel geht aus.",check:i=>!i.fm.controls.parkingBrake},{title:"Klappen: ABHEBEN",body:"Dr\xFCcke F, bis unter der Karte in der Panelmitte ABHEBEN leuchtet. Der Klappenhebel daneben rastet ein.",check:i=>i.fm.flapIndex===1},{title:"Vollgas geben",body:"Halte die LEERTASTE, bis der Gashebel ganz drin ist. Der Drehzahlmesser zeigt etwa 2300 RPM.",check:i=>i.fm.controls.throttle>.95},{title:"Spur halten",body:"Halte die Mittellinie mit Q und E (Seitenruder). Beobachte den Fahrtmesser oben links.",check:i=>i.st.iasKt>50},{title:"Abheben!",body:"Ab 55 Knoten: halte S gedr\xFCckt und hebe die Nase sanft an.",check:i=>!i.st.onGround&&i.st.aglFt>60},{title:"Steigflug",body:"Steige mit 70 bis 80 Knoten. Halte die Fl\xFCgel mit A und D gerade. Ziel: 1000 Fu\xDF \xFCber dem Platz.",check:i=>i.st.altFt-Ov(i)>1e3},{title:"Klappen: FLIEGEN",body:"Sicher in der Luft: Dr\xFCcke F, bis FLIEGEN leuchtet. Die Klappen fahren ein.",check:i=>i.fm.flapIndex===0},{title:"Reiseflug",body:"Gas zur\xFCck mit SHIFT auf etwa 2300 RPM. Dr\xFCcke die Nase mit W leicht nach unten, bis der Horizont gerade ist.",check:i=>i.hold(i.fm.rpm<2450&&Math.abs(i.st.pitch)<6,3)},{title:"Trimmen",body:"Lass W und S los: Die Flughilfe trimmt automatisch und h\xE4lt die H\xF6he, Variometer nahe null. Ohne Flughilfe trimmst du selbst mit Pfeil hoch und runter.",check:i=>i.hold(Math.abs(i.st.vsLag)<200&&Math.abs(i.fm.controls.elevator)<.05,4)},{title:"Lektion geschafft!",body:"Stark! Fliege frei weiter oder \xF6ffne mit ESC das Men\xFC und starte Lektion 2.",final:!0}]},{id:"turns",title:"Lektion 2: Kurven & Navigation",desc:"Koordinierte Kurven, Kurs halten und mit dem GPS einen anderen Platz finden.",start:{airport:"SFI",start:"air"},steps:[{title:"Geradeausflug",body:"Du fliegst in 1600 Fu\xDF \xFCber Grund. Lass die Steuerung los und beobachte den k\xFCnstlichen Horizont.",check:i=>i.t>7},{title:"Rechtskurve",body:"Neige das Flugzeug mit D auf etwa 20 Grad nach rechts. Die Querlage liest du oben am k\xFCnstlichen Horizont ab.",check:i=>i.hold(i.st.roll>14,1.5)},{title:"Kurve halten",body:"Lass die Tasten los: Das Flugzeug h\xE4lt die Schr\xE4glage und die H\xF6he. Warte, bis der Kurskreisel etwa 165 zeigt.",check:i=>i.headingNear(i.startHdg+90,12)},{title:"Ausleiten",body:"Stelle die Fl\xFCgel mit A wieder gerade.",check:i=>i.hold(Math.abs(i.st.roll)<5,1.5)},{title:"Linkskurve",body:"Jetzt eine Linkskurve mit A zur\xFCck auf Kurs 075. Etwas Seitenruder mit Q h\xE4lt die Kugel im Wendezeiger mittig.",check:i=>i.headingNear(i.startHdg,10)&&Math.abs(i.st.roll)<10},{title:"Navigation mit GPS",body:"Die Karte in der Mitte zeigt pinke Flugh\xE4fen. Fliege nach Seehafen (SEH). Unten im GPS stehen Entfernung und Kurs.",check:i=>i.distTo("SEH")<3500},{title:"Seehafen in Sicht!",body:"Sehr gut navigiert. In Lektion 3 lernst du das Landen.",final:!0}]},{id:"landing",title:"Lektion 3: Landeanflug",desc:"Endanflug mit Klappen, Sinkrate mit dem Gas steuern, abfangen und ausrollen.",start:{airport:"SFI",start:"final"},steps:[{title:"Endanflug",body:"Du bist im Endanflug auf Sonnenfeld. Halte 65 bis 70 Knoten und ziele auf den Anfang der Piste.",check:i=>i.t>7},{title:"Klappen: LANDEN",body:"Dr\xFCcke F, bis unter der Karte LANDEN leuchtet. Die Nase senkt sich etwas und das Flugzeug sinkt steiler, das ist gewollt.",check:i=>i.fm.flapIndex===2},{title:"Gleitweg",body:"Sinkrate mit dem Gas steuern: etwa 500 Fu\xDF pro Minute am Variometer. Mit W und S h\xE4ltst du die Geschwindigkeit.",check:i=>i.st.aglFt<280},{title:"Gas raus",body:"\xDCber der Schwelle das Gas ganz raus mit SHIFT.",check:i=>i.st.aglFt<40||i.st.onGround},{title:"Abfangen",body:"Kurz \xFCber der Piste sanft mit S ziehen, bis die Nase leicht oben ist. Lass das Flugzeug aufsetzen.",check:i=>i.st.onGround&&i.fm._groundRoll>1},{title:"Ausrollen",body:"Gelandet! Halte B zum Bremsen, bis das Flugzeug steht.",check:i=>i.st.onGround&&i.st.gs<2},{title:"Gl\xFCckwunsch, Pilot!",body:"Alle Lektionen abgeschlossen. Im Freeflight wartet die ganze Insel auf dich.",final:!0}]}],Pc=class{constructor(t,e){this.lesson=t,this.game=e,this.index=-1,this.t=0,this.holdT=0,this.startHdg=e.player.fm.state.hdg,this.next()}get step(){return this.lesson.steps[this.index]}next(){this.index++,this.t=0,this.holdT=0;let t=this.step;if(!t)return;let e=this.lesson.steps.length;this.game.player.panel.efb.setPage({header:this.lesson.title.split(":")[0].toUpperCase(),progress:`${Math.min(this.index+1,e)}/${e}`,title:t.title,body:t.body,footer:t.final?"ESC: Men\xFC":"Aufgabe erf\xFCllen, um weiterzukommen",accent:t.final?"#2fae5b":"#3a8ee6"}),this.game.voice.say(`${t.title} ${t.body}`)}update(t){let e=this.step;if(!e||e.final)return;this.t+=t;let n=this.game.player.fm,s=this.game.world,r={t:this.t,fm:n,st:n.state,airport:this.game.startAirport,startHdg:this.startHdg,hold:(a,o)=>(this.holdT=a?this.holdT+t:0,this.holdT>=o),headingNear:(a,o)=>{let c=((n.state.hdg-a)%360+540)%360-180;return Math.abs(c)<o},distTo:a=>{let o=s.airportById(a);return Math.hypot(o.x-n.pos.x,o.z-n.pos.z)}};e.check(r)&&(this.game.audio.chime(),this.next())}};var x0=new ie,_0=new Ve,y0=new bn,Bv=new L,xs=new Pt,Ic={},v0=new ie().makeScale(0,0,0),kv=new Pt("#77736e"),zv=new Pt("#1c1a19"),Hv=[[0,new Pt("#fffbe0")],[.12,new Pt("#ffd34a")],[.35,new Pt("#ff8a1e")],[.6,new Pt("#d0401a")],[.8,new Pt("#5a2a1e")],[1,new Pt("#2e2a28")]],Gv=[[0,new Pt("#fff1a0")],[.3,new Pt("#ffb02e")],[.7,new Pt("#f0561c")],[1,new Pt("#a8301a")]];function M0(i,t,e){for(let n=1;n<i.length;n++)if(t<=i[n][0]){let[s,r]=i[n-1],[a,o]=i[n];return e.copy(r).lerp(o,(t-s)/(a-s))}return e.copy(i[i.length-1][1])}var re=(i,t)=>i+Math.random()*(t-i);function Ws(i){let t=Math.random()*2-1,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t*t);return i.set(n*Math.cos(e),t,n*Math.sin(e))}var zr=class{constructor(t,e,n,s){this.mesh=new is(e,n,s),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Xh),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.items=[];for(let r=0;r<s;r++)this.items.push({alive:!1,p:new L,v:new L,rot:new L,spin:new L,dim:new L(1,1,1),color:new Pt,age:0,life:1,size:1,rest:!1,burn:0}),this.mesh.setMatrixAt(r,v0),this.mesh.setColorAt(r,xs.set("#ffffff"));this.next=0,t.add(this.mesh)}spawn(){let t=this.items.length;for(let n=0;n<t;n++){let s=(this.next+n)%t;if(!this.items[s].alive)return this.next=(s+1)%t,this.reset(this.items[s])}let e=this.items[this.next];return this.next=(this.next+1)%t,this.reset(e)}reset(t){return t.alive=!0,t.age=0,t.rest=!1,t.burn=0,t.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),t.spin.set(re(-2,2),re(-2,2),re(-2,2)),t}write(t,e,n,s,r,a){y0.set(e.rot.x,e.rot.y,e.rot.z),_0.setFromEuler(y0),x0.compose(e.p,_0,Bv.set(n,s,r)),this.mesh.setMatrixAt(t,x0),a&&this.mesh.setColorAt(t,a)}hide(t){this.mesh.setMatrixAt(t,v0)}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.items.forEach((t,e)=>{t.alive=!1,this.hide(e)}),this.flush()}},Lc=class{constructor(t,e){this.world=e,this.group=new dt,t.add(this.group);let n=new jn(1,0);this.fire=new zr(this.group,n,new Ze({color:"#ffffff",side:Ye}),140),this.flames=new zr(this.group,n,new Ze({color:"#ffffff"}),160),this.smoke=new zr(this.group,n,new ue({color:"#ffffff",flatShading:!0}),240),this.debris=new zr(this.group,new pe(1,1,1),new ue({color:"#ffffff",flatShading:!0}),44),this.debris.mesh.castShadow=!0,this.light=new Ia("#ff9a3c",0,0,2),this.group.add(this.light),this.origin=new L,this.active=!1,this.t=0,this.water=!1,this._flameAcc=0,this._smokeAcc=0}groundY(t,e){return this.world.groundAt(t,e,Ic).h}start(t,e){this.clear(),this.active=!0,this.t=0;let n=this.groundY(t.x,t.z);this.water=Ic.type==="water",this.origin.set(t.x,Math.max(t.y,n+.8),t.z),this.light.position.copy(this.origin).y+=3;let s=e.clone().multiplyScalar(.18);s.y=Math.max(0,s.y);let r=new L;for(let c=0;c<12;c++){let l=this.fire.spawn();l.p.copy(this.origin).addScaledVector(Ws(r),1.2),l.v.copy(Ws(r)).multiplyScalar(re(3,8)).add(s),l.size=re(2.2,3.6),l.life=re(.35,.7)}let a=this.water?50:110;for(let c=0;c<a;c++){let l=this.fire.spawn();l.p.copy(this.origin).addScaledVector(Ws(r),re(.5,2.5)),Ws(r),r.y=Math.abs(r.y)*.8+.25,l.v.copy(r.normalize()).multiplyScalar(re(6,28)).add(s),l.size=re(.8,2.3),l.life=re(.9,2.2)}let o=["#f2f2f0","#f2f2f0","#f2f2f0","#2e5fa8","#9aa0a6","#3a3d42"];for(let c=0;c<40;c++){let l=this.debris.spawn();l.p.copy(this.origin).addScaledVector(Ws(r),1),Ws(r),r.y=Math.abs(r.y)*1.2+.35;let h=c<6||this.water&&c<12;l.v.copy(r.normalize()).multiplyScalar(this.water&&h?re(3,9):re(6,26)).add(s),l.dim.set(re(.15,.6),re(.04,.25),re(.2,.9)).multiplyScalar(h?2.4:1),l.spin.multiplyScalar(re(2,6)),l.color.set(o[c%o.length]),l.burn=Math.random()<.6?re(2,6):0,l.base=l.color.clone()}if(this.water)for(let c=0;c<70;c++){let l=this.smoke.spawn();l.p.copy(this.origin).addScaledVector(Ws(r),1.5),l.p.y=this.origin.y,l.v.set(re(-5,5),re(10,24),re(-5,5)).add(s),l.size=re(.8,1.8),l.life=re(1.4,2.6),l.color.set("#f4f8fb"),l.kind="spray"}}update(t){if(!this.active)return;this.t+=t;let e=this.t,n=new L,s=this.water?0:Math.max(.25,1-e/40),r=2600*Math.exp(-e*4);if(this.light.intensity=r+(e>.3?220*s*(.75+.25*Math.sin(e*23)*Math.sin(e*7.3)):0),this.fire.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){if(l.alive=!1,this.fire.hide(h),!this.water&&Math.random()<.35){let y=this.smoke.spawn();y.p.copy(l.p),y.v.set(re(-1,1),re(2,4),re(-1,1)),y.size=l.size*.4,y.life=re(3,6),y.color.set("#4a4542"),y.kind="smoke"}return}l.v.multiplyScalar(Math.max(0,1-2.6*t)),l.v.y+=5*t,l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t*.3);let f=.45+1.4*(1-(1-Math.min(1,u*2.5))**2),d=u>.75?Math.max(0,(1-u)/.25):1,p=l.size*f*(.35+.65*d);this.fire.write(h,l,p,p*.9,p,M0(Hv,u,xs))}),!this.water&&e>.25)for(this._flameAcc+=t*40*s;this._flameAcc>=1;){this._flameAcc-=1;let l=this.flames.spawn(),h=Math.random()<.3?this.debris.items[Math.floor(Math.random()*12)]:null;h&&h.alive&&h.rest?l.p.copy(h.p):l.p.copy(this.origin).add(n.set(re(-2.5,2.5),0,re(-2.5,2.5))),l.p.y=Math.max(l.p.y,this.groundY(l.p.x,l.p.z))+re(0,.6),l.v.set(re(-.6,.6),re(2,4.5),re(-.6,.6)),l.size=re(.8,2)*(h?.5:1),l.life=re(.5,1.2)}if(this.flames.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){l.alive=!1,this.flames.hide(h);return}l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t);let f=l.size*Math.sin(Math.PI*Math.min(1,u*1.15+.08));this.flames.write(h,l,f*.8,f*1.5,f*.8,M0(Gv,u,xs))}),!this.water&&e>.4)for(this._smokeAcc+=t*9*Math.max(.4,s);this._smokeAcc>=1;){this._smokeAcc-=1;let l=this.smoke.spawn();l.p.copy(this.origin).add(n.set(re(-1.5,1.5),re(.5,2),re(-1.5,1.5))),l.v.set(re(-.5,.5),re(3,5),re(-.5,.5)),l.size=re(.7,1.3),l.life=re(7,11),l.color.set(Math.random()<.5?"#383634":"#4a4643"),l.kind="smoke"}let a=this.world.wind,o=Math.sin((a.fromDeg+180)*Math.PI/180)*(a.speed+1.2),c=-Math.cos((a.fromDeg+180)*Math.PI/180)*(a.speed+1.2);this.smoke.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){l.alive=!1,this.smoke.hide(h);return}if(l.kind==="spray"){l.v.y-=9.81*t,l.p.addScaledVector(l.v,t);let x=l.size*(1+u)*(u>.6?(1-u)/.4:1);this.smoke.write(h,l,x,x,x,l.color);return}let f=Math.min(1,l.age/3);l.p.x+=(l.v.x+o*f)*t,l.p.z+=(l.v.z+c*f)*t,l.p.y+=l.v.y*t,l.v.multiplyScalar(Math.max(0,1-.15*t)),l.rot.addScaledVector(l.spin,t*.15);let d=1+u*3.2,p=u>.8?(1-u)/.2:Math.min(1,l.age*3),y=l.size*d*p;xs.copy(l.color).lerp(kv,u*.8),this.smoke.write(h,l,y,y*.85,y,xs)}),this.debris.items.forEach((l,h)=>{if(l.alive){if(l.age+=t,!l.rest){l.v.y-=9.81*t,l.v.multiplyScalar(Math.max(0,1-.08*t)),l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t);let u=this.groundY(l.p.x,l.p.z)+l.dim.y*.5;if(l.p.y<u){if(l.p.y=u,Ic.type==="water"){if(h>=12){l.alive=!1,this.debris.hide(h);return}l.rest=!0,l.burn=0,l.rot.x=0,l.rot.z=0,l.p.y=Ic.h+l.dim.y*.3}l.v.y=Math.abs(l.v.y)*.3,l.v.x*=.5,l.v.z*=.5,l.spin.multiplyScalar(.5),l.v.lengthSq()<1.5&&(l.rest=!0,l.rot.x=0,l.rot.z=0)}}if(l.burn>0){let u=Math.min(1,l.age/l.burn);xs.copy(l.base).lerp(zv,u)}else xs.copy(l.color);this.debris.write(h,l,l.dim.x,l.dim.y,l.dim.z,xs)}}),this.fire.flush(),this.flames.flush(),this.smoke.flush(),this.debris.flush()}clear(){this.active=!1,this.light.intensity=0,this._flameAcc=this._smokeAcc=0;for(let t of[this.fire,this.flames,this.smoke,this.debris])t.clear()}};var Vv=`
  <div class="hud-top">
    <div class="hud-badges" data-k="badges"></div>
    <div class="hud-hdg"><span data-k="hdg">000</span><small>\xB0</small></div>
    <div class="hud-badges right" data-k="badges2"></div>
  </div>
  <div class="hud-side left">
    <div class="hud-big"><small>FAHRT</small><b data-k="ias">0</b><i>kt</i></div>
    <div class="hud-row" data-k="mach"></div>
    <div class="hud-row" data-k="gload"></div>
  </div>
  <div class="hud-side right">
    <div class="hud-big"><small>H\xD6HE</small><b data-k="alt">0</b><i>ft</i></div>
    <div class="hud-row" data-k="vs"></div>
    <div class="hud-row" data-k="agl"></div>
  </div>
  <div class="hud-warn" data-k="warn"></div>
  <div class="hud-flash" data-k="flash"></div>
  <div class="hud-bottom">
    <div class="hud-card">
      <small>SCHUB</small>
      <div class="hud-bar"><div data-k="thrBar"></div></div>
      <div class="hud-row"><b data-k="thr">0 %</b><span data-k="eng"></span></div>
    </div>
    <div class="hud-card wide" data-k="efbCard">
      <small data-k="efbHead"></small>
      <div class="hud-efb-title" data-k="efbTitle"></div>
      <div class="hud-efb-body" data-k="efbBody"></div>
    </div>
    <div class="hud-card">
      <div class="hud-row"><small>KLAPPEN</small><b data-k="flaps"></b></div>
      <div class="hud-row"><small>FAHRWERK</small><b data-k="gear"></b></div>
      <div class="hud-row"><small>TANK</small><b data-k="fuel"></b></div>
    </div>
  </div>`,Dc=class{constructor(){this.el=document.createElement("div"),this.el.id="hud",this.el.className="hidden",this.el.innerHTML=Vv,document.body.appendChild(this.el),this.k={};for(let t of this.el.querySelectorAll("[data-k]"))this.k[t.dataset.k]=t;this.visible=!1,this.acc=0,this.cache={}}show(t){t!==this.visible&&(this.visible=t,this.el.classList.toggle("hidden",!t),this.acc=1)}set(t,e,n="textContent"){let s=t+n;this.cache[s]!==e&&(this.cache[s]=e,this.k[t][n]=e)}update(t,e,n){if(!this.visible||(this.acc+=t,this.acc<1/15))return;this.acc=0;let s=e.fm,r=s.state,a=s.spec,o=s.controls,c=a.engine.type==="jet";this.set("ias",String(Math.max(0,Math.round(r.iasKt||0)))),this.set("alt",Math.round(r.altFt||0).toLocaleString("de-DE")),this.set("hdg",String(Math.round(r.hdg||0)%360).padStart(3,"0"));let l=Math.round((r.vsFpm||0)/10)*10;this.set("vs",`${l>0?"\u25B2":l<0?"\u25BC":"\u25CF"} ${Math.abs(l).toLocaleString("de-DE")} ft/min`),this.set("agl",!r.onGround&&r.aglFt<2500?`Boden ${Math.round(r.aglFt)} ft`:""),this.set("mach",c?`Mach ${(r.mach||0).toFixed(2)}`:`${Math.round(s.rpm)} U/min`),this.set("gload",`${(r.gLoad||1).toFixed(1)} g \xB7 \u03B1 ${Math.round((r.alpha||0)*57.3)}\xB0`);let h=Math.round(o.throttle*100);this.set("thr",`${h} %`),this.k.thrBar.style.width=`${h}%`,this.k.thrBar.classList.toggle("ab",c&&s.ab>.05),this.set("eng",s.engineRunning?c&&s.ab>.05?"NACHBRENNER":"":"MOTOR AUS"),this.set("flaps",a.flaps.none?"\u2013":a.flaps.labels[s.flapIndex]+(s.flapsMoving?" \u2026":"")),this.set("gear",a.gear.retractable?s.gearPos>.99?"AUSGEFAHREN":s.gearPos<.01?"eingefahren":"f\xE4hrt \u2026":"fest");let u=s.fuel.left+s.fuel.right;this.set("fuel",`${Math.round(u/a.fuel.capacity*100)} %`);let f=[];s.maneuver&&f.push('<span class="hud-badge man">MAN\xD6VER</span>'),s.assist||f.push('<span class="hud-badge">FLUGHILFE AUS</span>'),this.set("badges",f.join(""),"innerHTML");let d=[];o.parkingBrake?d.push('<span class="hud-badge">PARKBREMSE</span>'):o.brake>0&&d.push('<span class="hud-badge">BREMSE</span>'),this.set("badges2",d.join(""),"innerHTML");let p="";!r.onGround&&r.vsFpm<-1e3&&r.aglFt<3e3&&r.aglFt/(-r.vsFpm/60)<6?p="PULL UP":r.stall&&!s.maneuver?p="STALL":a.gear.retractable&&!r.onGround&&s.gearPos<.99&&r.aglFt<1e3&&r.vsFpm<-200&&r.iasKt<200?p="FAHRWERK!":!s.engineRunning&&!s.crashed?p="MOTOR AUS":u<a.fuel.capacity*.1&&(p="WENIG SPRIT"),this.set("warn",p),this.k.warn.classList.toggle("on",!!p);let y=e.panel.efb,x=y&&y.flash&&y.flash.until>performance.now()?y.flash:null;if(this.set("flash",x?x.text:""),this.k.flash.classList.toggle("on",!!x),y){let m=y.page;this.set("efbHead",m.header||""),this.set("efbTitle",m.title||""),this.set("efbBody",m.body||""),this.k.efbCard.classList.toggle("task",!!n)}}};var Nc=[{id:"c172",name:"Cessna 172 Skyhawk",spec:Zp,available:!0,info:"Schulflugzeug \xB7 festes Fahrwerk \xB7 124 kt"},{id:"cub",name:"Piper J-3 Cub",spec:Jp,available:!0,info:"Spornrad-Klassiker \xB7 65 PS \xB7 70 kt"},{id:"baron",name:"Beechcraft Baron 58",available:!1,info:"Zweimot \xB7 Einziehfahrwerk \xB7 bald verf\xFCgbar"},{id:"f22",name:"F-22 Raptor",spec:t0,available:!0,info:"Kampfjet \xB7 Nachbrenner \xB7 Schubvektor"},{id:"a320",name:"Airbus A320neo",spec:d0,available:!0,info:"Verkehrsflugzeug \xB7 2 Triebwerke \xB7 Fly-by-Wire"},{id:"b747",name:"Boeing 747-400",spec:g0,available:!0,info:"Jumbo-Jet \xB7 4 Triebwerke \xB7 Oberdeck"},{id:"a380",name:"Airbus A380",spec:p0,available:!0,info:"Doppelstock-Riese \xB7 4 Triebwerke"}],S0={low:{pixelRatio:.75,shadowSize:1024},medium:{pixelRatio:1.25,shadowSize:2048},high:{pixelRatio:2,shadowSize:4096}},Fc=class{constructor(t,e){this.canvas=t,this.ui=e,this.renderer=new jl({canvas:t,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=xn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cs,this.scene=new oa,this.camera=new _n(Qe.fov,1,.03,6e4),this.menuCam=new _n(55,1,1,6e4),this.input=new Ac(t),this.audio=new Rc,this.voice=new Cc,this.state="loading",this.lastT=performance.now(),this.menuT=0,this.crashTimer=0,this.tutorial=null,this.flightCfg=null,this.ignoreUnlock=!1,window.addEventListener("resize",()=>this.resize()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.state==="flying"&&!this.ignoreUnlock&&this.pause(),this.ignoreUnlock=!1}),t.addEventListener("click",()=>{this.state==="flying"&&!this.input.locked&&this.input.requestLock()})}async load(t){let e=()=>new Promise(r=>setTimeout(r,16));t(.05,"Insel wird erzeugt \u2026"),await e(),this.world=new cc(this.scene),t(.4,"Flugh\xE4fen & W\xE4lder \u2026"),await e();let n=Cn("#ffffff",{vertexColors:!0}),s=r=>{let o=r()<.3?jp(Math.floor(r()*4)):Kp(Math.floor(r()*4)),c=pp(o,n);return c.castShadow=!0,c.receiveShadow=!0,c};this.world.buildDetails(s,zc[Qe.trees]??1),t(.7,"Karten & Instrumente \u2026"),await e(),this.mapImage=this.world.createMapImage(1024),this.player=null,this.setAircraft("c172"),this.player.model.visible=!1,this.explosion=new Lc(this.scene,this.world),this.crashCam=null,this.hud=new Dc,this.world.setEnvironment({time:"evening",clouds:"few",wind:"light"}),this.applySettings(),t(.95,"Shader werden vorbereitet \u2026"),await e(),this.resize(),this.renderer.compile(this.scene,this.menuCam),t(1,"Bereit"),this.state="menu",this.loop()}applySettings(){let t=S0[Qe.quality]||S0.medium;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatio)),this.world.sky.setShadows(!!Qe.shadows,t.shadowSize),this.renderer.shadowMap.enabled=!!Qe.shadows,this.renderer.shadowMap.needsUpdate=!0,this.scene.traverse(e=>{e.material&&!Array.isArray(e.material)&&(e.material.needsUpdate=!0)}),this.camera.fov=Qe.fov,this.camera.updateProjectionMatrix(),this.audio.setVolume(Qe.volume),this.voice.enabled=!!Qe.voice,this.player&&(this.player.fm.assist=Qe.assist!==!1),this.resize()}rebuildTrees(){this.world.scenery.buildTrees(zc[Qe.trees]??1)}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1);for(let n of[this.camera,this.menuCam])n.aspect=t/e,n.updateProjectionMatrix()}startPosition(t,e){let n=this.world.wind,s=t.length,r=!1;n.speed>0&&(e==="runway"||e==="final"||e==="air")&&(r=Math.cos($e.degToRad(n.fromDeg-t.heading))<-.1);let a=r?-1:1,o=(t.heading+(r?180:0))%360,c=new L;switch(e){case"apron":{let l=t.apron.s1-35,h=(t.apron.t0+t.apron.t1)/2-t.side*10;return t.toWorld(l,h,c),{x:c.x,z:c.z,headingDeg:(t.heading-90*t.side+360)%360,onGround:!0}}case"air":{let l=this.player.spec.starts?.air||{speed:50,throttle:.62,agl:490};return t.toWorld(a*(-s/2-4500),0,c),{x:c.x,z:c.z,y:t.elev+l.agl,headingDeg:o,onGround:!1,speed:l.speed,throttle:l.throttle,pitchDeg:0,gearUp:!!l.gearUp}}case"final":{let l=this.player.spec.starts?.final||{speed:36,throttle:.3,flapIndex:1,dist:2600},h=Math.tan($e.degToRad(3)),u=300;for(let f=300;f<=l.dist&&(t.toWorld(a*(-s/2-f),0,c),!(t.elev+f*h+18-this.world.groundAt(c.x,c.z,{}).h<40));f+=100)u=f;return u=Math.max(u,Math.min(l.dist,1200)),t.toWorld(a*(-s/2-u),0,c),{x:c.x,z:c.z,y:t.elev+u*Math.tan($e.degToRad(3))+18,headingDeg:o,onGround:!1,speed:l.speed,throttle:l.throttle,flapIndex:l.flapIndex,pitchDeg:-3}}default:return t.toWorld(a*(-s/2+28),0,c),{x:c.x,z:c.z,headingDeg:o,onGround:!0}}}setAircraft(t){let e=Nc.find(n=>n.id===t&&n.available)||Nc[0];this.player&&this.player.spec===e.spec||(this.player&&(this.camera.parent&&this.camera.parent.remove(this.camera),this.player.dispose(this.scene)),this.player=new Ec(this.scene,this.world,e.spec,this.mapImage),this.player.head.add(this.camera),this.camera.position.set(0,0,0),this.camera.quaternion.identity(),this.player.fm.assist=Qe.assist!==!1,this.player.setView(this.viewMode||"cockpit"),this.player.fm.maneuver=!!this.maneuverMode)}startFlight(t){this.setAircraft(t.aircraft||"c172"),this.flightCfg=t,this.audio.init(),this.world.setEnvironment({time:t.time,clouds:t.clouds,wind:t.wind});let e=this.world.airportById(t.airport);this.startAirport=e;let n=this.startPosition(e,t.start),s=this.player.fm;if(s.reset(n),(t.parkingBrake||t.start==="apron")&&(s.controls.parkingBrake=!0),this.endCrashCam(),this.player.model.visible=!0,this.player.resetView(),this.player.acc=0,this.player.shake=0,this.player.input={elevator:0,aileron:0,rudder:0},this.player.panel.efb.flash=null,this.crashTimer=0,this.tutorial=null,this.voice.stop(),t.lesson){let r=to.find(a=>a.id===t.lesson);this.tutorial=new Pc(r,this)}else this.freeflightPage(!0);this.input.reset(),this.input.enabled=!0,this.state="flying",this.input.requestLock(),this.ui.onFlightStarted()}freeflightPage(t){let e=this.player.fm,n=this.world.nearestAirport(e.pos.x,e.pos.z),s=n.airport,r=Math.atan2(s.x-e.pos.x,-(s.z-e.pos.z))*180/Math.PI;r<0&&(r+=360);let a=this.world.wind,o=a.speed>0?`Wind ${String(Math.round(a.fromDeg)).padStart(3,"0")}\xB0 / ${Math.round(a.speed*1.944)} kt`:"Wind ruhig";this.player.panel.efb.setPage({header:`FREEFLIGHT \xB7 ${this.player.spec.short||(this.player.spec.id==="cub"?"J-3 CUB":"C172")}`,progress:"",title:n.dist<2500?`${s.name} (${s.id})`:`N\xE4chster Platz: ${s.name}`,body:`${(n.dist/1852).toFixed(1)} NM \xB7 Kurs ${String(Math.round(r)%360).padStart(3,"0")}\xB0 \xB7 Piste ${s.numberA}/${s.numberB}
${o} \xB7 Platzh\xF6he ${Math.round(s.elev*3.281)} ft`,footer:e.maneuver?"MAN\xD6VERMODUS \xB7 M zum Ausschalten":this.player.spec.efbFooter||(this.player.spec.flaps.none?"B Bremse (vorsichtig!) \xB7 P Parkbremse \xB7 Q/E am Boden lenken":"F Klappen \xB7 B Bremse \xB7 P Parkbremse \xB7 \u2191\u2193 Trimm"),accent:"#3a8ee6"})}freeflightPageSafe(){this.tutorial||this.freeflightPage(!1)}restart(){this.flightCfg&&(this.ui.hideOverlays(),this.startFlight(this.flightCfg))}pause(){this.state==="flying"&&(this.state="paused",this.input.enabled=!1,document.pointerLockElement&&(this.ignoreUnlock=!0,this.input.releaseLock()),this.audio.mute(!0),window.speechSynthesis&&window.speechSynthesis.pause(),this.ui.onPause())}resume(){this.state==="paused"&&(this.state="flying",this.input.reset(),this.input.enabled=!0,this.lastT=performance.now(),window.speechSynthesis&&window.speechSynthesis.resume(),this.input.requestLock())}toMenu(){this.state="menu",this.input.enabled=!1,this.ignoreUnlock=!0,this.input.releaseLock(),this.audio.mute(!0),this.voice.stop(),this.endCrashCam(),this.player.model.visible=!1,this.world.setEnvironment({time:"evening",clouds:"few",wind:"light"})}startCrash(){let t=this.player,e=t.fm,n=this.camera;t.model.updateMatrixWorld(!0),this.explosion.start(e.pos,e.vel),this.scene.attach(n);let s=this.world.wind.fromDeg*Math.PI/180,r=new L(Math.sin(s),0,-Math.cos(s)),a=e.vel.clone().setY(0).negate(),o=new L().copy(r).applyAxisAngle(Re.DEFAULT_UP,.9),c=new L().copy(r).applyAxisAngle(Re.DEFAULT_UP,-.9),l=a.lengthSq()>1&&c.dot(a)>o.dot(a)?c:o;this.crashCam={t:0,from:n.position.clone(),fromQ:n.quaternion.clone(),target:this.explosion.origin.clone(),back:l,ang:0,hidden:!1,look:new Re,end:new L,g:{}};let h=document.getElementById("flash");h&&(h.classList.remove("go"),h.offsetWidth,h.classList.add("go"))}updateCrash(t){let e=this.crashCam;if(!e)return;e.t+=t,this.explosion.update(t),!e.hidden&&e.t>.12&&(this.player.model.visible=!1,e.hidden=!0);let n=this.camera,s=di(.15,1.9,e.t);e.ang+=t*.035*s,e.end.copy(e.back).applyAxisAngle(Re.DEFAULT_UP,e.ang).multiplyScalar(32).add(e.target),e.end.y+=12,e.end.y=Math.max(e.end.y,this.world.groundAt(e.end.x,e.end.z,e.g).h+4),n.position.copy(e.from).lerp(e.end,s),e.look.position.copy(n.position),e.look.lookAt(e.target.x,e.target.y+2.5,e.target.z),e.look.rotateY(Math.PI),n.quaternion.copy(e.fromQ).slerp(e.look.quaternion,s);let r=Math.max(0,1-e.t/1.6)**2*.5;r>0&&n.position.add(new L(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(r))}endCrashCam(){this.crashCam=null,this.explosion&&this.explosion.clear(),this.camera.parent!==this.player.head&&this.player.head.add(this.camera),this.camera.position.set(0,0,0),this.camera.quaternion.identity()}handleKeys(){let t=this.player.fm,e=this.player.panel.efb;for(let n of this.input.takePresses())switch(n){case"KeyF":{if(this.player.spec.flaps.none){e.showFlash("Keine Klappen an diesem Flugzeug",2.5,"#ffb3a8");break}let s=t.cycleFlaps(1);this.audio.click(),e.showFlash(`Klappen: ${this.player.spec.flaps.labels[s]}`,2);break}case"KeyG":this.player.spec.gear.retractable?t.state.onGround&&t.gearDown?e.showFlash("Fahrwerk gesperrt: Flugzeug steht am Boden",2.5,"#ffb3a8"):(t.gearDown=!t.gearDown,this.audio.click(),e.showFlash(t.gearDown?"Fahrwerk wird ausgefahren":"Fahrwerk wird eingefahren",2)):e.showFlash("Festes Fahrwerk \u2013 nicht einziehbar",2.5,"#ffb3a8");break;case"KeyP":t.controls.parkingBrake=!t.controls.parkingBrake,this.audio.click(),e.showFlash(t.controls.parkingBrake?"Parkbremse gesetzt":"Parkbremse gel\xF6st",2);break;case"KeyV":this.player.resetView();break;case"KeyM":this.maneuverMode=t.maneuver=!t.maneuver,this.audio.click(),e.showFlash(t.maneuver?"Man\xF6vermodus AN \u2013 Begrenzer aus":"Man\xF6vermodus AUS",3,t.maneuver?"#ffcf5a":void 0),this.freeflightPageSafe();break;case"KeyK":this.viewMode=this.player.view==="chase"?"cockpit":"chase",this.player.setView(this.viewMode),this.audio.click();break;case"KeyR":t.crashed&&this.restart();break;case"Escape":this.pause();break;default:break}}handleEvents(){let t=this.player.fm;for(let e of t.events)if(e.type==="touch"){let n=Math.round(-e.vs*196.85),s=Math.min(1,Math.max(0,n/700));if(this.audio.touchdown(s),this.player.shake=Math.max(this.player.shake,s*.6),t._airborneTime>5){let r="Harte Landung!",a="#ffb3a8";n<120?(r="Butterweich!",a="#9ff0b5"):n<300?(r="Gute Landung",a="#9ff0b5"):n<550&&(r="Etwas hart",a="#ffe38a"),this.player.panel.efb.showFlash(`${r}  ${n} ft/min`,5,a),t._airborneTime=0}}else e.type==="scrape"?this.audio.scrape():e.type==="crash"&&(this.audio.crash(),this.audio.explosion(),this.player.shake=1.2,this.crashTimer=4.2,this.startCrash(),this.voice.stop());t.events.length=0}loop(){requestAnimationFrame(()=>this.loop());let t=performance.now(),e=Math.min(.05,Math.max(0,(t-this.lastT)/1e3));this.lastT=t;let n=this.camera;if(this.state==="flying"||this.state==="paused"){let s=this.player;this.state==="flying"&&(this.handleKeys(),s.fm.crashed||s.handleInput(this.input,e,Qe),s.stepPhysics(e),this.handleEvents(),this.tutorial?this.tutorial.update(e):Math.floor(this.world.time)!==Math.floor(this.world.time-e)&&this.freeflightPage(!1),this.crashTimer>0&&(this.crashTimer-=e,this.crashTimer<=0&&(this.state="paused",this.input.enabled=!1,this.ignoreUnlock=!0,this.input.releaseLock(),this.audio.mute(!0),this.ui.onCrash(s.fm.crashReason))),this.world.update(e),this.audio.update(s.fm)),this.crashCam&&this.updateCrash(e);let r=this.state==="flying"&&(this.input.rightDown||this.input.key("KeyC"));s.updateVisuals(this.state==="flying"?e:0,this.camera,this.state==="flying"?this.input:null,Qe,r,!this.crashCam),this.world.sky.update(this.camera,s.fm.pos),this.hud.show(this.state==="flying"&&s.view==="chase"&&!this.crashCam&&!s.fm.crashed),this.hud.update(e,s,!!this.tutorial)}else if(this.state==="menu"){this.hud.show(!1),n=this.menuCam,this.menuT+=e;let s=this.menuT*.018+2.2,r=7200,a=1e3,o=1500;this.menuCam.position.set(a+Math.cos(s)*r,620+Math.sin(this.menuT*.05)*80,o+Math.sin(s)*r);let c=s+.65;this.menuCam.lookAt(a+Math.cos(c)*r*.45,180,o+Math.sin(c)*r*.45),this.world.update(e),this.world.sky.update(this.menuCam,this.menuCam.position)}this.renderer.render(this.scene,n)}};var Le=(i,t=document)=>t.querySelector(i),_i=(i,t=document)=>[...t.querySelectorAll(i)],Wv=[["W / S","Nase runter / hoch"],["A / D","Rollen links / rechts"],["Q / E","Seitenruder links / rechts"],["Leertaste / Shift","Mehr / weniger Schub (Jet: \xFCber 85 % Nachbrenner)"],["F","Klappen: Fliegen \u2192 Abheben \u2192 Landen"],["G","Fahrwerk ein- / ausfahren (F-22)"],["B (halten)","Radbremse"],["P","Parkbremse"],["Pfeil \u2191 / \u2193","Trimmung Nase runter / hoch"],["Maus","Umschauen (Klick ins Bild f\xE4ngt die Maus)"],["Rechte Maustaste / C","Zoom (Instrumente ablesen)"],["Mausrad","Stufenloser Zoom"],["K","Kamera: Cockpit / Au\xDFenansicht"],["M","Man\xF6vermodus: freie Steuerung ohne Begrenzer"],["V","Blick zentrieren"],["Esc","Pause / Men\xFC"],["iPad: wischen","Umschauen"],["iPad: 2 Finger spreizen","Zoom"],["iPad: Doppeltipp / 3 Finger","Blick zentrieren / Pause"]],Uc=class{constructor(){this.game=null,this.free={aircraft:"c172",airport:"SFI",start:"runway",time:"noon",clouds:"few",wind:"calm"},this.returnTo="main",this.build()}attach(t){this.game=t}build(){Le("#aircraft-list").innerHTML=Nc.map(e=>`
      <button class="card ${e.available?"":"locked"} ${e.id===this.free.aircraft?"selected":""}" data-aircraft="${e.id}" ${e.available?"":"disabled"}>
        <div class="card-icon">${Xv(e.id)}</div>
        <div class="card-title">${e.name}</div>
        <div class="card-sub">${e.info}</div>
        ${e.available?"":'<em class="badge">BALD</em>'}
      </button>`).join(""),Le("#airport-list").innerHTML=Mu.map(e=>`
      <button class="row ${e.id===this.free.airport?"selected":""}" data-airport="${e.id}">
        <b>${e.id}</b><span>${e.name}</span><small>${e.length} m \xB7 ${e.surface==="grass"?"Gras":"Asphalt"}</small>
      </button>`).join(""),Le("#lesson-list").innerHTML=to.map((e,n)=>`
      <button class="lesson" data-lesson="${e.id}">
        <div class="lesson-num">${n+1}</div>
        <div><div class="card-title">${e.title.split(": ")[1]}</div><div class="card-sub">${e.desc}</div></div>
        <div class="go">Start \u203A</div>
      </button>`).join("");let t=Wv.map(([e,n])=>`<div class="key"><kbd>${e}</kbd><span>${n}</span></div>`).join("");_i(".controls-ref").forEach(e=>{e.innerHTML=t}),_i("[data-go]").forEach(e=>e.addEventListener("click",()=>this.show(e.dataset.go))),_i("[data-back]").forEach(e=>e.addEventListener("click",()=>this.show(this.returnTo==="pause"&&e.closest("#scr-settings")?"pause":"main"))),_i("[data-aircraft]").forEach(e=>e.addEventListener("click",()=>this.pick("aircraft",e))),_i("[data-airport]").forEach(e=>e.addEventListener("click",()=>this.pick("airport",e))),_i(".seg").forEach(e=>{let n=e.dataset.key;_i("button",e).forEach(s=>{s.dataset.v===this.free[n]&&s.classList.add("selected"),s.addEventListener("click",()=>{_i("button",e).forEach(r=>r.classList.remove("selected")),s.classList.add("selected"),this.free[n]=s.dataset.v})})}),Le("#btn-fly").addEventListener("click",()=>this.game.startFlight({...this.free})),_i("[data-lesson]").forEach(e=>e.addEventListener("click",()=>{let n=to.find(s=>s.id===e.dataset.lesson);this.game.startFlight({airport:n.start.airport,start:n.start.start,parkingBrake:n.start.parkingBrake,time:"noon",clouds:"few",wind:"calm",lesson:n.id})})),Le("#btn-resume").addEventListener("click",()=>{this.hideOverlays(),this.game.resume()}),Le("#btn-restart").addEventListener("click",()=>this.game.restart()),Le("#btn-pause-settings").addEventListener("click",()=>{this.returnTo="pause",Le("#pause").classList.add("hidden"),this.show("settings")}),Le("#btn-pause-menu").addEventListener("click",()=>{this.hideOverlays(),this.game.toMenu(),this.show("main")}),Le("#btn-crash-restart").addEventListener("click",()=>this.game.restart()),Le("#btn-crash-menu").addEventListener("click",()=>{this.hideOverlays(),this.game.toMenu(),this.show("main")}),this.buildSettings()}pick(t,e){_i(`[data-${t}]`).forEach(n=>n.classList.remove("selected")),e.classList.add("selected"),this.free[t]=e.dataset[t]}buildSettings(){let t=(e,n,s=a=>a,r)=>{let a=Le(e);a.type==="checkbox"?a.checked=!!Qe[n]:a.value=Qe[n];let o=Le(`${e}-val`),c=()=>{o&&(o.textContent=a.type==="range"?n==="volume"?Math.round(a.value*100)+"%":n==="fov"?a.value+"\xB0":Number(a.value).toFixed(1):"")};c(),a.addEventListener("input",()=>{Qe[n]=a.type==="checkbox"?a.checked:s(a.value),c(),nd(),this.game&&this.game.world&&(this.game.applySettings(),r&&r())})};t("#set-quality","quality"),t("#set-shadows","shadows"),t("#set-trees","trees",e=>e,()=>this.game.rebuildTrees()),t("#set-fov","fov",Number),t("#set-mouse","mouseSens",Number),t("#set-control","controlSens",Number),t("#set-invert","invertY"),t("#set-assist","assist"),t("#set-volume","volume",Number),t("#set-voice","voice")}show(t){if(Le("#menu").classList.remove("hidden"),_i("#menu .screen").forEach(e=>e.classList.add("hidden")),t==="pause"){Le("#menu").classList.add("hidden"),Le("#pause").classList.remove("hidden"),this.returnTo="main";return}t==="main"&&(this.returnTo="main"),Le(`#scr-${t}`).classList.remove("hidden"),Le("#menu").classList.toggle("dim",this.returnTo==="pause")}setLoading(t,e){Le("#load-bar").style.width=`${Math.round(t*100)}%`,Le("#load-text").textContent=e,t>=1&&setTimeout(()=>{Le("#loading").classList.add("gone"),(!this.game||this.game.state==="menu")&&this.show("main")},250)}onFlightStarted(){this.hideOverlays(),Le("#menu").classList.add("hidden")}onPause(){this.returnTo="main",Le("#pause").classList.remove("hidden")}onCrash(t){Le("#crash-reason").textContent=t||"Das Flugzeug ist abgest\xFCrzt.",setTimeout(()=>Le("#crash").classList.remove("hidden"),200)}hideOverlays(){Le("#pause").classList.add("hidden"),Le("#crash").classList.add("hidden"),Le("#fade").classList.remove("on"),Le("#menu").classList.add("hidden"),Le("#menu").classList.remove("dim")}};function Xv(i){let t={c172:'<path d="M8 30h48M30 30l-4-14h8l-4 14M30 30v20M22 50h16" />',cub:'<path d="M10 28h44M32 28v22M24 50h16M32 14v14" />',baron:'<path d="M6 30h52M18 26v8M46 26v8M32 18v32M24 50h16" />',jet:'<path d="M32 8v44M12 36l20-10 20 10M24 52h16" />',a320:'<path d="M32 6c3 0 4 3 4 7v13l18 10v5l-18-5v12l7 5v4l-11-3-11 3v-4l7-5V36l-18 5v-5l18-10V13c0-4 1-7 4-7z" />',b747:'<path d="M32 4c3 0 4 4 4 8v12l20 12v5l-20-6v13l7 5v4l-11-3-11 3v-4l7-5V35l-20 6v-5l20-12V12c0-4 1-8 4-8zM16 32v6M48 32v6" />',a380:'<path d="M32 4c4 0 5 4 5 8v12l21 13v5l-21-6v12l8 6v4l-13-3-13 3v-4l8-6V36l-21 6v-5l21-13V12c0-4 1-8 5-8zM14 34v6M50 34v6" />',f22:'<path d="M32 6l5 14 15 16v6l-15-3-2 9 7 5v4H22v-4l7-5-2-9-15 3v-6l15-16z" />'};return`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${t[i]||t.c172}</svg>`}ed();var Gu=new Uc,qv=document.getElementById("game"),Oc;try{Oc=new Fc(qv,Gu)}catch(i){throw document.getElementById("load-text").textContent="WebGL wird von diesem Browser nicht unterst\xFCtzt.",i}Gu.attach(Oc);window.__game=Oc;Oc.load((i,t)=>Gu.setLoading(i,t)).catch(i=>{console.error(i),document.getElementById("load-text").textContent="Fehler beim Laden: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
