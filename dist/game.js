(()=>{var Xu="flyaplane.settings.v1",l0={quality:"medium",shadows:!0,fov:62,mouseSens:1,invertY:!1,volume:.8,voice:!0,trees:"normal",controlSens:1,assist:!0},je={...l0};function qu(){try{let i=localStorage.getItem(Xu);i&&Object.assign(je,JSON.parse(i))}catch{}return je}function Yu(){try{localStorage.setItem(Xu,JSON.stringify(je))}catch{}}var Uc={few:.4,normal:1,many:1.8};var Td=0,xh=1,Ad=2;var Ts=1,Rd=2,mr=3,Mi=0,tn=1,$e=2,As=0,gr=1,yh=2,vh=3,Mh=4,Cd=5;var Rs=100,Pd=101,Id=102,Ld=103,Dd=104,Nd=200,Fd=201,Ud=202,Od=203,Sh=204,bh=205,Bd=206,kd=207,Hd=208,zd=209,Gd=210,Vd=211,Wd=212,Xd=213,qd=214,To=0,Ao=1,Ro=2,ir=3,Co=4,Po=5,Io=6,Lo=7,Pa=0,Yd=1,$d=2,Si=0,Eh=1,wh=2,Th=3,Ah=4,Rh=5,Ch=6,Ph=7;var Ih=300,Cs=301,_r=302,ol=303,ll=304,Ui=1e3,xi=1001,Do=1002,pn=1003,Zd=1004;var Ia=1005;var Rn=1006,cl=1007;var zi=1008;var Un=1009,Lh=1010,Dh=1011,xr=1012,hl=1013,hi=1014,ei=1015,ui=1016,ul=1017,dl=1018,Ps=1020,Nh=35902,Fh=35899,Uh=1021,Oh=1022,di=1023,Oi=1026,Gi=1027,fl=1028,pl=1029,as=1030,ml=1031;var gl=1033,La=33776,Da=33777,Na=33778,Fa=33779,_l=35840,xl=35841,yl=35842,vl=35843,Ml=36196,Sl=37492,bl=37496,El=37488,wl=37489,Ua=37490,Tl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Fl=37816,Ul=37817,Ol=37818,Bl=37819,kl=37820,Hl=37821,zl=36492,Gl=36494,Vl=36495,Wl=36283,Xl=36284,Oa=36285,ql=36286;var Kr=2300,No=2301,Eo=2302,ah=2303,oh=2400,lh=2401,ch=2402;var Kd=3200;var Ba=0,Jd=1,Vi="",xn="srgb",Jr="srgb-linear",Qr="linear",Ie="srgb";var wo=7680;var Qd=519,jd=512,tf=513,ef=514,Bh=515,nf=516,sf=517,kh=518,Hh=519,rf=35044,zh=35048;var Gh="300 es",Qn=2e3,sr=2001;function c0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=jr("canvas");return i.style.display="block",i}var $u={},rr=null;function Vh(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=of(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=of(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xr(...i){let t=i.join(" ");t in $u||($u[t]=!0,Zt(...i))}function lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cf={[To]:To,[Ro]:Io,[Co]:Co,[ir]:Po,[Ao]:Ao,[Io]:Ro,[Lo]:Lo,[Po]:ir},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,qr=Math.PI/180,ar=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Wh(i,t){return(i%t+t)%t}function u0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function d0(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function f0(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function p0(i,t=1){return t-Math.abs(Wh(i,t*2)-t)}function m0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function g0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function x0(i,t){return i+Math.random()*(t-i)}function y0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(Zu=i);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function M0(i){return i*qr}function S0(i){return i*ar}function b0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function E0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uf(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ke={DEG2RAD:qr,RAD2DEG:ar,generateUUID:Is,clamp:_e,euclideanModulo:Wh,mapLinear:u0,inverseLerp:d0,lerp:Yr,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:_0,randFloat:x0,randFloatSpread:y0,seededRandom:v0,degToRad:M0,radToDeg:S0,isPowerOfTwo:b0,ceilPowerOfTwo:E0,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:w0,normalize:uf,denormalize:hf},Qh=class Qh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;var yt=Qh,We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;var C=jh,Oc=new C,Ku=new We,tu=class tu{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],b=s[2],w=s[5],_=s[8];return r[0]=a*x+o*y+c*b,r[3]=a*g+o*M+c*w,r[6]=a*m+o*v+c*_,r[1]=l*x+h*y+u*b,r[4]=l*g+h*M+u*w,r[7]=l*m+h*v+u*_,r[2]=d*x+f*y+p*b,r[5]=d*g+f*M+p*w,r[8]=d*m+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var ee=tu,Bc=new ee,Ju=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var ve=T0();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=jr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var R0=0,Hc=new C,Cn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Rn,a=zi,o=di,c=Un,l=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Is(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Ih;Cn.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(f+1)/2,b=(m+1)/2,w=(h+d)/4,_=(u+x)/4,S=(p+g)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=_/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var Xe=eu,Uo=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var al=class al{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,x,g)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),$i.crossVectors(n,Hn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),$i.crossVectors(n,Hn)),$i.normalize(),to.crossVectors(Hn,$i),s[0]=$i.x,s[4]=to.x,s[8]=Hn.x,s[1]=$i.y,s[5]=to.y,s[9]=Hn.y,s[2]=$i.z,s[6]=to.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],M=n[7],v=n[11],b=n[15],w=s[0],_=s[4],S=s[8],P=s[12],A=s[1],L=s[5],B=s[9],k=s[13],I=s[2],D=s[6],O=s[10],H=s[14],tt=s[3],W=s[7],et=s[11],st=s[15];return r[0]=a*w+o*A+c*I+l*tt,r[4]=a*_+o*L+c*D+l*W,r[8]=a*S+o*B+c*O+l*et,r[12]=a*P+o*k+c*H+l*st,r[1]=h*w+u*A+d*I+f*tt,r[5]=h*_+u*L+d*D+f*W,r[9]=h*S+u*B+d*O+f*et,r[13]=h*P+u*k+d*H+f*st,r[2]=p*w+x*A+g*I+m*tt,r[6]=p*_+x*L+g*D+m*W,r[10]=p*S+x*B+g*O+m*et,r[14]=p*P+x*k+g*H+m*st,r[3]=y*w+M*A+v*I+b*tt,r[7]=y*_+M*L+v*D+b*W,r[11]=y*S+M*B+v*O+b*et,r[15]=y*P+M*k+v*H+b*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=c*f-l*d,M=o*f-l*u,v=o*d-c*u,b=a*f-l*h,w=a*d-c*h,_=a*u-o*h;return e*(x*y-g*M+m*v)-n*(p*y-g*b+m*w)+s*(p*M-x*b+m*_)-r*(p*v-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*o-n*a,M=e*c-s*a,v=e*l-r*a,b=n*c-s*o,w=n*l-r*o,_=s*l-r*c,S=h*x-u*p,P=h*g-d*p,A=h*m-f*p,L=u*g-d*x,B=u*m-f*x,k=d*m-f*g,I=y*k-M*B+v*L+b*A-w*P+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(o*k-c*B+l*L)*D,t[1]=(s*B-n*k-r*L)*D,t[2]=(x*_-g*w+m*b)*D,t[3]=(d*w-u*_-f*b)*D,t[4]=(c*A-a*k-l*P)*D,t[5]=(e*k-s*A+r*P)*D,t[6]=(g*v-p*_-m*M)*D,t[7]=(h*_-d*v+f*M)*D,t[8]=(a*B-o*A+l*S)*D,t[9]=(n*A-e*B-r*S)*D,t[10]=(p*w-x*v+m*y)*D,t[11]=(u*v-h*w-f*y)*D,t[12]=(o*P-a*L-c*S)*D,t[13]=(e*L-n*P+s*S)*D,t[14]=(x*M-p*b-g*y)*D,t[15]=(h*b-u*M+d*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,y=c*l,M=c*h,v=c*u,b=n.x,w=n.y,_=n.z;return s[0]=(1-(x+m))*b,s[1]=(f+v)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+M)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),c=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,u=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Qn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===sr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};al.prototype.isMatrix4=!0;var se=al,Vs=new C,ri=new se,C0=new C(0,0,0),P0=new C(1,1,1),$i=new C,to=new C,Hn=new C,ju=new se,td=new We,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,ed=new C,Ws=new We,Pi=new se,eo=new C,Br=new C,L0=new C,D0=new We,nd=new C(1,0,0),id=new C(0,1,0),sd=new C(0,0,1),rd={type:"added"},N0={type:"removed"},Xs={type:"childadded",child:null},zc={type:"childremoved",child:null},Ce=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new wn,n=new We,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ee}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Br,eo,this.up):Pi.lookAt(eo,Br,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new C(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Wh(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gc(a,r,t+1/3),this.g=Gc(a,r,t),this.b=Gc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ve.workingToColorSpace(En.copy(this),t),Math.round(_e(En.r*255,0,255))*65536+Math.round(_e(En.g*255,0,255))*256+Math.round(_e(En.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=xn){ve.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(no);let n=Yr(Zi.h,no.h,e),s=Yr(Zi.s,no.s,e),r=Yr(Zi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Rt;Rt.NAMES=df;var na=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new C,Ii=new C,Vc=new C,Li=new C,qs=new C,Ys=new C,ad=new C,Wc=new C,Xc=new C,qc=new C,Yc=new Xe,$c=new Xe,Zc=new Xe,ji=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Ii.subVectors(n,e),Vc.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Ii),c=ai.dot(Vc),l=Ii.dot(Ii),h=Ii.dot(Vc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yc.setScalar(0),$c.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Zc,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Ii.subVectors(t,e),ai.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ai.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,n),Ys.subVectors(r,n),Wc.subVectors(t,n);let c=qs.dot(Wc),l=Ys.dot(Wc);if(c<=0&&l<=0)return e.copy(n);Xc.subVectors(t,s);let h=qs.dot(Xc),u=Ys.dot(Xc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(qs,a);qc.subVectors(t,r);let f=qs.dot(qc),p=Ys.dot(qc);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Ys,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return ad.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(ad,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),so.subVectors(this.max,kr),$s.subVectors(t.a,kr),Zs.subVectors(t.b,kr),Ks.subVectors(t.c,kr),Ki.subVectors(Zs,$s),Ji.subVectors(Ks,Zs),xs.subVectors($s,Ks);let e=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-xs.z,xs.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,xs.z,0,-xs.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-xs.y,xs.x,0];return!Kc(e,$s,Zs,Ks,so)||(e=[1,0,0,0,1,0,0,0,1],!Kc(e,$s,Zs,Ks,so))?!1:(ro.crossVectors(Ki,Ji),e=[ro.x,ro.y,ro.z],Kc(e,$s,Zs,Ks,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new C,new C,new C,new C,new C,new C,new C,new C],oi=new C,io=new vi,$s=new C,Zs=new C,Ks=new C,Ki=new C,Ji=new C,xs=new C,kr=new C,so=new C,ro=new C,ys=new C;function Kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new C,ao=new yt,U0=0,an=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uf(t,this.array)}};var sa=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},O0=new vi,Hr=new C,Jc=new C,ts=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Jc)),this.expandByPoint(Hr.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B0=0,Jn=new se,Qc=new Ce,Js=new C,zn=new vi,zr=new vi,fn=new C,Ge=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c0(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(zn.min,zr.min),zn.expandByPoint(fn),fn.addVectors(zn.max,zr.max),zn.expandByPoint(fn)):(zn.expandByPoint(zr.min),zn.expandByPoint(zr.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)fn.fromBufferAttribute(o,l),c&&(Js.fromBufferAttribute(t,l),fn.add(Js)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new C,c[P]=new C;let h=new C,u=new C,d=new C,f=new yt,p=new yt,x=new yt,g=new C,m=new C;function y(P,A,L){l[P]=l[A]=l[L]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),o[P].add(g),o[A].add(g),o[L].add(g),c[P].add(m),c[A].add(m),c[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let L=M[P],B=L.start,k=L.count;for(let I=B,D=B+k;I<D;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new C,b=new C,w=new C,_=new C;function S(P){w.fromBufferAttribute(s,P),_.copy(w);let A=o[P];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(_,A);let B=b.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,B)}for(let P=0,A=n.count;P<A;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new an(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new C,k0=new C,H0=new ee,li=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},z0=0,Bi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=gr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new C,th=new C,oo=new C,lo=new C,Bo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){th.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),c=-lo.dot(oo),l=lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(th).addScaledVector(oo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(c),b=Math.abs(l),w=Math.abs(h),_,S,P,A,L,B,k,I,D,O,H,tt;if(v>=b&&v>=w?(P=c,B=u,D=p,tt=m,c>=0?(_=l,S=h,A=d,L=f,k=x,I=g,O=y,H=M):(_=h,S=l,A=f,L=d,k=g,I=x,O=M,H=y)):b>=w?(P=l,B=d,D=x,tt=y,l>=0?(_=h,S=c,A=f,L=u,k=g,I=p,O=M,H=m):(_=c,S=h,A=u,L=f,k=p,I=g,O=m,H=M)):(P=h,B=f,D=g,tt=M,h>=0?(_=c,S=l,A=u,L=d,k=p,I=x,O=m,H=y):(_=l,S=c,A=d,L=u,k=x,I=p,O=y,H=m)),P===0)return null;let W=_/P,et=S/P,st=1/P,Dt=A-W*B,Xt=L-et*B,K=k-W*D,St=I-et*D,Lt=O-W*tt,Vt=H-et*tt,rt=Lt*St-Vt*K,kt=Dt*Vt-Xt*Lt,Pe=K*Xt-St*Dt;if(s){if(rt<0||kt<0||Pe<0)return null}else if((rt<0||kt<0||Pe<0)&&(rt>0||kt>0||Pe>0))return null;let qt=rt+kt+Pe;if(qt===0)return null;let re=st*(rt*B+kt*D+Pe*tt);return(qt>0?re<0:re>0)?null:this.at(re/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new se,vs=new Bo,co=new ts,ld=new C,ho=new C,uo=new C,fo=new C,eh=new C,po=new C,cd=new C,mo=new C,Gt=class extends Ce{constructor(t=new Ge,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(eh.fromBufferAttribute(u,t),a?po.addScaledVector(eh,h):po.addScaledVector(eh.sub(e),h))}e.add(po)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(co.containsPoint(vs.origin)===!1&&(vs.intersectSphere(co,ld)===null||vs.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(od.copy(r).invert(),vs.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let w=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=go(this,m,t,n,l,h,u,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=go(this,a,t,n,l,h,u,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let w=v,_=v+1,S=v+2;s=go(this,m,t,n,l,h,u,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,v=g+2;s=go(this,a,t,n,l,h,u,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function G0(i,t,e,n,s,r,a,o){let c;if(t.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Mi,o),c===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mo);return l<e.near||l>e.far?null:{distance:l,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ho),i.getVertexPosition(c,uo),i.getVertexPosition(l,fo);let h=G0(i,t,e,n,ho,uo,fo,cd);if(h){let u=new C;ji.getBarycoord(cd,ho,uo,fo,u),s&&(h.uv=ji.getInterpolatedAttribute(s,o,c,l,u,new yt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,c,l,u,new yt)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};ji.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var aa=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=pn,h=pn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new se,hd=new se,_o=[],ud=new vi,V0=new se,Gr=new Gt,Vr=new ts,es=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),ud.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Vr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),hd.multiplyMatrices(n,Qs),Gr.matrixWorld=hd,Gr.raycast(t,_o);for(let a=0,o=_o.length;a<o;a++){let c=_o[a];c.instanceId=r,c.object=this,e.push(c)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,fl,ei));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ms=new ts,W0=new yt(.5,.5),xo=new C,ns=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-a,f-h,m-p,b-y).normalize(),s[1].setComponents(l+a,f+h,m+p,b+y).normalize(),s[2].setComponents(l+o,f+u,m+x,b+M).normalize(),s[3].setComponents(l-o,f-u,m-x,b-M).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,m-g,b-v).normalize();else if(s[4].setComponents(l-c,f-d,m-g,b-v).normalize(),e===Qn)s[5].setComponents(l+c,f+d,m+g,b+v).normalize();else if(e===sr)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=W0.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new se,ko=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends Cn{constructor(t=[],e=Cs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends Cn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Cn{constructor(t,e,n=hi,s,r,a,o=pn,c=pn,l,h=Oi,u=1){if(h!==Oi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends ki{constructor(t,e=hi,n=Cs,s,r,a=pn,o=pn,c,l=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},me=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function p(x,g,m,y,M,v,b,w,_,S,P){let A=v/_,L=b/S,B=v/2,k=b/2,I=w/2,D=_+1,O=S+1,H=0,tt=0,W=new C;for(let et=0;et<O;et++){let st=et*L-k;for(let Dt=0;Dt<D;Dt++){let Xt=Dt*A-B;W[x]=Xt*y,W[g]=st*M,W[m]=I,l.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(Dt/_),u.push(1-et/S),H+=1}}for(let et=0;et<S;et++)for(let st=0;st<_;st++){let Dt=d+st+D*et,Xt=d+st+D*(et+1),K=d+(st+1)+D*(et+1),St=d+(st+1)+D*et;c.push(Dt,Xt,St),c.push(Xt,K,St),tt+=6}o.addGroup(f,tt,P),f+=tt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new C,h=new yt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ft=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function y(){let v=new C,b=new C,w=0,_=(e-t)/n;for(let S=0;S<=r;S++){let P=[],A=S/r,L=A*(e-t)+t;for(let B=0;B<=s;B++){let k=B/s,I=k*c+o,D=Math.sin(I),O=Math.cos(I);b.x=L*D,b.y=-A*n+g,b.z=L*O,u.push(b.x,b.y,b.z),v.set(D,_,O).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-A),P.push(p++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=x[P][S],L=x[P+1][S],B=x[P+1][S+1],k=x[P][S+1];(t>0||P!==0)&&(h.push(A,L,k),w+=3),(e>0||P!==r-1)&&(h.push(L,B,k),w+=3)}l.addGroup(m,w,0),m+=w}function M(v){let b=p,w=new yt,_=new C,S=0,P=v===!0?t:e,A=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let B=0;B<=s;B++){let I=B/s*c+o,D=Math.cos(I),O=Math.sin(I);_.x=P*O,_.y=g*A,_.z=P*D,u.push(_.x,_.y,_.z),d.push(0,A,0),w.x=D*.5+.5,w.y=O*.5*A+.5,f.push(w.x,w.y),p++}for(let B=0;B<s;B++){let k=b+B,I=L+B;v===!0?h.push(I,I+1,k):h.push(I+1,I,k),S+=3}l.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},on=class i extends Ft{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new C,v=new C,b=new C;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],b),c(M,v,b,y)}function c(y,M,v,b){let w=b+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let P=y.clone().lerp(v,S/w),A=M.clone().lerp(v,S/w),L=w-S;for(let B=0;B<=L;B++)B===0&&S===w?_[S][B]=P:_[S][B]=P.clone().lerp(A,B/L)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){let A=Math.floor(P/2);P%2===0?(d(_[S][A+1]),d(_[S+1][A]),d(_[S][A])):(d(_[S][A+1]),d(_[S+1][A+1]),d(_[S+1][A]))}}function l(y){let M=new C;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new C;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;a.push(v,1-b)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],b=a[y+4],w=Math.max(M,v,b),_=Math.min(M,v,b);w>.9&&_<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new C,M=new C,v=new C,b=new C,w=new yt,_=new yt,S=new yt;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),b.copy(y).add(M).add(v).divideScalar(3);let L=g(b);x(w,A+0,y,L),x(_,A+2,M,L),x(S,A+4,v,L)}}function x(y,M,v,b){b<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new yt:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],a=[],o=new C,c=new se;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ho=class extends hr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var fd=new C,pd=new C,nh=new Yh,ih=new Yh,sh=new Yh,zo=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),l=pd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),nh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),ih.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),sh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ih.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),sh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(nh.calc(c),ih.calc(c),sh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function X0(i,t){let e=1-i;return e*e*t}function q0(i,t){return 2*(1-i)*i*t}function Y0(i,t){return i*i*t}function $r(i,t,e,n){return X0(i,t)+q0(i,e)+Y0(i,n)}function $0(i,t){let e=1-i;return e*e*e*t}function Z0(i,t){let e=1-i;return 3*e*e*i*t}function K0(i,t){return 3*(1-i)*i*i*t}function J0(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return $0(i,t)+Z0(i,e)+K0(i,n)+J0(i,s)}var da=class extends Vn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends Vn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Vn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Vn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Vn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Vn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(md(o,c.x,l.x,h.x,u.x),md(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},hh=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:zo,CubicBezierCurve:da,CubicBezierCurve3:Go,EllipseCurve:hr,LineCurve:fa,LineCurve3:Vo,QuadraticBezierCurve:pa,QuadraticBezierCurve3:Wo,SplineCurve:ma}),Xo=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Es=class extends Xo{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new da(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new hr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ur=class extends Es{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Es().fromJSON(s))}return this}};function Q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ff(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=im(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ga(r,a,e,o,c,l,0),a}function ff(i,t,e,n,s){let r;if(s===pm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=gd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gd(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(xa(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?tm(i,n,s,r):j0(i)){t.push(c.i,i.i,l.i),xa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=em(ws(i),t),ga(i,t,e,n,s,r,2)):a===2&&nm(i,t,e,n,s,r):ga(ws(i),t,e,n,s,r,1);break}}}function j0(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Wr(s,o,r,c,a,l,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=uh(f,p,t,e,n),y=uh(x,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Wr(o,h,c,u,l,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Wr(o,h,c,u,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Wr(o,h,c,u,l,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Wr(o,h,c,u,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function em(i,t){let e=i;do{let n=e.prev,s=e.next.next;!dr(n,s)&&mf(n,e,e.next,s)&&_a(n,s)&&_a(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function nm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&um(a,o)){let c=gf(a,o);a=ws(a,a.next),c=ws(c,c.next),ga(a,t,e,n,s,r,0),ga(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function im(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=ff(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hm(l))}s.sort(sm);for(let r=0;r<s.length;r++)e=rm(s[r],e);return e}function sm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rm(i,t){let e=am(i,t);if(!e)return t;let n=gf(e,i);return ws(n,n.next),ws(e,e.next)}function am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(dr(i,e))return e;do{if(dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&pf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);_a(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&om(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function om(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function lm(i,t,e,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cm(s)}function cm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pf(i,t,e,n,s,r,a,o)}function um(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dm(i,t)&&(_a(i,t)&&_a(t,i)&&fm(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||dr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function dr(i,t){return i.x===t.x&&i.y===t.y}function mf(i,t,e,n){let s=vo(Ye(i,t,e)),r=vo(Ye(i,t,n)),a=vo(Ye(e,n,i)),o=vo(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||a===0&&yo(e,i,n)||o===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function dm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _a(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function fm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gf(i,t){let e=dh(i.i,i.x,i.y),n=dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gd(i,t,e,n){let s=dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fh=class{static triangulate(t,e,n=2){return Q0(t,e,n)}},Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_d(t),xd(n,t);let a=t.length;e.forEach(_d);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,xd(n,e[c]);let o=fh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _d(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ya=class i extends Ge{constructor(t=new ur([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:mm,M,v=!1,b,w,_,S;if(m){M=m.getSpacedPoints(h),v=!0,d=!1;let j=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,j),w=new C,_=new C,S=new C}d||(g=0,f=0,p=0,x=0);let P=o.extractPoints(l),A=P.shape,L=P.holes;if(!Ss.isClockWise(A)){A=A.reverse();for(let j=0,dt=L.length;j<dt;j++){let ft=L[j];Ss.isClockWise(ft)&&(L[j]=ft.reverse())}}function k(j){let ft=10000000000000001e-36,Ct=j[0];for(let gt=1;gt<=j.length;gt++){let te=gt%j.length,Nt=j[te],oe=Nt.x-Ct.x,ce=Nt.y-Ct.y,Se=oe*oe+ce*ce,F=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Ct.x),Math.abs(Ct.y)),Ve=ft*F*F;if(Se<=Ve){j.splice(te,1),gt--;continue}Ct=Nt}}k(A),L.forEach(k);let I=L.length,D=A;for(let j=0;j<I;j++){let dt=L[j];A=A.concat(dt)}function O(j,dt,ft){return dt||jt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(dt,ft)}let H=A.length;function tt(j,dt,ft){let Ct,gt,te,Nt=j.x-dt.x,oe=j.y-dt.y,ce=ft.x-j.x,Se=ft.y-j.y,F=Nt*Nt+oe*oe,Ve=Nt*Se-oe*ce;if(Math.abs(Ve)>Number.EPSILON){let nt=Math.sqrt(F),$t=Math.sqrt(ce*ce+Se*Se),ct=dt.x-oe/nt,be=dt.y+Nt/nt,Tt=ft.x-Se/$t,Ht=ft.y+ce/$t,R=((Tt-ct)*Se-(Ht-be)*ce)/(Nt*Se-oe*ce);Ct=ct+Nt*R-j.x,gt=be+oe*R-j.y;let E=Ct*Ct+gt*gt;if(E<=2)return new yt(Ct,gt);te=Math.sqrt(E/2)}else{let nt=!1;Nt>Number.EPSILON?ce>Number.EPSILON&&(nt=!0):Nt<-Number.EPSILON?ce<-Number.EPSILON&&(nt=!0):Math.sign(oe)===Math.sign(Se)&&(nt=!0),nt?(Ct=-oe,gt=Nt,te=Math.sqrt(F)):(Ct=Nt,gt=oe,te=Math.sqrt(F/2))}return new yt(Ct/te,gt/te)}let W=[];for(let j=0,dt=D.length,ft=dt-1,Ct=j+1;j<dt;j++,ft++,Ct++)ft===dt&&(ft=0),Ct===dt&&(Ct=0),W[j]=tt(D[j],D[ft],D[Ct]);let et=[],st,Dt=W.concat();for(let j=0,dt=I;j<dt;j++){let ft=L[j];st=[];for(let Ct=0,gt=ft.length,te=gt-1,Nt=Ct+1;Ct<gt;Ct++,te++,Nt++)te===gt&&(te=0),Nt===gt&&(Nt=0),st[Ct]=tt(ft[Ct],ft[te],ft[Nt]);et.push(st),Dt=Dt.concat(st)}let Xt;if(g===0)Xt=Ss.triangulateShape(D,L);else{let j=[],dt=[];for(let ft=0;ft<g;ft++){let Ct=ft/g,gt=f*Math.cos(Ct*Math.PI/2),te=p*Math.sin(Ct*Math.PI/2)+x;for(let Nt=0,oe=D.length;Nt<oe;Nt++){let ce=O(D[Nt],W[Nt],te);kt(ce.x,ce.y,-gt),Ct===0&&j.push(ce)}for(let Nt=0,oe=I;Nt<oe;Nt++){let ce=L[Nt];st=et[Nt];let Se=[];for(let F=0,Ve=ce.length;F<Ve;F++){let nt=O(ce[F],st[F],te);kt(nt.x,nt.y,-gt),Ct===0&&Se.push(nt)}Ct===0&&dt.push(Se)}}Xt=Ss.triangulateShape(j,dt)}let K=Xt.length,St=p+x;for(let j=0;j<H;j++){let dt=d?O(A[j],Dt[j],St):A[j];v?(_.copy(b.normals[0]).multiplyScalar(dt.x),w.copy(b.binormals[0]).multiplyScalar(dt.y),S.copy(M[0]).add(_).add(w),kt(S.x,S.y,S.z)):kt(dt.x,dt.y,0)}for(let j=1;j<=h;j++)for(let dt=0;dt<H;dt++){let ft=d?O(A[dt],Dt[dt],St):A[dt];v?(_.copy(b.normals[j]).multiplyScalar(ft.x),w.copy(b.binormals[j]).multiplyScalar(ft.y),S.copy(M[j]).add(_).add(w),kt(S.x,S.y,S.z)):kt(ft.x,ft.y,u/h*j)}for(let j=g-1;j>=0;j--){let dt=j/g,ft=f*Math.cos(dt*Math.PI/2),Ct=p*Math.sin(dt*Math.PI/2)+x;for(let gt=0,te=D.length;gt<te;gt++){let Nt=O(D[gt],W[gt],Ct);kt(Nt.x,Nt.y,u+ft)}for(let gt=0,te=L.length;gt<te;gt++){let Nt=L[gt];st=et[gt];for(let oe=0,ce=Nt.length;oe<ce;oe++){let Se=O(Nt[oe],st[oe],Ct);v?kt(Se.x,Se.y+M[h-1].y,M[h-1].x+ft):kt(Se.x,Se.y,u+ft)}}}Lt(),Vt();function Lt(){let j=s.length/3;if(d){let dt=0,ft=H*dt;for(let Ct=0;Ct<K;Ct++){let gt=Xt[Ct];Pe(gt[2]+ft,gt[1]+ft,gt[0]+ft)}dt=h+g*2,ft=H*dt;for(let Ct=0;Ct<K;Ct++){let gt=Xt[Ct];Pe(gt[0]+ft,gt[1]+ft,gt[2]+ft)}}else{for(let dt=0;dt<K;dt++){let ft=Xt[dt];Pe(ft[2],ft[1],ft[0])}for(let dt=0;dt<K;dt++){let ft=Xt[dt];Pe(ft[0]+H*h,ft[1]+H*h,ft[2]+H*h)}}n.addGroup(j,s.length/3-j,0)}function Vt(){let j=s.length/3,dt=0;rt(D,dt),dt+=D.length;for(let ft=0,Ct=L.length;ft<Ct;ft++){let gt=L[ft];rt(gt,dt),dt+=gt.length}n.addGroup(j,s.length/3-j,1)}function rt(j,dt){let ft=j.length;for(;--ft>=0;){let Ct=ft,gt=ft-1;gt<0&&(gt=j.length-1);for(let te=0,Nt=h+g*2;te<Nt;te++){let oe=H*te,ce=H*(te+1),Se=dt+Ct+oe,F=dt+gt+oe,Ve=dt+gt+ce,nt=dt+Ct+ce;qt(Se,F,Ve,nt)}}}function kt(j,dt,ft){c.push(j),c.push(dt),c.push(ft)}function Pe(j,dt,ft){re(j),re(dt),re(ft);let Ct=s.length/3,gt=y.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);pe(gt[0]),pe(gt[1]),pe(gt[2])}function qt(j,dt,ft,Ct){re(j),re(dt),re(Ct),re(dt),re(ft),re(Ct);let gt=s.length/3,te=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);pe(te[0]),pe(te[1]),pe(te[3]),pe(te[1]),pe(te[2]),pe(te[3])}function re(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function pe(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hh[s.type]().fromJSON(s)),new i(n,t.options)}},mm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,c),new yt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new yt(a,1-c),new yt(l,1-u),new yt(d,1-p),new yt(x,1-m)]:[new yt(o,1-c),new yt(h,1-u),new yt(f,1-p),new yt(g,1-m)]}};function gm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jn=class i extends ua{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var va=class i extends ua{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ln=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let M=0;M<l;M++){let v=M*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(M/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let M=y+l*m,v=y+l*(m+1),b=y+1+l*(m+1),w=y+1+l*m;f.push(M,v,w),f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hi=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new C,p=new yt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,M=y,v=y+n+1,b=y+n+2,w=y+1;o.push(M,v,w),o.push(v,b,w)}}this.setIndex(o),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ci=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=a+M*o,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),_=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(P+_,1-M),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],b=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&f.push(M,v,w),(m!==n-1||c<Math.PI)&&f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ma=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new C,f=new C,p=new C;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,v=(s+1)*x+g;c.push(m,y,v),c.push(y,M,v)}this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var _f={clone:Ls,merge:Tn},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sa=class extends Bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var de=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=t,o=2*e-n;break;case ch:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:a=t,c=2*n-e;break;case ch:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+y*a[l+b]+M*a[c+b]+v*a[u+b];return r}},Ko=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Jo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=f*d+p*2,y=u[m],M=u[m+1],v=t*d+p*2,b=h[v],w=h[v+1],_=Mm(n,e,y,b,s);r[p]=xf(_,x,M,w,g)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=vm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&h0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=No;var ss=class extends Wn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Kr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var tl=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="number";var el=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)We.slerpFlat(r,0,a,l-o,a,l,c);return r}},ba=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Wn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Kr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new il,sl=class{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rh=new se,Sd=new C,bd=new C,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new C,bo=new We,_i=new C,Ta=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(So,bo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new C,Ed=new yt,wd=new yt,yn=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,wd),e.subVectors(wd,Ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ph=class extends wa{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Aa=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ra=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mh=class extends wa{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,pr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new yn(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new yn(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new yn(tr,er,t,e);o.layers=this.layers,this.add(o);let c=new yn(tr,er,t,e);c.layers=this.layers,this.add(c);let l=new yn(tr,er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",Sm=new RegExp("["+Zh+"]","g"),Kh="[^"+Zh+"]",bm="[^"+Zh.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",Kh),wm=/(WCOD+)?/.source.replace("WCOD",bm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Rm=new RegExp("^"+Em+wm+Tm+Am+"$"),Cm=["material","materials","bones","map"],gh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=gh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b1=new Float32Array(1);var nu=class nu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nu.prototype.isMatrix2=!0;var _h=nu;function Jh(i,t,e,n){let s=Pm(n);switch(e){case Uh:return i*t;case fl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case Sl:case El:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ua:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(i){switch(i){case Un:case Lh:return{byteLength:1,components:1};case xr:case Dh:case ui:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case hi:case hl:case ei:return{byteLength:4,components:1};case Nh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,Ug=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Bm,alphahash_pars_fragment:km,alphamap_fragment:Hm,alphamap_pars_fragment:zm,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:$m,beginnormal_vertex:Zm,bsdfs:Km,iridescence_fragment:Jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:_g,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Cg,envmap_vertex:yg,fog_vertex:vg,fog_pars_vertex:Mg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:Ug,lights_fragment_maps:Og,lights_fragment_end:Bg,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Vg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Kg,morphcolor_vertex:Jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:jg,morphtarget_vertex:t_,normal_fragment_begin:e_,normal_fragment_maps:n_,normal_pars_fragment:i_,normal_pars_vertex:s_,normal_vertex:r_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:h_,opaque_fragment:u_,packing:d_,premultiplied_alpha_fragment:f_,project_vertex:p_,dithering_fragment:m_,dithering_pars_fragment:g_,roughnessmap_fragment:__,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:v_,shadowmap_vertex:M_,shadowmask_pars_fragment:S_,skinbase_vertex:b_,skinning_pars_vertex:E_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:A_,specularmap_pars_fragment:R_,tonemapping_fragment:C_,tonemapping_pars_fragment:P_,transmission_fragment:I_,transmission_pars_fragment:L_,uv_pars_fragment:D_,uv_pars_vertex:N_,uv_vertex:F_,worldpos_vertex:U_,background_vert:O_,background_frag:B_,backgroundCube_vert:k_,backgroundCube_frag:H_,cube_vert:z_,cube_frag:G_,depth_vert:V_,depth_frag:W_,distance_vert:X_,distance_frag:q_,equirect_vert:Y_,equirect_frag:$_,linedashed_vert:Z_,linedashed_frag:K_,meshbasic_vert:J_,meshbasic_frag:Q_,meshlambert_vert:j_,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:ox,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:dx,shadow_vert:fx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},wt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ei={basic:{uniforms:Tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Tn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Tn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Tn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Tn([wt.points,wt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Tn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Tn([wt.common,wt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Tn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Tn([wt.sprite,wt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Tn([wt.common,wt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Tn([wt.lights,wt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ei.physical={uniforms:Tn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Yl={r:0,b:0,g:0},_x=new se,Gf=new ee;Gf.set(-1,0,0,0,1,0,0,0,1);function xx(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(y){let M=!1,v=f(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let v=f(M);v&&v.isCubeTexture?(l===void 0&&(l=new Gt(new me(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ls(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gf),l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ie,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Gt(new ln(2,2),new ti({name:"BackgroundMaterial",uniforms:Ls(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB(Yl,$h(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:x,dispose:m}}function yx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,B,k,I,D){let O=!1,H=u(L,I,k,B);r!==H&&(r=H,l(r.object)),O=f(L,I,k,D),O&&p(L,I,k,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(L,B,k,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,B,k,I){let D=I.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let H=L.isInstancedMesh===!0?L.id:0,tt=O[H];tt===void 0&&(tt={},O[H]=tt);let W=tt[k.id];W===void 0&&(W={},tt[k.id]=W);let et=W[D];return et===void 0&&(et=d(c()),W[D]=et),et}function d(L){let B=[],k=[],I=[];for(let D=0;D<e;D++)B[D]=0,k[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,B,k,I){let D=r.attributes,O=B.attributes,H=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let st=D[W],Dt=O[W];if(Dt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Dt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Dt=L.instanceColor)),st===void 0||st.attribute!==Dt||Dt&&st.data!==Dt.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(L,B,k,I){let D={},O=B.attributes,H=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let st=O[W];st===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let Dt={};Dt.attribute=st,st&&st.data&&(Dt.data=st.data),D[W]=Dt,H++}r.attributes=D,r.attributesNum=H,r.index=I}function x(){let L=r.newAttributes;for(let B=0,k=L.length;B<k;B++)L[B]=0}function g(L){m(L,0)}function m(L,B){let k=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;k[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),D[L]!==B&&(i.vertexAttribDivisor(L,B),D[L]=B)}function y(){let L=r.newAttributes,B=r.enabledAttributes;for(let k=0,I=B.length;k<I;k++)B[k]!==L[k]&&(i.disableVertexAttribArray(k),B[k]=0)}function M(L,B,k,I,D,O,H){H===!0?i.vertexAttribIPointer(L,B,k,D,O):i.vertexAttribPointer(L,B,k,I,D,O)}function v(L,B,k,I){x();let D=I.attributes,O=k.getAttributes(),H=B.defaultAttributeValues;for(let tt in O){let W=O[tt];if(W.location>=0){let et=D[tt];if(et===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let st=et.normalized,Dt=et.itemSize,Xt=t.get(et);if(Xt===void 0)continue;let K=Xt.buffer,St=Xt.type,Lt=Xt.bytesPerElement,Vt=St===i.INT||St===i.UNSIGNED_INT||et.gpuType===hl;if(et.isInterleavedBufferAttribute){let rt=et.data,kt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Pe=et.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let qt=0;qt<W.locationSize;qt++)m(W.location+qt,rt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let qt=0;qt<W.locationSize;qt++)g(W.location+qt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let qt=0;qt<W.locationSize;qt++)M(W.location+qt,Dt/W.locationSize,St,st,kt*Lt,(Pe+Dt/W.locationSize*qt)*Lt,Vt)}else{if(et.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)m(W.location+rt,et.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let rt=0;rt<W.locationSize;rt++)g(W.location+rt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let rt=0;rt<W.locationSize;rt++)M(W.location+rt,Dt/W.locationSize,St,st,Dt*Lt,Dt/W.locationSize*rt*Lt,Vt)}}else if(H!==void 0){let st=H[tt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(W.location,st);break;case 3:i.vertexAttrib3fv(W.location,st);break;case 4:i.vertexAttrib4fv(W.location,st);break;default:i.vertexAttrib1fv(W.location,st)}}}}y()}function b(){P();for(let L in n){let B=n[L];for(let k in B){let I=B[k];for(let D in I){let O=I[D];for(let H in O)h(O[H].object),delete O[H];delete I[D]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let k in B){let I=B[k];for(let D in I){let O=I[D];for(let H in O)h(O[H].object),delete O[H];delete I[D]}}delete n[L.id]}function _(L){for(let B in n){let k=n[B];for(let I in k){let D=k[I];if(D[L.id]===void 0)continue;let O=D[L.id];for(let H in O)h(O[H].object),delete O[H];delete D[L.id]}}}function S(L){for(let B in n){let k=n[B],I=L.isInstancedMesh===!0?L.id:0,D=k[I];if(D!==void 0){for(let O in D){let H=D[O];for(let tt in H)h(H[tt].object),delete H[tt];delete D[O]}delete k[I],Object.keys(k).length===0&&delete n[B]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function vx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==di&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==ei&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:w}}function Sx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new li,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,M=y*4,v=m.clippingState||null;c.value=v,v=h(p,d,M,f);for(let b=0;b!==M;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var za=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:As});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Rn),new pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vf=256,bx=3,Ex=20,Vf=256,Wf=16,wx=3,Tx=new C,Ax=new Rt,Zl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Gt(new me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Ax));let g=new pr(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vf,Xh(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===_r?this._setSize(t.image.length===0?vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),n=Math.log2(t)-bx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Cx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Px());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mf(i,t,e){return new za(i,{minFilter:zi,generateMipmaps:t,type:ui,colorSpace:Jr,depthBuffer:e})}function Ga(i,t,e){return new ti({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:tn,blending:As,depthTest:!1,depthWrite:!1})}function Rx(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function Cx(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function Px(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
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
	`)}function Sf(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ix(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ol||f===ll)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new za(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ol||f===ll,x=f===Cs||f===_r;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Zl(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Zl(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ol?d.mapping=Cs:f===ll&&(d.mapping=_r),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Lx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xr("WebGLRenderer: "+n+" extension not supported."),s}}}function Dx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?ra:sa,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,P=0;S<y;S+=3){let A=_[S+0],L=_[S+1],B=_[S+2];b[P++]=A,b[P++]=L,b[P++]=L,b[P++]=B,b[P++]=B,b[P++]=A}}else{m=g.version;for(let _=0,S=0;_<y;_+=3){let P=_+0,A=_+1,L=_+2;b[S++]=P,b[S++]=A,b[S++]=A,b[S++]=L,b[S++]=L,b[S++]=P}}v.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Nx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,t,e){let n=new WeakMap,s=new Xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),_=new ta(w,v,b,u);_.type=ei,_.needsUpdate=!0;let S=M*4;for(let A=0;A<u;A++){let L=g[A],B=m[A],k=y[A],I=v*b*4*A;for(let D=0;D<L.count;D++){let O=D*S;f===!0&&(s.fromBufferAttribute(L,D),w[I+O+0]=s.x,w[I+O+1]=s.y,w[I+O+2]=s.z,w[I+O+3]=0),p===!0&&(s.fromBufferAttribute(B,D),w[I+O+4]=s.x,w[I+O+5]=s.y,w[I+O+6]=s.z,w[I+O+7]=0),x===!0&&(s.fromBufferAttribute(k,D),w[I+O+8]=s.x,w[I+O+9]=s.y,w[I+O+10]=s.z,w[I+O+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new yt(v,b)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ox(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Bx={[Eh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function kx(i,t,e,n,s,r){let a=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ge;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Gt(h,u),f=new Ra(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,M=[],v=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),c!==null&&c.setSize(b,w);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let w=a.width,_=a.height;M.length>0&&o===null&&(o=new Gn(w,_,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(w,_,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new ki(w,_),r===!0&&(l.format=Gi,l.type=Ps)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(w,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(b,w){if(g||b.toneMapping===Si&&M.length===0)return!1;if(y=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Si,!0},this.hasRenderPass=function(){return v},this.end=function(b,w){b.toneMapping=m,g=!0;let _=a,S=o;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(b,S,_,w),A.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},ve.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let P=Bx[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(y),b.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xf=new Cn,qf=new ki(1,1),Yf=new ca(1),$f=new ta,Zf=new Oo,Kf=new oa,Ef=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jl(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),hn(e,n)}}function Xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),hn(e,n)}}function qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),hn(e,n)}}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Ql(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(qf):r=Xf,e.setTexture2D(t||r,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zf,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(Yf):r=Kf,e.setTextureCube(t||r,s)}function sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$f,s)}function ry(i){switch(i){case 5126:return Hx;case 35664:return zx;case 35665:return Gx;case 35666:return Vx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return Qx;case 36295:return jx;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(i,t){i.uniform1fv(this.addr,t)}function oy(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function ly(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function cy(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function hy(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uy(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dy(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fy(i,t){i.uniform1iv(this.addr,t)}function py(i,t){i.uniform2iv(this.addr,t)}function my(i,t){i.uniform3iv(this.addr,t)}function gy(i,t){i.uniform4iv(this.addr,t)}function _y(i,t){i.uniform1uiv(this.addr,t)}function xy(i,t){i.uniform2uiv(this.addr,t)}function yy(i,t){i.uniform3uiv(this.addr,t)}function vy(i,t){i.uniform4uiv(this.addr,t)}function My(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ql(qf):a=Xf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sy(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zf,r[a])}function by(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ql(Yf):a=Kf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ey(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$f,r[a])}function wy(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return _y;case 36294:return xy;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}var ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ry(e.type)}},au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function Ty(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cf(e,l===void 0?new ru(o,i,t):new au(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ou(o),Cf(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ty(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ay=37297,Ry=0;function Cy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var If=new ee;function Py(i){ve._getMatrix(If,ve.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(t),o)}else return r}function Iy(i,t){let e=Py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[Eh]:"Linear",[wh]:"Reinhard",[Th]:"Cineon",[Ah]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Rh]:"Custom"};function Dy(i,t){let e=Ly[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new C;function Ny(){ve.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Uy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Oy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ha(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(By,ky)}function ky(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lu(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(Hy,zy)}function zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Gy={[Ts]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Vy(i){return Gy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[_r]:"ENVMAP_MODE_REFRACTION"};function Xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[Pa]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function Yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qy[i.combine]||"ENVMAP_BLENDING_NONE"}function $y(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Vy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xy(e),u=Yy(e),d=Fy(e),f=Uy(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(x=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?fe.tonemapping_pars_fragment:"",e.toneMapping!==Si?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=lu(a),a=Df(a,e),a=Nf(a,e),o=lu(o),o=Df(o,e),o=Nf(o,e),a=Ff(a),o=Ff(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,M=m+g+o,v=Pf(s,s.VERTEX_SHADER,y),b=Pf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(b)||"",I=L.trim(),D=B.trim(),O=k.trim(),H=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,b);else{let W=Lf(s,v,"vertex"),et=Lf(s,b,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+W+`
`+et)}else I!==""?Zt("WebGLProgram: Program Info Log:",I):(D===""||O==="")&&(tt=!1);tt&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:D,prefix:x},fragmentShader:{log:O,prefix:g}})}s.deleteShader(v),s.deleteShader(b),_=new yr(s,p),S=Oy(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Ay)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var Zy=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=Zy++,this.code=t,this.usedTimes=0}};function Ky(i){return i===as||i===Ua||i===Oa}function Jy(i,t,e,n,s,r){let a=new ea,o=new cu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,P,A,L,B){let k=A.fog,I=L.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||D,O),tt=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Zt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,st=et!==void 0?et.length:0,Dt=0;I.morphAttributes.position!==void 0&&(Dt=1),I.morphAttributes.normal!==void 0&&(Dt=2),I.morphAttributes.color!==void 0&&(Dt=3);let Xt,K,St,Lt;if(tt){let Et=Ei[tt];Xt=Et.vertexShader,K=Et.fragmentShader}else{Xt=_.vertexShader,K=_.fragmentShader;let Et=o.getVertexShaderStage(_),De=o.getFragmentShaderStage(_);o.update(_,Et,De),St=Et.id,Lt=De.id}let Vt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,Pe=L.isBatchedMesh===!0,qt=!!_.map,re=!!_.matcap,pe=!!H,j=pe&&H.isPMREMTexture===!0,dt=!!_.aoMap,ft=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,te=!!_.displacementMap,Nt=!!_.emissiveMap,oe=!!_.metalnessMap,ce=!!_.roughnessMap,Se=_.anisotropy>0,F=_.clearcoat>0,Ve=_.diffuseRoughness>0,nt=_.dispersion>0,$t=_.retroreflectivity>0,ct=_.iridescence>0,be=_.sheen>0,Tt=_.transmission>0,Ht=Se&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,z=F&&!!_.clearcoatRoughnessMap,ot=Ve&&!!_.diffuseRoughnessMap,Q=ct&&!!_.iridescenceMap,lt=ct&&!!_.iridescenceThicknessMap,it=be&&!!_.sheenColorMap,q=be&&!!_.sheenRoughnessMap,Y=!!_.specularMap,ht=!!_.specularColorMap,N=!!_.specularIntensityMap,J=Tt&&!!_.transmissionMap,Z=Tt&&!!_.thicknessMap,xt=!!_.gradientMap,pt=!!_.alphaMap,vt=_.alphaTest>0,Wt=!!_.alphaHash,he=!!_.extensions,ut=Si;_.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Yt=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,le={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:K,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Pe,batchingColor:Pe&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:re,envMap:pe,envMapMode:pe&&H.mapping,envMapPMREM:j,envMapMaxLod:j?Yt.length-1:null,envMapSize:j?Yt[0].width:null,aoMap:dt,lightMap:ft,bumpMap:Ct,normalMap:gt,displacementMap:te,emissiveMap:Nt,normalMapObjectSpace:gt&&_.normalMapType===Jd,normalMapTangentSpace:gt&&_.normalMapType===Ba,packedNormalMap:gt&&_.normalMapType===Ba&&Ky(_.normalMap.format),metalnessMap:oe,roughnessMap:ce,anisotropy:Se,anisotropyMap:Ht,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Ve,diffuseRoughnessMap:ot,dispersion:nt,retroreflection:$t,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:be,sheenColorMap:it,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ht,specularIntensityMap:N,transmission:Tt,transmissionMap:J,thicknessMap:Z,gradientMap:xt,opaque:_.transparent===!1&&_.blending===gr&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:vt,alphaHash:Wt,combine:_.combine,mapUv:qt&&f(_.map.channel),aoMapUv:dt&&f(_.aoMap.channel),lightMapUv:ft&&f(_.lightMap.channel),bumpMapUv:Ct&&f(_.bumpMap.channel),normalMapUv:gt&&f(_.normalMap.channel),displacementMapUv:te&&f(_.displacementMap.channel),emissiveMapUv:Nt&&f(_.emissiveMap.channel),metalnessMapUv:oe&&f(_.metalnessMap.channel),roughnessMapUv:ce&&f(_.roughnessMap.channel),anisotropyMapUv:Ht&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:it&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(_.sheenRoughnessMap.channel),specularMapUv:Y&&f(_.specularMap.channel),specularColorMapUv:ht&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:J&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:pt&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||Se),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(qt||pt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$e,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=d[_.type],P;if(S){let A=Ei[S];P=_f.clone(A.uniforms)}else P=_.uniforms;return P}function M(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new $y(i,S,_,s),l.push(P),h.set(S,P)),P}function v(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:w}}function Qy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function c(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(d,f,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(d,f,p,x,g,m){let y=o(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||jy),n.length>1&&n.sort(f||Of),s.length>1&&s.sort(f||Of)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Rt};break;case"SpotLight":e={position:new C,direction:new C,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iv=0;function sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rv(i){let t=new ev,e=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new se,a=new se;function o(l){let h=0,u=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,M=0,v=0,b=0,w=0,_=0,S=0,P=0,A=0;l.sort(sv);for(let B=0,k=l.length;B<k;B++){let I=l[B],D=I.color,O=I.intensity,H=I.distance,tt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===as?tt=I.shadow.map.texture:tt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*O,u+=D.g*O,d+=D.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);A++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=tt;let Dt=et.getViewportCount();for(let Xt=0;Xt<Dt;Xt++)n.sunShadowMatrix[x+Xt]=et.getMatrix(Xt),n.sunShadowCascade[x+Xt]=et._cascadeData[Xt];x+=Dt,p++}n.sun[f]=W,f++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.directionalShadow[g]=st,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=I.shadow.matrix,b++}n.directional[g]=W,g++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(D).multiplyScalar(O),W.distance=H,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[y]=W;let et=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,et.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=et.matrix,I.castShadow){let st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=tt,_++}y++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(D).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=W,M++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let et=I.shadow,st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,n.pointShadow[m]=st,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=W,m++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[v]=W,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=A,n.version=iv++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let v=l[y];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function kf(i){let t=new rv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function av(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kf(i),t.set(s,[o])):r>=a.length?(o=new kf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],hv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Hf=new se,ka=new C,su=new C;function uv(i,t,e){let n=new ns,s=new yt,r=new yt,a=new Xe,o=new Yo,c=new $o,l={},h=e.maxTextureSize,u={[Mi]:tn,[tn]:Mi,[$e]:$e},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(w,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Rd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(As),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=m!==this.type;k&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let O=w[I],H=O.shadow;if(H===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===mr){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Gn(s.x,s.y,{format:as,type:ui,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),H.map.texture.name=O.name+".shadowMap",H.map.depthTexture=new ki(s.x,s.y,ei),H.map.depthTexture.name=O.name+".shadowMapDepth",H.map.depthTexture.format=Oi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn}else O.isPointLight?(H.map=new za(s.x),H.map.depthTexture=new ca(s.x,hi)):(H.map=new Gn(s.x,s.y),H.map.depthTexture=new ki(s.x,s.y,hi)),H.map.depthTexture.name=O.name+".shadowMap",H.map.depthTexture.format=Oi,this.type===Ts?(H.map.depthTexture.compareFunction=W?kh:Bh,H.map.depthTexture.minFilter=Rn,H.map.depthTexture.magFilter=Rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();O.isPointLight!==!0&&H.updateMatrices(O,S);let st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Dt=0;Dt<et;Dt++){let Xt=H.getCamera(Dt);if(O.isPointLight){let K=H.camera,St=H.matrix,Lt=O.distance||K.far;Lt!==K.far&&(K.far=Lt,K.updateProjectionMatrix()),ka.setFromMatrixPosition(O.matrixWorld),K.position.copy(ka),su.copy(K.position),su.add(cv[Dt]),K.up.copy(hv[Dt]),K.lookAt(su),K.updateMatrixWorld(),St.makeTranslation(-ka.x,-ka.y,-ka.z),Hf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hf,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(H.map),i.clear());let K=H.getViewport(Dt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}n=H.getFrustum(Dt),v(_,S,Xt,O,st,this.type)}H.isPointLightShadow!==!0&&this.type===mr&&y(H,S),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,L)};function y(w,_){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(s.x,s.y,{format:as,type:ui}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function M(w,_,S,P){let A=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=A.uuid,k=_.uuid,I=l[B];I===void 0&&(I={},l[B]=I);let D=I[k];D===void 0&&(D=A.clone(),I[k]=D,_.addEventListener("dispose",b)),A=D}if(A.visible=_.visible,A.wireframe=_.wireframe,P===mr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=S}return A}function v(w,_,S,P,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),D=w.material;if(Array.isArray(D)){let O=I.groups;for(let H=0,tt=O.length;H<tt;H++){let W=O[H],et=D[W.materialIndex];if(et&&et.visible){let st=M(w,et,P,L);w.onBeforeShadow(i,w,_,S,I,st,W),i.renderBufferDirect(S,null,I,st,w,W),w.onAfterShadow(i,w,_,S,I,st,W)}}}else if(D.visible){let O=M(w,D,P,L);w.onBeforeShadow(i,w,_,S,I,O,null),i.renderBufferDirect(S,null,I,O,w,null),w.onAfterShadow(i,w,_,S,I,O,null)}}let k=w.children;for(let I=0,D=k.length;I<D;I++)v(k[I],_,S,P,A,L)}function b(w){w.target.removeEventListener("dispose",b);for(let S in l){let P=l[S],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function dv(i,t){function e(){let N=!1,J=new Xe,Z=null,xt=new Xe(0,0,0,0);return{setMask:function(pt){Z!==pt&&!N&&(i.colorMask(pt,pt,pt,pt),Z=pt)},setLocked:function(pt){N=pt},setClear:function(pt,vt,Wt,he,ut){ut===!0&&(pt*=he,vt*=he,Wt*=he),J.set(pt,vt,Wt,he),xt.equals(J)===!1&&(i.clearColor(pt,vt,Wt,he),xt.copy(J))},reset:function(){N=!1,Z=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,Z=null,xt=null,pt=null;return{setReversed:function(vt){if(J!==vt){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),J=vt;let he=pt;pt=null,this.setClear(he)}},getReversed:function(){return J},setTest:function(vt){vt?rt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!N&&(i.depthMask(vt),Z=vt)},setFunc:function(vt){if(J&&(vt=cf[vt]),xt!==vt){switch(vt){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=vt}},setLocked:function(vt){N=vt},setClear:function(vt){pt!==vt&&(pt=vt,J&&(vt=1-vt),i.clearDepth(vt))},reset:function(){N=!1,Z=null,xt=null,pt=null,J=!1}}}function s(){let N=!1,J=null,Z=null,xt=null,pt=null,vt=null,Wt=null,he=null,ut=null;return{setTest:function(Yt){N||(Yt?rt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Yt){J!==Yt&&!N&&(i.stencilMask(Yt),J=Yt)},setFunc:function(Yt,le,Et){(Z!==Yt||xt!==le||pt!==Et)&&(i.stencilFunc(Yt,le,Et),Z=Yt,xt=le,pt=Et)},setOp:function(Yt,le,Et){(vt!==Yt||Wt!==le||he!==Et)&&(i.stencilOp(Yt,le,Et),vt=Yt,Wt=le,he=Et)},setLocked:function(Yt){N=Yt},setClear:function(Yt){ut!==Yt&&(i.clearStencil(Yt),ut=Yt)},reset:function(){N=!1,J=null,Z=null,xt=null,pt=null,vt=null,Wt=null,he=null,ut=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,b=null,w=null,_=null,S=new Rt(0,0,0),P=0,A=!1,L=null,B=null,k=null,I=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=tt>=2);let et=null,st={},Dt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),K=new Xe().fromArray(Dt),St=new Xe().fromArray(Xt);function Lt(N,J,Z,xt){let pt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(N,vt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Z;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(J+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return vt}let Vt={};Vt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(ir),Ct(!1),gt(xh),rt(i.CULL_FACE),dt(As);function rt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function kt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Pe(N,J){return d[N]!==J?(i.bindFramebuffer(N,J),d[N]=J,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=J),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=J),!0):!1}function qt(N,J){let Z=p,xt=!1;if(N){Z=f.get(J),Z===void 0&&(Z=[],f.set(J,Z));let pt=N.textures;if(Z.length!==pt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Wt=pt.length;vt<Wt;vt++)Z[vt]=i.COLOR_ATTACHMENT0+vt;Z.length=pt.length,xt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,xt=!0);xt&&i.drawBuffers(Z)}function re(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let pe={[Rs]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};pe[Ld]=i.MIN,pe[Dd]=i.MAX;let j={[Nd]:i.ZERO,[Fd]:i.ONE,[Ud]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(N,J,Z,xt,pt,vt,Wt,he,ut,Yt){if(N===As){g===!0&&(kt(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),N!==Cd){if(N!==m||Yt!==A){if((y!==Rs||b!==Rs)&&(i.blendEquation(i.FUNC_ADD),y=Rs,b=Rs),Yt)switch(N){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",N);break}else switch(N){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",N);break}M=null,v=null,w=null,_=null,S.set(0,0,0),P=0,m=N,A=Yt}return}pt=pt||J,vt=vt||Z,Wt=Wt||xt,(J!==y||pt!==b)&&(i.blendEquationSeparate(pe[J],pe[pt]),y=J,b=pt),(Z!==M||xt!==v||vt!==w||Wt!==_)&&(i.blendFuncSeparate(j[Z],j[xt],j[vt],j[Wt]),M=Z,v=xt,w=vt,_=Wt),(he.equals(S)===!1||ut!==P)&&(i.blendColor(he.r,he.g,he.b,ut),S.copy(he),P=ut),m=N,A=!1}function ft(N,J){N.side===$e?kt(i.CULL_FACE):rt(i.CULL_FACE);let Z=N.side===tn;J&&(Z=!Z),Ct(Z),N.blending===gr&&N.transparent===!1?dt(As):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function gt(N){N!==Td?(rt(i.CULL_FACE),N!==B&&(N===xh?i.cullFace(i.BACK):N===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),B=N}function te(N){N!==k&&(H&&i.lineWidth(N),k=N)}function Nt(N,J,Z){N?(rt(i.POLYGON_OFFSET_FILL),(I!==J||D!==Z)&&(I=J,D=Z,a.getReversed()&&(J=-J,Z=-Z),i.polygonOffset(J,Z))):kt(i.POLYGON_OFFSET_FILL)}function oe(N){N?rt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function ce(N){N===void 0&&(N=i.TEXTURE0+O-1),et!==N&&(i.activeTexture(N),et=N)}function Se(N,J,Z){Z===void 0&&(et===null?Z=i.TEXTURE0+O-1:Z=et);let xt=st[Z];xt===void 0&&(xt={type:void 0,texture:void 0},st[Z]=xt),(xt.type!==N||xt.texture!==J)&&(et!==Z&&(i.activeTexture(Z),et=Z),i.bindTexture(N,J||Vt[N]),xt.type=N,xt.texture=J)}function F(){let N=st[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function $t(){try{i.texSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function ct(){try{i.texSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function Ht(){try{i.texStorage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function z(){try{i.texImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function ot(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function Q(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function lt(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function it(N){St.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),St.copy(N))}function q(N,J){let Z=l.get(J);Z===void 0&&(Z=new WeakMap,l.set(J,Z));let xt=Z.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,xt,xt),Z.set(N,xt))}function Y(N,J,Z){let pt=l.get(J).get(N);c[pt]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,Z),c[pt]=Z)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,st={},d={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,b=null,w=null,_=null,S=new Rt(0,0,0),P=0,A=!1,L=null,B=null,k=null,I=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:kt,bindFramebuffer:Pe,drawBuffers:qt,useProgram:re,setBlending:dt,setMaterial:ft,setFlipSided:Ct,setCullFace:gt,setLineWidth:te,setPolygonOffset:Nt,setScissorTest:oe,activeTexture:ce,bindTexture:Se,unbindTexture:F,compressedTexImage2D:Ve,compressedTexImage3D:nt,texImage2D:E,texImage3D:z,pixelStorei:Q,getParameter:ot,updateUBOMapping:q,uniformBlockBinding:Y,texStorage2D:Ht,texStorage3D:R,texSubImage2D:$t,texSubImage3D:ct,compressedTexSubImage2D:be,compressedTexSubImage3D:Tt,scissor:lt,viewport:it,reset:ht}}function fv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return g?new OffscreenCanvas(R,E):jr("canvas")}function y(R,E,z){let ot=1,Q=Ht(R);if((Q.width>z||Q.height>z)&&(ot=z/Math.max(Q.width,Q.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(ot*Q.width),it=Math.floor(ot*Q.height);d===void 0&&(d=m(lt,it));let q=E?m(lt,it):d;return q.width=lt,q.height=it,q.getContext("2d").drawImage(R,0,0,lt,it),Zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+it+")."),q}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function M(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,E,z,ot,Q,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it;ot&&(it=t.get("EXT_texture_norm16"),it||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=E;if(E===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8),z===i.UNSIGNED_SHORT&&it&&(q=it.R16_EXT),z===i.SHORT&&it&&(q=it.R16_SNORM_EXT)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),E===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8),z===i.UNSIGNED_SHORT&&it&&(q=it.RG16_EXT),z===i.SHORT&&it&&(q=it.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_SHORT&&it&&(q=it.RGB16_EXT),z===i.SHORT&&it&&(q=it.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),E===i.RGBA){let Y=lt?Qr:ve.getTransfer(Q);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=Y===Ie?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&it&&(q=it.RGBA16_EXT),z===i.SHORT&&it&&(q=it.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(R,E){let z;return R?E===null||E===hi||E===Ps?z=i.DEPTH24_STENCIL8:E===ei?z=i.DEPTH32F_STENCIL8:E===xr&&(z=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hi||E===Ps?z=i.DEPTH_COMPONENT24:E===ei?z=i.DEPTH_COMPONENT32F:E===xr&&(z=i.DEPTH_COMPONENT16),z}function S(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Rn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),x.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(R){k(R.target)}function B(R){I(R.target)}function k(R){R.removeEventListener("dispose",L),A(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",B),A(R),tt(R)}function D(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):k(E))}p.clear(),u.clear()}function O(R){let E=n.get(R);if(E.__webglInit===void 0)return;let z=R.source,ot=f.get(z);if(ot){let Q=ot[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(R),Object.keys(ot).length===0&&f.delete(z)}n.remove(R)}function H(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let z=R.source,ot=f.get(z);delete ot[E.__cacheKey],a.memory.textures--}function tt(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&k(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let lt=0;lt<E.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=R.textures;for(let Q=0,lt=ot.length;Q<lt;Q++){let it=n.get(ot[Q]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(ot[Q])}n.remove(R)}let W=0;function et(){W=0}function st(){return W}function Dt(R){W=R}function Xt(){let R=W;return R>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function K(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function St(R,E){let z=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let ot=R.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function Lt(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ft(z,R,E);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function Vt(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ft(z,R,E);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function rt(R,E){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Ct(z,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let kt={[Ui]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},Pe={[pn]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},qt={[jd]:i.NEVER,[Hh]:i.ALWAYS,[tf]:i.LESS,[Bh]:i.LEQUAL,[ef]:i.EQUAL,[kh]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function re(R,E){if(E.type===ei&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Rn||E.magFilter===cl||E.magFilter===Ia||E.magFilter===zi||E.minFilter===Rn||E.minFilter===cl||E.minFilter===Ia||E.minFilter===zi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,kt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,kt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,kt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pe[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pe[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==Ia&&E.minFilter!==zi||E.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function pe(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),P(E));let ot=E.source,Q=f.get(ot);Q===void 0&&(Q={},f.set(ot,Q));let lt=K(E);if(lt!==R.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[lt].usedTimes++;let it=Q[R.__cacheKey];it!==void 0&&(Q[R.__cacheKey].usedTimes--,it.usedTimes===0&&H(E)),R.__cacheKey=lt,R.__webglTexture=Q[lt].texture}return z}function j(R,E,z){return Math.floor(Math.floor(R/z)/E)}function dt(R,E,z,ot){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,ot,E.data);else{lt.sort((N,J)=>N.start-J.start);let it=0;for(let N=1;N<lt.length;N++){let J=lt[it],Z=lt[N],xt=J.start+J.count,pt=j(Z.start,E.width,4),vt=j(J.start,E.width,4);Z.start<=xt+1&&pt===vt&&j(Z.start+Z.count-1,E.width,4)===pt?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++it,lt[it]=Z)}lt.length=it+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,J=lt.length;N<J;N++){let Z=lt[N],xt=Math.floor(Z.start/4),pt=Math.ceil(Z.count/4),vt=xt%E.width,Wt=Math.floor(xt/E.width),he=pt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Wt,he,ut,z,ot,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function ft(R,E,z){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let Q=pe(R,E),lt=E.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+z);let it=n.get(lt);if(lt.version!==it.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=ve.getPrimaries(ve.workingColorSpace),Yt=E.colorSpace===Vi?null:ve.getPrimaries(E.colorSpace),le=E.colorSpace===Vi||ut===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Y=y(E.image,!1,s.maxTextureSize);Y=Tt(E,Y);let ht=r.convert(E.format,E.colorSpace),N=r.convert(E.type),J=w(E.internalFormat,ht,N,E.normalized,E.colorSpace,E.isVideoTexture);re(ot,E);let Z,xt=E.mipmaps,pt=E.isVideoTexture!==!0,vt=it.__version===void 0||Q===!0,Wt=lt.dataReady,he=S(E,Y);if(E.isDepthTexture)J=_(E.format===Gi,E.type),vt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,J,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,J,Y.width,Y.height,0,ht,N,null));else if(E.isDataTexture)if(xt.length>0){pt&&vt&&e.texStorage2D(i.TEXTURE_2D,he,J,xt[0].width,xt[0].height);for(let ut=0,Yt=xt.length;ut<Yt;ut++)Z=xt[ut],pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,ht,N,Z.data):e.texImage2D(i.TEXTURE_2D,ut,J,Z.width,Z.height,0,ht,N,Z.data);E.generateMipmaps=!1}else pt?(vt&&e.texStorage2D(i.TEXTURE_2D,he,J,Y.width,Y.height),Wt&&dt(E,Y,ht,N)):e.texImage2D(i.TEXTURE_2D,0,J,Y.width,Y.height,0,ht,N,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,J,xt[0].width,xt[0].height,Y.depth);for(let ut=0,Yt=xt.length;ut<Yt;ut++)if(Z=xt[ut],E.format!==di)if(ht!==null)if(pt){if(Wt)if(E.layerUpdates.size>0){let le=Jh(Z.width,Z.height,E.format,E.type);for(let Et of E.layerUpdates){let De=Z.data.subarray(Et*le/Z.data.BYTES_PER_ELEMENT,(Et+1)*le/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,Z.width,Z.height,1,ht,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Z.width,Z.height,Y.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,J,Z.width,Z.height,Y.depth,0,Z.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Z.width,Z.height,Y.depth,ht,N,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,J,Z.width,Z.height,Y.depth,0,ht,N,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pt&&vt&&e.texStorage2D(i.TEXTURE_2D,he,J,xt[0].width,xt[0].height);for(let ut=0,Yt=xt.length;ut<Yt;ut++)Z=xt[ut],E.format!==di?ht!==null?pt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,J,Z.width,Z.height,0,Z.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,ht,N,Z.data):e.texImage2D(i.TEXTURE_2D,ut,J,Z.width,Z.height,0,ht,N,Z.data)}else if(E.isDataArrayTexture)if(pt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,J,Y.width,Y.height,Y.depth),Wt)if(E.layerUpdates.size>0){let ut=Jh(Y.width,Y.height,E.format,E.type);for(let Yt of E.layerUpdates){let le=Y.data.subarray(Yt*ut/Y.data.BYTES_PER_ELEMENT,(Yt+1)*ut/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Y.width,Y.height,1,ht,N,le)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ht,N,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Y.width,Y.height,Y.depth,0,ht,N,Y.data);else if(E.isData3DTexture)pt?(vt&&e.texStorage3D(i.TEXTURE_3D,he,J,Y.width,Y.height,Y.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ht,N,Y.data)):e.texImage3D(i.TEXTURE_3D,0,J,Y.width,Y.height,Y.depth,0,ht,N,Y.data);else if(E.isFramebufferTexture){if(vt)if(pt)e.texStorage2D(i.TEXTURE_2D,he,J,Y.width,Y.height);else{let ut=Y.width,Yt=Y.height;for(let le=0;le<he;le++)e.texImage2D(i.TEXTURE_2D,le,J,ut,Yt,0,ht,N,null),ut>>=1,Yt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),Y.parentNode!==ut){ut.appendChild(Y),u.add(E),ut.onpaint=Yt=>{let le=Yt.changedElements;for(let Et of u)le.includes(Et.image)&&(Et.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let le=i.RGBA,Et=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Et,De,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(pt&&vt){let ut=Ht(xt[0]);e.texStorage2D(i.TEXTURE_2D,he,J,ut.width,ut.height)}for(let ut=0,Yt=xt.length;ut<Yt;ut++)Z=xt[ut],pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ht,N,Z):e.texImage2D(i.TEXTURE_2D,ut,J,ht,N,Z);E.generateMipmaps=!1}else if(pt){if(vt){let ut=Ht(Y);e.texStorage2D(i.TEXTURE_2D,he,J,ut.width,ut.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,N,Y)}else e.texImage2D(i.TEXTURE_2D,0,J,ht,N,Y);M(E)&&E.mipmapsAutoUpdate===!0&&v(ot),it.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ct(R,E,z){if(E.image.length!==6)return;let ot=pe(R,E),Q=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let lt=n.get(Q);if(Q.version!==lt.__version||ot===!0){e.activeTexture(i.TEXTURE0+z);let it=ve.getPrimaries(ve.workingColorSpace),q=E.colorSpace===Vi?null:ve.getPrimaries(E.colorSpace),Y=E.colorSpace===Vi||it===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,J=[];for(let Et=0;Et<6;Et++)!ht&&!N?J[Et]=y(E.image[Et],!0,s.maxCubemapSize):J[Et]=N?E.image[Et].image:E.image[Et],J[Et]=Tt(E,J[Et]);let Z=J[0],xt=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),vt=w(E.internalFormat,xt,pt,E.normalized,E.colorSpace),Wt=E.isVideoTexture!==!0,he=lt.__version===void 0||ot===!0,ut=Q.dataReady,Yt=S(E,Z);re(i.TEXTURE_CUBE_MAP,E);let le;if(E.isDepthTexture){if(vt=_(E.format===Gi,E.type),he)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,vt,Z.width,Z.height,0,xt,pt,null)}else if(ht){Wt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,vt,Z.width,Z.height);for(let Et=0;Et<6;Et++){le=J[Et].mipmaps;for(let De=0;De<le.length;De++){let un=le[De];E.format!==di?xt!==null?Wt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De,0,0,un.width,un.height,xt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De,vt,un.width,un.height,0,un.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De,0,0,un.width,un.height,xt,pt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De,vt,un.width,un.height,0,xt,pt,un.data)}}}else{if(le=E.mipmaps,Wt&&he){le.length>0&&Yt++;let Et=Ht(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,vt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(N){Wt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,J[Et].width,J[Et].height,xt,pt,J[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,vt,J[Et].width,J[Et].height,0,xt,pt,J[Et].data);for(let De=0;De<le.length;De++){let qi=le[De].image[Et].image;Wt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De+1,0,0,qi.width,qi.height,xt,pt,qi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De+1,vt,qi.width,qi.height,0,xt,pt,qi.data)}}else{Wt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,xt,pt,J[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,vt,xt,pt,J[Et]);for(let De=0;De<le.length;De++){let un=le[De];Wt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De+1,0,0,xt,pt,un.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,De+1,vt,xt,pt,un.image[Et])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function gt(R,E,z,ot,Q,lt){let it=r.convert(z.format,z.colorSpace),q=r.convert(z.type),Y=w(z.internalFormat,it,q,z.normalized,z.colorSpace),ht=n.get(E),N=n.get(z);if(N.__renderTarget=E,!ht.__hasExternalTextures){let J=Math.max(1,E.width>>lt),Z=Math.max(1,E.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,Y,J,Z,E.depth,0,it,q,null):e.texImage2D(Q,lt,Y,J,Z,0,it,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,N.__webglTexture,0,$t(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,N.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let ot=E.depthTexture,Q=ot&&ot.isDepthTexture?ot.type:null,lt=_(E.stencilBuffer,Q),it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(E),lt,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,R)}else{let ot=E.textures;for(let Q=0;Q<ot.length;Q++){let lt=ot[Q],it=r.convert(lt.format,lt.colorSpace),q=r.convert(lt.type),Y=w(lt.internalFormat,it,q,lt.normalized,lt.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(E),Y,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(E),Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,E,z){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let lt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),ot?rt(E.depthTexture,0):St(E.depthTexture,0);let it=Q.__webglTexture,q=$t(E),Y=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ht=E.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Oi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Y,it,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Y,it,0);else if(E.depthTexture.format===Gi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Y,it,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Y,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(R){let E=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",Q)};ot.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=ot}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ot=0;ot<6;ot++)Nt(E.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],R,0):Nt(E.__webglFramebuffer,R,0);else if(z){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),te(E.__webglDepthbuffer[ot],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),te(E.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(R,E,z){let ot=n.get(R);E!==void 0&&gt(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&oe(R)}function Se(R){let E=R.texture,z=n.get(R),ot=n.get(E);R.addEventListener("dispose",B),P(R);let Q=R.textures,lt=R.isWebGLCubeRenderTarget===!0,it=Q.length>1;if(it||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let q=0;q<6;q++)if(E.mipmaps.length>0){z.__webglFramebuffer[q]=[];for(let Y=0;Y<E.mipmaps.length;Y++)z.__webglFramebuffer[q][Y]=i.createFramebuffer()}else z.__webglFramebuffer[q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let q=0;q<E.mipmaps.length;q++)z.__webglFramebuffer[q]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(it)for(let q=0,Y=Q.length;q<Y;q++){let ht=n.get(Q[q]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let Y=Q[q];z.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[q]);let ht=r.convert(Y.format,Y.colorSpace),N=r.convert(Y.type),J=w(Y.internalFormat,ht,N,Y.normalized,Y.colorSpace,R.isXRRenderTarget===!0),Z=$t(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,J,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,z.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),te(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let q=0;q<6;q++)if(E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)gt(z.__webglFramebuffer[q][Y],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else gt(z.__webglFramebuffer[q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(it){for(let q=0,Y=Q.length;q<Y;q++){let ht=Q[q],N=n.get(ht),J=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,N.__webglTexture),re(J,ht),gt(z.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+q,J,0),M(ht)&&v(J)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,ot.__webglTexture),re(q,E),E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)gt(z.__webglFramebuffer[Y],R,E,i.COLOR_ATTACHMENT0,q,Y);else gt(z.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,q,0);M(E)?v(q):E.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&oe(R)}function F(R){let E=R.textures;for(let z=0,ot=E.length;z<ot;z++){let Q=E[z];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let lt=b(R),it=n.get(Q).__webglTexture;e.bindTexture(lt,it),v(lt),e.unbindTexture()}}}let Ve=[];function nt(R){if(R.samples>0){if(ct(R)===!1){let E=R.textures,z=R.width,ot=R.height,Q=i.COLOR_BUFFER_BIT,lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(R),q=E.length>1;if(q)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let N=n.get(E[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,z,ot,0,0,z,ot,Q,i.NEAREST),c===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ve.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let N=n.get(E[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function $t(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Tt(R,E){let z=R.colorSpace,ot=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Jr&&z!==Vi&&(ve.getTransfer(z)===Ie?(ot!==di||Q!==Un)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",z)),E}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Xt,this.resetTextureUnits=et,this.getTextureUnits=st,this.setTextureUnits=Dt,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=Vt,this.setTextureCube=rt,this.rebindTextures=ce,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ct,this.dispose=D}function pv(i,t){function e(n,s=Vi){let r,a=ve.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===di)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===as)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Fa)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===El||n===wl||n===Ua||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol||n===Bl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Gl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Oa||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new uu,m={},y=e.getContextAttributes(),M=null,v=null,b=[],w=[],_=new yt,S=null,P=null,A=new yn;A.viewport=new Xe;let L=new yn;L.viewport=new Xe;let B=[A,L],k=new rl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let St=b[K];return St===void 0&&(St=new lr,b[K]=St),St.getTargetRaySpace()},this.getControllerGrip=function(K){let St=b[K];return St===void 0&&(St=new lr,b[K]=St),St.getGripSpace()},this.getHand=function(K){let St=b[K];return St===void 0&&(St=new lr,b[K]=St),St.getHandSpace()};function O(K){let St=w.indexOf(K.inputSource);if(St===-1)return;let Lt=b[St];Lt!==void 0&&(Lt.update(K.inputSource,K.frame,l||a),Lt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let K=0;K<b.length;K++){let St=w[K];St!==null&&(w[K]=null,b[K].disconnect(St))}I=null,D=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Vt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=y.stencil?Gi:Oi,Vt=y.stencil?Ps:hi);let kt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Gn(d.textureWidth,d.textureHeight,{format:di,type:Un,depthTexture:new ki(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Gn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(K){for(let St=0;St<K.removed.length;St++){let Lt=K.removed[St],Vt=w.indexOf(Lt);Vt>=0&&(w[Vt]=null,b[Vt].disconnect(Lt))}for(let St=0;St<K.added.length;St++){let Lt=K.added[St],Vt=w.indexOf(Lt);if(Vt===-1){for(let kt=0;kt<b.length;kt++)if(kt>=w.length){w.push(Lt),Vt=kt;break}else if(w[kt]===null){w[kt]=Lt,Vt=kt;break}if(Vt===-1)break}let rt=b[Vt];rt&&rt.connect(Lt)}}function W(K,St){St===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(St.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let St=K.near,Lt=K.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),k.near=L.near=A.near=St,k.far=L.far=A.far=Lt,(I!==k.near||D!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,D=k.far),k.layers.mask=K.layers.mask|6,A.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let Vt=K.parent,rt=k.cameras;W(k,Vt);for(let kt=0;kt<rt.length;kt++)W(rt[kt],Vt);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),et(K,k,Vt)};function et(K,St,Lt){Lt===null?K.matrix.copy(St.matrixWorld):(K.matrix.copy(Lt.matrixWorld),K.matrix.invert(),K.matrix.multiply(St.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(St.projectionMatrix),K.projectionMatrixInverse.copy(St.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(K){return m[K]};let st=null;function Dt(K,St){if(h=St.getViewerPose(l||a),p=St,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Vt=!1;Lt.length!==k.cameras.length&&(k.cameras.length=0,Vt=!0);for(let qt=0;qt<Lt.length;qt++){let re=Lt[qt],pe=null;if(f!==null)pe=f.getViewport(re);else{let dt=u.getViewSubImage(d,re);pe=dt.viewport,qt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let j=B[qt];j===void 0&&(j=new yn,j.layers.enable(qt),j.viewport=new Xe,B[qt]=j),j.matrix.fromArray(re.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(re.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(pe.x,pe.y,pe.width,pe.height),qt===0&&(k.matrix.copy(j.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Vt===!0&&k.cameras.push(j)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let qt=u.getDepthInformation(Lt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Lt.length;qt++){let re=Lt[qt].camera;if(re){let pe=m[re];pe||(pe=new ha,m[re]=pe);let j=u.getCameraImage(re);pe.sourceTexture=j}}}}for(let Lt=0;Lt<b.length;Lt++){let Vt=w[Lt],rt=b[Lt];Vt!==null&&rt!==void 0&&rt.update(Vt,St,l||a)}st&&st(K,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),p=null}let Xt=new zf;Xt.setAnimationLoop(Dt),this.setAnimationLoop=function(K){st=K},this.dispose=function(){}}},_v=new se,Jf=new ee;Jf.set(-1,0,0,0,1,0,0,0,1);function xv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$h(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yv(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",g));let b=M.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let M=i.createBuffer(),v=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,_=v.length;w<_;w++){let S=v[w];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],w,P,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,b){if(d(y,M,v,b)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let A=_[P],L=x(A,!0);u(A,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,b){let w=y.value,_=M+"_"+v;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let S=b[_],P=!1;for(let A=0;A<w.length;A++)f(w[A],S,A)===!0&&(P=!0);return P}return f(w,b,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,b=16;for(let _=0,S=M.length;_<S;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,L=P.length;A<L;A++){let B=P[A],k=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(M[_])||Array.isArray(B.value),D=v;for(let H=0,tt=k.length;H<tt;H++){let W=k[H],et=x(W,I),st=v%b,Dt=st%et.boundary,Xt=st+Dt;v+=Dt,Xt!==0&&b-Xt<et.storage&&(v+=b-Xt),H===0&&(D=v),v+=et.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((v-D)/Float32Array.BYTES_PER_ELEMENT),B.__offset=D}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Mv(){return bi===null&&(bi=new aa(vv,16,16,as,ui),bi.name="DFG_LUT",bi.minFilter=Rn,bi.magFilter=Rn,bi.wrapS=xi,bi.wrapT=xi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Kl=class{constructor(t={}){let{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([gl,ml,pl]),m=new Set([Un,hi,xr,Ps,ul,dl]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,w=null,_=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,B=null,k=null,I=null,D=null;this._outputColorSpace=xn;let O=0,H=0,tt=null,W=-1,et=null,st=new Xe,Dt=new Xe,Xt=null,K=new Rt(0),St=0,Lt=e.width,Vt=e.height,rt=1,kt=null,Pe=null,qt=new Xe(0,0,Lt,Vt),re=new Xe(0,0,Lt,Vt),pe=!1,j=new ns,dt=new ko,ft=!1,Ct=!1,gt=new se,te=new C,Nt=new Xe,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Se(){return tt===null?rt:1}let F=n;function Ve(T,U){return e.getContext(T,U)}let nt,$t,ct,be,Tt,Ht,R,E,z,ot,Q,lt,it,q,Y,ht,N,J,Z,xt,pt,vt,Wt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Et,!1),F===null){let U="webgl2";if(F=Ve(U,T),F===null)throw Ve(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),jt("WebGLRenderer: "+T.message),T}function he(){nt=new Lx(F),nt.init(),pt=new pv(F,nt),$t=new Mx(F,nt,t,pt),ct=new dv(F,nt),$t.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),k=F.createFramebuffer(),I=F.createFramebuffer(),D=F.createFramebuffer(),be=new Fx(F),Tt=new Qy,Ht=new fv(F,nt,ct,Tt,$t,pt,be),R=new Ix(A),E=new Om(F),vt=new yx(F,E),z=new Dx(F,E,be,vt),ot=new Ox(F,z,E,vt,be),J=new Ux(F,$t,Ht),Y=new Sx(Tt),Q=new Jy(A,R,nt,$t,vt,Y),lt=new xv(A,Tt),it=new tv,q=new av(nt),N=new xx(A,R,ct,ot,p,c),ht=new uv(A,ot,$t),Wt=new yv(F,be,$t,ct),Z=new vx(F,nt,be),xt=new Nx(F,nt,be),be.programs=Q.programs,A.capabilities=$t,A.extensions=nt,A.properties=Tt,A.renderLists=it,A.shadowMap=ht,A.state=ct,A.info=be}x!==Un&&(P=new kx(x,e.width,e.height,o,s,r));let ut=new du(A,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(Lt,Vt,!1))},this.getSize=function(T){return T.set(Lt,Vt)},this.setSize=function(T,U,X=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=T,Vt=U,e.width=Math.floor(T*rt),e.height=Math.floor(U*rt),X===!0&&(e.style.width=T+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Lt*rt,Vt*rt).floor()},this.setDrawingBufferSize=function(T,U,X){Lt=T,Vt=U,rt=X,e.width=Math.floor(T*X),e.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Un){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(st)},this.getViewport=function(T){return T.copy(qt)},this.setViewport=function(T,U,X,G){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,U,X,G),ct.viewport(st.copy(qt).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,U,X,G){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,U,X,G),ct.scissor(Dt.copy(re).multiplyScalar(Se()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){ct.setScissorTest(pe=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let G=0;if(T){let V=!1;if(tt!==null){let bt=tt.texture.format;V=g.has(bt)}if(V){let bt=tt.texture.type,Ut=m.has(bt),Mt=N.getClearColor(),At=N.getClearAlpha(),zt=Mt.r,ie=Mt.g,xe=Mt.b;Ut?(y[0]=zt,y[1]=ie,y[2]=xe,y[3]=At,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=zt,M[1]=ie,M[2]=xe,M[3]=At,F.clearBufferiv(F.COLOR,0,M))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),N.dispose(),it.dispose(),q.dispose(),Ht.dispose(),Tt.dispose(),R.dispose(),ot.dispose(),z.dispose(),vt.dispose(),Wt.dispose(),Q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Fu),ut.removeEventListener("sessionend",Uu),ms.stop()};function Yt(T){T.preventDefault(),Vh("WebGLRenderer: Context Lost."),L=!0}function le(){Vh("WebGLRenderer: Context Restored."),L=!1;let T=be.autoReset,U=ht.enabled,X=ht.autoUpdate,G=ht.needsUpdate,V=ht.type;he(),be.autoReset=T,ht.enabled=U,ht.autoUpdate=X,ht.needsUpdate=G,ht.type=V}function Et(T){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function De(T){let U=T.target;U.removeEventListener("dispose",De),un(U)}function un(T){qi(T),Tt.remove(T)}function qi(T){let U=Tt.get(T).programs;U!==void 0&&(U.forEach(function(X){Q.releaseProgram(X)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,G,V,bt){U===null&&(U=oe);let Ut=V.isMesh&&V.matrixWorld.determinantAffine()<0,Mt=r0(T,U,X,G,V);ct.setMaterial(G,Ut);let At=X.index,zt=1;if(G.wireframe===!0){if(At=z.getWireframeAttribute(X),At===void 0)return;zt=2}let ie=X.drawRange,xe=X.attributes.position,Ot=ie.start*zt,ye=(ie.start+ie.count)*zt;bt!==null&&(Ot=Math.max(Ot,bt.start*zt),ye=Math.min(ye,(bt.start+bt.count)*zt)),At!==null?(Ot=Math.max(Ot,0),ye=Math.min(ye,At.count)):xe!=null&&(Ot=Math.max(Ot,0),ye=Math.min(ye,xe.count));let nn=ye-Ot;if(nn<0||nn===1/0)return;vt.setup(V,G,Mt,X,At);let Oe,Ue=Z;if(At!==null&&(Oe=E.get(At),Ue=xt,Ue.setIndex(Oe)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*Se()),Ue.setMode(F.LINES)):Ue.setMode(F.TRIANGLES);else if(V.isLine){let Mn=G.linewidth;Mn===void 0&&(Mn=1),ct.setLineWidth(Mn*Se()),V.isLineSegments?Ue.setMode(F.LINES):V.isLineLoop?Ue.setMode(F.LINE_LOOP):Ue.setMode(F.LINE_STRIP)}else V.isPoints?Ue.setMode(F.POINTS):V.isSprite&&Ue.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Mn=V._multiDrawStarts,Bt=V._multiDrawCounts,An=V._multiDrawCount,Re=At?E.get(At).bytesPerElement:1,gs=Tt.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<An;Sn++)gs.setValue(F,"_gl_DrawID",Sn),Ue.render(Mn[Sn]/Re,Bt[Sn])}else if(V.isInstancedMesh)Ue.renderInstances(Ot,nn,V.count);else if(X.isInstancedBufferGeometry){let Mn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Bt=Math.min(X.instanceCount,Mn);Ue.renderInstances(Ot,nn,Bt)}else Ue.render(Ot,nn)};function Nu(T,U,X,G){B!==null&&T.isNodeMaterial&&B.setObject(G,T),ft===!0&&Y.setState(T,X,!1),T.transparent===!0&&T.side===$e&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Or(T,U,G),T.side=Mi,T.needsUpdate=!0,Or(T,U,G),T.side=$e):Or(T,U,G)}this.compile=function(T,U,X=null){X===null&&(X=T),B!==null&&B.renderStart(T,U,X),w=q.get(X),w.init(U),S.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),T!==X&&T.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ct=this.localClippingEnabled,ft=Y.init(this.clippingPlanes,Ct),ft===!0&&Y.setGlobalState(this.clippingPlanes,U),B!==null&&ht.render(w.state.shadowsArray,X,U);let G=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let bt=V.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let Mt=bt[Ut];Nu(Mt,X,U,V),G.add(Mt)}else Nu(bt,X,U,V),G.add(bt)}),w=S.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(T,U,X=null){let G=this.compile(T,U,X);return new Promise(V=>{function bt(){if(G.forEach(function(Ut){let At=Tt.get(Ut).currentProgram;(At===void 0||At.isReady())&&G.delete(Ut)}),G.size===0){V(T);return}setTimeout(bt,10)}nt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Nc=null;function i0(T){Nc&&Nc(T)}function Fu(){ms.stop()}function Uu(){ms.start()}let ms=new zf;ms.setAnimationLoop(i0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(T){Nc=T,ut.setAnimationLoop(T),T===null?ms.stop():ms.start()},ut.addEventListener("sessionstart",Fu),ut.addEventListener("sessionend",Uu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(T,U);let X=ut.enabled===!0&&ut.isPresenting===!0,G=P!==null&&(tt===null||X)&&P.begin(A,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,tt),w=q.get(T,S.length),w.init(U),w.state.textureUnits=Ht.getTextureUnits(),S.push(w),gt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?dt.setFromArrayCamera(U):j.setFromProjectionMatrix(gt,Qn,U.reversedDepth),Ct=this.localClippingEnabled,ft=Y.init(this.clippingPlanes,Ct),b=it.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&Fc(Ut,U,-1/0,A.sortObjects)}Fc(T,U,0,A.sortObjects),b.finish(),B!==null&&B.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(kt,Pe),ce=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ce&&N.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Y.beginShadows();let V=w.state.shadowsArray;if(ht.render(V,T,U),ft===!0&&Y.endShadows(),(G&&P.hasRenderPass())===!1){let Ut=b.opaque,Mt=b.transmissive;if(w.setupLights(),U.isArrayCamera){let At=U.cameras;if(Mt.length>0)for(let zt=0,ie=At.length;zt<ie;zt++){let xe=At[zt];Bu(Ut,Mt,T,xe)}ce&&N.render(T);for(let zt=0,ie=At.length;zt<ie;zt++){let xe=At[zt];Ou(b,T,xe,xe.viewport)}}else Mt.length>0&&Bu(Ut,Mt,T,U),ce&&N.render(T),Ou(b,T,U)}tt!==null&&H===0&&(Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt)),G&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),vt.resetDefaultState(),W=-1,et=null,S.pop(),S.length>0?(w=S[S.length-1],Ht.setTextureUnits(w.state.textureUnits),ft===!0&&Y.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,B!==null&&B.renderEnd()};function Fc(T,U,X,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ut=U.isArrayCamera?dt:j;if(!T.frustumCulled||T.intersectsFrustum(Ut)){G&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Mt=ot.update(T),At=T.material;At.visible&&b.push(T,Mt,At,X,Nt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=U.isArrayCamera?dt:j;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let Mt=ot.update(T),At=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Nt.copy(Mt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(At)){let zt=Mt.groups;for(let ie=0,xe=zt.length;ie<xe;ie++){let Ot=zt[ie],ye=At[Ot.materialIndex];ye&&ye.visible&&b.push(T,Mt,ye,X,Nt.z,Ot,U)}}else At.visible&&b.push(T,Mt,At,X,Nt.z,null,U)}}}let bt=T.children;for(let Ut=0,Mt=bt.length;Ut<Mt;Ut++)Fc(bt[Ut],U,X,G)}function Ou(T,U,X,G){let{opaque:V,transmissive:bt,transparent:Ut}=T;w.setupLightsView(X),ft===!0&&Y.setGlobalState(A.clippingPlanes,X),G&&ct.viewport(st.copy(G)),V.length>0&&Qa(V,U,X),bt.length>0&&Qa(bt,U,X),Ut.length>0&&Qa(Ut,U,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Bu(T,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Ot=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Gn(1,1,{generateMipmaps:!0,type:Ot?ui:Un,minFilter:zi,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let bt=w.state.transmissionRenderTarget[G.id],Ut=G.viewport||st;bt.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),At=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(K),St=A.getClearAlpha(),St<1&&A.setClearColor(16777215,.5),A.clear(),ce&&N.render(X);let ie=A.toneMapping;A.toneMapping=Si;let xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ft===!0&&Y.setGlobalState(A.clippingPlanes,G),Qa(T,X,G),Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ye=0,nn=U.length;ye<nn;ye++){let Oe=U[ye],{object:Ue,geometry:Mn,material:Bt,group:An}=Oe;if(Bt.side===$e&&Ue.layers.test(G.layers)){let Re=Bt.side;Bt.side=tn,Bt.needsUpdate=!0,ku(Ue,X,G,Mn,Bt,An),Bt.side=Re,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt))}A.setRenderTarget(Mt,At,zt),A.setClearColor(K,St),xe!==void 0&&(G.viewport=xe),A.toneMapping=ie}function Qa(T,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,bt=T.length;V<bt;V++){let Ut=T[V],{object:Mt,geometry:At,group:zt}=Ut,ie=Ut.material;ie.allowOverride===!0&&G!==null&&(ie=G),Mt.layers.test(X.layers)&&ku(Mt,U,X,At,ie,zt)}}function ku(T,U,X,G,V,bt){B!==null&&V.isNodeMaterial&&B.setObject(T,V),T.onBeforeRender(A,U,X,G,V,bt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,U,X,G,T,bt),V.transparent===!0&&V.side===$e&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,A.renderBufferDirect(X,U,G,V,T,bt),V.side=Mi,V.needsUpdate=!0,A.renderBufferDirect(X,U,G,V,T,bt),V.side=$e):A.renderBufferDirect(X,U,G,V,T,bt),T.onAfterRender(A,U,X,G,V,bt)}function Hu(T){let U=0;for(let X of T)X.texture!==null&&U++;return U}function Or(T,U,X){U.isScene!==!0&&(U=oe);let G=Tt.get(T),V=w.state.lights,bt=w.state.shadowsArray,Ut=V.state.version,Mt=Q.getParameters(T,V.state,bt,U,X,w.state.lightProbeGridArray),At=Q.getProgramCacheKey(Mt),zt=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=R.get(T.envMap||G.environment,ie),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",De),zt=new Map,G.programs=zt,G.programVariants=new Map);let xe=zt.get(At);if(xe!==void 0){if(G.currentProgram===xe&&G.lightsStateVersion===Ut)return Gu(T,Mt),xe}else Mt.uniforms=Q.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,X,Mt),T.onBeforeCompile(Mt,A),xe=Q.acquireProgram(Mt,At),zt.set(At,xe),G.uniforms=Mt.uniforms;let Ot=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=Y.uniform),Gu(T,Mt),G.needsLights=o0(T),G.lightsStateVersion=Ut,G.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.lightProbe.value=V.state.probe,Ot.sunLights.value=V.state.sun,Ot.sunLightShadows.value=V.state.sunShadow,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.sunShadowMatrix.value=V.state.sunShadowMatrix,Ot.sunShadowCascade.value=V.state.sunShadowCascade,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Hu(w.state.lightProbeGridArray),G.currentProgram=xe,G.uniformsList=null,xe}function s0(T,U,X,G,V){let bt=Tt.get(T),Ut=bt.currentProgram.id+","+G+","+V,Mt=bt.programVariants.get(Ut);return Mt===void 0?(Mt=Or(T,U,X),bt.programVariants.set(Ut,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=G,bt.toneMapping=V),Mt}function zu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Gu(T,U){let X=Tt.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function r0(T,U,X,G,V){U.isScene!==!0&&(U=oe),Ht.resetTextureUnits();let bt=U.fog,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,Mt=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ve.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=R.get(G.envMap||Ut,At),ie=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,xe=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ot=!!X.morphAttributes.position,ye=!!X.morphAttributes.normal,nn=!!X.morphAttributes.color,Oe=Si;G.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let Ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Mn=Ue!==void 0?Ue.length:0,Bt=Tt.get(G),An=w.state.lights;if(ft===!0&&(Ct===!0||T!==et)){let qe=T===et&&G.id===W;Y.setState(G,T,qe)}let Re=!1,gs=!1;G.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==An.state.version||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==zt||G.fog===!0&&Bt.fog!==bt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Y.numPlanes||Bt.numIntersection!==Y.numIntersection)||Bt.vertexAlphas!==ie||Bt.vertexTangents!==xe||Bt.morphTargets!==Ot||Bt.morphNormals!==ye||Bt.morphColors!==nn||Bt.morphTargetsCount!==Mn||Bt.numLightProbeGrids!==Hu(w.state.lightProbeGridArray)?Re=!0:(Bt.outputColorSpace!==Mt||Bt.toneMapping!==Oe)&&(gs=!0):(Re=!0,Bt.__version=G.version);let Sn=Bt.currentProgram;(Re===!0||gs===!0)&&(Sn=gs===!0?s0(G,U,V,Mt,Oe):Or(G,U,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,Sn,Bt));let ja=!1,Yi=!1,_s=!1,Te=Sn.getUniforms(),_n=Bt.uniforms;if(ct.useProgram(Sn.program)&&(ja=!0,Yi=!0,_s=!0),G.id!==W&&(W=G.id,Yi=!0),ja||et!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(F,"projectionMatrix",T.projectionMatrix),Te.setValue(F,"viewMatrix",T.matrixWorldInverse);let dn=Te.map.cameraPosition;dn!==void 0&&dn.setValue(F,te.setFromMatrixPosition(T.matrixWorld)),$t.logarithmicDepthBuffer&&Te.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Te.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,Yi=!0,_s=!0)}if(Bt.needsLights&&(An.state.sunShadowMap.length>0&&Te.setValue(F,"sunShadowMap",An.state.sunShadowMap,Ht),An.state.directionalShadowMap.length>0&&Te.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,Ht),An.state.spotShadowMap.length>0&&Te.setValue(F,"spotShadowMap",An.state.spotShadowMap,Ht),An.state.pointShadowMap.length>0&&Te.setValue(F,"pointShadowMap",An.state.pointShadowMap,Ht)),V.isSkinnedMesh){Te.setOptional(F,V,"bindMatrix"),Te.setOptional(F,V,"bindMatrixInverse");let qe=V.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Te.setValue(F,"boneTexture",qe.boneTexture,Ht))}V.isBatchedMesh&&(Te.setOptional(F,V,"batchingTexture"),Te.setValue(F,"batchingTexture",V._matricesTexture,Ht),Te.setOptional(F,V,"batchingIdTexture"),Te.setValue(F,"batchingIdTexture",V._indirectTexture,Ht),Te.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(F,"batchingColorTexture",V._colorsTexture,Ht));let si=X.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&J.update(V,X,Sn),(Yi||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,Te.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Mv()),Yi){if(Te.setValue(F,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&a0(_n,_s),bt&&G.fog===!0&&lt.refreshFogUniforms(_n,bt),lt.refreshMaterialUniforms(_n,G,rt,Vt,w.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let qe=v,dn=0;for(let Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(qe.textures[dn]=Ci.texture,qe.min[dn]=Ci.boundingBox.min,qe.max[dn]=Ci.boundingBox.max,qe.resolution[dn]=Ci.resolution,dn++);for(let Ci in qe)qe[Ci].length=dn;_n.probesSH.value=qe.textures,_n.probesMin.value=qe.min,_n.probesMax.value=qe.max,_n.probesResolution.value=qe.resolution}yr.upload(F,zu(Bt),_n,Ht)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yr.upload(F,zu(Bt),_n,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Te.setValue(F,"center",V.center),Te.setValue(F,"modelViewMatrix",V.modelViewMatrix),Te.setValue(F,"normalMatrix",V.normalMatrix),Te.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let qe=G.uniformsGroups;for(let dn=0,Ci=qe.length;dn<Ci;dn++){let Wu=qe[dn];Wt.update(Wu,Sn),Wt.bind(Wu,Sn)}}return Sn}function a0(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function o0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,U,X){let G=Tt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Tt.get(T.texture).__webglTexture=U,Tt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Tt.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){tt=T,O=U,H=X;let G=null,V=!1,bt=!1;if(T){let Mt=Tt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),st.copy(T.viewport),Dt.copy(T.scissor),Xt=T.scissorTest,ct.viewport(st),ct.scissor(Dt),ct.setScissorTest(Xt),W=-1;return}else if(Mt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Ht.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(Mt.__boundDepthTexture!==ie){if(ie!==null&&Tt.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(bt=!0);let zt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?G=zt[U][X]:G=zt[U],V=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?G=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[X]:G=zt,st.copy(T.viewport),Dt.copy(T.scissor),Xt=T.scissorTest}else st.copy(qt).multiplyScalar(rt).floor(),Dt.copy(re).multiplyScalar(rt).floor(),Xt=pe;if(X!==0&&(G=k),ct.bindFramebuffer(F.FRAMEBUFFER,G)&&ct.drawBuffers(T,G),ct.viewport(st),ct.scissor(Dt),ct.setScissorTest(Xt),V){let Mt=Tt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,X)}else if(bt){let Mt=U;for(let At=0;At<T.textures.length;At++){let zt=Tt.get(T.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,zt.__webglTexture,X,Mt)}}else if(T!==null&&X!==0){let Mt=Tt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,X)}W=-1};function Vu(T){let U=Tt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=$t.textureFormatReadable(T.format),U.__typeReadable=$t.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,G,V,bt,Ut,Mt=0){if(!(T&&T.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(At=At[Ut],Array.isArray(At)&&(At=At[0])),At){ct.bindFramebuffer(F.FRAMEBUFFER,At);try{let zt=T.textures[Mt],ie=zt.format,xe=zt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let Ot=Vu(zt);if(Ot.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&X>=0&&X<=T.height-V&&F.readPixels(U,X,G,V,pt.convert(ie),pt.convert(xe),bt)}finally{let zt=tt!==null?Tt.get(tt).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,G,V,bt,Ut,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(At=At[Ut],Array.isArray(At)&&(At=At[0])),At)if(U>=0&&U<=T.width-G&&X>=0&&X<=T.height-V){ct.bindFramebuffer(F.FRAMEBUFFER,At);let zt=T.textures[Mt],ie=zt.format,xe=zt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let Ot=Vu(zt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(U,X,G,V,pt.convert(ie),pt.convert(xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let nn=tt!==null?Tt.get(tt).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,nn);let Oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lf(F,Oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ye),F.deleteSync(Oe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let G=Math.pow(2,-X),V=Math.floor(T.image.width*G),bt=Math.floor(T.image.height*G),Ut=U!==null?U.x:0,Mt=U!==null?U.y:0;Ht.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Ut,Mt,V,bt),ct.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,G=null,V=0,bt=0){let Ut,Mt,At,zt,ie,xe,Ot,ye,nn,Oe=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(X!==null)Ut=X.max.x-X.min.x,Mt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,ie=X.min.y,xe=X.isBox3?X.min.z:0;else{let Te=Math.pow(2,-V);Ut=Math.floor(Oe.width*Te),Mt=Math.floor(Oe.height*Te),T.isDataArrayTexture?At=Oe.depth:T.isData3DTexture?At=Math.floor(Oe.depth*Te):At=1,zt=0,ie=0,xe=0}G!==null?(Ot=G.x,ye=G.y,nn=G.z):(Ot=0,ye=0,nn=0);let Ue=pt.convert(U.format),Mn=pt.convert(U.type),Bt;U.isData3DTexture?(Ht.setTexture3D(U,0),Bt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ht.setTexture2DArray(U,0),Bt=F.TEXTURE_2D_ARRAY):(Ht.setTexture2D(U,0),Bt=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let An=ct.getParameter(F.UNPACK_ROW_LENGTH),Re=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),gs=ct.getParameter(F.UNPACK_SKIP_PIXELS),Sn=ct.getParameter(F.UNPACK_SKIP_ROWS),ja=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,Oe.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),ct.pixelStorei(F.UNPACK_SKIP_ROWS,ie),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,xe);let Yi=T.isDataArrayTexture||T.isData3DTexture,_s=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Te=Tt.get(T),_n=Tt.get(U),si=Tt.get(Te.__renderTarget),qe=Tt.get(_n.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,si.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let dn=0;dn<At;dn++)Yi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,V,xe+dn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,bt,nn+dn)),F.blitFramebuffer(zt,ie,zt+Ut,ie+Mt,Ot,ye,Ot+Ut,ye+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Tt.has(T)){let Te=Tt.get(T),_n=Tt.get(U);ct.bindFramebuffer(F.READ_FRAMEBUFFER,I),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let si=0;si<At;si++)Yi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.__webglTexture,V,xe+si):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,V),_s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_n.__webglTexture,bt,nn+si):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_n.__webglTexture,bt),V!==0?F.blitFramebuffer(zt,ie,zt+Ut,ie+Mt,Ot,ye,Ot+Ut,ye+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):_s?F.copyTexSubImage3D(Bt,bt,Ot,ye,nn+si,zt,ie,Ut,Mt):F.copyTexSubImage2D(Bt,bt,Ot,ye,zt,ie,Ut,Mt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _s?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Bt,bt,Ot,ye,nn,Ut,Mt,At,Ue,Mn,Oe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,bt,Ot,ye,nn,Ut,Mt,At,Ue,Oe.data):F.texSubImage3D(Bt,bt,Ot,ye,nn,Ut,Mt,At,Ue,Mn,Oe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ye,Ut,Mt,Ue,Mn,Oe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,Ot,ye,Oe.width,Oe.height,Ue,Oe.data):F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ye,Ut,Mt,Ue,Mn,Oe);ct.pixelStorei(F.UNPACK_ROW_LENGTH,An),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,gs),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,ja),bt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Bt),ct.unbindTexture()},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){O=0,H=0,tt=null,ct.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};function On(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var fu=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],Sv=.5*(Math.sqrt(3)-1),Va=(3-Math.sqrt(3))/6;function jl(i=1){let t=On(i),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),a=e[s];e[s]=e[r],e[r]=a}let n=new Uint8Array(512);for(let s=0;s<512;s++)n[s]=e[s&255];return function(r,a){let o=(r+a)*Sv,c=Math.floor(r+o),l=Math.floor(a+o),h=(c+l)*Va,u=r-(c-h),d=a-(l-h),f,p;u>d?(f=1,p=0):(f=0,p=1);let x=u-f+Va,g=d-p+Va,m=u-1+2*Va,y=d-1+2*Va,M=c&255,v=l&255,b=0,w=0,_=0,S=.5-u*u-d*d;if(S>0){let L=fu[n[M+n[v]]&7];S*=S,b=S*S*(L[0]*u+L[1]*d)}let P=.5-x*x-g*g;if(P>0){let L=fu[n[M+f+n[v+p]]&7];P*=P,w=P*P*(L[0]*x+L[1]*g)}let A=.5-m*m-y*y;if(A>0){let L=fu[n[M+1+n[v+1]]&7];A*=A,_=A*A*(L[0]*m+L[1]*y)}return 70*(b+w+_)}}var Pt=(i,t,e)=>i<t?t:i>e?e:i,Qf=(i,t,e)=>i+(t-i)*e;function fi(i,t,e){let n=Pt((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Wa(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var wi=32e3,Be=wi/2,Xn=256,Bn=wi/Xn,pu=-140,gn=i=>new Rt(i),pi={seabed:gn("#c8b88a"),sand:gn("#ecdcaa"),grass:[gn("#8cc463"),gn("#82bd5c"),gn("#97cb6c")],forest:[gn("#5f9a4c"),gn("#679f50")],field:[gn("#e4cb6c"),gn("#b9d97b"),gn("#c7a876"),gn("#a8cf6a"),gn("#d9b860")],airportGrass:gn("#a2d077"),alpine:gn("#a4a86f"),rock:[gn("#9b9089"),gn("#8d8890"),gn("#a39a8e")],snow:gn("#f4f6f9")},tc=class{constructor(t=7){this.nA=jl(t),this.nB=jl(t+11),this.nC=jl(t+23),this.flatZones=[],this.heights=null}fbm(t,e,n,s){let r=1,a=1,o=0,c=0;for(let l=0;l<s;l++)o+=r*t(e*a,n*a),c+=r,r*=.5,a*=2.03;return o/c}ridged(t,e){let n=1,s=1,r=0,a=0;for(let o=0;o<4;o++){let c=1-Math.abs(this.nB(t*s,e*s));c*=c,r+=n*c,a+=n,n*=.5,s*=2.1}return r/a}landMask(t,e){let n=this.nA,s=t+1800*n(t/9e3+11.3,e/9e3-4.1),r=e+1800*n(t/9e3-7.7,e/9e3+2.9),a=Math.hypot(s/15500,r/13e3),o=fi(1,.55,a),c=Math.hypot((t-12600)/1700,(e-12200)/1250);return o=Math.max(o,fi(1,.45,c)*.92),o}naturalHeight(t,e){let n=this.landMask(t,e),r=18+(this.fbm(this.nA,t/4200,e/4200,5)*.5+.5)*110;r+=Math.max(0,this.fbm(this.nC,t/2500+3,e/2500,4))*170;let a=Math.hypot((t-1500)/7500,(e+5200)/4600),o=Math.hypot((t+7800)/3400,(e-2200)/3e3),c=Math.max(fi(1,.18,a),.7*fi(1,.25,o));return r+=c*this.ridged(t/3800,e/3800)*1550,pu+(r-pu)*n}addFlatZone(t){this.flatZones.push(t)}flatWeight(t,e){let n=0,s=0;for(let r of this.flatZones){let a=t-r.cx,o=e-r.cz,c=a*Math.sin(r.heading)-o*Math.cos(r.heading),l=a*Math.cos(r.heading)+o*Math.sin(r.heading),h=Math.max(Math.abs(c)-r.halfL,0),u=Math.max(r.tMin-l,l-r.tMax,0),d=Math.hypot(h,u),f=1-fi(0,r.blend,d);f>n&&(n=f,s=r.elev)}return{w:n,elev:s}}build(){let t=Xn+1,e=new Float32Array(t*t);for(let n=0;n<t;n++)for(let s=0;s<t;s++){let r=-Be+s*Bn,a=-Be+n*Bn,o=this.naturalHeight(r,a),c=this.flatWeight(r,a);c.w>0&&(o=Qf(o,c.elev,c.w)),o>-1.2&&o<1.2&&(o=o>=0?1.2+o*.5:-1.2+o*.5),e[n*t+s]=o}return this.heights=e,e}heightAt(t,e){let n=(t+Be)/Bn,s=(e+Be)/Bn;if(n<0||s<0||n>=Xn||s>=Xn)return pu;let r=Math.floor(n),a=Math.floor(s),o=n-r,c=s-a,l=Xn+1,h=this.heights,u=h[a*l+r],d=h[a*l+r+1],f=h[(a+1)*l+r],p=h[(a+1)*l+r+1];return o+c<=1?u+(d-u)*o+(f-u)*c:p+(f-p)*(1-o)+(d-p)*(1-c)}normalAt(t,e,n){let s=(t+Be)/Bn,r=(e+Be)/Bn;if(s<0||r<0||s>=Xn||r>=Xn)return n.set(0,1,0);let a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=Xn+1,u=this.heights,d=u[o*h+a],f=u[o*h+a+1],p=u[(o+1)*h+a],x=u[(o+1)*h+a+1],g,m;return c+l<=1?(g=(f-d)/Bn,m=(p-d)/Bn):(g=(x-p)/Bn,m=(x-f)/Bn),n.set(-g,1,-m).normalize()}faceColor(t,e,n,s,r){let a=(Wa(Math.floor(t*.37),Math.floor(n*.41))-.5)*.06,o=this.flatZones.length?this.flatWeight(t,n).w:0;if(e<-.5)r.copy(pi.seabed);else if(o>.55)r.copy(pi.airportGrass);else if(e<7)r.copy(pi.sand);else if(s<.72)r.copy(pi.rock[Math.floor(Wa(t|0,n|0)*3)]);else if(e>1050+this.nC(t/900,n/900)*90)r.copy(pi.snow);else if(e>760)r.copy(pi.alpine).lerp(pi.rock[0],Pt((e-760)/400,0,.6));else{let c=this.nC(t/1700+40,n/1700-12),l=Wa(Math.floor(t/520),Math.floor(n/520)),h=this.nA(t/5e3-20,n/5e3+9);c>.18&&e>20?r.copy(pi.forest[l>.5?1:0]):e<190&&s>.975&&h>.05&&l<.75?r.copy(pi.field[Math.floor(Wa(Math.floor(t/520)+7,Math.floor(n/520)-3)*pi.field.length)]):r.copy(pi.grass[Math.floor(l*3)%3])}return r.offsetHSL(0,0,a),r}createMesh(){let t=Xn+1,e=this.heights,n=Xn*Xn*2,s=new Float32Array(n*9),r=new Float32Array(n*9),a=new Rt,o=new C,c=new C,l=new C,h=new C,u=new C,d=new C,f=0,p=(y,M,v,b,w,_,S,P,A)=>{o.set(y,M,v),c.set(b,w,_),l.set(S,P,A),h.subVectors(c,o),u.subVectors(l,o),d.crossVectors(h,u).normalize(),this.faceColor((y+b+S)/3,(M+w+P)/3,(v+_+A)/3,d.y,a),s.set([y,M,v,b,w,_,S,P,A],f);for(let L=0;L<3;L++)r[f+L*3]=a.r,r[f+L*3+1]=a.g,r[f+L*3+2]=a.b;f+=9};for(let y=0;y<Xn;y++)for(let M=0;M<Xn;M++){let v=-Be+M*Bn,b=v+Bn,w=-Be+y*Bn,_=w+Bn,S=e[y*t+M],P=e[y*t+M+1],A=e[(y+1)*t+M],L=e[(y+1)*t+M+1];p(v,S,w,v,A,_,b,P,w),p(b,P,w,v,A,_,b,L,_)}let x=new Ge;x.setAttribute("position",new an(s,3)),x.setAttribute("color",new an(r,3)),x.computeVertexNormals();let g=new de({vertexColors:!0,flatShading:!0}),m=new Gt(x,g);return m.receiveShadow=!0,m.name="terrain",m}};function ec(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ge;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=jf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function jf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new an(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var os=new Rt;function Pn(i,t={}){return new de({color:i,flatShading:!0,...t})}function In(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.uv1&&e.deleteAttribute("uv1"),e.attributes.normal||e.computeVertexNormals();let n=e.attributes.position.count,s=new Float32Array(n*3);os.set(t);for(let r=0;r<n;r++)s[r*3]=os.r,s[r*3+1]=os.g,s[r*3+2]=os.b;return e.setAttribute("color",new an(s,3)),e}function Ae(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.uv1&&e.deleteAttribute("uv1");let n=e.attributes.position,s=n.count,r=new Float32Array(s*3),a=new C,o=new C,c=new C,l=new C,h=new C;for(let u=0;u<s;u+=3){o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,u+1),l.fromBufferAttribute(n,u+2),h.copy(o).add(c).add(l).multiplyScalar(1/3),a.crossVectors(c.clone().sub(o),l.clone().sub(o)).normalize(),os.set(t(a,h));for(let d=0;d<3;d++)r[(u+d)*3]=os.r,r[(u+d)*3+1]=os.g,r[(u+d)*3+2]=os.b}return e.setAttribute("color",new an(r,3)),e.computeVertexNormals(),e}var Pb=new se,tp=new We,ep=new wn,np=new C,ip=new C;function bv(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=1,c=1){return ep.set(n,s,r),tp.setFromEuler(ep),np.set(i,t,e),ip.set(a,o,c),new se().compose(np,tp,ip)}var kn=class{constructor(){this.parts=[]}add(t,e,n){let s=e===null?t:In(t,e);return n&&s.applyMatrix4(n),this.parts.push(s),this}addAt(t,e,n,s,r,a=0,o=0,c=0,l=1,h=1,u=1){return this.add(t,e,bv(n,s,r,a,o,c,l,h,u))}box(t,e,n,s,r,a,o,c=0,l=0,h=0){return this.addAt(new me(t,e,n),s,r,a,o,c,l,h)}geometry(){if(!this.parts.length)return null;let t=ec(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t}mesh(t){let e=this.geometry();return e?new Gt(e,t):new mt}};function sp(i,t,e=new C(0,1,0)){let n=new C().subVectors(t,i),s=n.length();n.normalize();let r=new We().setFromUnitVectors(new C(0,1,0),n),a=new C().addVectors(i,t).multiplyScalar(.5);return{matrix:new se().compose(a,r,new C(1,1,1)),len:s}}function rp(i,t){i.updateMatrixWorld(!0);let e=new se().copy(i.matrixWorld).invert(),n=new kn;return i.traverse(s=>{if(!s.isMesh||s.userData.noBake)return;let r=!1,a=s.parent;for(;a;)a.userData.noBake&&(r=!0),a=a.parent;if(r)return;let o=Array.isArray(s.material)?s.material[0]:s.material;if(o.transparent)return;let c=s.geometry.clone(),l=new se().multiplyMatrices(e,s.matrixWorld);if(c.attributes.color){let h=c.index?c.toNonIndexed():c;h.attributes.uv&&h.deleteAttribute("uv"),h.attributes.normal||h.computeVertexNormals(),h.applyMatrix4(l),n.parts.push(h)}else n.add(c,o.color.getHex(),l)}),n.mesh(t)}function Ti(i){let t=new la(i);return t.colorSpace=xn,t.anisotropy=8,t}var nc=.25,Ds=.1,ap=.18,mu=.12,_u=[{id:"SFI",name:"Sonnenfeld International",x:1750,z:3750,heading:75,length:2200,width:40,surface:"asphalt",size:"large",side:1},{id:"SEH",name:"Seehafen",x:10250,z:-750,heading:45,length:1200,width:25,surface:"asphalt",size:"medium",side:-1},{id:"TNT",name:"Tannental",x:-8500,z:-1750,heading:135,length:950,width:22,surface:"asphalt",size:"medium",side:1},{id:"ADH",name:"Adlerhorst",x:3250,z:-3e3,heading:105,length:700,width:22,surface:"grass",size:"small",side:1},{id:"MWI",name:"M\xF6weninsel",x:12600,z:12200,heading:100,length:700,width:22,surface:"grass",size:"small",side:-1}];function op(i){let t=Math.round((i%360+360)%360/10)%36;return t===0&&(t=36),String(t).padStart(2,"0")}function ic(i,t,e,n,s,r,a){i.fillStyle=n,i.fillRect(0,0,t,e);for(let o=0;o<r;o++){let c=(a()-.5)*s;i.fillStyle=c>0?`rgba(255,255,255,${c})`:`rgba(0,0,0,${-c})`,i.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}}function Xa(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}var Ln=new Map;function lp(i,t,e){let n=`end-${i}-${t}-${e}`;if(Ln.has(n))return Ln.get(n);let s=512,r=2048,a=Xa(s,r),o=a.getContext("2d"),c=On(i*1e3+t);ic(o,s,r,"#5d6068",.08,9e3,c);let l=s/i,h=r/t,u=(p,x,g,m)=>o.fillRect(p*l,(t-x-m)*h,g*l,m*h);o.fillStyle="#f2f2ec",u(1,0,.9,t),u(i-1.9,0,.9,t),u(1,1.5,i-2,1.2);let d=Math.max(2,Math.floor((i/2-5)/3.4));for(let p=0;p<d;p++)u(i/2+2.5+p*3.4,6,1.8,30),u(i/2-2.5-p*3.4-1.8,6,1.8,30);if(o.save(),o.translate(i/2*l,(t-42)*h),o.scale(l,h),o.font="bold 12px Arial, Helvetica, sans-serif",o.textAlign="center",o.textBaseline="bottom",o.save(),o.scale(i>=30?.55:.45,1),o.fillText(e,0,0),o.restore(),o.restore(),t>=200)for(let p of[3.5,6.2])u(i/2+p,150,1.6,22),u(i/2-p-1.6,150,1.6,22);t>=290&&(u(i/2+4.5,240,5,45),u(i/2-4.5-5,240,5,45));for(let p=70;p+30<t;p+=50)u(i/2-.45,p,.9,30);let f=Ti(a);return Ln.set(n,f),f}function Ev(i){let t=`mid-${i}`;if(Ln.has(t))return Ln.get(t);let e=256,n=512,s=50,r=Xa(e,n),a=r.getContext("2d");ic(a,e,n,"#5d6068",.08,2500,On(i));let o=e/i,c=n/s;a.fillStyle="#f2f2ec",a.fillRect(1*o,0,.9*o,n),a.fillRect((i-1.9)*o,0,.9*o,n),a.fillRect((i/2-.45)*o,10*c,.9*o,30*c);let l=Ti(r);return l.wrapT=Ui,Ln.set(t,l),l}function wv(){if(Ln.has("taxi"))return Ln.get("taxi");let i=Xa(128,128),t=i.getContext("2d");ic(t,128,128,"#666970",.07,600,On(5)),t.fillStyle="#e8c330",t.fillRect(61,0,6,128);let e=Ti(i);return e.wrapT=Ui,Ln.set("taxi",e),e}function Tv(){if(Ln.has("apron"))return Ln.get("apron");let i=Xa(256,256),t=i.getContext("2d");ic(t,256,256,"#a9a8a2",.06,1500,On(9)),t.strokeStyle="rgba(70,70,70,0.35)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=Ti(i);return e.wrapS=e.wrapT=Ui,Ln.set("apron",e),e}function Av(){if(Ln.has("grassrwy"))return Ln.get("grassrwy");let i=Xa(128,256),t=i.getContext("2d");for(let s=0;s<8;s++)t.fillStyle=s%2?"#7fbf58":"#8fca66",t.fillRect(s*16,0,16,256);let e=On(3);for(let s=0;s<600;s++)t.fillStyle=e()>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(e()*128,e()*256,2,3);let n=Ti(i);return n.wrapT=Ui,Ln.set("grassrwy",n),n}var gu=class{constructor(t,e){Object.assign(this,t),this.hdgRad=Ke.degToRad(t.heading),this.elev=Math.round(Math.max(10,e.naturalHeight(t.x,t.z))),this.numberA=op(t.heading),this.numberB=op(t.heading+180),this.surfaces=[];let n=t.width,s=t.length,r=t.side;this.runway={s0:-s/2,s1:s/2,t0:-n/2,t1:n/2};let a=t.surface==="grass"?Ds:nc;this.surfaces.push({...this.runway,h:a,type:t.surface==="grass"?"grassRunway":"asphalt"});let o=(h,u)=>r>0?[h,u]:[-u,-h];if(this.taxis=[],t.size==="large"){let u=n/2+70,[d,f]=o(u-18/2,u+18/2);this.taxis.push({s0:-s/2+10,s1:s/2-10,t0:d,t1:f,along:"s"});for(let g of[-s/2+19,0,s/2-19]){let[m,y]=o(n/2,u-9);this.taxis.push({s0:g-9,s1:g+9,t0:m,t1:y,along:"t"})}let[p,x]=o(u+18/2,u+18/2+130);this.apron={s0:-260,s1:260,t0:p,t1:x}}else{let h=t.size==="medium"?15:12,u=t.size==="medium"?55:40,[d,f]=o(n/2,n/2+u);this.taxis.push({s0:-h/2,s1:h/2,t0:d,t1:f,along:"t"});let[p,x]=o(n/2+u,n/2+u+(t.size==="medium"?90:60));this.apron={s0:t.size==="medium"?-140:-80,s1:t.size==="medium"?140:80,t0:p,t1:x}}let c=t.surface==="grass"?"grassTaxi":"asphalt";for(let h of this.taxis)this.surfaces.push({...h,h:t.surface==="grass"?Ds-.04:ap,type:c});this.surfaces.push({...this.apron,h:t.surface==="grass"?Ds-.05:mu,type:t.surface==="grass"?"grassTaxi":"asphalt"});let l=r>0?this.apron.t1+70:this.apron.t0-70;this.buildingT=r>0?this.apron.t1:this.apron.t0,this.extent=Math.hypot(s/2+300,Math.abs(l)+300),e.addFlatZone({cx:t.x,cz:t.z,heading:this.hdgRad,halfL:s/2+260,tMin:Math.min(-n/2,l)-230,tMax:Math.max(n/2,l)+230,elev:this.elev,blend:t.size==="large"?900:650})}toLocal(t,e){let n=t-this.x,s=e-this.z;return{s:n*Math.sin(this.hdgRad)-s*Math.cos(this.hdgRad),t:n*Math.cos(this.hdgRad)+s*Math.sin(this.hdgRad)}}toWorld(t,e,n=new C){return n.x=this.x+Math.sin(this.hdgRad)*t+Math.cos(this.hdgRad)*e,n.z=this.z-Math.cos(this.hdgRad)*t+Math.sin(this.hdgRad)*e,n.y=this.elev,n}surfaceAt(t,e){let n=t-this.x,s=e-this.z;if(n*n+s*s>this.extent*this.extent)return null;let{s:r,t:a}=this.toLocal(t,e),o=null;for(let c of this.surfaces)r>=c.s0&&r<=c.s1&&a>=c.t0&&a<=c.t1&&(!o||c.h>o.h)&&(o=c);return o}build(t,e){let n=new mt;n.position.set(this.x,this.elev,this.z),n.rotation.y=-this.hdgRad,n.name=`airport-${this.id}`;let s=this.width,r=this.length,a=(y,M,v)=>{let b=y.s1-y.s0,w=y.t1-y.t0,_;y.along==="t"?(_=new ln(b,w),_.rotateX(-Math.PI/2),_.rotateY(Math.PI/2)):(_=new ln(w,b),_.rotateX(-Math.PI/2));let S=new Gt(_,v);return S.position.set((y.t0+y.t1)/2,M,-(y.s0+y.s1)/2),S.receiveShadow=!0,n.add(S),S};if(this.surface==="asphalt"){let y=Math.min(300,r*.32),M=r-2*y,v=new de({map:lp(s,y,this.numberA)}),b=new de({map:lp(s,y,this.numberB)}),w=Ev(s).clone();w.repeat.set(1,M/50),w.needsUpdate=!0;let _=new de({map:w});a({s0:-r/2,s1:-r/2+y,t0:-s/2,t1:s/2},nc,v);let S=a({s0:r/2-y,s1:r/2,t0:-s/2,t1:s/2},nc,b);S.rotation.y=Math.PI,a({s0:-r/2+y,s1:r/2-y,t0:-s/2,t1:s/2},nc,_);for(let A of this.taxis){let L=wv().clone(),B=A.along==="t"?A.t1-A.t0:A.s1-A.s0;L.repeat.set(1,B/((A.along==="t"?A.s1-A.s0:A.t1-A.t0)*1)),L.needsUpdate=!0,a(A,ap,new de({map:L}))}let P=Tv().clone();P.repeat.set((this.apron.t1-this.apron.t0)/40,(this.apron.s1-this.apron.s0)/40),P.needsUpdate=!0,a(this.apron,mu,new de({map:P}))}else{let y=Av().clone();y.repeat.set(1,r/60),y.needsUpdate=!0,a({...this.runway},Ds,new de({map:y}));let M=Pn("#94c96d");for(let v of this.taxis)a(v,Ds-.04,M);a(this.apron,Ds-.05,Pn("#a3cf7c"))}let o=new kn,c=this.side,l=this.buildingT,h=y=>l+c*y;if(this.surface==="grass")for(let y=-r/2;y<=r/2+.1;y+=60)for(let M of[-s/2-1.5,s/2+1.5])o.box(.9,.35,.5,"#f4f4f0",M,.17,-y);else for(let y=-r/2;y<=r/2+.1;y+=60)for(let M of[-s/2-2,s/2+2])o.addAt(new Ft(.05,.05,.4,5),"#555",M,.2,-y),o.addAt(new Ft(.12,.12,.12,6),"#f3efe0",M,.46,-y);let u=(y,M,v,b,w,_,S)=>{o.box(b,w,v,_,M,w/2,-y);let P=new Ft(b/2,b/2,v,7,1,!1,0,Math.PI);P.rotateX(Math.PI/2).rotateZ(Math.PI/2),o.addAt(P,S,M,w,-y),o.box(.3,w*.8,v*.8,"#7d8a96",M-c*(b/2),w*.4,-y)};if(this.size==="large"){let y=h(26);o.box(24,11,150,"#eef0ec",y,5.5,0),o.box(24.6,2.6,150.6,"#5d93c6",y,7.2,0),o.box(25,.8,151,"#c9ccc8",y,11.4,0);let M={s:120,t:h(55)};o.addAt(new Ft(2.2,2.8,26,8),"#e9e6de",M.t,13,-M.s),o.addAt(new Ft(4.2,3.4,4.5,8),"#4e86b8",M.t,28.25,-M.s),o.addAt(new Ft(4.8,4.8,.8,8),"#d6d2c8",M.t,30.9,-M.s),o.addAt(new Ft(.15,.15,4,5),"#888",M.t,33.3,-M.s);for(let v of[-210,-160,170,220])u(v,h(30),40,36,13,"#d8dde2","#9fb3c4");for(let v of[260,285])o.addAt(new Ft(6,6,9,10),"#f2f2f2",h(20),4.5,-v)}else this.size==="medium"?(u(-80,h(20),28,24,9,"#e6e1d6","#b5705a"),u(-40,h(20),28,24,9,"#e6e1d6","#b5705a"),o.box(14,6,34,"#f1ede2",h(12),3,40),o.box(14.4,1.6,34.4,"#5d93c6",h(12),3.8,40),o.box(15,.6,35,"#b0675a",h(12),6.3,40),o.addAt(new Ft(1.4,1.8,12,8),"#ece8df",h(16),6,85),o.addAt(new Ft(2.8,2.4,3,8),"#4e86b8",h(16),13.5,85),o.addAt(new Ft(3.2,3.2,.6,8),"#d6d2c8",h(16),15.3,85)):(u(-30,h(16),22,20,7,"#d9c9a8","#7c9a6a"),o.box(8,4,10,"#efe7d6",h(8),2,25),o.addAt(new on(7.5,2.5,4,1),"#a45a4a",h(8),5.25,25,0,Math.PI/4,0));let d=o.mesh(Pn("#ffffff",{vertexColors:!0}));if(d.castShadow=!0,d.receiveShadow=!0,n.add(d),t){let y=this.size==="large"?5:this.size==="medium"?3:1,M=(this.apron.t0+this.apron.t1)/2;for(let v=0;v<y;v++){let b=this.apron.s0+30+v*26;if(b>this.apron.s1-20)break;let w=t(e),_=this.surface==="grass"?Ds-.05:mu;w.position.set(M+c*15,_+1.18,-b),w.rotation.y=c*Math.PI/2+(e()-.5)*.3,n.add(w)}}let f=new mt,p=new Gt(new Ft(.08,.1,6,6),Pn("#d8d8d8"));p.position.y=3,f.add(p);let x=new mt;x.position.y=6,x.rotation.order="YXZ";let g=new kn;for(let y=0;y<5;y++){let M=.45-y*.05,v=.45-(y+1)*.05,b=new Ft(v,M,.6,7,1,!0);g.addAt(b,y%2?"#f5f5f5":"#f06a2a",0,0,-.3-y*.6,-Math.PI/2,0,0)}let m=g.mesh(Pn("#ffffff",{vertexColors:!0,side:$e}));return x.add(m),f.add(x),f.position.set(-c*(s/2+35),(this.surface==="grass",0),-(-r/2+160)),n.add(f),this.sockPivot=x,this.group=n,n}updateWindsock(t,e,n){if(!this.sockPivot)return;let s=Ke.degToRad(t+180),r=Math.sin(n*3.1+this.x)*.05*Math.min(1,e/5);this.sockPivot.rotation.y=-(s-this.hdgRad)+r,this.sockPivot.rotation.x=-(1-Math.min(1,e/13))*1.25}};function cp(i){return _u.map(t=>new gu(t,i))}var Mr=4;function Rv(){let i=new kn;return i.addAt(new Ft(.12,.16,.25,5),"#7a5a3c",0,.125,0),i.addAt(new on(.42,.55,6),"#3f7d47",0,.48,0),i.addAt(new on(.32,.45,6),"#478a4e",0,.78,0),i.geometry()}function Cv(){let i=new kn;return i.addAt(new Ft(.07,.1,.4,5),"#7a5a3c",0,.2,0),i.addAt(new jn(.36,0),"#6aa84f",0,.62,0),i.geometry()}function Pv(i){let t=new kn;t.box(1,.7,1.3,"#f3eee3",0,.35,0);let e=new Ft(.62,.62,1.42,3,1);return e.rotateX(-Math.PI/2),t.addAt(e,i,0,.7+.31,0,0,0,0,1,1,1),t.geometry()}var sc=class{constructor(t,e){this.scene=t,this.world=e,this.group=new mt,this.group.name="scenery",t.add(this.group),this.treeGroup=null,this.cloudMesh=null,this.turbines=[]}okSpot(t,e,n=6,s=1e3,r=.82,a=250){let o=this.world.terrain,c=o.heightAt(t,e);if(c<n||c>s||o.normalAt(t,e,new C).y<r)return null;for(let h of this.world.airports){let{s:u,t:d}=h.toLocal(t,e);if(Math.abs(u)<h.length/2+260+a&&d>Math.min(-h.width/2,h.buildingT)-230-a&&d<Math.max(h.width/2,h.buildingT)+230+a)return null}return c}buildTrees(t=1){this.treeGroup&&(this.group.remove(this.treeGroup),this.treeGroup.traverse(m=>m.geometry&&m.geometry.dispose()));let e=new mt;this.treeGroup=e;let n=this.world.terrain,s=On(1234),r=Pn("#ffffff",{vertexColors:!0}),a=[Rv(),Cv()],o=[];for(let m=0;m<Mr*Mr*2;m++)o.push([]);let c=Math.round(14e3*t),l=Be*2/Mr,h=0,u=0;for(;u<c&&h<c*12;){h++;let m=(s()*2-1)*Be*.85,y=(s()*2-1)*Be*.85,M=n.nC(m/1700+40,y/1700-12),v=M>.18?.95:M>0?.18:.04;if(s()>v)continue;let b=this.okSpot(m,y,7,980,.8,120);if(b===null)continue;let w=b>420||M>.35?s()<.85?0:1:s()<.35?0:1,_=Math.min(Mr-1,Math.floor((m+Be)/l)),S=Math.min(Mr-1,Math.floor((y+Be)/l));o[(S*Mr+_)*2+w].push([m,b,y,w===0?9+s()*9:7+s()*6,s()]),u++}let d=new se,f=new We,p=new C,x=new C,g=new Rt;o.forEach((m,y)=>{if(!m.length)return;let M=y%2,v=new es(a[M],r,m.length);m.forEach(([b,w,_,S,P],A)=>{f.setFromAxisAngle(new C(0,1,0),P*6.28),x.set(b,w-.6,_),p.set(S*(.85+P*.3),S,S*(.85+P*.3)),d.compose(x,f,p),v.setMatrixAt(A,d),g.setHSL(0,0,.88+P*.24),v.setColorAt(A,g)}),v.castShadow=!1,v.receiveShadow=!1,v.computeBoundingSphere(),e.add(v)}),this.group.add(e)}buildVillages(){let t=On(777),e=this.world.terrain,n=Pn("#ffffff",{vertexColors:!0}),s=["#b8584a","#6f7f99","#9a6b4f"],r=s.map(()=>[]),a=[];for(let d of this.world.airports){let f=t()*Math.PI*2;a.push([d.x+Math.cos(f)*1700,d.z+Math.sin(f)*1700,30])}for(let d=0;d<14;d++)a.push([(t()*2-1)*11e3,(t()*2-1)*9e3,12+Math.floor(t()*20)]);for(let[d,f,p]of a){let x=p;for(let g=0;g<p*3&&x>0;g++){let m=d+(t()-.5)*700,y=f+(t()-.5)*700,M=this.okSpot(m,y,6,450,.93,80);M!==null&&(r[Math.floor(t()*s.length)].push([m,M,y,t()]),x--)}}let o=new se,c=new We,l=new C,h=new C,u=new Rt;r.forEach((d,f)=>{if(!d.length)return;let p=new es(Pv(s[f]),n,d.length);d.forEach(([x,g,m,y],M)=>{c.setFromAxisAngle(new C(0,1,0),Math.floor(y*4)*(Math.PI/2)+y*.3);let v=7+y*5;h.set(x,g-.8,m),l.set(v,v*(.9+y*.4),v),o.compose(h,c,l),p.setMatrixAt(M,o),u.setHSL(.08,.3,.9+y*.1),p.setColorAt(M,u)}),p.computeBoundingSphere(),this.group.add(p)})}buildLandmarks(){let t=On(99),e=this.world.terrain,n=Pn("#f4f4f4"),s=0;for(let o=0;o<400&&s<9;o++){let c=t()*Math.PI*2,l=8e3+t()*3500,h=Math.cos(c)*l*1.15,u=Math.sin(c)*l,d=this.okSpot(h,u,30,300,.9,600);if(d===null)continue;let f=new mt;f.position.set(h,d-1,u);let p=new Gt(new Ft(1.2,2.2,80,8),n);p.position.y=40,f.add(p);let x=new Gt(new me(3,3,7),n);x.position.set(0,80,0),f.add(x);let g=new mt;g.position.set(0,80,-4);let m=new kn;for(let y=0;y<3;y++){let M=new me(1.6,34,.4);M.translate(0,18,0),M.rotateZ(y*Math.PI*2/3),m.add(M,"#f7f7f7")}m.addAt(new on(1.6,3,8),"#e6e6e6",0,0,-1.2,-Math.PI/2,0,0),g.add(m.mesh(Pn("#ffffff",{vertexColors:!0}))),f.add(g),f.rotation.y=-.6,this.group.add(f),this.turbines.push({rotor:g,speed:.6+t()*.4}),s++}for(let o=0;o<200;o++){let c=-4e3+t()*8e3,l=7e3+t()*4e3,h=e.heightAt(c,l);if(h<3||h>25)continue;let u=new kn;for(let f=0;f<6;f++)u.addAt(new Ft(2.6-(f+1)*.15,2.6-f*.15,4,10),f%2?"#f5f5f5":"#d8453c",0,2+f*4,0);u.addAt(new Ft(2.4,2.4,.5,10),"#333",0,24.25,0),u.addAt(new Ft(1.4,1.4,2.5,10),"#ffe9a0",0,25.75,0),u.addAt(new on(2,2.2,10),"#d8453c",0,28.1,0);let d=u.mesh(Pn("#ffffff",{vertexColors:!0}));d.position.set(c,h-1,l),this.group.add(d);break}let r=new kn,a=0;for(let o=0;o<400&&a<14;o++){let c=(t()*2-1)*15e3,l=(t()*2-1)*15e3;if(e.heightAt(c,l)>-8)continue;let h=t()*Math.PI*2,u=new me(2.4,1.2,8),d=new se().makeRotationY(h).setPosition(c,.3,l);r.add(u,"#f2efe6",d);let f=new on(2.2,9,3);f.scale(.15,1,1),r.add(f,"#ffffff",new se().makeRotationY(h).setPosition(c,5.8,l)),a++}this.group.add(r.mesh(Pn("#ffffff",{vertexColors:!0})))}buildClouds(t="few",e=5){this.cloudMesh&&(this.group.remove(this.cloudMesh),this.cloudMesh.geometry.dispose(),this.cloudMesh=null);let n=On(e),s=t==="none"?0:t==="few"?55:150;if(!s)return;let r=t==="few"?1500:1050,a=new kn;for(let c=0;c<s;c++){let l=(n()*2-1)*19e3,h=(n()*2-1)*19e3,u=r+n()*500,d=4+Math.floor(n()*5),f=120+n()*220;for(let p=0;p<d;p++){let x=new jn(1,1),g=f*(.6+n()*.6),m=g*(.42+n()*.2);a.addAt(x,p%3===0?"#f3f6fa":"#ffffff",l+(n()-.5)*f*2.2,u+n()*f*.25,h+(n()-.5)*f*1.4,0,n()*3,0,g,m,g*(.8+n()*.4))}}let o=new de({vertexColors:!0,flatShading:!0,emissive:new Rt("#9aa3ad")});this.cloudMesh=a.mesh(o),this.cloudMesh.name="clouds",this.group.add(this.cloudMesh)}update(t,e){for(let n of this.turbines)n.rotor.rotation.z+=t*n.speed}};var hp={morning:{label:"Morgen",sunAz:110,sunEl:13,top:"#78a9e0",horizon:"#f3dcc6",sun:"#ffd6a6",sunI:2.3,hemiSky:"#cfe0f2",hemiGround:"#b8b2a4",hemiI:1.5,water:"#4d9cc4"},noon:{label:"Mittag",sunAz:165,sunEl:55,top:"#4a93dc",horizon:"#cbe5f6",sun:"#fff4e2",sunI:2.5,hemiSky:"#d8eafb",hemiGround:"#b3b4ad",hemiI:1.45,water:"#3d9ac6"},evening:{label:"Abend",sunAz:255,sunEl:8,top:"#5867aa",horizon:"#ffb98c",sun:"#ffaa66",sunI:2.2,hemiSky:"#b9abd2",hemiGround:"#a88d7c",hemiI:1.45,water:"#5a86b4"}},Iv=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Lv=`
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
}`,rc=class{constructor(t){this.scene=t,this.uniforms={topColor:{value:new Rt},horizonColor:{value:new Rt},sunColor:{value:new Rt},sunDir:{value:new C(0,1,0)}};let e=new ti({uniforms:this.uniforms,vertexShader:Iv,fragmentShader:Lv,side:tn,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new Gt(new ci(1e3,32,16),e),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,this.dome.name="sky",t.add(this.dome),this.hemi=new Ea("#ffffff","#888866",1.2),t.add(this.hemi),this.sun=new Ca("#ffffff",2.5),this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-28,n.right=28,n.top=28,n.bottom=-28,n.near=1,n.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.sunDir=new C,t.fog=new na("#cbe5f6",2500,26e3),this.preset=null}apply(t,e=1){let n=hp[t]||hp.noon;this.preset=n;let s=Ke.degToRad(n.sunAz),r=Ke.degToRad(n.sunEl);this.sunDir.set(Math.sin(s)*Math.cos(r),Math.sin(r),-Math.cos(s)*Math.cos(r)).normalize(),this.uniforms.topColor.value.set(n.top),this.uniforms.horizonColor.value.set(n.horizon),this.uniforms.sunColor.value.set(n.sun),this.uniforms.sunDir.value.copy(this.sunDir),this.sun.color.set(n.sun),this.sun.intensity=n.sunI,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiI,this.scene.fog.color.set(n.horizon),this.scene.fog.near=2500*e,this.scene.fog.far=26e3*e}setShadows(t,e=2048){this.sun.castShadow=t,this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}update(t,e){this.dome.position.copy(t.getWorldPosition(new C)),this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(this.sunDir,200)}};var Dv={asphalt:{roll:.015,brake:.65,lat:.85,bumps:0},grassRunway:{roll:.045,brake:.38,lat:.6,bumps:.4},grassTaxi:{roll:.05,brake:.35,lat:.6,bumps:.5},grass:{roll:.07,brake:.3,lat:.55,bumps:1},water:{roll:.5,brake:.5,lat:.5,bumps:0}},ac=class{constructor(t){this.scene=t,this.terrain=new tc(7),this.airports=cp(this.terrain),this.terrain.build(),this.root=new mt,this.root.name="world",t.add(this.root),this.terrainMesh=this.terrain.createMesh(),this.root.add(this.terrainMesh),this.waterMat=new Sa({color:"#3d9ac6",specular:"#556677",shininess:40,flatShading:!0});let e=new Gt(new ln(wi*8,wi*8),this.waterMat);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,e.name="water",this.root.add(e),this.sky=new rc(t),this.scenery=new sc(t,this),this.wind={fromDeg:240,speed:0,gust:0},this.time=0,this._n=new C}buildDetails(t,e=1){let n=On(42);for(let s of this.airports)this.root.add(s.build(t,n));this.scenery.buildTrees(e),this.scenery.buildVillages(),this.scenery.buildLandmarks(),this.scenery.buildClouds("few")}setEnvironment({time:t="noon",clouds:e="few",wind:n="calm"}={}){this.sky.apply(t,e==="many"?.75:1),this.waterMat.color.set(this.sky.preset.water),this.scenery.buildClouds(e,e==="many"?17:5);let s={calm:0,light:5,strong:11}[n]??0;this.wind.speed=s,this.wind.fromDeg=240+(Math.random()-.5)*60}windVector(t,e){let n=this.wind,s=Ke.degToRad(n.fromDeg+180),r=this.time,a=n.speed>0?(Math.sin(r*.7)*.5+Math.sin(r*1.9+1.3)*.3+Math.sin(r*4.3)*.2)*n.speed*.25:0,o=1;if(e){let l=Math.max(0,e.y-Math.max(0,this.terrain.heightAt(e.x,e.z)));o=.55+.45*Math.min(1,l/300)}let c=(n.speed+a)*o;return t.set(Math.sin(s)*c,0,-Math.cos(s)*c),n.speed>0&&e&&(t.y=Math.sin(r*1.3+e.x*.002)*.25*n.speed*.1),t}groundAt(t,e,n){let s=this.terrain.heightAt(t,e),r="grass";n.normal=n.normal||new C,this.terrain.normalAt(t,e,n.normal);for(let a of this.airports){let o=a.surfaceAt(t,e);if(o){s=a.elev+o.h,r=o.type,n.normal.set(0,1,0);break}}return s<0&&(s=0,r="water",n.normal.set(0,1,0)),n.h=s,n.type=r,n.phys=Dv[r],n}nearestAirport(t,e){let n=null,s=1/0;for(let r of this.airports){let a=Math.hypot(r.x-t,r.z-e);a<s&&(s=a,n=r)}return{airport:n,dist:s}}airportById(t){return this.airports.find(e=>e.id===t)||this.airports[0]}update(t){this.time+=t;for(let e of this.airports)e.updateWindsock(this.wind.fromDeg,this.wind.speed,this.time);this.scenery.update(t,this.time)}createMapImage(t=1024){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=new Rt;for(let o=0;o<t;o++)for(let c=0;c<t;c++){let l=-Be+(c+.5)/t*wi,h=-Be+(o+.5)/t*wi,u=this.terrain.heightAt(l,h);u<0?r.setRGB(.1,.22,.38):u<7?r.setRGB(.55,.52,.38):u<200?r.setRGB(.2+u/2e3,.36+u/3e3,.18):u<600?r.setRGB(.32+(u-200)/1600,.4,.22):u<1e3?r.setRGB(.55,.47,.36):r.setRGB(.85,.85,.88);let d=(o*t+c)*4;s.data[d]=r.r*255,s.data[d+1]=r.g*255,s.data[d+2]=r.b*255,s.data[d+3]=255}n.putImageData(s,0,0);let a=t/wi;for(let o of this.airports){let c=o.toWorld(-o.length/2,0),l=o.toWorld(o.length/2,0);n.strokeStyle="#e8e8e8",n.lineWidth=Math.max(2,o.width*a*1.5),n.beginPath(),n.moveTo((c.x+Be)*a,(c.z+Be)*a),n.lineTo((l.x+Be)*a,(l.z+Be)*a),n.stroke()}return e}};var mi=9.81,Ne=Math.PI/180,up=1.943844,dp=3.28084,Yb=new C(1,0,0),$b=new C(0,1,0),Zb=new C(0,0,1),oc=new We,xu=new C,qa=new C,lc=new C,cc=new C,Sr=new C,br=new C,Er=new C,Nv={q:90*Math.PI/180,p:180*Math.PI/180,r:80*Math.PI/180,authority:1.5,minAcc:2.5},ni=new C,Fv=new C,qn=new C,Ns=new C,yu=new C,wr=new C,hc=new C,Tr=new C,Fs=new C,vu=new C,ls=new C,fp=new We,pp=new C,Ya={normal:new C},mp=new C,$a=new C;function gp(i){return 1.225*Math.pow(Math.max(.2,1-22558e-9*i),4.2559)}var uc=class{constructor(t,e){this.spec=t,this.world=e,this.pos=new C,this.vel=new C,this.quat=new We,this.omega=new C,this.controls={elevator:0,aileron:0,rudder:0,throttle:0,trim:0,brake:0,parkingBrake:!1},this.assist=!0,this.maneuver=!1,this.flapIndex=0,this.flapsDeg=0,this.gearDown=!0,this.gearPos=1,this.rpm=0,this.spool=0,this.ab=0,this.surf={elev:0,ail:0,rud:0},this.engineRunning=!0,this.fuel={left:t.fuel.capacity/2,right:t.fuel.capacity/2},this.wheels=t.gear.wheels.map(n=>({...n,p:new C(...n.pos),compression:0,contact:!1,wasContact:!1,spin:0})),this.restHeight=t.gear.restHeight??-Math.min(...t.gear.wheels.map(n=>n.pos[1]))-.07,this.points=t.crashPoints.map(n=>({...n,p:new C(...n.pos)})),this.crashed=!1,this.crashReason="",this.events=[],this.state={ias:0,tas:0,gs:0,alpha:0,beta:0,altFt:0,aglFt:0,vsFpm:0,vsLag:0,pitch:0,roll:0,hdg:0,track:0,turnRate:0,ball:0,onGround:!0,stall:!1,gLoad:1,surface:"asphalt",groundSpeedMs:0,mach:0},this._prevHdg=0,this._airborneTime=0,this._groundRoll=0}reset({x:t,z:e,y:n,headingDeg:s,speed:r=0,onGround:a=!0,flapIndex:o=0,throttle:c=0,pitchDeg:l=0,gearUp:h=!1}){this.crashed=!1,this.crashReason="",this.events.length=0;let u=Ke.degToRad(s),d=this.spec.aero;this.flapIndex=Pt(o,0,this.spec.flaps.positions.length-1),this.flapsDeg=this.spec.flaps.positions[this.flapIndex];let f=this.spec.flaps.positions,p=f[f.length-1]>0?this.flapsDeg/f[f.length-1]:0,x=Ke.degToRad(l),g=0,m=0;if(!a&&r>5){let v=.5*gp(n)*r*r,b=this.spec.mass*mi*Math.cos(x)/(v*d.S);g=Pt((b-d.CL0-d.CLflap*p)/d.CLa,-.05,.2),m=Pt(-(d.Cm0+d.Cma*g+d.Cmflap*p)/d.Cmde,-.5,.5)}let y=Ke.degToRad(this.spec.gear.groundPitchDeg||0);if(this.quat.setFromEuler(new wn(a?y:x+g,-u,0,"YXZ")),this.omega.set(0,0,0),a){let v=this.world.groundAt(t,e,Ya),b=this.restHeight;if(this.spec.gear.groundPitchDeg){let w=0;for(let _ of this.wheels)w=Math.min(w,qn.copy(_.p).applyQuaternion(this.quat).y);b=-w-.05}this.pos.set(t,v.h+b,e)}else this.pos.set(t,n,e);this.vel.x=Math.sin(u)*Math.cos(x)*r,this.vel.z=-Math.cos(u)*Math.cos(x)*r,this.vel.y=Math.sin(x)*r,this.controls.elevator=0,this.controls.aileron=0,this.controls.rudder=0,this._bankHold=null,this._gammaHold=null,this._pitchI=0,this.controls.throttle=c,this.controls.trim=a?this.spec.takeoffTrim||0:m,this.controls.brake=0,this.controls.parkingBrake=!1;let M=this.spec.engine;M.type==="jet"?(this.spool=Math.min(1,c/M.milAt),this.ab=0,this.rpm=M.idleN+(100-M.idleN)*this.spool):this.rpm=c>0||!a?M.idleRpm+c*1500:M.idleRpm,this.engineRunning=!0,this.fuel.left=this.fuel.right=this.spec.fuel.capacity/2,this.gearDown=!(h&&!a&&this.spec.gear.retractable),this.gearPos=this.gearDown?1:0;for(let v of this.wheels)v.contact=v.wasContact=a,v.compression=0;this._airborneTime=a?0:30,this.state.onGround=a,this._prevHdg=s,this.state.vsLag=0,this.updateState(.016)}cycleFlaps(t=1){let e=this.spec.flaps.positions.length;return this.flapIndex=(this.flapIndex+t+e)%e,this.flapIndex}step(t){if(this.crashed){this.vel.multiplyScalar(Math.max(0,1-t*3)),this.omega.multiplyScalar(Math.max(0,1-t*3)),this.pos.addScaledVector(this.vel,t);return}let e=this.spec,n=e.aero,s=this.controls,r=this.quat;oc.copy(r).invert();let a=e.flaps.positions[this.flapIndex],o=e.flaps.speedDegPerSec*t;this.flapsMoving=Math.abs(this.flapsDeg-a)>.01,this.flapsDeg+=Pt(a-this.flapsDeg,-o,o);let c=e.flaps.positions[e.flaps.positions.length-1],l=c>0?this.flapsDeg/c:0;if(e.gear.retractable){let nt=t/(e.gear.transitSec||5),$t=this.gearDown?1:0;this.gearMoving=Math.abs($t-this.gearPos)>1e-4,this.gearPos+=Pt($t-this.gearPos,-nt,nt)}let h=gp(this.pos.y),u=h/1.225;this.fuel.left+this.fuel.right<=.01&&(this.engineRunning=!1);let f=e.engine;this.world.windVector(pp,this.pos),xu.copy(this.vel).sub(pp),qa.copy(xu).applyQuaternion(oc);let p=xu.length(),x=-qa.z,g=-qa.y,m=qa.x,y=p>.5?Math.atan2(g,Math.abs(x)<1e-4?1e-4:x):0,M=p>.5?Math.asin(Pt(m/p,-1,1)):0,v=.5*h*p*p,b=Math.max(216.65,288.15-.0065*this.pos.y),w=p/(20.05*Math.sqrt(b)),_,S,P=0;if(f.type==="jet"){let nt=this.engineRunning?s.throttle:0,$t=Math.min(nt/f.milAt,1),ct=nt>f.milAt?(nt-f.milAt)/(1-f.milAt):0;this.spool+=($t-this.spool)*Math.min(1,t/($t>this.spool?f.spoolUp:f.spoolDown)),this.ab+=((this.spool>.92?ct:0)-this.ab)*Math.min(1,t/.5),this.engineRunning?(this.rpm=f.idleN+(100-f.idleN)*this.spool,_=(f.idleThrust+(f.milThrust-f.idleThrust)*this.spool+(f.abThrust-f.milThrust)*this.ab)*Math.pow(u,.75)*(f.machLapse?Math.max(.3,1+f.machLapse[0]*w+f.machLapse[1]*w*w):1+.18*w*w),P=(f.gphIdle+f.gphMil*this.spool+f.gphAb*this.ab)*u):(this.spool=0,this.ab=0,this.rpm+=(Math.min(p*.2,25)-this.rpm)*Math.min(1,t/3),_=-.004*v*n.S),S=v}else{let nt=this.engineRunning?s.throttle:0,$t=this.engineRunning?f.idleRpm+nt*(f.staticRpm-f.idleRpm)+Math.min(p,70)*f.rpmPerMs*(.3+.7*nt):Math.min(p,70)*12;this.rpm+=(Math.min($t,f.maxRpm)-this.rpm)*Math.min(1,t/.7);let ct=this.engineRunning?f.maxPower*Math.pow(u,1.1)*(.04+.96*nt):0;_=Math.min(ct*f.staticThrustPerWatt,ct*f.propEfficiency/Math.max(p,1)),_-=(1-nt)*p*f.windmillDrag,this.engineRunning&&(P=(f.gphIdle??1.8)+(f.gphRange??9.5)*nt*u),S=v+f.slipstream*Math.max(0,_)}if(P>0){let nt=P/3600*t;this.fuel.left=Math.max(0,this.fuel.left-nt/2),this.fuel.right=Math.max(0,this.fuel.right-nt/2)}let A=-this.omega.z,L=this.omega.x,B=-this.omega.y,k=n.S,I=n.b,D=n.c,O=n.alphaStall-l*n.flapStallReduce,H=n.CL0+n.CLflap*l+n.CLa*y,tt;if(y>O){let nt=n.CL0+n.CLflap*l+n.CLa*O,$t=Pt((y-O)/(8*Ne),0,1);tt=nt*(1-$t)+(n.postStallCL??1.05)*Math.sin(2*y)*$t,tt=Math.min(tt,nt)}else if(y<-n.alphaStallNeg){let nt=n.CL0+n.CLflap*l-n.CLa*n.alphaStallNeg,$t=Pt((-n.alphaStallNeg-y)/(8*Ne),0,1);tt=nt*(1-$t)+1.05*Math.sin(2*y)*$t}else tt=H;if(e.groundSpoilers){let nt=this.state.onGround&&s.throttle<.05&&p>15?1:0;this.spoilers=(this.spoilers||0)+Pt(nt-(this.spoilers||0),-t,t*2),tt*=1-.6*this.spoilers}let W=y>O,et=this.state.aglM??100,st=Math.max(.05,et/I),Dt=16*st*st/(1+16*st*st),Xt=n.CD0+(this.spoilers||0)*.08+n.CDflap*l+n.k*tt*tt*Dt+1.1*Math.sin(y)**2+(W?.05:0)+this.gearPos*(n.CDgear||0)+(n.CDwave?n.CDwave*(fi(.85,1.02,w)-.3*fi(1.2,2,w)):0),K=n.CYb*M+n.CYdr*s.rudder*(S/Math.max(v,1))*.6,St=0;this._simT=(this._simT||0)+t,W&&p>10&&(St=Math.sin(this._simT*11)*.02+n.stallWingDrop*Math.sign(M||.01)),lc.copy(qa).divideScalar(Math.max(p,.001)),cc.set(0,-lc.z,lc.y);let Lt=cc.length();Lt>1e-6&&cc.divideScalar(Lt),Sr.set(0,0,0),p>.5&&(Sr.addScaledVector(cc,v*k*tt),Sr.addScaledVector(lc,-v*k*Xt),Sr.x+=v*k*K),Sr.z-=_;let Vt=this.assist&&!this.state.onGround,rt=Vt&&e.fbw?e.fbw:null,kt=rt?0:s.elevator,Pe=s.aileron,qt=0;if(Vt){hc.set(1,0,0).applyQuaternion(r),Tr.set(0,1,0).applyQuaternion(r);let nt=Math.atan2(-hc.y,Tr.y),$t=Math.cos(nt);if(!rt&&Math.abs(nt)<1.05&&v>50&&Math.abs(s.elevator)<.6){let it=Math.max($t,.5),q=e.mass*mi/(v*k),Y=(1/it-1)*q/n.CLa,ht=mi/Math.max(p,20)*(1/it-it),N=-n.Cma*Y-n.Cmq*ht*D/(2*p);kt+=Pt(N/n.Cmde*(v/S),0,.4)}let ct=rt&&Math.abs(nt)>115*Ne,be=rt&&rt.bankHoldMax;if(Math.abs(s.aileron)>.05||Math.abs(nt)>65*Ne&&!ct&&!be?this._bankHold=null:this._bankHold===null&&Math.abs(A)<4*Ne&&(this._bankHold=Math.abs(nt)<4*Ne?0:ct&&Math.abs(nt)>160*Ne?Math.PI*Math.sign(nt):nt,be&&Math.abs(this._bankHold)>be&&(this._bankHold=be*Math.sign(nt))),rt){let it=0;if(Math.abs(s.aileron)>.05)it=s.aileron*rt.pMax,rt.bankMax&&!this.maneuver&&(nt>rt.bankMax&&(it=Math.min(it,-(nt-rt.bankMax)*2)),nt<-rt.bankMax&&(it=Math.max(it,(-rt.bankMax-nt)*2)));else if(this._bankHold!==null){let Y=nt-this._bankHold;Y>Math.PI?Y-=2*Math.PI:Y<-Math.PI&&(Y+=2*Math.PI),it=Pt(-Y*2,-.5,.5)}let q=-n.Clp*I/(2*Math.max(p,20)*n.Clda);Pe=Pt((it+1.5*(it-A))*q,-1,1)}else this._bankHold!==null&&(qt=Pt(-n.assistBankHold*(nt-this._bankHold),-.01,.01));let Tt=O-3*Ne,Ht=Math.max($t,.5),R=Math.abs(nt)<1.05?mi/Math.max(p,20)*(1/Ht-Ht):0,E=L-R,z=Math.asin(Pt(this.vel.y/Math.max(this.vel.length(),1),-1,1)),ot=Math.abs(s.elevator)>.04;ot&&(this._lastHold=null);let Q=rt&&rt.bankMax?rt.bankMax+6*Ne:65*Ne;if(ot||Math.abs(nt)>Q&&!ct||v<50)!ot&&this._gammaHold!==null&&(this._lastHold=this._gammaHold),this._gammaHold=null;else if(this._gammaHold===null){let it=z+Pt(E,-8*Ne,8*Ne)*.25;this._lastHold!=null&&Math.abs(it-this._lastHold)<12*Ne&&(it=this._lastHold),this._lastHold=null,rt?Math.abs(it)<30*Ne&&(this._gammaHold=Math.abs(it)<1.2*Ne?0:it):this._gammaHold=Math.abs(it)<1.2*Ne?0:Pt(it,-15*Ne,8*Ne)}let lt=null;if(rt&&ot){let it=Math.max(p,30),q=rt.qMax*(this.gearPos>.5?.5:1);lt=s.elevator>0?s.elevator*Math.min(q,(rt.gMax-1)*mi/it):s.elevator*Math.min(q,(1-rt.gMin)*mi/it)}else if(this._gammaHold!==null){let it=(e.vspeeds.vs1*(1-l)+e.vspeeds.vs0*l)*.5144*(n.assistVminFactor??1.3),q=s.throttle>.7?Math.min(this._gammaHold,0):-20*Ne,Y=Math.max(q,this._gammaHold-Math.max(0,it-p)*.06);lt=rt?Pt((Y-z)*.8,-6*Ne,6*Ne):Pt((Y-z)*.5,-4*Ne,4*Ne),ct&&(lt=-lt)}else rt&&(lt=0);if(lt!==null){if(y>Tt&&(lt=Math.min(lt,-(y-Tt)*3)),rt){y>rt.alphaMax&&(lt=Math.min(lt,-(y-rt.alphaMax)*3));let ht=this.state.gLoad;ht>rt.gMax&&(lt=Math.min(lt,-(ht-rt.gMax)*.2)),ht<rt.gMin&&(lt=Math.max(lt,(rt.gMin-ht)*.2))}let it=lt-E,q=S*k*D*n.Cmde+Math.max(0,_)*(f.tvArm||0)*(f.tvMax||0),Y=Pt((n.assistGainRef??980*k*D*n.Cmde)/Math.max(q,1),n.assistGainMin??.4,2.5);if(rt){let ht=lt+R,N=p*ht/mi+Math.cos(z)*$t,J=e.mass+(this.fuel.left+this.fuel.right)*2.72-e.fuel.capacity*1.36,Z=Pt((N*J*mi/Math.max(v*k,1)-n.CL0-n.CLflap*l)/n.CLa,-n.alphaStallNeg,rt.alphaMax),xt=n.Cm0+n.Cma*Z+n.Cmflap*l+n.Cmq*ht*D/(2*Math.max(p,20));kt+=Pt(-xt*v*k*D/Math.max(q,1),-1,1)}y>Tt&&it>0||(this._pitchI=Pt(this._pitchI+it*n.assistPitchI*Y*t,-.7,.7)),kt+=it*n.assistPitchP*Y}kt+=this._pitchI,y>Tt&&(kt=Math.min(kt,.15)-(y-Tt)*3*-n.Cma/n.Cmde)}else this._gammaHold=null,this.assist&&e.fbw&&this.state.onGround&&p>30?(this._pitchI*=Math.max(0,1-t*.7),kt=Pt(s.elevator*.7+this._pitchI-L*9,-1,1)):(this.state.onGround||!this.assist)&&(this._pitchI=0);let re=Pt(kt+s.trim,-1,1),pe=n.Cnb+(Vt?n.assistCnb:0),j=.25*h*p*k;this.surf.elev=re,this.surf.ail=Pe,this.surf.rud=s.rudder;let dt=v*k*I*(n.Clb*M+n.Clda*Pe+St+qt)+j*I*I*(n.Clp*A+n.Clr*B),ft=v*k*D*(n.Cm0+n.Cma*y+n.Cmflap*l)+S*k*D*n.Cmde*re+j*D*D*n.Cmq*L+_*(f.thrustPitchArm||0)+Math.max(0,_)*(f.tvArm||0)*Math.sin(re*(f.tvMax||0)),Ct=v*k*I*(pe*M+n.Cnda*Pe)+S*k*I*n.Cndr*s.rudder+j*I*I*(n.Cnr*B+n.Cnp*A)-(this.assist?0:_*(f.pFactor||0)*(this.state.onGround?1:.3));this.assist&&this.state.onGround&&e.gear.tailwheel&&Math.abs(s.rudder)<.05&&(Ct-=B*e.mass*9),this.maneuverActive=!1;let gt=this.maneuver&&!this.state.onGround&&p>2?e.maneuver||Nv:null;if(gt){let nt=e.inertia,$t=Math.max(0,_)*(f.tvArm||0)*Math.sin(f.tvMax||0),ct=gt.authority??1.5,be=gt.minAcc??2.5,Tt=Math.abs(s.elevator)>.04,Ht=y>O-2*Ne||y<-n.alphaStallNeg;if(Tt){let z=s.elevator*gt.q,ot=Math.max((S*k*D*n.Cmde*ct+$t)/nt[0],be),Q=Pt((z-L)*6,-ot,ot);ft=nt[0]*Q,this.surf.elev=Pt(Q/ot,-1,1),this._gammaHold=null,this._pitchI=0,this.maneuverActive=!0}else Ht&&(ft=v*k*D*(n.Cm0+n.Cma*Math.sin(y)+n.Cmflap*l)+S*k*D*n.Cmde*s.trim+j*D*D*n.Cmq*L,this.surf.elev=s.trim,this._gammaHold=null,this._pitchI=0,this.maneuverActive=!0);let R=Math.max((v*k*I*n.Clda*ct+$t*.15)/nt[2],be*2),E=Math.abs(s.rudder)>.05;if(Math.abs(s.aileron)>.05){let z=Pt((s.aileron*gt.p-A)*8,-R,R);dt=nt[2]*z,this.surf.ail=Pt(z/R,-1,1),this._bankHold=null,this.maneuverActive=!0}else E&&y>O?(dt=nt[2]*Pt((s.rudder*gt.r*1.3-A)*4,-R,R),this._bankHold=null):Ht&&(dt=v*k*I*(n.Clb*M+St)+j*I*I*(n.Clp*A+n.Clr*B),this.surf.ail=0,this._bankHold=null);if(E){let z=Math.max((S*k*I*n.Cndr*ct*2+$t*.3)/nt[1],be);Ct=nt[1]*Pt((s.rudder*gt.r-B)*5,-z,z),this.maneuverActive=!0}}Er.set(ft,-Ct,-dt),br.copy(Sr).applyQuaternion(r),$a.copy(br);let te=e.mass+(this.fuel.left+this.fuel.right)*2.72-e.fuel.capacity*1.36;br.y-=te*mi,yu.copy(this.omega).applyQuaternion(r),wr.set(0,0,-1).applyQuaternion(r),Tr.set(0,1,0).applyQuaternion(r);let Nt=!1,oe=null,ce=Fv.set(0,0,0);for(let nt of this.wheels){if(nt.retractable&&this.gearPos<.98){nt.contact=!1,nt.compression=0;continue}qn.copy(nt.p).applyQuaternion(r);let $t=this.pos.x+qn.x,ct=this.pos.y+qn.y,be=this.pos.z+qn.z,Tt=this.world.groundAt($t,be,Ya),Ht=Tt.h-ct;if(nt.wasContact=nt.contact,Ht<=0){nt.contact=!1,nt.compression=0;continue}if(Tt.type==="water"){this.crash("Im Wasser gelandet");return}nt.contact=!0,Nt=!0,oe=Tt.type,nt.compression=Ht;let R=Tt.normal;Ns.crossVectors(yu,qn).add(this.vel);let E=Ns.dot(R);if(!nt.wasContact&&-E>e.gear.maxImpact){this.crash(`Fahrwerk gebrochen (${Math.round(-E*196.85)} ft/min)`);return}if(Ht>e.gear.maxCompression){this.crash("Fahrwerk zusammengebrochen");return}!nt.wasContact&&nt.main&&this.events.push({type:"touch",vs:E,wheel:nt.name});let z=nt.k*Ht-nt.c*E;z<0&&(z=0);let ot=nt.steer?-s.rudder*nt.steer*Pt(1.2-this.state.gs/40,nt.steerMin??.25,1):0;Fs.copy(wr),ot&&Fs.applyAxisAngle(Tr,ot),Fs.addScaledVector(R,-Fs.dot(R)).normalize(),vu.crossVectors(Fs,R).normalize();let Q=Ns.dot(Fs),lt=Ns.dot(vu),it=Tt.phys,q=nt.brake?Math.max(s.brake,s.parkingBrake?1:0):0,Y=it.roll+q*it.brake,ht=q>0?.08:.4,N=-Pt(Q/ht,-1,1)*Y*z,J=-Pt(lt/.15,-1,1)*it.lat*z;ls.copy(R).multiplyScalar(z).addScaledVector(Fs,N).addScaledVector(vu,J),br.add(ls),$a.add(ls),ni.crossVectors(qn,ls),ce.add(ni),nt.spin=Q}for(let nt of this.points){qn.copy(nt.p).applyQuaternion(r);let $t=this.pos.x+qn.x,ct=this.pos.y+qn.y,be=this.pos.z+qn.z,Tt=this.world.groundAt($t,be,Ya),Ht=Tt.h-ct;if(!(Ht<=0)){if(nt.skid&&Tt.type!=="water"){Ns.crossVectors(yu,qn).add(this.vel);let R=Ns.dot(Tt.normal);if(-R>3){this.crash(nt.label);return}let E=Math.max(0,6e4*Ht-4e3*R);ls.copy(Tt.normal).multiplyScalar(E),ni.copy(Ns).addScaledVector(Tt.normal,-R),ni.lengthSq()>1e-4&&ls.addScaledVector(ni.normalize(),-.5*E),br.add(ls),ni.crossVectors(qn,ls),ce.add(ni),this.events.push({type:"scrape"});continue}this.crash(Tt.type==="water"?"Ins Wasser gest\xFCrzt":nt.label);return}}let Se=this.world.groundAt(this.pos.x,this.pos.z,Ya);if(this.pos.y<Se.h+.3){this.crash(Se.type==="water"?"Ins Wasser gest\xFCrzt":"Bodenber\xFChrung");return}this.vel.addScaledVector(br,t/te),this.pos.addScaledVector(this.vel,t),ni.copy(ce).applyQuaternion(oc),Er.add(ni);let F=e.inertia;mp.set(F[0]*this.omega.x,F[1]*this.omega.y,F[2]*this.omega.z),ni.crossVectors(this.omega,mp),Er.sub(ni),this.omega.x+=Er.x/F[0]*t,this.omega.y+=Er.y/F[1]*t,this.omega.z+=Er.z/F[2]*t;let Ve=this.omega.length();Ve>1e-9&&(fp.setFromAxisAngle(ni.copy(this.omega).divideScalar(Ve),Ve*t),this.quat.multiply(fp).normalize()),this.state.onGround=Nt,oe&&(this.state.surface=oe),Nt?this._groundRoll+=t:this._groundRoll=0,Nt?this._groundRoll>1&&(this._airborneTime=0):this._airborneTime+=t,this.state.alpha=y,this.state.beta=M,this.state.tas=p,this.state.ias=p*Math.sqrt(u),this.state.stall=!Nt&&y>O-4.5*Ne&&p>8,this.state.stalled=W&&!Nt,this.state.thrust=_,$a.divideScalar(te).applyQuaternion(oc),this.state.ballRaw=$a.x/mi,this.state.gLoad=$a.y/mi,this.state.mach=w,e.gLimit&&!this.maneuver&&!Nt&&(this.state.gLoad>e.gLimit||this.state.gLoad<-e.gLimit*.5)&&this.crash(`Struktur \xFCberlastet (${this.state.gLoad.toFixed(1)} g)`)}crash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.events.push({type:"crash",reason:t,speed:this.vel.length()}))}updateState(t){let e=this.state,n=this.quat;wr.set(0,0,-1).applyQuaternion(n),hc.set(1,0,0).applyQuaternion(n),Tr.set(0,1,0).applyQuaternion(n),e.pitch=Math.asin(Pt(wr.y,-1,1))/Ne,e.roll=Math.atan2(-hc.y,Tr.y)/Ne;let s=Math.atan2(wr.x,-wr.z)/Ne;s<0&&(s+=360),e.hdg=s;let r=s-this._prevHdg;r>180&&(r-=360),r<-180&&(r+=360),t>0&&(e.turnRate+=(r/t-e.turnRate)*Math.min(1,t*4)),this._prevHdg=s,e.gs=Math.hypot(this.vel.x,this.vel.z)*up,e.groundSpeedMs=Math.hypot(this.vel.x,this.vel.z);let a=Math.atan2(this.vel.x,-this.vel.z)/Ne;a<0&&(a+=360),e.track=e.gs>3?a:s,e.altFt=this.pos.y*dp;let o=this.world.groundAt(this.pos.x,this.pos.z,Ya);e.aglM=this.pos.y-this.restHeight-o.h+.07,e.aglFt=e.aglM*dp,e.vsFpm=this.vel.y*196.85,e.vsLag+=(e.vsFpm-e.vsLag)*Math.min(1,t/1.2),e.ball+=(Pt(-(e.ballRaw||0)*2.5,-1,1)-e.ball)*Math.min(1,t*3),e.iasKt=e.ias*up,e.rpm=this.rpm,e.flapsDeg=this.flapsDeg,e.airborneTime=this._airborneTime}};var Je="#7dff9a",Ai=Math.PI/180,Mu=6.7;function ge(i,t,e,n,s,r,a="center",o=cs){i.fillStyle=r,i.font=`bold ${s}px ${o}`,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)}function Qe(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}var _p=i=>String(Math.round(i)%360).padStart(3,"0");function Uv(i,t){let e=i.hud,n=i.eye,s=512,r=Math.round(512*e.h/e.w),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),c=Ti(a),l=new Gt(new ln(e.w,e.h),new Ze({map:c,transparent:!0,depthWrite:!1,toneMapped:!1,side:$e}));l.position.set(e.x,e.y,e.z),l.renderOrder=8;let u=(n[2]-e.z)*s/e.w,d=s/2+(n[0]-e.x)/e.w*s,f=(e.y+e.h/2-n[1])/e.h*r,p=i.fbw,x=0,g={mesh:l};return g.update=(m,y,M)=>{if(x+=M,x<1/30)return;x=0;let v=Math.floor(performance.now()/250)%2===0;o.clearRect(0,0,s,r),o.strokeStyle=Je,o.fillStyle=Je,o.lineWidth=4,o.lineCap="round",o.shadowColor="rgba(0, 30, 10, 0.85)",o.shadowBlur=5;let b=m.pitch,w=m.roll;o.save(),o.beginPath(),o.rect(118,66,s-236,r-136),o.clip(),o.translate(d,f),o.rotate(-w*Ai);for(let I=-90;I<=90;I+=5){let D=I-b;if(Math.abs(D)>22)continue;let O=-Math.tan(D*Ai)*u;if(I===0){Qe(o,-230,O,-45,O),Qe(o,45,O,230,O);continue}let H=I>0?1:-1;o.setLineDash(I>0?[]:[12,9]),Qe(o,-115,O,-42,O),Qe(o,42,O,115,O),o.setLineDash([]),Qe(o,-115,O,-115,O+H*12),Qe(o,115,O,115,O+H*12),I%10===0&&(ge(o,String(Math.abs(I)),-138,O,27,Je),ge(o,String(Math.abs(I)),138,O,27,Je))}if(o.restore(),Qe(o,d-30,f,d-15,f),Qe(o,d-15,f,d-7,f+9),Qe(o,d-7,f+9,d,f),Qe(o,d,f,d+7,f+9),Qe(o,d+7,f+9,d+15,f),Qe(o,d+15,f,d+30,f),m.tas>15){let I=Pt(d+Math.tan(Pt(m.beta,-.5,.5))*u,110,s-110),D=Pt(f+Math.tan(Pt(m.alpha,-.5,.6))*u,70,r-70);o.beginPath(),o.arc(I,D,10,0,Math.PI*2),o.stroke(),Qe(o,I-28,D,I-10,D),Qe(o,I+10,D,I+28,D),Qe(o,I,D-10,I,D-22)}let _=m.hdg;o.save(),o.beginPath(),o.rect(s/2-170,0,340,66),o.clip();for(let I=Math.floor((_-25)/5)*5;I<=_+25;I+=5){let D=s/2+(I-_)*7,O=(I%360+360)%360;Qe(o,D,46,D,O%10===0?32:39),O%10===0&&ge(o,String(O/10).padStart(2,"0"),D,15,27,Je)}o.restore(),Qe(o,s/2,50,s/2-9,63),Qe(o,s/2,50,s/2+9,63),ge(o,_p(_),s/2,84,27,Je),o.strokeRect(10,f-24,104,48),ge(o,String(Math.round(m.iasKt)),106,f+1,38,Je,"right"),ge(o,`M ${m.mach.toFixed(2)}`,14,f+52,27,Je,"left"),ge(o,`G ${m.gLoad.toFixed(1)}`,14,f+86,27,Je,"left"),ge(o,`\u03B1 ${Math.round(m.alpha/Ai)}`,14,f+120,27,Je,"left"),o.strokeRect(s-140,f-24,130,48),ge(o,String(Math.round(m.altFt/10)*10),s-18,f+1,38,Je,"right");let S=Math.round(m.vsLag/10)*10;ge(o,`${S>=0?"+":""}${S}`,s-14,f+52,27,Je,"right"),m.aglFt<5e3&&!m.onGround&&ge(o,`R ${Math.round(m.aglFt/10)*10}`,s-14,f+86,27,Je,"right");let P=Math.round(y.controls.throttle*100);ge(o,`THR ${P}`,14,r-22,27,Je,"left"),y.ab>.05&&ge(o,"AB",150,r-22,30,Je,"left");let A=y.gearPos>.99?"GEAR DN":y.gearPos<.01?"":"GEAR \u2195";A&&ge(o,A,s-14,r-22,27,Je,"right"),y.flapIndex>0&&ge(o,y.spec.flaps.labels[y.flapIndex],s-14,r-54,24,Je,"right"),y.controls.parkingBrake&&ge(o,"PARK",s-14,r-86,24,Je,"right"),y.maneuver?ge(o,"MAN\xD6VER",14,r-54,24,Je,"left"):y.assist||ge(o,"FBW AUS",14,r-54,24,Je,"left");let L="",B=y.fuel.left+y.fuel.right;!m.onGround&&m.vsFpm<-1e3&&m.aglFt<3e3&&m.aglFt/(-m.vsFpm/60)<6?L="PULL UP":!m.onGround&&p&&!y.maneuver&&m.alpha>p.alphaMax-3*Ai?L="AOA":p&&m.gLoad>p.gMax+.2?L="OVER G":!m.onGround&&y.gearPos<.99&&m.aglFt<1500&&m.iasKt<200&&m.vsFpm<-200?L="GEAR":y.engineRunning?B<y.spec.fuel.capacity*.1&&(L="BINGO FUEL"):L="ENGINE",L&&v&&(ge(o,L,s/2,f+150,46,Je),o.strokeRect(s/2-130,f+124,260,56));let k=t.efb&&t.efb.flash;k&&ge(o,k.text.toUpperCase(),s/2,r-100,24,Je),c.needsUpdate=!0},g}function Ov(i){let e=new ke(384,384,.17,.17,{emissive:.85}),n=0,s=(r,a,o,c,l,h)=>{let u=135*Ai,d=405*Ai,f=Pt(c/110,0,1);r.lineWidth=10,r.strokeStyle="#2b3a33",r.beginPath(),r.arc(a,o,58,u,d),r.stroke(),r.strokeStyle=c>101?"#ff5a3c":"#4be37a",r.beginPath(),r.arc(a,o,58,u,u+(d-u)*f),r.stroke(),ge(r,Math.round(c).toString(),a,o+2,34,"#ffffff"),ge(r,h,a,o+34,16,"#9fb2a8"),r.fillStyle=l>.05?"#ff9a2a":"#262626",r.fillRect(a-34,o+66,68,26),ge(r,"AB",a,o+80,18,l>.05?"#1a1a1a":"#555")};return e.update=(r,a,o)=>{if(n+=o,n<.1)return;n=0;let c=e.ctx;c.fillStyle="#050807",c.fillRect(0,0,384,384),ge(c,"ENG",22,18,16,"#4be37a","left"),ge(c,"N2 %",384/2,18,16,"#9fb2a8"),s(c,100,104,a.rpm,a.ab,"L"),s(c,284,104,a.rpm,a.ab,"R");let l=Pt(a.surf.elev,-1,1)*(i.engine.tvMax||0)/Ai*Math.min(1,a.spool*2);ge(c,`NOZ ${l>=0?"+":""}${l.toFixed(0)}\xB0`,384/2,214,20,"#ffffff");let h=(a.fuel.left+a.fuel.right)*Mu,u=(i.engine.gphIdle+i.engine.gphMil*a.spool+i.engine.gphAb*a.ab)*Mu||0,d=h<i.fuel.capacity*Mu*.1;ge(c,"FUEL",22,252,18,"#9fb2a8","left"),ge(c,`${Math.round(h/10)*10} LB`,362,252,22,d?"#ffb020":"#ffffff","right"),ge(c,"FF",22,280,18,"#9fb2a8","left"),ge(c,a.engineRunning?`${Math.round(u/100)*100} PPH`:"0 PPH",362,280,22,"#ffffff","right");let f=a.gearPos,p=f>.99&&a.gearDown?"#4be37a":f<.01?"#262626":"#ff3b30";["N","L","R"].forEach((x,g)=>{let m=46+g*54;c.fillStyle=p,c.fillRect(m-21,306,42,34),ge(c,x,m,324,18,f<.01?"#666":"#111")}),ge(c,"GEAR",100,360,14,"#9fb2a8"),ge(c,"FLAPS",290,308,14,"#9fb2a8"),ge(c,i.flaps.labels[a.flapIndex],290,330,20,a.flapsMoving?"#ffb020":"#ffffff"),a.controls.parkingBrake&&ge(c,"PARK BRK",290,360,16,"#ffb020"),e.end()},e}function Bv(){let t=new ke(384,384,.17,.17,{emissive:.85}),e=0;return t.update=(n,s,r)=>{if(e+=r,e<1/20)return;e=0;let a=t.ctx,o=384/2,c=190,l=4.2;a.save(),a.beginPath(),a.rect(0,0,384,384),a.clip(),a.translate(o,c),a.rotate(-n.roll*Ai);let h=n.pitch*l;a.fillStyle="#2f7fd6",a.fillRect(-400,-800+h,800,800),a.fillStyle="#8a5a2e",a.fillRect(-400,h,800,800),a.strokeStyle="#fff",a.lineWidth=3,Qe(a,-400,h,400,h),a.lineWidth=2;for(let u=-80;u<=80;u+=10){if(!u||Math.abs(u-n.pitch)>35)continue;let d=h-u*l;Qe(a,-40,d,40,d),Ee(a,String(Math.abs(u)),-60,d,16),Ee(a,String(Math.abs(u)),60,d,16)}a.restore(),a.strokeStyle="#ffd400",a.lineWidth=6,Qe(a,o-80,c,o-30,c),Qe(a,o+30,c,o+80,c),a.fillStyle="#ffd400",a.fillRect(o-4,c-4,8,8),a.fillStyle="rgba(0,0,0,0.75)",a.fillRect(0,0,384,40),a.fillRect(0,344,384,40),a.fillRect(6,c-20,92,40),a.fillRect(268,c-20,110,40),ge(a,_p(n.hdg),o,21,24,"#ffffff"),ge(a,String(Math.round(n.iasKt)),90,c+1,26,"#ffffff","right"),ge(a,String(Math.round(n.altFt/10)*10),370,c+1,26,"#ffffff","right"),ge(a,`G ${n.gLoad.toFixed(1)}   M ${n.mach.toFixed(2)}   \u03B1 ${Math.round(n.alpha/Ai)}`,o,364,20,"#4be37a"),t.end()},t}function kv(i){let n=new ke(512,72,.26,.0366,{emissive:.9}),s=[{t:"PARK BRK",col:"#ffb020",on:(a,o)=>o.controls.parkingBrake},{t:"ENGINE",col:"#ff3b30",on:(a,o)=>!o.engineRunning},{t:"LOW FUEL",col:"#ffb020",on:(a,o)=>o.fuel.left+o.fuel.right<i.fuel.capacity*.1},{t:"AOA",col:"#ff3b30",on:a=>!a.onGround&&a.alpha>i.fbw.alphaMax-3*Ai}],r="";return n.update=(a,o)=>{let c=s.map(u=>u.on(a,o)),l=c.join();if(l===r)return;r=l;let h=n.ctx;h.fillStyle="#0d0d0d",h.fillRect(0,0,512,72),s.forEach((u,d)=>{let f=6+d*126;h.fillStyle=c[d]?u.col:"#2a2a2a",h.fillRect(f,8,118,56),Ee(h,u.t,f+59,72/2+1,22,c[d]?"#111":"#5a5a5a")}),n.end()},n}function xp(i,t,e,n){i.placeRect(Ov(t),-.3,.56,.17,.17,-5.63),i.gps=i.placeRect(Ar(e,n),0,.545,.26,.179,-5.63),i.placeRect(Bv(),.3,.56,.17,.17,-5.63),i.placeRect(kv(t),0,.715,.26,.0366,-5.63),i.placeEfb([-.4,.84,-5.32],[-.5,.6],.72);let r=Uv(t,i);i.cp.add(r.mesh),i.hudMesh=r.mesh,i.list.push(r)}var hs=Math.PI/180,Rr=2.72,we="#36e05a",Yn="#ffb020",dc="#3fd2ff";var Us="#ff3b30",Fe="#ffffff",fc="#8d96a0";function Jt(i,t,e,n,s,r,a="center"){i.fillStyle=r,i.font=`bold ${s}px ${cs}`,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)}function en(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}var Su=i=>String((Math.round(i)%360+360)%360).padStart(3,"0"),rn=.21,Mp=(i,t)=>i.mass+(t.fuel.left+t.fuel.right)*Rr-i.fuel.capacity*Rr/2;function Hv(i){return i>.97?"TOGA":i>.85?"FLX":i>.6?"CL":i<.02?"IDLE":"MAN"}function yp(i){let e=new ke(512,512,rn,rn,{emissive:.85}),n=i.vspeeds,s=i.fbw,r=0;return e.update=(a,o,c)=>{if(r+=c,r<1/24)return;r=0;let l=e.ctx;l.fillStyle="#05070a",l.fillRect(0,0,512,512);let h=236,u=262,d=6.2;l.save(),l.beginPath(),l.rect(96,84,284,330),l.clip(),l.translate(h,u),l.rotate(-a.roll*hs);let f=a.pitch*d;l.fillStyle="#2a7fd8",l.fillRect(-500,-1e3+f,1e3,1e3),l.fillStyle="#8a5a2e",l.fillRect(-500,f,1e3,1e3),l.strokeStyle=Fe,l.lineWidth=3,en(l,-500,f,500,f),l.lineWidth=2;for(let D=-30;D<=30;D+=2.5){if(!D||Math.abs(D-a.pitch)>22)continue;let O=f-D*d,H=D%10===0?46:D%5===0?24:10;en(l,-H,O,H,O),D%10===0&&(Jt(l,String(Math.abs(D)),-H-18,O,17,Fe),Jt(l,String(Math.abs(D)),H+18,O,17,Fe))}l.restore(),l.save(),l.translate(h,u),l.strokeStyle=Fe,l.lineWidth=2,l.beginPath(),l.arc(0,0,150,-Math.PI/2-45*hs,-Math.PI/2+45*hs),l.stroke();for(let D of[-45,-30,-20,-10,0,10,20,30,45]){let O=-Math.PI/2+D*hs;en(l,Math.cos(O)*150,Math.sin(O)*150,Math.cos(O)*(D%30===0||D===0?164:158),Math.sin(O)*(D%30===0||D===0?164:158))}if(s&&s.bankMax){l.strokeStyle=we;for(let D of[-1,1]){let O=-Math.PI/2+D*s.bankMax;for(let H of[146,156])en(l,Math.cos(O-.03)*H,Math.sin(O-.03)*H,Math.cos(O+.03)*H,Math.sin(O+.03)*H)}}l.rotate(-a.roll*hs),l.fillStyle="#ffe14a",l.beginPath(),l.moveTo(0,-148),l.lineTo(-10,-132),l.lineTo(10,-132),l.closePath(),l.fill();let p=Pt(a.beta/hs,-10,10)*2.5;l.fillRect(-11+p,-128,22,6),l.restore(),l.strokeStyle="#111",l.lineWidth=9,en(l,h-92,u,h-40,u),en(l,h+40,u,h+92,u),l.strokeStyle="#ffe14a",l.lineWidth=5,en(l,h-90,u,h-42,u),en(l,h-42,u,h-42,u+14),en(l,h+42,u,h+90,u),en(l,h+42,u,h+42,u+14),l.fillStyle="#ffe14a",l.fillRect(h-5,u-5,10,10);let x=Math.max(30,a.iasKt),g=3.4;l.save(),l.beginPath(),l.rect(6,84,82,352),l.clip(),l.fillStyle="#3c4249",l.fillRect(6,84,82,352),l.strokeStyle=Fe,l.lineWidth=2;for(let D=Math.floor((x-60)/10)*10;D<=x+60;D+=10){if(D<30)continue;let O=u-(D-x)*g;en(l,74,O,88,O),D%20===0&&Jt(l,String(D),66,O,20,Fe,"right")}let m=n.vs0*(o.flapIndex?1.05:1.15),y=o.flapIndex?n.vfe:n.vne,M=u-(m-x)*g;l.fillStyle=Yn,l.fillRect(80,M,8,400);let v=u-(m*.9-x)*g;l.fillStyle=Us,l.fillRect(80,v,8,400);let b=u-(y-x)*g;for(let D=b;D>0;D-=14)l.fillStyle=Us,l.fillRect(80,D-7,8,7);l.restore(),l.fillStyle="#ffe14a",l.fillRect(6,u-2,94,4),l.beginPath(),l.moveTo(96,u),l.lineTo(108,u-9),l.lineTo(108,u+9),l.closePath(),l.fill(),l.fillStyle="#000",l.fillRect(8,u-19,62,38),Jt(l,String(Math.round(a.iasKt)),66,u+1,28,"#ffe14a","right"),Jt(l,`M.${String(Math.round(Pt(a.mach,0,.99)*100)).padStart(2,"0")}`,46,456,20,we);let w=a.altFt,_=.42;l.save(),l.beginPath(),l.rect(392,84,72,352),l.clip(),l.fillStyle="#3c4249",l.fillRect(392,84,72,352),l.strokeStyle=Fe,l.lineWidth=2;for(let D=Math.floor((w-500)/100)*100;D<=w+500;D+=100){let O=u-(D-w)*_;en(l,392,O,404,O),D%500===0&&Jt(l,String(Math.round(D/100)),456,O,20,Fe,"right")}let S=u+a.aglFt*_;S<440&&(l.fillStyle=Us,l.fillRect(392,S,10,400)),l.restore(),l.fillStyle="#000",l.fillRect(398,u-19,72,38),l.strokeStyle="#ffe14a",l.strokeRect(398,u-19,72,38),Jt(l,String(Math.round(w/10)*10),466,u+1,22,we,"right"),l.fillStyle="#2a2f35",l.fillRect(474,130,34,264),l.strokeStyle=Fe,l.lineWidth=2;let P=D=>u-Math.sign(D)*Math.min(1,Math.sqrt(Math.abs(D)/6e3))*125;for(let D of[-6e3,-2e3,-1e3,0,1e3,2e3,6e3])en(l,474,P(D),484,P(D));let A=a.vsLag;l.strokeStyle=Math.abs(A)>6e3?Yn:we,l.lineWidth=4,en(l,510,u,478,P(A)),Math.abs(A)>200&&Jt(l,String(Math.round(Math.abs(A)/100)),491,A>0?118:406,18,we),l.save(),l.beginPath(),l.rect(110,432,252,46),l.clip(),l.fillStyle="#3c4249",l.fillRect(110,432,252,46),l.strokeStyle=Fe,l.lineWidth=2;for(let D=Math.floor((a.hdg-25)/5)*5;D<=a.hdg+25;D+=5){let O=h+(D-a.hdg)*5.6,H=(D%360+360)%360;en(l,O,432,O,H%10===0?446:440),H%10===0&&Jt(l,String(H/10),O,462,18,Fe)}l.restore(),l.fillStyle="#ffe14a",l.fillRect(h-2,426,4,20),l.fillStyle="#05070a",l.fillRect(0,0,512,78),l.strokeStyle="#59616b",l.lineWidth=2;for(let D of[100,200,300,400])en(l,D,6,D,70);let L=o.controls.throttle;Jt(l,Hv(L),50,22,19,L>.85?Fe:we),Jt(l,`${Math.round(L*100)}%`,50,50,17,dc),Jt(l,o.flapIndex?i.flaps.labels[o.flapIndex]:"CLEAN",150,22,16,we),Jt(l,o.gearPos>.99?"GEAR DN":o.gearPos<.01?"GEAR UP":"GEAR \u2195",150,50,16,o.gearPos>.01&&o.gearPos<.99?Yn:Fe);let B=Math.round(a.vsLag/100)*100;Jt(l,a.onGround?"GND":Math.abs(B)<150?"ALT":`V/S${B>0?"+":""}${B}`,250,22,16,we),Jt(l,`HDG ${Su(a.hdg)}`,250,50,16,we),Jt(l,o.spoilers>.05?"SPLR":"",350,22,18,o.spoilers>.05?Fe:we),o.maneuver?Jt(l,"MAN\xD6VER",456,22,17,Yn):Jt(l,o.assist?"NORMAL":"DIRECT",456,22,17,o.assist?we:Yn),Jt(l,(o.maneuver||!o.assist,"LAW"),456,50,17,o.maneuver||!o.assist?Yn:we);let k="",I=Math.floor(performance.now()/300)%2===0;!a.onGround&&a.vsFpm<-1e3&&a.aglFt<2500&&a.aglFt/(-a.vsFpm/60)<7?k="PULL UP":!a.onGround&&!o.maneuver&&a.stall?k="STALL":!a.onGround&&o.gearPos<.99&&a.aglFt<750&&a.vsFpm<-200&&(k="L/G NOT DOWN"),k&&I&&(l.fillStyle="#000",l.fillRect(h-100,340,200,40),Jt(l,k,h,361,26,Us)),e.end()},e}function vp(i,t,e){let s=new ke(512,512,rn,rn,{emissive:.8}),r=Ar(t,e);return s.update=(a,o,c)=>{r.update(a,o,c);let l=s.ctx;l.fillStyle="#05070a",l.fillRect(0,0,512,512),l.drawImage(r.canvas,0,74,512,Math.round(512*r.canvas.height/r.canvas.width)),l.fillStyle="#05070a",l.fillRect(0,0,512,74),l.fillRect(0,427,512,100),Jt(l,`GS ${Math.round(a.gs)}`,14,24,20,Fe,"left"),Jt(l,`TAS ${Math.round(a.tas*1.944)}`,14,52,20,Fe,"left"),Jt(l,Su(a.hdg),512/2,30,30,"#ffe14a"),Jt(l,"MAP",498,24,20,we,"right"),Jt(l,"HDG",498,52,20,we,"right"),Jt(l,`ALT ${Math.round(a.altFt/100)*100}`,14,470,20,dc,"left"),Jt(l,`GW ${(Mp(i,o)/1e3).toFixed(1)} T`,498,470,20,we,"right"),s.end()},s}function zv(i){let e=new ke(512,512,rn,rn,{emissive:.85}),n=i.engine,s=0,r=(a,o,c,l,h,u,d,f)=>{let p=150*hs,x=390*hs;a.lineWidth=4,a.strokeStyle=Fe,a.beginPath(),a.arc(o,c,62,p,x),a.stroke(),a.strokeStyle=Us,a.beginPath(),a.arc(o,c,62,p+(x-p)*f,x),a.stroke();let g=Pt(l/h,0,1.05),m=p+(x-p)*g;a.strokeStyle=we,a.lineWidth=5,en(a,o,c,o+Math.cos(m)*58,c+Math.sin(m)*58),a.fillStyle="#05070a",a.fillRect(o-6,c+6,74,34),a.strokeStyle=fc,a.lineWidth=2,a.strokeRect(o-6,c+6,74,34),Jt(a,d(l),o+64,c+24,24,we,"right"),Jt(a,u,256,c,20,Fe)};return e.update=(a,o,c)=>{if(s+=c,s<.1)return;s=0;let l=e.ctx;l.fillStyle="#05070a",l.fillRect(0,0,512,512);let h=o.engineRunning?o.rpm:Math.max(0,o.rpm),u=o.engineRunning?380+o.spool*520:40;for(let y of[120,392])r(l,y,92,h,110,"N1 %",M=>M.toFixed(1),101/110),r(l,y,222,u,1100,"EGT \xB0C",M=>String(Math.round(M/5)*5),.95);let d=o.engineRunning?(n.gphIdle+n.gphMil*o.spool)*Rr/2:0;Jt(l,"FF KG/H",256,316,18,Fe),Jt(l,String(Math.round(d/10)*10),120,316,22,we),Jt(l,String(Math.round(d/10)*10),392,316,22,we);let f=(o.fuel.left+o.fuel.right)*Rr,p=f<i.fuel.capacity*Rr*.1;Jt(l,"FOB:",24,362,22,Fe,"left"),Jt(l,`${Math.round(f/10)*10} KG`,220,362,24,p?Yn:we,"right"),Jt(l,"FLAP",392,346,18,Fe);let x=i.flaps.positions.length-1,g=Pt(o.flapsDeg/i.flaps.positions[x],0,1);l.strokeStyle=fc,l.lineWidth=2;for(let y=0;y<=x;y++){let M=310+y*(170/x);en(l,M,366,M,376)}l.fillStyle=o.flapsMoving?dc:we,l.fillRect(310+g*170-7,360,14,14),Jt(l,i.flaps.labels[o.flapIndex],392,392,18,o.flapsMoving?dc:we),l.strokeStyle="#59616b",en(l,10,414,502,414);let m=[];o.controls.parkingBrake&&m.push(["PARK BRK",we]),o.spoilers>.05&&m.push(["GND SPLRS",we]),o.engineRunning||m.push(["ENG FAIL",Us]),p&&m.push(["FUEL LO LVL",Yn]),o.maneuver?m.push(["FBW OFF \u2013 MAN\xD6VER",Yn]):o.assist||m.push(["DIRECT LAW",Yn]),o.gearPos>.01&&o.gearPos<.99&&m.push(["L/G IN TRANSIT",Yn]),m.slice(0,4).forEach(([y,M],v)=>Jt(l,y,24+v%2*250,440+Math.floor(v/2)*32,20,M,"left")),e.end()},e}function Gv(i){let e=new ke(512,512,rn,rn,{emissive:.85}),n=0,s=(r,a,o,c)=>{r.fillStyle=c;for(let l of[-26,26])r.beginPath(),r.moveTo(a+l-18,o-12),r.lineTo(a+l+18,o-12),r.lineTo(a+l,o+16),r.closePath(),r.fill()};return e.update=(r,a,o)=>{if(n+=o,n<.1)return;n=0;let c=e.ctx;c.fillStyle="#05070a",c.fillRect(0,0,512,512),Jt(c,"WHEEL",18,24,24,Fe,"left"),c.strokeStyle=Fe,en(c,18,40,110,40);let l=a.gearPos,h=l>.99&&a.gearDown?we:l<.01?"#22272d":Us;s(c,256,92,h),s(c,130,200,h),s(c,382,200,h),Jt(c,l>.99?"GEAR DOWN":l<.01?"GEAR UP":"GEAR TRANSIT",256,150,20,l>.99?we:l<.01?Fe:Yn);let u=a.controls.brake>0||a.controls.parkingBrake;Jt(c,"BRAKES",256,252,18,Fe);for(let f of[100,160,352,412])c.strokeStyle=fc,c.strokeRect(f-24,268,48,30),Jt(c,u&&r.onGround?"ON":"--",f,284,18,u&&r.onGround?we:fc);a.controls.parkingBrake&&Jt(c,"PARK BRK",256,320,22,we),Jt(c,"SPLRS",256,356,18,Fe);for(let f=0;f<10;f++){let p=60+f*44+(f>=5?20:0),x=a.spoilers>.05||(f<5?a.surf.ail>.3:a.surf.ail<-.3);c.fillStyle=x?we:"#2a3038",c.beginPath(),c.moveTo(p,392),c.lineTo(p+30,392),c.lineTo(p+15,x?368:384),c.closePath(),c.fill()}c.strokeStyle="#59616b",en(c,10,418,502,418);let d=(a.fuel.left+a.fuel.right)*Rr;Jt(c,`GW ${Math.round(Mp(i,a)/10)*10} KG`,18,446,20,we,"left"),Jt(c,`FOB ${Math.round(d)} KG`,494,446,20,we,"right"),Jt(c,`G LOAD ${r.gLoad.toFixed(1)}`,18,478,20,Math.abs(r.gLoad-1)>1.2?Yn:we,"left"),Jt(c,`CAB ALT ${Math.round(Math.min(r.altFt,8e3)/50)*50} FT`,494,478,20,we,"right"),e.end()},e}function Vv(){let e=new ke(1024,64,.9,.0563,{emissive:.8}),n=0;return e.update=(s,r,a)=>{if(n+=a,n<.2)return;n=0;let o=e.ctx;o.fillStyle="#5a636e",o.fillRect(0,0,1024,64);let c=(l,h,u,d)=>{o.fillStyle="#0b0d10",o.fillRect(l,20,h,38),Jt(o,u,l+h/2,10,13,Fe),Jt(o,d,l+h/2,40,26,"#ff9a3c")};c(150,110,"SPD",String(Math.round(s.iasKt))),c(330,110,"HDG",Su(s.hdg)),c(520,150,"ALT",String(Math.round(s.altFt/100)*100)),c(740,130,"V/S",`${s.vsLag>=0?"+":"-"}${String(Math.round(Math.abs(s.vsLag)/100)).padStart(2,"0")}oo`);for(let[l,h,u]of[[40,"FD",!0],[90,"LS",!1],[905,"AP1",!1],[965,"A/THR",!1]])o.fillStyle="#2b3036",o.fillRect(l-22,18,44,40),u&&(o.fillStyle=we,o.fillRect(l-12,22,24,4)),Jt(o,h,l,42,14,Fe);e.end()},e}function Sp(i,t,e,n){i.placeRect(yp(t),-.8,.315,rn,rn,-13.72),i.gps=i.placeRect(vp(t,e,n),-.555,.315,rn,rn,-13.72),i.placeRect(zv(t),0,.315,rn,rn,-13.72),i.placeRect(Gv(t),0,.07,rn,rn,-13.72),i.placeRect(vp(t,e,n),.555,.315,rn,rn,-13.72),i.placeRect(yp(t),.8,.315,rn,rn,-13.72),i.placeRect(Vv(),0,.485,.9,.0563,-13.668,!1),i.placeEfb([-1.02,.5,-12.95],[-.35,1.05],.85)}var pc=-.4,Os='"Segoe UI", "Helvetica Neue", Arial, sans-serif',cs='"Consolas", "DejaVu Sans Mono", "Courier New", monospace';function Eu(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function wu(i){return(i-90)*Math.PI/180}function Bs(i,t,e,n){let s=wu(n);return[i+Math.cos(s)*e,t+Math.sin(s)*e]}function $n(i,t,e,n,s,r,a,o="#fff"){let[c,l]=Bs(t,e,n,r),[h,u]=Bs(t,e,s,r);i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.moveTo(c,l),i.lineTo(h,u),i.stroke()}function mc(i,t,e,n,s,r,a,o){i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.arc(t,e,n,wu(s),wu(r)),i.stroke()}function Ee(i,t,e,n,s,r="#fff",a="bold",o=Os){i.fillStyle=r,i.font=`${a} ${s}px ${o}`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,e,n)}function Ir(i,t,e,n,s,r,a="#f4f4f4",o=18){i.save(),i.translate(t,e),i.rotate(n*Math.PI/180),i.fillStyle=a,i.beginPath(),i.moveTo(-r/2,o),i.lineTo(-r/2,-s+r*1.5),i.lineTo(0,-s),i.lineTo(r/2,-s+r*1.5),i.lineTo(r/2,o),i.closePath(),i.fill(),i.restore()}function _c(i,t,e,n=9){i.fillStyle="#222",i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill(),i.fillStyle="#555",i.beginPath(),i.arc(t,e,n*.45,0,Math.PI*2),i.fill()}function Lr(i,t){i.fillStyle="#121314",i.fillRect(0,0,t,t);let e=i.createRadialGradient(t/2,t/2,t*.1,t/2,t/2,t/2);e.addColorStop(0,"#1d1f22"),e.addColorStop(1,"#0c0d0e"),i.fillStyle=e,i.beginPath(),i.arc(t/2,t/2,t/2,0,Math.PI*2),i.fill()}var ke=class{constructor(t,e,n,s,{round:r=!1,emissive:a=.55}={}){this.canvas=Eu(t,e),this.ctx=this.canvas.getContext("2d"),this.texture=Ti(this.canvas);let o=r?new bs(n/2,40):new ln(n,s),c=new de({map:this.texture,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:a});this.mesh=new Gt(o,c),this.mesh.receiveShadow=!0,this.meshW=n,this.meshH=s,this.static=null}bakeStatic(t){this.static=Eu(this.canvas.width,this.canvas.height),t(this.static.getContext("2d"),this.canvas.width,this.canvas.height)}begin(){return this.static&&this.ctx.drawImage(this.static,0,0),this.ctx}end(){this.texture.needsUpdate=!0}},He=256,$=He/2;function Wv(i){let{max:t=205,arcFrom:e=40}=i||{},n=10+e*.75,s=(350-n)/(t-e);return r=>(r=Pt(r,0,t),r<e?10+r*.75:n+(r-e)*s)}function bp(i,t){let e=new ke(He,He,.086,.086,{round:!0}),n=Wv(t),{max:s=200,arcFrom:r=40,labelStep:a=20,labelFrom:o=40}=t||{};return e.bakeStatic(c=>{Lr(c,He),i.vfe>0&&mc(c,$,$,104,n(i.vs0-7),n(i.vfe),9,"#f5f5f5"),mc(c,$,$,113,n(i.vs1-4),n(i.vno),9,"#2fb24c"),mc(c,$,$,113,n(i.vno),n(i.vne),9,"#f2c230"),$n(c,$,$,96,120,n(i.vne),5,"#e0322b");for(let l=r;l<=s;l+=5)$n(c,$,$,l%10?108:100,120,n(l),l%10?2:3);for(let l=o;l<=s;l+=a){let[h,u]=Bs($,$,78,n(l));Ee(c,String(l),h,u,21)}Ee(c,"AIRSPEED",$,$-32,13,"#ddd"),Ee(c,"KNOTS",$,$+36,14,"#ddd")}),e.update=c=>{let l=e.begin();Ir(l,$,$,n(c.iasKt),112,9),_c(l,$,$),e.end()},e}function Ep(){let i=new ke(He,He,.086,.086,{round:!0});return i.bakeStatic(t=>{Lr(t,He);for(let e=0;e<50;e++)$n(t,$,$,e%5?108:96,120,e*7.2,e%5?2:4);for(let e=0;e<10;e++){let[n,s]=Bs($,$,78,e*36);Ee(t,String(e),n,s,26)}Ee(t,"ALT",$,$-38,14,"#ddd"),Ee(t,"100 FEET",$,$+50,11,"#ddd"),t.fillStyle="#000",t.fillRect($+38,$-11,54,22),t.strokeStyle="#666",t.lineWidth=2,t.strokeRect($+38,$-11,54,22),Ee(t,"29.92",$+65,$+1,15,"#eee","normal",cs)}),i.update=t=>{let e=i.begin(),n=Math.max(-1e3,t.altFt);Ir(e,$,$,n/1e5*360,116,3,"#e8e8e8",0),Ir(e,$,$,n/1e4*360,68,13,"#f4f4f4",14),Ir(e,$,$,n/1e3*360,110,7,"#f4f4f4",20),_c(e,$,$),i.end()},i}function bu(i){return 270+Pt(i/2e3,-1,1)*170}function Xv(){let i=new ke(He,He,.086,.086,{round:!0});return i.bakeStatic(t=>{Lr(t,He);for(let e=-2e3;e<=2e3;e+=100)$n(t,$,$,e%500?108:96,120,bu(e),e%500?2:4);for(let e of[0,5,10,15,20])for(let n of e?[-1,1]:[1]){let[s,r]=Bs($,$,80,bu(n*e*100));Ee(t,String(e),s,r,22)}Ee(t,"UP",$-46,$-24,13,"#ddd"),Ee(t,"DOWN",$-46,$+26,13,"#ddd"),Ee(t,"VERTICAL SPEED",$+18,$-22,10,"#ccc"),Ee(t,"100 FT/MIN",$+22,$+22,10,"#ccc")}),i.update=t=>{let e=i.begin();Ir(e,$,$,bu(t.vsLag),112,9),_c(e,$,$),i.end()},i}function qv(){let i=new ke(He,He,.086,.086,{round:!0,emissive:.6}),t=3.2;return i.update=e=>{let n=i.ctx;n.clearRect(0,0,He,He),n.save(),n.beginPath(),n.arc($,$,$,0,Math.PI*2),n.clip(),n.translate($,$),n.rotate(-e.roll*Math.PI/180);let s=Pt(e.pitch,-40,40)*t;n.fillStyle="#3d8fd9",n.fillRect(-300,-600+s,600,600),n.fillStyle="#8c5a2e",n.fillRect(-300,s,600,600),n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.moveTo(-300,s),n.lineTo(300,s),n.stroke(),n.lineWidth=2;for(let r=-30;r<=30;r+=5){if(!r)continue;let a=s-r*t,o=r%10?16:32;n.beginPath(),n.moveTo(-o,a),n.lineTo(o,a),n.stroke(),r%10||(Ee(n,String(Math.abs(r)),-o-14,a,13),Ee(n,String(Math.abs(r)),o+14,a,13))}n.fillStyle="#f5f5f5",n.beginPath(),n.moveTo(0,-96),n.lineTo(-9,-80),n.lineTo(9,-80),n.closePath(),n.fill(),n.restore(),n.strokeStyle="#111",n.lineWidth=26,n.beginPath(),n.arc($,$,$-13,0,Math.PI*2),n.stroke();for(let r of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){let a=r===0||Math.abs(r)===30||Math.abs(r)===60;$n(n,$,$,a?102:108,124,r,a?4:2.5,r===0?"#f39c12":"#fff")}n.strokeStyle="#f39c12",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo($-62,$),n.lineTo($-22,$),n.lineTo($-12,$+10),n.stroke(),n.beginPath(),n.moveTo($+62,$),n.lineTo($+22,$),n.lineTo($+12,$+10),n.stroke(),n.fillStyle="#f39c12",n.beginPath(),n.arc($,$,5,0,Math.PI*2),n.fill(),n.lineCap="butt",i.end()},i}function Yv(){let i=new ke(He,He,.086,.086,{round:!0}),t=Eu(He,He);{let e=t.getContext("2d");Lr(e,He);let n={0:"N",90:"E",180:"S",270:"W"};for(let s=0;s<360;s+=5)$n(e,$,$,s%10?110:100,122,s,s%10?2:3);for(let s=0;s<360;s+=30){let[r,a]=Bs($,$,82,s);e.save(),e.translate(r,a),e.rotate(s*Math.PI/180),Ee(e,n[s]||String(s/10),0,0,n[s]?26:21,n[s]?"#fff":"#ddd"),e.restore()}}return i.update=e=>{let n=i.ctx;n.save(),n.translate($,$),n.rotate(-e.hdg*Math.PI/180),n.drawImage(t,-$,-$),n.restore();for(let s of[45,90,135,180,225,270,315])$n(n,$,$,118,127,s,4,"#f39c12");n.fillStyle="#f39c12",n.beginPath(),n.moveTo($,30),n.lineTo($-9,12),n.lineTo($+9,12),n.closePath(),n.fill(),n.fillStyle="#f4f4f4",n.fillRect($-4,$-40,8,66),n.fillRect($-38,$-12,76,9),n.fillRect($-16,$+18,32,7),i.end()},i}function $v(){let i=new ke(He,He,.086,.086,{round:!0});return i.bakeStatic(t=>{Lr(t,He),$n(t,$,$,92,120,270,5),$n(t,$,$,92,120,90,5),$n(t,$,$,92,120,250,5),$n(t,$,$,92,120,110,5),Ee(t,"L",52,160,20),Ee(t,"R",He-52,160,20),Ee(t,"TURN COORDINATOR",$,46,11,"#ddd"),Ee(t,"2 MIN",$,214,12,"#ddd"),Ee(t,"NO PITCH INFORMATION",$,232,8,"#aaa","normal"),t.strokeStyle="#ddd",t.lineWidth=26,t.beginPath(),t.arc($,-40,220,Math.PI/2-.36,Math.PI/2+.36),t.stroke(),t.strokeStyle="#2a2a2a",t.lineWidth=22,t.beginPath(),t.arc($,-40,220,Math.PI/2-.355,Math.PI/2+.355),t.stroke(),t.strokeStyle="#ddd",t.lineWidth=2;for(let e of[-16,16])t.beginPath(),t.moveTo($+e,166),t.lineTo($+e,192),t.stroke()}),i.update=(t,e)=>{let n=i.begin(),s=-e.omega.z*57.3,r=Pt(t.turnRate/3*20+s*.08,-32,32),a=Math.PI/2-Pt(t.ball,-1,1)*.3,o=$+Math.cos(a)*220,c=-40+Math.sin(a)*220;n.fillStyle="#0b0b0b",n.beginPath(),n.arc(o,c,10,0,Math.PI*2),n.fill(),n.fillStyle="#444",n.beginPath(),n.arc(o-3,c-3,3,0,Math.PI*2),n.fill(),n.save(),n.translate($,$+6),n.rotate(r*Math.PI/180),n.fillStyle="#f4f4f4",n.fillRect(-92,-4,184,8),n.beginPath(),n.arc(0,0,14,0,Math.PI*2),n.fill(),n.fillRect(-3,-30,6,22),n.fillRect(-20,-32,40,5),n.restore(),i.end()},i}function Cr(i){return-125+Pt(i/3500,0,1)*250}function wp(i={green:[2100,2700],red:2700}){let t=new ke(He,He,.076,.076,{round:!0});return t.bakeStatic(e=>{Lr(e,He),mc(e,$,$,112,Cr(i.green[0]),Cr(i.green[1]),10,"#2fb24c"),$n(e,$,$,98,122,Cr(i.red),5,"#e0322b");for(let n=0;n<=3500;n+=100)$n(e,$,$,n%500?110:98,122,Cr(n),n%500?2:3.5);for(let n=0;n<=35;n+=5){let[s,r]=Bs($,$,76,Cr(n*100));Ee(e,String(n),s,r,23)}Ee(e,"RPM",$,$-34,15,"#ddd"),Ee(e,"x100",$,$+34,12,"#bbb"),e.fillStyle="#000",e.fillRect($-34,$+52,68,20),Ee(e,"1127.4",$,$+62,14,"#eee","normal",cs)}),t.update=e=>{let n=t.begin();Ir(n,$,$,Cr(e.rpm),112,9),_c(n,$,$),t.end()},t}function Tp(i=!0){let t=[{key:"fuelL",label:"FUEL L",min:0,max:26.5,green:[5,26.5],unit:"GAL"},{key:"fuelR",label:"FUEL R",min:0,max:26.5,green:[5,26.5],unit:"GAL"},{key:"oilT",label:"OIL \xB0F",min:75,max:250,green:[100,245],unit:""},{key:"oilP",label:"OIL PSI",min:0,max:115,green:[50,90],unit:""}],e=i?t:t.slice(2),n=256,s=20+e.length*52,r=new ke(n,s,.09,.09*s/n),a=96,o=236;return r.bakeStatic(c=>{c.fillStyle="#121314",c.fillRect(0,0,n,s),c.strokeStyle="#555",c.lineWidth=4,c.strokeRect(2,2,n-4,s-4),e.forEach((l,h)=>{let u=34+h*52;c.fillStyle="#ddd",c.font=`bold 18px ${Os}`,c.textAlign="left",c.textBaseline="middle",c.fillText(l.label,12,u),c.fillStyle="#333",c.fillRect(a,u-5,o-a,10);let d=a+(l.green[0]-l.min)/(l.max-l.min)*(o-a),f=a+(l.green[1]-l.min)/(l.max-l.min)*(o-a);c.fillStyle="#2fb24c",c.fillRect(d,u-5,f-d,10),l.key.startsWith("fuel")&&(c.fillStyle="#e0322b",c.fillRect(a,u-5,d-a,10)),c.fillStyle="#ddd";for(let p=0;p<=4;p++)c.fillRect(a+p*(o-a)/4-1,u+6,2,8)})}),r.update=(c,l)=>{let h=r.begin(),u=l.engineRunning,d={fuelL:l.fuel.left,fuelR:l.fuel.right,oilT:u?120+l.rpm/l.spec.engine.maxRpm*80:95,oilP:u?30+Math.min(1,l.rpm/1800)*45:0};e.forEach((f,p)=>{let x=34+p*52,g=a+Pt((d[f.key]-f.min)/(f.max-f.min),0,1)*(o-a);h.fillStyle="#f4f4f4",h.beginPath(),h.moveTo(g,x+2),h.lineTo(g-8,x-16),h.lineTo(g+8,x-16),h.closePath(),h.fill()}),r.end()},r}function Ap(i){let n=new ke(512,72,.17,.024,{emissive:.9}),s=[{t:"PARK BRK",col:"#ffb020",on:(a,o)=>o.controls.parkingBrake},{t:"OIL PRESS",col:"#ff3b30",on:(a,o)=>!o.engineRunning},{t:"LOW FUEL",col:"#ffb020",on:(a,o)=>o.fuel.left+o.fuel.right<i.fuel.capacity*.15},{t:"STALL",col:"#ff3b30",on:a=>a.stall}],r="";return n.update=(a,o)=>{let c=s.map(u=>u.on(a,o)),l=c.join();if(l===r)return;r=l;let h=n.ctx;h.fillStyle="#0d0d0d",h.fillRect(0,0,512,72),s.forEach((u,d)=>{let f=6+d*126;h.fillStyle=c[d]?u.col:"#2a2a2a",h.fillRect(f,8,118,56),Ee(h,u.t,f+59,72/2+1,22,c[d]?"#111":"#5a5a5a")}),n.end()},n}var Pr={x:.125,y:.08,w:.07,h:.0525,W:128,H:96,row0:16,rowStep:32};function Cp(i){let t=Pr;return t.y+t.h/2-(t.row0+i*t.rowStep)/t.H*t.h}function Zv(i){let t=Pr,{W:e,H:n}=t,s=new ke(e,n,t.w,t.h),r=i.flaps.labels,a=i.flaps.positions;return s.update=(o,c)=>{let l=s.ctx;l.fillStyle="#2f3237",l.fillRect(0,0,e,n),r.forEach((d,f)=>{let p=t.row0+f*t.rowStep,x=c.flapIndex===f;x&&(l.fillStyle="#454a52",l.fillRect(2,p-13,e-30,26)),Ee(l,d,50,p,17,x?"#ffffff":"#9aa0a8")});let h=0;for(let d=0;d<a.length-1;d++)c.flapsDeg>=a[d]&&(h=d+Math.min(1,(c.flapsDeg-a[d])/(a[d+1]-a[d])));let u=t.row0+h*t.rowStep;l.fillStyle="#f39c12",l.beginPath(),l.moveTo(104,u),l.lineTo(122,u-9),l.lineTo(122,u+9),l.closePath(),l.fill(),s.end()},s}function Kv(){let e=new ke(256,320,.17,.2125,{emissive:.7}),n=e.ctx;n.fillStyle="#1b1c1f",n.fillRect(0,0,256,320);let s=(r,a,o,c)=>{n.fillStyle="#2a2c31",n.fillRect(6,r,244,a-6),n.fillStyle="#060807",n.fillRect(16,r+10,224,a-28),Ee(n,o,40,r+a-12,10,"#9aa"),c.forEach((l,h)=>Ee(n,l,256/2,r+26+h*22,19,"#41ff7a","normal",cs))};return s(4,70,"AUDIO",["COM1  MKR  PA"]),s(74,92,"COM 1",["122.800  121.500","NAV 110.50  114.10"]),s(166,70,"ADF",["ADF 0372"]),s(236,80,"XPDR",["7000   ALT"]),e.end(),e.update=()=>{},e}function Jv(){let e=new ke(256,96,.06,.0225,{emissive:.6}),n=0,s=0;return e.update=(r,a,o)=>{let c=r.hdg-n;c>180&&(c-=360),c<-180&&(c+=360),s+=(c*6-s*3.2)*o,n=(n+s*o+360)%360;let l=e.ctx;l.fillStyle="#e9e2cf",l.fillRect(0,0,256,96);let h=4;for(let u=-40;u<=40;u++){let d=Math.round(n)+u,f=(d%360+360)%360,p=256/2-(d-n)*h;if(f%5===0&&(l.fillStyle="#222",l.fillRect(p-1,0,2,f%10?14:22)),f%30===0){let x={0:"N",90:"E",180:"S",270:"W"}[f]||String(f/10);Ee(l,x,p,56,30,"#1a1a1a")}}l.fillStyle="#d0302a",l.fillRect(256/2-2,0,4,96),e.end()},e}function Ar(i,t){let s=new ke(512,352,.19,.1306,{emissive:.8}),r=9e3,a=0;return s.update=(o,c,l)=>{if(a+=l,a<.1)return;a=0;let h=s.ctx;h.fillStyle="#0a1a2c",h.fillRect(0,0,512,352);let u=512/2,d=352*.66,f=352*.62/r,p=f*(wi/t.width);h.save(),h.beginPath(),h.rect(0,34,512,286),h.clip(),h.translate(u,d),h.rotate(-o.track*Math.PI/180),h.translate(-(c.pos.x+Be)*f,-(c.pos.z+Be)*f),h.imageSmoothingEnabled=!0,h.drawImage(t,0,0,t.width*p,t.height*p);for(let M of i.airports){let v=(M.x+Be)*f,b=(M.z+Be)*f;h.save(),h.translate(v,b),h.rotate(o.track*Math.PI/180),h.strokeStyle="#ff4fd8",h.lineWidth=3,h.beginPath(),h.arc(0,0,10,0,Math.PI*2),h.stroke(),Ee(h,M.id,0,-22,20,"#ff9bea"),h.restore()}h.restore(),h.strokeStyle="rgba(255,255,255,0.35)",h.lineWidth=1.5,h.beginPath(),h.arc(u,d,r/2*f,Math.PI,2*Math.PI),h.stroke(),Ee(h,`${(r/2/1852).toFixed(1)}NM`,u+r/2*f-30,d-10,14,"#ccc","normal"),h.fillStyle="#fff",h.beginPath(),h.moveTo(u,d-16),h.lineTo(u-11,d+10),h.lineTo(u,d+4),h.lineTo(u+11,d+10),h.closePath(),h.fill(),h.fillStyle="#000",h.fillRect(0,0,512,34),h.fillRect(0,320,512,32);let x=(M,v,b,w="#fff",_="left")=>{h.fillStyle=w,h.font=`bold 20px ${cs}`,h.textAlign=_,h.textBaseline="middle",h.fillText(M,v,b)};x(`GS ${String(Math.round(o.gs)).padStart(3)}KT`,8,17,"#41ff7a"),x(`TRK ${String(Math.round(o.track)%360).padStart(3,"0")}\xB0`,512/2,17,"#41ff7a","center"),x(`${String(Math.round(o.altFt)).padStart(5)}FT`,504,17,"#41ff7a","right");let g=i.nearestAirport(c.pos.x,c.pos.z),m=g.airport,y=Math.atan2(m.x-c.pos.x,-(m.z-c.pos.z))*180/Math.PI;y<0&&(y+=360),x(`NRST ${m.id} ${(g.dist/1852).toFixed(1)}NM ${String(Math.round(y)%360).padStart(3,"0")}\xB0`,8,336,"#ff9bea"),x(`ELEV ${Math.round(m.elev*3.281)}`,504,336,"#ccc","right"),s.end()},s}function Rp(i,t,e){let n=t.split(" "),s=[],r="";for(let a of n){let o=r?r+" "+a:a;i.measureText(o).width>e&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function Qv(){let e=new ke(768,540,.22,.1547,{emissive:.95});e.page={header:"",title:"",body:"",footer:"",progress:null,accent:"#3aa0ff"},e.flash=null,e.dirty=!0;let n=0;return e.setPage=s=>{e.page={...e.page,...s},e.dirty=!0},e.showFlash=(s,r=3,a="#ffd34d")=>{e.flash={text:s,until:performance.now()+r*1e3,color:a},e.dirty=!0},e.update=(s,r,a)=>{if(n+=a,e.flash&&performance.now()>e.flash.until&&(e.flash=null,e.dirty=!0),!e.dirty&&n<.5)return;n=0,e.dirty=!1;let o=e.ctx,c=e.page;o.fillStyle="#f4f6f8",o.fillRect(0,0,768,540),o.fillStyle=c.accent,o.fillRect(0,0,768,64),o.fillStyle="#fff",o.font=`bold 30px ${Os}`,o.textAlign="left",o.textBaseline="middle",o.fillText(c.header,22,33),c.progress&&(o.textAlign="right",o.fillText(c.progress,746,33)),o.fillStyle="#1c2733",o.font=`bold 46px ${Os}`,o.textAlign="left",o.textBaseline="top";let l=80;for(let h of Rp(o,c.title,728))o.fillText(h,20,l),l+=52;o.fillStyle="#22303e",o.font=`600 39px ${Os}`,l+=6;for(let h of String(c.body).split(`
`))for(let u of Rp(o,h,728))l<440&&o.fillText(u,20,l),l+=46;c.footer&&(o.fillStyle="#e3e8ee",o.fillRect(0,478,768,62),o.fillStyle="#4b5b6b",o.font=`28px ${Os}`,o.textBaseline="middle",o.fillText(c.footer,22,509)),e.flash&&(o.fillStyle=e.flash.color,o.fillRect(0,390,768,88),o.fillStyle="#111",o.font=`bold 38px ${Os}`,o.textAlign="center",o.textBaseline="middle",o.fillText(e.flash.text,768/2,434,738)),e.end()},e}var gc=class{constructor(t,e,n,s){this.spec=t,this.list=[],this.cp=e.cockpit,t.panel==="cub"?this.layoutCub(t,n,s):t.panel==="jet"?xp(this,t,n,s):t.panel==="airbus"?Sp(this,t,n,s):this.layoutC172(t,n,s)}placeRound(t,e,n,s,r=pc){t.mesh.scale.setScalar(2*s/t.meshW),t.mesh.position.set(e,n,r+.002),this.cp.add(t.mesh);let a=new Gt(new Ma(s+.001,.0055,6,28),new de({color:"#1a1b1d"}));return a.position.set(e,n,r+.005),this.cp.add(a),this.list.push(t),t}placeRect(t,e,n,s,r,a=pc,o=!0){if(t.mesh.scale.set(s/t.meshW,r/t.meshH,1),t.mesh.position.set(e,n,a+.01),this.cp.add(t.mesh),o){let c=new Gt(new me(s+.012,r+.012,.016),new de({color:"#1a1b1d"}));c.position.set(e,n,a),this.cp.add(c)}return this.list.push(t),t}placeCompass(t,e,n){let s=new Gt(new me(.075,.05,.06),new de({color:"#1c1c1c"}));s.position.set(t,e,n-.03),this.cp.add(s);let r=Jv();r.mesh.position.set(t,e,n+.0015),this.cp.add(r.mesh),this.list.push(r)}placeEfb(t,e,n=1){this.efb=Qv();let s=new mt;s.position.set(...t),s.rotation.set(e[0],e[1],0,"YXZ"),s.scale.setScalar(n),this.cp.add(s);let r=new Gt(new me(.236,.168,.01),new de({color:"#2b2e33"}));r.position.z=-.0055,s.add(r),this.efb.mesh.position.z=5e-4,s.add(this.efb.mesh);let a=new Gt(new Ft(.008,.008,.06,6).rotateX(Math.PI/2),new de({color:"#555"}));a.position.set(0,.03,-.04),s.add(a),this.list.push(this.efb)}layoutC172(t,e,n){let s=this.cp,r=t.vspeeds;this.placeRound(bp(r,t.asi),-.42,.245,.043),this.placeRound(qv(),-.3,.245,.043),this.placeRound(Ep(),-.18,.245,.043),this.placeRound($v(),-.42,.135,.043),this.placeRound(Yv(),-.3,.135,.043),this.placeRound(Xv(),-.18,.135,.043),this.placeRound(wp(t.engine.tach),-.065,.245,.038),this.placeRect(Tp(!0),-.065,.135,.09,.08),this.placeRect(Ap(t),-.3,.314,.17,.024),this.gps=this.placeRect(Ar(e,n),.125,.205,.19,.1306),this.placeRect(Kv(),.385,.19,.17,.2125),this.placeRect(Zv(t),Pr.x,Pr.y,Pr.w,Pr.h);let a=new de({color:"#d8d8d8"}),o=new de({color:"#c0392b"});for(let l=0;l<7;l++){let h=new Gt(new me(.016,.03,.014),l<2?o:a);h.position.set(-.52+l*.026,.02,pc+.006),s.add(h)}let c=new Gt(new Ft(.016,.016,.012,12).rotateX(Math.PI/2),new de({color:"#888"}));c.position.set(-.5,-.05,pc+.006),s.add(c),this.placeCompass(0,.405,-.49),this.placeEfb([-.4,.462,-.43],[-.22,.32])}layoutCub(t,e,n){let s=this.cp,r=-.45,a=t.vspeeds;this.placeRound(bp(a,t.asi),-.18,.255,.035,r),this.placeRound(Ep(),-.06,.255,.035,r),this.placeRound(wp(t.engine.tach),.06,.255,.035,r),this.placeRect(Tp(!1),.19,.255,.08,.0388,r),this.placeRect(Ap(t),0,.178,.17,.024,r);let o=new Gt(new Ft(.013,.013,.012,12).rotateX(Math.PI/2),new de({color:"#888"}));o.position.set(-.25,.18,r+.006),s.add(o);let c=new Gt(new Ft(.009,.009,.02,10).rotateX(Math.PI/2),new de({color:"#d8d8d8"}));c.position.set(.25,.18,r+.01),s.add(c),this.placeCompass(0,.383,-.47);let l=new mt;l.position.set(.2,.42,-.5),l.rotation.set(-.13,-.29,0,"YXZ"),s.add(l);let h=Ar(e,n);h.mesh.scale.setScalar(.55),h.mesh.position.z=5e-4,l.add(h.mesh);let u=new Gt(new me(.118,.085,.024),new de({color:"#2a2c30"}));u.position.z=-.0125,l.add(u);let d=new Gt(new Ft(.007,.007,.07,6),new de({color:"#333"}));d.position.set(0,-.06,-.02),l.add(d),this.list.push(h),this.gps=h,this.placeEfb([-.24,.63,-.5],[.15,.36],.8)}update(t,e){let n=t.state;for(let s of this.list)s.update(n,t,e)}};var Tu=new Map;function us(i){return Tu.has(i)||Tu.set(i,new de({color:i,flatShading:!0})),Tu.get(i)}var ne=new de({color:"#ffffff",vertexColors:!0,flatShading:!0});function _t(i,t,e,n=0,s=0,r=0,a=0,o=0,c=0){let l=new Gt(t,typeof e=="string"?us(e):e);return l.position.set(n,s,r),l.rotation.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function at(i,t,e,n,s,r,a,o,c=0,l=0,h=0){return _t(i,new me(t,e,n),s,r,a,o,c,l,h)}function Me(i,t,e,n,s,r){let{matrix:a,len:o}=sp(new C(...t),new C(...e)),c=new Gt(new me(n,o,s),typeof r=="string"?us(r):r);return c.applyMatrix4(a),c.castShadow=c.receiveShadow=!0,i.add(c),c}function Dr(i,t){let e=[[i.x0,i.y0,i.z],[i.x1,i.y0,i.z],[i.x1,i.y1,i.z],[i.x0,i.y1,i.z],[t.x0,t.y0,t.z],[t.x1,t.y0,t.z],[t.x1,t.y1,t.z],[t.x0,t.y1,t.z]],n=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]],s=[];for(let[a,o,c,l]of n)s.push(...e[a],...e[o],...e[c],...e[a],...e[c],...e[l]);let r=new Ge;return r.setAttribute("position",new ue(s,3)),r.computeVertexNormals(),r}function Dn(i,t,e=[]){let n=a=>a.map(([o,c])=>new yt(-o,c)),s=new ur(n(i));for(let a of e)s.holes.push(new Es(n(a)));let r=new ya(s,{depth:t,bevelEnabled:!1});return r.rotateY(Math.PI/2),r}var Ri=[new C,new C,new C],Pp=new C,Ip=new C,Au=new C,Lp=new C,Dp=new C;function jv(i){let t=new C;for(let e of i)t.x+=e[0],t.y+=e[1],t.z+=e[2];return t.divideScalar(i.length)}function Ru(i,t,e,n,s){Ri[0].set(...t),Ri[1].set(...e),Ri[2].set(...n),Pp.subVectors(Ri[1],Ri[0]),Ip.subVectors(Ri[2],Ri[0]),Au.crossVectors(Pp,Ip),!(Au.lengthSq()<1e-14)&&(Lp.copy(Ri[0]).add(Ri[1]).add(Ri[2]).divideScalar(3),Au.dot(Lp.sub(s))<0?i.push(...t,...n,...e):i.push(...t,...e,...n))}function ds(i,{closed:t=!0,capStart:e=!1,capEnd:n=!1}={}){let s=[],r=i.map(jv);for(let c=0;c<i.length-1;c++){let l=i[c],h=i[c+1],u=r[c],d=r[c+1],f=l.length,p=t?f:f-1;for(let x=0;x<p;x++){let g=(x+1)%f;Ru(s,l[x],l[g],h[g],Dp.copy(u).multiplyScalar(2/3).addScaledVector(d,1/3)),Ru(s,l[x],h[g],h[x],Dp.copy(u).multiplyScalar(1/3).addScaledVector(d,2/3))}}let a=(c,l,h)=>{let u=l.clone().addScaledVector(h.clone().sub(l),.5),d=[l.x,l.y,l.z];for(let f=0;f<c.length;f++){let p=(f+1)%c.length;if(!t&&p===0)break;Ru(s,d,c[f],c[p],u)}};e&&a(i[0],r[0],r[1]),n&&a(i[i.length-1],r[i.length-1],r[i.length-2]);let o=new Ge;return o.setAttribute("position",new ue(s,3)),o.computeVertexNormals(),o}function xc(i,t){let e=i.map(([s,r])=>[s,r,t]),n=i.slice(1,-1).reverse().map(([s,r])=>[-s,r,t]);return e.concat(n)}function Np(i,t){let e=i.map(([s,r])=>[-s,r,t]),n=i.slice(0,-1).reverse().map(([s,r])=>[s,r,t]);return e.concat(n)}var t1=[[0,0],[.4,.5],[1,0],[.4,-.5]],ks=[[0,.5],[1,0],[0,-.5]];function Nn(i,t,e,n=t1,s=[!0,!0]){let r=a=>n.map(([o,c])=>i(a.s,a.le+(a.te-a.le)*o,c*a.t));return ds([r(t),r(e)],{capStart:s[0],capEnd:s[1]})}function fs(i,t,e,n,s){let r=new C(...n),a=new C(...s),o=new mt;o.position.copy(r),o.quaternion.setFromUnitVectors(new C(1,0,0),a.clone().sub(r).normalize()),i.add(o);let c=new mt;o.add(c),t.translate(-r.x,-r.y,-r.z),t.applyQuaternion(o.quaternion.clone().invert());let l=new Gt(t,e);return l.castShadow=l.receiveShadow=!0,c.add(l),c}function ii(i,t,e,n,s,r,a,o,c=10){let l=new mt;return l.position.set(n,s,r),i.add(l),_t(l,new Ft(t,t,e,c).rotateZ(Math.PI/2),a),_t(l,new Ft(t*.45,t*.45,e+.01,8).rotateZ(Math.PI/2),o),at(l,e+.024,t*1.5,t*.22,o,0,0,0),l}function yc(i){let t=i.pilot||{},e=t.suit||"#3f6fa8",n="#e0b48f",s=t.helmet||"#3a2a20",r=new mt;r.position.set(...i.eye);let a=new mt;if(a.position.set(0,-.06,.06),r.add(a),_t(a,new jn(.105,1),n,0,.04,0),_t(a,new jn(.118,1).translate(0,.07,.03).scale(1,.85,1),s),t.visor)_t(a,new me(.17,.07,.06),t.visor,0,.06,-.09);else for(let o of[-1,1])_t(a,new Ft(.05,.05,.05,8).rotateZ(Math.PI/2),"#1d1d1d",o*.11,.03,.01);at(r,.08,.1,.08,n,0,-.17,.08),at(r,.38,.5,.24,e,0,-.45,.14);for(let o of[-1,1])at(r,.14,.14,.44,e,o*.1,-.72,-.1),at(r,.12,.4,.12,e,o*.1,-.92,-.32),at(r,.12,.08,.2,"#2a2a2a",o*.1,-1.1,-.36),Me(r,[o*.22,-.28,.12],[o*.24,-.52,-.08],.09,.09,e),Me(r,[o*.24,-.52,-.08],[o*.15,-.48,-.34],.08,.08,e),_t(r,new jn(.045,0),t.gloves||n,o*.14,-.48,-.37);return r.userData.head=a,r.visible=!1,r}var Fp={};function e1(i){return Fp[i]||(Fp[i]=new Ze({color:i,fog:!1}))}function Up(i,t,e){let n=i.lights;if(!n)return()=>{};let s=new va(.055,0),r=(l,h,u=t,d=1)=>{let f=new Gt(s,e1(h));return f.position.set(...l),f.scale.setScalar(d),u.add(f),f};r(n.left,"#ff2a2a"),r(n.right,"#2aff5a"),n.tail&&r(n.tail,"#ffffff",n.tailOnRudder?e.rudder:t);let a=[];if(n.strobes!==!1)for(let l of[n.left,n.right])a.push(r([l[0],l[1],l[2]+.12],"#ffffff",t,.9));let o=n.beacon?r(n.beacon,"#ff3020",t,1.2):null,c=0;for(let l of a)l.visible=!1;return l=>{c+=l;let h=c%1.1,u=h<.06||h>.16&&h<.22;for(let d of a)d.visible=u;o&&(o.visible=c%1.4<.35)}}var Cu=1/240,Zn=Math.PI/180,Op=new se,Wi=new C,Bp=new C,Pu=new C,vc=new C,n1={};function Iu(i,t,e,n){let s=t-i,r=e*n;return Math.abs(s)<=r?t:i+Math.sign(s)*r}var Mc=class{constructor(t,e,n,s){this.spec=n,this.world=e;let{root:r,parts:a}=n.build({interior:!0});this.model=r,this.parts=a,t.add(r),this.fm=new uc(n,e),this.panel=new gc(n,a,e,s),this.head=new Ce,this.head.position.set(...n.eye),this.head.rotation.order="YXZ",r.add(this.head),this.look={yaw:0,pitch:-9*Zn},this.acc=0,this.shake=0,this.headOffset=new C,this.propAngle=0,this.input={elevator:0,aileron:0,rudder:0},this.view="cockpit",this.chase={yaw:0,pitch:10*Zn,dist:1,q:new We,ready:!1},this.pilot=yc(n),r.add(this.pilot),this.updateLights=Up(n,r,a)}setView(t){this.view=t,this.pilot.visible=t==="chase",this.panel.hudMesh&&(this.panel.hudMesh.visible=t!=="chase"),this.chase.ready=!1}dispose(t){t.remove(this.model),this.model.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;n&&n.map&&n.map.dispose()})}resetView(){this.look.yaw=0,this.look.pitch=-9*Zn,this.wheelZoom=0,this.chase.yaw=0,this.chase.pitch=10*Zn,this.chase.dist=1}handleInput(t,e,n){let s=this.fm,r=s.controls,a=n.controlSens||1,o=(x,g)=>(t.key(x)?1:0)-(t.key(g)?1:0),c=o("KeyS","KeyW"),l=o("KeyD","KeyA"),h=o("KeyE","KeyQ"),u=(x,g,m,y)=>Iu(x,g,(g===0||Math.sign(g)!==Math.sign(x)?y:m)*a,e);this.input.elevator=u(this.input.elevator,c,s.maneuver?3:1,s.maneuver?8:3),this.input.aileron=u(this.input.aileron,l,s.maneuver?4:2.2,s.maneuver?8:3.5),this.input.rudder=u(this.input.rudder,h,s.maneuver?4:2,s.maneuver?8:3);let d=s.state.iasKt||0,f=s.spec.fbw&&s.assist||s.maneuver?1:1-.4*Pt((d-70)/60,0,1),p=this.input.elevator;r.elevator=(.35*p+.65*p*Math.abs(p))*f,r.aileron=this.input.aileron*f,r.rudder=this.input.rudder,t.key("Space")&&(r.throttle=Math.min(1,r.throttle+.5*e)),t.shift()&&(r.throttle=Math.max(0,r.throttle-.5*e)),t.key("ArrowUp")&&(r.trim=Math.max(-.5,r.trim-.18*e)),t.key("ArrowDown")&&(r.trim=Math.min(.5,r.trim+.18*e)),r.brake=t.key("KeyB")?1:0}stepPhysics(t){this.acc+=t;let e=0;for(;this.acc>=Cu&&e<16;)this.fm.step(Cu),this.acc-=Cu,e++;e>=16&&(this.acc=0),this.fm.updateState(t)}updateVisuals(t,e,n,s,r,a=!0){let o=this.fm,c=this.parts,l=o.controls;if(this.model.position.copy(o.pos),this.model.quaternion.copy(o.quat),c.aileronL.rotation.x=l.aileron*.35,c.aileronR.rotation.x=-l.aileron*.35,c.flapL){let m=o.flapsDeg*Zn;c.flapL.rotation.x=m,c.flapR.rotation.x=m}if(c.elevator.rotation.x=-Pt(l.elevator+l.trim*.4,-1,1)*.4,c.rudder.rotation.y=l.rudder*.4,c.tailWheel&&(c.tailWheel.rotation.y=l.rudder*.4),c.animate&&c.animate(o,l,t),c.wheels)for(let m of c.wheels){let y=o.wheels.find(M=>M.name===m.name);y&&(m.y0===void 0&&(m.y0=m.group.position.y),y.contact||(y.spin*=Math.max(0,1-t*.6)),m.group.rotation.x-=y.spin/m.r*t,m.group.position.y=m.y0+Math.min(y.compression||0,.18))}if(this.updateLights(t),this.pilot.visible){let m=this.pilot.userData.head;m.rotation.y=Iu(m.rotation.y,-l.aileron*.35-l.rudder*.2,1.5,t),m.rotation.x=Iu(m.rotation.x,l.elevator*.12,1,t)}if(c.prop){this.propAngle+=o.rpm/60*Math.PI*2*t*(o.rpm>900?.137:1),c.prop.rotation.z=this.propAngle;let m=Pt((o.rpm-500)/900,0,1);c.propDisc.material.opacity=m*(this.view==="chase"?.3:.035),c.prop.visible=m<.6}if(this.view==="chase"){this.updateChase(t,e,n,s,r,a);return}if(a&&e.parent!==this.head&&(this.head.add(e),e.position.set(0,0,0),e.quaternion.identity()),n){let[m,y,M]=n.takeMouse(),v=.0022*(s.mouseSens||1)*(r?.5:1);this.look.yaw=Pt(this.look.yaw-m*v,-160*Zn,160*Zn),this.look.pitch=Pt(this.look.pitch-y*v*(s.invertY?-1:1),-75*Zn,70*Zn),this.wheelZoom=Pt((this.wheelZoom||0)-M*.1,0,1),n.key("ArrowLeft")&&(this.look.yaw=Math.min(160*Zn,this.look.yaw+1.6*t)),n.key("ArrowRight")&&(this.look.yaw=Math.max(-160*Zn,this.look.yaw-1.6*t))}let h=o.state,u=(h.gLoad||1)-1,d=h.onGround?Math.min(1,h.groundSpeedMs/25)*(h.surface==="asphalt"?.25:1):0,f=performance.now()*.001,p=6e-4*(o.rpm/2700)+d*.004+this.shake*.03;this.headOffset.set(Math.sin(f*47)*p,Pt(-u*.012,-.03,.03)+Math.sin(f*61+1)*p,0),this.shake=Math.max(0,this.shake-t*.6),this.head.position.set(this.spec.eye[0]+this.headOffset.x,this.spec.eye[1]+this.headOffset.y,this.spec.eye[2]),this.head.rotation.set(this.look.pitch,this.look.yaw,0);let x=s.fov||62,g=r?x*.45:x*(1-(this.wheelZoom||0)*.5);Math.abs(e.fov-g)>.05&&(e.fov+=(g-e.fov)*Math.min(1,t*10),e.updateProjectionMatrix()),this.panel.update(o,t)}updateChase(t,e,n,s,r,a){let o=this.fm,c=this.chase;if(n){let[m,y,M]=n.takeMouse(),v=.0028*(s.mouseSens||1);c.yaw-=m*v,c.yaw=Math.atan2(Math.sin(c.yaw),Math.cos(c.yaw)),c.pitch=Pt(c.pitch+y*v*(s.invertY?-1:1),-60*Zn,80*Zn),c.dist=Pt(c.dist*(1+M*.12),.45,3.5),n.key("ArrowLeft")&&(c.yaw+=1.6*t),n.key("ArrowRight")&&(c.yaw-=1.6*t)}if(!a)return;e.parent!==this.model.parent&&this.model.parent.add(e),c.ready?c.q.slerp(o.quat,1-Math.exp(-t*3.5)):(c.q.copy(o.quat),c.ready=!0);let l=Math.max((this.spec.chaseDist||14)*c.dist,this.spec.aero.b*.85);vc.set(Math.sin(c.yaw)*Math.cos(c.pitch),Math.sin(c.pitch),Math.cos(c.yaw)*Math.cos(c.pitch)).multiplyScalar(l),vc.y+=l*.08,vc.applyQuaternion(c.q),Wi.copy(o.pos).add(vc),Bp.set(0,l*.08,0).applyQuaternion(c.q).add(o.pos);let h=this.world.groundAt(Wi.x,Wi.z,n1).h+1.2;Wi.y<h&&(Wi.y=h),Pu.set(0,1,0).applyQuaternion(c.q),Pu.lerp(Ce.DEFAULT_UP,.35).normalize();let u=o.state,d=u.onGround?Math.min(1,u.groundSpeedMs/25)*(u.surface==="asphalt"?.25:1):0,f=performance.now()*.001,p=d*.03+this.shake*.15;this.shake=Math.max(0,this.shake-t*.6),Wi.x+=Math.sin(f*37)*p,Wi.y+=Math.sin(f*53+1)*p,e.position.copy(Wi),Op.lookAt(Wi,Bp,Pu),e.quaternion.setFromRotationMatrix(Op);let x=s.fov||62,g=r?x*.45:x;Math.abs(e.fov-g)>.05&&(e.fov+=(g-e.fov)*Math.min(1,t*10),e.updateProjectionMatrix()),this.panel.update(o,t)}};var Hs=Math.PI/180,kp={id:"c172",name:"Cessna 172 Skyhawk",build:i=>Hp(i),panel:"c172",mass:1050,inertia:[1825,2667,1285],maneuver:{q:60*Hs,p:160*Hs,r:80*Hs,authority:1.4,minAcc:3},eye:[-.27,.62,.32],chaseDist:13,lights:{left:[-5.5,.98,.3],right:[5.5,.98,.3],tail:[0,.34,.44],tailOnRudder:!0,beacon:[0,2,5.2]},aero:{S:16.2,b:11,c:1.49,CL0:.28,CLa:4.9,CLflap:.72,alphaStall:15.5*Hs,alphaStallNeg:12*Hs,flapStallReduce:2*Hs,CD0:.031,CDflap:.07,k:.054,CDgear:0,CYb:-.45,CYdr:.1,Clb:-.09,Clda:.042,Clp:-.47,Clr:.1,Cm0:.035,Cma:-.95,Cmde:.3,Cmq:-14,Cmflap:-.115,Cnb:.1,Cnda:0,Cndr:.016,Cnr:-.12,Cnp:-.01,stallWingDrop:.012,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2},engine:{maxPower:112e3,idleRpm:650,staticRpm:2300,maxRpm:2750,rpmPerMs:7,staticThrustPerWatt:.022,propEfficiency:.8,windmillDrag:3,slipstream:.12,pFactor:.04},fuel:{capacity:53},flaps:{positions:[0,10,30],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:6},gear:{retractable:!1,restHeight:1.18,maxImpact:4.3,maxCompression:.4,wheels:[{name:"nose",pos:[0,-1.25,-1.75],k:32e3,c:3200,steer:12*Hs,brake:!1},{name:"left",main:!0,pos:[-1.25,-1.25,.45],k:56e3,c:5600,brake:!0},{name:"right",main:!0,pos:[1.25,-1.25,.45],k:56e3,c:5600,brake:!0}]},crashPoints:[{pos:[-5.45,.98,.3],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[5.45,.98,.3],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[0,-1.1,-2.3],label:"Propeller hat den Boden ber\xFChrt"},{pos:[0,-.62,-1.1],label:"Bauchlandung"},{pos:[0,-.62,.9],label:"Bauchlandung"},{pos:[0,.05,4.9],label:"Heck aufgesetzt",skid:!0}],vspeeds:{vs0:40,vs1:48,vr:55,vx:62,vy:74,vfe:85,vno:129,vne:163}},It={white:"#f4f3ee",stripe:"#c4473a",stripe2:"#2f5d8a",interior:"#cdc4b3",interiorDark:"#8f8778",panel:"#3a3d43",glare:"#24262a",seat:"#56707e",carpet:"#4d4946",metal:"#a9aeb4",tire:"#222222",prop:"#2b2b2b",chrome:"#c9cdd2",black:"#151515",red:"#c0392b"};function Hp({interior:i=!0,livery:t=0}={}){let e=new mt;e.name="c172";let n={},s=[It.stripe,"#2f6db0","#2e8b57","#d38a1c"][t%4],r=[[-.62,-.55],[1.3,-.55],[1.3,.9],[-.1,.9],[-.62,.38]],a=[[-.36,.14],[.6,.14],[.6,.8],[-.06,.8],[-.36,.5]],o=[[.72,.14],[1.18,.14],[1.18,.76],[.72,.8]];for(let b of[-1,1]){let w=Dn(r,.04,[a,o]);w.translate(b<0?-.6:.56,0,0);let _=b<0?1:-1,S=Ae(w,P=>P.x*_>.5?It.interior:P.x*_<-.5?It.white:It.interiorDark);_t(e,S,ne),at(e,.01,.09,1.92,s,b*.605,-.02,.34),at(e,.01,.025,1.92,It.stripe2,b*.605,-.1,.34),i&&(at(e,.07,.05,.5,It.interiorDark,b*.53,.06,.35),at(e,.03,.02,.12,It.chrome,b*.545,.2,.02))}_t(e,Ae(new me(1.16,.17,1.92).translate(0,-.535,.34),b=>b.y>.5?It.carpet:It.white),ne),_t(e,Ae(new me(1.24,.06,1.36).translate(0,.89,.62),b=>b.y<-.5?It.interior:It.white),ne),at(e,1.24,.05,.08,It.white,0,.885,-.1);for(let b of[-1,1])Me(e,[b*.588,.36,-.63],[b*.588,.9,-.09],.046,.04,It.interior);let c=Dr({z:-.62,x0:-.58,x1:.58,y0:-.6,y1:.37},{z:-2.2,x0:-.34,x1:.34,y0:-.42,y1:.12});_t(e,Ae(c,b=>b.z>.9?It.interiorDark:It.white),ne),at(e,.18,.08,.05,It.black,-.16,-.32,-2.215),at(e,.18,.08,.05,It.black,.16,-.32,-2.215),_t(e,new Ft(.03,.03,.25,6),It.metal,.2,-.47,-1.6,0,0,0);let l=new mt;l.position.set(0,-.15,-2.27),e.add(l),_t(l,new on(.17,.32,8).rotateX(-Math.PI/2),It.white,0,0,-.16);let h=new mt;l.add(h);for(let b of[-1,1]){let w=_t(h,new me(.1,.82,.025),It.prop,0,b*.52,-.05,0,b*.25,0);_t(h,new me(.104,.1,.027),It.red,0,b*.88,-.05,0,b*.25,0)}n.prop=h;let u=new Ze({color:"#202020",transparent:!0,opacity:0,depthWrite:!1,side:$e}),d=new Gt(new Hi(.17,.95,32,1),u);d.position.z=-.06,d.renderOrder=10,d.userData.noBake=!0,l.add(d),n.propDisc=d;let f=Dr({z:5,x0:-.09,x1:.09,y0:.08,y1:.42},{z:1.3,x0:-.6,x1:.6,y0:-.62,y1:.92});_t(e,Ae(f,b=>b.z<-.9?It.interiorDark:It.white),ne),at(e,.008,.07,2.5,s,-.426,.06,2.6,-.06,.137,0),at(e,.008,.07,2.5,s,.426,.06,2.6,-.06,-.137,0),_t(e,In(Dn([[3.9,.4],[5,.4],[5,1.95],[4.72,1.95]],.07).translate(-.035,0,0),It.white),ne);let p=new mt;p.position.set(0,0,5),e.add(p),_t(p,In(Dn([[0,.2],[.42,.32],[.36,1.95],[0,1.95]],.06).translate(-.03,0,0),s),ne),n.rudder=p,at(e,3.4,.06,.62,It.white,0,.3,4.64);let x=new mt;x.position.set(0,.3,4.95),e.add(x),at(x,3.3,.045,.36,It.white,0,0,.18),n.elevator=x;let m=Dn([[-.47,.99],[-.4,1.04],[-.2,1.08],[.3,1.075],[.72,1.02],[.72,.945],[.2,.932],[-.3,.932],[-.44,.95]],11).translate(-5.5,0,0);_t(e,In(m,It.white),ne);for(let b of[-1,1])at(e,.1,.18,1.22,s,b*5.53,1,.13);let y=[[0,1.02-.98],[.34,.978-.98],[0,.945-.98]],M=(b,w,_)=>{let S=new mt;return S.position.set(0,.98,.72),_t(S,In(Dn(y,w-b).translate(b,0,0),_),ne),e.add(S),S};n.flapL=M(-2.95,-.63,It.white),n.flapR=M(.63,2.95,It.white),n.aileronL=M(-5.3,-2.97,It.white),n.aileronR=M(2.97,5.3,It.white);for(let b of[-1,1])Me(e,[b*.63,-.42,.28],[b*2.6,.935,.12],.035,.1,It.white);at(e,.08,.02,.06,It.metal,-.9,1.085,-.05),at(e,.08,.02,.06,It.metal,.9,1.085,-.05);for(let b of[-1,1])Me(e,[b*.5,-.6,.45],[b*1.2,-1,.45],.05,.09,It.metal),n.wheels=n.wheels||[],n.wheels.push({name:b<0?"left":"right",r:.25,group:ii(e,.25,.14,b*1.25,-1,.45,It.tire,It.metal)}),_t(e,new ci(1,8,5),(s===It.stripe,It.white),b*1.25,-.93,.42).scale.set(.12,.2,.55);return _t(e,new Ft(.04,.04,.6,6),It.chrome,0,-.78,-1.75),n.wheels.push({name:"nose",r:.2,group:ii(e,.2,.12,0,-1.05,-1.75,It.tire,It.metal)}),_t(e,new ci(1,8,5),It.white,0,-.98,-1.77).scale.set(.1,.17,.42),i&&i1(e,n),e.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),{root:e,parts:n}}function i1(i,t){let e=new mt;e.name="cockpit",e.userData.noBake=!0,i.add(e),at(e,1.11,.455,.12,It.panel,0,.1075,-.46),at(e,1.11,.043,.245,It.glare,0,.3565,-.4925),at(e,.14,.33,.24,It.panel,0,-.285,-.4);for(let c of[-.27,.27])at(e,.46,.1,.5,It.seat,c,-.2,.42),at(e,.46,.7,.1,It.seat,c,.17,.72,.18,0,0),at(e,.3,.16,.08,It.seat,c,.6,.8,.18,0,0),at(e,.3,.26,.4,It.interiorDark,c,-.37,.42);at(e,1,.12,.4,It.seat,0,-.22,1.08),at(e,1,.6,.09,It.seat,0,.12,1.22,.1,0,0);for(let c of[-.28,.28])at(e,.32,.012,.15,It.interiorDark,c,.852,-.02,.25,0,0);let n=new Gt(new ln(1.2,.74),new Ze({color:"#cfe8ff",transparent:!0,opacity:.06,depthWrite:!1,side:$e}));n.position.set(0,.635,-.36),n.rotation.x=Math.PI/4-.01,n.renderOrder=5,e.add(n),t.yokes=[];for(let c of[-.27,.27]){let l=new mt;l.position.set(c,.03,-.22),e.add(l),_t(l,new Ft(.016,.016,.36,8).rotateX(Math.PI/2),It.chrome,0,0,-.18);let h=new mt;l.add(h),at(h,.08,.05,.04,It.black,0,0,0),at(h,.3,.028,.035,It.black,0,-.01,.005);for(let u of[-1,1])at(h,.034,.12,.04,It.black,u*.15,.04,.005,0,0,-u*.12);at(h,.05,.03,.005,It.chrome,0,.005,.0225),t.yokes.push({group:l,head:h})}let s=new mt;s.position.set(-.03,-.04,-.4),e.add(s),_t(s,new Ft(.005,.005,.1,6).rotateX(Math.PI/2),It.chrome,0,0,0),_t(s,new Ft(.02,.02,.028,10).rotateX(Math.PI/2),It.black,0,0,.05),t.throttle=s;let r=new mt;r.position.set(.06,-.04,-.4),e.add(r),_t(r,new Ft(.005,.005,.03,6).rotateX(Math.PI/2),It.chrome,0,0,0),_t(r,new Ft(.017,.017,.024,10).rotateX(Math.PI/2),It.red,0,0,.022);let a=new mt;a.position.set(.018,.0975,-.395),e.add(a),at(a,.012,.012,.04,It.chrome,0,0,.02),at(a,.045,.022,.016,"#f0f0f0",0,0,.045),t.flapLever=a;let o=new mt;o.position.set(-.08,-.25,-.33),e.add(o),_t(o,new Ft(.075,.075,.018,14).rotateZ(Math.PI/2),It.black,0,0,0),at(o,.02,.012,.012,"#f0f0f0",0,.07,0),t.trimWheel=o,t.pedals=[];for(let[c,l]of[[-.37,-1],[-.17,1],[.17,-1],[.37,1]]){let h=new mt;h.position.set(c,-.36,-.56),e.add(h),at(h,.08,.13,.02,It.metal,0,0,0,-.5,0,0),_t(h,new Ft(.008,.008,.12,6),It.metal,0,-.08,-.03,.4,0,0),t.pedals.push({group:h,side:l,z0:-.56})}at(e,.1,.01,.1,It.black,0,-.445,-.18),at(e,.02,.02,.08,It.red,0,-.43,-.18),t.cockpit=e,t.animate=(c,l)=>{for(let h of t.yokes)h.group.position.z=-.22+l.elevator*.06,h.head.rotation.z=-l.aileron*.7;t.throttle.position.z=-.44+(1-l.throttle)*.06;for(let h of t.pedals)h.group.position.z=h.z0-l.rudder*h.side*.04;t.flapLever.position.y=Cp(c.flapIndex),t.trimWheel.rotation.x=l.trim*8}}function zp(i=0){let{root:t,parts:e}=Hp({interior:!1,livery:i});return e.propDisc.visible=!1,t}var Nr=Math.PI/180,Gp={id:"cub",name:"Piper J-3 Cub",build:i=>Vp(i),panel:"cub",mass:500,inertia:[950,1450,820],maneuver:{q:70*Nr,p:180*Nr,r:90*Nr,authority:1.4,minAcc:3.5},eye:[0,.5,.14],chaseDist:12,pilot:{suit:"#8a5a3a",helmet:"#5a3e26"},lights:{left:[-5.52,.985,.35],right:[5.52,.985,.35],tail:[0,.7,.43],tailOnRudder:!0,strobes:!1},aero:{S:16.6,b:10.74,c:1.6,CL0:.32,CLa:4.6,CLflap:0,alphaStall:15*Nr,alphaStallNeg:12*Nr,flapStallReduce:0,CD0:.05,CDflap:0,k:.058,CDgear:0,CYb:-.4,CYdr:.11,Clb:-.08,Clda:.036,Clp:-.45,Clr:.1,Cm0:.04,Cma:-.85,Cmde:.32,Cmq:-13,Cmflap:0,Cnb:.09,Cnda:0,Cndr:.018,Cnr:-.11,Cnp:-.01,stallWingDrop:.008,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2},engine:{maxPower:48500,idleRpm:550,staticRpm:2150,maxRpm:2350,rpmPerMs:4,staticThrustPerWatt:.023,propEfficiency:.74,windmillDrag:1.5,slipstream:.1,pFactor:.03,gphIdle:.8,gphRange:3.8,tach:{green:[1900,2300],red:2350}},fuel:{capacity:12},takeoffTrim:.2,flaps:{positions:[0],labels:["\u2014"],speedDegPerSec:1,none:!0},gear:{retractable:!1,tailwheel:!0,groundPitchDeg:12.2,maxImpact:3.6,maxCompression:.3,wheels:[{name:"left",main:!0,pos:[-.9,-1.15,-.55],k:26e3,c:2600,brake:!0},{name:"right",main:!0,pos:[.9,-1.15,-.55],k:26e3,c:2600,brake:!0},{name:"tail",pos:[0,-.1,4.3],k:9e3,c:900,steer:-25*Nr,brake:!1}]},crashPoints:[{pos:[-5.37,.95,.35],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[5.37,.95,.35],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[0,-.98,-1.97],label:"Propeller hat den Boden ber\xFChrt"},{pos:[0,-.7,-.3],label:"Bauchlandung"},{pos:[0,-.55,1.4],label:"Bauchlandung"},{pos:[0,.02,4.8],label:"Heck aufgesetzt",skid:!0},{pos:[0,1.2,4.6],label:"\xDCberschlagen"},{pos:[0,1.08,.3],label:"\xDCberschlagen"}],vspeeds:{vs0:33,vs1:35,vr:35,vx:40,vy:45,vfe:0,vno:75,vne:92},asi:{max:140,arcFrom:30,labelStep:20,labelFrom:40}},Qt={yellow:"#f2c230",yellowDark:"#d9a91f",black:"#1b1b1b",interior:"#c9b896",interiorDark:"#8d7c5e",tube:"#6f6a5c",panel:"#2d2f33",seat:"#6b4f3a",floor:"#5a5048",metal:"#9ea3a8",chrome:"#c9cdd2",tire:"#222222",wood:"#8a5a2b",cyl:"#4a4c50",red:"#c0392b"},Za=[[-.45,.935],[-.42,.99],[-.3,1.04],[-.05,1.07],[.35,1.065],[.8,1.03],[1.15,.975],[1.15,.955],[.6,.905],[0,.895],[-.3,.9],[-.43,.915]];function Sc(i,t,e){let n=(s,r,a)=>{let o=[];for(let c=0;c<s.length;c++){let l=s[c],h=s[(c+1)%s.length],u=r(l[0]),d=r(h[0]);if(u&&o.push(l),u!==d){let f=(a-l[0])/(h[0]-l[0]);o.push([a,l[1]+(h[1]-l[1])*f])}}return o};return n(n(i,s=>s>=t,t),s=>s<=e,e)}function Vp({interior:i=!0,livery:t=0}={}){let e=new mt;e.name="cub";let n={},s=[Qt.yellow,"#e8e2d0","#c8452f","#5d8fc9"][t%4],r=t%4===0?Qt.black:"#2a2a2a",a=[[-.78,-.72],[.9,-.72],[.9,.9],[-.45,.9],[-.78,.36]],o=[[-.62,.3],[.82,.3],[.82,.85],[-.44,.85],[-.62,.52]];for(let b of[-1,1]){let w=Dn(a,.03,[o]);w.translate(b<0?-.36:.33,0,0);let _=b<0?1:-1;_t(e,Ae(w,S=>S.x*_>.5?Qt.interior:S.x*_<-.5?s:Qt.interiorDark),ne),at(e,.036,.56,.04,s,b*.345,.575,.12),at(e,.008,.07,1.66,r,b*.364,-.08,.06)}_t(e,Ae(new me(.69,.14,1.68).translate(0,-.71,.06),b=>b.y>.5?Qt.floor:s),ne);let c=Dr({z:-.78,x0:-.345,x1:.345,y0:-.66,y1:.36},{z:-1.86,x0:-.27,x1:.27,y0:-.45,y1:.2});_t(e,Ae(c,b=>b.z>.9?Qt.interiorDark:s),ne),at(e,.4,.2,.04,Qt.black,0,-.17,-1.875);for(let b of[-1,1])for(let w of[-1.18,-1.52]){at(e,.13,.15,.17,Qt.cyl,b*.37,0,w);for(let _=0;_<4;_++)at(e,.15,.012,.15,Qt.cyl,b*.37,-.06+_*.035,w);at(e,.09,.05,.12,Qt.metal,b*.36,.1,w)}Me(e,[.12,-.6,-1.5],[.16,-.78,-1.1],.04,.04,Qt.metal),_t(e,new Ft(.045,.045,.03,10),Qt.chrome,0,.345,-.98);let l=new mt;l.position.set(0,.36,-.98),e.add(l),_t(l,new Ft(.004,.004,.2,5),Qt.black,0,.1,0),at(l,.05,.006,.006,Qt.red,.02,.2,0),n.fuelWire=l;let h=new mt;h.position.set(0,-.1,-1.93),e.add(h),_t(h,new Ft(.07,.09,.1,8).rotateX(Math.PI/2),Qt.metal,0,0,0);let u=new mt;h.add(u);for(let b of[-1,1])_t(u,new me(.11,.8,.03),Qt.wood,0,b*.47,-.04,0,b*.3,0),_t(u,new me(.112,.08,.032),Qt.yellow,0,b*.83,-.04,0,b*.3,0);n.prop=u;let d=new Gt(new Hi(.1,.9,32,1),new Ze({color:"#3a2a1a",transparent:!0,opacity:0,depthWrite:!1,side:$e}));d.position.z=-.05,d.renderOrder=10,d.userData.noBake=!0,h.add(d),n.propDisc=d;let f=Dr({z:4.78,x0:-.05,x1:.05,y0:.06,y1:.32},{z:.9,x0:-.36,x1:.36,y0:-.72,y1:.9});_t(e,Ae(f,b=>b.z<-.9?Qt.interiorDark:s),ne);for(let b of[-1,1])at(e,.008,.06,3.7,r,b*.205,.06,2.78,-.062,-b*.081,0);_t(e,In(Dn([[3.95,.3],[4.74,.3],[4.74,1.18],[4.5,1.22]],.06).translate(-.03,0,0),s),ne);let p=new mt;p.position.set(0,0,4.74),e.add(p),_t(p,In(Dn([[0,.06],[.22,.1],[.38,.32],[.42,.75],[.32,1.1],[0,1.22]],.05).translate(-.025,0,0),s),ne),n.rudder=p,at(e,3,.05,.6,s,0,.32,4.36);let x=new mt;x.position.set(0,.32,4.66),e.add(x);for(let b of[-1,1])at(x,1.42,.04,.42,s,b*.78,0,.21);n.elevator=x;for(let b of[-1,1])Me(e,[b*.05,.1,4.2],[b*1,.31,4.3],.015,.015,Qt.metal);let g=Za,m=Sc(Za,-.45,.8),y=Sc(Za,.8,1.15).map(([b,w])=>[b-.8,w-1]);for(let b of[-1,1]){let w=Dn(g,2.24).translate(b<0?-2.6:.36,0,0);_t(e,In(w,s),ne);let _=Dn(m,2.77).translate(b<0?-5.37:2.6,0,0);_t(e,In(_,s),ne),_t(e,new ci(1,8,4),s,b*5.37,.985,.35).scale.set(.14,.07,.78)}let M=(b,w)=>{let _=new mt;return _.position.set(0,1,.8),_t(_,In(Dn(y,w-b).translate(b,0,0),s),ne),e.add(_),_};n.aileronL=M(-5.33,-2.62),n.aileronR=M(2.62,5.33),_t(e,In(Dn(Sc(Za,-.45,-.05),.72).translate(-.36,0,0),s),ne),_t(e,In(Dn(Sc(Za,.75,1.15),.72).translate(-.36,0,0),s),ne);for(let b of[-1,1])Me(e,[b*.36,-.62,-.42],[b*3.1,.9,-.25],.03,.07,Qt.metal),Me(e,[b*.36,-.62,.55],[b*3.1,.9,.85],.03,.07,Qt.metal),Me(e,[b*1.6,.06,-.35],[b*1.6,.9,-.3],.02,.02,Qt.metal);for(let b of[-1,1])Me(e,[b*.28,-.72,-.8],[b*.86,-.92,-.55],.035,.035,Qt.metal),Me(e,[b*.28,-.72,-.25],[b*.86,-.92,-.55],.035,.035,Qt.metal),Me(e,[b*.04,-.78,-.55],[b*.86,-.92,-.55],.03,.03,Qt.metal),n.wheels=n.wheels||[],n.wheels.push({name:b<0?"left":"right",r:.23,group:ii(e,.23,.14,b*.9,-.92,-.55,Qt.tire,Qt.yellowDark)});Me(e,[0,.08,4.12],[0,-.03,4.3],.04,.012,Qt.black);let v=new mt;return v.position.set(0,-.03,4.3),e.add(v),n.wheels.push({name:"tail",r:.07,group:ii(v,.07,.05,0,0,.02,Qt.tire,Qt.metal,8)}),n.tailWheel=v,i&&s1(e,n,s),e.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),{root:e,parts:n}}function s1(i,t,e){let n=new mt;n.name="cockpit",n.userData.noBake=!0,i.add(n),at(n,.66,.21,.04,Qt.panel,0,.245,-.47),at(n,.66,.02,.29,Qt.interiorDark,0,.345,-.635);let s=new Gt(new ln(.68,.625),new Ze({color:"#cfe8ff",transparent:!0,opacity:.06,depthWrite:!1,side:$e}));s.position.set(0,.628,-.613),s.rotation.x=.557,s.renderOrder=5,n.add(s),Me(n,[0,.37,-.765],[0,.89,-.46],.018,.018,e);let r=new Gt(new ln(.66,.78),new Ze({color:"#cfe8ff",transparent:!0,opacity:.08,depthWrite:!1,side:$e}));r.position.set(0,1,.35),r.rotation.x=-Math.PI/2,r.renderOrder=5,n.add(r);for(let l of[-1,1])Me(n,[l*.31,-.6,-.7],[l*.31,.28,.1],.02,.02,Qt.tube),Me(n,[l*.31,.28,.1],[l*.31,-.6,.85],.02,.02,Qt.tube),Me(n,[l*.31,.29,-.6],[l*.31,.29,.85],.02,.02,Qt.tube);at(n,.5,.08,.42,Qt.seat,0,-.42,.33),at(n,.5,.55,.07,Qt.seat,0,-.12,.58,.15,0,0),at(n,.56,.08,.42,Qt.seat,0,-.38,1.12),at(n,.56,.6,.07,Qt.seat,0,-.05,1.38,.12,0,0);let a=new mt;a.position.set(0,-.6,-.08),n.add(a),_t(a,new Ft(.012,.014,.62,8),Qt.metal,0,.31,0),_t(a,new Ft(.02,.02,.1,8),Qt.black,0,.6,0),at(a,.08,.04,.08,Qt.black,0,.02,0),t.stick=a,at(n,.03,.03,.24,Qt.interiorDark,-.31,.05,-.27);let o=new mt;o.position.set(-.29,.08,-.2),n.add(o),_t(o,new Ft(.006,.006,.05,6),Qt.chrome,0,-.025,0),_t(o,new ci(.022,8,6),Qt.black,0,.005,0),t.throttle=o;let c=new mt;c.position.set(-.3,.42,.05),n.add(c),_t(c,new Ft(.04,.04,.012,10).rotateZ(Math.PI/2),Qt.black,0,0,0),at(c,.03,.01,.01,Qt.chrome,.02,.035,0),t.trimCrank=c,t.pedals=[];for(let[l,h]of[[-.12,-1],[.12,1]]){let u=new mt;u.position.set(l,-.55,-.6),n.add(u),at(u,.07,.12,.02,Qt.metal,0,0,0,-.5,0,0),at(u,.06,.03,.04,Qt.black,0,-.07,.05),t.pedals.push({group:u,side:h,z0:-.6})}t.cockpit=n,t.animate=(l,h)=>{t.stick.rotation.x=h.elevator*.28,t.stick.rotation.z=-h.aileron*.28,t.throttle.position.z=-.2-h.throttle*.1;for(let d of t.pedals)d.group.position.z=d.z0-h.rudder*d.side*.04;t.trimCrank.rotation.x=h.trim*8;let u=(l.fuel.left+l.fuel.right)/l.spec.fuel.capacity;t.fuelWire.position.y=.36-.17+u*.17}}function Wp(i=0){let{root:t,parts:e}=Vp({interior:!1,livery:i});return e.propDisc.visible=!1,t}var Kn=Math.PI/180,Xp={id:"f22",name:"F-22 Raptor",short:"F-22 RAPTOR",build:i=>r1(i),panel:"jet",mass:25e3,inertia:[23e4,26e4,4e4],maneuver:{q:150*Kn,p:300*Kn,r:120*Kn,authority:1.5,minAcc:2.5},eye:[0,1.1,-4.9],chaseDist:24,pilot:{suit:"#5c6448",helmet:"#e8e8e4",visor:"#1a1a22",gloves:"#2a2a2a"},lights:{left:[-6.82,-.02,3.3],right:[6.82,-.02,3.3],tail:[0,.15,9.35]},gLimit:13,fbw:{pMax:240*Kn,qMax:26*Kn,gMax:9,gMin:-3,alphaMax:26*Kn},aero:{S:78,b:13.56,c:7,CL0:.05,CLa:3.6,CLflap:.35,alphaStall:30*Kn,alphaStallNeg:18*Kn,flapStallReduce:0,postStallCL:1.9,CD0:.02,CDflap:.04,k:.15,CDgear:.025,CDwave:.028,CYb:-.8,CYdr:.15,Clb:-.06,Clda:.07,Clp:-.3,Clr:.05,Cm0:0,Cma:-.3,Cmde:.45,Cmq:-6,Cmflap:-.03,Cnb:.12,Cnda:0,Cndr:.04,Cnr:-.25,Cnp:-.02,stallWingDrop:.002,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2,assistGainRef:894e3,assistGainMin:.04,assistVminFactor:1.15},engine:{type:"jet",idleN:64,milAt:.85,spoolUp:1.6,spoolDown:1.2,idleThrust:7e3,milThrust:232e3,abThrust:312e3,tvArm:8.5,tvMax:20*Kn,gphIdle:150,gphMil:1900,gphAb:6e3},fuel:{capacity:2700},flaps:{positions:[0,10,25],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:12},gear:{retractable:!0,transitSec:4,maxImpact:5,maxCompression:.35,wheels:[{name:"nose",pos:[0,-2.2,-5.6],k:5e5,c:5e4,steer:25*Kn,steerMin:.06,brake:!1,retractable:!0},{name:"left",main:!0,pos:[-1.6,-2.2,1.2],k:14e5,c:14e4,brake:!0,retractable:!0},{name:"right",main:!0,pos:[1.6,-2.2,1.2],k:14e5,c:14e4,brake:!0,retractable:!0}]},crashPoints:[{pos:[0,-.05,-9.3],label:"Nase hat den Boden ber\xFChrt"},{pos:[-6.78,-.02,3.3],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[6.78,-.02,3.3],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[-4.4,.12,9.1],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[4.4,.12,9.1],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[0,-.35,9.2],label:"Heck aufgesetzt",skid:!0},{pos:[0,-.66,-6.4],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-.88,-1],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-.8,4],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[-2.99,2.94,8],label:"\xDCberschlagen"},{pos:[2.99,2.94,8],label:"\xDCberschlagen"},{pos:[0,1.47,-4.6],label:"\xDCberschlagen"}],vspeeds:{vs0:105,vs1:115,vr:130,vx:200,vy:300,vfe:250,vno:600,vne:800},starts:{air:{speed:140,throttle:.2,agl:900,gearUp:!0},final:{speed:75,throttle:.2,flapIndex:2,dist:4e3}},hud:{x:0,y:1.04,z:-5.62,w:.28,h:.26},efbFooter:"Leertaste \xFCber 85 % = Nachbrenner \xB7 G Fahrwerk \xB7 F Klappen \xB7 B Bremse"},Fn={top:"#9aa1a8",side:"#878e96",bottom:"#7a8189",dark:"#2a2d31",inlet:"#16181b",nozzle:"#5e6166",nozzleIn:"#1d1e20",tire:"#1f1f1f",gear:"#d6d9dc",interior:"#3c4249",panel:"#25282c",seat:"#4a4f55",black:"#141414",yellow:"#e5c228",metal:"#9ea3a8",glare:"#1c1e21"},Xi=i=>i.y>.45?Fn.top:i.y<-.45?Fn.bottom:Fn.side,Lu=[[-9.3,[[0,0],[.015,-.02],[.03,-.05],[.015,-.08],[0,-.1]]],[-8.4,[[0,.22],[.18,.17],[.38,-.05],[.2,-.28],[0,-.33]]],[-7.2,[[0,.5],[.36,.45],[.75,0],[.42,-.48],[0,-.56]]],[-6.4,[[0,.66],[.48,.64],[.92,.05],[.55,-.6],[0,-.66]]],[-4.6,[[0,.74],[.52,.7],[1.1,.1],[.62,-.72],[0,-.8]]],[-3,[[0,.8],[.56,.74],[1.5,.2],[1,-.8],[0,-.85]]],[-1,[[0,.86],[.9,.82],[2.05,.28],[1.6,-.78],[0,-.88]]],[3,[[0,.8],[1.15,.76],[2.1,.3],[1.7,-.72],[0,-.82]]],[6.4,[[0,.6],[1.3,.55],[1.85,.28],[1.45,-.5],[0,-.58]]],[8.7,[[0,.38],[1.25,.36],[1.5,.1],[1.25,-.32],[0,-.38]]]];function r1({interior:i=!1}={}){let t=new mt,e={},n=ds(Lu.slice(0,4).map(([_,S])=>xc(S,_)),{capEnd:!0});_t(t,Ae(n,_=>_.z>.9?Fn.dark:Xi(_)),ne);let s=Lu.slice(3,6),r=i?ds(s.map(([_,S])=>Np(S.slice(1),_)),{closed:!1}):ds(s.map(([_,S])=>xc(S,_)));_t(t,Ae(r,Xi),ne);let a=ds(Lu.slice(5).map(([_,S])=>xc(S,_)),{capStart:!0,capEnd:!0});_t(t,Ae(a,(_,S)=>S.z>8.6&&_.z>.9?Fn.nozzleIn:Xi(_)),ne);for(let _ of[-1,1]){let S=[[[.92*_,.42,-4.75],[1.9*_,.22,-4.45],[1.85*_,-.7,-3.95],[.95*_,-.72,-4.15]],[[.95*_,.46,-3.2],[1.97*_,.27,-3.2],[1.9*_,-.74,-3.2],[.98*_,-.77,-3.2]],[[1*_,.45,-.6],[1.9*_,.27,-.6],[1.55*_,-.7,-.6],[1*_,-.72,-.6]]],P=ds(S,{capStart:!0});_t(t,Ae(P,(A,L)=>L.z<-3.9&&A.z<-.5?Fn.inlet:Xi(A)),ne)}let o=.24,c=Math.tan(-3.25*Kn),l={s0:1.7,s1:6.78,le0:-2.6,le1:2.6,te0:5.8,te1:4,t0:.22,t1:.05},h=_=>{let S=(_-l.s0)/(l.s1-l.s0);return{s:_,le:l.le0+(l.le1-l.le0)*S,te:l.te0+(l.te1-l.te0)*S,t:l.t0+(l.t1-l.t0)*S}},u=.65,d=_=>({..._,te:_.te-u});e.flaperons=[];for(let _ of[-1,1]){let S=(I,D,O)=>[_*I,o+(I-l.s0)*c+O,D],P=ne,A=(I,D)=>_t(t,Ae(Nn(S,I,D),Xi),P);A(h(1.7),h(2)),A(d(h(2)),d(h(6.5))),A(h(6.5),h(6.78));let L=(I,D)=>{let O=h(I),H=h(D),tt={s:I,le:O.te-u,te:O.te,t:O.t*.35},W={s:D,le:H.te-u,te:H.te,t:H.t*.35},et=Ae(Nn(S,tt,W,ks),Xi);return fs(t,et,ne,S(I,tt.le,0),S(D,W.le,0))},B=L(2.02,4.3),k=L(4.32,6.48);e.flaperons.push({pivot:B,side:_}),_<0?e.aileronL=k:e.aileronR=k}let f=new mt;f.position.set(0,.12,7.8),t.add(f);for(let _ of[-1,1]){let P=Nn((A,L,B)=>[_*A,B,L-7.8],{s:1.25,le:6.4,te:9.3,t:.12},{s:4.4,le:8.7,te:9.6,t:.03});_t(f,Ae(P,Xi),ne)}e.elevator=f;let p=28*Kn;e.rudders=[];for(let _ of[-1,1]){let S=(H,tt,W)=>[_*(1.75+H*Math.sin(p))+W*Math.cos(p),.55+H*Math.cos(p)-_*W*Math.sin(p),tt],P={h0:0,h1:2.7,le0:4.3,le1:6.9,te0:8.3,te1:8.2,t0:.14,t1:.04},A=H=>{let tt=H/P.h1;return{s:H,le:P.le0+(P.le1-P.le0)*tt,te:P.te0+(P.te1-P.te0)*tt,t:P.t0+(P.t1-P.t0)*tt}},L=(H,tt)=>_t(t,Ae(Nn(S,H,tt),Xi),ne);L(A(0),A(.3)),L(d(A(.3)),d(A(1.75))),L(A(1.75),A(2.7));let B=A(.32),k=A(1.73),I={s:.32,le:B.te-u,te:B.te,t:B.t*.35},D={s:1.73,le:k.te-u,te:k.te,t:k.t*.35},O=Ae(Nn(S,I,D,ks),Xi);e.rudders.push(fs(t,O,ne,S(.32,I.le,0),S(1.73,D.le,0)))}e.rudder=new Ce,e.nozzleFlaps=[],e.flames=[];let x=new Ze({color:"#ff8a2a"}),g=new Ze({color:"#fff0a6"});for(let _ of[-1,1]){let S=_*.62;_t(t,Ae(new me(.95,.56,1).translate(S,.02,8.75),B=>B.z>.9?Fn.nozzleIn:Fn.nozzle),ne);for(let[B,k]of[[.3,1],[-.26,-1]]){let I=new mt;I.position.set(S,B,9.25),t.add(I),at(I,.95,.05,.5,Fn.nozzle,0,-k*.025,.25),e.nozzleFlaps.push(I)}let P=new mt;P.position.set(S,.02,9.3),P.visible=!1,P.userData.noBake=!0,t.add(P);let A=new Gt(new on(.3,3.2,7).rotateX(Math.PI/2).translate(0,0,1.6),x),L=new Gt(new on(.17,1.8,6).rotateX(Math.PI/2).translate(0,0,.92),g);P.add(A,L),e.flames.push(P)}let y=ds([[-7,[[-.4,.5],[-.36,.53],[-.2,.555],[0,.56],[.2,.555],[.36,.53],[.4,.5]]],[-6,[[-.5,.66],[-.42,.95],[-.22,1.18],[0,1.24],[.22,1.18],[.42,.95],[.5,.66]]],[-4.6,[[-.55,.7],[-.48,1.08],[-.26,1.4],[0,1.47],[.26,1.4],[.48,1.08],[.55,.7]]],[-3.2,[[-.58,.74],[-.5,1.02],[-.28,1.3],[0,1.36],[.28,1.3],[.5,1.02],[.58,.74]]],[-1.8,[[-.5,.8],[-.4,.86],[-.2,.9],[0,.91],[.2,.9],[.4,.86],[.5,.8]]]].map(([_,S])=>S.map(([P,A])=>[P,A,_])),{closed:!1}),M=new Gt(y,new de({color:"#c9a24a",transparent:!0,opacity:.55,depthWrite:!1,side:Mi})),v=new Gt(y,new Ze({color:"#ffe9b0",transparent:!0,opacity:.06,depthWrite:!1,side:tn}));M.renderOrder=5,v.renderOrder=5,M.userData.noBake=!0,v.userData.noBake=!0,t.add(M,v);for(let _ of[-1,1])Me(t,[_*.505,.68,-6.4],[_*.565,.735,-3.05],.05,.05,Fn.dark);e.gear=[];let b=us(Fn.tire),w=us(Fn.gear);{let _=new mt;_.position.set(0,-.62,-5.6),t.add(_),Me(_,[0,0,0],[0,-1.26,0],.11,.11,w),Me(_,[0,-.3,-.25],[0,-.05,.05],.05,.05,w),e.wheels=[{name:"nose",r:.31,group:ii(_,.31,.22,0,-1.26,0,b,w)}],e.gear.push({group:_,retract:S=>{_.rotation.x=S*1.5}});for(let S of[-1,1]){let P=new mt;P.position.set(S*.26,-.64,-5.9),t.add(P),at(P,.03,.42,1.2,Fn.bottom,0,-.21,0),e.gear.push({group:P,door:!0,retract:A=>{P.rotation.z=-S*A*1.45}})}}for(let _ of[-1,1]){let S=new mt;S.position.set(_*1.25,-.72,1.2),t.add(S),Me(S,[0,0,0],[_*.35,-1,0],.14,.14,w),Me(S,[0,-.2,-.45],[_*.2,-.6,0],.06,.06,w),e.wheels.push({name:_<0?"left":"right",r:.48,group:ii(S,.48,.3,_*.35,-1,0,b,w,12)}),e.gear.push({group:S,retract:A=>{S.rotation.z=-_*A*1.45}});let P=new mt;P.position.set(_*1.72,-.7,1.2),t.add(P),at(P,.03,.6,1.3,Fn.bottom,0,-.3,0),e.gear.push({group:P,door:!0,retract:A=>{P.rotation.z=_*A*1.4}})}return i&&a1(t,e),e.animate=(_,S)=>{let P=_.surf;for(let k of e.flaperons)k.pivot.rotation.x=k.side*_.flapsDeg*Kn*.9-P.ail*.3;e.aileronL.rotation.x=-P.ail*.35,e.aileronR.rotation.x=-P.ail*.35,e.elevator.rotation.x=-P.elev*.35;for(let k of e.rudders)k.rotation.x=S.rudder*.4;let A=Ke.clamp(P.elev,-1,1)*(_.spec.engine.tvMax||0)*Math.min(1,_.spool*2);for(let k of e.nozzleFlaps)k.rotation.x=-A;let L=_.ab;for(let k of e.flames)k.visible=L>.03,k.rotation.x=-A,k.scale.set(.7+.3*L,.7+.3*L,.3+.7*L*(.92+Math.random()*.16));let B=1-_.gearPos;for(let k of e.gear)k.group.visible=k.door?_.gearPos>.01:_.gearPos>.03,k.retract(k.door?Math.min(1,B*3):B);if(e.stick){e.stick.rotation.x=-S.elevator*.22,e.stick.rotation.z=-S.aileron*.22,e.throttle.position.z=e.throttle.userData.z0-S.throttle*.13,e.gearHandle.rotation.x=_.gearDown?.5:-.5;for(let k of e.pedals)k.group.position.z=k.z0-S.rudder*k.side*.04}},t.traverse(_=>{_.isMesh&&!_.material.transparent&&(_.castShadow=!0,_.receiveShadow=!0)}),{root:t,parts:e}}function a1(i,t){let e=new mt;e.name="cockpit",e.userData.noBake=!0,i.add(e);let n=Fn;for(let o of[-1,1])at(e,.03,.53,3.3,n.interior,o*.47,.415,-4.7);at(e,.95,.03,3.3,n.interior,0,.13,-4.7),at(e,.92,.42,.06,n.panel,0,.56,-5.66),at(e,.88,.04,.42,n.glare,0,.79,-5.84);for(let o of[-1,1])at(e,.14,.08,1.2,n.panel,o*.38,.6,-4.75);at(e,.16,.045,.14,n.panel,0,.83,-5.76);for(let o of[-1,1])Me(e,[o*.142,.84,-5.68],[o*.145,1.172,-5.635],.006,.006,n.panel);at(e,.296,.006,.006,n.panel,0,1.175,-5.635),at(e,.5,.12,.5,n.seat,0,.4,-4.5),at(e,.5,.95,.12,n.seat,0,.9,-4.22,-.12,0,0),at(e,.34,.26,.16,n.seat,0,1.42,-4.18,-.12,0,0),at(e,.16,.05,.04,n.yellow,0,.5,-4.79),at(e,.04,.08,.04,n.black,-.07,.48,-4.79),at(e,.04,.08,.04,n.black,.07,.48,-4.79);let s=new mt;s.position.set(.38,.64,-4.95),e.add(s),_t(s,new Ft(.012,.016,.1,8),n.black,0,.05,0),at(s,.04,.09,.05,n.black,0,.13,-.005,.2,0,0),at(s,.015,.015,.015,n.yellow,0,.18,-.02),t.stick=s,at(e,.03,.02,.26,n.black,-.38,.645,-4.92);let r=new mt;r.position.set(-.38,.66,-4.82),r.userData.z0=-4.82,e.add(r);for(let o of[-.025,.025])at(r,.035,.09,.06,n.black,o,.045,0,-.25,0,0);t.throttle=r;let a=new mt;a.position.set(-.4,.42,-5.62),e.add(a),at(a,.012,.012,.08,n.metal,0,0,.04),_t(a,new Ft(.022,.022,.016,10).rotateX(Math.PI/2),"#ececec",0,0,.085),t.gearHandle=a,t.pedals=[];for(let[o,c]of[[-.15,-1],[.15,1]]){let l=new mt;l.position.set(o,.3,-5.9),e.add(l),at(l,.08,.14,.02,n.metal,0,0,0,-.4,0,0),t.pedals.push({group:l,side:c,z0:-5.9})}t.cockpit=e}var vn=Math.PI/180,Yp={id:"a320",name:"Airbus A320neo",short:"A320NEO",build:i=>h1(i),panel:"airbus",mass:58e3,inertia:[31e5,44e5,15e5],maneuver:{q:25*vn,p:60*vn,r:25*vn,authority:1.5,minAcc:.6},eye:[-.55,.92,-12.9],chaseDist:60,pilot:{suit:"#24324a",helmet:"#2e2219"},lights:{left:[-16.98,.24,4.9],right:[16.98,.24,4.9],tail:[0,1.42,21.66],beacon:[0,2.12,-2]},fbw:{pMax:15*vn,qMax:7*vn,gMax:2.5,gMin:-1,alphaMax:13*vn,bankMax:67*vn,bankHoldMax:33*vn},groundSpoilers:!0,aero:{S:122.6,b:35.8,c:4.29,CL0:.25,CLa:5.2,CLflap:1,alphaStall:15*vn,alphaStallNeg:12*vn,flapStallReduce:3*vn,CD0:.022,CDflap:.07,k:.04,CDgear:.02,CDwave:.03,CYb:-.9,CYdr:.2,Clb:-.1,Clda:.05,Clp:-.45,Clr:.12,Cm0:.05,Cma:-1.1,Cmde:.8,Cmq:-26,Cmflap:-.12,Cnb:.15,Cnda:0,Cndr:.06,Cnr:-.25,Cnp:-.02,stallWingDrop:.008,assistBankHold:.06,assistCnb:.1,assistPitchP:3.5,assistPitchI:1.5,assistGainRef:13e5,assistGainMin:.04,assistVminFactor:1.2},engine:{type:"jet",idleN:22,milAt:1,spoolUp:4.5,spoolDown:3,idleThrust:9e3,milThrust:24e4,abThrust:24e4,machLapse:[-.5,.25],gphIdle:180,gphMil:1900,gphAb:0},fuel:{capacity:4e3},flaps:{positions:[0,20,35],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:3},gear:{retractable:!0,transitSec:10,maxImpact:3.8,maxCompression:.45,wheels:[{name:"nose",pos:[0,-3.75,-11.1],k:6e5,c:9e4,steer:40*vn,steerMin:.08,brake:!1,retractable:!0},{name:"left",main:!0,pos:[-3.8,-3.75,1.5],k:24e5,c:35e4,brake:!0,retractable:!0},{name:"right",main:!0,pos:[3.8,-3.75,1.5],k:24e5,c:35e4,brake:!0,retractable:!0}]},crashPoints:[{pos:[0,-1.2,-14.9],label:"Nase hat den Boden ber\xFChrt"},{pos:[-16.9,.2,4.8],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[16.9,.2,4.8],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[-5.75,-3.33,-4],label:"Linkes Triebwerk hat den Boden ber\xFChrt"},{pos:[5.75,-3.33,-4],label:"Rechtes Triebwerk hat den Boden ber\xFChrt"},{pos:[-6.3,.9,20.2],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[6.3,.9,20.2],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[0,-1.5,12.5],label:"Heck aufgesetzt (Tailstrike)",skid:!0},{pos:[0,-.35,16.5],label:"Heck aufgesetzt (Tailstrike)",skid:!0},{pos:[0,-2.07,-8],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-2.25,0],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-2.07,7],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,2.07,-4],label:"\xDCberschlagen"},{pos:[0,7.6,20],label:"\xDCberschlagen"}],vspeeds:{vs0:116,vs1:140,vr:145,vx:180,vy:250,vfe:200,vno:320,vne:350},starts:{air:{speed:124,throttle:.42,agl:1200,gearUp:!0},final:{speed:73,throttle:.38,flapIndex:2,dist:7e3}},efbFooter:"Schub: Leertaste/Shift \xB7 F Klappen \xB7 G Fahrwerk \xB7 B Bremse \xB7 Bodenspoiler automatisch"},Kt={white:"#f2f3f5",door:"#d6dbe1",belly:"#cfd5dc",window:"#1a2331",blue:"#1f4e9e",blueLight:"#3d7fd6",grey:"#a9b0b8",dark:"#2b2f35",fan:"#24272b",metal:"#c2c7cc",tire:"#1d1d1d",gear:"#d9dcdf",inlet:"#8d939a",interior:"#c8c4bb",interiorDark:"#6d6a64",panel:"#3a3f46",glare:"#23262b",seat:"#3c4656",floor:"#4b4d52"},qp=[0,20,40,62,82,100,130,158,180].map(i=>i*vn),$p=qp.concat(qp.slice(1,-1).reverse().map(i=>2*Math.PI-i)),Fr=[[-15.6,.04,.04,-.66],[-15.25,.62,.45,-.62],[-14.6,1.18,.8,-.55],[-13.6,1.62,1.62,-.15],[-12.2,1.92,1.98,-.04],[-11.6,1.95,2.03,-.02],[-10.5,1.98,2.07,0],[-9.7,1.98,2.07,0],[1.55,1.98,2.07,0],[2.05,1.98,2.07,0],[2.3,1.98,2.07,0],[2.8,1.98,2.07,0],[8,1.98,2.07,0],[8.8,1.98,2.07,0],[9,1.98,2.07,0],[12.5,1.72,1.78,.28],[16.5,1.12,1.15,.8],[20.2,.5,.48,1.3],[21.6,.18,.18,1.42]],Ka=([i,t,e,n],s=1)=>$p.map(r=>new C(Math.sin(r)*t*s,n+Math.cos(r)*e*s,i)),o1=[0,1,2,13,14,15],l1=[2,3,12,13],Zp=(i,t)=>i>-14.6&&i<-13.6&&o1.includes(t)||i>-13.6&&i<-11.6&&l1.includes(t),c1=(i,t)=>{let e=t===3||t===4||t===11||t===12;return i>-10.5&&i<-9.7||i>8&&i<8.8?e:i>1.55&&i<2.05||i>2.3&&i<2.8?t===3||t===12:!1};function Kp(i,t,{inward:e=!1,scale:n=1,capStart:s=!1,capEnd:r=!1,capColour:a}={}){let o=[],c=[],l=new Rt,h=(x,g,m,y)=>{let M=e?[x,m,g]:[x,g,m];for(let v of M)o.push(v.x,v.y,v.z);l.set(y);for(let v=0;v<3;v++)c.push(l.r,l.g,l.b)},u=i.map(x=>Ka(x,n)),d=$p.length;for(let x=0;x<u.length-1;x++){let g=u[x],m=u[x+1];for(let y=0;y<d;y++){let M=t((i[x][0]+i[x+1][0])/2,y);if(!M)continue;let v=(y+1)%d;h(g[y],m[y],m[v],M),h(g[y],m[v],g[v],M)}}let f=(x,g,m)=>{let y=new C(0,x.reduce((M,v)=>M+v.y,0)/x.length,g);l.set(a);for(let M=0;M<d;M++){let v=(M+1)%d;for(let b of m?[y,x[v],x[M]]:[y,x[M],x[v]])o.push(b.x,b.y,b.z);for(let b=0;b<3;b++)c.push(l.r,l.g,l.b)}};s&&f(u[0],i[0][0],e),r&&f(u[u.length-1],i[i.length-1][0],!e);let p=new Ge;return p.setAttribute("position",new ue(o,3)),p.setAttribute("color",new ue(c,3)),p.computeVertexNormals(),p}function h1({interior:i=!1}={}){let t=new mt,e={},n=Kp(Fr,(p,x)=>Zp(p,x)?Kt.window:c1(p,x)?Kt.door:x>=5&&x<=10?Kt.belly:Kt.white,{capEnd:!0,capColour:Kt.grey});_t(t,n,ne);{let p=[],x=(g,m,y,M,v)=>{let b=1.748+.213*((.972-m)/.684);p.push(new me(.06,M,v).rotateZ(g*17.3*vn).translate(g*(b+.004),m,y))};for(let g of[-1,1]){for(let m=-9.2;m<=7.7;m+=.5)m>1.4&&m<2.95||x(g,.45,m,.24,.17);for(let m of[-10.1,8.4])x(g,.6,m,.22,.16)}_t(t,ec(p),Kt.window)}let s=-1.25,r=Math.tan(5.5*vn),a={s:1.2,le:-3.6,te:3.05,t:.75},o={s:6.2,le:-1.4,te:2.7,t:.55},c={s:16.9,le:4.05,te:5.6,t:.18},l=(p,x,g)=>{let m=(g-p.s)/(x.s-p.s);return{s:g,le:p.le+(x.le-p.le)*m,te:p.te+(x.te-p.te)*m,t:p.t+(x.t-p.t)*m}},h=p=>p<=o.s?l(a,o,p):l(o,c,p),u=p=>p.y>-.3?Kt.white:Kt.belly;e.flaps=[],e.ailerons=[],e.spoilers=[];for(let p of[-1,1]){let x=(b,w,_)=>[p*b,s+(b-a.s)*r+_,w],g=(b,w)=>_t(t,Ae(Nn(x,b,w),u),ne),m=(b,w)=>({...h(b),te:h(b).te-w}),y=[[1.2,1.9,0],[1.9,6.2,1.3],[6.2,12.5,1],[12.5,16.2,.8],[16.2,16.9,0]];for(let[b,w,_]of y)g(_?m(b,_):h(b),_?m(w,_):h(w));let M=(b,w,_)=>{let S=h(b),P=h(w),A={s:b,le:S.te-_,te:S.te,t:S.t*.3},L={s:w,le:P.te-_,te:P.te,t:P.t*.3},B=Ae(Nn(x,A,L,ks),u);return fs(t,B,ne,x(b,A.le,0),x(w,L.le,0))};e.flaps.push({pivot:M(1.92,6.18,1.3),side:p}),e.flaps.push({pivot:M(6.22,12.48,1),side:p}),e.ailerons.push({pivot:M(12.52,16.18,.8),side:p});for(let[b,w]of[[3,6],[6.4,11.5]]){let _=h(b),S=h(w),P=b<6?1.3:1,A=_.t*.18+.005,L=S.t*.18+.005,B=x(b,_.te-P-.9,A),k=x(w,S.te-P-.9,L),I=new Ge,D=[B,x(w,S.te-P-.9,L),x(w,S.te-P-.05,L*.6),x(b,_.te-P-.05,A*.6)],O=[D[0],D[1],D[2],D[0],D[2],D[3]],H=p>0?[O[0],O[2],O[1],O[3],O[5],O[4]]:O;I.setAttribute("position",new ue(H.flat(),3)),I.computeVertexNormals();let tt=fs(t,Ae(I,()=>Kt.white),ne,B,k);e.spoilers.push({pivot:tt,side:p})}_t(t,Ae(Nn((b,w,_)=>[p*(16.9+_*.2+b*.18),s+(16.9-a.s)*r+b,w],{s:0,le:4.05,te:5.6,t:.18},{s:2.4,le:6,te:6.6,t:.06}),()=>Kt.blue),ne)}_t(t,Ae(new me(3.4,.7,9).translate(0,-1.9,.2),p=>(p.y>.5,Kt.belly)),ne);for(let p of[-1,1]){let x=new mt;x.position.set(p*5.75,-2.13,-4),t.add(x);let g=new Ft(1.2,1.02,4.3,14,1,!0).rotateX(-Math.PI/2);_t(x,g,Kt.white,0,0,0),_t(x,new Ft(1.08,.95,4.3,14,1,!0).rotateX(-Math.PI/2),new de({color:Kt.inlet,side:tn,flatShading:!0}),0,0,0),_t(x,new Hi(1.08,1.2,14,1),Kt.metal,0,0,-2.15).rotation.y=Math.PI,_t(x,new bs(1.06,14),Kt.fan,0,0,-1.6).rotation.y=Math.PI,_t(x,new on(.34,.6,10).rotateX(-Math.PI/2),Kt.metal,0,0,-1.85),_t(x,new Ft(.72,.6,1.2,12).rotateX(-Math.PI/2),Kt.grey,0,-.05,2.7),_t(x,new on(.42,1,10).rotateX(Math.PI/2),Kt.dark,0,-.05,3.75),_t(x,new Ft(1.215,1.19,.5,14,1,!0).rotateX(-Math.PI/2),Kt.blue,0,0,-1.2),at(x,.32,.75,4.2,Kt.white,0,.98,.9)}e.elevators=[];for(let p of[-1,1]){let x=(_,S,P)=>[p*_,.55+(_-1.4)*Math.tan(6*vn)+P,S],g={s:1.4,le:15.9,te:19.4,t:.32},m={s:6.25,le:19,te:20.5,t:.1},y=.95,M=.5;_t(t,Ae(Nn(x,{...g,te:g.te-y},{...m,te:m.te-M}),()=>Kt.white),ne);let v={s:1.42,le:g.te-y,te:g.te,t:.1},b={s:6.23,le:m.te-M,te:m.te,t:.04},w=Ae(Nn(x,v,b,ks),()=>Kt.white);e.elevators.push({pivot:fs(t,w,ne,x(1.42,v.le,0),x(6.23,b.le,0)),side:p})}{let p=(_,S,P)=>[P,1.35+_,S],x={s:0,le:13.6,te:20.6,t:.4},g={s:6.1,le:18.6,te:21.1,t:.14},m=1.6,y=.8;_t(t,Ae(Nn(p,{...x,te:x.te-m},{...g,te:g.te-y}),()=>Kt.blue),ne);let M={s:.05,le:x.te-m,te:x.te,t:.12},v={s:6.05,le:g.te-y,te:g.te,t:.05},b=Ae(Nn(p,M,v,ks),()=>Kt.blue);e.rudderReal=fs(t,b,ne,p(.05,M.le,0),p(6.05,v.le,0)),_t(t,Ae(Nn((_,S,P)=>[P,1.35+_,S],{s:2.4,le:15.95,te:18.6,t:.345},{s:3,le:16.45,te:18.95,t:.31}),()=>Kt.blueLight),ne)}e.elevator=new Ce,e.rudder=new Ce,e.aileronL=new Ce,e.aileronR=new Ce,e.gear=[],e.wheels=[];let d=us(Kt.tire),f=us(Kt.gear);{let p=new mt;p.position.set(0,-1.95,-11.1),t.add(p),Me(p,[0,0,0],[0,-1.42,0],.2,.2,f),Me(p,[0,-.5,-.6],[0,-.1,.1],.08,.08,f);for(let x of[-.24,.24])e.wheels.push({name:"nose",r:.38,group:ii(p,.38,.26,x,-1.42,0,d,f)});e.gear.push({group:p,retract:x=>{p.rotation.x=x*1.55}});for(let x of[-1,1]){let g=new mt;g.position.set(x*.42,-1.98,-11.6),t.add(g),at(g,.04,.75,2.4,Kt.belly,0,-.37,0),e.gear.push({group:g,door:!0,retract:m=>{g.rotation.z=-x*m*1.4}})}}for(let p of[-1,1]){let x=new mt;x.position.set(p*3.8,-1.1,1.5),t.add(x),Me(x,[0,0,0],[0,-2.07,0],.26,.26,f),Me(x,[-p*1.6,-.15,.3],[0,-1,0],.1,.1,f),at(x,1.2,.18,.22,f,0,-2.07,0);for(let m of[-.46,.46])e.wheels.push({name:p<0?"left":"right",r:.58,group:ii(x,.58,.4,m,-2.07,0,d,f,12)});e.gear.push({group:x,retract:m=>{x.rotation.z=-p*m*1.5}});let g=new mt;g.position.set(p*3.55,-1.15,1.5),t.add(g),at(g,.05,1.6,1.4,Kt.belly,0,-.8,0),e.gear.push({group:g,door:!0,retract:m=>{g.rotation.z=p*m*1.45}})}return i&&u1(t,e),e.animate=(p,x)=>{let g=p.surf;for(let M of e.flaps)M.pivot.rotation.x=M.side*p.flapsDeg*vn*.9;for(let M of e.ailerons)M.pivot.rotation.x=-g.ail*.4;let m=p.spoilers||0;for(let M of e.spoilers){let v=Math.max(0,-M.side*g.ail)*.5;M.pivot.rotation.x=-M.side*Math.max(v,m*.85)}for(let M of e.elevators)M.pivot.rotation.x=-M.side*Ke.clamp(g.elev,-1,1)*.4;e.rudderReal.rotation.x=x.rudder*.45;let y=1-p.gearPos;for(let M of e.gear)M.group.visible=M.door?p.gearPos>.01:p.gearPos>.03,M.retract(M.door?Math.min(1,y*3):y);if(e.sticks){for(let M of e.sticks)M.rotation.x=-x.elevator*.3,M.rotation.z=-x.aileron*.3;for(let M of e.thrustLevers)M.rotation.x=-.45+x.throttle*.9;e.gearHandle.position.y=e.gearHandle.userData.y0+(p.gearDown?-.03:.03),e.flapLever.position.z=e.flapLever.userData.z0-p.flapIndex*.04;for(let M of e.pedals)M.group.position.z=M.z0-x.rudder*M.side*.05}},t.traverse(p=>{p.isMesh&&!p.material.transparent&&(p.castShadow=!0,p.receiveShadow=!0)}),{root:t,parts:e}}function u1(i,t){let e=new mt;e.name="cockpit",e.userData.noBake=!0,i.add(e);let n=Fr.slice(2,6),s=Kp(n,(c,l)=>Zp(c,l)?null:l>=4&&l<=11?Kt.interiorDark:Kt.interior,{inward:!0,scale:.95,capStart:!0,capEnd:!0,capColour:Kt.interiorDark});_t(e,s,ne);for(let c of[-1,1]){let l=Ka(Fr[3],.94),h=Ka(Fr[4],.94),u=d=>c>0?d:16-d;Me(e,l[u(2)].toArray(),l[u(3)].toArray(),.045,.045,Kt.interiorDark),Me(e,h[u(2)].toArray(),h[u(4)].toArray(),.05,.05,Kt.interiorDark)}{let c=Ka(Fr[2],.94),l=Ka(Fr[3],.94);Me(e,c[0].toArray(),l[0].toArray(),.06,.06,Kt.interiorDark)}at(e,2.4,.06,2.25,Kt.floor,0,-.42,-12.775),at(e,2.1,.7,.06,Kt.panel,0,.1,-13.75),at(e,1.9,.07,.24,Kt.glare,0,.485,-13.78),at(e,.46,.39,1,Kt.panel,0,-.195,-13.18),t.thrustLevers=[];for(let c of[-.06,.06]){let l=new mt;l.position.set(c,0,-13.38),e.add(l),at(l,.035,.2,.035,Kt.dark,0,.1,0),at(l,.07,.04,.06,"#d8d8d8",0,.2,0),t.thrustLevers.push(l)}let r=new mt;r.position.set(.17,0,-13.22),r.userData.z0=-13.22,e.add(r),at(r,.03,.08,.03,Kt.dark,0,.04,0),at(r,.06,.03,.04,"#e8e8e8",0,.09,0),t.flapLever=r;let a=new mt;a.position.set(.3,-.05,-13.72),a.userData.y0=-.05,e.add(a),at(a,.02,.02,.06,Kt.metal,0,0,.03),_t(a,new Ft(.025,.025,.02,10).rotateX(Math.PI/2),"#ececec",0,0,.07),t.gearHandle=a,t.sticks=[],t.pedals=[];for(let c of[-1,1]){at(e,.3,.45,1,Kt.panel,c*1.18,-.15,-13);let l=new mt;l.position.set(c*1.12,.08,-13.15),e.add(l),_t(l,new Ft(.014,.02,.1,8),Kt.dark,0,.05,0),at(l,.045,.11,.055,Kt.dark,0,.14,-.005,.2,0,0),t.sticks.push(l),at(e,.55,.12,.55,Kt.seat,c*.55,-.1,-12.75),at(e,.55,.85,.12,Kt.seat,c*.55,.38,-12.42,-.1,0,0),at(e,.3,.22,.1,Kt.seat,c*.55,.92,-12.36,-.1,0,0);for(let[h,u]of[[-.13,-1],[.13,1]]){let d=new mt;d.position.set(c*.55+h,-.3,-13.5),e.add(d),at(d,.09,.16,.025,Kt.metal,0,0,0,-.4,0,0),t.pedals.push({group:d,side:u,z0:-13.5})}}at(e,1.1,.06,1,Kt.panel,0,1.47,-12.75,.12,0,0);let o=yc({eye:[.55,.92,-12.9],pilot:{suit:"#24324a",helmet:"#4a3424"}});o.visible=!0,e.add(o),t.firstOfficer=o,t.cockpit=e}var bc=class{constructor(t){this.canvas=t,this.down=new Set,this.queue=[],this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.rightDown=!1,this.leftDown=!1,this.locked=!1,this.enabled=!1;let e=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);window.addEventListener("keydown",r=>{this.enabled&&(e.has(r.code)&&r.preventDefault(),r.repeat||this.queue.push(r.code),this.down.add(r.code))}),window.addEventListener("keyup",r=>{this.down.delete(r.code)}),window.addEventListener("blur",()=>this.down.clear()),document.addEventListener("mousemove",r=>{this.enabled&&(this.locked||this.leftDown)&&(this.mouseDX+=r.movementX,this.mouseDY+=r.movementY)}),t.addEventListener("mousedown",r=>{r.button===2&&(this.rightDown=!0),r.button===0&&(this.leftDown=!0)}),window.addEventListener("mouseup",r=>{r.button===2&&(this.rightDown=!1),r.button===0&&(this.leftDown=!1)}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{this.enabled&&(this.wheel+=Math.sign(r.deltaY),r.preventDefault())},{passive:!1}),this.touches=new Map,this.pinchDist=0,this.lastTap=0,this.tapStart=null;let n=()=>{let[r,a]=[...this.touches.values()];return Math.hypot(r.x-a.x,r.y-a.y)};t.addEventListener("touchstart",r=>{r.preventDefault();for(let a of r.changedTouches)this.touches.set(a.identifier,{x:a.clientX,y:a.clientY});if(this.touches.size===2&&(this.pinchDist=n()),!!this.enabled){if(this.touches.size===3){this.queue.push("Escape"),this.tapStart=null;return}if(this.touches.size===1){let a=r.changedTouches[0];this.tapStart={x:a.clientX,y:a.clientY,time:performance.now()}}else this.tapStart=null}},{passive:!1}),t.addEventListener("touchmove",r=>{r.preventDefault();for(let a of r.changedTouches){let o=this.touches.get(a.identifier);o&&(this.enabled&&this.touches.size===1&&(this.mouseDX+=(a.clientX-o.x)*1.4,this.mouseDY+=(a.clientY-o.y)*1.4),o.x=a.clientX,o.y=a.clientY)}if(this.touches.size===2){let a=n();this.enabled&&this.pinchDist>0&&(this.wheel-=(a-this.pinchDist)/40),this.pinchDist=a}},{passive:!1});let s=r=>{r.preventDefault();for(let o of r.changedTouches)this.touches.delete(o.identifier);this.touches.size<2&&(this.pinchDist=0);let a=this.tapStart;if(this.enabled&&a&&this.touches.size===0&&r.type==="touchend"){let o=r.changedTouches[0],c=performance.now();c-a.time<250&&Math.hypot(o.clientX-a.x,o.clientY-a.y)<12&&(c-this.lastTap<350?(this.queue.push("KeyV"),this.lastTap=0):this.lastTap=c)}this.touches.size===0&&(this.tapStart=null)};t.addEventListener("touchend",s,{passive:!1}),t.addEventListener("touchcancel",s,{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t})}key(t){return this.down.has(t)}shift(){return this.down.has("ShiftLeft")||this.down.has("ShiftRight")}takePresses(){let t=this.queue;return this.queue=[],t}takeMouse(){let t=[this.mouseDX,this.mouseDY,this.wheel];return this.mouseDX=this.mouseDY=this.wheel=0,t}requestLock(){try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){document.pointerLockElement&&document.exitPointerLock()}reset(){this.down.clear(),this.queue=[],this.touches.clear(),this.pinchDist=0,this.tapStart=null,this.takeMouse()}};var Ec=class{constructor(){this.ctx=null,this.volume=.8,this.ready=!1,this._lastScrape=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination),this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=1800,this.cabin.connect(this.master);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0),r=0;for(let p=0;p<s.length;p++){let x=Math.random()*2-1;r=.98*r+.02*x,s[p]=x*.5+r*4}this.noiseBuf=n;let a=()=>{let p=e.createBufferSource();return p.buffer=n,p.loop=!0,p.start(),p};this.engOsc=e.createOscillator(),this.engOsc.type="sawtooth",this.engSub=e.createOscillator(),this.engSub.type="square",this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.Q.value=4,this.engGain=e.createGain(),this.engGain.gain.value=0;let o=e.createGain();o.gain.value=.5,this.engOsc.connect(this.engFilter),this.engSub.connect(o),o.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.cabin),this.engOsc.start(),this.engSub.start(),this.propOsc=e.createOscillator(),this.propOsc.type="triangle",this.propGain=e.createGain(),this.propGain.gain.value=0,this.propOsc.connect(this.propGain),this.propGain.connect(this.cabin),this.propOsc.start();let c=a();this.engNoiseFilter=e.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.Q.value=.8,this.engNoiseGain=e.createGain(),this.engNoiseGain.gain.value=0,c.connect(this.engNoiseFilter),this.engNoiseFilter.connect(this.engNoiseGain),this.engNoiseGain.connect(this.cabin);let l=a();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.Q.value=.6,this.windGain=e.createGain(),this.windGain.gain.value=0,l.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master);let h=a();this.rumbleFilter=e.createBiquadFilter(),this.rumbleFilter.type="lowpass",this.rumbleFilter.frequency.value=140,this.rumbleGain=e.createGain(),this.rumbleGain.gain.value=0,h.connect(this.rumbleFilter),this.rumbleFilter.connect(this.rumbleGain),this.rumbleGain.connect(this.master),this.hornOsc=e.createOscillator(),this.hornOsc.type="square",this.hornOsc.frequency.value=1550;let u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=1550,u.Q.value=3,this.hornGain=e.createGain(),this.hornGain.gain.value=0,this.hornOsc.connect(u),u.connect(this.hornGain),this.hornGain.connect(this.master),this.hornOsc.start(),this.flapOsc=e.createOscillator(),this.flapOsc.type="sawtooth",this.flapOsc.frequency.value=180;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=600,this.flapGain=e.createGain(),this.flapGain.gain.value=0,this.flapOsc.connect(d),d.connect(this.flapGain),this.flapGain.connect(this.master),this.flapOsc.start(),this.whineOsc=e.createOscillator(),this.whineOsc.type="sine",this.whineGain=e.createGain(),this.whineGain.gain.value=0,this.whineOsc.connect(this.whineGain),this.whineGain.connect(this.cabin),this.whineOsc.start();let f=a();this.abFilter=e.createBiquadFilter(),this.abFilter.type="lowpass",this.abFilter.frequency.value=160,this.abGain=e.createGain(),this.abGain.gain.value=0,f.connect(this.abFilter),this.abFilter.connect(this.abGain),this.abGain.connect(this.master),this.ready=!0}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}mute(t){if(!this.ready)return;let e=this.ctx.currentTime;if(t)for(let n of[this.engGain,this.propGain,this.engNoiseGain,this.windGain,this.rumbleGain,this.hornGain,this.flapGain,this.whineGain,this.abGain])n.gain.setTargetAtTime(0,e,.08)}update(t){if(!this.ready)return;let e=this.ctx.currentTime,n=t.state,s=t.rpm,r=t.engineRunning&&!t.crashed;t.spec.engine.type==="jet"?this.updateJet(t,e,r):(this.whineGain.gain.setTargetAtTime(0,e,.1),this.abGain.gain.setTargetAtTime(0,e,.1),this.updatePiston(t,e,s,r));let a=n.tas||0;this.windFilter.frequency.setTargetAtTime(400+a*18,e,.1),this.windGain.gain.setTargetAtTime(t.crashed?0:Math.min(.32,(a/60)**2*.16),e,.1);let o=n.onGround&&!t.crashed?Math.min(.5,n.groundSpeedMs/20)*(n.surface==="asphalt"?.5:1):0;this.rumbleGain.gain.setTargetAtTime(o,e,.05),this.hornGain.gain.setTargetAtTime(n.stall&&!t.crashed?.11:0,e,.03),this.flapGain.gain.setTargetAtTime(t.flapsMoving?.03:0,e,.05)}updatePiston(t,e,n,s){let r=n/60*2;this.engOsc.frequency.setTargetAtTime(Math.max(20,r),e,.05),this.engSub.frequency.setTargetAtTime(Math.max(10,r/2),e,.05),this.engFilter.frequency.setTargetAtTime(250+n*.35,e,.05);let a=s?.1+.16*t.controls.throttle+n/2700*.08:0;this.engGain.gain.setTargetAtTime(a,e,.08),this.propOsc.frequency.setTargetAtTime(Math.max(10,n/60*2),e,.05),this.propGain.gain.setTargetAtTime(s?.05+.08*(n/2700):Math.min(.04,n/2e4),e,.08),this.engNoiseFilter.frequency.setTargetAtTime(300+n*.5,e,.1),this.engNoiseGain.gain.setTargetAtTime(s?.02+.05*t.controls.throttle:0,e,.1)}updateJet(t,e,n){let s=t.spool,r=t.ab;for(let a of[this.engGain,this.propGain])a.gain.setTargetAtTime(0,e,.1);this.whineOsc.frequency.setTargetAtTime(380+t.rpm*9,e,.15),this.whineGain.gain.setTargetAtTime(n?.025+.035*s:Math.min(.02,t.rpm/1500),e,.15),this.engNoiseFilter.frequency.setTargetAtTime(220+520*s,e,.15),this.engNoiseGain.gain.setTargetAtTime(n?.04+.16*s:0,e,.2),this.abGain.gain.setTargetAtTime(n?r*.55:0,e,.25)}burst({freq:t=800,q:e=1,dur:n=.2,gain:s=.3,type:r="bandpass",toCabin:a=!1}){if(!this.ready)return;let o=this.ctx,c=o.currentTime,l=o.createBufferSource();l.buffer=this.noiseBuf;let h=o.createBiquadFilter();h.type=r,h.frequency.value=t,h.Q.value=e;let u=o.createGain();u.gain.setValueAtTime(s,c),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h),h.connect(u),u.connect(a?this.cabin:this.master),l.start(c,Math.random()),l.stop(c+n+.05)}tone(t,e,n=.12,s="sine",r=0){if(!this.ready)return;let a=this.ctx,o=a.currentTime+r,c=a.createOscillator();c.type=s,c.frequency.value=t;let l=a.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(this.master),c.start(o),c.stop(o+e+.05)}touchdown(t){this.burst({freq:2200,q:2,dur:.18+t*.2,gain:.08+t*.25}),this.burst({freq:120,q:.7,dur:.25,gain:.2+t*.4,type:"lowpass"})}scrape(){let t=performance.now();t-this._lastScrape<250||(this._lastScrape=t,this.burst({freq:1400,q:.5,dur:.3,gain:.15}))}crash(){this.burst({freq:90,q:.5,dur:1.6,gain:.9,type:"lowpass"}),this.burst({freq:900,q:.4,dur:1,gain:.5}),this.burst({freq:3e3,q:.6,dur:.6,gain:.25})}explosion(){this.burst({freq:55,q:.4,dur:3.2,gain:1,type:"lowpass"}),this.burst({freq:160,q:.5,dur:2.2,gain:.7,type:"lowpass"}),this.burst({freq:1800,q:.3,dur:1.4,gain:.35})}click(){this.burst({freq:3e3,q:4,dur:.04,gain:.12,toCabin:!0})}chime(){this.tone(880,.35,.1),this.tone(1320,.5,.08,"sine",.12)}},wc=class{constructor(){this.enabled=!0,this.voice=null,this._pick(),window.speechSynthesis&&(window.speechSynthesis.onvoiceschanged=()=>this._pick())}_pick(){if(!window.speechSynthesis)return;let t=window.speechSynthesis.getVoices();this.voice=t.find(e=>e.lang&&e.lang.toLowerCase().startsWith("de"))||null}say(t){if(!this.enabled||!window.speechSynthesis)return;window.speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(t);e.lang="de-DE",this.voice&&(e.voice=this.voice),e.rate=1.05,window.speechSynthesis.speak(e)}stop(){window.speechSynthesis&&window.speechSynthesis.cancel()}};var d1=i=>i.airport.elev*3.281,Ja=[{id:"basics",title:"Lektion 1: Cockpit & Start",desc:"Instrumente kennenlernen, Parkbremse l\xF6sen, Startlauf und Steigflug.",start:{airport:"SFI",start:"runway",parkingBrake:!0},steps:[{title:"Willkommen im Cockpit!",body:"Schau dich mit der Maus um (iPad: wischen). Rechte Maustaste zoomt (iPad: zwei Finger spreizen). Dieses Tablet zeigt dir jeden Schritt an.",check:i=>i.t>9},{title:"Die sechs Hauptinstrumente",body:`Oben: Fahrtmesser, k\xFCnstlicher Horizont, H\xF6henmesser.
Unten: Wendezeiger, Kurskreisel, Variometer.`,check:i=>i.t>10},{title:"Parkbremse l\xF6sen",body:"Dr\xFCcke P. Die gelbe Lampe PARK BRK oben am Panel geht aus.",check:i=>!i.fm.controls.parkingBrake},{title:"Klappen: ABHEBEN",body:"Dr\xFCcke F, bis unter der Karte in der Panelmitte ABHEBEN leuchtet. Der Klappenhebel daneben rastet ein.",check:i=>i.fm.flapIndex===1},{title:"Vollgas geben",body:"Halte die LEERTASTE, bis der Gashebel ganz drin ist. Der Drehzahlmesser zeigt etwa 2300 RPM.",check:i=>i.fm.controls.throttle>.95},{title:"Spur halten",body:"Halte die Mittellinie mit Q und E (Seitenruder). Beobachte den Fahrtmesser oben links.",check:i=>i.st.iasKt>50},{title:"Abheben!",body:"Ab 55 Knoten: halte S gedr\xFCckt und hebe die Nase sanft an.",check:i=>!i.st.onGround&&i.st.aglFt>60},{title:"Steigflug",body:"Steige mit 70 bis 80 Knoten. Halte die Fl\xFCgel mit A und D gerade. Ziel: 1000 Fu\xDF \xFCber dem Platz.",check:i=>i.st.altFt-d1(i)>1e3},{title:"Klappen: FLIEGEN",body:"Sicher in der Luft: Dr\xFCcke F, bis FLIEGEN leuchtet. Die Klappen fahren ein.",check:i=>i.fm.flapIndex===0},{title:"Reiseflug",body:"Gas zur\xFCck mit SHIFT auf etwa 2300 RPM. Dr\xFCcke die Nase mit W leicht nach unten, bis der Horizont gerade ist.",check:i=>i.hold(i.fm.rpm<2450&&Math.abs(i.st.pitch)<6,3)},{title:"Trimmen",body:"Lass W und S los: Die Flughilfe trimmt automatisch und h\xE4lt die H\xF6he, Variometer nahe null. Ohne Flughilfe trimmst du selbst mit Pfeil hoch und runter.",check:i=>i.hold(Math.abs(i.st.vsLag)<200&&Math.abs(i.fm.controls.elevator)<.05,4)},{title:"Lektion geschafft!",body:"Stark! Fliege frei weiter oder \xF6ffne mit ESC das Men\xFC und starte Lektion 2.",final:!0}]},{id:"turns",title:"Lektion 2: Kurven & Navigation",desc:"Koordinierte Kurven, Kurs halten und mit dem GPS einen anderen Platz finden.",start:{airport:"SFI",start:"air"},steps:[{title:"Geradeausflug",body:"Du fliegst in 1600 Fu\xDF \xFCber Grund. Lass die Steuerung los und beobachte den k\xFCnstlichen Horizont.",check:i=>i.t>7},{title:"Rechtskurve",body:"Neige das Flugzeug mit D auf etwa 20 Grad nach rechts. Die Querlage liest du oben am k\xFCnstlichen Horizont ab.",check:i=>i.hold(i.st.roll>14,1.5)},{title:"Kurve halten",body:"Lass die Tasten los: Das Flugzeug h\xE4lt die Schr\xE4glage und die H\xF6he. Warte, bis der Kurskreisel etwa 165 zeigt.",check:i=>i.headingNear(i.startHdg+90,12)},{title:"Ausleiten",body:"Stelle die Fl\xFCgel mit A wieder gerade.",check:i=>i.hold(Math.abs(i.st.roll)<5,1.5)},{title:"Linkskurve",body:"Jetzt eine Linkskurve mit A zur\xFCck auf Kurs 075. Etwas Seitenruder mit Q h\xE4lt die Kugel im Wendezeiger mittig.",check:i=>i.headingNear(i.startHdg,10)&&Math.abs(i.st.roll)<10},{title:"Navigation mit GPS",body:"Die Karte in der Mitte zeigt pinke Flugh\xE4fen. Fliege nach Seehafen (SEH). Unten im GPS stehen Entfernung und Kurs.",check:i=>i.distTo("SEH")<3500},{title:"Seehafen in Sicht!",body:"Sehr gut navigiert. In Lektion 3 lernst du das Landen.",final:!0}]},{id:"landing",title:"Lektion 3: Landeanflug",desc:"Endanflug mit Klappen, Sinkrate mit dem Gas steuern, abfangen und ausrollen.",start:{airport:"SFI",start:"final"},steps:[{title:"Endanflug",body:"Du bist im Endanflug auf Sonnenfeld. Halte 65 bis 70 Knoten und ziele auf den Anfang der Piste.",check:i=>i.t>7},{title:"Klappen: LANDEN",body:"Dr\xFCcke F, bis unter der Karte LANDEN leuchtet. Die Nase senkt sich etwas und das Flugzeug sinkt steiler, das ist gewollt.",check:i=>i.fm.flapIndex===2},{title:"Gleitweg",body:"Sinkrate mit dem Gas steuern: etwa 500 Fu\xDF pro Minute am Variometer. Mit W und S h\xE4ltst du die Geschwindigkeit.",check:i=>i.st.aglFt<280},{title:"Gas raus",body:"\xDCber der Schwelle das Gas ganz raus mit SHIFT.",check:i=>i.st.aglFt<40||i.st.onGround},{title:"Abfangen",body:"Kurz \xFCber der Piste sanft mit S ziehen, bis die Nase leicht oben ist. Lass das Flugzeug aufsetzen.",check:i=>i.st.onGround&&i.fm._groundRoll>1},{title:"Ausrollen",body:"Gelandet! Halte B zum Bremsen, bis das Flugzeug steht.",check:i=>i.st.onGround&&i.st.gs<2},{title:"Gl\xFCckwunsch, Pilot!",body:"Alle Lektionen abgeschlossen. Im Freeflight wartet die ganze Insel auf dich.",final:!0}]}],Tc=class{constructor(t,e){this.lesson=t,this.game=e,this.index=-1,this.t=0,this.holdT=0,this.startHdg=e.player.fm.state.hdg,this.next()}get step(){return this.lesson.steps[this.index]}next(){this.index++,this.t=0,this.holdT=0;let t=this.step;if(!t)return;let e=this.lesson.steps.length;this.game.player.panel.efb.setPage({header:this.lesson.title.split(":")[0].toUpperCase(),progress:`${Math.min(this.index+1,e)}/${e}`,title:t.title,body:t.body,footer:t.final?"ESC: Men\xFC":"Aufgabe erf\xFCllen, um weiterzukommen",accent:t.final?"#2fae5b":"#3a8ee6"}),this.game.voice.say(`${t.title} ${t.body}`)}update(t){let e=this.step;if(!e||e.final)return;this.t+=t;let n=this.game.player.fm,s=this.game.world,r={t:this.t,fm:n,st:n.state,airport:this.game.startAirport,startHdg:this.startHdg,hold:(a,o)=>(this.holdT=a?this.holdT+t:0,this.holdT>=o),headingNear:(a,o)=>{let c=((n.state.hdg-a)%360+540)%360-180;return Math.abs(c)<o},distTo:a=>{let o=s.airportById(a);return Math.hypot(o.x-n.pos.x,o.z-n.pos.z)}};e.check(r)&&(this.game.audio.chime(),this.next())}};var Jp=new se,Qp=new We,jp=new wn,f1=new C,ps=new Rt,Ac={},t0=new se().makeScale(0,0,0),p1=new Rt("#77736e"),m1=new Rt("#1c1a19"),g1=[[0,new Rt("#fffbe0")],[.12,new Rt("#ffd34a")],[.35,new Rt("#ff8a1e")],[.6,new Rt("#d0401a")],[.8,new Rt("#5a2a1e")],[1,new Rt("#2e2a28")]],_1=[[0,new Rt("#fff1a0")],[.3,new Rt("#ffb02e")],[.7,new Rt("#f0561c")],[1,new Rt("#a8301a")]];function e0(i,t,e){for(let n=1;n<i.length;n++)if(t<=i[n][0]){let[s,r]=i[n-1],[a,o]=i[n];return e.copy(r).lerp(o,(t-s)/(a-s))}return e.copy(i[i.length-1][1])}var ae=(i,t)=>i+Math.random()*(t-i);function zs(i){let t=Math.random()*2-1,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t*t);return i.set(n*Math.cos(e),t,n*Math.sin(e))}var Ur=class{constructor(t,e,n,s){this.mesh=new es(e,n,s),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(zh),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.items=[];for(let r=0;r<s;r++)this.items.push({alive:!1,p:new C,v:new C,rot:new C,spin:new C,dim:new C(1,1,1),color:new Rt,age:0,life:1,size:1,rest:!1,burn:0}),this.mesh.setMatrixAt(r,t0),this.mesh.setColorAt(r,ps.set("#ffffff"));this.next=0,t.add(this.mesh)}spawn(){let t=this.items.length;for(let n=0;n<t;n++){let s=(this.next+n)%t;if(!this.items[s].alive)return this.next=(s+1)%t,this.reset(this.items[s])}let e=this.items[this.next];return this.next=(this.next+1)%t,this.reset(e)}reset(t){return t.alive=!0,t.age=0,t.rest=!1,t.burn=0,t.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),t.spin.set(ae(-2,2),ae(-2,2),ae(-2,2)),t}write(t,e,n,s,r,a){jp.set(e.rot.x,e.rot.y,e.rot.z),Qp.setFromEuler(jp),Jp.compose(e.p,Qp,f1.set(n,s,r)),this.mesh.setMatrixAt(t,Jp),a&&this.mesh.setColorAt(t,a)}hide(t){this.mesh.setMatrixAt(t,t0)}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.items.forEach((t,e)=>{t.alive=!1,this.hide(e)}),this.flush()}},Rc=class{constructor(t,e){this.world=e,this.group=new mt,t.add(this.group);let n=new jn(1,0);this.fire=new Ur(this.group,n,new Ze({color:"#ffffff",side:$e}),140),this.flames=new Ur(this.group,n,new Ze({color:"#ffffff"}),160),this.smoke=new Ur(this.group,n,new de({color:"#ffffff",flatShading:!0}),240),this.debris=new Ur(this.group,new me(1,1,1),new de({color:"#ffffff",flatShading:!0}),44),this.debris.mesh.castShadow=!0,this.light=new Aa("#ff9a3c",0,0,2),this.group.add(this.light),this.origin=new C,this.active=!1,this.t=0,this.water=!1,this._flameAcc=0,this._smokeAcc=0}groundY(t,e){return this.world.groundAt(t,e,Ac).h}start(t,e){this.clear(),this.active=!0,this.t=0;let n=this.groundY(t.x,t.z);this.water=Ac.type==="water",this.origin.set(t.x,Math.max(t.y,n+.8),t.z),this.light.position.copy(this.origin).y+=3;let s=e.clone().multiplyScalar(.18);s.y=Math.max(0,s.y);let r=new C;for(let c=0;c<12;c++){let l=this.fire.spawn();l.p.copy(this.origin).addScaledVector(zs(r),1.2),l.v.copy(zs(r)).multiplyScalar(ae(3,8)).add(s),l.size=ae(2.2,3.6),l.life=ae(.35,.7)}let a=this.water?50:110;for(let c=0;c<a;c++){let l=this.fire.spawn();l.p.copy(this.origin).addScaledVector(zs(r),ae(.5,2.5)),zs(r),r.y=Math.abs(r.y)*.8+.25,l.v.copy(r.normalize()).multiplyScalar(ae(6,28)).add(s),l.size=ae(.8,2.3),l.life=ae(.9,2.2)}let o=["#f2f2f0","#f2f2f0","#f2f2f0","#2e5fa8","#9aa0a6","#3a3d42"];for(let c=0;c<40;c++){let l=this.debris.spawn();l.p.copy(this.origin).addScaledVector(zs(r),1),zs(r),r.y=Math.abs(r.y)*1.2+.35;let h=c<6||this.water&&c<12;l.v.copy(r.normalize()).multiplyScalar(this.water&&h?ae(3,9):ae(6,26)).add(s),l.dim.set(ae(.15,.6),ae(.04,.25),ae(.2,.9)).multiplyScalar(h?2.4:1),l.spin.multiplyScalar(ae(2,6)),l.color.set(o[c%o.length]),l.burn=Math.random()<.6?ae(2,6):0,l.base=l.color.clone()}if(this.water)for(let c=0;c<70;c++){let l=this.smoke.spawn();l.p.copy(this.origin).addScaledVector(zs(r),1.5),l.p.y=this.origin.y,l.v.set(ae(-5,5),ae(10,24),ae(-5,5)).add(s),l.size=ae(.8,1.8),l.life=ae(1.4,2.6),l.color.set("#f4f8fb"),l.kind="spray"}}update(t){if(!this.active)return;this.t+=t;let e=this.t,n=new C,s=this.water?0:Math.max(.25,1-e/40),r=2600*Math.exp(-e*4);if(this.light.intensity=r+(e>.3?220*s*(.75+.25*Math.sin(e*23)*Math.sin(e*7.3)):0),this.fire.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){if(l.alive=!1,this.fire.hide(h),!this.water&&Math.random()<.35){let x=this.smoke.spawn();x.p.copy(l.p),x.v.set(ae(-1,1),ae(2,4),ae(-1,1)),x.size=l.size*.4,x.life=ae(3,6),x.color.set("#4a4542"),x.kind="smoke"}return}l.v.multiplyScalar(Math.max(0,1-2.6*t)),l.v.y+=5*t,l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t*.3);let d=.45+1.4*(1-(1-Math.min(1,u*2.5))**2),f=u>.75?Math.max(0,(1-u)/.25):1,p=l.size*d*(.35+.65*f);this.fire.write(h,l,p,p*.9,p,e0(g1,u,ps))}),!this.water&&e>.25)for(this._flameAcc+=t*40*s;this._flameAcc>=1;){this._flameAcc-=1;let l=this.flames.spawn(),h=Math.random()<.3?this.debris.items[Math.floor(Math.random()*12)]:null;h&&h.alive&&h.rest?l.p.copy(h.p):l.p.copy(this.origin).add(n.set(ae(-2.5,2.5),0,ae(-2.5,2.5))),l.p.y=Math.max(l.p.y,this.groundY(l.p.x,l.p.z))+ae(0,.6),l.v.set(ae(-.6,.6),ae(2,4.5),ae(-.6,.6)),l.size=ae(.8,2)*(h?.5:1),l.life=ae(.5,1.2)}if(this.flames.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){l.alive=!1,this.flames.hide(h);return}l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t);let d=l.size*Math.sin(Math.PI*Math.min(1,u*1.15+.08));this.flames.write(h,l,d*.8,d*1.5,d*.8,e0(_1,u,ps))}),!this.water&&e>.4)for(this._smokeAcc+=t*9*Math.max(.4,s);this._smokeAcc>=1;){this._smokeAcc-=1;let l=this.smoke.spawn();l.p.copy(this.origin).add(n.set(ae(-1.5,1.5),ae(.5,2),ae(-1.5,1.5))),l.v.set(ae(-.5,.5),ae(3,5),ae(-.5,.5)),l.size=ae(.7,1.3),l.life=ae(7,11),l.color.set(Math.random()<.5?"#383634":"#4a4643"),l.kind="smoke"}let a=this.world.wind,o=Math.sin((a.fromDeg+180)*Math.PI/180)*(a.speed+1.2),c=-Math.cos((a.fromDeg+180)*Math.PI/180)*(a.speed+1.2);this.smoke.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){l.alive=!1,this.smoke.hide(h);return}if(l.kind==="spray"){l.v.y-=9.81*t,l.p.addScaledVector(l.v,t);let g=l.size*(1+u)*(u>.6?(1-u)/.4:1);this.smoke.write(h,l,g,g,g,l.color);return}let d=Math.min(1,l.age/3);l.p.x+=(l.v.x+o*d)*t,l.p.z+=(l.v.z+c*d)*t,l.p.y+=l.v.y*t,l.v.multiplyScalar(Math.max(0,1-.15*t)),l.rot.addScaledVector(l.spin,t*.15);let f=1+u*3.2,p=u>.8?(1-u)/.2:Math.min(1,l.age*3),x=l.size*f*p;ps.copy(l.color).lerp(p1,u*.8),this.smoke.write(h,l,x,x*.85,x,ps)}),this.debris.items.forEach((l,h)=>{if(l.alive){if(l.age+=t,!l.rest){l.v.y-=9.81*t,l.v.multiplyScalar(Math.max(0,1-.08*t)),l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t);let u=this.groundY(l.p.x,l.p.z)+l.dim.y*.5;if(l.p.y<u){if(l.p.y=u,Ac.type==="water"){if(h>=12){l.alive=!1,this.debris.hide(h);return}l.rest=!0,l.burn=0,l.rot.x=0,l.rot.z=0,l.p.y=Ac.h+l.dim.y*.3}l.v.y=Math.abs(l.v.y)*.3,l.v.x*=.5,l.v.z*=.5,l.spin.multiplyScalar(.5),l.v.lengthSq()<1.5&&(l.rest=!0,l.rot.x=0,l.rot.z=0)}}if(l.burn>0){let u=Math.min(1,l.age/l.burn);ps.copy(l.base).lerp(m1,u)}else ps.copy(l.color);this.debris.write(h,l,l.dim.x,l.dim.y,l.dim.z,ps)}}),this.fire.flush(),this.flames.flush(),this.smoke.flush(),this.debris.flush()}clear(){this.active=!1,this.light.intensity=0,this._flameAcc=this._smokeAcc=0;for(let t of[this.fire,this.flames,this.smoke,this.debris])t.clear()}};var x1=`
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
  </div>`,Cc=class{constructor(){this.el=document.createElement("div"),this.el.id="hud",this.el.className="hidden",this.el.innerHTML=x1,document.body.appendChild(this.el),this.k={};for(let t of this.el.querySelectorAll("[data-k]"))this.k[t.dataset.k]=t;this.visible=!1,this.acc=0,this.cache={}}show(t){t!==this.visible&&(this.visible=t,this.el.classList.toggle("hidden",!t),this.acc=1)}set(t,e,n="textContent"){let s=t+n;this.cache[s]!==e&&(this.cache[s]=e,this.k[t][n]=e)}update(t,e,n){if(!this.visible||(this.acc+=t,this.acc<1/15))return;this.acc=0;let s=e.fm,r=s.state,a=s.spec,o=s.controls,c=a.engine.type==="jet";this.set("ias",String(Math.max(0,Math.round(r.iasKt||0)))),this.set("alt",Math.round(r.altFt||0).toLocaleString("de-DE")),this.set("hdg",String(Math.round(r.hdg||0)%360).padStart(3,"0"));let l=Math.round((r.vsFpm||0)/10)*10;this.set("vs",`${l>0?"\u25B2":l<0?"\u25BC":"\u25CF"} ${Math.abs(l).toLocaleString("de-DE")} ft/min`),this.set("agl",!r.onGround&&r.aglFt<2500?`Boden ${Math.round(r.aglFt)} ft`:""),this.set("mach",c?`Mach ${(r.mach||0).toFixed(2)}`:`${Math.round(s.rpm)} U/min`),this.set("gload",`${(r.gLoad||1).toFixed(1)} g \xB7 \u03B1 ${Math.round((r.alpha||0)*57.3)}\xB0`);let h=Math.round(o.throttle*100);this.set("thr",`${h} %`),this.k.thrBar.style.width=`${h}%`,this.k.thrBar.classList.toggle("ab",c&&s.ab>.05),this.set("eng",s.engineRunning?c&&s.ab>.05?"NACHBRENNER":"":"MOTOR AUS"),this.set("flaps",a.flaps.none?"\u2013":a.flaps.labels[s.flapIndex]+(s.flapsMoving?" \u2026":"")),this.set("gear",a.gear.retractable?s.gearPos>.99?"AUSGEFAHREN":s.gearPos<.01?"eingefahren":"f\xE4hrt \u2026":"fest");let u=s.fuel.left+s.fuel.right;this.set("fuel",`${Math.round(u/a.fuel.capacity*100)} %`);let d=[];s.maneuver&&d.push('<span class="hud-badge man">MAN\xD6VER</span>'),s.assist||d.push('<span class="hud-badge">FLUGHILFE AUS</span>'),this.set("badges",d.join(""),"innerHTML");let f=[];o.parkingBrake?f.push('<span class="hud-badge">PARKBREMSE</span>'):o.brake>0&&f.push('<span class="hud-badge">BREMSE</span>'),this.set("badges2",f.join(""),"innerHTML");let p="";!r.onGround&&r.vsFpm<-1e3&&r.aglFt<3e3&&r.aglFt/(-r.vsFpm/60)<6?p="PULL UP":r.stall&&!s.maneuver?p="STALL":a.gear.retractable&&!r.onGround&&s.gearPos<.99&&r.aglFt<1e3&&r.vsFpm<-200&&r.iasKt<200?p="FAHRWERK!":!s.engineRunning&&!s.crashed?p="MOTOR AUS":u<a.fuel.capacity*.1&&(p="WENIG SPRIT"),this.set("warn",p),this.k.warn.classList.toggle("on",!!p);let x=e.panel.efb,g=x&&x.flash&&x.flash.until>performance.now()?x.flash:null;if(this.set("flash",g?g.text:""),this.k.flash.classList.toggle("on",!!g),x){let m=x.page;this.set("efbHead",m.header||""),this.set("efbTitle",m.title||""),this.set("efbBody",m.body||""),this.k.efbCard.classList.toggle("task",!!n)}}};var Pc=[{id:"c172",name:"Cessna 172 Skyhawk",spec:kp,available:!0,info:"Schulflugzeug \xB7 festes Fahrwerk \xB7 124 kt"},{id:"cub",name:"Piper J-3 Cub",spec:Gp,available:!0,info:"Spornrad-Klassiker \xB7 65 PS \xB7 70 kt"},{id:"baron",name:"Beechcraft Baron 58",available:!1,info:"Zweimot \xB7 Einziehfahrwerk \xB7 bald verf\xFCgbar"},{id:"f22",name:"F-22 Raptor",spec:Xp,available:!0,info:"Kampfjet \xB7 Nachbrenner \xB7 Schubvektor"},{id:"a320",name:"Airbus A320neo",spec:Yp,available:!0,info:"Verkehrsflugzeug \xB7 2 Triebwerke \xB7 Fly-by-Wire"}],n0={low:{pixelRatio:.75,shadowSize:1024},medium:{pixelRatio:1.25,shadowSize:2048},high:{pixelRatio:2,shadowSize:4096}},Ic=class{constructor(t,e){this.canvas=t,this.ui=e,this.renderer=new Kl({canvas:t,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=xn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ts,this.scene=new ia,this.camera=new yn(je.fov,1,.03,6e4),this.menuCam=new yn(55,1,1,6e4),this.input=new bc(t),this.audio=new Ec,this.voice=new wc,this.state="loading",this.lastT=performance.now(),this.menuT=0,this.crashTimer=0,this.tutorial=null,this.flightCfg=null,this.ignoreUnlock=!1,window.addEventListener("resize",()=>this.resize()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.state==="flying"&&!this.ignoreUnlock&&this.pause(),this.ignoreUnlock=!1}),t.addEventListener("click",()=>{this.state==="flying"&&!this.input.locked&&this.input.requestLock()})}async load(t){let e=()=>new Promise(r=>setTimeout(r,16));t(.05,"Insel wird erzeugt \u2026"),await e(),this.world=new ac(this.scene),t(.4,"Flugh\xE4fen & W\xE4lder \u2026"),await e();let n=Pn("#ffffff",{vertexColors:!0}),s=r=>{let o=r()<.3?Wp(Math.floor(r()*4)):zp(Math.floor(r()*4)),c=rp(o,n);return c.castShadow=!0,c.receiveShadow=!0,c};this.world.buildDetails(s,Uc[je.trees]??1),t(.7,"Karten & Instrumente \u2026"),await e(),this.mapImage=this.world.createMapImage(1024),this.player=null,this.setAircraft("c172"),this.player.model.visible=!1,this.explosion=new Rc(this.scene,this.world),this.crashCam=null,this.hud=new Cc,this.world.setEnvironment({time:"evening",clouds:"few",wind:"light"}),this.applySettings(),t(.95,"Shader werden vorbereitet \u2026"),await e(),this.resize(),this.renderer.compile(this.scene,this.menuCam),t(1,"Bereit"),this.state="menu",this.loop()}applySettings(){let t=n0[je.quality]||n0.medium;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatio)),this.world.sky.setShadows(!!je.shadows,t.shadowSize),this.renderer.shadowMap.enabled=!!je.shadows,this.renderer.shadowMap.needsUpdate=!0,this.scene.traverse(e=>{e.material&&!Array.isArray(e.material)&&(e.material.needsUpdate=!0)}),this.camera.fov=je.fov,this.camera.updateProjectionMatrix(),this.audio.setVolume(je.volume),this.voice.enabled=!!je.voice,this.player&&(this.player.fm.assist=je.assist!==!1),this.resize()}rebuildTrees(){this.world.scenery.buildTrees(Uc[je.trees]??1)}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1);for(let n of[this.camera,this.menuCam])n.aspect=t/e,n.updateProjectionMatrix()}startPosition(t,e){let n=this.world.wind,s=t.length,r=!1;n.speed>0&&(e==="runway"||e==="final"||e==="air")&&(r=Math.cos(Ke.degToRad(n.fromDeg-t.heading))<-.1);let a=r?-1:1,o=(t.heading+(r?180:0))%360,c=new C;switch(e){case"apron":{let l=t.apron.s1-35,h=(t.apron.t0+t.apron.t1)/2-t.side*10;return t.toWorld(l,h,c),{x:c.x,z:c.z,headingDeg:(t.heading-90*t.side+360)%360,onGround:!0}}case"air":{let l=this.player.spec.starts?.air||{speed:50,throttle:.62,agl:490};return t.toWorld(a*(-s/2-4500),0,c),{x:c.x,z:c.z,y:t.elev+l.agl,headingDeg:o,onGround:!1,speed:l.speed,throttle:l.throttle,pitchDeg:0,gearUp:!!l.gearUp}}case"final":{let l=this.player.spec.starts?.final||{speed:36,throttle:.3,flapIndex:1,dist:2600},h=Math.tan(Ke.degToRad(3)),u=300;for(let d=300;d<=l.dist&&(t.toWorld(a*(-s/2-d),0,c),!(t.elev+d*h+18-this.world.groundAt(c.x,c.z,{}).h<40));d+=100)u=d;return u=Math.max(u,Math.min(l.dist,1200)),t.toWorld(a*(-s/2-u),0,c),{x:c.x,z:c.z,y:t.elev+u*Math.tan(Ke.degToRad(3))+18,headingDeg:o,onGround:!1,speed:l.speed,throttle:l.throttle,flapIndex:l.flapIndex,pitchDeg:-3}}default:return t.toWorld(a*(-s/2+28),0,c),{x:c.x,z:c.z,headingDeg:o,onGround:!0}}}setAircraft(t){let e=Pc.find(n=>n.id===t&&n.available)||Pc[0];this.player&&this.player.spec===e.spec||(this.player&&(this.camera.parent&&this.camera.parent.remove(this.camera),this.player.dispose(this.scene)),this.player=new Mc(this.scene,this.world,e.spec,this.mapImage),this.player.head.add(this.camera),this.camera.position.set(0,0,0),this.camera.quaternion.identity(),this.player.fm.assist=je.assist!==!1,this.player.setView(this.viewMode||"cockpit"),this.player.fm.maneuver=!!this.maneuverMode)}startFlight(t){this.setAircraft(t.aircraft||"c172"),this.flightCfg=t,this.audio.init(),this.world.setEnvironment({time:t.time,clouds:t.clouds,wind:t.wind});let e=this.world.airportById(t.airport);this.startAirport=e;let n=this.startPosition(e,t.start),s=this.player.fm;if(s.reset(n),(t.parkingBrake||t.start==="apron")&&(s.controls.parkingBrake=!0),this.endCrashCam(),this.player.model.visible=!0,this.player.resetView(),this.player.acc=0,this.player.shake=0,this.player.input={elevator:0,aileron:0,rudder:0},this.player.panel.efb.flash=null,this.crashTimer=0,this.tutorial=null,this.voice.stop(),t.lesson){let r=Ja.find(a=>a.id===t.lesson);this.tutorial=new Tc(r,this)}else this.freeflightPage(!0);this.input.reset(),this.input.enabled=!0,this.state="flying",this.input.requestLock(),this.ui.onFlightStarted()}freeflightPage(t){let e=this.player.fm,n=this.world.nearestAirport(e.pos.x,e.pos.z),s=n.airport,r=Math.atan2(s.x-e.pos.x,-(s.z-e.pos.z))*180/Math.PI;r<0&&(r+=360);let a=this.world.wind,o=a.speed>0?`Wind ${String(Math.round(a.fromDeg)).padStart(3,"0")}\xB0 / ${Math.round(a.speed*1.944)} kt`:"Wind ruhig";this.player.panel.efb.setPage({header:`FREEFLIGHT \xB7 ${this.player.spec.short||(this.player.spec.id==="cub"?"J-3 CUB":"C172")}`,progress:"",title:n.dist<2500?`${s.name} (${s.id})`:`N\xE4chster Platz: ${s.name}`,body:`${(n.dist/1852).toFixed(1)} NM \xB7 Kurs ${String(Math.round(r)%360).padStart(3,"0")}\xB0 \xB7 Piste ${s.numberA}/${s.numberB}
${o} \xB7 Platzh\xF6he ${Math.round(s.elev*3.281)} ft`,footer:e.maneuver?"MAN\xD6VERMODUS \xB7 M zum Ausschalten":this.player.spec.efbFooter||(this.player.spec.flaps.none?"B Bremse (vorsichtig!) \xB7 P Parkbremse \xB7 Q/E am Boden lenken":"F Klappen \xB7 B Bremse \xB7 P Parkbremse \xB7 \u2191\u2193 Trimm"),accent:"#3a8ee6"})}freeflightPageSafe(){this.tutorial||this.freeflightPage(!1)}restart(){this.flightCfg&&(this.ui.hideOverlays(),this.startFlight(this.flightCfg))}pause(){this.state==="flying"&&(this.state="paused",this.input.enabled=!1,document.pointerLockElement&&(this.ignoreUnlock=!0,this.input.releaseLock()),this.audio.mute(!0),window.speechSynthesis&&window.speechSynthesis.pause(),this.ui.onPause())}resume(){this.state==="paused"&&(this.state="flying",this.input.reset(),this.input.enabled=!0,this.lastT=performance.now(),window.speechSynthesis&&window.speechSynthesis.resume(),this.input.requestLock())}toMenu(){this.state="menu",this.input.enabled=!1,this.ignoreUnlock=!0,this.input.releaseLock(),this.audio.mute(!0),this.voice.stop(),this.endCrashCam(),this.player.model.visible=!1,this.world.setEnvironment({time:"evening",clouds:"few",wind:"light"})}startCrash(){let t=this.player,e=t.fm,n=this.camera;t.model.updateMatrixWorld(!0),this.explosion.start(e.pos,e.vel),this.scene.attach(n);let s=this.world.wind.fromDeg*Math.PI/180,r=new C(Math.sin(s),0,-Math.cos(s)),a=e.vel.clone().setY(0).negate(),o=new C().copy(r).applyAxisAngle(Ce.DEFAULT_UP,.9),c=new C().copy(r).applyAxisAngle(Ce.DEFAULT_UP,-.9),l=a.lengthSq()>1&&c.dot(a)>o.dot(a)?c:o;this.crashCam={t:0,from:n.position.clone(),fromQ:n.quaternion.clone(),target:this.explosion.origin.clone(),back:l,ang:0,hidden:!1,look:new Ce,end:new C,g:{}};let h=document.getElementById("flash");h&&(h.classList.remove("go"),h.offsetWidth,h.classList.add("go"))}updateCrash(t){let e=this.crashCam;if(!e)return;e.t+=t,this.explosion.update(t),!e.hidden&&e.t>.12&&(this.player.model.visible=!1,e.hidden=!0);let n=this.camera,s=fi(.15,1.9,e.t);e.ang+=t*.035*s,e.end.copy(e.back).applyAxisAngle(Ce.DEFAULT_UP,e.ang).multiplyScalar(32).add(e.target),e.end.y+=12,e.end.y=Math.max(e.end.y,this.world.groundAt(e.end.x,e.end.z,e.g).h+4),n.position.copy(e.from).lerp(e.end,s),e.look.position.copy(n.position),e.look.lookAt(e.target.x,e.target.y+2.5,e.target.z),e.look.rotateY(Math.PI),n.quaternion.copy(e.fromQ).slerp(e.look.quaternion,s);let r=Math.max(0,1-e.t/1.6)**2*.5;r>0&&n.position.add(new C(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(r))}endCrashCam(){this.crashCam=null,this.explosion&&this.explosion.clear(),this.camera.parent!==this.player.head&&this.player.head.add(this.camera),this.camera.position.set(0,0,0),this.camera.quaternion.identity()}handleKeys(){let t=this.player.fm,e=this.player.panel.efb;for(let n of this.input.takePresses())switch(n){case"KeyF":{if(this.player.spec.flaps.none){e.showFlash("Keine Klappen an diesem Flugzeug",2.5,"#ffb3a8");break}let s=t.cycleFlaps(1);this.audio.click(),e.showFlash(`Klappen: ${this.player.spec.flaps.labels[s]}`,2);break}case"KeyG":this.player.spec.gear.retractable?t.state.onGround&&t.gearDown?e.showFlash("Fahrwerk gesperrt: Flugzeug steht am Boden",2.5,"#ffb3a8"):(t.gearDown=!t.gearDown,this.audio.click(),e.showFlash(t.gearDown?"Fahrwerk wird ausgefahren":"Fahrwerk wird eingefahren",2)):e.showFlash("Festes Fahrwerk \u2013 nicht einziehbar",2.5,"#ffb3a8");break;case"KeyP":t.controls.parkingBrake=!t.controls.parkingBrake,this.audio.click(),e.showFlash(t.controls.parkingBrake?"Parkbremse gesetzt":"Parkbremse gel\xF6st",2);break;case"KeyV":this.player.resetView();break;case"KeyM":this.maneuverMode=t.maneuver=!t.maneuver,this.audio.click(),e.showFlash(t.maneuver?"Man\xF6vermodus AN \u2013 Begrenzer aus":"Man\xF6vermodus AUS",3,t.maneuver?"#ffcf5a":void 0),this.freeflightPageSafe();break;case"KeyK":this.viewMode=this.player.view==="chase"?"cockpit":"chase",this.player.setView(this.viewMode),this.audio.click();break;case"KeyR":t.crashed&&this.restart();break;case"Escape":this.pause();break;default:break}}handleEvents(){let t=this.player.fm;for(let e of t.events)if(e.type==="touch"){let n=Math.round(-e.vs*196.85),s=Math.min(1,Math.max(0,n/700));if(this.audio.touchdown(s),this.player.shake=Math.max(this.player.shake,s*.6),t._airborneTime>5){let r="Harte Landung!",a="#ffb3a8";n<120?(r="Butterweich!",a="#9ff0b5"):n<300?(r="Gute Landung",a="#9ff0b5"):n<550&&(r="Etwas hart",a="#ffe38a"),this.player.panel.efb.showFlash(`${r}  ${n} ft/min`,5,a),t._airborneTime=0}}else e.type==="scrape"?this.audio.scrape():e.type==="crash"&&(this.audio.crash(),this.audio.explosion(),this.player.shake=1.2,this.crashTimer=4.2,this.startCrash(),this.voice.stop());t.events.length=0}loop(){requestAnimationFrame(()=>this.loop());let t=performance.now(),e=Math.min(.05,Math.max(0,(t-this.lastT)/1e3));this.lastT=t;let n=this.camera;if(this.state==="flying"||this.state==="paused"){let s=this.player;this.state==="flying"&&(this.handleKeys(),s.fm.crashed||s.handleInput(this.input,e,je),s.stepPhysics(e),this.handleEvents(),this.tutorial?this.tutorial.update(e):Math.floor(this.world.time)!==Math.floor(this.world.time-e)&&this.freeflightPage(!1),this.crashTimer>0&&(this.crashTimer-=e,this.crashTimer<=0&&(this.state="paused",this.input.enabled=!1,this.ignoreUnlock=!0,this.input.releaseLock(),this.audio.mute(!0),this.ui.onCrash(s.fm.crashReason))),this.world.update(e),this.audio.update(s.fm)),this.crashCam&&this.updateCrash(e);let r=this.state==="flying"&&(this.input.rightDown||this.input.key("KeyC"));s.updateVisuals(this.state==="flying"?e:0,this.camera,this.state==="flying"?this.input:null,je,r,!this.crashCam),this.world.sky.update(this.camera,s.fm.pos),this.hud.show(this.state==="flying"&&s.view==="chase"&&!this.crashCam&&!s.fm.crashed),this.hud.update(e,s,!!this.tutorial)}else if(this.state==="menu"){this.hud.show(!1),n=this.menuCam,this.menuT+=e;let s=this.menuT*.018+2.2,r=7200,a=1e3,o=1500;this.menuCam.position.set(a+Math.cos(s)*r,620+Math.sin(this.menuT*.05)*80,o+Math.sin(s)*r);let c=s+.65;this.menuCam.lookAt(a+Math.cos(c)*r*.45,180,o+Math.sin(c)*r*.45),this.world.update(e),this.world.sky.update(this.menuCam,this.menuCam.position)}this.renderer.render(this.scene,n)}};var Le=(i,t=document)=>t.querySelector(i),gi=(i,t=document)=>[...t.querySelectorAll(i)],y1=[["W / S","Nase runter / hoch"],["A / D","Rollen links / rechts"],["Q / E","Seitenruder links / rechts"],["Leertaste / Shift","Mehr / weniger Schub (Jet: \xFCber 85 % Nachbrenner)"],["F","Klappen: Fliegen \u2192 Abheben \u2192 Landen"],["G","Fahrwerk ein- / ausfahren (F-22)"],["B (halten)","Radbremse"],["P","Parkbremse"],["Pfeil \u2191 / \u2193","Trimmung Nase runter / hoch"],["Maus","Umschauen (Klick ins Bild f\xE4ngt die Maus)"],["Rechte Maustaste / C","Zoom (Instrumente ablesen)"],["Mausrad","Stufenloser Zoom"],["K","Kamera: Cockpit / Au\xDFenansicht"],["M","Man\xF6vermodus: freie Steuerung ohne Begrenzer"],["V","Blick zentrieren"],["Esc","Pause / Men\xFC"],["iPad: wischen","Umschauen"],["iPad: 2 Finger spreizen","Zoom"],["iPad: Doppeltipp / 3 Finger","Blick zentrieren / Pause"]],Lc=class{constructor(){this.game=null,this.free={aircraft:"c172",airport:"SFI",start:"runway",time:"noon",clouds:"few",wind:"calm"},this.returnTo="main",this.build()}attach(t){this.game=t}build(){Le("#aircraft-list").innerHTML=Pc.map(e=>`
      <button class="card ${e.available?"":"locked"} ${e.id===this.free.aircraft?"selected":""}" data-aircraft="${e.id}" ${e.available?"":"disabled"}>
        <div class="card-icon">${v1(e.id)}</div>
        <div class="card-title">${e.name}</div>
        <div class="card-sub">${e.info}</div>
        ${e.available?"":'<em class="badge">BALD</em>'}
      </button>`).join(""),Le("#airport-list").innerHTML=_u.map(e=>`
      <button class="row ${e.id===this.free.airport?"selected":""}" data-airport="${e.id}">
        <b>${e.id}</b><span>${e.name}</span><small>${e.length} m \xB7 ${e.surface==="grass"?"Gras":"Asphalt"}</small>
      </button>`).join(""),Le("#lesson-list").innerHTML=Ja.map((e,n)=>`
      <button class="lesson" data-lesson="${e.id}">
        <div class="lesson-num">${n+1}</div>
        <div><div class="card-title">${e.title.split(": ")[1]}</div><div class="card-sub">${e.desc}</div></div>
        <div class="go">Start \u203A</div>
      </button>`).join("");let t=y1.map(([e,n])=>`<div class="key"><kbd>${e}</kbd><span>${n}</span></div>`).join("");gi(".controls-ref").forEach(e=>{e.innerHTML=t}),gi("[data-go]").forEach(e=>e.addEventListener("click",()=>this.show(e.dataset.go))),gi("[data-back]").forEach(e=>e.addEventListener("click",()=>this.show(this.returnTo==="pause"&&e.closest("#scr-settings")?"pause":"main"))),gi("[data-aircraft]").forEach(e=>e.addEventListener("click",()=>this.pick("aircraft",e))),gi("[data-airport]").forEach(e=>e.addEventListener("click",()=>this.pick("airport",e))),gi(".seg").forEach(e=>{let n=e.dataset.key;gi("button",e).forEach(s=>{s.dataset.v===this.free[n]&&s.classList.add("selected"),s.addEventListener("click",()=>{gi("button",e).forEach(r=>r.classList.remove("selected")),s.classList.add("selected"),this.free[n]=s.dataset.v})})}),Le("#btn-fly").addEventListener("click",()=>this.game.startFlight({...this.free})),gi("[data-lesson]").forEach(e=>e.addEventListener("click",()=>{let n=Ja.find(s=>s.id===e.dataset.lesson);this.game.startFlight({airport:n.start.airport,start:n.start.start,parkingBrake:n.start.parkingBrake,time:"noon",clouds:"few",wind:"calm",lesson:n.id})})),Le("#btn-resume").addEventListener("click",()=>{this.hideOverlays(),this.game.resume()}),Le("#btn-restart").addEventListener("click",()=>this.game.restart()),Le("#btn-pause-settings").addEventListener("click",()=>{this.returnTo="pause",Le("#pause").classList.add("hidden"),this.show("settings")}),Le("#btn-pause-menu").addEventListener("click",()=>{this.hideOverlays(),this.game.toMenu(),this.show("main")}),Le("#btn-crash-restart").addEventListener("click",()=>this.game.restart()),Le("#btn-crash-menu").addEventListener("click",()=>{this.hideOverlays(),this.game.toMenu(),this.show("main")}),this.buildSettings()}pick(t,e){gi(`[data-${t}]`).forEach(n=>n.classList.remove("selected")),e.classList.add("selected"),this.free[t]=e.dataset[t]}buildSettings(){let t=(e,n,s=a=>a,r)=>{let a=Le(e);a.type==="checkbox"?a.checked=!!je[n]:a.value=je[n];let o=Le(`${e}-val`),c=()=>{o&&(o.textContent=a.type==="range"?n==="volume"?Math.round(a.value*100)+"%":n==="fov"?a.value+"\xB0":Number(a.value).toFixed(1):"")};c(),a.addEventListener("input",()=>{je[n]=a.type==="checkbox"?a.checked:s(a.value),c(),Yu(),this.game&&this.game.world&&(this.game.applySettings(),r&&r())})};t("#set-quality","quality"),t("#set-shadows","shadows"),t("#set-trees","trees",e=>e,()=>this.game.rebuildTrees()),t("#set-fov","fov",Number),t("#set-mouse","mouseSens",Number),t("#set-control","controlSens",Number),t("#set-invert","invertY"),t("#set-assist","assist"),t("#set-volume","volume",Number),t("#set-voice","voice")}show(t){if(Le("#menu").classList.remove("hidden"),gi("#menu .screen").forEach(e=>e.classList.add("hidden")),t==="pause"){Le("#menu").classList.add("hidden"),Le("#pause").classList.remove("hidden"),this.returnTo="main";return}t==="main"&&(this.returnTo="main"),Le(`#scr-${t}`).classList.remove("hidden"),Le("#menu").classList.toggle("dim",this.returnTo==="pause")}setLoading(t,e){Le("#load-bar").style.width=`${Math.round(t*100)}%`,Le("#load-text").textContent=e,t>=1&&setTimeout(()=>{Le("#loading").classList.add("gone"),(!this.game||this.game.state==="menu")&&this.show("main")},250)}onFlightStarted(){this.hideOverlays(),Le("#menu").classList.add("hidden")}onPause(){this.returnTo="main",Le("#pause").classList.remove("hidden")}onCrash(t){Le("#crash-reason").textContent=t||"Das Flugzeug ist abgest\xFCrzt.",setTimeout(()=>Le("#crash").classList.remove("hidden"),200)}hideOverlays(){Le("#pause").classList.add("hidden"),Le("#crash").classList.add("hidden"),Le("#fade").classList.remove("on"),Le("#menu").classList.add("hidden"),Le("#menu").classList.remove("dim")}};function v1(i){let t={c172:'<path d="M8 30h48M30 30l-4-14h8l-4 14M30 30v20M22 50h16" />',cub:'<path d="M10 28h44M32 28v22M24 50h16M32 14v14" />',baron:'<path d="M6 30h52M18 26v8M46 26v8M32 18v32M24 50h16" />',jet:'<path d="M32 8v44M12 36l20-10 20 10M24 52h16" />',a320:'<path d="M32 6c3 0 4 3 4 7v13l18 10v5l-18-5v12l7 5v4l-11-3-11 3v-4l7-5V36l-18 5v-5l18-10V13c0-4 1-7 4-7z" />',f22:'<path d="M32 6l5 14 15 16v6l-15-3-2 9 7 5v4H22v-4l7-5-2-9-15 3v-6l15-16z" />'};return`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${t[i]||t.c172}</svg>`}qu();var Du=new Lc,M1=document.getElementById("game"),Dc;try{Dc=new Ic(M1,Du)}catch(i){throw document.getElementById("load-text").textContent="WebGL wird von diesem Browser nicht unterst\xFCtzt.",i}Du.attach(Dc);window.__game=Dc;Dc.load((i,t)=>Du.setLoading(i,t)).catch(i=>{console.error(i),document.getElementById("load-text").textContent="Fehler beim Laden: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
