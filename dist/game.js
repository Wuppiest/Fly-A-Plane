(()=>{var Au="flyaplane.settings.v1",Op={quality:"medium",shadows:!0,fov:62,mouseSens:1,invertY:!1,volume:.8,voice:!0,trees:"normal",controlSens:1,assist:!0},Ye={...Op};function Ru(){try{let i=localStorage.getItem(Au);i&&Object.assign(Ye,JSON.parse(i))}catch{}return Ye}function Cu(){try{localStorage.setItem(Au,JSON.stringify(Ye))}catch{}}var _c={few:.4,normal:1,many:1.8};var ld=0,jc=1,cd=2;var ds=1,hd=2,js=3,ui=0,je=1,He=2,fs=0,tr=1,th=2,eh=3,nh=4,ud=5;var ps=100,dd=101,fd=102,pd=103,md=104,gd=200,_d=201,xd=202,yd=203,ih=204,sh=205,vd=206,Md=207,Sd=208,bd=209,Ed=210,wd=211,Td=212,Ad=213,Rd=214,co=0,ho=1,uo=2,Hs=3,fo=4,po=5,mo=6,go=7,pa=0,Cd=1,Pd=2,di=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,uh=7;var dh=300,ms=301,er=302,Xo=303,qo=304,Ti=1e3,li=1001,_o=1002,on=1003,Id=1004;var ma=1005;var Mn=1006,Yo=1007;var Pi=1008;var Rn=1009,fh=1010,ph=1011,nr=1012,Zo=1013,ti=1014,qn=1015,ei=1016,$o=1017,Ko=1018,gs=1020,mh=35902,gh=35899,_h=1021,xh=1022,ni=1023,Ai=1026,Ii=1027,Jo=1028,Qo=1029,Ki=1030,jo=1031;var tl=1033,ga=33776,_a=33777,xa=33778,ya=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,va=37490,hl=37491,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,yl=37816,vl=37817,Ml=37818,Sl=37819,bl=37820,El=37821,wl=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,Ma=36285,Pl=36286;var Dr=2300,xo=2301,oo=2302,Hc=2303,Gc=2400,Vc=2401,Wc=2402;var Ld=3200;var Sa=0,Dd=1,Li="",hn="srgb",Nr="srgb-linear",Fr="linear",we="srgb";var lo=7680;var Nd=519,Fd=512,Ud=513,Od=514,yh=515,Bd=516,kd=517,vh=518,Mh=519,zd=35044,Sh=35048;var bh="300 es",Vn=2e3,Gs=2001;function Bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Ur("canvas");return i.style.display="block",i}var Pu={},Vs=null;function Eh(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function Gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Gd(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Gd(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rr(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,$t(...i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wd={[co]:co,[uo]:mo,[fo]:fo,[Hs]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Hs},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,Cr=Math.PI/180,Ws=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function wh(i,t){return(i%t+t)%t}function zp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hp(i,t,e){return i!==t?(e-i)/(t-i):0}function Pr(i,t,e){return(1-e)*i+e*t}function Gp(i,t,e,n){return Pr(i,t,1-Math.exp(-e*n))}function Vp(i,t=1){return t-Math.abs(wh(i,t*2)-t)}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yp(i,t){return i+Math.random()*(t-i)}function Zp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(Iu=i);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kp(i){return i*Cr}function Jp(i){return i*Ws}function Qp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Th(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(i,t){if(t.constructor===Float32Array)return i;let e=Ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qd(i,t){if(t.constructor===Float32Array)return i;let e=Ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var tn={DEG2RAD:Cr,RAD2DEG:Ws,generateUUID:_s,clamp:ue,euclideanModulo:wh,mapLinear:zp,inverseLerp:Hp,lerp:Pr,damp:Gp,pingpong:Vp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:$p,degToRad:Kp,radToDeg:Jp,isPowerOfTwo:Qp,ceilPowerOfTwo:jp,floorPowerOfTwo:Th,setQuaternionFromProperEuler:t0,normalize:qd,denormalize:Xd},Dh=class Dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var gt=Dh,Oe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||c!==d||l!==f||h!==p){let _=c*d+l*f+h*p+u*y;_<0&&(d=-d,f=-f,p=-p,y=-y,_=-_);let m=1-o;if(_<.9995){let x=Math.acos(_),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+y*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+y*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nh=class Nh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;var C=Nh,xc=new C,Lu=new Oe,Fh=class Fh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],_=s[3],m=s[6],x=s[1],b=s[4],v=s[7],S=s[2],T=s[5],g=s[8];return r[0]=a*y+o*x+c*S,r[3]=a*_+o*b+c*T,r[6]=a*m+o*v+c*g,r[1]=l*y+h*x+u*S,r[4]=l*_+h*b+u*T,r[7]=l*m+h*v+u*g,r[2]=d*y+f*x+p*S,r[5]=d*_+f*b+p*T,r[8]=d*m+f*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var jt=Fh,yc=new jt,Du=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ge=e0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Ur("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var i0=0,Mc=new C,Sn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=Mn,a=Pi,o=ni,c=Rn,l=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=_s(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=dh;Sn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],y=c[2],_=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+_)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(f+1)/2,S=(m+1)/2,T=(h+d)/4,g=(u+y)/4,M=(p+_)/4;return b>v&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=g/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((_-p)*(_-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(_-p)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Be=Uh,vo=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wo=class Wo{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,p,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,y,_)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,y,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,y=l*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,y=l*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Bi.crossVectors(n,Ln),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Bi.crossVectors(n,Ln)),Bi.normalize(),Ba.crossVectors(Ln,Bi),s[0]=Bi.x,s[4]=Ba.x,s[8]=Ln.x,s[1]=Bi.y,s[5]=Ba.y,s[9]=Ln.y,s[2]=Bi.z,s[6]=Ba.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],_=n[10],m=n[14],x=n[3],b=n[7],v=n[11],S=n[15],T=s[0],g=s[4],M=s[8],P=s[12],A=s[1],L=s[5],U=s[9],O=s[13],I=s[2],B=s[6],z=s[10],H=s[14],nt=s[3],X=s[7],et=s[11],it=s[15];return r[0]=a*T+o*A+c*I+l*nt,r[4]=a*g+o*L+c*B+l*X,r[8]=a*M+o*U+c*z+l*et,r[12]=a*P+o*O+c*H+l*it,r[1]=h*T+u*A+d*I+f*nt,r[5]=h*g+u*L+d*B+f*X,r[9]=h*M+u*U+d*z+f*et,r[13]=h*P+u*O+d*H+f*it,r[2]=p*T+y*A+_*I+m*nt,r[6]=p*g+y*L+_*B+m*X,r[10]=p*M+y*U+_*z+m*et,r[14]=p*P+y*O+_*H+m*it,r[3]=x*T+b*A+v*I+S*nt,r[7]=x*g+b*L+v*B+S*X,r[11]=x*M+b*U+v*z+S*et,r[15]=x*P+b*O+v*H+S*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],_=t[11],m=t[15],x=c*f-l*d,b=o*f-l*u,v=o*d-c*u,S=a*f-l*h,T=a*d-c*h,g=a*u-o*h;return e*(y*x-_*b+m*v)-n*(p*x-_*S+m*T)+s*(p*b-y*S+m*g)-r*(p*v-y*T+_*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],_=t[14],m=t[15],x=e*o-n*a,b=e*c-s*a,v=e*l-r*a,S=n*c-s*o,T=n*l-r*o,g=s*l-r*c,M=h*y-u*p,P=h*_-d*p,A=h*m-f*p,L=u*_-d*y,U=u*m-f*y,O=d*m-f*_,I=x*O-b*U+v*L+S*A-T*P+g*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(o*O-c*U+l*L)*B,t[1]=(s*U-n*O-r*L)*B,t[2]=(y*g-_*T+m*S)*B,t[3]=(d*T-u*g-f*S)*B,t[4]=(c*A-a*O-l*P)*B,t[5]=(e*O-s*A+r*P)*B,t[6]=(_*v-p*g-m*b)*B,t[7]=(h*g-d*v+f*b)*B,t[8]=(a*U-o*A+l*M)*B,t[9]=(n*A-e*U-r*M)*B,t[10]=(p*T-y*v+m*x)*B,t[11]=(u*v-h*T-f*x)*B,t[12]=(o*P-a*L-c*M)*B,t[13]=(e*L-n*P+s*M)*B,t[14]=(y*b-p*S-_*x)*B,t[15]=(h*S-u*b+d*x)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,y=a*h,_=a*u,m=o*u,x=c*l,b=c*h,v=c*u,S=n.x,T=n.y,g=n.z;return s[0]=(1-(y+m))*S,s[1]=(f+v)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+m))*T,s[6]=(_+x)*T,s[7]=0,s[8]=(p+b)*g,s[9]=(_-x)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),c=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let l=1/a,h=1/o,u=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(c)p=r/(a-r),y=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(c)p=1/(a-r),y=a/(a-r);else if(o===Vn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gs)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wo.prototype.isMatrix4=!0;var ee=Wo,As=new C,$n=new ee,s0=new C(0,0,0),r0=new C(1,1,1),Bi=new C,Ba=new C,Ln=new C,Fu=new ee,Uu=new Oe,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,Ou=new C,Rs=new Oe,vi=new ee,ka=new C,Mr=new C,o0=new C,l0=new Oe,Bu=new C(1,0,0),ku=new C(0,1,0),zu=new C(0,0,1),Hu={type:"added"},c0={type:"removed"},Cs={type:"childadded",child:null},Sc={type:"childremoved",child:null},Le=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new _n,n=new Oe,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Mr,ka,this.up):vi.lookAt(ka,Mr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(vi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,o0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new C(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let _=e.getJointPose(y,n),m=this._getHandJoint(l,y);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},za={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=wh(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ge.workingToColorSpace(gn.copy(this),t),Math.round(ue(gn.r*255,0,255))*65536+Math.round(ue(gn.g*255,0,255))*256+Math.round(ue(gn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=hn){ge.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(za);let n=Pr(ki.h,za.h,e),s=Pr(ki.s,za.s,e),r=Pr(ki.l,za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Rt;Rt.NAMES=Yd;var kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new C,Mi=new C,Ec=new C,Si=new C,Ps=new C,Is=new C,Gu=new C,wc=new C,Tc=new C,Ac=new C,Rc=new Be,Cc=new Be,Pc=new Be,Vi=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Mi.subVectors(n,e),Ec.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Mi),c=Kn.dot(Ec),l=Mi.dot(Mi),h=Mi.dot(Ec),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(o,Si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Mi.subVectors(t,e),Kn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Kn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Is.subVectors(r,n),wc.subVectors(t,n);let c=Ps.dot(wc),l=Is.dot(wc);if(c<=0&&l<=0)return e.copy(n);Tc.subVectors(t,s);let h=Ps.dot(Tc),u=Is.dot(Tc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ps,a);Ac.subVectors(t,r);let f=Ps.dot(Ac),p=Is.dot(Ac);if(p>=0&&f<=p)return e.copy(r);let y=f*l-c*p;if(y<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Is,o);let _=h*p-f*u;if(_<=0&&u-h>=0&&f-p>=0)return Gu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Gu,o);let m=1/(_+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Ga.subVectors(this.max,Sr),Ls.subVectors(t.a,Sr),Ds.subVectors(t.b,Sr),Ns.subVectors(t.c,Sr),zi.subVectors(Ds,Ls),Hi.subVectors(Ns,Ds),ss.subVectors(Ls,Ns);let e=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-ss.z,ss.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,ss.z,0,-ss.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-ss.y,ss.x,0];return!Ic(e,Ls,Ds,Ns,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Ls,Ds,Ns,Ga))?!1:(Va.crossVectors(zi,Hi),e=[Va.x,Va.y,Va.z],Ic(e,Ls,Ds,Ns,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new C,new C,new C,new C,new C,new C,new C,new C],Jn=new C,Ha=new hi,Ls=new C,Ds=new C,Ns=new C,zi=new C,Hi=new C,ss=new C,Sr=new C,Ga=new C,Va=new C,rs=new C;function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $e=new C,Wa=new gt,u0=0,Je=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?Ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qd(t,this.array)}};var Hr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=new hi,br=new C,Lc=new C,Wi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(Lc)),this.expandByPoint(br.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},f0=0,Gn=new ee,Dc=new Le,Fs=new C,Dn=new hi,Er=new hi,an=new C,Ge=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?Gr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Dn.min,Er.min),Dn.expandByPoint(an),an.addVectors(Dn.max,Er.max),Dn.expandByPoint(an)):(Dn.expandByPoint(Er.min),Dn.expandByPoint(Er.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)an.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(t,l),an.add(Fs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new C,c[P]=new C;let h=new C,u=new C,d=new C,f=new gt,p=new gt,y=new gt,_=new C,m=new C;function x(P,A,L){l[P]=l[A]=l[L]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(_.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[P].add(_),o[A].add(_),o[L].add(_),c[P].add(m),c[A].add(m),c[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,A=b.length;P<A;++P){let L=b[P],U=L.start,O=L.count;for(let I=U,B=U+O;I<B;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new C,S=new C,T=new C,g=new C;function M(P){T.fromBufferAttribute(s,P),g.copy(T);let A=o[P];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),S.crossVectors(g,A);let U=S.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,U)}for(let P=0,A=n.count;P<A;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let y=0,_=c.length;y<_;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Je(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new C,p0=new C,m0=new jt,Qn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nc.subVectors(n,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g0=0,Ri=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=tr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new C,Fc=new C,Xa=new C,qa=new C,So=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),c=-qa.dot(Xa),l=qa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(Xa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,_=e.z-a.z,m=n.x-a.x,x=n.y-a.y,b=n.z-a.z,v=Math.abs(c),S=Math.abs(l),T=Math.abs(h),g,M,P,A,L,U,O,I,B,z,H,nt;if(v>=S&&v>=T?(P=c,U=u,B=p,nt=m,c>=0?(g=l,M=h,A=d,L=f,O=y,I=_,z=x,H=b):(g=h,M=l,A=f,L=d,O=_,I=y,z=b,H=x)):S>=T?(P=l,U=d,B=y,nt=x,l>=0?(g=h,M=c,A=f,L=u,O=_,I=p,z=b,H=m):(g=c,M=h,A=u,L=f,O=p,I=_,z=m,H=b)):(P=h,U=f,B=_,nt=b,h>=0?(g=c,M=l,A=u,L=d,O=p,I=y,z=m,H=x):(g=l,M=c,A=d,L=u,O=y,I=p,z=x,H=m)),P===0)return null;let X=g/P,et=M/P,it=1/P,It=A-X*U,Xt=L-et*U,J=O-X*B,vt=I-et*B,Pt=z-X*nt,Vt=H-et*nt,ot=Pt*vt-Vt*J,Bt=It*Vt-Xt*Pt,Ee=J*Xt-vt*It;if(s){if(ot<0||Bt<0||Ee<0)return null}else if((ot<0||Bt<0||Ee<0)&&(ot>0||Bt>0||Ee>0))return null;let qt=ot+Bt+Ee;if(qt===0)return null;let ne=it*(ot*U+Bt*B+Ee*nt);return(qt>0?ne<0:ne>0)?null:this.at(ne/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new ee,as=new So,Ya=new Wi,Wu=new C,Za=new C,$a=new C,Ka=new C,Uc=new C,Ja=new C,Xu=new C,Qa=new C,Ht=class extends Le{constructor(t=new Ge,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Uc.fromBufferAttribute(u,t),a?Ja.addScaledVector(Uc,h):Ja.addScaledVector(Uc.sub(e),h))}e.add(Ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Ya.containsPoint(as.origin)===!1&&(as.intersectSphere(Ya,Wu)===null||as.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),as.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let _=d[p],m=a[_.materialIndex],x=Math.max(_.start,f.start),b=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let v=x,S=b;v<S;v+=3){let T=o.getX(v),g=o.getX(v+1),M=o.getX(v+2);s=ja(this,m,t,n,l,h,u,T,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let _=p,m=y;_<m;_+=3){let x=o.getX(_),b=o.getX(_+1),v=o.getX(_+2);s=ja(this,a,t,n,l,h,u,x,b,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let _=d[p],m=a[_.materialIndex],x=Math.max(_.start,f.start),b=Math.min(c.count,Math.min(_.start+_.count,f.start+f.count));for(let v=x,S=b;v<S;v+=3){let T=v,g=v+1,M=v+2;s=ja(this,m,t,n,l,h,u,T,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let _=p,m=y;_<m;_+=3){let x=_,b=_+1,v=_+2;s=ja(this,a,t,n,l,h,u,x,b,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function _0(i,t,e,n,s,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ui,o),c===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:i}}function ja(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Za),i.getVertexPosition(c,$a),i.getVertexPosition(l,Ka);let h=_0(i,t,e,n,Za,$a,Ka,Xu);if(h){let u=new C;Vi.getBarycoord(Xu,Za,$a,Ka,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,o,c,l,u,new gt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,c,l,u,new gt)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};Vi.getNormal(Za,$a,Ka,d.normal),h.face=d,h.barycoord=u}return h}var Vr=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=on,h=on,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new ee,qu=new ee,to=[],Yu=new hi,x0=new ee,wr=new Ht,Tr=new Wi,Xi=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Yu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Tr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),qu.multiplyMatrices(n,Us),wr.matrixWorld=qu,wr.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let c=to[a];c.instanceId=r,c.object=this,e.push(c)}to.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,Jo,qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},os=new Wi,y0=new gt(.5,.5),eo=new C,qi=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],_=r[10],m=r[11],x=r[12],b=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,f-h,m-p,S-x).normalize(),s[1].setComponents(l+a,f+h,m+p,S+x).normalize(),s[2].setComponents(l+o,f+u,m+y,S+b).normalize(),s[3].setComponents(l-o,f-u,m-y,S-b).normalize(),n)s[4].setComponents(c,d,_,v).normalize(),s[5].setComponents(l-c,f-d,m-_,S-v).normalize();else if(s[4].setComponents(l-c,f-d,m-_,S-v).normalize(),e===Vn)s[5].setComponents(l+c,f+d,m+_,S+v).normalize();else if(e===Gs)s[5].setComponents(c,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=y0.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new ee,bo=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends Sn{constructor(t=[],e=ms,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends Sn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Sn{constructor(t,e,n=ti,s,r,a,o=on,c=on,l,h=Ai,u=1){if(h!==Ai&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Ci{constructor(t,e=ti,n=ms,s,r,a=on,o=on,c,l=Ai){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xe=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function p(y,_,m,x,b,v,S,T,g,M,P){let A=v/g,L=S/M,U=v/2,O=S/2,I=T/2,B=g+1,z=M+1,H=0,nt=0,X=new C;for(let et=0;et<z;et++){let it=et*L-O;for(let It=0;It<B;It++){let Xt=It*A-U;X[y]=Xt*x,X[_]=it*b,X[m]=I,l.push(X.x,X.y,X.z),X[y]=0,X[_]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(It/g),u.push(1-et/M),H+=1}}for(let et=0;et<M;et++)for(let it=0;it<g;it++){let It=d+it+B*et,Xt=d+it+B*(et+1),J=d+(it+1)+B*(et+1),vt=d+(it+1)+B*et;c.push(It,Xt,vt),c.push(Xt,J,vt),nt+=6}o.addGroup(f,nt,P),f+=nt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zr=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new C,h=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gt=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],_=n/2,m=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function x(){let v=new C,S=new C,T=0,g=(e-t)/n;for(let M=0;M<=r;M++){let P=[],A=M/r,L=A*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,I=O*c+o,B=Math.sin(I),z=Math.cos(I);S.x=L*B,S.y=-A*n+_,S.z=L*z,u.push(S.x,S.y,S.z),v.set(B,g,z).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-A),P.push(p++)}y.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let A=y[P][M],L=y[P+1][M],U=y[P+1][M+1],O=y[P][M+1];(t>0||P!==0)&&(h.push(A,L,O),T+=3),(e>0||P!==r-1)&&(h.push(L,U,O),T+=3)}l.addGroup(m,T,0),m+=T}function b(v){let S=p,T=new gt,g=new C,M=0,P=v===!0?t:e,A=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,_*A,0),d.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let I=U/s*c+o,B=Math.cos(I),z=Math.sin(I);g.x=P*z,g.y=_*A,g.z=P*B,u.push(g.x,g.y,g.z),d.push(0,A,0),T.x=B*.5+.5,T.y=z*.5*A+.5,f.push(T.x,T.y),p++}for(let U=0;U<s;U++){let O=S+U,I=L+U;v===!0?h.push(I,I+1,O):h.push(I+1,I,O),M+=3}l.addGroup(m,M,v===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xn=class i extends Gt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new C,v=new C,S=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],v),f(e[T+2],S),c(b,v,S,x)}function c(x,b,v,S){let T=S+1,g=[];for(let M=0;M<=T;M++){g[M]=[];let P=x.clone().lerp(v,M/T),A=b.clone().lerp(v,M/T),L=T-M;for(let U=0;U<=L;U++)U===0&&M===T?g[M][U]=P:g[M][U]=P.clone().lerp(A,U/L)}for(let M=0;M<T;M++)for(let P=0;P<2*(T-M)-1;P++){let A=Math.floor(P/2);P%2===0?(d(g[M][A+1]),d(g[M+1][A]),d(g[M][A])):(d(g[M][A+1]),d(g[M+1][A+1]),d(g[M+1][A]))}}function l(x){let b=new C;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let x=new C;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let v=_(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let b=a[x+0],v=a[x+2],S=a[x+4],T=Math.max(b,v,S),g=Math.min(b,v,S);T>.9&&g<.1&&(b<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,b){let v=x*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let x=new C,b=new C,v=new C,S=new C,T=new gt,g=new gt,M=new gt;for(let P=0,A=0;P<r.length;P+=9,A+=6){x.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),T.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),S.copy(x).add(b).add(v).divideScalar(3);let L=_(S);y(T,A+0,x,L),y(g,A+2,b,L),y(M,A+4,v,L)}}function y(x,b,v,S){S<0&&x.x===1&&(a[b]=x.x-1),v.x===0&&v.z===0&&(a[b]=S/2/Math.PI+.5)}function _(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new gt:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],a=[],o=new C,c=new ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends Zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $u=new C,Ku=new C,Oc=new Rh,Bc=new Rh,kc=new Rh,wo=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ku.subVectors(s[0],s[1]).add(s[0]),l=Ku);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($u.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$u),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),_<1e-4&&(_=y),Oc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,y,_),Bc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,y,_),kc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,y,_)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Bc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),kc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Oc.calc(c),Bc.calc(c),kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function v0(i,t){let e=1-i;return e*e*t}function M0(i,t){return 2*(1-i)*i*t}function S0(i,t){return i*i*t}function Ir(i,t,e,n){return v0(i,t)+M0(i,e)+S0(i,n)}function b0(i,t){let e=1-i;return e*e*e*t}function E0(i,t){let e=1-i;return 3*e*e*i*t}function w0(i,t){return 3*(1-i)*i*i*t}function T0(i,t){return i*i*i*t}function Lr(i,t,e,n,s){return b0(i,t)+E0(i,e)+w0(i,n)+T0(i,s)}var Kr=class extends Fn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Fn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y),Lr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends Fn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Fn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Fn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(t,s.x,r.x,a.x),Ir(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Fn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(t,s.x,r.x,a.x),Ir(t,s.y,r.y,a.y),Ir(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ju(o,c.x,l.x,h.x,u.x),Ju(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:wo,CubicBezierCurve:Kr,CubicBezierCurve3:To,EllipseCurve:Zs,LineCurve:Jr,LineCurve3:Ao,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Ro,SplineCurve:jr}),Co=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cs=class extends Co{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Kr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Zs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$s=class extends cs{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cs().fromJSON(s))}return this}};function A0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=L0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ta(r,a,e,o,c,l,0),a}function Zd(i,t,e,n,s){let r;if(s===V0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Qu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Qu(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(na(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||ze(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&O0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?C0(i,n,s,r):R0(i)){t.push(c.i,i.i,l.i),na(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=P0(hs(i),t),ta(i,t,e,n,s,r,2)):a===2&&I0(i,t,e,n,s,r):ta(hs(i),t,e,n,s,r,1);break}}}function R0(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ar(s,o,r,c,a,l,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function C0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ze(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),y=Math.max(o,c,l),_=Math.max(h,u,d),m=qc(f,p,t,e,n),x=qc(y,_,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=m&&v&&v.z<=x;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=_&&b!==s&&b!==a&&Ar(o,h,c,u,l,d,b.x,b.y)&&ze(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=_&&v!==s&&v!==a&&Ar(o,h,c,u,l,d,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=_&&b!==s&&b!==a&&Ar(o,h,c,u,l,d,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=_&&v!==s&&v!==a&&Ar(o,h,c,u,l,d,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function P0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ks(n,s)&&Kd(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function I0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z0(a,o)){let c=Jd(a,o);a=hs(a,a.next),c=hs(c,c.next),ta(a,t,e,n,s,r,0),ta(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function L0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Zd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(k0(l))}s.sort(D0);for(let r=0;r<s.length;r++)e=N0(s[r],e);return e}function D0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function N0(i,t){let e=F0(i,t);if(!e)return t;let n=Jd(e,i);return hs(n,n.next),hs(e,e.next)}function F0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,e))return e;do{if(Ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&$d(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&U0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function U0(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function O0(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,B0(s)}function B0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function k0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $d(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ar(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&$d(i,t,e,n,s,r,a,o)}function z0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H0(i,t)&&(ea(i,t)&&ea(t,i)&&G0(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Ks(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=io(ze(i,t,e)),r=io(ze(i,t,n)),a=io(ze(e,n,i)),o=io(ze(e,n,t));return!!(s!==r&&a!==o||s===0&&no(i,e,t)||r===0&&no(i,n,t)||a===0&&no(e,i,n)||o===0&&no(e,t,n))}function no(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function io(i){return i>0?1:i<0?-1:0}function H0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function G0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jd(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zc=class{static triangulate(t,e,n=2){return A0(t,e,n)}},ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ju(t),td(n,t);let a=t.length;e.forEach(ju);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,td(n,e[c]);let o=Zc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ia=class i extends Ge{constructor(t=new $s([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:W0,b,v=!1,S,T,g,M;if(m){b=m.getSpacedPoints(h),v=!0,d=!1;let j=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,j),T=new C,g=new C,M=new C}d||(_=0,f=0,p=0,y=0);let P=o.extractPoints(l),A=P.shape,L=P.holes;if(!ls.isClockWise(A)){A=A.reverse();for(let j=0,ht=L.length;j<ht;j++){let ut=L[j];ls.isClockWise(ut)&&(L[j]=ut.reverse())}}function O(j){let ut=10000000000000001e-36,Tt=j[0];for(let ft=1;ft<=j.length;ft++){let Qt=ft%j.length,Dt=j[Qt],se=Dt.x-Tt.x,ae=Dt.y-Tt.y,ye=se*se+ae*ae,N=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ue=ut*N*N;if(ye<=Ue){j.splice(Qt,1),ft--;continue}Tt=Dt}}O(A),L.forEach(O);let I=L.length,B=A;for(let j=0;j<I;j++){let ht=L[j];A=A.concat(ht)}function z(j,ht,ut){return ht||Jt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ht,ut)}let H=A.length;function nt(j,ht,ut){let Tt,ft,Qt,Dt=j.x-ht.x,se=j.y-ht.y,ae=ut.x-j.x,ye=ut.y-j.y,N=Dt*Dt+se*se,Ue=Dt*ye-se*ae;if(Math.abs(Ue)>Number.EPSILON){let st=Math.sqrt(N),Zt=Math.sqrt(ae*ae+ye*ye),rt=ht.x-se/st,fe=ht.y+Dt/st,At=ut.x-ye/Zt,kt=ut.y+ae/Zt,R=((At-rt)*ye-(kt-fe)*ae)/(Dt*ye-se*ae);Tt=rt+Dt*R-j.x,ft=fe+se*R-j.y;let E=Tt*Tt+ft*ft;if(E<=2)return new gt(Tt,ft);Qt=Math.sqrt(E/2)}else{let st=!1;Dt>Number.EPSILON?ae>Number.EPSILON&&(st=!0):Dt<-Number.EPSILON?ae<-Number.EPSILON&&(st=!0):Math.sign(se)===Math.sign(ye)&&(st=!0),st?(Tt=-se,ft=Dt,Qt=Math.sqrt(N)):(Tt=Dt,ft=se,Qt=Math.sqrt(N/2))}return new gt(Tt/Qt,ft/Qt)}let X=[];for(let j=0,ht=B.length,ut=ht-1,Tt=j+1;j<ht;j++,ut++,Tt++)ut===ht&&(ut=0),Tt===ht&&(Tt=0),X[j]=nt(B[j],B[ut],B[Tt]);let et=[],it,It=X.concat();for(let j=0,ht=I;j<ht;j++){let ut=L[j];it=[];for(let Tt=0,ft=ut.length,Qt=ft-1,Dt=Tt+1;Tt<ft;Tt++,Qt++,Dt++)Qt===ft&&(Qt=0),Dt===ft&&(Dt=0),it[Tt]=nt(ut[Tt],ut[Qt],ut[Dt]);et.push(it),It=It.concat(it)}let Xt;if(_===0)Xt=ls.triangulateShape(B,L);else{let j=[],ht=[];for(let ut=0;ut<_;ut++){let Tt=ut/_,ft=f*Math.cos(Tt*Math.PI/2),Qt=p*Math.sin(Tt*Math.PI/2)+y;for(let Dt=0,se=B.length;Dt<se;Dt++){let ae=z(B[Dt],X[Dt],Qt);Bt(ae.x,ae.y,-ft),Tt===0&&j.push(ae)}for(let Dt=0,se=I;Dt<se;Dt++){let ae=L[Dt];it=et[Dt];let ye=[];for(let N=0,Ue=ae.length;N<Ue;N++){let st=z(ae[N],it[N],Qt);Bt(st.x,st.y,-ft),Tt===0&&ye.push(st)}Tt===0&&ht.push(ye)}}Xt=ls.triangulateShape(j,ht)}let J=Xt.length,vt=p+y;for(let j=0;j<H;j++){let ht=d?z(A[j],It[j],vt):A[j];v?(g.copy(S.normals[0]).multiplyScalar(ht.x),T.copy(S.binormals[0]).multiplyScalar(ht.y),M.copy(b[0]).add(g).add(T),Bt(M.x,M.y,M.z)):Bt(ht.x,ht.y,0)}for(let j=1;j<=h;j++)for(let ht=0;ht<H;ht++){let ut=d?z(A[ht],It[ht],vt):A[ht];v?(g.copy(S.normals[j]).multiplyScalar(ut.x),T.copy(S.binormals[j]).multiplyScalar(ut.y),M.copy(b[j]).add(g).add(T),Bt(M.x,M.y,M.z)):Bt(ut.x,ut.y,u/h*j)}for(let j=_-1;j>=0;j--){let ht=j/_,ut=f*Math.cos(ht*Math.PI/2),Tt=p*Math.sin(ht*Math.PI/2)+y;for(let ft=0,Qt=B.length;ft<Qt;ft++){let Dt=z(B[ft],X[ft],Tt);Bt(Dt.x,Dt.y,u+ut)}for(let ft=0,Qt=L.length;ft<Qt;ft++){let Dt=L[ft];it=et[ft];for(let se=0,ae=Dt.length;se<ae;se++){let ye=z(Dt[se],it[se],Tt);v?Bt(ye.x,ye.y+b[h-1].y,b[h-1].x+ut):Bt(ye.x,ye.y,u+ut)}}}Pt(),Vt();function Pt(){let j=s.length/3;if(d){let ht=0,ut=H*ht;for(let Tt=0;Tt<J;Tt++){let ft=Xt[Tt];Ee(ft[2]+ut,ft[1]+ut,ft[0]+ut)}ht=h+_*2,ut=H*ht;for(let Tt=0;Tt<J;Tt++){let ft=Xt[Tt];Ee(ft[0]+ut,ft[1]+ut,ft[2]+ut)}}else{for(let ht=0;ht<J;ht++){let ut=Xt[ht];Ee(ut[2],ut[1],ut[0])}for(let ht=0;ht<J;ht++){let ut=Xt[ht];Ee(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(j,s.length/3-j,0)}function Vt(){let j=s.length/3,ht=0;ot(B,ht),ht+=B.length;for(let ut=0,Tt=L.length;ut<Tt;ut++){let ft=L[ut];ot(ft,ht),ht+=ft.length}n.addGroup(j,s.length/3-j,1)}function ot(j,ht){let ut=j.length;for(;--ut>=0;){let Tt=ut,ft=ut-1;ft<0&&(ft=j.length-1);for(let Qt=0,Dt=h+_*2;Qt<Dt;Qt++){let se=H*Qt,ae=H*(Qt+1),ye=ht+Tt+se,N=ht+ft+se,Ue=ht+ft+ae,st=ht+Tt+ae;qt(ye,N,Ue,st)}}}function Bt(j,ht,ut){c.push(j),c.push(ht),c.push(ut)}function Ee(j,ht,ut){ne(j),ne(ht),ne(ut);let Tt=s.length/3,ft=x.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);ce(ft[0]),ce(ft[1]),ce(ft[2])}function qt(j,ht,ut,Tt){ne(j),ne(ht),ne(Tt),ne(ht),ne(ut),ne(Tt);let ft=s.length/3,Qt=x.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);ce(Qt[0]),ce(Qt[1]),ce(Qt[3]),ce(Qt[1]),ce(Qt[2]),ce(Qt[3])}function ne(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function ce(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return X0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xc[s.type]().fromJSON(s)),new i(n,t.options)}},W0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,c),new gt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],_=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new gt(a,1-c),new gt(l,1-u),new gt(d,1-p),new gt(y,1-m)]:[new gt(o,1-c),new gt(h,1-u),new gt(f,1-p),new gt(_,1-m)]}};function X0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wn=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var sa=class i extends $r{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qe=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],y=[],_=[];for(let m=0;m<h;m++){let x=m*d-a;for(let b=0;b<l;b++){let v=b*u-r;p.push(v,-x,0),y.push(0,0,1),_.push(b/o),_.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let b=x+l*m,v=x+l*(m+1),S=x+1+l*(m+1),T=x+1+l*m;f.push(b,v,T),f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},us=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new C,p=new gt;for(let y=0;y<=s;y++){for(let _=0;_<=n;_++){let m=r+_/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let _=y*(n+1);for(let m=0;m<n;m++){let x=m+_,b=x,v=x+n+1,S=x+n+2,T=x+1;o.push(b,v,T),o.push(v,S,T)}}this.setIndex(o),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jn=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,f=[],p=[],y=[],_=[];for(let m=0;m<=n;m++){let x=[],b=m/n,v=a+b*o,S=t*Math.cos(v),T=Math.sqrt(t*t-S*S),g=0;m===0&&a===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let P=M/e,A=s+P*r;u.x=-T*Math.cos(A),u.y=S,u.z=T*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),_.push(P+g,1-b),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let b=h[m][x+1],v=h[m][x],S=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(b,v,T),(m!==n-1||c<Math.PI)&&f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ra=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new C,f=new C,p=new C;for(let y=0;y<=n;y++){let _=a+y/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(_))*Math.cos(x),f.y=(t+e*Math.cos(_))*Math.sin(x),f.z=e*Math.sin(_),l.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){let m=(s+1)*y+_-1,x=(s+1)*(y-1)+_-1,b=(s+1)*(y-1)+_,v=(s+1)*y+_;c.push(m,x,v),c.push(x,b,v)}this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ed(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Qd={clone:xs,merge:yn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var aa=class extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var de=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function so(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-n;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,c=2*n-e;break;case Wc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,_=y*p,m=-d*_+2*d*y-d*p,x=(1+d)*_+(-1.5-2*d)*y+(-.5+d)*p+1,b=(-1-f)*_+(1.5+f)*y+.5*p,v=f*_-f*y;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+x*a[l+S]+b*a[c+S]+v*a[u+S];return r}},No=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Fo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uo=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),y=1-p;for(let _=0;_!==o;++_)r[_]=a[l+_]*y+a[c+_]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[l+p],_=a[c+p],m=f*d+p*2,x=u[m],b=u[m+1],v=t*d+p*2,S=h[v],T=h[v+1],g=K0(n,e,x,S,s);r[p]=jd(g,y,b,T,_)}return r}};function jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function K0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=jd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=$0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),so(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;so(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;so(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&kp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,so(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=xo;var Zi=class extends Un{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Dr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";var ko=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Oe.slerpFlat(r,0,a,l-o,a,l,c);return r}},oa=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Un{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Dr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zc=new ee,sd=new C,rd=new C,ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ro=new C,ao=new Oe,oi=new C,ha=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ro,ao,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ro,ao,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new C,ad=new gt,od=new gt,un=class extends ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,ad,od),e.subVectors(od,ad)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $c=class extends ca{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},da=class extends ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kc=class extends ca{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,ks=1,Qs=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Bs,ks,t,e);s.layers=this.layers,this.add(s);let r=new un(Bs,ks,t,e);r.layers=this.layers,this.add(r);let a=new un(Bs,ks,t,e);a.layers=this.layers,this.add(a);let o=new un(Bs,ks,t,e);o.layers=this.layers,this.add(o);let c=new un(Bs,ks,t,e);c.layers=this.layers,this.add(c);let l=new un(Bs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vo=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",J0=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",Q0="[^"+Ph.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",Ih),tm=/(WCOD+)?/.source.replace("WCOD",Q0),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),im=new RegExp("^"+j0+tm+em+nm+"$"),sm=["material","materials","bones","map"],Jc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Jc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var Oh=class Oh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Oh.prototype.isMatrix2=!0;var Qc=Oh;function Lh(i,t,e,n){let s=rm(n);switch(e){case _h:return i*t;case Jo:return i*t/s.components*s.byteLength;case Qo:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case al:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case va:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(i){switch(i){case Rn:case fh:return{byteLength:1,components:1};case nr:case ph:case ei:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case ti:case Zo:case qn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,F_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,k_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:_m,alphatest_pars_fragment:xm,aomap_fragment:ym,aomap_pars_fragment:vm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:bm,beginnormal_vertex:Em,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Fm,common:Um,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:km,emissivemap_fragment:zm,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:Zm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:ag,lights_phong_fragment:og,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:dg,lights_fragment_end:fg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:xg,map_fragment:yg,map_pars_fragment:vg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:kg,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:$g,shadowmap_vertex:Kg,shadowmask_pars_fragment:Jg,skinbase_vertex:Qg,skinning_pars_vertex:jg,skinning_vertex:t_,skinnormal_vertex:e_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:x_,depth_frag:y_,distance_vert:v_,distance_frag:M_,equirect_vert:S_,equirect_frag:b_,linedashed_vert:E_,linedashed_frag:w_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:I_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:F_,meshphysical_vert:U_,meshphysical_frag:O_,meshtoon_vert:B_,meshtoon_frag:k_,points_vert:z_,points_frag:H_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:X_},Et={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},pi={basic:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:yn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:yn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:yn([Et.points,Et.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:yn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:yn([Et.common,Et.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:yn([Et.sprite,Et.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:yn([Et.common,Et.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:yn([Et.lights,Et.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};pi.physical={uniforms:yn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Il={r:0,b:0,g:0},q_=new ee,Ef=new jt;Ef.set(-1,0,0,0,1,0,0,0,1);function Y_(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let v=x.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(x){let b=!1,v=f(x);v===null?_(a,o):v&&v.isColor&&(_(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,b){let v=f(b);v&&v.isCubeTexture?(l===void 0&&(l=new Ht(new xe(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:xs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ef),l.material.toneMapped=ge.getTransfer(v.colorSpace)!==we,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ht(new Qe(2,2),new Xn({name:"BackgroundMaterial",uniforms:xs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ge.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function _(x,b){x.getRGB(Il,Ch(i)),e.buffers.color.setClear(Il.r,Il.g,Il.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,_(a,o)},render:p,addToRenderList:y,dispose:m}}function Z_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,U,O,I,B){let z=!1,H=u(L,I,O,U);r!==H&&(r=H,l(r.object)),z=f(L,I,O,B),z&&p(L,I,O,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(L,U,O,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,O,I){let B=I.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let H=L.isInstancedMesh===!0?L.id:0,nt=z[H];nt===void 0&&(nt={},z[H]=nt);let X=nt[O.id];X===void 0&&(X={},nt[O.id]=X);let et=X[B];return et===void 0&&(et=d(c()),X[B]=et),et}function d(L){let U=[],O=[],I=[];for(let B=0;B<e;B++)U[B]=0,O[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,U,O,I){let B=r.attributes,z=U.attributes,H=0,nt=O.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=B[X],It=z[X];if(It===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(It=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(It=L.instanceColor)),it===void 0||it.attribute!==It||It&&it.data!==It.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(L,U,O,I){let B={},z=U.attributes,H=0,nt=O.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=z[X];it===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let It={};It.attribute=it,it&&it.data&&(It.data=it.data),B[X]=It,H++}r.attributes=B,r.attributesNum=H,r.index=I}function y(){let L=r.newAttributes;for(let U=0,O=L.length;U<O;U++)L[U]=0}function _(L){m(L,0)}function m(L,U){let O=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;O[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),B[L]!==U&&(i.vertexAttribDivisor(L,U),B[L]=U)}function x(){let L=r.newAttributes,U=r.enabledAttributes;for(let O=0,I=U.length;O<I;O++)U[O]!==L[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function b(L,U,O,I,B,z,H){H===!0?i.vertexAttribIPointer(L,U,O,B,z):i.vertexAttribPointer(L,U,O,I,B,z)}function v(L,U,O,I){y();let B=I.attributes,z=O.getAttributes(),H=U.defaultAttributeValues;for(let nt in z){let X=z[nt];if(X.location>=0){let et=B[nt];if(et===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let it=et.normalized,It=et.itemSize,Xt=t.get(et);if(Xt===void 0)continue;let J=Xt.buffer,vt=Xt.type,Pt=Xt.bytesPerElement,Vt=vt===i.INT||vt===i.UNSIGNED_INT||et.gpuType===Zo;if(et.isInterleavedBufferAttribute){let ot=et.data,Bt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Ee=et.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let qt=0;qt<X.locationSize;qt++)m(X.location+qt,ot.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let qt=0;qt<X.locationSize;qt++)_(X.location+qt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let qt=0;qt<X.locationSize;qt++)b(X.location+qt,It/X.locationSize,vt,it,Bt*Pt,(Ee+It/X.locationSize*qt)*Pt,Vt)}else{if(et.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)m(X.location+ot,et.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ot=0;ot<X.locationSize;ot++)_(X.location+ot);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ot=0;ot<X.locationSize;ot++)b(X.location+ot,It/X.locationSize,vt,it,It*Pt,It/X.locationSize*ot*Pt,Vt)}}else if(H!==void 0){let it=H[nt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(X.location,it);break;case 3:i.vertexAttrib3fv(X.location,it);break;case 4:i.vertexAttrib4fv(X.location,it);break;default:i.vertexAttrib1fv(X.location,it)}}}}x()}function S(){P();for(let L in n){let U=n[L];for(let O in U){let I=U[O];for(let B in I){let z=I[B];for(let H in z)h(z[H].object),delete z[H];delete I[B]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let O in U){let I=U[O];for(let B in I){let z=I[B];for(let H in z)h(z[H].object),delete z[H];delete I[B]}}delete n[L.id]}function g(L){for(let U in n){let O=n[U];for(let I in O){let B=O[I];if(B[L.id]===void 0)continue;let z=B[L.id];for(let H in z)h(z[H].object),delete z[H];delete B[L.id]}}}function M(L){for(let U in n){let O=n[U],I=L.isInstancedMesh===!0?L.id:0,B=O[I];if(B!==void 0){for(let z in B){let H=B[z];for(let nt in H)h(H[nt].object),delete H[nt];delete B[z]}delete O[I],Object.keys(O).length===0&&delete n[U]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:_,disableUnusedAttributes:x}}function $_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function K_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ni&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Rn&&g!==qn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:T}}function J_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,_=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!_)r?h(null):l();else{let x=r?0:n,b=x*4,v=m.clippingState||null;c.value=v,v=h(p,d,b,f);for(let S=0;S!==b;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,_=null;if(y!==0){if(_=c.value,p!==!0||_===null){let m=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(_===null||_.length<m)&&(_=new Float32Array(m));for(let b=0,v=f;b!==y;++b,v+=4)a.copy(u[b]).applyMatrix4(x,o),a.normal.toArray(_,v),_[v+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}var wa=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:fs});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Mn),new Qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ef=256,Q_=3,j_=20,wf=256,Tf=16,tx=3,ex=new C,nx=new Rt,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new Ht(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ex}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(nx));let _=new Qs(n,s,h);return _.position.copy(o),_.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,Th(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===er?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nf(t,!1,!1),n=Math.log2(t)-Q_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(wf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nf(i,t,e){return new wa(i,{minFilter:Pi,generateMipmaps:t,type:ei,colorSpace:Nr,depthBuffer:e})}function Ta(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:je,blending:fs,depthTest:!1,depthWrite:!1})}function ix(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function sx(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tf}},`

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
	`)}function rx(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j_}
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
	`)}function sf(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ax(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xo||f===qo)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new wa(p.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Xo||f===qo,y=f===ms||f===er;if(p||y){let _=e.get(d),m=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Dl(i)),_=p?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let x=d.image;return p&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new Dl(i)),_=p?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function o(d,f){return f===Xo?d.mapping=ms:f===qo&&(d.mapping=er),d}function c(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rr("WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let _ in y)t.update(y[_],i.ARRAY_BUFFER)}function u(p){let y=p.index,_=p.attributes.position,m=0;if(_===void 0)return;let x=y!==null?y.array.length:_.array.length/3-1,b=_.count>=65535?Gr:Hr,v=new b(Math.ceil(x/3)*6,1),S=v.array;if(y!==null){let g=y.array;m=y.version;for(let M=0,P=0;M<x;M+=3){let A=g[M+0],L=g[M+1],U=g[M+2];S[P++]=A,S[P++]=L,S[P++]=L,S[P++]=U,S[P++]=U,S[P++]=A}}else{m=_.version;for(let g=0,M=0;g<x;g+=3){let P=g+0,A=g+1,L=g+2;S[M++]=P,S[M++]=A,S[M++]=A,S[M++]=L,S[M++]=L,S[M++]=P}}v.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function d(p){let y=r.get(p);if(y){let _=p.index;_!==null&&y.version<_.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function cx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let _=0;_<f;_++)y+=d[_];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=o.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*S*4*u),g=new Or(T,v,S,u);g.type=qn,g.needsUpdate=!0;let M=b*4;for(let A=0;A<u;A++){let L=_[A],U=m[A],O=x[A],I=v*S*4*A;for(let B=0;B<L.count;B++){let z=B*M;f===!0&&(s.fromBufferAttribute(L,B),T[I+z+0]=s.x,T[I+z+1]=s.y,T[I+z+2]=s.z,T[I+z+3]=0),p===!0&&(s.fromBufferAttribute(U,B),T[I+z+4]=s.x,T[I+z+5]=s.y,T[I+z+6]=s.z,T[I+z+7]=0),y===!0&&(s.fromBufferAttribute(O,B),T[I+z+8]=s.x,T[I+z+9]=s.y,T[I+z+10]=s.z,T[I+z+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new gt(v,S)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dx(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fx={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function px(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ge;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(h,u),f=new da(-1,1,1,-1,0,1),p=null,y=null,_=!1,m,x=null,b=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),c!==null&&c.setSize(S,T);for(let g=0;g<b.length;g++){let M=b[g];M.setSize&&M.setSize(S,T)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let T=a.width,g=a.height;b.length>0&&o===null&&(o=new Nn(T,g,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(T,g,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ci(T,g),r===!0&&(l.format=Ii,l.type=gs)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<b.length;P++){let A=b[P];A.setSize&&A.setSize(T,g),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,T){if(_||S.toneMapping===di&&b.length===0)return!1;if(x=T,T!==null){let g=T.width,M=T.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=di,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=m,_=!0;let g=a,M=o;for(let P=0;P<b.length;P++){let A=b[P];A.enabled!==!1&&(A.render(S,M,g,T),A.needsSwap!==!1&&(g=M,M=M===o?c:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,u.defines={},ge.getTransfer(p)===we&&(u.defines.SRGB_TRANSFER="");let P=fx[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(x),S.render(d,f),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Af=new Sn,Rf=new Ci(1,1),Cf=new qr(1),Pf=new Or,If=new Mo,Lf=new Wr,af=[],of=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fl(i,t){let e=of[t];e===void 0&&(e=new Int32Array(t),of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),nn(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),nn(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),nn(e,n)}}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(Rf):r=Af,e.setTexture2D(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(Cf):r=Lf,e.setTextureCube(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pf,s)}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return xx;case 35674:return yx;case 35675:return vx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return Ex;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Fx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function kx(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zx(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hx(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Wx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function qx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function $x(i,t){i.uniform4uiv(this.addr,t)}function Kx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(Rf):a=Af;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||If,r[a])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(Cf):a=Lf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pf,r[a])}function ty(i){switch(i){case 5126:return Fx;case 35664:return Ux;case 35665:return Ox;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ty(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function uf(i,t){i.seq.push(t),i.map[t.id]=t}function ey(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),a=Bh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){uf(e,l===void 0?new zh(o,i,t):new Hh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Gh(o),uf(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ey(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ny=37297,iy=0;function sy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ff=new jt;function ry(i){ge._getMatrix(ff,ge.workingColorSpace,i);let t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sy(i.getShaderSource(t),o)}else return r}function ay(i,t){let e=ry(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oy={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function ly(i,t){let e=oy[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new C;function cy(){ge.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function uy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ea(i){return i!==""}function mf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(fy,py)}function py(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(my,gy)}function gy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _y={[ds]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function xy(i){return _y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yy={[er]:"ENVMAP_MODE_REFRACTION"};function vy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var My={[pa]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function Sy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":My[i.combine]||"ENVMAP_BLENDING_NONE"}function by(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=xy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vy(e),u=Sy(e),d=hy(e),f=uy(r),p=s.createProgram(),y,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ea).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ea).join(`
`),_.length>0&&(_+=`
`)):(y=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),_=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?le.tonemapping_pars_fragment:"",e.toneMapping!==di?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,ay("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Vh(a),a=mf(a,e),a=gf(a,e),o=Vh(o),o=mf(o,e),o=gf(o,e),a=_f(a),o=_f(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=m+y+a,b=m+_+o,v=df(s,s.VERTEX_SHADER,x),S=df(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(S)||"",I=L.trim(),B=U.trim(),z=O.trim(),H=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let X=pf(s,v,"vertex"),et=pf(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+X+`
`+et)}else I!==""?$t("WebGLProgram: Program Info Log:",I):(B===""||z==="")&&(nt=!1);nt&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:_}})}s.deleteShader(v),s.deleteShader(S),g=new ir(s,p),M=dy(s,p)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,ny)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var Ey=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}},Xh=class{constructor(t){this.id=Ey++,this.code=t,this.usedTimes=0}};function wy(i){return i===Ki||i===va||i===Ma}function Ty(i,t,e,n,s,r){let a=new Br,o=new Wh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,M,P,A,L,U){let O=A.fog,I=L.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||B,z),nt=d[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&$t("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=et!==void 0?et.length:0,It=0;I.morphAttributes.position!==void 0&&(It=1),I.morphAttributes.normal!==void 0&&(It=2),I.morphAttributes.color!==void 0&&(It=3);let Xt,J,vt,Pt;if(nt){let St=pi[nt];Xt=St.vertexShader,J=St.fragmentShader}else{Xt=g.vertexShader,J=g.fragmentShader;let St=o.getVertexShaderStage(g),Ae=o.getFragmentShaderStage(g);o.update(g,St,Ae),vt=St.id,Pt=Ae.id}let Vt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,Ee=L.isBatchedMesh===!0,qt=!!g.map,ne=!!g.matcap,ce=!!H,j=ce&&H.isPMREMTexture===!0,ht=!!g.aoMap,ut=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,Qt=!!g.displacementMap,Dt=!!g.emissiveMap,se=!!g.metalnessMap,ae=!!g.roughnessMap,ye=g.anisotropy>0,N=g.clearcoat>0,Ue=g.diffuseRoughness>0,st=g.dispersion>0,Zt=g.retroreflectivity>0,rt=g.iridescence>0,fe=g.sheen>0,At=g.transmission>0,kt=ye&&!!g.anisotropyMap,R=N&&!!g.clearcoatMap,E=N&&!!g.clearcoatNormalMap,k=N&&!!g.clearcoatRoughnessMap,tt=Ue&&!!g.diffuseRoughnessMap,W=rt&&!!g.iridescenceMap,lt=rt&&!!g.iridescenceThicknessMap,at=fe&&!!g.sheenColorMap,Y=fe&&!!g.sheenRoughnessMap,K=!!g.specularMap,pt=!!g.specularColorMap,D=!!g.specularIntensityMap,Q=At&&!!g.transmissionMap,$=At&&!!g.thicknessMap,xt=!!g.gradientMap,dt=!!g.alphaMap,_t=g.alphaTest>0,Wt=!!g.alphaHash,oe=!!g.extensions,ct=di;g.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Yt=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,re={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:Xt,fragmentShader:J,defines:g.defines,customVertexShaderID:vt,customFragmentShaderID:Pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qt,matcap:ne,envMap:ce,envMapMode:ce&&H.mapping,envMapPMREM:j,envMapMaxLod:j?Yt.length-1:null,envMapSize:j?Yt[0].width:null,aoMap:ht,lightMap:ut,bumpMap:Tt,normalMap:ft,displacementMap:Qt,emissiveMap:Dt,normalMapObjectSpace:ft&&g.normalMapType===Dd,normalMapTangentSpace:ft&&g.normalMapType===Sa,packedNormalMap:ft&&g.normalMapType===Sa&&wy(g.normalMap.format),metalnessMap:se,roughnessMap:ae,anisotropy:ye,anisotropyMap:kt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:k,diffuseRoughness:Ue,diffuseRoughnessMap:tt,dispersion:st,retroreflection:Zt,iridescence:rt,iridescenceMap:W,iridescenceThicknessMap:lt,sheen:fe,sheenColorMap:at,sheenRoughnessMap:Y,specularMap:K,specularColorMap:pt,specularIntensityMap:D,transmission:At,transmissionMap:Q,thicknessMap:$,gradientMap:xt,opaque:g.transparent===!1&&g.blending===tr&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Wt,combine:g.combine,mapUv:qt&&f(g.map.channel),aoMapUv:ht&&f(g.aoMap.channel),lightMapUv:ut&&f(g.lightMap.channel),bumpMapUv:Tt&&f(g.bumpMap.channel),normalMapUv:ft&&f(g.normalMap.channel),displacementMapUv:Qt&&f(g.displacementMap.channel),emissiveMapUv:Dt&&f(g.emissiveMap.channel),metalnessMapUv:se&&f(g.metalnessMap.channel),roughnessMapUv:ae&&f(g.roughnessMap.channel),anisotropyMapUv:kt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:at&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:pt&&f(g.specularColorMap.channel),specularIntensityMapUv:D&&f(g.specularIntensityMap.channel),transmissionMapUv:Q&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:dt&&f(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ft||ye),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(qt||dt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:It,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:qt&&g.map.isVideoTexture===!0&&ge.getTransfer(g.map.colorSpace)===we,decodeVideoTextureEmissive:Dt&&g.emissiveMap.isVideoTexture===!0&&ge.getTransfer(g.emissiveMap.colorSpace)===we,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===He,flipSided:g.side===je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:oe&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&g.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)M.push(P),M.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(_(M,g),m(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function _(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let M=d[g.type],P;if(M){let A=pi[M];P=Qd.clone(A.uniforms)}else P=g.uniforms;return P}function b(g,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new by(i,M,g,s),l.push(P),h.set(M,P)),P}function v(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:T}}function Ay(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ry(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,_,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:_,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=_,x.group=m),t++,x}function c(d,f,p,y,_,m,x){x.reversedDepth===!0&&(_=-_);let b=o(d,f,p,y,_,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function l(d,f,p,y,_,m){let x=o(d,f,p,y,_,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||Ry),n.length>1&&n.sort(f||yf),s.length>1&&s.sort(f||yf)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vf,i.set(n,[a])):s>=r.length?(a=new vf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Rt};break;case"SpotLight":e={position:new C,direction:new C,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ly=0;function Dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ny(i){let t=new Py,e=Iy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new ee,a=new ee;function o(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,y=0,_=0,m=0,x=0,b=0,v=0,S=0,T=0,g=0,M=0,P=0,A=0;l.sort(Dy);for(let U=0,O=l.length;U<O;U++){let I=l[U],B=I.color,z=I.intensity,H=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ki?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],z);A++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=nt;let It=et.getViewportCount();for(let Xt=0;Xt<It;Xt++)n.sunShadowMatrix[y+Xt]=et.getMatrix(Xt),n.sunShadowCascade[y+Xt]=et._cascadeData[Xt];y+=It,p++}n.sun[f]=X,f++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.directionalShadow[_]=it,n.directionalShadowMap[_]=nt,n.directionalShadowMatrix[_]=I.shadow.matrix,S++}n.directional[_]=X,_++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(B).multiplyScalar(z),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[x]=X;let et=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,et.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[x]=et.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=nt,g++}x++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(B).multiplyScalar(z),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=X,b++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let et=I.shadow,it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,it.shadowCameraNear=et.camera.near,it.shadowCameraFar=et.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=nt,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(z),X.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[v]=X,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==_||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==b||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==S||L.numPointShadows!==T||L.numSpotShadows!==g||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=_,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,L.sunLength=f,L.directionalLength=_,L.pointLength=m,L.spotLength=x,L.rectAreaLength=b,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=S,L.numPointShadows=T,L.numSpotShadows=g,L.numSpotMaps=M,L.numLightProbes=A,n.version=Ly++)}function c(l,h){let u=0,d=0,f=0,p=0,y=0,_=0,m=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let v=l[x];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Mf(i){let t=new Ny(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Fy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mf(i),t.set(s,[o])):r>=a.length?(o=new Mf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`,By=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],ky=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Sf=new ee,ba=new C,kh=new C;function zy(i,t,e){let n=new qi,s=new gt,r=new gt,a=new Be,o=new Io,c=new Lo,l={},h=e.maxTextureSize,u={[ui]:je,[je]:ui,[He]:He},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Uy,fragmentShader:Oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ht(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let m=this.type;this.render=function(T,g,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===hd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(fs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=m!==this.type;O&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let z=T[I],H=z.shadow;if(H===void 0){$t("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();s.multiply(nt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===js){if(z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Nn(s.x,s.y,{format:Ki,type:ei,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Ci(s.x,s.y,qn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Ai,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else z.isPointLight?(H.map=new wa(s.x),H.map.depthTexture=new qr(s.x,ti)):(H.map=new Nn(s.x,s.y),H.map.depthTexture=new Ci(s.x,s.y,ti)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Ai,this.type===ds?(H.map.depthTexture.compareFunction=X?vh:yh,H.map.depthTexture.minFilter=Mn,H.map.depthTexture.magFilter=Mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,M);let it=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let It=0;It<et;It++){let Xt=H.getCamera(It);if(z.isPointLight){let J=H.camera,vt=H.matrix,Pt=z.distance||J.far;Pt!==J.far&&(J.far=Pt,J.updateProjectionMatrix()),ba.setFromMatrixPosition(z.matrixWorld),J.position.copy(ba),kh.copy(J.position),kh.add(By[It]),J.up.copy(ky[It]),J.lookAt(kh),J.updateMatrixWorld(),vt.makeTranslation(-ba.x,-ba.y,-ba.z),Sf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Sf,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,It),i.clear();else{It===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(It);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}n=H.getFrustum(It),v(g,M,Xt,z,it,this.type)}H.isPointLightShadow!==!0&&this.type===js&&x(H,M),H.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(P,A,L)};function x(T,g){let M=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nn(s.x,s.y,{format:Ki,type:ei}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,f,y,null)}function b(T,g,M,P){let A=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=A.uuid,O=g.uuid,I=l[U];I===void 0&&(I={},l[U]=I);let B=I[O];B===void 0&&(B=A.clone(),I[O]=B,g.addEventListener("dispose",S)),A=B}if(A.visible=g.visible,A.wireframe=g.wireframe,P===js?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=M}return A}function v(T,g,M,P,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===js)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let I=t.update(T),B=T.material;if(Array.isArray(B)){let z=I.groups;for(let H=0,nt=z.length;H<nt;H++){let X=z[H],et=B[X.materialIndex];if(et&&et.visible){let it=b(T,et,P,L);T.onBeforeShadow(i,T,g,M,I,it,X),i.renderBufferDirect(M,null,I,it,T,X),T.onAfterShadow(i,T,g,M,I,it,X)}}}else if(B.visible){let z=b(T,B,P,L);T.onBeforeShadow(i,T,g,M,I,z,null),i.renderBufferDirect(M,null,I,z,T,null),T.onAfterShadow(i,T,g,M,I,z,null)}}let O=T.children;for(let I=0,B=O.length;I<B;I++)v(O[I],g,M,P,A,L)}function S(T){T.target.removeEventListener("dispose",S);for(let M in l){let P=l[M],A=T.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Hy(i,t){function e(){let D=!1,Q=new Be,$=null,xt=new Be(0,0,0,0);return{setMask:function(dt){$!==dt&&!D&&(i.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){D=dt},setClear:function(dt,_t,Wt,oe,ct){ct===!0&&(dt*=oe,_t*=oe,Wt*=oe),Q.set(dt,_t,Wt,oe),xt.equals(Q)===!1&&(i.clearColor(dt,_t,Wt,oe),xt.copy(Q))},reset:function(){D=!1,$=null,xt.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,$=null,xt=null,dt=null;return{setReversed:function(_t){if(Q!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Q=_t;let oe=dt;dt=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(_t){_t?ot(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(_t){$!==_t&&!D&&(i.depthMask(_t),$=_t)},setFunc:function(_t){if(Q&&(_t=Wd[_t]),xt!==_t){switch(_t){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=_t}},setLocked:function(_t){D=_t},setClear:function(_t){dt!==_t&&(dt=_t,Q&&(_t=1-_t),i.clearDepth(_t))},reset:function(){D=!1,$=null,xt=null,dt=null,Q=!1}}}function s(){let D=!1,Q=null,$=null,xt=null,dt=null,_t=null,Wt=null,oe=null,ct=null;return{setTest:function(Yt){D||(Yt?ot(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Yt){Q!==Yt&&!D&&(i.stencilMask(Yt),Q=Yt)},setFunc:function(Yt,re,St){($!==Yt||xt!==re||dt!==St)&&(i.stencilFunc(Yt,re,St),$=Yt,xt=re,dt=St)},setOp:function(Yt,re,St){(_t!==Yt||Wt!==re||oe!==St)&&(i.stencilOp(Yt,re,St),_t=Yt,Wt=re,oe=St)},setLocked:function(Yt){D=Yt},setClear:function(Yt){ct!==Yt&&(i.clearStencil(Yt),ct=Yt)},reset:function(){D=!1,Q=null,$=null,xt=null,dt=null,_t=null,Wt=null,oe=null,ct=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,_=!1,m=null,x=null,b=null,v=null,S=null,T=null,g=null,M=new Rt(0,0,0),P=0,A=!1,L=null,U=null,O=null,I=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,nt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=nt>=2);let et=null,it={},It=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),J=new Be().fromArray(It),vt=new Be().fromArray(Xt);function Pt(D,Q,$,xt){let dt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(D,_t),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<$;Wt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Q+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return _t}let Vt={};Vt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(Hs),Tt(!1),ft(jc),ot(i.CULL_FACE),ht(fs);function ot(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Bt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ee(D,Q){return d[D]!==Q?(i.bindFramebuffer(D,Q),d[D]=Q,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function qt(D,Q){let $=p,xt=!1;if(D){$=f.get(Q),$===void 0&&($=[],f.set(Q,$));let dt=D.textures;if($.length!==dt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Wt=dt.length;_t<Wt;_t++)$[_t]=i.COLOR_ATTACHMENT0+_t;$.length=dt.length,xt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,xt=!0);xt&&i.drawBuffers($)}function ne(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let ce={[ps]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};ce[pd]=i.MIN,ce[md]=i.MAX;let j={[gd]:i.ZERO,[_d]:i.ONE,[xd]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(D,Q,$,xt,dt,_t,Wt,oe,ct,Yt){if(D===fs){_===!0&&(Bt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),D!==ud){if(D!==m||Yt!==A){if((x!==ps||S!==ps)&&(i.blendEquation(i.FUNC_ADD),x=ps,S=ps),Yt)switch(D){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}b=null,v=null,T=null,g=null,M.set(0,0,0),P=0,m=D,A=Yt}return}dt=dt||Q,_t=_t||$,Wt=Wt||xt,(Q!==x||dt!==S)&&(i.blendEquationSeparate(ce[Q],ce[dt]),x=Q,S=dt),($!==b||xt!==v||_t!==T||Wt!==g)&&(i.blendFuncSeparate(j[$],j[xt],j[_t],j[Wt]),b=$,v=xt,T=_t,g=Wt),(oe.equals(M)===!1||ct!==P)&&(i.blendColor(oe.r,oe.g,oe.b,ct),M.copy(oe),P=ct),m=D,A=!1}function ut(D,Q){D.side===He?Bt(i.CULL_FACE):ot(i.CULL_FACE);let $=D.side===je;Q&&($=!$),Tt($),D.blending===tr&&D.transparent===!1?ht(fs):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xt=D.stencilWrite;o.setTest(xt),xt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function ft(D){D!==ld?(ot(i.CULL_FACE),D!==U&&(D===jc?i.cullFace(i.BACK):D===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),U=D}function Qt(D){D!==O&&(H&&i.lineWidth(D),O=D)}function Dt(D,Q,$){D?(ot(i.POLYGON_OFFSET_FILL),(I!==Q||B!==$)&&(I=Q,B=$,a.getReversed()&&(Q=-Q,$=-$),i.polygonOffset(Q,$))):Bt(i.POLYGON_OFFSET_FILL)}function se(D){D?ot(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function ae(D){D===void 0&&(D=i.TEXTURE0+z-1),et!==D&&(i.activeTexture(D),et=D)}function ye(D,Q,$){$===void 0&&(et===null?$=i.TEXTURE0+z-1:$=et);let xt=it[$];xt===void 0&&(xt={type:void 0,texture:void 0},it[$]=xt),(xt.type!==D||xt.texture!==Q)&&(et!==$&&(i.activeTexture($),et=$),i.bindTexture(D,Q||Vt[D]),xt.type=D,xt.texture=Q)}function N(){let D=it[et];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Zt(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function rt(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function kt(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function E(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function k(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function tt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function W(D,Q){u[D]!==Q&&(i.pixelStorei(D,Q),u[D]=Q)}function lt(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function at(D){vt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),vt.copy(D))}function Y(D,Q){let $=l.get(Q);$===void 0&&($=new WeakMap,l.set(Q,$));let xt=$.get(D);xt===void 0&&(xt=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,xt,xt),$.set(D,xt))}function K(D,Q,$){let dt=l.get(Q).get(D);c[dt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,$),c[dt]=$)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,it={},d={},c={},f=new WeakMap,p=[],y=null,_=!1,m=null,x=null,b=null,v=null,S=null,T=null,g=null,M=new Rt(0,0,0),P=0,A=!1,L=null,U=null,O=null,I=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Bt,bindFramebuffer:Ee,drawBuffers:qt,useProgram:ne,setBlending:ht,setMaterial:ut,setFlipSided:Tt,setCullFace:ft,setLineWidth:Qt,setPolygonOffset:Dt,setScissorTest:se,activeTexture:ae,bindTexture:ye,unbindTexture:N,compressedTexImage2D:Ue,compressedTexImage3D:st,texImage2D:E,texImage3D:k,pixelStorei:W,getParameter:tt,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:kt,texStorage3D:R,texSubImage2D:Zt,texSubImage3D:rt,compressedTexSubImage2D:fe,compressedTexSubImage3D:At,scissor:lt,viewport:at,reset:pt}}function Gy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return _?new OffscreenCanvas(R,E):Ur("canvas")}function x(R,E,k){let tt=1,W=kt(R);if((W.width>k||W.height>k)&&(tt=k/Math.max(W.width,W.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(tt*W.width),at=Math.floor(tt*W.height);d===void 0&&(d=m(lt,at));let Y=E?m(lt,at):d;return Y.width=lt,Y.height=at,Y.getContext("2d").drawImage(R,0,0,lt,at),$t("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+lt+"x"+at+")."),Y}else return"data"in R&&$t("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),R;return R}function b(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,E,k,tt,W,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let at;tt&&(at=t.get("EXT_texture_norm16"),at||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8),k===i.UNSIGNED_SHORT&&at&&(Y=at.R16_EXT),k===i.SHORT&&at&&(Y=at.R16_SNORM_EXT)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),E===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8),k===i.UNSIGNED_SHORT&&at&&(Y=at.RG16_EXT),k===i.SHORT&&at&&(Y=at.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&(k===i.UNSIGNED_SHORT&&at&&(Y=at.RGB16_EXT),k===i.SHORT&&at&&(Y=at.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),E===i.RGBA){let K=lt?Fr:ge.getTransfer(W);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=K===we?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&at&&(Y=at.RGBA16_EXT),k===i.SHORT&&at&&(Y=at.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(R,E){let k;return R?E===null||E===ti||E===gs?k=i.DEPTH24_STENCIL8:E===qn?k=i.DEPTH32F_STENCIL8:E===nr&&(k=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ti||E===gs?k=i.DEPTH_COMPONENT24:E===qn?k=i.DEPTH_COMPONENT32F:E===nr&&(k=i.DEPTH_COMPONENT16),k}function M(R,E){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),y.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function L(R){O(R.target)}function U(R){I(R.target)}function O(R){R.removeEventListener("dispose",L),A(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",U),A(R),nt(R)}function B(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):O(E))}p.clear(),u.clear()}function z(R){let E=n.get(R);if(E.__webglInit===void 0)return;let k=R.source,tt=f.get(k);if(tt){let W=tt[E.__cacheKey];W.usedTimes--,W.usedTimes===0&&H(R),Object.keys(tt).length===0&&f.delete(k)}n.remove(R)}function H(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let k=R.source,tt=f.get(k);delete tt[E.__cacheKey],a.memory.textures--}function nt(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&O(k),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(E.__webglFramebuffer[W]))for(let lt=0;lt<E.__webglFramebuffer[W].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[W][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[W]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[W])}else{if(Array.isArray(E.__webglFramebuffer))for(let W=0;W<E.__webglFramebuffer.length;W++)i.deleteFramebuffer(E.__webglFramebuffer[W]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let W=0;W<E.__webglColorRenderbuffer.length;W++)E.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[W]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=R.textures;for(let W=0,lt=tt.length;W<lt;W++){let at=n.get(tt[W]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(tt[W])}n.remove(R)}let X=0;function et(){X=0}function it(){return X}function It(R){X=R}function Xt(){let R=X;return R>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function J(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function vt(R,E){let k=n.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let tt=R.image;if(tt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,R,E);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function Pt(R,E){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ut(k,R,E);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function Vt(R,E){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ut(k,R,E);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function ot(R,E){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Tt(k,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}let Bt={[Ti]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Ee={[on]:i.NEAREST,[Id]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},qt={[Fd]:i.NEVER,[Mh]:i.ALWAYS,[Ud]:i.LESS,[yh]:i.LEQUAL,[Od]:i.EQUAL,[vh]:i.GEQUAL,[Bd]:i.GREATER,[kd]:i.NOTEQUAL};function ne(R,E){if(E.type===qn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===Yo||E.magFilter===ma||E.magFilter===Pi||E.minFilter===Mn||E.minFilter===Yo||E.minFilter===ma||E.minFilter===Pi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ee[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ee[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==ma&&E.minFilter!==Pi||E.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(R,E){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),P(E));let tt=E.source,W=f.get(tt);W===void 0&&(W={},f.set(tt,W));let lt=J(E);if(lt!==R.__cacheKey){W[lt]===void 0&&(W[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),W[lt].usedTimes++;let at=W[R.__cacheKey];at!==void 0&&(W[R.__cacheKey].usedTimes--,at.usedTimes===0&&H(E)),R.__cacheKey=lt,R.__webglTexture=W[lt].texture}return k}function j(R,E,k){return Math.floor(Math.floor(R/k)/E)}function ht(R,E,k,tt){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,k,tt,E.data);else{lt.sort((D,Q)=>D.start-Q.start);let at=0;for(let D=1;D<lt.length;D++){let Q=lt[at],$=lt[D],xt=Q.start+Q.count,dt=j($.start,E.width,4),_t=j(Q.start,E.width,4);$.start<=xt+1&&dt===_t&&j($.start+$.count-1,E.width,4)===dt?Q.count=Math.max(Q.count,$.start+$.count-Q.start):(++at,lt[at]=$)}lt.length=at+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let D=0,Q=lt.length;D<Q;D++){let $=lt[D],xt=Math.floor($.start/4),dt=Math.ceil($.count/4),_t=xt%E.width,Wt=Math.floor(xt/E.width),oe=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Wt,oe,ct,k,tt,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ut(R,E,k){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);let W=ce(R,E),lt=E.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+k);let at=n.get(lt);if(lt.version!==at.__version||W===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ct=ge.getPrimaries(ge.workingColorSpace),Yt=E.colorSpace===Li?null:ge.getPrimaries(E.colorSpace),re=E.colorSpace===Li||ct===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=x(E.image,!1,s.maxTextureSize);K=At(E,K);let pt=r.convert(E.format,E.colorSpace),D=r.convert(E.type),Q=T(E.internalFormat,pt,D,E.normalized,E.colorSpace,E.isVideoTexture);ne(tt,E);let $,xt=E.mipmaps,dt=E.isVideoTexture!==!0,_t=at.__version===void 0||W===!0,Wt=lt.dataReady,oe=M(E,K);if(E.isDepthTexture)Q=g(E.format===Ii,E.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,pt,D,null));else if(E.isDataTexture)if(xt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,oe,Q,xt[0].width,xt[0].height);for(let ct=0,Yt=xt.length;ct<Yt;ct++)$=xt[ct],dt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,pt,D,$.data):e.texImage2D(i.TEXTURE_2D,ct,Q,$.width,$.height,0,pt,D,$.data);E.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,oe,Q,K.width,K.height),Wt&&ht(E,K,pt,D)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,pt,D,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Q,xt[0].width,xt[0].height,K.depth);for(let ct=0,Yt=xt.length;ct<Yt;ct++)if($=xt[ct],E.format!==ni)if(pt!==null)if(dt){if(Wt)if(E.layerUpdates.size>0){let re=Lh($.width,$.height,E.format,E.type);for(let St of E.layerUpdates){let Ae=$.data.subarray(St*re/$.data.BYTES_PER_ELEMENT,(St+1)*re/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,St,$.width,$.height,1,pt,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,K.depth,pt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Q,$.width,$.height,K.depth,0,$.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,K.depth,pt,D,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Q,$.width,$.height,K.depth,0,pt,D,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,oe,Q,xt[0].width,xt[0].height);for(let ct=0,Yt=xt.length;ct<Yt;ct++)$=xt[ct],E.format!==ni?pt!==null?dt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,pt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Q,$.width,$.height,0,$.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,pt,D,$.data):e.texImage2D(i.TEXTURE_2D,ct,Q,$.width,$.height,0,pt,D,$.data)}else if(E.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,K.depth),Wt)if(E.layerUpdates.size>0){let ct=Lh(K.width,K.height,E.format,E.type);for(let Yt of E.layerUpdates){let re=K.data.subarray(Yt*ct/K.data.BYTES_PER_ELEMENT,(Yt+1)*ct/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,pt,D,re)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,D,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,pt,D,K.data);else if(E.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,oe,Q,K.width,K.height,K.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,D,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,pt,D,K.data);else if(E.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,oe,Q,K.width,K.height);else{let ct=K.width,Yt=K.height;for(let re=0;re<oe;re++)e.texImage2D(i.TEXTURE_2D,re,Q,ct,Yt,0,pt,D,null),ct>>=1,Yt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),K.parentNode!==ct){ct.appendChild(K),u.add(E),ct.onpaint=Yt=>{let re=Yt.changedElements;for(let St of u)re.includes(St.image)&&(St.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let re=i.RGBA,St=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,St,Ae,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(dt&&_t){let ct=kt(xt[0]);e.texStorage2D(i.TEXTURE_2D,oe,Q,ct.width,ct.height)}for(let ct=0,Yt=xt.length;ct<Yt;ct++)$=xt[ct],dt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,pt,D,$):e.texImage2D(i.TEXTURE_2D,ct,Q,pt,D,$);E.generateMipmaps=!1}else if(dt){if(_t){let ct=kt(K);e.texStorage2D(i.TEXTURE_2D,oe,Q,ct.width,ct.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,D,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,pt,D,K);b(E)&&E.mipmapsAutoUpdate===!0&&v(tt),at.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Tt(R,E,k){if(E.image.length!==6)return;let tt=ce(R,E),W=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let lt=n.get(W);if(W.version!==lt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let at=ge.getPrimaries(ge.workingColorSpace),Y=E.colorSpace===Li?null:ge.getPrimaries(E.colorSpace),K=E.colorSpace===Li||at===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let St=0;St<6;St++)!pt&&!D?Q[St]=x(E.image[St],!0,s.maxCubemapSize):Q[St]=D?E.image[St].image:E.image[St],Q[St]=At(E,Q[St]);let $=Q[0],xt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),_t=T(E.internalFormat,xt,dt,E.normalized,E.colorSpace),Wt=E.isVideoTexture!==!0,oe=lt.__version===void 0||tt===!0,ct=W.dataReady,Yt=M(E,$);ne(i.TEXTURE_CUBE_MAP,E);let re;if(E.isDepthTexture){if(_t=g(E.format===Ii,E.type),oe)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,$.width,$.height,0,xt,dt,null)}else if(pt){Wt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,$.width,$.height);for(let St=0;St<6;St++){re=Q[St].mipmaps;for(let Ae=0;Ae<re.length;Ae++){let sn=re[Ae];E.format!==ni?xt!==null?Wt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae,0,0,sn.width,sn.height,xt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae,_t,sn.width,sn.height,0,sn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae,0,0,sn.width,sn.height,xt,dt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae,_t,sn.width,sn.height,0,xt,dt,sn.data)}}}else{if(re=E.mipmaps,Wt&&oe){re.length>0&&Yt++;let St=kt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,St.width,St.height)}for(let St=0;St<6;St++)if(D){Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Q[St].width,Q[St].height,xt,dt,Q[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,Q[St].width,Q[St].height,0,xt,dt,Q[St].data);for(let Ae=0;Ae<re.length;Ae++){let Ui=re[Ae].image[St].image;Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae+1,0,0,Ui.width,Ui.height,xt,dt,Ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae+1,_t,Ui.width,Ui.height,0,xt,dt,Ui.data)}}else{Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,xt,dt,Q[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,xt,dt,Q[St]);for(let Ae=0;Ae<re.length;Ae++){let sn=re[Ae];Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae+1,0,0,xt,dt,sn.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ae+1,_t,xt,dt,sn.image[St])}}}b(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=W.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ft(R,E,k,tt,W,lt){let at=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),K=T(k.internalFormat,at,Y,k.normalized,k.colorSpace),pt=n.get(E),D=n.get(k);if(D.__renderTarget=E,!pt.__hasExternalTextures){let Q=Math.max(1,E.width>>lt),$=Math.max(1,E.height>>lt);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,lt,K,Q,$,E.depth,0,at,Y,null):e.texImage2D(W,lt,K,Q,$,0,at,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),rt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,W,D.__webglTexture,0,Zt(E)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,W,D.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(R,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let tt=E.depthTexture,W=tt&&tt.isDepthTexture?tt.type:null,lt=g(E.stencilBuffer,W),at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(E),lt,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,R)}else{let tt=E.textures;for(let W=0;W<tt.length;W++){let lt=tt[W],at=r.convert(lt.format,lt.colorSpace),Y=r.convert(lt.type),K=T(lt.internalFormat,at,Y,lt.normalized,lt.colorSpace);rt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(E),K,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(R,E,k){let tt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(E.depthTexture);W.__renderTarget=E;let lt=tt?E.depthTexture.image[0]:E.depthTexture.image;(!W.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),tt?ot(E.depthTexture,0):vt(E.depthTexture,0);let at=W.__webglTexture,Y=Zt(E),K=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,pt=E.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ai)rt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,at,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,at,0);else if(E.depthTexture.format===Ii)rt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,at,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(R){let E=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let W=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",W)};tt.addEventListener("dispose",W),E.__depthDisposeCallback=W}E.__boundDepthTexture=tt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Dt(E.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?Dt(E.__webglFramebuffer[0],R,0):Dt(E.__webglFramebuffer,R,0);else if(k){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),Qt(E.__webglDepthbuffer[tt],R,!1);else{let W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Qt(E.__webglDepthbuffer,R,!1);else{let W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,E,k){let tt=n.get(R);E!==void 0&&ft(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&se(R)}function ye(R){let E=R.texture,k=n.get(R),tt=n.get(E);R.addEventListener("dispose",U),P(R);let W=R.textures,lt=R.isWebGLCubeRenderTarget===!0,at=W.length>1;if(at||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,a.memory.textures++),lt){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let K=0;K<E.mipmaps.length;K++)k.__webglFramebuffer[Y][K]=i.createFramebuffer()}else k.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(E.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)k.__webglFramebuffer[Y]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(at)for(let Y=0,K=W.length;Y<K;Y++){let pt=n.get(W[Y]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&rt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<W.length;Y++){let K=W[Y];k.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let pt=r.convert(K.format,K.colorSpace),D=r.convert(K.type),Q=T(K.internalFormat,pt,D,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),$=Zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)ft(k.__webglFramebuffer[Y][K],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else ft(k.__webglFramebuffer[Y],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(at){for(let Y=0,K=W.length;Y<K;Y++){let pt=W[Y],D=n.get(pt),Q=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,D.__webglTexture),ne(Q,pt),ft(k.__webglFramebuffer,R,pt,i.COLOR_ATTACHMENT0+Y,Q,0),b(pt)&&v(Q)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),ne(Y,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)ft(k.__webglFramebuffer[K],R,E,i.COLOR_ATTACHMENT0,Y,K);else ft(k.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Y,0);b(E)?v(Y):E.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&se(R)}function N(R){let E=R.textures;for(let k=0,tt=E.length;k<tt;k++){let W=E[k];if(b(W)&&W.mipmapsAutoUpdate===!0){let lt=S(R),at=n.get(W).__webglTexture;e.bindTexture(lt,at),v(lt),e.unbindTexture()}}}let Ue=[];function st(R){if(R.samples>0){if(rt(R)===!1){let E=R.textures,k=R.width,tt=R.height,W=i.COLOR_BUFFER_BIT,lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(R),Y=E.length>1;if(Y)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[pt]);let D=n.get(E[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,W,i.NEAREST),c===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ue.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,at.__webglColorRenderbuffer[pt]);let D=n.get(E[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Zt(R){return Math.min(s.maxSamples,R.samples)}function rt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function At(R,E){let k=R.colorSpace,tt=R.format,W=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Nr&&k!==Li&&(ge.getTransfer(k)===we?(tt!==ni||W!==Rn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",k)),E}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Xt,this.resetTextureUnits=et,this.getTextureUnits=it,this.setTextureUnits=It,this.setTexture2D=vt,this.setTexture2DArray=Pt,this.setTexture3D=Vt,this.setTextureCube=ot,this.rebindTextures=ae,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=rt,this.dispose=B}function Vy(i,t){function e(n,s=Li){let r,a=ge.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===ni)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===ga||n===_a||n===xa||n===ya)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===va||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Ma||n===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",_=new qh,m={},x=e.getContextAttributes(),b=null,v=null,S=[],T=[],g=new gt,M=null,P=null,A=new un;A.viewport=new Be;let L=new un;L.viewport=new Be;let U=[A,L],O=new Vo,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let vt=S[J];return vt===void 0&&(vt=new qs,S[J]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(J){let vt=S[J];return vt===void 0&&(vt=new qs,S[J]=vt),vt.getGripSpace()},this.getHand=function(J){let vt=S[J];return vt===void 0&&(vt=new qs,S[J]=vt),vt.getHandSpace()};function z(J){let vt=T.indexOf(J.inputSource);if(vt===-1)return;let Pt=S[vt];Pt!==void 0&&(Pt.update(J.inputSource,J.frame,l||a),Pt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",nt);for(let J=0;J<S.length;J++){let vt=T[J];vt!==null&&(T[J]=null,S[J].disconnect(vt))}I=null,B=null,_.reset();for(let J in m)delete m[J];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",nt),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Vt=null,ot=null;x.depth&&(ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?Ii:Ai,Vt=x.stencil?gs:ti);let Bt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Nn(d.textureWidth,d.textureHeight,{format:ni,type:Rn,depthTexture:new Ci(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function nt(J){for(let vt=0;vt<J.removed.length;vt++){let Pt=J.removed[vt],Vt=T.indexOf(Pt);Vt>=0&&(T[Vt]=null,S[Vt].disconnect(Pt))}for(let vt=0;vt<J.added.length;vt++){let Pt=J.added[vt],Vt=T.indexOf(Pt);if(Vt===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=T.length){T.push(Pt),Vt=Bt;break}else if(T[Bt]===null){T[Bt]=Pt,Vt=Bt;break}if(Vt===-1)break}let ot=S[Vt];ot&&ot.connect(Pt)}}function X(J,vt){vt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(vt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let vt=J.near,Pt=J.far;_.texture!==null&&(_.depthNear>0&&(vt=_.depthNear),_.depthFar>0&&(Pt=_.depthFar)),O.near=L.near=A.near=vt,O.far=L.far=A.far=Pt,(I!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,B=O.far),O.layers.mask=J.layers.mask|6,A.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let Vt=J.parent,ot=O.cameras;X(O,Vt);for(let Bt=0;Bt<ot.length;Bt++)X(ot[Bt],Vt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),et(J,O,Vt)};function et(J,vt,Pt){Pt===null?J.matrix.copy(vt.matrixWorld):(J.matrix.copy(Pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(vt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(vt.projectionMatrix),J.projectionMatrixInverse.copy(vt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ws*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(J){return m[J]};let it=null;function It(J,vt){if(h=vt.getViewerPose(l||a),p=vt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Vt=!1;Pt.length!==O.cameras.length&&(O.cameras.length=0,Vt=!0);for(let qt=0;qt<Pt.length;qt++){let ne=Pt[qt],ce=null;if(f!==null)ce=f.getViewport(ne);else{let ht=u.getViewSubImage(d,ne);ce=ht.viewport,qt===0&&(t.setRenderTargetTextures(v,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(v))}let j=U[qt];j===void 0&&(j=new un,j.layers.enable(qt),j.viewport=new Be,U[qt]=j),j.matrix.fromArray(ne.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ne.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ce.x,ce.y,ce.width,ce.height),qt===0&&(O.matrix.copy(j.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Vt===!0&&O.cameras.push(j)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let qt=u.getDepthInformation(Pt[0]);qt&&qt.isValid&&qt.texture&&_.init(qt,s.renderState)}if(ot&&ot.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Pt.length;qt++){let ne=Pt[qt].camera;if(ne){let ce=m[ne];ce||(ce=new Yr,m[ne]=ce);let j=u.getCameraImage(ne);ce.sourceTexture=j}}}}for(let Pt=0;Pt<S.length;Pt++){let Vt=T[Pt],ot=S[Pt];Vt!==null&&ot!==void 0&&ot.update(Vt,vt,l||a)}it&&it(J,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),p=null}let Xt=new bf;Xt.setAnimationLoop(It),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},qy=new ee,Df=new jt;Df.set(-1,0,0,0,1,0,0,0,1);function Yy(i,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,Ch(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,x,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&f(_,m,v)):m.isMeshMatcapMaterial?(r(_,m),p(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),y(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?c(_,m,x,b):m.isSpriteMaterial?l(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===je&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===je&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let x=t.get(m),b=x.envMap,v=x.envMapRotation;b&&(_.envMap.value=b,_.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Df),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function c(_,m,x,b){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*x,_.scale.value=b*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function l(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,x){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function y(_,m){let x=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zy(i,t,e,n){let s={},r={};function a(x,b){let v=b.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,b){let v=s[x.id];v===void 0&&(p(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",_));let S=b.program;n.updateUBOMapping(x,S);let T=t.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let b=i.createBuffer(),v=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],v=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,g=v.length;T<g;T++){let M=v[T];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],T,P,S);else h(M,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,v,S){if(d(x,b,v,S)===!0){let T=x.__offset,g=x.value;if(Array.isArray(g)){let M=0;for(let P=0;P<g.length;P++){let A=g[P],L=y(A,!0);u(A,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function u(x,b,v){typeof x=="number"||typeof x=="boolean"?b[v]=x:x.isMatrix3?(b[v]=x.elements[0],b[v+1]=x.elements[1],b[v+2]=x.elements[2],b[v+3]=0,b[v+4]=x.elements[3],b[v+5]=x.elements[4],b[v+6]=x.elements[5],b[v+7]=0,b[v+8]=x.elements[6],b[v+9]=x.elements[7],b[v+10]=x.elements[8],b[v+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-v),v):x.toArray(b,v)}function d(x,b,v,S){let T=x.value,g=b+"_"+v;if(Array.isArray(T)){S[g]===void 0&&(S[g]=[]);let M=S[g],P=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(P=!0);return P}return f(T,S,g)}function f(x,b,v){if(b[v]===void 0)return typeof x=="number"||typeof x=="boolean"?b[v]=x:ArrayBuffer.isView(x)?b[v]=x.slice():b[v]=x.clone(),!0;{let S=b[v];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return b[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let b=x.uniforms,v=0,S=16;for(let g=0,M=b.length;g<M;g++){let P=Array.isArray(b[g])?b[g]:[b[g]];for(let A=0,L=P.length;A<L;A++){let U=P[A],O=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(b[g])||Array.isArray(U.value),B=v;for(let H=0,nt=O.length;H<nt;H++){let X=O[H],et=y(X,I),it=v%S,It=it%et.boundary,Xt=it+It;v+=It,Xt!==0&&S-Xt<et.storage&&(v+=S-Xt),H===0&&(B=v),v+=et.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((v-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let T=v%S;return T>0&&(v+=S-T),x.__size=v,x.__cache={},this}function y(x,b){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function _(x){let b=x.target;b.removeEventListener("dispose",_),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var $y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Ky(){return fi===null&&(fi=new Vr($y,16,16,Ki,ei),fi.name="DFG_LUT",fi.minFilter=Mn,fi.magFilter=Mn,fi.wrapS=li,fi.wrapT=li,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Nl=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,_=new Set([tl,jo,Qo]),m=new Set([Rn,ti,nr,gs,$o,Ko]),x=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,g=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,O=null,I=null,B=null;this._outputColorSpace=hn;let z=0,H=0,nt=null,X=-1,et=null,it=new Be,It=new Be,Xt=null,J=new Rt(0),vt=0,Pt=e.width,Vt=e.height,ot=1,Bt=null,Ee=null,qt=new Be(0,0,Pt,Vt),ne=new Be(0,0,Pt,Vt),ce=!1,j=new qi,ht=new bo,ut=!1,Tt=!1,ft=new ee,Qt=new C,Dt=new Be,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function ye(){return nt===null?ot:1}let N=n;function Ue(w,F){return e.getContext(w,F)}let st,Zt,rt,fe,At,kt,R,E,k,tt,W,lt,at,Y,K,pt,D,Q,$,xt,dt,_t,Wt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let F="webgl2";if(N=Ue(F,w),N===null)throw Ue(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Jt("WebGLRenderer: "+w.message),w}function oe(){st=new ox(N),st.init(),dt=new Vy(N,st),Zt=new K_(N,st,t,dt),rt=new Hy(N,st),Zt.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),O=N.createFramebuffer(),I=N.createFramebuffer(),B=N.createFramebuffer(),fe=new hx(N),At=new Ay,kt=new Gy(N,st,rt,At,Zt,dt,fe),R=new ax(A),E=new dm(N),_t=new Z_(N,E),k=new lx(N,E,fe,_t),tt=new dx(N,k,E,_t,fe),Q=new ux(N,Zt,kt),K=new J_(At),W=new Ty(A,R,st,Zt,_t,K),lt=new Yy(A,At),at=new Cy,Y=new Fy(st),D=new Y_(A,R,rt,tt,p,c),pt=new zy(A,tt,Zt),Wt=new Zy(N,fe,Zt,rt),$=new $_(N,st,fe),xt=new cx(N,st,fe),fe.programs=W.programs,A.capabilities=Zt,A.extensions=st,A.properties=At,A.renderLists=at,A.shadowMap=pt,A.state=rt,A.info=fe}y!==Rn&&(P=new px(y,e.width,e.height,o,s,r));let ct=new Yh(A,N);this.xr=ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w!==void 0&&(ot=w,this.setSize(Pt,Vt,!1))},this.getSize=function(w){return w.set(Pt,Vt)},this.setSize=function(w,F,q=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=w,Vt=F,e.width=Math.floor(w*ot),e.height=Math.floor(F*ot),q===!0&&(e.style.width=w+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Pt*ot,Vt*ot).floor()},this.setDrawingBufferSize=function(w,F,q){Pt=w,Vt=F,ot=q,e.width=Math.floor(w*q),e.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(y===Rn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(it)},this.getViewport=function(w){return w.copy(qt)},this.setViewport=function(w,F,q,G){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,F,q,G),rt.viewport(it.copy(qt).multiplyScalar(ye()).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,F,q,G){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,F,q,G),rt.scissor(It.copy(ne).multiplyScalar(ye()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){rt.setScissorTest(ce=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,q=!0){let G=0;if(w){let V=!1;if(nt!==null){let Mt=nt.texture.format;V=_.has(Mt)}if(V){let Mt=nt.texture.type,Nt=m.has(Mt),yt=D.getClearColor(),wt=D.getClearAlpha(),zt=yt.r,te=yt.g,pe=yt.b;Nt?(x[0]=zt,x[1]=te,x[2]=pe,x[3]=wt,N.clearBufferuiv(N.COLOR,0,x)):(b[0]=zt,b[1]=te,b[2]=pe,b[3]=wt,N.clearBufferiv(N.COLOR,0,b))}else G|=N.COLOR_BUFFER_BIT}F&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",St,!1),D.dispose(),at.dispose(),Y.dispose(),kt.dispose(),At.dispose(),R.dispose(),tt.dispose(),k.dispose(),_t.dispose(),Wt.dispose(),W.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",_u),ct.removeEventListener("sessionend",xu),es.stop()};function Yt(w){w.preventDefault(),Eh("WebGLRenderer: Context Lost."),L=!0}function re(){Eh("WebGLRenderer: Context Restored."),L=!1;let w=fe.autoReset,F=pt.enabled,q=pt.autoUpdate,G=pt.needsUpdate,V=pt.type;oe(),fe.autoReset=w,pt.enabled=F,pt.autoUpdate=q,pt.needsUpdate=G,pt.type=V}function St(w){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ae(w){let F=w.target;F.removeEventListener("dispose",Ae),sn(F)}function sn(w){Ui(w),At.remove(w)}function Ui(w){let F=At.get(w).programs;F!==void 0&&(F.forEach(function(q){W.releaseProgram(q)}),w.isShaderMaterial&&W.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,G,V,Mt){F===null&&(F=se);let Nt=V.isMesh&&V.matrixWorld.determinantAffine()<0,yt=Np(w,F,q,G,V);rt.setMaterial(G,Nt);let wt=q.index,zt=1;if(G.wireframe===!0){if(wt=k.getWireframeAttribute(q),wt===void 0)return;zt=2}let te=q.drawRange,pe=q.attributes.position,Ft=te.start*zt,me=(te.start+te.count)*zt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*zt),me=Math.min(me,(Mt.start+Mt.count)*zt)),wt!==null?(Ft=Math.max(Ft,0),me=Math.min(me,wt.count)):pe!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,pe.count));let Ze=me-Ft;if(Ze<0||Ze===1/0)return;_t.setup(V,G,yt,q,wt);let Ie,Pe=$;if(wt!==null&&(Ie=E.get(wt),Pe=xt,Pe.setIndex(Ie)),V.isMesh)G.wireframe===!0?(rt.setLineWidth(G.wireframeLinewidth*ye()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(V.isLine){let fn=G.linewidth;fn===void 0&&(fn=1),rt.setLineWidth(fn*ye()),V.isLineSegments?Pe.setMode(N.LINES):V.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else V.isPoints?Pe.setMode(N.POINTS):V.isSprite&&Pe.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Pe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let fn=V._multiDrawStarts,Ut=V._multiDrawCounts,vn=V._multiDrawCount,be=wt?E.get(wt).bytesPerElement:1,ns=At.get(G).currentProgram.getUniforms();for(let pn=0;pn<vn;pn++)ns.setValue(N,"_gl_DrawID",pn),Pe.render(fn[pn]/be,Ut[pn])}else if(V.isInstancedMesh)Pe.renderInstances(Ft,Ze,V.count);else if(q.isInstancedBufferGeometry){let fn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ut=Math.min(q.instanceCount,fn);Pe.renderInstances(Ft,Ze,Ut)}else Pe.render(Ft,Ze)};function gu(w,F,q,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),ut===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,vr(w,F,G),w.side=ui,w.needsUpdate=!0,vr(w,F,G),w.side=He):vr(w,F,G)}this.compile=function(w,F,q=null){q===null&&(q=w),U!==null&&U.renderStart(w,F,q),T=Y.get(q),T.init(F),M.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==q&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Tt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Tt),ut===!0&&K.setGlobalState(this.clippingPlanes,F),U!==null&&pt.render(T.state.shadowsArray,q,F);let G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Mt=V.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let yt=Mt[Nt];gu(yt,q,F,V),G.add(yt)}else gu(Mt,q,F,V),G.add(Mt)}),T=M.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,F,q=null){let G=this.compile(w,F,q);return new Promise(V=>{function Mt(){if(G.forEach(function(Nt){let wt=At.get(Nt).currentProgram;(wt===void 0||wt.isReady())&&G.delete(Nt)}),G.size===0){V(w);return}setTimeout(Mt,10)}st.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let mc=null;function Lp(w){mc&&mc(w)}function _u(){es.stop()}function xu(){es.start()}let es=new bf;es.setAnimationLoop(Lp),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(w){mc=w,ct.setAnimationLoop(w),w===null?es.stop():es.start()},ct.addEventListener("sessionstart",_u),ct.addEventListener("sessionend",xu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(w,F);let q=ct.enabled===!0&&ct.isPresenting===!0,G=P!==null&&(nt===null||q)&&P.begin(A,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,nt),T=Y.get(w,M.length),T.init(F),T.state.textureUnits=kt.getTextureUnits(),M.push(T),ft.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ht.setFromArrayCamera(F):j.setFromProjectionMatrix(ft,Vn,F.reversedDepth),Tt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Tt),S=at.get(w,g.length),S.init(),g.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&gc(Nt,F,-1/0,A.sortObjects)}gc(w,F,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&S.sort(Bt,Ee),ae=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ae&&D.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();let V=T.state.shadowsArray;if(pt.render(V,w,F),ut===!0&&K.endShadows(),(G&&P.hasRenderPass())===!1){let Nt=S.opaque,yt=S.transmissive;if(T.setupLights(),F.isArrayCamera){let wt=F.cameras;if(yt.length>0)for(let zt=0,te=wt.length;zt<te;zt++){let pe=wt[zt];vu(Nt,yt,w,pe)}ae&&D.render(w);for(let zt=0,te=wt.length;zt<te;zt++){let pe=wt[zt];yu(S,w,pe,pe.viewport)}}else yt.length>0&&vu(Nt,yt,w,F),ae&&D.render(w),yu(S,w,F)}nt!==null&&H===0&&(kt.updateMultisampleRenderTarget(nt),kt.updateRenderTargetMipmap(nt)),G&&P.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),_t.resetDefaultState(),X=-1,et=null,M.pop(),M.length>0?(T=M[M.length-1],kt.setTextureUnits(T.state.textureUnits),ut===!0&&K.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,U!==null&&U.renderEnd()};function gc(w,F,q,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Nt=F.isArrayCamera?ht:j;if(!w.frustumCulled||w.intersectsFrustum(Nt)){G&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ft);let yt=tt.update(w),wt=w.material;wt.visible&&S.push(w,yt,wt,q,Dt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=F.isArrayCamera?ht:j;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let yt=tt.update(w),wt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Dt.copy(yt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(ft)),Array.isArray(wt)){let zt=yt.groups;for(let te=0,pe=zt.length;te<pe;te++){let Ft=zt[te],me=wt[Ft.materialIndex];me&&me.visible&&S.push(w,yt,me,q,Dt.z,Ft,F)}}else wt.visible&&S.push(w,yt,wt,q,Dt.z,null,F)}}}let Mt=w.children;for(let Nt=0,yt=Mt.length;Nt<yt;Nt++)gc(Mt[Nt],F,q,G)}function yu(w,F,q,G){let{opaque:V,transmissive:Mt,transparent:Nt}=w;T.setupLightsView(q),ut===!0&&K.setGlobalState(A.clippingPlanes,q),G&&rt.viewport(it.copy(G)),V.length>0&&Ua(V,F,q),Mt.length>0&&Ua(Mt,F,q),Nt.length>0&&Ua(Nt,F,q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function vu(w,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ft=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Nn(1,1,{generateMipmaps:!0,type:Ft?ei:Rn,minFilter:Pi,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=T.state.transmissionRenderTarget[G.id],Nt=G.viewport||it;Mt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),wt=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(J),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),ae&&D.render(q);let te=A.toneMapping;A.toneMapping=di;let pe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ut===!0&&K.setGlobalState(A.clippingPlanes,G),Ua(w,q,G),kt.updateMultisampleRenderTarget(Mt),kt.updateRenderTargetMipmap(Mt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,Ze=F.length;me<Ze;me++){let Ie=F[me],{object:Pe,geometry:fn,material:Ut,group:vn}=Ie;if(Ut.side===He&&Pe.layers.test(G.layers)){let be=Ut.side;Ut.side=je,Ut.needsUpdate=!0,Mu(Pe,q,G,fn,Ut,vn),Ut.side=be,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(kt.updateMultisampleRenderTarget(Mt),kt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(yt,wt,zt),A.setClearColor(J,vt),pe!==void 0&&(G.viewport=pe),A.toneMapping=te}function Ua(w,F,q){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,Mt=w.length;V<Mt;V++){let Nt=w[V],{object:yt,geometry:wt,group:zt}=Nt,te=Nt.material;te.allowOverride===!0&&G!==null&&(te=G),yt.layers.test(q.layers)&&Mu(yt,F,q,wt,te,zt)}}function Mu(w,F,q,G,V,Mt){U!==null&&V.isNodeMaterial&&U.setObject(w,V),w.onBeforeRender(A,F,q,G,V,Mt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(A,F,q,G,w,Mt),V.transparent===!0&&V.side===He&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,A.renderBufferDirect(q,F,G,V,w,Mt),V.side=ui,V.needsUpdate=!0,A.renderBufferDirect(q,F,G,V,w,Mt),V.side=He):A.renderBufferDirect(q,F,G,V,w,Mt),w.onAfterRender(A,F,q,G,V,Mt)}function Su(w){let F=0;for(let q of w)q.texture!==null&&F++;return F}function vr(w,F,q){F.isScene!==!0&&(F=se);let G=At.get(w),V=T.state.lights,Mt=T.state.shadowsArray,Nt=V.state.version,yt=W.getParameters(w,V.state,Mt,F,q,T.state.lightProbeGridArray),wt=W.getProgramCacheKey(yt),zt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let te=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,te),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Ae),zt=new Map,G.programs=zt,G.programVariants=new Map);let pe=zt.get(wt);if(pe!==void 0){if(G.currentProgram===pe&&G.lightsStateVersion===Nt)return Eu(w,yt),pe}else yt.uniforms=W.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,q,yt),w.onBeforeCompile(yt,A),pe=W.acquireProgram(yt,wt),zt.set(wt,pe),G.uniforms=yt.uniforms;let Ft=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=K.uniform),Eu(w,yt),G.needsLights=Up(w),G.lightsStateVersion=Nt,G.needsLights&&(Ft.ambientLightColor.value=V.state.ambient,Ft.lightProbe.value=V.state.probe,Ft.sunLights.value=V.state.sun,Ft.sunLightShadows.value=V.state.sunShadow,Ft.directionalLights.value=V.state.directional,Ft.directionalLightShadows.value=V.state.directionalShadow,Ft.spotLights.value=V.state.spot,Ft.spotLightShadows.value=V.state.spotShadow,Ft.rectAreaLights.value=V.state.rectArea,Ft.ltc_1.value=V.state.rectAreaLTC1,Ft.ltc_2.value=V.state.rectAreaLTC2,Ft.pointLights.value=V.state.point,Ft.pointLightShadows.value=V.state.pointShadow,Ft.hemisphereLights.value=V.state.hemi,Ft.sunShadowMatrix.value=V.state.sunShadowMatrix,Ft.sunShadowCascade.value=V.state.sunShadowCascade,Ft.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ft.spotLightMatrix.value=V.state.spotLightMatrix,Ft.spotLightMap.value=V.state.spotLightMap,Ft.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Su(T.state.lightProbeGridArray),G.currentProgram=pe,G.uniformsList=null,pe}function Dp(w,F,q,G,V){let Mt=At.get(w),Nt=Mt.currentProgram.id+","+G+","+V,yt=Mt.programVariants.get(Nt);return yt===void 0?(yt=vr(w,F,q),Mt.programVariants.set(Nt,yt)):(Mt.currentProgram=yt,Mt.uniformsList=null,Mt.outputColorSpace=G,Mt.toneMapping=V),yt}function bu(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Eu(w,F){let q=At.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Np(w,F,q,G,V){F.isScene!==!0&&(F=se),kt.resetTextureUnits();let Mt=F.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,yt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ge.workingColorSpace,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=R.get(G.envMap||Nt,wt),te=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pe=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!q.morphAttributes.position,me=!!q.morphAttributes.normal,Ze=!!q.morphAttributes.color,Ie=di;G.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fn=Pe!==void 0?Pe.length:0,Ut=At.get(G),vn=T.state.lights;if(ut===!0&&(Tt===!0||w!==et)){let ke=w===et&&G.id===X;K.setState(G,w,ke)}let be=!1,ns=!1;G.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==zt||G.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==te||Ut.vertexTangents!==pe||Ut.morphTargets!==Ft||Ut.morphNormals!==me||Ut.morphColors!==Ze||Ut.morphTargetsCount!==fn||Ut.numLightProbeGrids!==Su(T.state.lightProbeGridArray)?be=!0:(Ut.outputColorSpace!==yt||Ut.toneMapping!==Ie)&&(ns=!0):(be=!0,Ut.__version=G.version);let pn=Ut.currentProgram;(be===!0||ns===!0)&&(pn=ns===!0?Dp(G,F,V,yt,Ie):vr(G,F,V),U&&G.isNodeMaterial&&U.onUpdateProgram(G,pn,Ut));let Oa=!1,Oi=!1,is=!1,Me=pn.getUniforms(),cn=Ut.uniforms;if(rt.useProgram(pn.program)&&(Oa=!0,Oi=!0,is=!0),G.id!==X&&(X=G.id,Oi=!0),Oa||et!==w){rt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(N,"projectionMatrix",w.projectionMatrix),Me.setValue(N,"viewMatrix",w.matrixWorldInverse);let rn=Me.map.cameraPosition;rn!==void 0&&rn.setValue(N,Qt.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Me.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),et!==w&&(et=w,Oi=!0,is=!0)}if(Ut.needsLights&&(vn.state.sunShadowMap.length>0&&Me.setValue(N,"sunShadowMap",vn.state.sunShadowMap,kt),vn.state.directionalShadowMap.length>0&&Me.setValue(N,"directionalShadowMap",vn.state.directionalShadowMap,kt),vn.state.spotShadowMap.length>0&&Me.setValue(N,"spotShadowMap",vn.state.spotShadowMap,kt),vn.state.pointShadowMap.length>0&&Me.setValue(N,"pointShadowMap",vn.state.pointShadowMap,kt)),V.isSkinnedMesh){Me.setOptional(N,V,"bindMatrix"),Me.setOptional(N,V,"bindMatrixInverse");let ke=V.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Me.setValue(N,"boneTexture",ke.boneTexture,kt))}V.isBatchedMesh&&(Me.setOptional(N,V,"batchingTexture"),Me.setValue(N,"batchingTexture",V._matricesTexture,kt),Me.setOptional(N,V,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",V._indirectTexture,kt),Me.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",V._colorsTexture,kt));let Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&Q.update(V,q,pn),(Oi||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,Me.setValue(N,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Ky()),Oi){if(Me.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&Fp(cn,is),Mt&&G.fog===!0&&lt.refreshFogUniforms(cn,Mt),lt.refreshMaterialUniforms(cn,G,ot,Vt,T.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ke=v,rn=0;for(let yi of T.state.lightProbeGridArray)yi.texture!==null&&(ke.textures[rn]=yi.texture,ke.min[rn]=yi.boundingBox.min,ke.max[rn]=yi.boundingBox.max,ke.resolution[rn]=yi.resolution,rn++);for(let yi in ke)ke[yi].length=rn;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution}ir.upload(N,bu(Ut),cn,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ir.upload(N,bu(Ut),cn,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Me.setValue(N,"center",V.center),Me.setValue(N,"modelViewMatrix",V.modelViewMatrix),Me.setValue(N,"normalMatrix",V.normalMatrix),Me.setValue(N,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let ke=G.uniformsGroups;for(let rn=0,yi=ke.length;rn<yi;rn++){let Tu=ke[rn];Wt.update(Tu,pn),Wt.bind(Tu,pn)}}return pn}function Fp(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Up(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,F,q){let G=At.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),At.get(w.texture).__webglTexture=F,At.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let q=At.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){nt=w,z=F,H=q;let G=null,V=!1,Mt=!1;if(w){let yt=At.get(w);if(yt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),it.copy(w.viewport),It.copy(w.scissor),Xt=w.scissorTest,rt.viewport(it),rt.scissor(It),rt.setScissorTest(Xt),X=-1;return}else if(yt.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(yt.__hasExternalTextures)kt.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let te=w.depthTexture;if(yt.__boundDepthTexture!==te){if(te!==null&&At.has(te)&&(w.width!==te.image.width||w.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let zt=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?G=zt[F][q]:G=zt[F],V=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?G=At.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[q]:G=zt,it.copy(w.viewport),It.copy(w.scissor),Xt=w.scissorTest}else it.copy(qt).multiplyScalar(ot).floor(),It.copy(ne).multiplyScalar(ot).floor(),Xt=ce;if(q!==0&&(G=O),rt.bindFramebuffer(N.FRAMEBUFFER,G)&&rt.drawBuffers(w,G),rt.viewport(it),rt.scissor(It),rt.setScissorTest(Xt),V){let yt=At.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,q)}else if(Mt){let yt=F;for(let wt=0;wt<w.textures.length;wt++){let zt=At.get(w.textures[wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+wt,zt.__webglTexture,q,yt)}}else if(w!==null&&q!==0){let yt=At.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,q)}X=-1};function wu(w){let F=At.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Zt.textureFormatReadable(w.format),F.__typeReadable=Zt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,q,G,V,Mt,Nt,yt=0){if(!(w&&w.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(wt=wt[Nt],Array.isArray(wt)&&(wt=wt[0])),wt){rt.bindFramebuffer(N.FRAMEBUFFER,wt);try{let zt=w.textures[yt],te=zt.format,pe=zt.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let Ft=wu(zt);if(Ft.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&q>=0&&q<=w.height-V&&N.readPixels(F,q,G,V,dt.convert(te),dt.convert(pe),Mt)}finally{let zt=nt!==null?At.get(nt).__webglFramebuffer:null;rt.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,G,V,Mt,Nt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(wt=wt[Nt],Array.isArray(wt)&&(wt=wt[0])),wt)if(F>=0&&F<=w.width-G&&q>=0&&q<=w.height-V){rt.bindFramebuffer(N.FRAMEBUFFER,wt);let zt=w.textures[yt],te=zt.format,pe=zt.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let Ft=wu(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels(F,q,G,V,dt.convert(te),dt.convert(pe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Ze=nt!==null?At.get(nt).__webglFramebuffer:null;rt.bindFramebuffer(N.FRAMEBUFFER,Ze);let Ie=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vd(N,Ie,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(me),N.deleteSync(Ie),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,q=0){let G=Math.pow(2,-q),V=Math.floor(w.image.width*G),Mt=Math.floor(w.image.height*G),Nt=F!==null?F.x:0,yt=F!==null?F.y:0;kt.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Nt,yt,V,Mt),rt.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,G=null,V=0,Mt=0){let Nt,yt,wt,zt,te,pe,Ft,me,Ze,Ie=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(q!==null)Nt=q.max.x-q.min.x,yt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,te=q.min.y,pe=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-V);Nt=Math.floor(Ie.width*Me),yt=Math.floor(Ie.height*Me),w.isDataArrayTexture?wt=Ie.depth:w.isData3DTexture?wt=Math.floor(Ie.depth*Me):wt=1,zt=0,te=0,pe=0}G!==null?(Ft=G.x,me=G.y,Ze=G.z):(Ft=0,me=0,Ze=0);let Pe=dt.convert(F.format),fn=dt.convert(F.type),Ut;F.isData3DTexture?(kt.setTexture3D(F,0),Ut=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(kt.setTexture2DArray(F,0),Ut=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(F,0),Ut=N.TEXTURE_2D),rt.activeTexture(N.TEXTURE0),rt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),rt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),rt.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let vn=rt.getParameter(N.UNPACK_ROW_LENGTH),be=rt.getParameter(N.UNPACK_IMAGE_HEIGHT),ns=rt.getParameter(N.UNPACK_SKIP_PIXELS),pn=rt.getParameter(N.UNPACK_SKIP_ROWS),Oa=rt.getParameter(N.UNPACK_SKIP_IMAGES);rt.pixelStorei(N.UNPACK_ROW_LENGTH,Ie.width),rt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie.height),rt.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),rt.pixelStorei(N.UNPACK_SKIP_ROWS,te),rt.pixelStorei(N.UNPACK_SKIP_IMAGES,pe);let Oi=w.isDataArrayTexture||w.isData3DTexture,is=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Me=At.get(w),cn=At.get(F),Zn=At.get(Me.__renderTarget),ke=At.get(cn.__renderTarget);rt.bindFramebuffer(N.READ_FRAMEBUFFER,Zn.__webglFramebuffer),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let rn=0;rn<wt;rn++)Oi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(w).__webglTexture,V,pe+rn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(F).__webglTexture,Mt,Ze+rn)),N.blitFramebuffer(zt,te,zt+Nt,te+yt,Ft,me,Ft+Nt,me+yt,N.DEPTH_BUFFER_BIT,N.NEAREST);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||At.has(w)){let Me=At.get(w),cn=At.get(F);rt.bindFramebuffer(N.READ_FRAMEBUFFER,I),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Zn=0;Zn<wt;Zn++)Oi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,V,pe+Zn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,V),is?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,cn.__webglTexture,Mt,Ze+Zn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,cn.__webglTexture,Mt),V!==0?N.blitFramebuffer(zt,te,zt+Nt,te+yt,Ft,me,Ft+Nt,me+yt,N.COLOR_BUFFER_BIT,N.NEAREST):is?N.copyTexSubImage3D(Ut,Mt,Ft,me,Ze+Zn,zt,te,Nt,yt):N.copyTexSubImage2D(Ut,Mt,Ft,me,zt,te,Nt,yt);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else is?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ut,Mt,Ft,me,Ze,Nt,yt,wt,Pe,fn,Ie.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,Mt,Ft,me,Ze,Nt,yt,wt,Pe,Ie.data):N.texSubImage3D(Ut,Mt,Ft,me,Ze,Nt,yt,wt,Pe,fn,Ie):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Mt,Ft,me,Nt,yt,Pe,fn,Ie.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Mt,Ft,me,Ie.width,Ie.height,Pe,Ie.data):N.texSubImage2D(N.TEXTURE_2D,Mt,Ft,me,Nt,yt,Pe,fn,Ie);rt.pixelStorei(N.UNPACK_ROW_LENGTH,vn),rt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be),rt.pixelStorei(N.UNPACK_SKIP_PIXELS,ns),rt.pixelStorei(N.UNPACK_SKIP_ROWS,pn),rt.pixelStorei(N.UNPACK_SKIP_IMAGES,Oa),Mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Ut),rt.unbindTexture()},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),rt.unbindTexture()},this.resetState=function(){z=0,H=0,nt=null,rt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Cn(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zh=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],Jy=.5*(Math.sqrt(3)-1),Aa=(3-Math.sqrt(3))/6;function Ol(i=1){let t=Cn(i),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),a=e[s];e[s]=e[r],e[r]=a}let n=new Uint8Array(512);for(let s=0;s<512;s++)n[s]=e[s&255];return function(r,a){let o=(r+a)*Jy,c=Math.floor(r+o),l=Math.floor(a+o),h=(c+l)*Aa,u=r-(c-h),d=a-(l-h),f,p;u>d?(f=1,p=0):(f=0,p=1);let y=u-f+Aa,_=d-p+Aa,m=u-1+2*Aa,x=d-1+2*Aa,b=c&255,v=l&255,S=0,T=0,g=0,M=.5-u*u-d*d;if(M>0){let L=Zh[n[b+n[v]]&7];M*=M,S=M*M*(L[0]*u+L[1]*d)}let P=.5-y*y-_*_;if(P>0){let L=Zh[n[b+f+n[v+p]]&7];P*=P,T=P*P*(L[0]*y+L[1]*_)}let A=.5-m*m-x*x;if(A>0){let L=Zh[n[b+1+n[v+1]]&7];A*=A,g=A*A*(L[0]*m+L[1]*x)}return 70*(S+T+g)}}var Ot=(i,t,e)=>i<t?t:i>e?e:i,Nf=(i,t,e)=>i+(t-i)*e;function ii(i,t,e){let n=Ot((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Ra(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var mi=32e3,De=mi/2,On=256,Pn=mi/On,$h=-140,ln=i=>new Rt(i),si={seabed:ln("#c8b88a"),sand:ln("#ecdcaa"),grass:[ln("#8cc463"),ln("#82bd5c"),ln("#97cb6c")],forest:[ln("#5f9a4c"),ln("#679f50")],field:[ln("#e4cb6c"),ln("#b9d97b"),ln("#c7a876"),ln("#a8cf6a"),ln("#d9b860")],airportGrass:ln("#a2d077"),alpine:ln("#a4a86f"),rock:[ln("#9b9089"),ln("#8d8890"),ln("#a39a8e")],snow:ln("#f4f6f9")},Bl=class{constructor(t=7){this.nA=Ol(t),this.nB=Ol(t+11),this.nC=Ol(t+23),this.flatZones=[],this.heights=null}fbm(t,e,n,s){let r=1,a=1,o=0,c=0;for(let l=0;l<s;l++)o+=r*t(e*a,n*a),c+=r,r*=.5,a*=2.03;return o/c}ridged(t,e){let n=1,s=1,r=0,a=0;for(let o=0;o<4;o++){let c=1-Math.abs(this.nB(t*s,e*s));c*=c,r+=n*c,a+=n,n*=.5,s*=2.1}return r/a}landMask(t,e){let n=this.nA,s=t+1800*n(t/9e3+11.3,e/9e3-4.1),r=e+1800*n(t/9e3-7.7,e/9e3+2.9),a=Math.hypot(s/15500,r/13e3),o=ii(1,.55,a),c=Math.hypot((t-12600)/1700,(e-12200)/1250);return o=Math.max(o,ii(1,.45,c)*.92),o}naturalHeight(t,e){let n=this.landMask(t,e),r=18+(this.fbm(this.nA,t/4200,e/4200,5)*.5+.5)*110;r+=Math.max(0,this.fbm(this.nC,t/2500+3,e/2500,4))*170;let a=Math.hypot((t-1500)/7500,(e+5200)/4600),o=Math.hypot((t+7800)/3400,(e-2200)/3e3),c=Math.max(ii(1,.18,a),.7*ii(1,.25,o));return r+=c*this.ridged(t/3800,e/3800)*1550,$h+(r-$h)*n}addFlatZone(t){this.flatZones.push(t)}flatWeight(t,e){let n=0,s=0;for(let r of this.flatZones){let a=t-r.cx,o=e-r.cz,c=a*Math.sin(r.heading)-o*Math.cos(r.heading),l=a*Math.cos(r.heading)+o*Math.sin(r.heading),h=Math.max(Math.abs(c)-r.halfL,0),u=Math.max(r.tMin-l,l-r.tMax,0),d=Math.hypot(h,u),f=1-ii(0,r.blend,d);f>n&&(n=f,s=r.elev)}return{w:n,elev:s}}build(){let t=On+1,e=new Float32Array(t*t);for(let n=0;n<t;n++)for(let s=0;s<t;s++){let r=-De+s*Pn,a=-De+n*Pn,o=this.naturalHeight(r,a),c=this.flatWeight(r,a);c.w>0&&(o=Nf(o,c.elev,c.w)),o>-1.2&&o<1.2&&(o=o>=0?1.2+o*.5:-1.2+o*.5),e[n*t+s]=o}return this.heights=e,e}heightAt(t,e){let n=(t+De)/Pn,s=(e+De)/Pn;if(n<0||s<0||n>=On||s>=On)return $h;let r=Math.floor(n),a=Math.floor(s),o=n-r,c=s-a,l=On+1,h=this.heights,u=h[a*l+r],d=h[a*l+r+1],f=h[(a+1)*l+r],p=h[(a+1)*l+r+1];return o+c<=1?u+(d-u)*o+(f-u)*c:p+(f-p)*(1-o)+(d-p)*(1-c)}normalAt(t,e,n){let s=(t+De)/Pn,r=(e+De)/Pn;if(s<0||r<0||s>=On||r>=On)return n.set(0,1,0);let a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=On+1,u=this.heights,d=u[o*h+a],f=u[o*h+a+1],p=u[(o+1)*h+a],y=u[(o+1)*h+a+1],_,m;return c+l<=1?(_=(f-d)/Pn,m=(p-d)/Pn):(_=(y-p)/Pn,m=(y-f)/Pn),n.set(-_,1,-m).normalize()}faceColor(t,e,n,s,r){let a=(Ra(Math.floor(t*.37),Math.floor(n*.41))-.5)*.06,o=this.flatZones.length?this.flatWeight(t,n).w:0;if(e<-.5)r.copy(si.seabed);else if(o>.55)r.copy(si.airportGrass);else if(e<7)r.copy(si.sand);else if(s<.72)r.copy(si.rock[Math.floor(Ra(t|0,n|0)*3)]);else if(e>1050+this.nC(t/900,n/900)*90)r.copy(si.snow);else if(e>760)r.copy(si.alpine).lerp(si.rock[0],Ot((e-760)/400,0,.6));else{let c=this.nC(t/1700+40,n/1700-12),l=Ra(Math.floor(t/520),Math.floor(n/520)),h=this.nA(t/5e3-20,n/5e3+9);c>.18&&e>20?r.copy(si.forest[l>.5?1:0]):e<190&&s>.975&&h>.05&&l<.75?r.copy(si.field[Math.floor(Ra(Math.floor(t/520)+7,Math.floor(n/520)-3)*si.field.length)]):r.copy(si.grass[Math.floor(l*3)%3])}return r.offsetHSL(0,0,a),r}createMesh(){let t=On+1,e=this.heights,n=On*On*2,s=new Float32Array(n*9),r=new Float32Array(n*9),a=new Rt,o=new C,c=new C,l=new C,h=new C,u=new C,d=new C,f=0,p=(x,b,v,S,T,g,M,P,A)=>{o.set(x,b,v),c.set(S,T,g),l.set(M,P,A),h.subVectors(c,o),u.subVectors(l,o),d.crossVectors(h,u).normalize(),this.faceColor((x+S+M)/3,(b+T+P)/3,(v+g+A)/3,d.y,a),s.set([x,b,v,S,T,g,M,P,A],f);for(let L=0;L<3;L++)r[f+L*3]=a.r,r[f+L*3+1]=a.g,r[f+L*3+2]=a.b;f+=9};for(let x=0;x<On;x++)for(let b=0;b<On;b++){let v=-De+b*Pn,S=v+Pn,T=-De+x*Pn,g=T+Pn,M=e[x*t+b],P=e[x*t+b+1],A=e[(x+1)*t+b],L=e[(x+1)*t+b+1];p(v,M,T,v,A,g,S,P,T),p(S,P,T,v,A,g,S,L,g)}let y=new Ge;y.setAttribute("position",new Je(s,3)),y.setAttribute("color",new Je(r,3)),y.computeVertexNormals();let _=new de({vertexColors:!0,flatShading:!0}),m=new Ht(y,_);return m.receiveShadow=!0,m.name="terrain",m}};function Uf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ge;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ff(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=Ff(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Ff(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Je(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ji=new Rt;function bn(i,t={}){return new de({color:i,flatShading:!0,...t})}function En(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.uv1&&e.deleteAttribute("uv1"),e.attributes.normal||e.computeVertexNormals();let n=e.attributes.position.count,s=new Float32Array(n*3);Ji.set(t);for(let r=0;r<n;r++)s[r*3]=Ji.r,s[r*3+1]=Ji.g,s[r*3+2]=Ji.b;return e.setAttribute("color",new Je(s,3)),e}function We(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.uv1&&e.deleteAttribute("uv1");let n=e.attributes.position,s=n.count,r=new Float32Array(s*3),a=new C,o=new C,c=new C,l=new C,h=new C;for(let u=0;u<s;u+=3){o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,u+1),l.fromBufferAttribute(n,u+2),h.copy(o).add(c).add(l).multiplyScalar(1/3),a.crossVectors(c.clone().sub(o),l.clone().sub(o)).normalize(),Ji.set(t(a,h));for(let d=0;d<3;d++)r[(u+d)*3]=Ji.r,r[(u+d)*3+1]=Ji.g,r[(u+d)*3+2]=Ji.b}return e.setAttribute("color",new Je(r,3)),e.computeVertexNormals(),e}var KS=new ee,Of=new Oe,Bf=new _n,kf=new C,zf=new C;function Qy(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=1,c=1){return Bf.set(n,s,r),Of.setFromEuler(Bf),kf.set(i,t,e),zf.set(a,o,c),new ee().compose(kf,Of,zf)}var In=class{constructor(){this.parts=[]}add(t,e,n){let s=e===null?t:En(t,e);return n&&s.applyMatrix4(n),this.parts.push(s),this}addAt(t,e,n,s,r,a=0,o=0,c=0,l=1,h=1,u=1){return this.add(t,e,Qy(n,s,r,a,o,c,l,h,u))}box(t,e,n,s,r,a,o,c=0,l=0,h=0){return this.addAt(new xe(t,e,n),s,r,a,o,c,l,h)}geometry(){if(!this.parts.length)return null;let t=Uf(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t}mesh(t){let e=this.geometry();return e?new Ht(e,t):new bt}};function Hf(i,t,e=new C(0,1,0)){let n=new C().subVectors(t,i),s=n.length();n.normalize();let r=new Oe().setFromUnitVectors(new C(0,1,0),n),a=new C().addVectors(i,t).multiplyScalar(.5);return{matrix:new ee().compose(a,r,new C(1,1,1)),len:s}}function Gf(i,t){i.updateMatrixWorld(!0);let e=new ee().copy(i.matrixWorld).invert(),n=new In;return i.traverse(s=>{if(!s.isMesh||s.userData.noBake)return;let r=!1,a=s.parent;for(;a;)a.userData.noBake&&(r=!0),a=a.parent;if(r)return;let o=Array.isArray(s.material)?s.material[0]:s.material;if(o.transparent)return;let c=s.geometry.clone(),l=new ee().multiplyMatrices(e,s.matrixWorld);if(c.attributes.color){let h=c.index?c.toNonIndexed():c;h.attributes.uv&&h.deleteAttribute("uv"),h.attributes.normal||h.computeVertexNormals(),h.applyMatrix4(l),n.parts.push(h)}else n.add(c,o.color.getHex(),l)}),n.mesh(t)}function gi(i){let t=new Xr(i);return t.colorSpace=hn,t.anisotropy=8,t}var kl=.25,ys=.1,Vf=.18,Kh=.12,Qh=[{id:"SFI",name:"Sonnenfeld International",x:1750,z:3750,heading:75,length:2200,width:40,surface:"asphalt",size:"large",side:1},{id:"SEH",name:"Seehafen",x:10250,z:-750,heading:45,length:1200,width:25,surface:"asphalt",size:"medium",side:-1},{id:"TNT",name:"Tannental",x:-8500,z:-1750,heading:135,length:950,width:22,surface:"asphalt",size:"medium",side:1},{id:"ADH",name:"Adlerhorst",x:3250,z:-3e3,heading:105,length:700,width:22,surface:"grass",size:"small",side:1},{id:"MWI",name:"M\xF6weninsel",x:12600,z:12200,heading:100,length:700,width:22,surface:"grass",size:"small",side:-1}];function Wf(i){let t=Math.round((i%360+360)%360/10)%36;return t===0&&(t=36),String(t).padStart(2,"0")}function zl(i,t,e,n,s,r,a){i.fillStyle=n,i.fillRect(0,0,t,e);for(let o=0;o<r;o++){let c=(a()-.5)*s;i.fillStyle=c>0?`rgba(255,255,255,${c})`:`rgba(0,0,0,${-c})`,i.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}}function Ca(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}var wn=new Map;function Xf(i,t,e){let n=`end-${i}-${t}-${e}`;if(wn.has(n))return wn.get(n);let s=512,r=2048,a=Ca(s,r),o=a.getContext("2d"),c=Cn(i*1e3+t);zl(o,s,r,"#5d6068",.08,9e3,c);let l=s/i,h=r/t,u=(p,y,_,m)=>o.fillRect(p*l,(t-y-m)*h,_*l,m*h);o.fillStyle="#f2f2ec",u(1,0,.9,t),u(i-1.9,0,.9,t),u(1,1.5,i-2,1.2);let d=Math.max(2,Math.floor((i/2-5)/3.4));for(let p=0;p<d;p++)u(i/2+2.5+p*3.4,6,1.8,30),u(i/2-2.5-p*3.4-1.8,6,1.8,30);if(o.save(),o.translate(i/2*l,(t-42)*h),o.scale(l,h),o.font="bold 12px Arial, Helvetica, sans-serif",o.textAlign="center",o.textBaseline="bottom",o.save(),o.scale(i>=30?.55:.45,1),o.fillText(e,0,0),o.restore(),o.restore(),t>=200)for(let p of[3.5,6.2])u(i/2+p,150,1.6,22),u(i/2-p-1.6,150,1.6,22);t>=290&&(u(i/2+4.5,240,5,45),u(i/2-4.5-5,240,5,45));for(let p=70;p+30<t;p+=50)u(i/2-.45,p,.9,30);let f=gi(a);return wn.set(n,f),f}function jy(i){let t=`mid-${i}`;if(wn.has(t))return wn.get(t);let e=256,n=512,s=50,r=Ca(e,n),a=r.getContext("2d");zl(a,e,n,"#5d6068",.08,2500,Cn(i));let o=e/i,c=n/s;a.fillStyle="#f2f2ec",a.fillRect(1*o,0,.9*o,n),a.fillRect((i-1.9)*o,0,.9*o,n),a.fillRect((i/2-.45)*o,10*c,.9*o,30*c);let l=gi(r);return l.wrapT=Ti,wn.set(t,l),l}function tv(){if(wn.has("taxi"))return wn.get("taxi");let i=Ca(128,128),t=i.getContext("2d");zl(t,128,128,"#666970",.07,600,Cn(5)),t.fillStyle="#e8c330",t.fillRect(61,0,6,128);let e=gi(i);return e.wrapT=Ti,wn.set("taxi",e),e}function ev(){if(wn.has("apron"))return wn.get("apron");let i=Ca(256,256),t=i.getContext("2d");zl(t,256,256,"#a9a8a2",.06,1500,Cn(9)),t.strokeStyle="rgba(70,70,70,0.35)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=gi(i);return e.wrapS=e.wrapT=Ti,wn.set("apron",e),e}function nv(){if(wn.has("grassrwy"))return wn.get("grassrwy");let i=Ca(128,256),t=i.getContext("2d");for(let s=0;s<8;s++)t.fillStyle=s%2?"#7fbf58":"#8fca66",t.fillRect(s*16,0,16,256);let e=Cn(3);for(let s=0;s<600;s++)t.fillStyle=e()>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(e()*128,e()*256,2,3);let n=gi(i);return n.wrapT=Ti,wn.set("grassrwy",n),n}var Jh=class{constructor(t,e){Object.assign(this,t),this.hdgRad=tn.degToRad(t.heading),this.elev=Math.round(Math.max(10,e.naturalHeight(t.x,t.z))),this.numberA=Wf(t.heading),this.numberB=Wf(t.heading+180),this.surfaces=[];let n=t.width,s=t.length,r=t.side;this.runway={s0:-s/2,s1:s/2,t0:-n/2,t1:n/2};let a=t.surface==="grass"?ys:kl;this.surfaces.push({...this.runway,h:a,type:t.surface==="grass"?"grassRunway":"asphalt"});let o=(h,u)=>r>0?[h,u]:[-u,-h];if(this.taxis=[],t.size==="large"){let u=n/2+70,[d,f]=o(u-18/2,u+18/2);this.taxis.push({s0:-s/2+10,s1:s/2-10,t0:d,t1:f,along:"s"});for(let _ of[-s/2+19,0,s/2-19]){let[m,x]=o(n/2,u-9);this.taxis.push({s0:_-9,s1:_+9,t0:m,t1:x,along:"t"})}let[p,y]=o(u+18/2,u+18/2+130);this.apron={s0:-260,s1:260,t0:p,t1:y}}else{let h=t.size==="medium"?15:12,u=t.size==="medium"?55:40,[d,f]=o(n/2,n/2+u);this.taxis.push({s0:-h/2,s1:h/2,t0:d,t1:f,along:"t"});let[p,y]=o(n/2+u,n/2+u+(t.size==="medium"?90:60));this.apron={s0:t.size==="medium"?-140:-80,s1:t.size==="medium"?140:80,t0:p,t1:y}}let c=t.surface==="grass"?"grassTaxi":"asphalt";for(let h of this.taxis)this.surfaces.push({...h,h:t.surface==="grass"?ys-.04:Vf,type:c});this.surfaces.push({...this.apron,h:t.surface==="grass"?ys-.05:Kh,type:t.surface==="grass"?"grassTaxi":"asphalt"});let l=r>0?this.apron.t1+70:this.apron.t0-70;this.buildingT=r>0?this.apron.t1:this.apron.t0,this.extent=Math.hypot(s/2+300,Math.abs(l)+300),e.addFlatZone({cx:t.x,cz:t.z,heading:this.hdgRad,halfL:s/2+260,tMin:Math.min(-n/2,l)-230,tMax:Math.max(n/2,l)+230,elev:this.elev,blend:t.size==="large"?900:650})}toLocal(t,e){let n=t-this.x,s=e-this.z;return{s:n*Math.sin(this.hdgRad)-s*Math.cos(this.hdgRad),t:n*Math.cos(this.hdgRad)+s*Math.sin(this.hdgRad)}}toWorld(t,e,n=new C){return n.x=this.x+Math.sin(this.hdgRad)*t+Math.cos(this.hdgRad)*e,n.z=this.z-Math.cos(this.hdgRad)*t+Math.sin(this.hdgRad)*e,n.y=this.elev,n}surfaceAt(t,e){let n=t-this.x,s=e-this.z;if(n*n+s*s>this.extent*this.extent)return null;let{s:r,t:a}=this.toLocal(t,e),o=null;for(let c of this.surfaces)r>=c.s0&&r<=c.s1&&a>=c.t0&&a<=c.t1&&(!o||c.h>o.h)&&(o=c);return o}build(t,e){let n=new bt;n.position.set(this.x,this.elev,this.z),n.rotation.y=-this.hdgRad,n.name=`airport-${this.id}`;let s=this.width,r=this.length,a=(x,b,v)=>{let S=x.s1-x.s0,T=x.t1-x.t0,g;x.along==="t"?(g=new Qe(S,T),g.rotateX(-Math.PI/2),g.rotateY(Math.PI/2)):(g=new Qe(T,S),g.rotateX(-Math.PI/2));let M=new Ht(g,v);return M.position.set((x.t0+x.t1)/2,b,-(x.s0+x.s1)/2),M.receiveShadow=!0,n.add(M),M};if(this.surface==="asphalt"){let x=Math.min(300,r*.32),b=r-2*x,v=new de({map:Xf(s,x,this.numberA)}),S=new de({map:Xf(s,x,this.numberB)}),T=jy(s).clone();T.repeat.set(1,b/50),T.needsUpdate=!0;let g=new de({map:T});a({s0:-r/2,s1:-r/2+x,t0:-s/2,t1:s/2},kl,v);let M=a({s0:r/2-x,s1:r/2,t0:-s/2,t1:s/2},kl,S);M.rotation.y=Math.PI,a({s0:-r/2+x,s1:r/2-x,t0:-s/2,t1:s/2},kl,g);for(let A of this.taxis){let L=tv().clone(),U=A.along==="t"?A.t1-A.t0:A.s1-A.s0;L.repeat.set(1,U/((A.along==="t"?A.s1-A.s0:A.t1-A.t0)*1)),L.needsUpdate=!0,a(A,Vf,new de({map:L}))}let P=ev().clone();P.repeat.set((this.apron.t1-this.apron.t0)/40,(this.apron.s1-this.apron.s0)/40),P.needsUpdate=!0,a(this.apron,Kh,new de({map:P}))}else{let x=nv().clone();x.repeat.set(1,r/60),x.needsUpdate=!0,a({...this.runway},ys,new de({map:x}));let b=bn("#94c96d");for(let v of this.taxis)a(v,ys-.04,b);a(this.apron,ys-.05,bn("#a3cf7c"))}let o=new In,c=this.side,l=this.buildingT,h=x=>l+c*x;if(this.surface==="grass")for(let x=-r/2;x<=r/2+.1;x+=60)for(let b of[-s/2-1.5,s/2+1.5])o.box(.9,.35,.5,"#f4f4f0",b,.17,-x);else for(let x=-r/2;x<=r/2+.1;x+=60)for(let b of[-s/2-2,s/2+2])o.addAt(new Gt(.05,.05,.4,5),"#555",b,.2,-x),o.addAt(new Gt(.12,.12,.12,6),"#f3efe0",b,.46,-x);let u=(x,b,v,S,T,g,M)=>{o.box(S,T,v,g,b,T/2,-x);let P=new Gt(S/2,S/2,v,7,1,!1,0,Math.PI);P.rotateX(Math.PI/2).rotateZ(Math.PI/2),o.addAt(P,M,b,T,-x),o.box(.3,T*.8,v*.8,"#7d8a96",b-c*(S/2),T*.4,-x)};if(this.size==="large"){let x=h(26);o.box(24,11,150,"#eef0ec",x,5.5,0),o.box(24.6,2.6,150.6,"#5d93c6",x,7.2,0),o.box(25,.8,151,"#c9ccc8",x,11.4,0);let b={s:120,t:h(55)};o.addAt(new Gt(2.2,2.8,26,8),"#e9e6de",b.t,13,-b.s),o.addAt(new Gt(4.2,3.4,4.5,8),"#4e86b8",b.t,28.25,-b.s),o.addAt(new Gt(4.8,4.8,.8,8),"#d6d2c8",b.t,30.9,-b.s),o.addAt(new Gt(.15,.15,4,5),"#888",b.t,33.3,-b.s);for(let v of[-210,-160,170,220])u(v,h(30),40,36,13,"#d8dde2","#9fb3c4");for(let v of[260,285])o.addAt(new Gt(6,6,9,10),"#f2f2f2",h(20),4.5,-v)}else this.size==="medium"?(u(-80,h(20),28,24,9,"#e6e1d6","#b5705a"),u(-40,h(20),28,24,9,"#e6e1d6","#b5705a"),o.box(14,6,34,"#f1ede2",h(12),3,40),o.box(14.4,1.6,34.4,"#5d93c6",h(12),3.8,40),o.box(15,.6,35,"#b0675a",h(12),6.3,40),o.addAt(new Gt(1.4,1.8,12,8),"#ece8df",h(16),6,85),o.addAt(new Gt(2.8,2.4,3,8),"#4e86b8",h(16),13.5,85),o.addAt(new Gt(3.2,3.2,.6,8),"#d6d2c8",h(16),15.3,85)):(u(-30,h(16),22,20,7,"#d9c9a8","#7c9a6a"),o.box(8,4,10,"#efe7d6",h(8),2,25),o.addAt(new xn(7.5,2.5,4,1),"#a45a4a",h(8),5.25,25,0,Math.PI/4,0));let d=o.mesh(bn("#ffffff",{vertexColors:!0}));if(d.castShadow=!0,d.receiveShadow=!0,n.add(d),t){let x=this.size==="large"?5:this.size==="medium"?3:1,b=(this.apron.t0+this.apron.t1)/2;for(let v=0;v<x;v++){let S=this.apron.s0+30+v*26;if(S>this.apron.s1-20)break;let T=t(e),g=this.surface==="grass"?ys-.05:Kh;T.position.set(b+c*15,g+1.18,-S),T.rotation.y=c*Math.PI/2+(e()-.5)*.3,n.add(T)}}let f=new bt,p=new Ht(new Gt(.08,.1,6,6),bn("#d8d8d8"));p.position.y=3,f.add(p);let y=new bt;y.position.y=6,y.rotation.order="YXZ";let _=new In;for(let x=0;x<5;x++){let b=.45-x*.05,v=.45-(x+1)*.05,S=new Gt(v,b,.6,7,1,!0);_.addAt(S,x%2?"#f5f5f5":"#f06a2a",0,0,-.3-x*.6,-Math.PI/2,0,0)}let m=_.mesh(bn("#ffffff",{vertexColors:!0,side:He}));return y.add(m),f.add(y),f.position.set(-c*(s/2+35),(this.surface==="grass",0),-(-r/2+160)),n.add(f),this.sockPivot=y,this.group=n,n}updateWindsock(t,e,n){if(!this.sockPivot)return;let s=tn.degToRad(t+180),r=Math.sin(n*3.1+this.x)*.05*Math.min(1,e/5);this.sockPivot.rotation.y=-(s-this.hdgRad)+r,this.sockPivot.rotation.x=-(1-Math.min(1,e/13))*1.25}};function qf(i){return Qh.map(t=>new Jh(t,i))}var rr=4;function iv(){let i=new In;return i.addAt(new Gt(.12,.16,.25,5),"#7a5a3c",0,.125,0),i.addAt(new xn(.42,.55,6),"#3f7d47",0,.48,0),i.addAt(new xn(.32,.45,6),"#478a4e",0,.78,0),i.geometry()}function sv(){let i=new In;return i.addAt(new Gt(.07,.1,.4,5),"#7a5a3c",0,.2,0),i.addAt(new Wn(.36,0),"#6aa84f",0,.62,0),i.geometry()}function rv(i){let t=new In;t.box(1,.7,1.3,"#f3eee3",0,.35,0);let e=new Gt(.62,.62,1.42,3,1);return e.rotateX(-Math.PI/2),t.addAt(e,i,0,.7+.31,0,0,0,0,1,1,1),t.geometry()}var Hl=class{constructor(t,e){this.scene=t,this.world=e,this.group=new bt,this.group.name="scenery",t.add(this.group),this.treeGroup=null,this.cloudMesh=null,this.turbines=[]}okSpot(t,e,n=6,s=1e3,r=.82,a=250){let o=this.world.terrain,c=o.heightAt(t,e);if(c<n||c>s||o.normalAt(t,e,new C).y<r)return null;for(let h of this.world.airports){let{s:u,t:d}=h.toLocal(t,e);if(Math.abs(u)<h.length/2+260+a&&d>Math.min(-h.width/2,h.buildingT)-230-a&&d<Math.max(h.width/2,h.buildingT)+230+a)return null}return c}buildTrees(t=1){this.treeGroup&&(this.group.remove(this.treeGroup),this.treeGroup.traverse(m=>m.geometry&&m.geometry.dispose()));let e=new bt;this.treeGroup=e;let n=this.world.terrain,s=Cn(1234),r=bn("#ffffff",{vertexColors:!0}),a=[iv(),sv()],o=[];for(let m=0;m<rr*rr*2;m++)o.push([]);let c=Math.round(14e3*t),l=De*2/rr,h=0,u=0;for(;u<c&&h<c*12;){h++;let m=(s()*2-1)*De*.85,x=(s()*2-1)*De*.85,b=n.nC(m/1700+40,x/1700-12),v=b>.18?.95:b>0?.18:.04;if(s()>v)continue;let S=this.okSpot(m,x,7,980,.8,120);if(S===null)continue;let T=S>420||b>.35?s()<.85?0:1:s()<.35?0:1,g=Math.min(rr-1,Math.floor((m+De)/l)),M=Math.min(rr-1,Math.floor((x+De)/l));o[(M*rr+g)*2+T].push([m,S,x,T===0?9+s()*9:7+s()*6,s()]),u++}let d=new ee,f=new Oe,p=new C,y=new C,_=new Rt;o.forEach((m,x)=>{if(!m.length)return;let b=x%2,v=new Xi(a[b],r,m.length);m.forEach(([S,T,g,M,P],A)=>{f.setFromAxisAngle(new C(0,1,0),P*6.28),y.set(S,T-.6,g),p.set(M*(.85+P*.3),M,M*(.85+P*.3)),d.compose(y,f,p),v.setMatrixAt(A,d),_.setHSL(0,0,.88+P*.24),v.setColorAt(A,_)}),v.castShadow=!1,v.receiveShadow=!1,v.computeBoundingSphere(),e.add(v)}),this.group.add(e)}buildVillages(){let t=Cn(777),e=this.world.terrain,n=bn("#ffffff",{vertexColors:!0}),s=["#b8584a","#6f7f99","#9a6b4f"],r=s.map(()=>[]),a=[];for(let d of this.world.airports){let f=t()*Math.PI*2;a.push([d.x+Math.cos(f)*1700,d.z+Math.sin(f)*1700,30])}for(let d=0;d<14;d++)a.push([(t()*2-1)*11e3,(t()*2-1)*9e3,12+Math.floor(t()*20)]);for(let[d,f,p]of a){let y=p;for(let _=0;_<p*3&&y>0;_++){let m=d+(t()-.5)*700,x=f+(t()-.5)*700,b=this.okSpot(m,x,6,450,.93,80);b!==null&&(r[Math.floor(t()*s.length)].push([m,b,x,t()]),y--)}}let o=new ee,c=new Oe,l=new C,h=new C,u=new Rt;r.forEach((d,f)=>{if(!d.length)return;let p=new Xi(rv(s[f]),n,d.length);d.forEach(([y,_,m,x],b)=>{c.setFromAxisAngle(new C(0,1,0),Math.floor(x*4)*(Math.PI/2)+x*.3);let v=7+x*5;h.set(y,_-.8,m),l.set(v,v*(.9+x*.4),v),o.compose(h,c,l),p.setMatrixAt(b,o),u.setHSL(.08,.3,.9+x*.1),p.setColorAt(b,u)}),p.computeBoundingSphere(),this.group.add(p)})}buildLandmarks(){let t=Cn(99),e=this.world.terrain,n=bn("#f4f4f4"),s=0;for(let o=0;o<400&&s<9;o++){let c=t()*Math.PI*2,l=8e3+t()*3500,h=Math.cos(c)*l*1.15,u=Math.sin(c)*l,d=this.okSpot(h,u,30,300,.9,600);if(d===null)continue;let f=new bt;f.position.set(h,d-1,u);let p=new Ht(new Gt(1.2,2.2,80,8),n);p.position.y=40,f.add(p);let y=new Ht(new xe(3,3,7),n);y.position.set(0,80,0),f.add(y);let _=new bt;_.position.set(0,80,-4);let m=new In;for(let x=0;x<3;x++){let b=new xe(1.6,34,.4);b.translate(0,18,0),b.rotateZ(x*Math.PI*2/3),m.add(b,"#f7f7f7")}m.addAt(new xn(1.6,3,8),"#e6e6e6",0,0,-1.2,-Math.PI/2,0,0),_.add(m.mesh(bn("#ffffff",{vertexColors:!0}))),f.add(_),f.rotation.y=-.6,this.group.add(f),this.turbines.push({rotor:_,speed:.6+t()*.4}),s++}for(let o=0;o<200;o++){let c=-4e3+t()*8e3,l=7e3+t()*4e3,h=e.heightAt(c,l);if(h<3||h>25)continue;let u=new In;for(let f=0;f<6;f++)u.addAt(new Gt(2.6-(f+1)*.15,2.6-f*.15,4,10),f%2?"#f5f5f5":"#d8453c",0,2+f*4,0);u.addAt(new Gt(2.4,2.4,.5,10),"#333",0,24.25,0),u.addAt(new Gt(1.4,1.4,2.5,10),"#ffe9a0",0,25.75,0),u.addAt(new xn(2,2.2,10),"#d8453c",0,28.1,0);let d=u.mesh(bn("#ffffff",{vertexColors:!0}));d.position.set(c,h-1,l),this.group.add(d);break}let r=new In,a=0;for(let o=0;o<400&&a<14;o++){let c=(t()*2-1)*15e3,l=(t()*2-1)*15e3;if(e.heightAt(c,l)>-8)continue;let h=t()*Math.PI*2,u=new xe(2.4,1.2,8),d=new ee().makeRotationY(h).setPosition(c,.3,l);r.add(u,"#f2efe6",d);let f=new xn(2.2,9,3);f.scale(.15,1,1),r.add(f,"#ffffff",new ee().makeRotationY(h).setPosition(c,5.8,l)),a++}this.group.add(r.mesh(bn("#ffffff",{vertexColors:!0})))}buildClouds(t="few",e=5){this.cloudMesh&&(this.group.remove(this.cloudMesh),this.cloudMesh.geometry.dispose(),this.cloudMesh=null);let n=Cn(e),s=t==="none"?0:t==="few"?55:150;if(!s)return;let r=t==="few"?1500:1050,a=new In;for(let c=0;c<s;c++){let l=(n()*2-1)*19e3,h=(n()*2-1)*19e3,u=r+n()*500,d=4+Math.floor(n()*5),f=120+n()*220;for(let p=0;p<d;p++){let y=new Wn(1,1),_=f*(.6+n()*.6),m=_*(.42+n()*.2);a.addAt(y,p%3===0?"#f3f6fa":"#ffffff",l+(n()-.5)*f*2.2,u+n()*f*.25,h+(n()-.5)*f*1.4,0,n()*3,0,_,m,_*(.8+n()*.4))}}let o=new de({vertexColors:!0,flatShading:!0,emissive:new Rt("#9aa3ad")});this.cloudMesh=a.mesh(o),this.cloudMesh.name="clouds",this.group.add(this.cloudMesh)}update(t,e){for(let n of this.turbines)n.rotor.rotation.z+=t*n.speed}};var Yf={morning:{label:"Morgen",sunAz:110,sunEl:13,top:"#78a9e0",horizon:"#f3dcc6",sun:"#ffd6a6",sunI:2.3,hemiSky:"#cfe0f2",hemiGround:"#b8b2a4",hemiI:1.5,water:"#4d9cc4"},noon:{label:"Mittag",sunAz:165,sunEl:55,top:"#4a93dc",horizon:"#cbe5f6",sun:"#fff4e2",sunI:2.5,hemiSky:"#d8eafb",hemiGround:"#b3b4ad",hemiI:1.45,water:"#3d9ac6"},evening:{label:"Abend",sunAz:255,sunEl:8,top:"#5867aa",horizon:"#ffb98c",sun:"#ffaa66",sunI:2.2,hemiSky:"#b9abd2",hemiGround:"#a88d7c",hemiI:1.45,water:"#5a86b4"}},av=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ov=`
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
}`,Gl=class{constructor(t){this.scene=t,this.uniforms={topColor:{value:new Rt},horizonColor:{value:new Rt},sunColor:{value:new Rt},sunDir:{value:new C(0,1,0)}};let e=new Xn({uniforms:this.uniforms,vertexShader:av,fragmentShader:ov,side:je,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new Ht(new jn(1e3,32,16),e),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,this.dome.name="sky",t.add(this.dome),this.hemi=new la("#ffffff","#888866",1.2),t.add(this.hemi),this.sun=new fa("#ffffff",2.5),this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-28,n.right=28,n.top=28,n.bottom=-28,n.near=1,n.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.sunDir=new C,t.fog=new kr("#cbe5f6",2500,26e3),this.preset=null}apply(t,e=1){let n=Yf[t]||Yf.noon;this.preset=n;let s=tn.degToRad(n.sunAz),r=tn.degToRad(n.sunEl);this.sunDir.set(Math.sin(s)*Math.cos(r),Math.sin(r),-Math.cos(s)*Math.cos(r)).normalize(),this.uniforms.topColor.value.set(n.top),this.uniforms.horizonColor.value.set(n.horizon),this.uniforms.sunColor.value.set(n.sun),this.uniforms.sunDir.value.copy(this.sunDir),this.sun.color.set(n.sun),this.sun.intensity=n.sunI,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiI,this.scene.fog.color.set(n.horizon),this.scene.fog.near=2500*e,this.scene.fog.far=26e3*e}setShadows(t,e=2048){this.sun.castShadow=t,this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}update(t,e){this.dome.position.copy(t.getWorldPosition(new C)),this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(this.sunDir,200)}};var lv={asphalt:{roll:.015,brake:.65,lat:.85,bumps:0},grassRunway:{roll:.045,brake:.38,lat:.6,bumps:.4},grassTaxi:{roll:.05,brake:.35,lat:.6,bumps:.5},grass:{roll:.07,brake:.3,lat:.55,bumps:1},water:{roll:.5,brake:.5,lat:.5,bumps:0}},Vl=class{constructor(t){this.scene=t,this.terrain=new Bl(7),this.airports=qf(this.terrain),this.terrain.build(),this.root=new bt,this.root.name="world",t.add(this.root),this.terrainMesh=this.terrain.createMesh(),this.root.add(this.terrainMesh),this.waterMat=new aa({color:"#3d9ac6",specular:"#556677",shininess:40,flatShading:!0});let e=new Ht(new Qe(mi*8,mi*8),this.waterMat);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,e.name="water",this.root.add(e),this.sky=new Gl(t),this.scenery=new Hl(t,this),this.wind={fromDeg:240,speed:0,gust:0},this.time=0,this._n=new C}buildDetails(t,e=1){let n=Cn(42);for(let s of this.airports)this.root.add(s.build(t,n));this.scenery.buildTrees(e),this.scenery.buildVillages(),this.scenery.buildLandmarks(),this.scenery.buildClouds("few")}setEnvironment({time:t="noon",clouds:e="few",wind:n="calm"}={}){this.sky.apply(t,e==="many"?.75:1),this.waterMat.color.set(this.sky.preset.water),this.scenery.buildClouds(e,e==="many"?17:5);let s={calm:0,light:5,strong:11}[n]??0;this.wind.speed=s,this.wind.fromDeg=240+(Math.random()-.5)*60}windVector(t,e){let n=this.wind,s=tn.degToRad(n.fromDeg+180),r=this.time,a=n.speed>0?(Math.sin(r*.7)*.5+Math.sin(r*1.9+1.3)*.3+Math.sin(r*4.3)*.2)*n.speed*.25:0,o=1;if(e){let l=Math.max(0,e.y-Math.max(0,this.terrain.heightAt(e.x,e.z)));o=.55+.45*Math.min(1,l/300)}let c=(n.speed+a)*o;return t.set(Math.sin(s)*c,0,-Math.cos(s)*c),n.speed>0&&e&&(t.y=Math.sin(r*1.3+e.x*.002)*.25*n.speed*.1),t}groundAt(t,e,n){let s=this.terrain.heightAt(t,e),r="grass";n.normal=n.normal||new C,this.terrain.normalAt(t,e,n.normal);for(let a of this.airports){let o=a.surfaceAt(t,e);if(o){s=a.elev+o.h,r=o.type,n.normal.set(0,1,0);break}}return s<0&&(s=0,r="water",n.normal.set(0,1,0)),n.h=s,n.type=r,n.phys=lv[r],n}nearestAirport(t,e){let n=null,s=1/0;for(let r of this.airports){let a=Math.hypot(r.x-t,r.z-e);a<s&&(s=a,n=r)}return{airport:n,dist:s}}airportById(t){return this.airports.find(e=>e.id===t)||this.airports[0]}update(t){this.time+=t;for(let e of this.airports)e.updateWindsock(this.wind.fromDeg,this.wind.speed,this.time);this.scenery.update(t,this.time)}createMapImage(t=1024){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=new Rt;for(let o=0;o<t;o++)for(let c=0;c<t;c++){let l=-De+(c+.5)/t*mi,h=-De+(o+.5)/t*mi,u=this.terrain.heightAt(l,h);u<0?r.setRGB(.1,.22,.38):u<7?r.setRGB(.55,.52,.38):u<200?r.setRGB(.2+u/2e3,.36+u/3e3,.18):u<600?r.setRGB(.32+(u-200)/1600,.4,.22):u<1e3?r.setRGB(.55,.47,.36):r.setRGB(.85,.85,.88);let d=(o*t+c)*4;s.data[d]=r.r*255,s.data[d+1]=r.g*255,s.data[d+2]=r.b*255,s.data[d+3]=255}n.putImageData(s,0,0);let a=t/mi;for(let o of this.airports){let c=o.toWorld(-o.length/2,0),l=o.toWorld(o.length/2,0);n.strokeStyle="#e8e8e8",n.lineWidth=Math.max(2,o.width*a*1.5),n.beginPath(),n.moveTo((c.x+De)*a,(c.z+De)*a),n.lineTo((l.x+De)*a,(l.z+De)*a),n.stroke()}return e}};var ri=9.81,Re=Math.PI/180,Zf=1.943844,$f=3.28084,fb=new C(1,0,0),pb=new C(0,1,0),mb=new C(0,0,1),Wl=new Oe,jh=new C,Pa=new C,Xl=new C,ql=new C,ar=new C,or=new C,lr=new C,cv={q:90*Math.PI/180,p:180*Math.PI/180,r:80*Math.PI/180,authority:1.5,minAcc:2.5},Yn=new C,hv=new C,Bn=new C,vs=new C,tu=new C,cr=new C,Yl=new C,hr=new C,Ms=new C,eu=new C,Qi=new C,Kf=new Oe,Jf=new C,Ia={normal:new C},Qf=new C,La=new C;function jf(i){return 1.225*Math.pow(Math.max(.2,1-22558e-9*i),4.2559)}var Zl=class{constructor(t,e){this.spec=t,this.world=e,this.pos=new C,this.vel=new C,this.quat=new Oe,this.omega=new C,this.controls={elevator:0,aileron:0,rudder:0,throttle:0,trim:0,brake:0,parkingBrake:!1},this.assist=!0,this.maneuver=!1,this.flapIndex=0,this.flapsDeg=0,this.gearDown=!0,this.gearPos=1,this.rpm=0,this.spool=0,this.ab=0,this.surf={elev:0,ail:0,rud:0},this.engineRunning=!0,this.fuel={left:t.fuel.capacity/2,right:t.fuel.capacity/2},this.wheels=t.gear.wheels.map(n=>({...n,p:new C(...n.pos),compression:0,contact:!1,wasContact:!1,spin:0})),this.restHeight=t.gear.restHeight??-Math.min(...t.gear.wheels.map(n=>n.pos[1]))-.07,this.points=t.crashPoints.map(n=>({...n,p:new C(...n.pos)})),this.crashed=!1,this.crashReason="",this.events=[],this.state={ias:0,tas:0,gs:0,alpha:0,beta:0,altFt:0,aglFt:0,vsFpm:0,vsLag:0,pitch:0,roll:0,hdg:0,track:0,turnRate:0,ball:0,onGround:!0,stall:!1,gLoad:1,surface:"asphalt",groundSpeedMs:0,mach:0},this._prevHdg=0,this._airborneTime=0,this._groundRoll=0}reset({x:t,z:e,y:n,headingDeg:s,speed:r=0,onGround:a=!0,flapIndex:o=0,throttle:c=0,pitchDeg:l=0,gearUp:h=!1}){this.crashed=!1,this.crashReason="",this.events.length=0;let u=tn.degToRad(s),d=this.spec.aero;this.flapIndex=Ot(o,0,this.spec.flaps.positions.length-1),this.flapsDeg=this.spec.flaps.positions[this.flapIndex];let f=this.spec.flaps.positions,p=f[f.length-1]>0?this.flapsDeg/f[f.length-1]:0,y=tn.degToRad(l),_=0,m=0;if(!a&&r>5){let v=.5*jf(n)*r*r,S=this.spec.mass*ri*Math.cos(y)/(v*d.S);_=Ot((S-d.CL0-d.CLflap*p)/d.CLa,-.05,.2),m=Ot(-(d.Cm0+d.Cma*_+d.Cmflap*p)/d.Cmde,-.5,.5)}let x=tn.degToRad(this.spec.gear.groundPitchDeg||0);if(this.quat.setFromEuler(new _n(a?x:y+_,-u,0,"YXZ")),this.omega.set(0,0,0),a){let v=this.world.groundAt(t,e,Ia),S=this.restHeight;if(this.spec.gear.groundPitchDeg){let T=0;for(let g of this.wheels)T=Math.min(T,Bn.copy(g.p).applyQuaternion(this.quat).y);S=-T-.05}this.pos.set(t,v.h+S,e)}else this.pos.set(t,n,e);this.vel.x=Math.sin(u)*Math.cos(y)*r,this.vel.z=-Math.cos(u)*Math.cos(y)*r,this.vel.y=Math.sin(y)*r,this.controls.elevator=0,this.controls.aileron=0,this.controls.rudder=0,this._bankHold=null,this._gammaHold=null,this._pitchI=0,this.controls.throttle=c,this.controls.trim=a?this.spec.takeoffTrim||0:m,this.controls.brake=0,this.controls.parkingBrake=!1;let b=this.spec.engine;b.type==="jet"?(this.spool=Math.min(1,c/b.milAt),this.ab=0,this.rpm=b.idleN+(100-b.idleN)*this.spool):this.rpm=c>0||!a?b.idleRpm+c*1500:b.idleRpm,this.engineRunning=!0,this.fuel.left=this.fuel.right=this.spec.fuel.capacity/2,this.gearDown=!(h&&!a&&this.spec.gear.retractable),this.gearPos=this.gearDown?1:0;for(let v of this.wheels)v.contact=v.wasContact=a,v.compression=0;this._airborneTime=a?0:30,this.state.onGround=a,this._prevHdg=s,this.state.vsLag=0,this.updateState(.016)}cycleFlaps(t=1){let e=this.spec.flaps.positions.length;return this.flapIndex=(this.flapIndex+t+e)%e,this.flapIndex}step(t){if(this.crashed){this.vel.multiplyScalar(Math.max(0,1-t*3)),this.omega.multiplyScalar(Math.max(0,1-t*3)),this.pos.addScaledVector(this.vel,t);return}let e=this.spec,n=e.aero,s=this.controls,r=this.quat;Wl.copy(r).invert();let a=e.flaps.positions[this.flapIndex],o=e.flaps.speedDegPerSec*t;this.flapsMoving=Math.abs(this.flapsDeg-a)>.01,this.flapsDeg+=Ot(a-this.flapsDeg,-o,o);let c=e.flaps.positions[e.flaps.positions.length-1],l=c>0?this.flapsDeg/c:0;if(e.gear.retractable){let st=t/(e.gear.transitSec||5),Zt=this.gearDown?1:0;this.gearMoving=Math.abs(Zt-this.gearPos)>1e-4,this.gearPos+=Ot(Zt-this.gearPos,-st,st)}let h=jf(this.pos.y),u=h/1.225;this.fuel.left+this.fuel.right<=.01&&(this.engineRunning=!1);let f=e.engine;this.world.windVector(Jf,this.pos),jh.copy(this.vel).sub(Jf),Pa.copy(jh).applyQuaternion(Wl);let p=jh.length(),y=-Pa.z,_=-Pa.y,m=Pa.x,x=p>.5?Math.atan2(_,Math.abs(y)<1e-4?1e-4:y):0,b=p>.5?Math.asin(Ot(m/p,-1,1)):0,v=.5*h*p*p,S=Math.max(216.65,288.15-.0065*this.pos.y),T=p/(20.05*Math.sqrt(S)),g,M,P=0;if(f.type==="jet"){let st=this.engineRunning?s.throttle:0,Zt=Math.min(st/f.milAt,1),rt=st>f.milAt?(st-f.milAt)/(1-f.milAt):0;this.spool+=(Zt-this.spool)*Math.min(1,t/(Zt>this.spool?f.spoolUp:f.spoolDown)),this.ab+=((this.spool>.92?rt:0)-this.ab)*Math.min(1,t/.5),this.engineRunning?(this.rpm=f.idleN+(100-f.idleN)*this.spool,g=(f.idleThrust+(f.milThrust-f.idleThrust)*this.spool+(f.abThrust-f.milThrust)*this.ab)*Math.pow(u,.75)*(1+.18*T*T),P=(f.gphIdle+f.gphMil*this.spool+f.gphAb*this.ab)*u):(this.spool=0,this.ab=0,this.rpm+=(Math.min(p*.2,25)-this.rpm)*Math.min(1,t/3),g=-.004*v*n.S),M=v}else{let st=this.engineRunning?s.throttle:0,Zt=this.engineRunning?f.idleRpm+st*(f.staticRpm-f.idleRpm)+Math.min(p,70)*f.rpmPerMs*(.3+.7*st):Math.min(p,70)*12;this.rpm+=(Math.min(Zt,f.maxRpm)-this.rpm)*Math.min(1,t/.7);let rt=this.engineRunning?f.maxPower*Math.pow(u,1.1)*(.04+.96*st):0;g=Math.min(rt*f.staticThrustPerWatt,rt*f.propEfficiency/Math.max(p,1)),g-=(1-st)*p*f.windmillDrag,this.engineRunning&&(P=(f.gphIdle??1.8)+(f.gphRange??9.5)*st*u),M=v+f.slipstream*Math.max(0,g)}if(P>0){let st=P/3600*t;this.fuel.left=Math.max(0,this.fuel.left-st/2),this.fuel.right=Math.max(0,this.fuel.right-st/2)}let A=-this.omega.z,L=this.omega.x,U=-this.omega.y,O=n.S,I=n.b,B=n.c,z=n.alphaStall-l*n.flapStallReduce,H=n.CL0+n.CLflap*l+n.CLa*x,nt;if(x>z){let st=n.CL0+n.CLflap*l+n.CLa*z,Zt=Ot((x-z)/(8*Re),0,1);nt=st*(1-Zt)+(n.postStallCL??1.05)*Math.sin(2*x)*Zt,nt=Math.min(nt,st)}else if(x<-n.alphaStallNeg){let st=n.CL0+n.CLflap*l-n.CLa*n.alphaStallNeg,Zt=Ot((-n.alphaStallNeg-x)/(8*Re),0,1);nt=st*(1-Zt)+1.05*Math.sin(2*x)*Zt}else nt=H;let X=x>z,et=this.state.aglM??100,it=Math.max(.05,et/I),It=16*it*it/(1+16*it*it),Xt=n.CD0+n.CDflap*l+n.k*nt*nt*It+1.1*Math.sin(x)**2+(X?.05:0)+this.gearPos*(n.CDgear||0)+(n.CDwave?n.CDwave*(ii(.85,1.02,T)-.3*ii(1.2,2,T)):0),J=n.CYb*b+n.CYdr*s.rudder*(M/Math.max(v,1))*.6,vt=0;this._simT=(this._simT||0)+t,X&&p>10&&(vt=Math.sin(this._simT*11)*.02+n.stallWingDrop*Math.sign(b||.01)),Xl.copy(Pa).divideScalar(Math.max(p,.001)),ql.set(0,-Xl.z,Xl.y);let Pt=ql.length();Pt>1e-6&&ql.divideScalar(Pt),ar.set(0,0,0),p>.5&&(ar.addScaledVector(ql,v*O*nt),ar.addScaledVector(Xl,-v*O*Xt),ar.x+=v*O*J),ar.z-=g;let Vt=this.assist&&!this.state.onGround,ot=Vt&&e.fbw?e.fbw:null,Bt=ot?0:s.elevator,Ee=s.aileron,qt=0;if(Vt){Yl.set(1,0,0).applyQuaternion(r),hr.set(0,1,0).applyQuaternion(r);let st=Math.atan2(-Yl.y,hr.y),Zt=Math.cos(st);if(!ot&&Math.abs(st)<1.05&&v>50&&Math.abs(s.elevator)<.6){let W=Math.max(Zt,.5),lt=e.mass*ri/(v*O),at=(1/W-1)*lt/n.CLa,Y=ri/Math.max(p,20)*(1/W-W),K=-n.Cma*at-n.Cmq*Y*B/(2*p);Bt+=Ot(K/n.Cmde*(v/M),0,.4)}let rt=ot&&Math.abs(st)>115*Re;if(Math.abs(s.aileron)>.05||Math.abs(st)>65*Re&&!rt?this._bankHold=null:this._bankHold===null&&Math.abs(A)<4*Re&&(this._bankHold=Math.abs(st)<4*Re?0:rt&&Math.abs(st)>160*Re?Math.PI*Math.sign(st):st),ot){let W=0;if(Math.abs(s.aileron)>.05)W=s.aileron*ot.pMax;else if(this._bankHold!==null){let at=st-this._bankHold;at>Math.PI?at-=2*Math.PI:at<-Math.PI&&(at+=2*Math.PI),W=Ot(-at*2,-.5,.5)}let lt=-n.Clp*I/(2*Math.max(p,20)*n.Clda);Ee=Ot((W+1.5*(W-A))*lt,-1,1)}else this._bankHold!==null&&(qt=Ot(-n.assistBankHold*(st-this._bankHold),-.01,.01));let fe=z-3*Re,At=Math.max(Zt,.5),kt=Math.abs(st)<1.05?ri/Math.max(p,20)*(1/At-At):0,R=L-kt,E=Math.asin(Ot(this.vel.y/Math.max(this.vel.length(),1),-1,1)),k=Math.abs(s.elevator)>.04;if(k&&(this._lastHold=null),k||Math.abs(st)>65*Re&&!rt||v<50)!k&&this._gammaHold!==null&&(this._lastHold=this._gammaHold),this._gammaHold=null;else if(this._gammaHold===null){let W=E+Ot(R,-8*Re,8*Re)*.25;this._lastHold!=null&&Math.abs(W-this._lastHold)<12*Re&&(W=this._lastHold),this._lastHold=null,ot?Math.abs(W)<30*Re&&(this._gammaHold=Math.abs(W)<1.2*Re?0:W):this._gammaHold=Math.abs(W)<1.2*Re?0:Ot(W,-15*Re,8*Re)}let tt=null;if(ot&&k){let W=Math.max(p,30),lt=ot.qMax*(this.gearPos>.5?.5:1);tt=s.elevator>0?s.elevator*Math.min(lt,(ot.gMax-1)*ri/W):s.elevator*Math.min(lt,(1-ot.gMin)*ri/W)}else if(this._gammaHold!==null){let W=(e.vspeeds.vs1*(1-l)+e.vspeeds.vs0*l)*.5144*(n.assistVminFactor??1.3),lt=s.throttle>.7?Math.min(this._gammaHold,0):-20*Re,at=Math.max(lt,this._gammaHold-Math.max(0,W-p)*.06);tt=ot?Ot((at-E)*.8,-6*Re,6*Re):Ot((at-E)*.5,-4*Re,4*Re),rt&&(tt=-tt)}else ot&&(tt=0);if(tt!==null){if(x>fe&&(tt=Math.min(tt,-(x-fe)*3)),ot){x>ot.alphaMax&&(tt=Math.min(tt,-(x-ot.alphaMax)*3));let Y=this.state.gLoad;Y>ot.gMax&&(tt=Math.min(tt,-(Y-ot.gMax)*.2)),Y<ot.gMin&&(tt=Math.max(tt,(ot.gMin-Y)*.2))}let W=tt-R,lt=M*O*B*n.Cmde+Math.max(0,g)*(f.tvArm||0)*(f.tvMax||0),at=Ot((n.assistGainRef??980*O*B*n.Cmde)/Math.max(lt,1),n.assistGainMin??.4,2.5);if(ot){let Y=tt+kt,K=p*Y/ri+Math.cos(E)*Zt,pt=e.mass+(this.fuel.left+this.fuel.right)*2.72-e.fuel.capacity*1.36,D=Ot((K*pt*ri/Math.max(v*O,1)-n.CL0-n.CLflap*l)/n.CLa,-n.alphaStallNeg,ot.alphaMax),Q=n.Cm0+n.Cma*D+n.Cmflap*l+n.Cmq*Y*B/(2*Math.max(p,20));Bt+=Ot(-Q*v*O*B/Math.max(lt,1),-1,1)}x>fe&&W>0||(this._pitchI=Ot(this._pitchI+W*n.assistPitchI*at*t,-.7,.7)),Bt+=W*n.assistPitchP*at}Bt+=this._pitchI,x>fe&&(Bt=Math.min(Bt,.15)-(x-fe)*3*-n.Cma/n.Cmde)}else this._gammaHold=null,this.assist&&e.fbw&&this.state.onGround&&p>30?(this._pitchI*=Math.max(0,1-t*.7),Bt=Ot(s.elevator*.7+this._pitchI-L*9,-1,1)):(this.state.onGround||!this.assist)&&(this._pitchI=0);let ne=Ot(Bt+s.trim,-1,1),ce=n.Cnb+(Vt?n.assistCnb:0),j=.25*h*p*O;this.surf.elev=ne,this.surf.ail=Ee,this.surf.rud=s.rudder;let ht=v*O*I*(n.Clb*b+n.Clda*Ee+vt+qt)+j*I*I*(n.Clp*A+n.Clr*U),ut=v*O*B*(n.Cm0+n.Cma*x+n.Cmflap*l)+M*O*B*n.Cmde*ne+j*B*B*n.Cmq*L+g*(f.thrustPitchArm||0)+Math.max(0,g)*(f.tvArm||0)*Math.sin(ne*(f.tvMax||0)),Tt=v*O*I*(ce*b+n.Cnda*Ee)+M*O*I*n.Cndr*s.rudder+j*I*I*(n.Cnr*U+n.Cnp*A)-(this.assist?0:g*(f.pFactor||0)*(this.state.onGround?1:.3));this.assist&&this.state.onGround&&e.gear.tailwheel&&Math.abs(s.rudder)<.05&&(Tt-=U*e.mass*9),this.maneuverActive=!1;let ft=this.maneuver&&!this.state.onGround&&p>2?e.maneuver||cv:null;if(ft){let st=e.inertia,Zt=Math.max(0,g)*(f.tvArm||0)*Math.sin(f.tvMax||0),rt=ft.authority??1.5,fe=ft.minAcc??2.5,At=Math.abs(s.elevator)>.04,kt=x>z-2*Re||x<-n.alphaStallNeg;if(At){let k=s.elevator*ft.q,tt=Math.max((M*O*B*n.Cmde*rt+Zt)/st[0],fe),W=Ot((k-L)*6,-tt,tt);ut=st[0]*W,this.surf.elev=Ot(W/tt,-1,1),this._gammaHold=null,this._pitchI=0,this.maneuverActive=!0}else kt&&(ut=v*O*B*(n.Cm0+n.Cma*Math.sin(x)+n.Cmflap*l)+M*O*B*n.Cmde*s.trim+j*B*B*n.Cmq*L,this.surf.elev=s.trim,this._gammaHold=null,this._pitchI=0,this.maneuverActive=!0);let R=Math.max((v*O*I*n.Clda*rt+Zt*.15)/st[2],fe*2),E=Math.abs(s.rudder)>.05;if(Math.abs(s.aileron)>.05){let k=Ot((s.aileron*ft.p-A)*8,-R,R);ht=st[2]*k,this.surf.ail=Ot(k/R,-1,1),this._bankHold=null,this.maneuverActive=!0}else E&&x>z?(ht=st[2]*Ot((s.rudder*ft.r*1.3-A)*4,-R,R),this._bankHold=null):kt&&(ht=v*O*I*(n.Clb*b+vt)+j*I*I*(n.Clp*A+n.Clr*U),this.surf.ail=0,this._bankHold=null);if(E){let k=Math.max((M*O*I*n.Cndr*rt*2+Zt*.3)/st[1],fe);Tt=st[1]*Ot((s.rudder*ft.r-U)*5,-k,k),this.maneuverActive=!0}}lr.set(ut,-Tt,-ht),or.copy(ar).applyQuaternion(r),La.copy(or);let Qt=e.mass+(this.fuel.left+this.fuel.right)*2.72-e.fuel.capacity*1.36;or.y-=Qt*ri,tu.copy(this.omega).applyQuaternion(r),cr.set(0,0,-1).applyQuaternion(r),hr.set(0,1,0).applyQuaternion(r);let Dt=!1,se=null,ae=hv.set(0,0,0);for(let st of this.wheels){if(st.retractable&&this.gearPos<.98){st.contact=!1,st.compression=0;continue}Bn.copy(st.p).applyQuaternion(r);let Zt=this.pos.x+Bn.x,rt=this.pos.y+Bn.y,fe=this.pos.z+Bn.z,At=this.world.groundAt(Zt,fe,Ia),kt=At.h-rt;if(st.wasContact=st.contact,kt<=0){st.contact=!1,st.compression=0;continue}if(At.type==="water"){this.crash("Im Wasser gelandet");return}st.contact=!0,Dt=!0,se=At.type,st.compression=kt;let R=At.normal;vs.crossVectors(tu,Bn).add(this.vel);let E=vs.dot(R);if(!st.wasContact&&-E>e.gear.maxImpact){this.crash(`Fahrwerk gebrochen (${Math.round(-E*196.85)} ft/min)`);return}if(kt>e.gear.maxCompression){this.crash("Fahrwerk zusammengebrochen");return}!st.wasContact&&st.main&&this.events.push({type:"touch",vs:E,wheel:st.name});let k=st.k*kt-st.c*E;k<0&&(k=0);let tt=st.steer?-s.rudder*st.steer*Ot(1.2-this.state.gs/40,st.steerMin??.25,1):0;Ms.copy(cr),tt&&Ms.applyAxisAngle(hr,tt),Ms.addScaledVector(R,-Ms.dot(R)).normalize(),eu.crossVectors(Ms,R).normalize();let W=vs.dot(Ms),lt=vs.dot(eu),at=At.phys,Y=st.brake?Math.max(s.brake,s.parkingBrake?1:0):0,K=at.roll+Y*at.brake,pt=Y>0?.08:.4,D=-Ot(W/pt,-1,1)*K*k,Q=-Ot(lt/.15,-1,1)*at.lat*k;Qi.copy(R).multiplyScalar(k).addScaledVector(Ms,D).addScaledVector(eu,Q),or.add(Qi),La.add(Qi),Yn.crossVectors(Bn,Qi),ae.add(Yn),st.spin=W}for(let st of this.points){Bn.copy(st.p).applyQuaternion(r);let Zt=this.pos.x+Bn.x,rt=this.pos.y+Bn.y,fe=this.pos.z+Bn.z,At=this.world.groundAt(Zt,fe,Ia),kt=At.h-rt;if(!(kt<=0)){if(st.skid&&At.type!=="water"){vs.crossVectors(tu,Bn).add(this.vel);let R=vs.dot(At.normal);if(-R>3){this.crash(st.label);return}let E=Math.max(0,6e4*kt-4e3*R);Qi.copy(At.normal).multiplyScalar(E),Yn.copy(vs).addScaledVector(At.normal,-R),Yn.lengthSq()>1e-4&&Qi.addScaledVector(Yn.normalize(),-.5*E),or.add(Qi),Yn.crossVectors(Bn,Qi),ae.add(Yn),this.events.push({type:"scrape"});continue}this.crash(At.type==="water"?"Ins Wasser gest\xFCrzt":st.label);return}}let ye=this.world.groundAt(this.pos.x,this.pos.z,Ia);if(this.pos.y<ye.h+.3){this.crash(ye.type==="water"?"Ins Wasser gest\xFCrzt":"Bodenber\xFChrung");return}this.vel.addScaledVector(or,t/Qt),this.pos.addScaledVector(this.vel,t),Yn.copy(ae).applyQuaternion(Wl),lr.add(Yn);let N=e.inertia;Qf.set(N[0]*this.omega.x,N[1]*this.omega.y,N[2]*this.omega.z),Yn.crossVectors(this.omega,Qf),lr.sub(Yn),this.omega.x+=lr.x/N[0]*t,this.omega.y+=lr.y/N[1]*t,this.omega.z+=lr.z/N[2]*t;let Ue=this.omega.length();Ue>1e-9&&(Kf.setFromAxisAngle(Yn.copy(this.omega).divideScalar(Ue),Ue*t),this.quat.multiply(Kf).normalize()),this.state.onGround=Dt,se&&(this.state.surface=se),Dt?this._groundRoll+=t:this._groundRoll=0,Dt?this._groundRoll>1&&(this._airborneTime=0):this._airborneTime+=t,this.state.alpha=x,this.state.beta=b,this.state.tas=p,this.state.ias=p*Math.sqrt(u),this.state.stall=!Dt&&x>z-4.5*Re&&p>8,this.state.stalled=X&&!Dt,this.state.thrust=g,La.divideScalar(Qt).applyQuaternion(Wl),this.state.ballRaw=La.x/ri,this.state.gLoad=La.y/ri,this.state.mach=T,e.gLimit&&!this.maneuver&&!Dt&&(this.state.gLoad>e.gLimit||this.state.gLoad<-e.gLimit*.5)&&this.crash(`Struktur \xFCberlastet (${this.state.gLoad.toFixed(1)} g)`)}crash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.events.push({type:"crash",reason:t,speed:this.vel.length()}))}updateState(t){let e=this.state,n=this.quat;cr.set(0,0,-1).applyQuaternion(n),Yl.set(1,0,0).applyQuaternion(n),hr.set(0,1,0).applyQuaternion(n),e.pitch=Math.asin(Ot(cr.y,-1,1))/Re,e.roll=Math.atan2(-Yl.y,hr.y)/Re;let s=Math.atan2(cr.x,-cr.z)/Re;s<0&&(s+=360),e.hdg=s;let r=s-this._prevHdg;r>180&&(r-=360),r<-180&&(r+=360),t>0&&(e.turnRate+=(r/t-e.turnRate)*Math.min(1,t*4)),this._prevHdg=s,e.gs=Math.hypot(this.vel.x,this.vel.z)*Zf,e.groundSpeedMs=Math.hypot(this.vel.x,this.vel.z);let a=Math.atan2(this.vel.x,-this.vel.z)/Re;a<0&&(a+=360),e.track=e.gs>3?a:s,e.altFt=this.pos.y*$f;let o=this.world.groundAt(this.pos.x,this.pos.z,Ia);e.aglM=this.pos.y-this.restHeight-o.h+.07,e.aglFt=e.aglM*$f,e.vsFpm=this.vel.y*196.85,e.vsLag+=(e.vsFpm-e.vsLag)*Math.min(1,t/1.2),e.ball+=(Ot(-(e.ballRaw||0)*2.5,-1,1)-e.ball)*Math.min(1,t*3),e.iasKt=e.ias*Zf,e.rpm=this.rpm,e.flapsDeg=this.flapsDeg,e.airborneTime=this._airborneTime}};var Xe="#7dff9a",_i=Math.PI/180,nu=6.7;function he(i,t,e,n,s,r,a="center",o=ur){i.fillStyle=r,i.font=`bold ${s}px ${o}`,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n)}function qe(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}var tp=i=>String(Math.round(i)%360).padStart(3,"0");function uv(i,t){let e=i.hud,n=i.eye,s=512,r=Math.round(512*e.h/e.w),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),c=gi(a),l=new Ht(new Qe(e.w,e.h),new Ve({map:c,transparent:!0,depthWrite:!1,toneMapped:!1,side:He}));l.position.set(e.x,e.y,e.z),l.renderOrder=8;let u=(n[2]-e.z)*s/e.w,d=s/2+(n[0]-e.x)/e.w*s,f=(e.y+e.h/2-n[1])/e.h*r,p=i.fbw,y=0,_={mesh:l};return _.update=(m,x,b)=>{if(y+=b,y<1/30)return;y=0;let v=Math.floor(performance.now()/250)%2===0;o.clearRect(0,0,s,r),o.strokeStyle=Xe,o.fillStyle=Xe,o.lineWidth=4,o.lineCap="round",o.shadowColor="rgba(0, 30, 10, 0.85)",o.shadowBlur=5;let S=m.pitch,T=m.roll;o.save(),o.beginPath(),o.rect(118,66,s-236,r-136),o.clip(),o.translate(d,f),o.rotate(-T*_i);for(let I=-90;I<=90;I+=5){let B=I-S;if(Math.abs(B)>22)continue;let z=-Math.tan(B*_i)*u;if(I===0){qe(o,-230,z,-45,z),qe(o,45,z,230,z);continue}let H=I>0?1:-1;o.setLineDash(I>0?[]:[12,9]),qe(o,-115,z,-42,z),qe(o,42,z,115,z),o.setLineDash([]),qe(o,-115,z,-115,z+H*12),qe(o,115,z,115,z+H*12),I%10===0&&(he(o,String(Math.abs(I)),-138,z,27,Xe),he(o,String(Math.abs(I)),138,z,27,Xe))}if(o.restore(),qe(o,d-30,f,d-15,f),qe(o,d-15,f,d-7,f+9),qe(o,d-7,f+9,d,f),qe(o,d,f,d+7,f+9),qe(o,d+7,f+9,d+15,f),qe(o,d+15,f,d+30,f),m.tas>15){let I=Ot(d+Math.tan(Ot(m.beta,-.5,.5))*u,110,s-110),B=Ot(f+Math.tan(Ot(m.alpha,-.5,.6))*u,70,r-70);o.beginPath(),o.arc(I,B,10,0,Math.PI*2),o.stroke(),qe(o,I-28,B,I-10,B),qe(o,I+10,B,I+28,B),qe(o,I,B-10,I,B-22)}let g=m.hdg;o.save(),o.beginPath(),o.rect(s/2-170,0,340,66),o.clip();for(let I=Math.floor((g-25)/5)*5;I<=g+25;I+=5){let B=s/2+(I-g)*7,z=(I%360+360)%360;qe(o,B,46,B,z%10===0?32:39),z%10===0&&he(o,String(z/10).padStart(2,"0"),B,15,27,Xe)}o.restore(),qe(o,s/2,50,s/2-9,63),qe(o,s/2,50,s/2+9,63),he(o,tp(g),s/2,84,27,Xe),o.strokeRect(10,f-24,104,48),he(o,String(Math.round(m.iasKt)),106,f+1,38,Xe,"right"),he(o,`M ${m.mach.toFixed(2)}`,14,f+52,27,Xe,"left"),he(o,`G ${m.gLoad.toFixed(1)}`,14,f+86,27,Xe,"left"),he(o,`\u03B1 ${Math.round(m.alpha/_i)}`,14,f+120,27,Xe,"left"),o.strokeRect(s-140,f-24,130,48),he(o,String(Math.round(m.altFt/10)*10),s-18,f+1,38,Xe,"right");let M=Math.round(m.vsLag/10)*10;he(o,`${M>=0?"+":""}${M}`,s-14,f+52,27,Xe,"right"),m.aglFt<5e3&&!m.onGround&&he(o,`R ${Math.round(m.aglFt/10)*10}`,s-14,f+86,27,Xe,"right");let P=Math.round(x.controls.throttle*100);he(o,`THR ${P}`,14,r-22,27,Xe,"left"),x.ab>.05&&he(o,"AB",150,r-22,30,Xe,"left");let A=x.gearPos>.99?"GEAR DN":x.gearPos<.01?"":"GEAR \u2195";A&&he(o,A,s-14,r-22,27,Xe,"right"),x.flapIndex>0&&he(o,x.spec.flaps.labels[x.flapIndex],s-14,r-54,24,Xe,"right"),x.controls.parkingBrake&&he(o,"PARK",s-14,r-86,24,Xe,"right"),x.maneuver?he(o,"MAN\xD6VER",14,r-54,24,Xe,"left"):x.assist||he(o,"FBW AUS",14,r-54,24,Xe,"left");let L="",U=x.fuel.left+x.fuel.right;!m.onGround&&m.vsFpm<-1e3&&m.aglFt<3e3&&m.aglFt/(-m.vsFpm/60)<6?L="PULL UP":!m.onGround&&p&&!x.maneuver&&m.alpha>p.alphaMax-3*_i?L="AOA":p&&m.gLoad>p.gMax+.2?L="OVER G":!m.onGround&&x.gearPos<.99&&m.aglFt<1500&&m.iasKt<200&&m.vsFpm<-200?L="GEAR":x.engineRunning?U<x.spec.fuel.capacity*.1&&(L="BINGO FUEL"):L="ENGINE",L&&v&&(he(o,L,s/2,f+150,46,Xe),o.strokeRect(s/2-130,f+124,260,56));let O=t.efb&&t.efb.flash;O&&he(o,O.text.toUpperCase(),s/2,r-100,24,Xe),c.needsUpdate=!0},_}function dv(i){let e=new Ke(384,384,.17,.17,{emissive:.85}),n=0,s=(r,a,o,c,l,h)=>{let u=135*_i,d=405*_i,f=Ot(c/110,0,1);r.lineWidth=10,r.strokeStyle="#2b3a33",r.beginPath(),r.arc(a,o,58,u,d),r.stroke(),r.strokeStyle=c>101?"#ff5a3c":"#4be37a",r.beginPath(),r.arc(a,o,58,u,u+(d-u)*f),r.stroke(),he(r,Math.round(c).toString(),a,o+2,34,"#ffffff"),he(r,h,a,o+34,16,"#9fb2a8"),r.fillStyle=l>.05?"#ff9a2a":"#262626",r.fillRect(a-34,o+66,68,26),he(r,"AB",a,o+80,18,l>.05?"#1a1a1a":"#555")};return e.update=(r,a,o)=>{if(n+=o,n<.1)return;n=0;let c=e.ctx;c.fillStyle="#050807",c.fillRect(0,0,384,384),he(c,"ENG",22,18,16,"#4be37a","left"),he(c,"N2 %",384/2,18,16,"#9fb2a8"),s(c,100,104,a.rpm,a.ab,"L"),s(c,284,104,a.rpm,a.ab,"R");let l=Ot(a.surf.elev,-1,1)*(i.engine.tvMax||0)/_i*Math.min(1,a.spool*2);he(c,`NOZ ${l>=0?"+":""}${l.toFixed(0)}\xB0`,384/2,214,20,"#ffffff");let h=(a.fuel.left+a.fuel.right)*nu,u=(i.engine.gphIdle+i.engine.gphMil*a.spool+i.engine.gphAb*a.ab)*nu||0,d=h<i.fuel.capacity*nu*.1;he(c,"FUEL",22,252,18,"#9fb2a8","left"),he(c,`${Math.round(h/10)*10} LB`,362,252,22,d?"#ffb020":"#ffffff","right"),he(c,"FF",22,280,18,"#9fb2a8","left"),he(c,a.engineRunning?`${Math.round(u/100)*100} PPH`:"0 PPH",362,280,22,"#ffffff","right");let f=a.gearPos,p=f>.99&&a.gearDown?"#4be37a":f<.01?"#262626":"#ff3b30";["N","L","R"].forEach((y,_)=>{let m=46+_*54;c.fillStyle=p,c.fillRect(m-21,306,42,34),he(c,y,m,324,18,f<.01?"#666":"#111")}),he(c,"GEAR",100,360,14,"#9fb2a8"),he(c,"FLAPS",290,308,14,"#9fb2a8"),he(c,i.flaps.labels[a.flapIndex],290,330,20,a.flapsMoving?"#ffb020":"#ffffff"),a.controls.parkingBrake&&he(c,"PARK BRK",290,360,16,"#ffb020"),e.end()},e}function fv(){let t=new Ke(384,384,.17,.17,{emissive:.85}),e=0;return t.update=(n,s,r)=>{if(e+=r,e<1/20)return;e=0;let a=t.ctx,o=384/2,c=190,l=4.2;a.save(),a.beginPath(),a.rect(0,0,384,384),a.clip(),a.translate(o,c),a.rotate(-n.roll*_i);let h=n.pitch*l;a.fillStyle="#2f7fd6",a.fillRect(-400,-800+h,800,800),a.fillStyle="#8a5a2e",a.fillRect(-400,h,800,800),a.strokeStyle="#fff",a.lineWidth=3,qe(a,-400,h,400,h),a.lineWidth=2;for(let u=-80;u<=80;u+=10){if(!u||Math.abs(u-n.pitch)>35)continue;let d=h-u*l;qe(a,-40,d,40,d),ve(a,String(Math.abs(u)),-60,d,16),ve(a,String(Math.abs(u)),60,d,16)}a.restore(),a.strokeStyle="#ffd400",a.lineWidth=6,qe(a,o-80,c,o-30,c),qe(a,o+30,c,o+80,c),a.fillStyle="#ffd400",a.fillRect(o-4,c-4,8,8),a.fillStyle="rgba(0,0,0,0.75)",a.fillRect(0,0,384,40),a.fillRect(0,344,384,40),a.fillRect(6,c-20,92,40),a.fillRect(268,c-20,110,40),he(a,tp(n.hdg),o,21,24,"#ffffff"),he(a,String(Math.round(n.iasKt)),90,c+1,26,"#ffffff","right"),he(a,String(Math.round(n.altFt/10)*10),370,c+1,26,"#ffffff","right"),he(a,`G ${n.gLoad.toFixed(1)}   M ${n.mach.toFixed(2)}   \u03B1 ${Math.round(n.alpha/_i)}`,o,364,20,"#4be37a"),t.end()},t}function pv(i){let n=new Ke(512,72,.26,.0366,{emissive:.9}),s=[{t:"PARK BRK",col:"#ffb020",on:(a,o)=>o.controls.parkingBrake},{t:"ENGINE",col:"#ff3b30",on:(a,o)=>!o.engineRunning},{t:"LOW FUEL",col:"#ffb020",on:(a,o)=>o.fuel.left+o.fuel.right<i.fuel.capacity*.1},{t:"AOA",col:"#ff3b30",on:a=>!a.onGround&&a.alpha>i.fbw.alphaMax-3*_i}],r="";return n.update=(a,o)=>{let c=s.map(u=>u.on(a,o)),l=c.join();if(l===r)return;r=l;let h=n.ctx;h.fillStyle="#0d0d0d",h.fillRect(0,0,512,72),s.forEach((u,d)=>{let f=6+d*126;h.fillStyle=c[d]?u.col:"#2a2a2a",h.fillRect(f,8,118,56),ve(h,u.t,f+59,72/2+1,22,c[d]?"#111":"#5a5a5a")}),n.end()},n}function ep(i,t,e,n){i.placeRect(dv(t),-.3,.56,.17,.17,-5.63),i.gps=i.placeRect($l(e,n),0,.545,.26,.179,-5.63),i.placeRect(fv(),.3,.56,.17,.17,-5.63),i.placeRect(pv(t),0,.715,.26,.0366,-5.63),i.placeEfb([-.4,.84,-5.32],[-.5,.6],.72);let r=uv(t,i);i.cp.add(r.mesh),i.hudMesh=r.mesh,i.list.push(r)}var Kl=-.4,Ss='"Segoe UI", "Helvetica Neue", Arial, sans-serif',ur='"Consolas", "DejaVu Sans Mono", "Courier New", monospace';function su(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ru(i){return(i-90)*Math.PI/180}function bs(i,t,e,n){let s=ru(n);return[i+Math.cos(s)*e,t+Math.sin(s)*e]}function kn(i,t,e,n,s,r,a,o="#fff"){let[c,l]=bs(t,e,n,r),[h,u]=bs(t,e,s,r);i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.moveTo(c,l),i.lineTo(h,u),i.stroke()}function Jl(i,t,e,n,s,r,a,o){i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.arc(t,e,n,ru(s),ru(r)),i.stroke()}function ve(i,t,e,n,s,r="#fff",a="bold",o=Ss){i.fillStyle=r,i.font=`${a} ${s}px ${o}`,i.textAlign="center",i.textBaseline="middle",i.fillText(t,e,n)}function pr(i,t,e,n,s,r,a="#f4f4f4",o=18){i.save(),i.translate(t,e),i.rotate(n*Math.PI/180),i.fillStyle=a,i.beginPath(),i.moveTo(-r/2,o),i.lineTo(-r/2,-s+r*1.5),i.lineTo(0,-s),i.lineTo(r/2,-s+r*1.5),i.lineTo(r/2,o),i.closePath(),i.fill(),i.restore()}function jl(i,t,e,n=9){i.fillStyle="#222",i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill(),i.fillStyle="#555",i.beginPath(),i.arc(t,e,n*.45,0,Math.PI*2),i.fill()}function mr(i,t){i.fillStyle="#121314",i.fillRect(0,0,t,t);let e=i.createRadialGradient(t/2,t/2,t*.1,t/2,t/2,t/2);e.addColorStop(0,"#1d1f22"),e.addColorStop(1,"#0c0d0e"),i.fillStyle=e,i.beginPath(),i.arc(t/2,t/2,t/2,0,Math.PI*2),i.fill()}var Ke=class{constructor(t,e,n,s,{round:r=!1,emissive:a=.55}={}){this.canvas=su(t,e),this.ctx=this.canvas.getContext("2d"),this.texture=gi(this.canvas);let o=r?new Zr(n/2,40):new Qe(n,s),c=new de({map:this.texture,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:a});this.mesh=new Ht(o,c),this.mesh.receiveShadow=!0,this.meshW=n,this.meshH=s,this.static=null}bakeStatic(t){this.static=su(this.canvas.width,this.canvas.height),t(this.static.getContext("2d"),this.canvas.width,this.canvas.height)}begin(){return this.static&&this.ctx.drawImage(this.static,0,0),this.ctx}end(){this.texture.needsUpdate=!0}},Ne=256,Z=Ne/2;function mv(i){let{max:t=205,arcFrom:e=40}=i||{},n=10+e*.75,s=(350-n)/(t-e);return r=>(r=Ot(r,0,t),r<e?10+r*.75:n+(r-e)*s)}function np(i,t){let e=new Ke(Ne,Ne,.086,.086,{round:!0}),n=mv(t),{max:s=200,arcFrom:r=40,labelStep:a=20,labelFrom:o=40}=t||{};return e.bakeStatic(c=>{mr(c,Ne),i.vfe>0&&Jl(c,Z,Z,104,n(i.vs0-7),n(i.vfe),9,"#f5f5f5"),Jl(c,Z,Z,113,n(i.vs1-4),n(i.vno),9,"#2fb24c"),Jl(c,Z,Z,113,n(i.vno),n(i.vne),9,"#f2c230"),kn(c,Z,Z,96,120,n(i.vne),5,"#e0322b");for(let l=r;l<=s;l+=5)kn(c,Z,Z,l%10?108:100,120,n(l),l%10?2:3);for(let l=o;l<=s;l+=a){let[h,u]=bs(Z,Z,78,n(l));ve(c,String(l),h,u,21)}ve(c,"AIRSPEED",Z,Z-32,13,"#ddd"),ve(c,"KNOTS",Z,Z+36,14,"#ddd")}),e.update=c=>{let l=e.begin();pr(l,Z,Z,n(c.iasKt),112,9),jl(l,Z,Z),e.end()},e}function ip(){let i=new Ke(Ne,Ne,.086,.086,{round:!0});return i.bakeStatic(t=>{mr(t,Ne);for(let e=0;e<50;e++)kn(t,Z,Z,e%5?108:96,120,e*7.2,e%5?2:4);for(let e=0;e<10;e++){let[n,s]=bs(Z,Z,78,e*36);ve(t,String(e),n,s,26)}ve(t,"ALT",Z,Z-38,14,"#ddd"),ve(t,"100 FEET",Z,Z+50,11,"#ddd"),t.fillStyle="#000",t.fillRect(Z+38,Z-11,54,22),t.strokeStyle="#666",t.lineWidth=2,t.strokeRect(Z+38,Z-11,54,22),ve(t,"29.92",Z+65,Z+1,15,"#eee","normal",ur)}),i.update=t=>{let e=i.begin(),n=Math.max(-1e3,t.altFt);pr(e,Z,Z,n/1e5*360,116,3,"#e8e8e8",0),pr(e,Z,Z,n/1e4*360,68,13,"#f4f4f4",14),pr(e,Z,Z,n/1e3*360,110,7,"#f4f4f4",20),jl(e,Z,Z),i.end()},i}function iu(i){return 270+Ot(i/2e3,-1,1)*170}function gv(){let i=new Ke(Ne,Ne,.086,.086,{round:!0});return i.bakeStatic(t=>{mr(t,Ne);for(let e=-2e3;e<=2e3;e+=100)kn(t,Z,Z,e%500?108:96,120,iu(e),e%500?2:4);for(let e of[0,5,10,15,20])for(let n of e?[-1,1]:[1]){let[s,r]=bs(Z,Z,80,iu(n*e*100));ve(t,String(e),s,r,22)}ve(t,"UP",Z-46,Z-24,13,"#ddd"),ve(t,"DOWN",Z-46,Z+26,13,"#ddd"),ve(t,"VERTICAL SPEED",Z+18,Z-22,10,"#ccc"),ve(t,"100 FT/MIN",Z+22,Z+22,10,"#ccc")}),i.update=t=>{let e=i.begin();pr(e,Z,Z,iu(t.vsLag),112,9),jl(e,Z,Z),i.end()},i}function _v(){let i=new Ke(Ne,Ne,.086,.086,{round:!0,emissive:.6}),t=3.2;return i.update=e=>{let n=i.ctx;n.clearRect(0,0,Ne,Ne),n.save(),n.beginPath(),n.arc(Z,Z,Z,0,Math.PI*2),n.clip(),n.translate(Z,Z),n.rotate(-e.roll*Math.PI/180);let s=Ot(e.pitch,-40,40)*t;n.fillStyle="#3d8fd9",n.fillRect(-300,-600+s,600,600),n.fillStyle="#8c5a2e",n.fillRect(-300,s,600,600),n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.moveTo(-300,s),n.lineTo(300,s),n.stroke(),n.lineWidth=2;for(let r=-30;r<=30;r+=5){if(!r)continue;let a=s-r*t,o=r%10?16:32;n.beginPath(),n.moveTo(-o,a),n.lineTo(o,a),n.stroke(),r%10||(ve(n,String(Math.abs(r)),-o-14,a,13),ve(n,String(Math.abs(r)),o+14,a,13))}n.fillStyle="#f5f5f5",n.beginPath(),n.moveTo(0,-96),n.lineTo(-9,-80),n.lineTo(9,-80),n.closePath(),n.fill(),n.restore(),n.strokeStyle="#111",n.lineWidth=26,n.beginPath(),n.arc(Z,Z,Z-13,0,Math.PI*2),n.stroke();for(let r of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){let a=r===0||Math.abs(r)===30||Math.abs(r)===60;kn(n,Z,Z,a?102:108,124,r,a?4:2.5,r===0?"#f39c12":"#fff")}n.strokeStyle="#f39c12",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(Z-62,Z),n.lineTo(Z-22,Z),n.lineTo(Z-12,Z+10),n.stroke(),n.beginPath(),n.moveTo(Z+62,Z),n.lineTo(Z+22,Z),n.lineTo(Z+12,Z+10),n.stroke(),n.fillStyle="#f39c12",n.beginPath(),n.arc(Z,Z,5,0,Math.PI*2),n.fill(),n.lineCap="butt",i.end()},i}function xv(){let i=new Ke(Ne,Ne,.086,.086,{round:!0}),t=su(Ne,Ne);{let e=t.getContext("2d");mr(e,Ne);let n={0:"N",90:"E",180:"S",270:"W"};for(let s=0;s<360;s+=5)kn(e,Z,Z,s%10?110:100,122,s,s%10?2:3);for(let s=0;s<360;s+=30){let[r,a]=bs(Z,Z,82,s);e.save(),e.translate(r,a),e.rotate(s*Math.PI/180),ve(e,n[s]||String(s/10),0,0,n[s]?26:21,n[s]?"#fff":"#ddd"),e.restore()}}return i.update=e=>{let n=i.ctx;n.save(),n.translate(Z,Z),n.rotate(-e.hdg*Math.PI/180),n.drawImage(t,-Z,-Z),n.restore();for(let s of[45,90,135,180,225,270,315])kn(n,Z,Z,118,127,s,4,"#f39c12");n.fillStyle="#f39c12",n.beginPath(),n.moveTo(Z,30),n.lineTo(Z-9,12),n.lineTo(Z+9,12),n.closePath(),n.fill(),n.fillStyle="#f4f4f4",n.fillRect(Z-4,Z-40,8,66),n.fillRect(Z-38,Z-12,76,9),n.fillRect(Z-16,Z+18,32,7),i.end()},i}function yv(){let i=new Ke(Ne,Ne,.086,.086,{round:!0});return i.bakeStatic(t=>{mr(t,Ne),kn(t,Z,Z,92,120,270,5),kn(t,Z,Z,92,120,90,5),kn(t,Z,Z,92,120,250,5),kn(t,Z,Z,92,120,110,5),ve(t,"L",52,160,20),ve(t,"R",Ne-52,160,20),ve(t,"TURN COORDINATOR",Z,46,11,"#ddd"),ve(t,"2 MIN",Z,214,12,"#ddd"),ve(t,"NO PITCH INFORMATION",Z,232,8,"#aaa","normal"),t.strokeStyle="#ddd",t.lineWidth=26,t.beginPath(),t.arc(Z,-40,220,Math.PI/2-.36,Math.PI/2+.36),t.stroke(),t.strokeStyle="#2a2a2a",t.lineWidth=22,t.beginPath(),t.arc(Z,-40,220,Math.PI/2-.355,Math.PI/2+.355),t.stroke(),t.strokeStyle="#ddd",t.lineWidth=2;for(let e of[-16,16])t.beginPath(),t.moveTo(Z+e,166),t.lineTo(Z+e,192),t.stroke()}),i.update=(t,e)=>{let n=i.begin(),s=-e.omega.z*57.3,r=Ot(t.turnRate/3*20+s*.08,-32,32),a=Math.PI/2-Ot(t.ball,-1,1)*.3,o=Z+Math.cos(a)*220,c=-40+Math.sin(a)*220;n.fillStyle="#0b0b0b",n.beginPath(),n.arc(o,c,10,0,Math.PI*2),n.fill(),n.fillStyle="#444",n.beginPath(),n.arc(o-3,c-3,3,0,Math.PI*2),n.fill(),n.save(),n.translate(Z,Z+6),n.rotate(r*Math.PI/180),n.fillStyle="#f4f4f4",n.fillRect(-92,-4,184,8),n.beginPath(),n.arc(0,0,14,0,Math.PI*2),n.fill(),n.fillRect(-3,-30,6,22),n.fillRect(-20,-32,40,5),n.restore(),i.end()},i}function dr(i){return-125+Ot(i/3500,0,1)*250}function sp(i={green:[2100,2700],red:2700}){let t=new Ke(Ne,Ne,.076,.076,{round:!0});return t.bakeStatic(e=>{mr(e,Ne),Jl(e,Z,Z,112,dr(i.green[0]),dr(i.green[1]),10,"#2fb24c"),kn(e,Z,Z,98,122,dr(i.red),5,"#e0322b");for(let n=0;n<=3500;n+=100)kn(e,Z,Z,n%500?110:98,122,dr(n),n%500?2:3.5);for(let n=0;n<=35;n+=5){let[s,r]=bs(Z,Z,76,dr(n*100));ve(e,String(n),s,r,23)}ve(e,"RPM",Z,Z-34,15,"#ddd"),ve(e,"x100",Z,Z+34,12,"#bbb"),e.fillStyle="#000",e.fillRect(Z-34,Z+52,68,20),ve(e,"1127.4",Z,Z+62,14,"#eee","normal",ur)}),t.update=e=>{let n=t.begin();pr(n,Z,Z,dr(e.rpm),112,9),jl(n,Z,Z),t.end()},t}function rp(i=!0){let t=[{key:"fuelL",label:"FUEL L",min:0,max:26.5,green:[5,26.5],unit:"GAL"},{key:"fuelR",label:"FUEL R",min:0,max:26.5,green:[5,26.5],unit:"GAL"},{key:"oilT",label:"OIL \xB0F",min:75,max:250,green:[100,245],unit:""},{key:"oilP",label:"OIL PSI",min:0,max:115,green:[50,90],unit:""}],e=i?t:t.slice(2),n=256,s=20+e.length*52,r=new Ke(n,s,.09,.09*s/n),a=96,o=236;return r.bakeStatic(c=>{c.fillStyle="#121314",c.fillRect(0,0,n,s),c.strokeStyle="#555",c.lineWidth=4,c.strokeRect(2,2,n-4,s-4),e.forEach((l,h)=>{let u=34+h*52;c.fillStyle="#ddd",c.font=`bold 18px ${Ss}`,c.textAlign="left",c.textBaseline="middle",c.fillText(l.label,12,u),c.fillStyle="#333",c.fillRect(a,u-5,o-a,10);let d=a+(l.green[0]-l.min)/(l.max-l.min)*(o-a),f=a+(l.green[1]-l.min)/(l.max-l.min)*(o-a);c.fillStyle="#2fb24c",c.fillRect(d,u-5,f-d,10),l.key.startsWith("fuel")&&(c.fillStyle="#e0322b",c.fillRect(a,u-5,d-a,10)),c.fillStyle="#ddd";for(let p=0;p<=4;p++)c.fillRect(a+p*(o-a)/4-1,u+6,2,8)})}),r.update=(c,l)=>{let h=r.begin(),u=l.engineRunning,d={fuelL:l.fuel.left,fuelR:l.fuel.right,oilT:u?120+l.rpm/l.spec.engine.maxRpm*80:95,oilP:u?30+Math.min(1,l.rpm/1800)*45:0};e.forEach((f,p)=>{let y=34+p*52,_=a+Ot((d[f.key]-f.min)/(f.max-f.min),0,1)*(o-a);h.fillStyle="#f4f4f4",h.beginPath(),h.moveTo(_,y+2),h.lineTo(_-8,y-16),h.lineTo(_+8,y-16),h.closePath(),h.fill()}),r.end()},r}function ap(i){let n=new Ke(512,72,.17,.024,{emissive:.9}),s=[{t:"PARK BRK",col:"#ffb020",on:(a,o)=>o.controls.parkingBrake},{t:"OIL PRESS",col:"#ff3b30",on:(a,o)=>!o.engineRunning},{t:"LOW FUEL",col:"#ffb020",on:(a,o)=>o.fuel.left+o.fuel.right<i.fuel.capacity*.15},{t:"STALL",col:"#ff3b30",on:a=>a.stall}],r="";return n.update=(a,o)=>{let c=s.map(u=>u.on(a,o)),l=c.join();if(l===r)return;r=l;let h=n.ctx;h.fillStyle="#0d0d0d",h.fillRect(0,0,512,72),s.forEach((u,d)=>{let f=6+d*126;h.fillStyle=c[d]?u.col:"#2a2a2a",h.fillRect(f,8,118,56),ve(h,u.t,f+59,72/2+1,22,c[d]?"#111":"#5a5a5a")}),n.end()},n}var fr={x:.125,y:.08,w:.07,h:.0525,W:128,H:96,row0:16,rowStep:32};function lp(i){let t=fr;return t.y+t.h/2-(t.row0+i*t.rowStep)/t.H*t.h}function vv(i){let t=fr,{W:e,H:n}=t,s=new Ke(e,n,t.w,t.h),r=i.flaps.labels,a=i.flaps.positions;return s.update=(o,c)=>{let l=s.ctx;l.fillStyle="#2f3237",l.fillRect(0,0,e,n),r.forEach((d,f)=>{let p=t.row0+f*t.rowStep,y=c.flapIndex===f;y&&(l.fillStyle="#454a52",l.fillRect(2,p-13,e-30,26)),ve(l,d,50,p,17,y?"#ffffff":"#9aa0a8")});let h=0;for(let d=0;d<a.length-1;d++)c.flapsDeg>=a[d]&&(h=d+Math.min(1,(c.flapsDeg-a[d])/(a[d+1]-a[d])));let u=t.row0+h*t.rowStep;l.fillStyle="#f39c12",l.beginPath(),l.moveTo(104,u),l.lineTo(122,u-9),l.lineTo(122,u+9),l.closePath(),l.fill(),s.end()},s}function Mv(){let e=new Ke(256,320,.17,.2125,{emissive:.7}),n=e.ctx;n.fillStyle="#1b1c1f",n.fillRect(0,0,256,320);let s=(r,a,o,c)=>{n.fillStyle="#2a2c31",n.fillRect(6,r,244,a-6),n.fillStyle="#060807",n.fillRect(16,r+10,224,a-28),ve(n,o,40,r+a-12,10,"#9aa"),c.forEach((l,h)=>ve(n,l,256/2,r+26+h*22,19,"#41ff7a","normal",ur))};return s(4,70,"AUDIO",["COM1  MKR  PA"]),s(74,92,"COM 1",["122.800  121.500","NAV 110.50  114.10"]),s(166,70,"ADF",["ADF 0372"]),s(236,80,"XPDR",["7000   ALT"]),e.end(),e.update=()=>{},e}function Sv(){let e=new Ke(256,96,.06,.0225,{emissive:.6}),n=0,s=0;return e.update=(r,a,o)=>{let c=r.hdg-n;c>180&&(c-=360),c<-180&&(c+=360),s+=(c*6-s*3.2)*o,n=(n+s*o+360)%360;let l=e.ctx;l.fillStyle="#e9e2cf",l.fillRect(0,0,256,96);let h=4;for(let u=-40;u<=40;u++){let d=Math.round(n)+u,f=(d%360+360)%360,p=256/2-(d-n)*h;if(f%5===0&&(l.fillStyle="#222",l.fillRect(p-1,0,2,f%10?14:22)),f%30===0){let y={0:"N",90:"E",180:"S",270:"W"}[f]||String(f/10);ve(l,y,p,56,30,"#1a1a1a")}}l.fillStyle="#d0302a",l.fillRect(256/2-2,0,4,96),e.end()},e}function $l(i,t){let s=new Ke(512,352,.19,.1306,{emissive:.8}),r=9e3,a=0;return s.update=(o,c,l)=>{if(a+=l,a<.1)return;a=0;let h=s.ctx;h.fillStyle="#0a1a2c",h.fillRect(0,0,512,352);let u=512/2,d=352*.66,f=352*.62/r,p=f*(mi/t.width);h.save(),h.beginPath(),h.rect(0,34,512,286),h.clip(),h.translate(u,d),h.rotate(-o.track*Math.PI/180),h.translate(-(c.pos.x+De)*f,-(c.pos.z+De)*f),h.imageSmoothingEnabled=!0,h.drawImage(t,0,0,t.width*p,t.height*p);for(let b of i.airports){let v=(b.x+De)*f,S=(b.z+De)*f;h.save(),h.translate(v,S),h.rotate(o.track*Math.PI/180),h.strokeStyle="#ff4fd8",h.lineWidth=3,h.beginPath(),h.arc(0,0,10,0,Math.PI*2),h.stroke(),ve(h,b.id,0,-22,20,"#ff9bea"),h.restore()}h.restore(),h.strokeStyle="rgba(255,255,255,0.35)",h.lineWidth=1.5,h.beginPath(),h.arc(u,d,r/2*f,Math.PI,2*Math.PI),h.stroke(),ve(h,`${(r/2/1852).toFixed(1)}NM`,u+r/2*f-30,d-10,14,"#ccc","normal"),h.fillStyle="#fff",h.beginPath(),h.moveTo(u,d-16),h.lineTo(u-11,d+10),h.lineTo(u,d+4),h.lineTo(u+11,d+10),h.closePath(),h.fill(),h.fillStyle="#000",h.fillRect(0,0,512,34),h.fillRect(0,320,512,32);let y=(b,v,S,T="#fff",g="left")=>{h.fillStyle=T,h.font=`bold 20px ${ur}`,h.textAlign=g,h.textBaseline="middle",h.fillText(b,v,S)};y(`GS ${String(Math.round(o.gs)).padStart(3)}KT`,8,17,"#41ff7a"),y(`TRK ${String(Math.round(o.track)%360).padStart(3,"0")}\xB0`,512/2,17,"#41ff7a","center"),y(`${String(Math.round(o.altFt)).padStart(5)}FT`,504,17,"#41ff7a","right");let _=i.nearestAirport(c.pos.x,c.pos.z),m=_.airport,x=Math.atan2(m.x-c.pos.x,-(m.z-c.pos.z))*180/Math.PI;x<0&&(x+=360),y(`NRST ${m.id} ${(_.dist/1852).toFixed(1)}NM ${String(Math.round(x)%360).padStart(3,"0")}\xB0`,8,336,"#ff9bea"),y(`ELEV ${Math.round(m.elev*3.281)}`,504,336,"#ccc","right"),s.end()},s}function op(i,t,e){let n=t.split(" "),s=[],r="";for(let a of n){let o=r?r+" "+a:a;i.measureText(o).width>e&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function bv(){let e=new Ke(768,540,.22,.1547,{emissive:.95});e.page={header:"",title:"",body:"",footer:"",progress:null,accent:"#3aa0ff"},e.flash=null,e.dirty=!0;let n=0;return e.setPage=s=>{e.page={...e.page,...s},e.dirty=!0},e.showFlash=(s,r=3,a="#ffd34d")=>{e.flash={text:s,until:performance.now()+r*1e3,color:a},e.dirty=!0},e.update=(s,r,a)=>{if(n+=a,e.flash&&performance.now()>e.flash.until&&(e.flash=null,e.dirty=!0),!e.dirty&&n<.5)return;n=0,e.dirty=!1;let o=e.ctx,c=e.page;o.fillStyle="#f4f6f8",o.fillRect(0,0,768,540),o.fillStyle=c.accent,o.fillRect(0,0,768,64),o.fillStyle="#fff",o.font=`bold 30px ${Ss}`,o.textAlign="left",o.textBaseline="middle",o.fillText(c.header,22,33),c.progress&&(o.textAlign="right",o.fillText(c.progress,746,33)),o.fillStyle="#1c2733",o.font=`bold 46px ${Ss}`,o.textAlign="left",o.textBaseline="top";let l=80;for(let h of op(o,c.title,728))o.fillText(h,20,l),l+=52;o.fillStyle="#22303e",o.font=`600 39px ${Ss}`,l+=6;for(let h of String(c.body).split(`
`))for(let u of op(o,h,728))l<440&&o.fillText(u,20,l),l+=46;c.footer&&(o.fillStyle="#e3e8ee",o.fillRect(0,478,768,62),o.fillStyle="#4b5b6b",o.font=`28px ${Ss}`,o.textBaseline="middle",o.fillText(c.footer,22,509)),e.flash&&(o.fillStyle=e.flash.color,o.fillRect(0,390,768,88),o.fillStyle="#111",o.font=`bold 38px ${Ss}`,o.textAlign="center",o.textBaseline="middle",o.fillText(e.flash.text,768/2,434,738)),e.end()},e}var Ql=class{constructor(t,e,n,s){this.spec=t,this.list=[],this.cp=e.cockpit,t.panel==="cub"?this.layoutCub(t,n,s):t.panel==="jet"?ep(this,t,n,s):this.layoutC172(t,n,s)}placeRound(t,e,n,s,r=Kl){t.mesh.scale.setScalar(2*s/t.meshW),t.mesh.position.set(e,n,r+.002),this.cp.add(t.mesh);let a=new Ht(new ra(s+.001,.0055,6,28),new de({color:"#1a1b1d"}));return a.position.set(e,n,r+.005),this.cp.add(a),this.list.push(t),t}placeRect(t,e,n,s,r,a=Kl,o=!0){if(t.mesh.scale.set(s/t.meshW,r/t.meshH,1),t.mesh.position.set(e,n,a+.01),this.cp.add(t.mesh),o){let c=new Ht(new xe(s+.012,r+.012,.016),new de({color:"#1a1b1d"}));c.position.set(e,n,a),this.cp.add(c)}return this.list.push(t),t}placeCompass(t,e,n){let s=new Ht(new xe(.075,.05,.06),new de({color:"#1c1c1c"}));s.position.set(t,e,n-.03),this.cp.add(s);let r=Sv();r.mesh.position.set(t,e,n+.0015),this.cp.add(r.mesh),this.list.push(r)}placeEfb(t,e,n=1){this.efb=bv();let s=new bt;s.position.set(...t),s.rotation.set(e[0],e[1],0,"YXZ"),s.scale.setScalar(n),this.cp.add(s);let r=new Ht(new xe(.236,.168,.01),new de({color:"#2b2e33"}));r.position.z=-.0055,s.add(r),this.efb.mesh.position.z=5e-4,s.add(this.efb.mesh);let a=new Ht(new Gt(.008,.008,.06,6).rotateX(Math.PI/2),new de({color:"#555"}));a.position.set(0,.03,-.04),s.add(a),this.list.push(this.efb)}layoutC172(t,e,n){let s=this.cp,r=t.vspeeds;this.placeRound(np(r,t.asi),-.42,.245,.043),this.placeRound(_v(),-.3,.245,.043),this.placeRound(ip(),-.18,.245,.043),this.placeRound(yv(),-.42,.135,.043),this.placeRound(xv(),-.3,.135,.043),this.placeRound(gv(),-.18,.135,.043),this.placeRound(sp(t.engine.tach),-.065,.245,.038),this.placeRect(rp(!0),-.065,.135,.09,.08),this.placeRect(ap(t),-.3,.314,.17,.024),this.gps=this.placeRect($l(e,n),.125,.205,.19,.1306),this.placeRect(Mv(),.385,.19,.17,.2125),this.placeRect(vv(t),fr.x,fr.y,fr.w,fr.h);let a=new de({color:"#d8d8d8"}),o=new de({color:"#c0392b"});for(let l=0;l<7;l++){let h=new Ht(new xe(.016,.03,.014),l<2?o:a);h.position.set(-.52+l*.026,.02,Kl+.006),s.add(h)}let c=new Ht(new Gt(.016,.016,.012,12).rotateX(Math.PI/2),new de({color:"#888"}));c.position.set(-.5,-.05,Kl+.006),s.add(c),this.placeCompass(0,.405,-.49),this.placeEfb([-.4,.462,-.43],[-.22,.32])}layoutCub(t,e,n){let s=this.cp,r=-.45,a=t.vspeeds;this.placeRound(np(a,t.asi),-.18,.255,.035,r),this.placeRound(ip(),-.06,.255,.035,r),this.placeRound(sp(t.engine.tach),.06,.255,.035,r),this.placeRect(rp(!1),.19,.255,.08,.0388,r),this.placeRect(ap(t),0,.178,.17,.024,r);let o=new Ht(new Gt(.013,.013,.012,12).rotateX(Math.PI/2),new de({color:"#888"}));o.position.set(-.25,.18,r+.006),s.add(o);let c=new Ht(new Gt(.009,.009,.02,10).rotateX(Math.PI/2),new de({color:"#d8d8d8"}));c.position.set(.25,.18,r+.01),s.add(c),this.placeCompass(0,.383,-.47);let l=new bt;l.position.set(.2,.42,-.5),l.rotation.set(-.13,-.29,0,"YXZ"),s.add(l);let h=$l(e,n);h.mesh.scale.setScalar(.55),h.mesh.position.z=5e-4,l.add(h.mesh);let u=new Ht(new xe(.118,.085,.024),new de({color:"#2a2c30"}));u.position.z=-.0125,l.add(u);let d=new Ht(new Gt(.007,.007,.07,6),new de({color:"#333"}));d.position.set(0,-.06,-.02),l.add(d),this.list.push(h),this.gps=h,this.placeEfb([-.24,.63,-.5],[.15,.36],.8)}update(t,e){let n=t.state;for(let s of this.list)s.update(n,t,e)}};var au=new Map;function Da(i){return au.has(i)||au.set(i,new de({color:i,flatShading:!0})),au.get(i)}var Se=new de({color:"#ffffff",vertexColors:!0,flatShading:!0});function Lt(i,t,e,n=0,s=0,r=0,a=0,o=0,c=0){let l=new Ht(t,typeof e=="string"?Da(e):e);return l.position.set(n,s,r),l.rotation.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function mt(i,t,e,n,s,r,a,o,c=0,l=0,h=0){return Lt(i,new xe(t,e,n),s,r,a,o,c,l,h)}function Ce(i,t,e,n,s,r){let{matrix:a,len:o}=Hf(new C(...t),new C(...e)),c=new Ht(new xe(n,o,s),typeof r=="string"?Da(r):r);return c.applyMatrix4(a),c.castShadow=c.receiveShadow=!0,i.add(c),c}function gr(i,t){let e=[[i.x0,i.y0,i.z],[i.x1,i.y0,i.z],[i.x1,i.y1,i.z],[i.x0,i.y1,i.z],[t.x0,t.y0,t.z],[t.x1,t.y0,t.z],[t.x1,t.y1,t.z],[t.x0,t.y1,t.z]],n=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]],s=[];for(let[a,o,c,l]of n)s.push(...e[a],...e[o],...e[c],...e[a],...e[c],...e[l]);let r=new Ge;return r.setAttribute("position",new _e(s,3)),r.computeVertexNormals(),r}function Tn(i,t,e=[]){let n=a=>a.map(([o,c])=>new gt(-o,c)),s=new $s(n(i));for(let a of e)s.holes.push(new cs(n(a)));let r=new ia(s,{depth:t,bevelEnabled:!1});return r.rotateY(Math.PI/2),r}var xi=[new C,new C,new C],cp=new C,hp=new C,ou=new C,up=new C,dp=new C;function Ev(i){let t=new C;for(let e of i)t.x+=e[0],t.y+=e[1],t.z+=e[2];return t.divideScalar(i.length)}function lu(i,t,e,n,s){xi[0].set(...t),xi[1].set(...e),xi[2].set(...n),cp.subVectors(xi[1],xi[0]),hp.subVectors(xi[2],xi[0]),ou.crossVectors(cp,hp),!(ou.lengthSq()<1e-14)&&(up.copy(xi[0]).add(xi[1]).add(xi[2]).divideScalar(3),ou.dot(up.sub(s))<0?i.push(...t,...n,...e):i.push(...t,...e,...n))}function ji(i,{closed:t=!0,capStart:e=!1,capEnd:n=!1}={}){let s=[],r=i.map(Ev);for(let c=0;c<i.length-1;c++){let l=i[c],h=i[c+1],u=r[c],d=r[c+1],f=l.length,p=t?f:f-1;for(let y=0;y<p;y++){let _=(y+1)%f;lu(s,l[y],l[_],h[_],dp.copy(u).multiplyScalar(2/3).addScaledVector(d,1/3)),lu(s,l[y],h[_],h[y],dp.copy(u).multiplyScalar(1/3).addScaledVector(d,2/3))}}let a=(c,l,h)=>{let u=l.clone().addScaledVector(h.clone().sub(l),.5),d=[l.x,l.y,l.z];for(let f=0;f<c.length;f++){let p=(f+1)%c.length;if(!t&&p===0)break;lu(s,d,c[f],c[p],u)}};e&&a(i[0],r[0],r[1]),n&&a(i[i.length-1],r[i.length-1],r[i.length-2]);let o=new Ge;return o.setAttribute("position",new _e(s,3)),o.computeVertexNormals(),o}function tc(i,t){let e=i.map(([s,r])=>[s,r,t]),n=i.slice(1,-1).reverse().map(([s,r])=>[-s,r,t]);return e.concat(n)}function fp(i,t){let e=i.map(([s,r])=>[-s,r,t]),n=i.slice(0,-1).reverse().map(([s,r])=>[s,r,t]);return e.concat(n)}var wv=[[0,0],[.4,.5],[1,0],[.4,-.5]],cu=[[0,.5],[1,0],[0,-.5]];function _r(i,t,e,n=wv,s=[!0,!0]){let r=a=>n.map(([o,c])=>i(a.s,a.le+(a.te-a.le)*o,c*a.t));return ji([r(t),r(e)],{capStart:s[0],capEnd:s[1]})}function hu(i,t,e,n,s){let r=new C(...n),a=new C(...s),o=new bt;o.position.copy(r),o.quaternion.setFromUnitVectors(new C(1,0,0),a.clone().sub(r).normalize()),i.add(o);let c=new bt;o.add(c),t.translate(-r.x,-r.y,-r.z),t.applyQuaternion(o.quaternion.clone().invert());let l=new Ht(t,e);return l.castShadow=l.receiveShadow=!0,c.add(l),c}function Di(i,t,e,n,s,r,a,o,c=10){let l=new bt;return l.position.set(n,s,r),i.add(l),Lt(l,new Gt(t,t,e,c).rotateZ(Math.PI/2),a),Lt(l,new Gt(t*.45,t*.45,e+.01,8).rotateZ(Math.PI/2),o),mt(l,e+.024,t*1.5,t*.22,o,0,0,0),l}function mp(i){let t=i.pilot||{},e=t.suit||"#3f6fa8",n="#e0b48f",s=t.helmet||"#3a2a20",r=new bt;r.position.set(...i.eye);let a=new bt;if(a.position.set(0,-.06,.06),r.add(a),Lt(a,new Wn(.105,1),n,0,.04,0),Lt(a,new Wn(.118,1).translate(0,.07,.03).scale(1,.85,1),s),t.visor)Lt(a,new xe(.17,.07,.06),t.visor,0,.06,-.09);else for(let o of[-1,1])Lt(a,new Gt(.05,.05,.05,8).rotateZ(Math.PI/2),"#1d1d1d",o*.11,.03,.01);mt(r,.08,.1,.08,n,0,-.17,.08),mt(r,.38,.5,.24,e,0,-.45,.14);for(let o of[-1,1])mt(r,.14,.14,.44,e,o*.1,-.72,-.1),mt(r,.12,.4,.12,e,o*.1,-.92,-.32),mt(r,.12,.08,.2,"#2a2a2a",o*.1,-1.1,-.36),Ce(r,[o*.22,-.28,.12],[o*.24,-.52,-.08],.09,.09,e),Ce(r,[o*.24,-.52,-.08],[o*.15,-.48,-.34],.08,.08,e),Lt(r,new Wn(.045,0),t.gloves||n,o*.14,-.48,-.37);return r.userData.head=a,r.visible=!1,r}var pp={};function Tv(i){return pp[i]||(pp[i]=new Ve({color:i,fog:!1}))}function gp(i,t,e){let n=i.lights;if(!n)return()=>{};let s=new sa(.055,0),r=(l,h,u=t,d=1)=>{let f=new Ht(s,Tv(h));return f.position.set(...l),f.scale.setScalar(d),u.add(f),f};r(n.left,"#ff2a2a"),r(n.right,"#2aff5a"),n.tail&&r(n.tail,"#ffffff",n.tailOnRudder?e.rudder:t);let a=[];if(n.strobes!==!1)for(let l of[n.left,n.right])a.push(r([l[0],l[1],l[2]+.12],"#ffffff",t,.9));let o=n.beacon?r(n.beacon,"#ff3020",t,1.2):null,c=0;for(let l of a)l.visible=!1;return l=>{c+=l;let h=c%1.1,u=h<.06||h>.16&&h<.22;for(let d of a)d.visible=u;o&&(o.visible=c%1.4<.35)}}var uu=1/240,zn=Math.PI/180,_p=new ee,Ni=new C,xp=new C,du=new C,ec=new C,Av={};function fu(i,t,e,n){let s=t-i,r=e*n;return Math.abs(s)<=r?t:i+Math.sign(s)*r}var nc=class{constructor(t,e,n,s){this.spec=n,this.world=e;let{root:r,parts:a}=n.build({interior:!0});this.model=r,this.parts=a,t.add(r),this.fm=new Zl(n,e),this.panel=new Ql(n,a,e,s),this.head=new Le,this.head.position.set(...n.eye),this.head.rotation.order="YXZ",r.add(this.head),this.look={yaw:0,pitch:-9*zn},this.acc=0,this.shake=0,this.headOffset=new C,this.propAngle=0,this.input={elevator:0,aileron:0,rudder:0},this.view="cockpit",this.chase={yaw:0,pitch:10*zn,dist:1,q:new Oe,ready:!1},this.pilot=mp(n),r.add(this.pilot),this.updateLights=gp(n,r,a)}setView(t){this.view=t,this.pilot.visible=t==="chase",this.panel.hudMesh&&(this.panel.hudMesh.visible=t!=="chase"),this.chase.ready=!1}dispose(t){t.remove(this.model),this.model.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;n&&n.map&&n.map.dispose()})}resetView(){this.look.yaw=0,this.look.pitch=-9*zn,this.wheelZoom=0,this.chase.yaw=0,this.chase.pitch=10*zn,this.chase.dist=1}handleInput(t,e,n){let s=this.fm,r=s.controls,a=n.controlSens||1,o=(y,_)=>(t.key(y)?1:0)-(t.key(_)?1:0),c=o("KeyS","KeyW"),l=o("KeyD","KeyA"),h=o("KeyE","KeyQ"),u=(y,_,m,x)=>fu(y,_,(_===0||Math.sign(_)!==Math.sign(y)?x:m)*a,e);this.input.elevator=u(this.input.elevator,c,s.maneuver?3:1,s.maneuver?8:3),this.input.aileron=u(this.input.aileron,l,s.maneuver?4:2.2,s.maneuver?8:3.5),this.input.rudder=u(this.input.rudder,h,s.maneuver?4:2,s.maneuver?8:3);let d=s.state.iasKt||0,f=s.spec.fbw&&s.assist||s.maneuver?1:1-.4*Ot((d-70)/60,0,1),p=this.input.elevator;r.elevator=(.35*p+.65*p*Math.abs(p))*f,r.aileron=this.input.aileron*f,r.rudder=this.input.rudder,t.key("Space")&&(r.throttle=Math.min(1,r.throttle+.5*e)),t.shift()&&(r.throttle=Math.max(0,r.throttle-.5*e)),t.key("ArrowUp")&&(r.trim=Math.max(-.5,r.trim-.18*e)),t.key("ArrowDown")&&(r.trim=Math.min(.5,r.trim+.18*e)),r.brake=t.key("KeyB")?1:0}stepPhysics(t){this.acc+=t;let e=0;for(;this.acc>=uu&&e<16;)this.fm.step(uu),this.acc-=uu,e++;e>=16&&(this.acc=0),this.fm.updateState(t)}updateVisuals(t,e,n,s,r,a=!0){let o=this.fm,c=this.parts,l=o.controls;if(this.model.position.copy(o.pos),this.model.quaternion.copy(o.quat),c.aileronL.rotation.x=l.aileron*.35,c.aileronR.rotation.x=-l.aileron*.35,c.flapL){let m=o.flapsDeg*zn;c.flapL.rotation.x=m,c.flapR.rotation.x=m}if(c.elevator.rotation.x=-Ot(l.elevator+l.trim*.4,-1,1)*.4,c.rudder.rotation.y=l.rudder*.4,c.tailWheel&&(c.tailWheel.rotation.y=l.rudder*.4),c.animate&&c.animate(o,l,t),c.wheels)for(let m of c.wheels){let x=o.wheels.find(b=>b.name===m.name);x&&(m.y0===void 0&&(m.y0=m.group.position.y),x.contact||(x.spin*=Math.max(0,1-t*.6)),m.group.rotation.x-=x.spin/m.r*t,m.group.position.y=m.y0+Math.min(x.compression||0,.18))}if(this.updateLights(t),this.pilot.visible){let m=this.pilot.userData.head;m.rotation.y=fu(m.rotation.y,-l.aileron*.35-l.rudder*.2,1.5,t),m.rotation.x=fu(m.rotation.x,l.elevator*.12,1,t)}if(c.prop){this.propAngle+=o.rpm/60*Math.PI*2*t*(o.rpm>900?.137:1),c.prop.rotation.z=this.propAngle;let m=Ot((o.rpm-500)/900,0,1);c.propDisc.material.opacity=m*(this.view==="chase"?.3:.035),c.prop.visible=m<.6}if(this.view==="chase"){this.updateChase(t,e,n,s,r,a);return}if(a&&e.parent!==this.head&&(this.head.add(e),e.position.set(0,0,0),e.quaternion.identity()),n){let[m,x,b]=n.takeMouse(),v=.0022*(s.mouseSens||1)*(r?.5:1);this.look.yaw=Ot(this.look.yaw-m*v,-160*zn,160*zn),this.look.pitch=Ot(this.look.pitch-x*v*(s.invertY?-1:1),-75*zn,70*zn),this.wheelZoom=Ot((this.wheelZoom||0)-b*.1,0,1),n.key("ArrowLeft")&&(this.look.yaw=Math.min(160*zn,this.look.yaw+1.6*t)),n.key("ArrowRight")&&(this.look.yaw=Math.max(-160*zn,this.look.yaw-1.6*t))}let h=o.state,u=(h.gLoad||1)-1,d=h.onGround?Math.min(1,h.groundSpeedMs/25)*(h.surface==="asphalt"?.25:1):0,f=performance.now()*.001,p=6e-4*(o.rpm/2700)+d*.004+this.shake*.03;this.headOffset.set(Math.sin(f*47)*p,Ot(-u*.012,-.03,.03)+Math.sin(f*61+1)*p,0),this.shake=Math.max(0,this.shake-t*.6),this.head.position.set(this.spec.eye[0]+this.headOffset.x,this.spec.eye[1]+this.headOffset.y,this.spec.eye[2]),this.head.rotation.set(this.look.pitch,this.look.yaw,0);let y=s.fov||62,_=r?y*.45:y*(1-(this.wheelZoom||0)*.5);Math.abs(e.fov-_)>.05&&(e.fov+=(_-e.fov)*Math.min(1,t*10),e.updateProjectionMatrix()),this.panel.update(o,t)}updateChase(t,e,n,s,r,a){let o=this.fm,c=this.chase;if(n){let[m,x,b]=n.takeMouse(),v=.0028*(s.mouseSens||1);c.yaw-=m*v,c.yaw=Math.atan2(Math.sin(c.yaw),Math.cos(c.yaw)),c.pitch=Ot(c.pitch+x*v*(s.invertY?-1:1),-60*zn,80*zn),c.dist=Ot(c.dist*(1+b*.12),.45,3.5),n.key("ArrowLeft")&&(c.yaw+=1.6*t),n.key("ArrowRight")&&(c.yaw-=1.6*t)}if(!a)return;e.parent!==this.model.parent&&this.model.parent.add(e),c.ready?c.q.slerp(o.quat,1-Math.exp(-t*3.5)):(c.q.copy(o.quat),c.ready=!0);let l=Math.max((this.spec.chaseDist||14)*c.dist,this.spec.aero.b*.85);ec.set(Math.sin(c.yaw)*Math.cos(c.pitch),Math.sin(c.pitch),Math.cos(c.yaw)*Math.cos(c.pitch)).multiplyScalar(l),ec.y+=l*.08,ec.applyQuaternion(c.q),Ni.copy(o.pos).add(ec),xp.set(0,l*.08,0).applyQuaternion(c.q).add(o.pos);let h=this.world.groundAt(Ni.x,Ni.z,Av).h+1.2;Ni.y<h&&(Ni.y=h),du.set(0,1,0).applyQuaternion(c.q),du.lerp(Le.DEFAULT_UP,.35).normalize();let u=o.state,d=u.onGround?Math.min(1,u.groundSpeedMs/25)*(u.surface==="asphalt"?.25:1):0,f=performance.now()*.001,p=d*.03+this.shake*.15;this.shake=Math.max(0,this.shake-t*.6),Ni.x+=Math.sin(f*37)*p,Ni.y+=Math.sin(f*53+1)*p,e.position.copy(Ni),_p.lookAt(Ni,xp,du),e.quaternion.setFromRotationMatrix(_p);let y=s.fov||62,_=r?y*.45:y;Math.abs(e.fov-_)>.05&&(e.fov+=(_-e.fov)*Math.min(1,t*10),e.updateProjectionMatrix()),this.panel.update(o,t)}};var Es=Math.PI/180,yp={id:"c172",name:"Cessna 172 Skyhawk",build:i=>vp(i),panel:"c172",mass:1050,inertia:[1825,2667,1285],maneuver:{q:60*Es,p:160*Es,r:80*Es,authority:1.4,minAcc:3},eye:[-.27,.62,.32],chaseDist:13,lights:{left:[-5.5,.98,.3],right:[5.5,.98,.3],tail:[0,.34,.44],tailOnRudder:!0,beacon:[0,2,5.2]},aero:{S:16.2,b:11,c:1.49,CL0:.28,CLa:4.9,CLflap:.72,alphaStall:15.5*Es,alphaStallNeg:12*Es,flapStallReduce:2*Es,CD0:.031,CDflap:.07,k:.054,CDgear:0,CYb:-.45,CYdr:.1,Clb:-.09,Clda:.042,Clp:-.47,Clr:.1,Cm0:.035,Cma:-.95,Cmde:.3,Cmq:-14,Cmflap:-.115,Cnb:.1,Cnda:0,Cndr:.016,Cnr:-.12,Cnp:-.01,stallWingDrop:.012,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2},engine:{maxPower:112e3,idleRpm:650,staticRpm:2300,maxRpm:2750,rpmPerMs:7,staticThrustPerWatt:.022,propEfficiency:.8,windmillDrag:3,slipstream:.12,pFactor:.04},fuel:{capacity:53},flaps:{positions:[0,10,30],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:6},gear:{retractable:!1,restHeight:1.18,maxImpact:4.3,maxCompression:.4,wheels:[{name:"nose",pos:[0,-1.25,-1.75],k:32e3,c:3200,steer:12*Es,brake:!1},{name:"left",main:!0,pos:[-1.25,-1.25,.45],k:56e3,c:5600,brake:!0},{name:"right",main:!0,pos:[1.25,-1.25,.45],k:56e3,c:5600,brake:!0}]},crashPoints:[{pos:[-5.45,.98,.3],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[5.45,.98,.3],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[0,-1.1,-2.3],label:"Propeller hat den Boden ber\xFChrt"},{pos:[0,-.62,-1.1],label:"Bauchlandung"},{pos:[0,-.62,.9],label:"Bauchlandung"},{pos:[0,.05,4.9],label:"Heck aufgesetzt",skid:!0}],vspeeds:{vs0:40,vs1:48,vr:55,vx:62,vy:74,vfe:85,vno:129,vne:163}},Ct={white:"#f4f3ee",stripe:"#c4473a",stripe2:"#2f5d8a",interior:"#cdc4b3",interiorDark:"#8f8778",panel:"#3a3d43",glare:"#24262a",seat:"#56707e",carpet:"#4d4946",metal:"#a9aeb4",tire:"#222222",prop:"#2b2b2b",chrome:"#c9cdd2",black:"#151515",red:"#c0392b"};function vp({interior:i=!0,livery:t=0}={}){let e=new bt;e.name="c172";let n={},s=[Ct.stripe,"#2f6db0","#2e8b57","#d38a1c"][t%4],r=[[-.62,-.55],[1.3,-.55],[1.3,.9],[-.1,.9],[-.62,.38]],a=[[-.36,.14],[.6,.14],[.6,.8],[-.06,.8],[-.36,.5]],o=[[.72,.14],[1.18,.14],[1.18,.76],[.72,.8]];for(let S of[-1,1]){let T=Tn(r,.04,[a,o]);T.translate(S<0?-.6:.56,0,0);let g=S<0?1:-1,M=We(T,P=>P.x*g>.5?Ct.interior:P.x*g<-.5?Ct.white:Ct.interiorDark);Lt(e,M,Se),mt(e,.01,.09,1.92,s,S*.605,-.02,.34),mt(e,.01,.025,1.92,Ct.stripe2,S*.605,-.1,.34),i&&(mt(e,.07,.05,.5,Ct.interiorDark,S*.53,.06,.35),mt(e,.03,.02,.12,Ct.chrome,S*.545,.2,.02))}Lt(e,We(new xe(1.16,.17,1.92).translate(0,-.535,.34),S=>S.y>.5?Ct.carpet:Ct.white),Se),Lt(e,We(new xe(1.24,.06,1.36).translate(0,.89,.62),S=>S.y<-.5?Ct.interior:Ct.white),Se),mt(e,1.24,.05,.08,Ct.white,0,.885,-.1);for(let S of[-1,1])Ce(e,[S*.588,.36,-.63],[S*.588,.9,-.09],.046,.04,Ct.interior);let c=gr({z:-.62,x0:-.58,x1:.58,y0:-.6,y1:.37},{z:-2.2,x0:-.34,x1:.34,y0:-.42,y1:.12});Lt(e,We(c,S=>S.z>.9?Ct.interiorDark:Ct.white),Se),mt(e,.18,.08,.05,Ct.black,-.16,-.32,-2.215),mt(e,.18,.08,.05,Ct.black,.16,-.32,-2.215),Lt(e,new Gt(.03,.03,.25,6),Ct.metal,.2,-.47,-1.6,0,0,0);let l=new bt;l.position.set(0,-.15,-2.27),e.add(l),Lt(l,new xn(.17,.32,8).rotateX(-Math.PI/2),Ct.white,0,0,-.16);let h=new bt;l.add(h);for(let S of[-1,1]){let T=Lt(h,new xe(.1,.82,.025),Ct.prop,0,S*.52,-.05,0,S*.25,0);Lt(h,new xe(.104,.1,.027),Ct.red,0,S*.88,-.05,0,S*.25,0)}n.prop=h;let u=new Ve({color:"#202020",transparent:!0,opacity:0,depthWrite:!1,side:He}),d=new Ht(new us(.17,.95,32,1),u);d.position.z=-.06,d.renderOrder=10,d.userData.noBake=!0,l.add(d),n.propDisc=d;let f=gr({z:5,x0:-.09,x1:.09,y0:.08,y1:.42},{z:1.3,x0:-.6,x1:.6,y0:-.62,y1:.92});Lt(e,We(f,S=>S.z<-.9?Ct.interiorDark:Ct.white),Se),mt(e,.008,.07,2.5,s,-.426,.06,2.6,-.06,.137,0),mt(e,.008,.07,2.5,s,.426,.06,2.6,-.06,-.137,0),Lt(e,En(Tn([[3.9,.4],[5,.4],[5,1.95],[4.72,1.95]],.07).translate(-.035,0,0),Ct.white),Se);let p=new bt;p.position.set(0,0,5),e.add(p),Lt(p,En(Tn([[0,.2],[.42,.32],[.36,1.95],[0,1.95]],.06).translate(-.03,0,0),s),Se),n.rudder=p,mt(e,3.4,.06,.62,Ct.white,0,.3,4.64);let y=new bt;y.position.set(0,.3,4.95),e.add(y),mt(y,3.3,.045,.36,Ct.white,0,0,.18),n.elevator=y;let m=Tn([[-.47,.99],[-.4,1.04],[-.2,1.08],[.3,1.075],[.72,1.02],[.72,.945],[.2,.932],[-.3,.932],[-.44,.95]],11).translate(-5.5,0,0);Lt(e,En(m,Ct.white),Se);for(let S of[-1,1])mt(e,.1,.18,1.22,s,S*5.53,1,.13);let x=[[0,1.02-.98],[.34,.978-.98],[0,.945-.98]],b=(S,T,g)=>{let M=new bt;return M.position.set(0,.98,.72),Lt(M,En(Tn(x,T-S).translate(S,0,0),g),Se),e.add(M),M};n.flapL=b(-2.95,-.63,Ct.white),n.flapR=b(.63,2.95,Ct.white),n.aileronL=b(-5.3,-2.97,Ct.white),n.aileronR=b(2.97,5.3,Ct.white);for(let S of[-1,1])Ce(e,[S*.63,-.42,.28],[S*2.6,.935,.12],.035,.1,Ct.white);mt(e,.08,.02,.06,Ct.metal,-.9,1.085,-.05),mt(e,.08,.02,.06,Ct.metal,.9,1.085,-.05);for(let S of[-1,1])Ce(e,[S*.5,-.6,.45],[S*1.2,-1,.45],.05,.09,Ct.metal),n.wheels=n.wheels||[],n.wheels.push({name:S<0?"left":"right",r:.25,group:Di(e,.25,.14,S*1.25,-1,.45,Ct.tire,Ct.metal)}),Lt(e,new jn(1,8,5),(s===Ct.stripe,Ct.white),S*1.25,-.93,.42).scale.set(.12,.2,.55);return Lt(e,new Gt(.04,.04,.6,6),Ct.chrome,0,-.78,-1.75),n.wheels.push({name:"nose",r:.2,group:Di(e,.2,.12,0,-1.05,-1.75,Ct.tire,Ct.metal)}),Lt(e,new jn(1,8,5),Ct.white,0,-.98,-1.77).scale.set(.1,.17,.42),i&&Rv(e,n),e.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),{root:e,parts:n}}function Rv(i,t){let e=new bt;e.name="cockpit",e.userData.noBake=!0,i.add(e),mt(e,1.11,.455,.12,Ct.panel,0,.1075,-.46),mt(e,1.11,.043,.245,Ct.glare,0,.3565,-.4925),mt(e,.14,.33,.24,Ct.panel,0,-.285,-.4);for(let c of[-.27,.27])mt(e,.46,.1,.5,Ct.seat,c,-.2,.42),mt(e,.46,.7,.1,Ct.seat,c,.17,.72,.18,0,0),mt(e,.3,.16,.08,Ct.seat,c,.6,.8,.18,0,0),mt(e,.3,.26,.4,Ct.interiorDark,c,-.37,.42);mt(e,1,.12,.4,Ct.seat,0,-.22,1.08),mt(e,1,.6,.09,Ct.seat,0,.12,1.22,.1,0,0);for(let c of[-.28,.28])mt(e,.32,.012,.15,Ct.interiorDark,c,.852,-.02,.25,0,0);let n=new Ht(new Qe(1.2,.74),new Ve({color:"#cfe8ff",transparent:!0,opacity:.06,depthWrite:!1,side:He}));n.position.set(0,.635,-.36),n.rotation.x=Math.PI/4-.01,n.renderOrder=5,e.add(n),t.yokes=[];for(let c of[-.27,.27]){let l=new bt;l.position.set(c,.03,-.22),e.add(l),Lt(l,new Gt(.016,.016,.36,8).rotateX(Math.PI/2),Ct.chrome,0,0,-.18);let h=new bt;l.add(h),mt(h,.08,.05,.04,Ct.black,0,0,0),mt(h,.3,.028,.035,Ct.black,0,-.01,.005);for(let u of[-1,1])mt(h,.034,.12,.04,Ct.black,u*.15,.04,.005,0,0,-u*.12);mt(h,.05,.03,.005,Ct.chrome,0,.005,.0225),t.yokes.push({group:l,head:h})}let s=new bt;s.position.set(-.03,-.04,-.4),e.add(s),Lt(s,new Gt(.005,.005,.1,6).rotateX(Math.PI/2),Ct.chrome,0,0,0),Lt(s,new Gt(.02,.02,.028,10).rotateX(Math.PI/2),Ct.black,0,0,.05),t.throttle=s;let r=new bt;r.position.set(.06,-.04,-.4),e.add(r),Lt(r,new Gt(.005,.005,.03,6).rotateX(Math.PI/2),Ct.chrome,0,0,0),Lt(r,new Gt(.017,.017,.024,10).rotateX(Math.PI/2),Ct.red,0,0,.022);let a=new bt;a.position.set(.018,.0975,-.395),e.add(a),mt(a,.012,.012,.04,Ct.chrome,0,0,.02),mt(a,.045,.022,.016,"#f0f0f0",0,0,.045),t.flapLever=a;let o=new bt;o.position.set(-.08,-.25,-.33),e.add(o),Lt(o,new Gt(.075,.075,.018,14).rotateZ(Math.PI/2),Ct.black,0,0,0),mt(o,.02,.012,.012,"#f0f0f0",0,.07,0),t.trimWheel=o,t.pedals=[];for(let[c,l]of[[-.37,-1],[-.17,1],[.17,-1],[.37,1]]){let h=new bt;h.position.set(c,-.36,-.56),e.add(h),mt(h,.08,.13,.02,Ct.metal,0,0,0,-.5,0,0),Lt(h,new Gt(.008,.008,.12,6),Ct.metal,0,-.08,-.03,.4,0,0),t.pedals.push({group:h,side:l,z0:-.56})}mt(e,.1,.01,.1,Ct.black,0,-.445,-.18),mt(e,.02,.02,.08,Ct.red,0,-.43,-.18),t.cockpit=e,t.animate=(c,l)=>{for(let h of t.yokes)h.group.position.z=-.22+l.elevator*.06,h.head.rotation.z=-l.aileron*.7;t.throttle.position.z=-.44+(1-l.throttle)*.06;for(let h of t.pedals)h.group.position.z=h.z0-l.rudder*h.side*.04;t.flapLever.position.y=lp(c.flapIndex),t.trimWheel.rotation.x=l.trim*8}}function Mp(i=0){let{root:t,parts:e}=vp({interior:!1,livery:i});return e.propDisc.visible=!1,t}var xr=Math.PI/180,Sp={id:"cub",name:"Piper J-3 Cub",build:i=>bp(i),panel:"cub",mass:500,inertia:[950,1450,820],maneuver:{q:70*xr,p:180*xr,r:90*xr,authority:1.4,minAcc:3.5},eye:[0,.5,.14],chaseDist:12,pilot:{suit:"#8a5a3a",helmet:"#5a3e26"},lights:{left:[-5.52,.985,.35],right:[5.52,.985,.35],tail:[0,.7,.43],tailOnRudder:!0,strobes:!1},aero:{S:16.6,b:10.74,c:1.6,CL0:.32,CLa:4.6,CLflap:0,alphaStall:15*xr,alphaStallNeg:12*xr,flapStallReduce:0,CD0:.05,CDflap:0,k:.058,CDgear:0,CYb:-.4,CYdr:.11,Clb:-.08,Clda:.036,Clp:-.45,Clr:.1,Cm0:.04,Cma:-.85,Cmde:.32,Cmq:-13,Cmflap:0,Cnb:.09,Cnda:0,Cndr:.018,Cnr:-.11,Cnp:-.01,stallWingDrop:.008,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2},engine:{maxPower:48500,idleRpm:550,staticRpm:2150,maxRpm:2350,rpmPerMs:4,staticThrustPerWatt:.023,propEfficiency:.74,windmillDrag:1.5,slipstream:.1,pFactor:.03,gphIdle:.8,gphRange:3.8,tach:{green:[1900,2300],red:2350}},fuel:{capacity:12},takeoffTrim:.2,flaps:{positions:[0],labels:["\u2014"],speedDegPerSec:1,none:!0},gear:{retractable:!1,tailwheel:!0,groundPitchDeg:12.2,maxImpact:3.6,maxCompression:.3,wheels:[{name:"left",main:!0,pos:[-.9,-1.15,-.55],k:26e3,c:2600,brake:!0},{name:"right",main:!0,pos:[.9,-1.15,-.55],k:26e3,c:2600,brake:!0},{name:"tail",pos:[0,-.1,4.3],k:9e3,c:900,steer:-25*xr,brake:!1}]},crashPoints:[{pos:[-5.37,.95,.35],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[5.37,.95,.35],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[0,-.98,-1.97],label:"Propeller hat den Boden ber\xFChrt"},{pos:[0,-.7,-.3],label:"Bauchlandung"},{pos:[0,-.55,1.4],label:"Bauchlandung"},{pos:[0,.02,4.8],label:"Heck aufgesetzt",skid:!0},{pos:[0,1.2,4.6],label:"\xDCberschlagen"},{pos:[0,1.08,.3],label:"\xDCberschlagen"}],vspeeds:{vs0:33,vs1:35,vr:35,vx:40,vy:45,vfe:0,vno:75,vne:92},asi:{max:140,arcFrom:30,labelStep:20,labelFrom:40}},Kt={yellow:"#f2c230",yellowDark:"#d9a91f",black:"#1b1b1b",interior:"#c9b896",interiorDark:"#8d7c5e",tube:"#6f6a5c",panel:"#2d2f33",seat:"#6b4f3a",floor:"#5a5048",metal:"#9ea3a8",chrome:"#c9cdd2",tire:"#222222",wood:"#8a5a2b",cyl:"#4a4c50",red:"#c0392b"},Na=[[-.45,.935],[-.42,.99],[-.3,1.04],[-.05,1.07],[.35,1.065],[.8,1.03],[1.15,.975],[1.15,.955],[.6,.905],[0,.895],[-.3,.9],[-.43,.915]];function ic(i,t,e){let n=(s,r,a)=>{let o=[];for(let c=0;c<s.length;c++){let l=s[c],h=s[(c+1)%s.length],u=r(l[0]),d=r(h[0]);if(u&&o.push(l),u!==d){let f=(a-l[0])/(h[0]-l[0]);o.push([a,l[1]+(h[1]-l[1])*f])}}return o};return n(n(i,s=>s>=t,t),s=>s<=e,e)}function bp({interior:i=!0,livery:t=0}={}){let e=new bt;e.name="cub";let n={},s=[Kt.yellow,"#e8e2d0","#c8452f","#5d8fc9"][t%4],r=t%4===0?Kt.black:"#2a2a2a",a=[[-.78,-.72],[.9,-.72],[.9,.9],[-.45,.9],[-.78,.36]],o=[[-.62,.3],[.82,.3],[.82,.85],[-.44,.85],[-.62,.52]];for(let S of[-1,1]){let T=Tn(a,.03,[o]);T.translate(S<0?-.36:.33,0,0);let g=S<0?1:-1;Lt(e,We(T,M=>M.x*g>.5?Kt.interior:M.x*g<-.5?s:Kt.interiorDark),Se),mt(e,.036,.56,.04,s,S*.345,.575,.12),mt(e,.008,.07,1.66,r,S*.364,-.08,.06)}Lt(e,We(new xe(.69,.14,1.68).translate(0,-.71,.06),S=>S.y>.5?Kt.floor:s),Se);let c=gr({z:-.78,x0:-.345,x1:.345,y0:-.66,y1:.36},{z:-1.86,x0:-.27,x1:.27,y0:-.45,y1:.2});Lt(e,We(c,S=>S.z>.9?Kt.interiorDark:s),Se),mt(e,.4,.2,.04,Kt.black,0,-.17,-1.875);for(let S of[-1,1])for(let T of[-1.18,-1.52]){mt(e,.13,.15,.17,Kt.cyl,S*.37,0,T);for(let g=0;g<4;g++)mt(e,.15,.012,.15,Kt.cyl,S*.37,-.06+g*.035,T);mt(e,.09,.05,.12,Kt.metal,S*.36,.1,T)}Ce(e,[.12,-.6,-1.5],[.16,-.78,-1.1],.04,.04,Kt.metal),Lt(e,new Gt(.045,.045,.03,10),Kt.chrome,0,.345,-.98);let l=new bt;l.position.set(0,.36,-.98),e.add(l),Lt(l,new Gt(.004,.004,.2,5),Kt.black,0,.1,0),mt(l,.05,.006,.006,Kt.red,.02,.2,0),n.fuelWire=l;let h=new bt;h.position.set(0,-.1,-1.93),e.add(h),Lt(h,new Gt(.07,.09,.1,8).rotateX(Math.PI/2),Kt.metal,0,0,0);let u=new bt;h.add(u);for(let S of[-1,1])Lt(u,new xe(.11,.8,.03),Kt.wood,0,S*.47,-.04,0,S*.3,0),Lt(u,new xe(.112,.08,.032),Kt.yellow,0,S*.83,-.04,0,S*.3,0);n.prop=u;let d=new Ht(new us(.1,.9,32,1),new Ve({color:"#3a2a1a",transparent:!0,opacity:0,depthWrite:!1,side:He}));d.position.z=-.05,d.renderOrder=10,d.userData.noBake=!0,h.add(d),n.propDisc=d;let f=gr({z:4.78,x0:-.05,x1:.05,y0:.06,y1:.32},{z:.9,x0:-.36,x1:.36,y0:-.72,y1:.9});Lt(e,We(f,S=>S.z<-.9?Kt.interiorDark:s),Se);for(let S of[-1,1])mt(e,.008,.06,3.7,r,S*.205,.06,2.78,-.062,-S*.081,0);Lt(e,En(Tn([[3.95,.3],[4.74,.3],[4.74,1.18],[4.5,1.22]],.06).translate(-.03,0,0),s),Se);let p=new bt;p.position.set(0,0,4.74),e.add(p),Lt(p,En(Tn([[0,.06],[.22,.1],[.38,.32],[.42,.75],[.32,1.1],[0,1.22]],.05).translate(-.025,0,0),s),Se),n.rudder=p,mt(e,3,.05,.6,s,0,.32,4.36);let y=new bt;y.position.set(0,.32,4.66),e.add(y);for(let S of[-1,1])mt(y,1.42,.04,.42,s,S*.78,0,.21);n.elevator=y;for(let S of[-1,1])Ce(e,[S*.05,.1,4.2],[S*1,.31,4.3],.015,.015,Kt.metal);let _=Na,m=ic(Na,-.45,.8),x=ic(Na,.8,1.15).map(([S,T])=>[S-.8,T-1]);for(let S of[-1,1]){let T=Tn(_,2.24).translate(S<0?-2.6:.36,0,0);Lt(e,En(T,s),Se);let g=Tn(m,2.77).translate(S<0?-5.37:2.6,0,0);Lt(e,En(g,s),Se),Lt(e,new jn(1,8,4),s,S*5.37,.985,.35).scale.set(.14,.07,.78)}let b=(S,T)=>{let g=new bt;return g.position.set(0,1,.8),Lt(g,En(Tn(x,T-S).translate(S,0,0),s),Se),e.add(g),g};n.aileronL=b(-5.33,-2.62),n.aileronR=b(2.62,5.33),Lt(e,En(Tn(ic(Na,-.45,-.05),.72).translate(-.36,0,0),s),Se),Lt(e,En(Tn(ic(Na,.75,1.15),.72).translate(-.36,0,0),s),Se);for(let S of[-1,1])Ce(e,[S*.36,-.62,-.42],[S*3.1,.9,-.25],.03,.07,Kt.metal),Ce(e,[S*.36,-.62,.55],[S*3.1,.9,.85],.03,.07,Kt.metal),Ce(e,[S*1.6,.06,-.35],[S*1.6,.9,-.3],.02,.02,Kt.metal);for(let S of[-1,1])Ce(e,[S*.28,-.72,-.8],[S*.86,-.92,-.55],.035,.035,Kt.metal),Ce(e,[S*.28,-.72,-.25],[S*.86,-.92,-.55],.035,.035,Kt.metal),Ce(e,[S*.04,-.78,-.55],[S*.86,-.92,-.55],.03,.03,Kt.metal),n.wheels=n.wheels||[],n.wheels.push({name:S<0?"left":"right",r:.23,group:Di(e,.23,.14,S*.9,-.92,-.55,Kt.tire,Kt.yellowDark)});Ce(e,[0,.08,4.12],[0,-.03,4.3],.04,.012,Kt.black);let v=new bt;return v.position.set(0,-.03,4.3),e.add(v),n.wheels.push({name:"tail",r:.07,group:Di(v,.07,.05,0,0,.02,Kt.tire,Kt.metal,8)}),n.tailWheel=v,i&&Cv(e,n,s),e.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),{root:e,parts:n}}function Cv(i,t,e){let n=new bt;n.name="cockpit",n.userData.noBake=!0,i.add(n),mt(n,.66,.21,.04,Kt.panel,0,.245,-.47),mt(n,.66,.02,.29,Kt.interiorDark,0,.345,-.635);let s=new Ht(new Qe(.68,.625),new Ve({color:"#cfe8ff",transparent:!0,opacity:.06,depthWrite:!1,side:He}));s.position.set(0,.628,-.613),s.rotation.x=.557,s.renderOrder=5,n.add(s),Ce(n,[0,.37,-.765],[0,.89,-.46],.018,.018,e);let r=new Ht(new Qe(.66,.78),new Ve({color:"#cfe8ff",transparent:!0,opacity:.08,depthWrite:!1,side:He}));r.position.set(0,1,.35),r.rotation.x=-Math.PI/2,r.renderOrder=5,n.add(r);for(let l of[-1,1])Ce(n,[l*.31,-.6,-.7],[l*.31,.28,.1],.02,.02,Kt.tube),Ce(n,[l*.31,.28,.1],[l*.31,-.6,.85],.02,.02,Kt.tube),Ce(n,[l*.31,.29,-.6],[l*.31,.29,.85],.02,.02,Kt.tube);mt(n,.5,.08,.42,Kt.seat,0,-.42,.33),mt(n,.5,.55,.07,Kt.seat,0,-.12,.58,.15,0,0),mt(n,.56,.08,.42,Kt.seat,0,-.38,1.12),mt(n,.56,.6,.07,Kt.seat,0,-.05,1.38,.12,0,0);let a=new bt;a.position.set(0,-.6,-.08),n.add(a),Lt(a,new Gt(.012,.014,.62,8),Kt.metal,0,.31,0),Lt(a,new Gt(.02,.02,.1,8),Kt.black,0,.6,0),mt(a,.08,.04,.08,Kt.black,0,.02,0),t.stick=a,mt(n,.03,.03,.24,Kt.interiorDark,-.31,.05,-.27);let o=new bt;o.position.set(-.29,.08,-.2),n.add(o),Lt(o,new Gt(.006,.006,.05,6),Kt.chrome,0,-.025,0),Lt(o,new jn(.022,8,6),Kt.black,0,.005,0),t.throttle=o;let c=new bt;c.position.set(-.3,.42,.05),n.add(c),Lt(c,new Gt(.04,.04,.012,10).rotateZ(Math.PI/2),Kt.black,0,0,0),mt(c,.03,.01,.01,Kt.chrome,.02,.035,0),t.trimCrank=c,t.pedals=[];for(let[l,h]of[[-.12,-1],[.12,1]]){let u=new bt;u.position.set(l,-.55,-.6),n.add(u),mt(u,.07,.12,.02,Kt.metal,0,0,0,-.5,0,0),mt(u,.06,.03,.04,Kt.black,0,-.07,.05),t.pedals.push({group:u,side:h,z0:-.6})}t.cockpit=n,t.animate=(l,h)=>{t.stick.rotation.x=h.elevator*.28,t.stick.rotation.z=-h.aileron*.28,t.throttle.position.z=-.2-h.throttle*.1;for(let d of t.pedals)d.group.position.z=d.z0-h.rudder*d.side*.04;t.trimCrank.rotation.x=h.trim*8;let u=(l.fuel.left+l.fuel.right)/l.spec.fuel.capacity;t.fuelWire.position.y=.36-.17+u*.17}}function Ep(i=0){let{root:t,parts:e}=bp({interior:!1,livery:i});return e.propDisc.visible=!1,t}var Hn=Math.PI/180,wp={id:"f22",name:"F-22 Raptor",short:"F-22 RAPTOR",build:i=>Pv(i),panel:"jet",mass:25e3,inertia:[23e4,26e4,4e4],maneuver:{q:150*Hn,p:300*Hn,r:120*Hn,authority:1.5,minAcc:2.5},eye:[0,1.1,-4.9],chaseDist:24,pilot:{suit:"#5c6448",helmet:"#e8e8e4",visor:"#1a1a22",gloves:"#2a2a2a"},lights:{left:[-6.82,-.02,3.3],right:[6.82,-.02,3.3],tail:[0,.15,9.35]},gLimit:13,fbw:{pMax:240*Hn,qMax:26*Hn,gMax:9,gMin:-3,alphaMax:26*Hn},aero:{S:78,b:13.56,c:7,CL0:.05,CLa:3.6,CLflap:.35,alphaStall:30*Hn,alphaStallNeg:18*Hn,flapStallReduce:0,postStallCL:1.9,CD0:.02,CDflap:.04,k:.15,CDgear:.025,CDwave:.028,CYb:-.8,CYdr:.15,Clb:-.06,Clda:.07,Clp:-.3,Clr:.05,Cm0:0,Cma:-.3,Cmde:.45,Cmq:-6,Cmflap:-.03,Cnb:.12,Cnda:0,Cndr:.04,Cnr:-.25,Cnp:-.02,stallWingDrop:.002,assistBankHold:.06,assistCnb:.08,assistPitchP:2,assistPitchI:1.2,assistGainRef:894e3,assistGainMin:.04,assistVminFactor:1.15},engine:{type:"jet",idleN:64,milAt:.85,spoolUp:1.6,spoolDown:1.2,idleThrust:7e3,milThrust:232e3,abThrust:312e3,tvArm:8.5,tvMax:20*Hn,gphIdle:150,gphMil:1900,gphAb:6e3},fuel:{capacity:2700},flaps:{positions:[0,10,25],labels:["FLIEGEN","ABHEBEN","LANDEN"],speedDegPerSec:12},gear:{retractable:!0,transitSec:4,maxImpact:5,maxCompression:.35,wheels:[{name:"nose",pos:[0,-2.2,-5.6],k:5e5,c:5e4,steer:25*Hn,steerMin:.06,brake:!1,retractable:!0},{name:"left",main:!0,pos:[-1.6,-2.2,1.2],k:14e5,c:14e4,brake:!0,retractable:!0},{name:"right",main:!0,pos:[1.6,-2.2,1.2],k:14e5,c:14e4,brake:!0,retractable:!0}]},crashPoints:[{pos:[0,-.05,-9.3],label:"Nase hat den Boden ber\xFChrt"},{pos:[-6.78,-.02,3.3],label:"Linke Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[6.78,-.02,3.3],label:"Rechte Fl\xFCgelspitze hat den Boden ber\xFChrt"},{pos:[-4.4,.12,9.1],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[4.4,.12,9.1],label:"H\xF6henleitwerk hat den Boden ber\xFChrt"},{pos:[0,-.35,9.2],label:"Heck aufgesetzt",skid:!0},{pos:[0,-.66,-6.4],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-.88,-1],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[0,-.8,4],label:"Bauchlandung \u2013 Fahrwerk eingefahren?"},{pos:[-2.99,2.94,8],label:"\xDCberschlagen"},{pos:[2.99,2.94,8],label:"\xDCberschlagen"},{pos:[0,1.47,-4.6],label:"\xDCberschlagen"}],vspeeds:{vs0:105,vs1:115,vr:130,vx:200,vy:300,vfe:250,vno:600,vne:800},starts:{air:{speed:140,throttle:.2,agl:900,gearUp:!0},final:{speed:75,throttle:.2,flapIndex:2,dist:4e3}},hud:{x:0,y:1.04,z:-5.62,w:.28,h:.26},efbFooter:"Leertaste \xFCber 85 % = Nachbrenner \xB7 G Fahrwerk \xB7 F Klappen \xB7 B Bremse"},An={top:"#9aa1a8",side:"#878e96",bottom:"#7a8189",dark:"#2a2d31",inlet:"#16181b",nozzle:"#5e6166",nozzleIn:"#1d1e20",tire:"#1f1f1f",gear:"#d6d9dc",interior:"#3c4249",panel:"#25282c",seat:"#4a4f55",black:"#141414",yellow:"#e5c228",metal:"#9ea3a8",glare:"#1c1e21"},Fi=i=>i.y>.45?An.top:i.y<-.45?An.bottom:An.side,pu=[[-9.3,[[0,0],[.015,-.02],[.03,-.05],[.015,-.08],[0,-.1]]],[-8.4,[[0,.22],[.18,.17],[.38,-.05],[.2,-.28],[0,-.33]]],[-7.2,[[0,.5],[.36,.45],[.75,0],[.42,-.48],[0,-.56]]],[-6.4,[[0,.66],[.48,.64],[.92,.05],[.55,-.6],[0,-.66]]],[-4.6,[[0,.74],[.52,.7],[1.1,.1],[.62,-.72],[0,-.8]]],[-3,[[0,.8],[.56,.74],[1.5,.2],[1,-.8],[0,-.85]]],[-1,[[0,.86],[.9,.82],[2.05,.28],[1.6,-.78],[0,-.88]]],[3,[[0,.8],[1.15,.76],[2.1,.3],[1.7,-.72],[0,-.82]]],[6.4,[[0,.6],[1.3,.55],[1.85,.28],[1.45,-.5],[0,-.58]]],[8.7,[[0,.38],[1.25,.36],[1.5,.1],[1.25,-.32],[0,-.38]]]];function Pv({interior:i=!1}={}){let t=new bt,e={},n=ji(pu.slice(0,4).map(([g,M])=>tc(M,g)),{capEnd:!0});Lt(t,We(n,g=>g.z>.9?An.dark:Fi(g)),Se);let s=pu.slice(3,6),r=i?ji(s.map(([g,M])=>fp(M.slice(1),g)),{closed:!1}):ji(s.map(([g,M])=>tc(M,g)));Lt(t,We(r,Fi),Se);let a=ji(pu.slice(5).map(([g,M])=>tc(M,g)),{capStart:!0,capEnd:!0});Lt(t,We(a,(g,M)=>M.z>8.6&&g.z>.9?An.nozzleIn:Fi(g)),Se);for(let g of[-1,1]){let M=[[[.92*g,.42,-4.75],[1.9*g,.22,-4.45],[1.85*g,-.7,-3.95],[.95*g,-.72,-4.15]],[[.95*g,.46,-3.2],[1.97*g,.27,-3.2],[1.9*g,-.74,-3.2],[.98*g,-.77,-3.2]],[[1*g,.45,-.6],[1.9*g,.27,-.6],[1.55*g,-.7,-.6],[1*g,-.72,-.6]]],P=ji(M,{capStart:!0});Lt(t,We(P,(A,L)=>L.z<-3.9&&A.z<-.5?An.inlet:Fi(A)),Se)}let o=.24,c=Math.tan(-3.25*Hn),l={s0:1.7,s1:6.78,le0:-2.6,le1:2.6,te0:5.8,te1:4,t0:.22,t1:.05},h=g=>{let M=(g-l.s0)/(l.s1-l.s0);return{s:g,le:l.le0+(l.le1-l.le0)*M,te:l.te0+(l.te1-l.te0)*M,t:l.t0+(l.t1-l.t0)*M}},u=.65,d=g=>({...g,te:g.te-u});e.flaperons=[];for(let g of[-1,1]){let M=(I,B,z)=>[g*I,o+(I-l.s0)*c+z,B],P=Se,A=(I,B)=>Lt(t,We(_r(M,I,B),Fi),P);A(h(1.7),h(2)),A(d(h(2)),d(h(6.5))),A(h(6.5),h(6.78));let L=(I,B)=>{let z=h(I),H=h(B),nt={s:I,le:z.te-u,te:z.te,t:z.t*.35},X={s:B,le:H.te-u,te:H.te,t:H.t*.35},et=We(_r(M,nt,X,cu),Fi);return hu(t,et,Se,M(I,nt.le,0),M(B,X.le,0))},U=L(2.02,4.3),O=L(4.32,6.48);e.flaperons.push({pivot:U,side:g}),g<0?e.aileronL=O:e.aileronR=O}let f=new bt;f.position.set(0,.12,7.8),t.add(f);for(let g of[-1,1]){let P=_r((A,L,U)=>[g*A,U,L-7.8],{s:1.25,le:6.4,te:9.3,t:.12},{s:4.4,le:8.7,te:9.6,t:.03});Lt(f,We(P,Fi),Se)}e.elevator=f;let p=28*Hn;e.rudders=[];for(let g of[-1,1]){let M=(H,nt,X)=>[g*(1.75+H*Math.sin(p))+X*Math.cos(p),.55+H*Math.cos(p)-g*X*Math.sin(p),nt],P={h0:0,h1:2.7,le0:4.3,le1:6.9,te0:8.3,te1:8.2,t0:.14,t1:.04},A=H=>{let nt=H/P.h1;return{s:H,le:P.le0+(P.le1-P.le0)*nt,te:P.te0+(P.te1-P.te0)*nt,t:P.t0+(P.t1-P.t0)*nt}},L=(H,nt)=>Lt(t,We(_r(M,H,nt),Fi),Se);L(A(0),A(.3)),L(d(A(.3)),d(A(1.75))),L(A(1.75),A(2.7));let U=A(.32),O=A(1.73),I={s:.32,le:U.te-u,te:U.te,t:U.t*.35},B={s:1.73,le:O.te-u,te:O.te,t:O.t*.35},z=We(_r(M,I,B,cu),Fi);e.rudders.push(hu(t,z,Se,M(.32,I.le,0),M(1.73,B.le,0)))}e.rudder=new Le,e.nozzleFlaps=[],e.flames=[];let y=new Ve({color:"#ff8a2a"}),_=new Ve({color:"#fff0a6"});for(let g of[-1,1]){let M=g*.62;Lt(t,We(new xe(.95,.56,1).translate(M,.02,8.75),U=>U.z>.9?An.nozzleIn:An.nozzle),Se);for(let[U,O]of[[.3,1],[-.26,-1]]){let I=new bt;I.position.set(M,U,9.25),t.add(I),mt(I,.95,.05,.5,An.nozzle,0,-O*.025,.25),e.nozzleFlaps.push(I)}let P=new bt;P.position.set(M,.02,9.3),P.visible=!1,P.userData.noBake=!0,t.add(P);let A=new Ht(new xn(.3,3.2,7).rotateX(Math.PI/2).translate(0,0,1.6),y),L=new Ht(new xn(.17,1.8,6).rotateX(Math.PI/2).translate(0,0,.92),_);P.add(A,L),e.flames.push(P)}let x=ji([[-7,[[-.4,.5],[-.36,.53],[-.2,.555],[0,.56],[.2,.555],[.36,.53],[.4,.5]]],[-6,[[-.5,.66],[-.42,.95],[-.22,1.18],[0,1.24],[.22,1.18],[.42,.95],[.5,.66]]],[-4.6,[[-.55,.7],[-.48,1.08],[-.26,1.4],[0,1.47],[.26,1.4],[.48,1.08],[.55,.7]]],[-3.2,[[-.58,.74],[-.5,1.02],[-.28,1.3],[0,1.36],[.28,1.3],[.5,1.02],[.58,.74]]],[-1.8,[[-.5,.8],[-.4,.86],[-.2,.9],[0,.91],[.2,.9],[.4,.86],[.5,.8]]]].map(([g,M])=>M.map(([P,A])=>[P,A,g])),{closed:!1}),b=new Ht(x,new de({color:"#c9a24a",transparent:!0,opacity:.55,depthWrite:!1,side:ui})),v=new Ht(x,new Ve({color:"#ffe9b0",transparent:!0,opacity:.06,depthWrite:!1,side:je}));b.renderOrder=5,v.renderOrder=5,b.userData.noBake=!0,v.userData.noBake=!0,t.add(b,v);for(let g of[-1,1])Ce(t,[g*.505,.68,-6.4],[g*.565,.735,-3.05],.05,.05,An.dark);e.gear=[];let S=Da(An.tire),T=Da(An.gear);{let g=new bt;g.position.set(0,-.62,-5.6),t.add(g),Ce(g,[0,0,0],[0,-1.26,0],.11,.11,T),Ce(g,[0,-.3,-.25],[0,-.05,.05],.05,.05,T),e.wheels=[{name:"nose",r:.31,group:Di(g,.31,.22,0,-1.26,0,S,T)}],e.gear.push({group:g,retract:M=>{g.rotation.x=M*1.5}});for(let M of[-1,1]){let P=new bt;P.position.set(M*.26,-.64,-5.9),t.add(P),mt(P,.03,.42,1.2,An.bottom,0,-.21,0),e.gear.push({group:P,door:!0,retract:A=>{P.rotation.z=-M*A*1.45}})}}for(let g of[-1,1]){let M=new bt;M.position.set(g*1.25,-.72,1.2),t.add(M),Ce(M,[0,0,0],[g*.35,-1,0],.14,.14,T),Ce(M,[0,-.2,-.45],[g*.2,-.6,0],.06,.06,T),e.wheels.push({name:g<0?"left":"right",r:.48,group:Di(M,.48,.3,g*.35,-1,0,S,T,12)}),e.gear.push({group:M,retract:A=>{M.rotation.z=-g*A*1.45}});let P=new bt;P.position.set(g*1.72,-.7,1.2),t.add(P),mt(P,.03,.6,1.3,An.bottom,0,-.3,0),e.gear.push({group:P,door:!0,retract:A=>{P.rotation.z=g*A*1.4}})}return i&&Iv(t,e),e.animate=(g,M)=>{let P=g.surf;for(let O of e.flaperons)O.pivot.rotation.x=O.side*g.flapsDeg*Hn*.9-P.ail*.3;e.aileronL.rotation.x=-P.ail*.35,e.aileronR.rotation.x=-P.ail*.35,e.elevator.rotation.x=-P.elev*.35;for(let O of e.rudders)O.rotation.x=M.rudder*.4;let A=tn.clamp(P.elev,-1,1)*(g.spec.engine.tvMax||0)*Math.min(1,g.spool*2);for(let O of e.nozzleFlaps)O.rotation.x=-A;let L=g.ab;for(let O of e.flames)O.visible=L>.03,O.rotation.x=-A,O.scale.set(.7+.3*L,.7+.3*L,.3+.7*L*(.92+Math.random()*.16));let U=1-g.gearPos;for(let O of e.gear)O.group.visible=O.door?g.gearPos>.01:g.gearPos>.03,O.retract(O.door?Math.min(1,U*3):U);if(e.stick){e.stick.rotation.x=-M.elevator*.22,e.stick.rotation.z=-M.aileron*.22,e.throttle.position.z=e.throttle.userData.z0-M.throttle*.13,e.gearHandle.rotation.x=g.gearDown?.5:-.5;for(let O of e.pedals)O.group.position.z=O.z0-M.rudder*O.side*.04}},t.traverse(g=>{g.isMesh&&!g.material.transparent&&(g.castShadow=!0,g.receiveShadow=!0)}),{root:t,parts:e}}function Iv(i,t){let e=new bt;e.name="cockpit",e.userData.noBake=!0,i.add(e);let n=An;for(let o of[-1,1])mt(e,.03,.53,3.3,n.interior,o*.47,.415,-4.7);mt(e,.95,.03,3.3,n.interior,0,.13,-4.7),mt(e,.92,.42,.06,n.panel,0,.56,-5.66),mt(e,.88,.04,.42,n.glare,0,.79,-5.84);for(let o of[-1,1])mt(e,.14,.08,1.2,n.panel,o*.38,.6,-4.75);mt(e,.16,.045,.14,n.panel,0,.83,-5.76);for(let o of[-1,1])Ce(e,[o*.142,.84,-5.68],[o*.145,1.172,-5.635],.006,.006,n.panel);mt(e,.296,.006,.006,n.panel,0,1.175,-5.635),mt(e,.5,.12,.5,n.seat,0,.4,-4.5),mt(e,.5,.95,.12,n.seat,0,.9,-4.22,-.12,0,0),mt(e,.34,.26,.16,n.seat,0,1.42,-4.18,-.12,0,0),mt(e,.16,.05,.04,n.yellow,0,.5,-4.79),mt(e,.04,.08,.04,n.black,-.07,.48,-4.79),mt(e,.04,.08,.04,n.black,.07,.48,-4.79);let s=new bt;s.position.set(.38,.64,-4.95),e.add(s),Lt(s,new Gt(.012,.016,.1,8),n.black,0,.05,0),mt(s,.04,.09,.05,n.black,0,.13,-.005,.2,0,0),mt(s,.015,.015,.015,n.yellow,0,.18,-.02),t.stick=s,mt(e,.03,.02,.26,n.black,-.38,.645,-4.92);let r=new bt;r.position.set(-.38,.66,-4.82),r.userData.z0=-4.82,e.add(r);for(let o of[-.025,.025])mt(r,.035,.09,.06,n.black,o,.045,0,-.25,0,0);t.throttle=r;let a=new bt;a.position.set(-.4,.42,-5.62),e.add(a),mt(a,.012,.012,.08,n.metal,0,0,.04),Lt(a,new Gt(.022,.022,.016,10).rotateX(Math.PI/2),"#ececec",0,0,.085),t.gearHandle=a,t.pedals=[];for(let[o,c]of[[-.15,-1],[.15,1]]){let l=new bt;l.position.set(o,.3,-5.9),e.add(l),mt(l,.08,.14,.02,n.metal,0,0,0,-.4,0,0),t.pedals.push({group:l,side:c,z0:-5.9})}t.cockpit=e}var sc=class{constructor(t){this.canvas=t,this.down=new Set,this.queue=[],this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.rightDown=!1,this.leftDown=!1,this.locked=!1,this.enabled=!1;let e=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);window.addEventListener("keydown",r=>{this.enabled&&(e.has(r.code)&&r.preventDefault(),r.repeat||this.queue.push(r.code),this.down.add(r.code))}),window.addEventListener("keyup",r=>{this.down.delete(r.code)}),window.addEventListener("blur",()=>this.down.clear()),document.addEventListener("mousemove",r=>{this.enabled&&(this.locked||this.leftDown)&&(this.mouseDX+=r.movementX,this.mouseDY+=r.movementY)}),t.addEventListener("mousedown",r=>{r.button===2&&(this.rightDown=!0),r.button===0&&(this.leftDown=!0)}),window.addEventListener("mouseup",r=>{r.button===2&&(this.rightDown=!1),r.button===0&&(this.leftDown=!1)}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{this.enabled&&(this.wheel+=Math.sign(r.deltaY),r.preventDefault())},{passive:!1}),this.touches=new Map,this.pinchDist=0,this.lastTap=0,this.tapStart=null;let n=()=>{let[r,a]=[...this.touches.values()];return Math.hypot(r.x-a.x,r.y-a.y)};t.addEventListener("touchstart",r=>{r.preventDefault();for(let a of r.changedTouches)this.touches.set(a.identifier,{x:a.clientX,y:a.clientY});if(this.touches.size===2&&(this.pinchDist=n()),!!this.enabled){if(this.touches.size===3){this.queue.push("Escape"),this.tapStart=null;return}if(this.touches.size===1){let a=r.changedTouches[0];this.tapStart={x:a.clientX,y:a.clientY,time:performance.now()}}else this.tapStart=null}},{passive:!1}),t.addEventListener("touchmove",r=>{r.preventDefault();for(let a of r.changedTouches){let o=this.touches.get(a.identifier);o&&(this.enabled&&this.touches.size===1&&(this.mouseDX+=(a.clientX-o.x)*1.4,this.mouseDY+=(a.clientY-o.y)*1.4),o.x=a.clientX,o.y=a.clientY)}if(this.touches.size===2){let a=n();this.enabled&&this.pinchDist>0&&(this.wheel-=(a-this.pinchDist)/40),this.pinchDist=a}},{passive:!1});let s=r=>{r.preventDefault();for(let o of r.changedTouches)this.touches.delete(o.identifier);this.touches.size<2&&(this.pinchDist=0);let a=this.tapStart;if(this.enabled&&a&&this.touches.size===0&&r.type==="touchend"){let o=r.changedTouches[0],c=performance.now();c-a.time<250&&Math.hypot(o.clientX-a.x,o.clientY-a.y)<12&&(c-this.lastTap<350?(this.queue.push("KeyV"),this.lastTap=0):this.lastTap=c)}this.touches.size===0&&(this.tapStart=null)};t.addEventListener("touchend",s,{passive:!1}),t.addEventListener("touchcancel",s,{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t})}key(t){return this.down.has(t)}shift(){return this.down.has("ShiftLeft")||this.down.has("ShiftRight")}takePresses(){let t=this.queue;return this.queue=[],t}takeMouse(){let t=[this.mouseDX,this.mouseDY,this.wheel];return this.mouseDX=this.mouseDY=this.wheel=0,t}requestLock(){try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){document.pointerLockElement&&document.exitPointerLock()}reset(){this.down.clear(),this.queue=[],this.touches.clear(),this.pinchDist=0,this.tapStart=null,this.takeMouse()}};var rc=class{constructor(){this.ctx=null,this.volume=.8,this.ready=!1,this._lastScrape=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination),this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=1800,this.cabin.connect(this.master);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0),r=0;for(let p=0;p<s.length;p++){let y=Math.random()*2-1;r=.98*r+.02*y,s[p]=y*.5+r*4}this.noiseBuf=n;let a=()=>{let p=e.createBufferSource();return p.buffer=n,p.loop=!0,p.start(),p};this.engOsc=e.createOscillator(),this.engOsc.type="sawtooth",this.engSub=e.createOscillator(),this.engSub.type="square",this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.Q.value=4,this.engGain=e.createGain(),this.engGain.gain.value=0;let o=e.createGain();o.gain.value=.5,this.engOsc.connect(this.engFilter),this.engSub.connect(o),o.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.cabin),this.engOsc.start(),this.engSub.start(),this.propOsc=e.createOscillator(),this.propOsc.type="triangle",this.propGain=e.createGain(),this.propGain.gain.value=0,this.propOsc.connect(this.propGain),this.propGain.connect(this.cabin),this.propOsc.start();let c=a();this.engNoiseFilter=e.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.Q.value=.8,this.engNoiseGain=e.createGain(),this.engNoiseGain.gain.value=0,c.connect(this.engNoiseFilter),this.engNoiseFilter.connect(this.engNoiseGain),this.engNoiseGain.connect(this.cabin);let l=a();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.Q.value=.6,this.windGain=e.createGain(),this.windGain.gain.value=0,l.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master);let h=a();this.rumbleFilter=e.createBiquadFilter(),this.rumbleFilter.type="lowpass",this.rumbleFilter.frequency.value=140,this.rumbleGain=e.createGain(),this.rumbleGain.gain.value=0,h.connect(this.rumbleFilter),this.rumbleFilter.connect(this.rumbleGain),this.rumbleGain.connect(this.master),this.hornOsc=e.createOscillator(),this.hornOsc.type="square",this.hornOsc.frequency.value=1550;let u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=1550,u.Q.value=3,this.hornGain=e.createGain(),this.hornGain.gain.value=0,this.hornOsc.connect(u),u.connect(this.hornGain),this.hornGain.connect(this.master),this.hornOsc.start(),this.flapOsc=e.createOscillator(),this.flapOsc.type="sawtooth",this.flapOsc.frequency.value=180;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=600,this.flapGain=e.createGain(),this.flapGain.gain.value=0,this.flapOsc.connect(d),d.connect(this.flapGain),this.flapGain.connect(this.master),this.flapOsc.start(),this.whineOsc=e.createOscillator(),this.whineOsc.type="sine",this.whineGain=e.createGain(),this.whineGain.gain.value=0,this.whineOsc.connect(this.whineGain),this.whineGain.connect(this.cabin),this.whineOsc.start();let f=a();this.abFilter=e.createBiquadFilter(),this.abFilter.type="lowpass",this.abFilter.frequency.value=160,this.abGain=e.createGain(),this.abGain.gain.value=0,f.connect(this.abFilter),this.abFilter.connect(this.abGain),this.abGain.connect(this.master),this.ready=!0}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}mute(t){if(!this.ready)return;let e=this.ctx.currentTime;if(t)for(let n of[this.engGain,this.propGain,this.engNoiseGain,this.windGain,this.rumbleGain,this.hornGain,this.flapGain,this.whineGain,this.abGain])n.gain.setTargetAtTime(0,e,.08)}update(t){if(!this.ready)return;let e=this.ctx.currentTime,n=t.state,s=t.rpm,r=t.engineRunning&&!t.crashed;t.spec.engine.type==="jet"?this.updateJet(t,e,r):(this.whineGain.gain.setTargetAtTime(0,e,.1),this.abGain.gain.setTargetAtTime(0,e,.1),this.updatePiston(t,e,s,r));let a=n.tas||0;this.windFilter.frequency.setTargetAtTime(400+a*18,e,.1),this.windGain.gain.setTargetAtTime(t.crashed?0:Math.min(.32,(a/60)**2*.16),e,.1);let o=n.onGround&&!t.crashed?Math.min(.5,n.groundSpeedMs/20)*(n.surface==="asphalt"?.5:1):0;this.rumbleGain.gain.setTargetAtTime(o,e,.05),this.hornGain.gain.setTargetAtTime(n.stall&&!t.crashed?.11:0,e,.03),this.flapGain.gain.setTargetAtTime(t.flapsMoving?.03:0,e,.05)}updatePiston(t,e,n,s){let r=n/60*2;this.engOsc.frequency.setTargetAtTime(Math.max(20,r),e,.05),this.engSub.frequency.setTargetAtTime(Math.max(10,r/2),e,.05),this.engFilter.frequency.setTargetAtTime(250+n*.35,e,.05);let a=s?.1+.16*t.controls.throttle+n/2700*.08:0;this.engGain.gain.setTargetAtTime(a,e,.08),this.propOsc.frequency.setTargetAtTime(Math.max(10,n/60*2),e,.05),this.propGain.gain.setTargetAtTime(s?.05+.08*(n/2700):Math.min(.04,n/2e4),e,.08),this.engNoiseFilter.frequency.setTargetAtTime(300+n*.5,e,.1),this.engNoiseGain.gain.setTargetAtTime(s?.02+.05*t.controls.throttle:0,e,.1)}updateJet(t,e,n){let s=t.spool,r=t.ab;for(let a of[this.engGain,this.propGain])a.gain.setTargetAtTime(0,e,.1);this.whineOsc.frequency.setTargetAtTime(380+t.rpm*9,e,.15),this.whineGain.gain.setTargetAtTime(n?.025+.035*s:Math.min(.02,t.rpm/1500),e,.15),this.engNoiseFilter.frequency.setTargetAtTime(220+520*s,e,.15),this.engNoiseGain.gain.setTargetAtTime(n?.04+.16*s:0,e,.2),this.abGain.gain.setTargetAtTime(n?r*.55:0,e,.25)}burst({freq:t=800,q:e=1,dur:n=.2,gain:s=.3,type:r="bandpass",toCabin:a=!1}){if(!this.ready)return;let o=this.ctx,c=o.currentTime,l=o.createBufferSource();l.buffer=this.noiseBuf;let h=o.createBiquadFilter();h.type=r,h.frequency.value=t,h.Q.value=e;let u=o.createGain();u.gain.setValueAtTime(s,c),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h),h.connect(u),u.connect(a?this.cabin:this.master),l.start(c,Math.random()),l.stop(c+n+.05)}tone(t,e,n=.12,s="sine",r=0){if(!this.ready)return;let a=this.ctx,o=a.currentTime+r,c=a.createOscillator();c.type=s,c.frequency.value=t;let l=a.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(this.master),c.start(o),c.stop(o+e+.05)}touchdown(t){this.burst({freq:2200,q:2,dur:.18+t*.2,gain:.08+t*.25}),this.burst({freq:120,q:.7,dur:.25,gain:.2+t*.4,type:"lowpass"})}scrape(){let t=performance.now();t-this._lastScrape<250||(this._lastScrape=t,this.burst({freq:1400,q:.5,dur:.3,gain:.15}))}crash(){this.burst({freq:90,q:.5,dur:1.6,gain:.9,type:"lowpass"}),this.burst({freq:900,q:.4,dur:1,gain:.5}),this.burst({freq:3e3,q:.6,dur:.6,gain:.25})}explosion(){this.burst({freq:55,q:.4,dur:3.2,gain:1,type:"lowpass"}),this.burst({freq:160,q:.5,dur:2.2,gain:.7,type:"lowpass"}),this.burst({freq:1800,q:.3,dur:1.4,gain:.35})}click(){this.burst({freq:3e3,q:4,dur:.04,gain:.12,toCabin:!0})}chime(){this.tone(880,.35,.1),this.tone(1320,.5,.08,"sine",.12)}},ac=class{constructor(){this.enabled=!0,this.voice=null,this._pick(),window.speechSynthesis&&(window.speechSynthesis.onvoiceschanged=()=>this._pick())}_pick(){if(!window.speechSynthesis)return;let t=window.speechSynthesis.getVoices();this.voice=t.find(e=>e.lang&&e.lang.toLowerCase().startsWith("de"))||null}say(t){if(!this.enabled||!window.speechSynthesis)return;window.speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(t);e.lang="de-DE",this.voice&&(e.voice=this.voice),e.rate=1.05,window.speechSynthesis.speak(e)}stop(){window.speechSynthesis&&window.speechSynthesis.cancel()}};var Lv=i=>i.airport.elev*3.281,Fa=[{id:"basics",title:"Lektion 1: Cockpit & Start",desc:"Instrumente kennenlernen, Parkbremse l\xF6sen, Startlauf und Steigflug.",start:{airport:"SFI",start:"runway",parkingBrake:!0},steps:[{title:"Willkommen im Cockpit!",body:"Schau dich mit der Maus um (iPad: wischen). Rechte Maustaste zoomt (iPad: zwei Finger spreizen). Dieses Tablet zeigt dir jeden Schritt an.",check:i=>i.t>9},{title:"Die sechs Hauptinstrumente",body:`Oben: Fahrtmesser, k\xFCnstlicher Horizont, H\xF6henmesser.
Unten: Wendezeiger, Kurskreisel, Variometer.`,check:i=>i.t>10},{title:"Parkbremse l\xF6sen",body:"Dr\xFCcke P. Die gelbe Lampe PARK BRK oben am Panel geht aus.",check:i=>!i.fm.controls.parkingBrake},{title:"Klappen: ABHEBEN",body:"Dr\xFCcke F, bis unter der Karte in der Panelmitte ABHEBEN leuchtet. Der Klappenhebel daneben rastet ein.",check:i=>i.fm.flapIndex===1},{title:"Vollgas geben",body:"Halte die LEERTASTE, bis der Gashebel ganz drin ist. Der Drehzahlmesser zeigt etwa 2300 RPM.",check:i=>i.fm.controls.throttle>.95},{title:"Spur halten",body:"Halte die Mittellinie mit Q und E (Seitenruder). Beobachte den Fahrtmesser oben links.",check:i=>i.st.iasKt>50},{title:"Abheben!",body:"Ab 55 Knoten: halte S gedr\xFCckt und hebe die Nase sanft an.",check:i=>!i.st.onGround&&i.st.aglFt>60},{title:"Steigflug",body:"Steige mit 70 bis 80 Knoten. Halte die Fl\xFCgel mit A und D gerade. Ziel: 1000 Fu\xDF \xFCber dem Platz.",check:i=>i.st.altFt-Lv(i)>1e3},{title:"Klappen: FLIEGEN",body:"Sicher in der Luft: Dr\xFCcke F, bis FLIEGEN leuchtet. Die Klappen fahren ein.",check:i=>i.fm.flapIndex===0},{title:"Reiseflug",body:"Gas zur\xFCck mit SHIFT auf etwa 2300 RPM. Dr\xFCcke die Nase mit W leicht nach unten, bis der Horizont gerade ist.",check:i=>i.hold(i.fm.rpm<2450&&Math.abs(i.st.pitch)<6,3)},{title:"Trimmen",body:"Lass W und S los: Die Flughilfe trimmt automatisch und h\xE4lt die H\xF6he, Variometer nahe null. Ohne Flughilfe trimmst du selbst mit Pfeil hoch und runter.",check:i=>i.hold(Math.abs(i.st.vsLag)<200&&Math.abs(i.fm.controls.elevator)<.05,4)},{title:"Lektion geschafft!",body:"Stark! Fliege frei weiter oder \xF6ffne mit ESC das Men\xFC und starte Lektion 2.",final:!0}]},{id:"turns",title:"Lektion 2: Kurven & Navigation",desc:"Koordinierte Kurven, Kurs halten und mit dem GPS einen anderen Platz finden.",start:{airport:"SFI",start:"air"},steps:[{title:"Geradeausflug",body:"Du fliegst in 1600 Fu\xDF \xFCber Grund. Lass die Steuerung los und beobachte den k\xFCnstlichen Horizont.",check:i=>i.t>7},{title:"Rechtskurve",body:"Neige das Flugzeug mit D auf etwa 20 Grad nach rechts. Die Querlage liest du oben am k\xFCnstlichen Horizont ab.",check:i=>i.hold(i.st.roll>14,1.5)},{title:"Kurve halten",body:"Lass die Tasten los: Das Flugzeug h\xE4lt die Schr\xE4glage und die H\xF6he. Warte, bis der Kurskreisel etwa 165 zeigt.",check:i=>i.headingNear(i.startHdg+90,12)},{title:"Ausleiten",body:"Stelle die Fl\xFCgel mit A wieder gerade.",check:i=>i.hold(Math.abs(i.st.roll)<5,1.5)},{title:"Linkskurve",body:"Jetzt eine Linkskurve mit A zur\xFCck auf Kurs 075. Etwas Seitenruder mit Q h\xE4lt die Kugel im Wendezeiger mittig.",check:i=>i.headingNear(i.startHdg,10)&&Math.abs(i.st.roll)<10},{title:"Navigation mit GPS",body:"Die Karte in der Mitte zeigt pinke Flugh\xE4fen. Fliege nach Seehafen (SEH). Unten im GPS stehen Entfernung und Kurs.",check:i=>i.distTo("SEH")<3500},{title:"Seehafen in Sicht!",body:"Sehr gut navigiert. In Lektion 3 lernst du das Landen.",final:!0}]},{id:"landing",title:"Lektion 3: Landeanflug",desc:"Endanflug mit Klappen, Sinkrate mit dem Gas steuern, abfangen und ausrollen.",start:{airport:"SFI",start:"final"},steps:[{title:"Endanflug",body:"Du bist im Endanflug auf Sonnenfeld. Halte 65 bis 70 Knoten und ziele auf den Anfang der Piste.",check:i=>i.t>7},{title:"Klappen: LANDEN",body:"Dr\xFCcke F, bis unter der Karte LANDEN leuchtet. Die Nase senkt sich etwas und das Flugzeug sinkt steiler, das ist gewollt.",check:i=>i.fm.flapIndex===2},{title:"Gleitweg",body:"Sinkrate mit dem Gas steuern: etwa 500 Fu\xDF pro Minute am Variometer. Mit W und S h\xE4ltst du die Geschwindigkeit.",check:i=>i.st.aglFt<280},{title:"Gas raus",body:"\xDCber der Schwelle das Gas ganz raus mit SHIFT.",check:i=>i.st.aglFt<40||i.st.onGround},{title:"Abfangen",body:"Kurz \xFCber der Piste sanft mit S ziehen, bis die Nase leicht oben ist. Lass das Flugzeug aufsetzen.",check:i=>i.st.onGround&&i.fm._groundRoll>1},{title:"Ausrollen",body:"Gelandet! Halte B zum Bremsen, bis das Flugzeug steht.",check:i=>i.st.onGround&&i.st.gs<2},{title:"Gl\xFCckwunsch, Pilot!",body:"Alle Lektionen abgeschlossen. Im Freeflight wartet die ganze Insel auf dich.",final:!0}]}],oc=class{constructor(t,e){this.lesson=t,this.game=e,this.index=-1,this.t=0,this.holdT=0,this.startHdg=e.player.fm.state.hdg,this.next()}get step(){return this.lesson.steps[this.index]}next(){this.index++,this.t=0,this.holdT=0;let t=this.step;if(!t)return;let e=this.lesson.steps.length;this.game.player.panel.efb.setPage({header:this.lesson.title.split(":")[0].toUpperCase(),progress:`${Math.min(this.index+1,e)}/${e}`,title:t.title,body:t.body,footer:t.final?"ESC: Men\xFC":"Aufgabe erf\xFCllen, um weiterzukommen",accent:t.final?"#2fae5b":"#3a8ee6"}),this.game.voice.say(`${t.title} ${t.body}`)}update(t){let e=this.step;if(!e||e.final)return;this.t+=t;let n=this.game.player.fm,s=this.game.world,r={t:this.t,fm:n,st:n.state,airport:this.game.startAirport,startHdg:this.startHdg,hold:(a,o)=>(this.holdT=a?this.holdT+t:0,this.holdT>=o),headingNear:(a,o)=>{let c=((n.state.hdg-a)%360+540)%360-180;return Math.abs(c)<o},distTo:a=>{let o=s.airportById(a);return Math.hypot(o.x-n.pos.x,o.z-n.pos.z)}};e.check(r)&&(this.game.audio.chime(),this.next())}};var Tp=new ee,Ap=new Oe,Rp=new _n,Dv=new C,ts=new Rt,lc={},Cp=new ee().makeScale(0,0,0),Nv=new Rt("#77736e"),Fv=new Rt("#1c1a19"),Uv=[[0,new Rt("#fffbe0")],[.12,new Rt("#ffd34a")],[.35,new Rt("#ff8a1e")],[.6,new Rt("#d0401a")],[.8,new Rt("#5a2a1e")],[1,new Rt("#2e2a28")]],Ov=[[0,new Rt("#fff1a0")],[.3,new Rt("#ffb02e")],[.7,new Rt("#f0561c")],[1,new Rt("#a8301a")]];function Pp(i,t,e){for(let n=1;n<i.length;n++)if(t<=i[n][0]){let[s,r]=i[n-1],[a,o]=i[n];return e.copy(r).lerp(o,(t-s)/(a-s))}return e.copy(i[i.length-1][1])}var ie=(i,t)=>i+Math.random()*(t-i);function ws(i){let t=Math.random()*2-1,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t*t);return i.set(n*Math.cos(e),t,n*Math.sin(e))}var yr=class{constructor(t,e,n,s){this.mesh=new Xi(e,n,s),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Sh),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.items=[];for(let r=0;r<s;r++)this.items.push({alive:!1,p:new C,v:new C,rot:new C,spin:new C,dim:new C(1,1,1),color:new Rt,age:0,life:1,size:1,rest:!1,burn:0}),this.mesh.setMatrixAt(r,Cp),this.mesh.setColorAt(r,ts.set("#ffffff"));this.next=0,t.add(this.mesh)}spawn(){let t=this.items.length;for(let n=0;n<t;n++){let s=(this.next+n)%t;if(!this.items[s].alive)return this.next=(s+1)%t,this.reset(this.items[s])}let e=this.items[this.next];return this.next=(this.next+1)%t,this.reset(e)}reset(t){return t.alive=!0,t.age=0,t.rest=!1,t.burn=0,t.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),t.spin.set(ie(-2,2),ie(-2,2),ie(-2,2)),t}write(t,e,n,s,r,a){Rp.set(e.rot.x,e.rot.y,e.rot.z),Ap.setFromEuler(Rp),Tp.compose(e.p,Ap,Dv.set(n,s,r)),this.mesh.setMatrixAt(t,Tp),a&&this.mesh.setColorAt(t,a)}hide(t){this.mesh.setMatrixAt(t,Cp)}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.items.forEach((t,e)=>{t.alive=!1,this.hide(e)}),this.flush()}},cc=class{constructor(t,e){this.world=e,this.group=new bt,t.add(this.group);let n=new Wn(1,0);this.fire=new yr(this.group,n,new Ve({color:"#ffffff",side:He}),140),this.flames=new yr(this.group,n,new Ve({color:"#ffffff"}),160),this.smoke=new yr(this.group,n,new de({color:"#ffffff",flatShading:!0}),240),this.debris=new yr(this.group,new xe(1,1,1),new de({color:"#ffffff",flatShading:!0}),44),this.debris.mesh.castShadow=!0,this.light=new ua("#ff9a3c",0,0,2),this.group.add(this.light),this.origin=new C,this.active=!1,this.t=0,this.water=!1,this._flameAcc=0,this._smokeAcc=0}groundY(t,e){return this.world.groundAt(t,e,lc).h}start(t,e){this.clear(),this.active=!0,this.t=0;let n=this.groundY(t.x,t.z);this.water=lc.type==="water",this.origin.set(t.x,Math.max(t.y,n+.8),t.z),this.light.position.copy(this.origin).y+=3;let s=e.clone().multiplyScalar(.18);s.y=Math.max(0,s.y);let r=new C;for(let c=0;c<12;c++){let l=this.fire.spawn();l.p.copy(this.origin).addScaledVector(ws(r),1.2),l.v.copy(ws(r)).multiplyScalar(ie(3,8)).add(s),l.size=ie(2.2,3.6),l.life=ie(.35,.7)}let a=this.water?50:110;for(let c=0;c<a;c++){let l=this.fire.spawn();l.p.copy(this.origin).addScaledVector(ws(r),ie(.5,2.5)),ws(r),r.y=Math.abs(r.y)*.8+.25,l.v.copy(r.normalize()).multiplyScalar(ie(6,28)).add(s),l.size=ie(.8,2.3),l.life=ie(.9,2.2)}let o=["#f2f2f0","#f2f2f0","#f2f2f0","#2e5fa8","#9aa0a6","#3a3d42"];for(let c=0;c<40;c++){let l=this.debris.spawn();l.p.copy(this.origin).addScaledVector(ws(r),1),ws(r),r.y=Math.abs(r.y)*1.2+.35;let h=c<6||this.water&&c<12;l.v.copy(r.normalize()).multiplyScalar(this.water&&h?ie(3,9):ie(6,26)).add(s),l.dim.set(ie(.15,.6),ie(.04,.25),ie(.2,.9)).multiplyScalar(h?2.4:1),l.spin.multiplyScalar(ie(2,6)),l.color.set(o[c%o.length]),l.burn=Math.random()<.6?ie(2,6):0,l.base=l.color.clone()}if(this.water)for(let c=0;c<70;c++){let l=this.smoke.spawn();l.p.copy(this.origin).addScaledVector(ws(r),1.5),l.p.y=this.origin.y,l.v.set(ie(-5,5),ie(10,24),ie(-5,5)).add(s),l.size=ie(.8,1.8),l.life=ie(1.4,2.6),l.color.set("#f4f8fb"),l.kind="spray"}}update(t){if(!this.active)return;this.t+=t;let e=this.t,n=new C,s=this.water?0:Math.max(.25,1-e/40),r=2600*Math.exp(-e*4);if(this.light.intensity=r+(e>.3?220*s*(.75+.25*Math.sin(e*23)*Math.sin(e*7.3)):0),this.fire.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){if(l.alive=!1,this.fire.hide(h),!this.water&&Math.random()<.35){let y=this.smoke.spawn();y.p.copy(l.p),y.v.set(ie(-1,1),ie(2,4),ie(-1,1)),y.size=l.size*.4,y.life=ie(3,6),y.color.set("#4a4542"),y.kind="smoke"}return}l.v.multiplyScalar(Math.max(0,1-2.6*t)),l.v.y+=5*t,l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t*.3);let d=.45+1.4*(1-(1-Math.min(1,u*2.5))**2),f=u>.75?Math.max(0,(1-u)/.25):1,p=l.size*d*(.35+.65*f);this.fire.write(h,l,p,p*.9,p,Pp(Uv,u,ts))}),!this.water&&e>.25)for(this._flameAcc+=t*40*s;this._flameAcc>=1;){this._flameAcc-=1;let l=this.flames.spawn(),h=Math.random()<.3?this.debris.items[Math.floor(Math.random()*12)]:null;h&&h.alive&&h.rest?l.p.copy(h.p):l.p.copy(this.origin).add(n.set(ie(-2.5,2.5),0,ie(-2.5,2.5))),l.p.y=Math.max(l.p.y,this.groundY(l.p.x,l.p.z))+ie(0,.6),l.v.set(ie(-.6,.6),ie(2,4.5),ie(-.6,.6)),l.size=ie(.8,2)*(h?.5:1),l.life=ie(.5,1.2)}if(this.flames.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){l.alive=!1,this.flames.hide(h);return}l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t);let d=l.size*Math.sin(Math.PI*Math.min(1,u*1.15+.08));this.flames.write(h,l,d*.8,d*1.5,d*.8,Pp(Ov,u,ts))}),!this.water&&e>.4)for(this._smokeAcc+=t*9*Math.max(.4,s);this._smokeAcc>=1;){this._smokeAcc-=1;let l=this.smoke.spawn();l.p.copy(this.origin).add(n.set(ie(-1.5,1.5),ie(.5,2),ie(-1.5,1.5))),l.v.set(ie(-.5,.5),ie(3,5),ie(-.5,.5)),l.size=ie(.7,1.3),l.life=ie(7,11),l.color.set(Math.random()<.5?"#383634":"#4a4643"),l.kind="smoke"}let a=this.world.wind,o=Math.sin((a.fromDeg+180)*Math.PI/180)*(a.speed+1.2),c=-Math.cos((a.fromDeg+180)*Math.PI/180)*(a.speed+1.2);this.smoke.items.forEach((l,h)=>{if(!l.alive)return;l.age+=t;let u=l.age/l.life;if(u>=1){l.alive=!1,this.smoke.hide(h);return}if(l.kind==="spray"){l.v.y-=9.81*t,l.p.addScaledVector(l.v,t);let _=l.size*(1+u)*(u>.6?(1-u)/.4:1);this.smoke.write(h,l,_,_,_,l.color);return}let d=Math.min(1,l.age/3);l.p.x+=(l.v.x+o*d)*t,l.p.z+=(l.v.z+c*d)*t,l.p.y+=l.v.y*t,l.v.multiplyScalar(Math.max(0,1-.15*t)),l.rot.addScaledVector(l.spin,t*.15);let f=1+u*3.2,p=u>.8?(1-u)/.2:Math.min(1,l.age*3),y=l.size*f*p;ts.copy(l.color).lerp(Nv,u*.8),this.smoke.write(h,l,y,y*.85,y,ts)}),this.debris.items.forEach((l,h)=>{if(l.alive){if(l.age+=t,!l.rest){l.v.y-=9.81*t,l.v.multiplyScalar(Math.max(0,1-.08*t)),l.p.addScaledVector(l.v,t),l.rot.addScaledVector(l.spin,t);let u=this.groundY(l.p.x,l.p.z)+l.dim.y*.5;if(l.p.y<u){if(l.p.y=u,lc.type==="water"){if(h>=12){l.alive=!1,this.debris.hide(h);return}l.rest=!0,l.burn=0,l.rot.x=0,l.rot.z=0,l.p.y=lc.h+l.dim.y*.3}l.v.y=Math.abs(l.v.y)*.3,l.v.x*=.5,l.v.z*=.5,l.spin.multiplyScalar(.5),l.v.lengthSq()<1.5&&(l.rest=!0,l.rot.x=0,l.rot.z=0)}}if(l.burn>0){let u=Math.min(1,l.age/l.burn);ts.copy(l.base).lerp(Fv,u)}else ts.copy(l.color);this.debris.write(h,l,l.dim.x,l.dim.y,l.dim.z,ts)}}),this.fire.flush(),this.flames.flush(),this.smoke.flush(),this.debris.flush()}clear(){this.active=!1,this.light.intensity=0,this._flameAcc=this._smokeAcc=0;for(let t of[this.fire,this.flames,this.smoke,this.debris])t.clear()}};var Bv=`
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
  </div>`,hc=class{constructor(){this.el=document.createElement("div"),this.el.id="hud",this.el.className="hidden",this.el.innerHTML=Bv,document.body.appendChild(this.el),this.k={};for(let t of this.el.querySelectorAll("[data-k]"))this.k[t.dataset.k]=t;this.visible=!1,this.acc=0,this.cache={}}show(t){t!==this.visible&&(this.visible=t,this.el.classList.toggle("hidden",!t),this.acc=1)}set(t,e,n="textContent"){let s=t+n;this.cache[s]!==e&&(this.cache[s]=e,this.k[t][n]=e)}update(t,e,n){if(!this.visible||(this.acc+=t,this.acc<1/15))return;this.acc=0;let s=e.fm,r=s.state,a=s.spec,o=s.controls,c=a.engine.type==="jet";this.set("ias",String(Math.max(0,Math.round(r.iasKt||0)))),this.set("alt",Math.round(r.altFt||0).toLocaleString("de-DE")),this.set("hdg",String(Math.round(r.hdg||0)%360).padStart(3,"0"));let l=Math.round((r.vsFpm||0)/10)*10;this.set("vs",`${l>0?"\u25B2":l<0?"\u25BC":"\u25CF"} ${Math.abs(l).toLocaleString("de-DE")} ft/min`),this.set("agl",!r.onGround&&r.aglFt<2500?`Boden ${Math.round(r.aglFt)} ft`:""),this.set("mach",c?`Mach ${(r.mach||0).toFixed(2)}`:`${Math.round(s.rpm)} U/min`),this.set("gload",`${(r.gLoad||1).toFixed(1)} g \xB7 \u03B1 ${Math.round((r.alpha||0)*57.3)}\xB0`);let h=Math.round(o.throttle*100);this.set("thr",`${h} %`),this.k.thrBar.style.width=`${h}%`,this.k.thrBar.classList.toggle("ab",c&&s.ab>.05),this.set("eng",s.engineRunning?c&&s.ab>.05?"NACHBRENNER":"":"MOTOR AUS"),this.set("flaps",a.flaps.none?"\u2013":a.flaps.labels[s.flapIndex]+(s.flapsMoving?" \u2026":"")),this.set("gear",a.gear.retractable?s.gearPos>.99?"AUSGEFAHREN":s.gearPos<.01?"eingefahren":"f\xE4hrt \u2026":"fest");let u=s.fuel.left+s.fuel.right;this.set("fuel",`${Math.round(u/a.fuel.capacity*100)} %`);let d=[];s.maneuver&&d.push('<span class="hud-badge man">MAN\xD6VER</span>'),s.assist||d.push('<span class="hud-badge">FLUGHILFE AUS</span>'),this.set("badges",d.join(""),"innerHTML");let f=[];o.parkingBrake?f.push('<span class="hud-badge">PARKBREMSE</span>'):o.brake>0&&f.push('<span class="hud-badge">BREMSE</span>'),this.set("badges2",f.join(""),"innerHTML");let p="";!r.onGround&&r.vsFpm<-1e3&&r.aglFt<3e3&&r.aglFt/(-r.vsFpm/60)<6?p="PULL UP":r.stall&&!s.maneuver?p="STALL":a.gear.retractable&&!r.onGround&&s.gearPos<.99&&r.aglFt<1e3&&r.vsFpm<-200&&r.iasKt<200?p="FAHRWERK!":!s.engineRunning&&!s.crashed?p="MOTOR AUS":u<a.fuel.capacity*.1&&(p="WENIG SPRIT"),this.set("warn",p),this.k.warn.classList.toggle("on",!!p);let y=e.panel.efb,_=y&&y.flash&&y.flash.until>performance.now()?y.flash:null;if(this.set("flash",_?_.text:""),this.k.flash.classList.toggle("on",!!_),y){let m=y.page;this.set("efbHead",m.header||""),this.set("efbTitle",m.title||""),this.set("efbBody",m.body||""),this.k.efbCard.classList.toggle("task",!!n)}}};var uc=[{id:"c172",name:"Cessna 172 Skyhawk",spec:yp,available:!0,info:"Schulflugzeug \xB7 festes Fahrwerk \xB7 124 kt"},{id:"cub",name:"Piper J-3 Cub",spec:Sp,available:!0,info:"Spornrad-Klassiker \xB7 65 PS \xB7 70 kt"},{id:"baron",name:"Beechcraft Baron 58",available:!1,info:"Zweimot \xB7 Einziehfahrwerk \xB7 bald verf\xFCgbar"},{id:"f22",name:"F-22 Raptor",spec:wp,available:!0,info:"Kampfjet \xB7 Nachbrenner \xB7 Schubvektor"}],Ip={low:{pixelRatio:.75,shadowSize:1024},medium:{pixelRatio:1.25,shadowSize:2048},high:{pixelRatio:2,shadowSize:4096}},dc=class{constructor(t,e){this.canvas=t,this.ui=e,this.renderer=new Nl({canvas:t,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=hn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ds,this.scene=new zr,this.camera=new un(Ye.fov,1,.03,6e4),this.menuCam=new un(55,1,1,6e4),this.input=new sc(t),this.audio=new rc,this.voice=new ac,this.state="loading",this.lastT=performance.now(),this.menuT=0,this.crashTimer=0,this.tutorial=null,this.flightCfg=null,this.ignoreUnlock=!1,window.addEventListener("resize",()=>this.resize()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.state==="flying"&&!this.ignoreUnlock&&this.pause(),this.ignoreUnlock=!1}),t.addEventListener("click",()=>{this.state==="flying"&&!this.input.locked&&this.input.requestLock()})}async load(t){let e=()=>new Promise(r=>setTimeout(r,16));t(.05,"Insel wird erzeugt \u2026"),await e(),this.world=new Vl(this.scene),t(.4,"Flugh\xE4fen & W\xE4lder \u2026"),await e();let n=bn("#ffffff",{vertexColors:!0}),s=r=>{let o=r()<.3?Ep(Math.floor(r()*4)):Mp(Math.floor(r()*4)),c=Gf(o,n);return c.castShadow=!0,c.receiveShadow=!0,c};this.world.buildDetails(s,_c[Ye.trees]??1),t(.7,"Karten & Instrumente \u2026"),await e(),this.mapImage=this.world.createMapImage(1024),this.player=null,this.setAircraft("c172"),this.player.model.visible=!1,this.explosion=new cc(this.scene,this.world),this.crashCam=null,this.hud=new hc,this.world.setEnvironment({time:"evening",clouds:"few",wind:"light"}),this.applySettings(),t(.95,"Shader werden vorbereitet \u2026"),await e(),this.resize(),this.renderer.compile(this.scene,this.menuCam),t(1,"Bereit"),this.state="menu",this.loop()}applySettings(){let t=Ip[Ye.quality]||Ip.medium;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatio)),this.world.sky.setShadows(!!Ye.shadows,t.shadowSize),this.renderer.shadowMap.enabled=!!Ye.shadows,this.renderer.shadowMap.needsUpdate=!0,this.scene.traverse(e=>{e.material&&!Array.isArray(e.material)&&(e.material.needsUpdate=!0)}),this.camera.fov=Ye.fov,this.camera.updateProjectionMatrix(),this.audio.setVolume(Ye.volume),this.voice.enabled=!!Ye.voice,this.player&&(this.player.fm.assist=Ye.assist!==!1),this.resize()}rebuildTrees(){this.world.scenery.buildTrees(_c[Ye.trees]??1)}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1);for(let n of[this.camera,this.menuCam])n.aspect=t/e,n.updateProjectionMatrix()}startPosition(t,e){let n=this.world.wind,s=t.length,r=!1;n.speed>0&&(e==="runway"||e==="final"||e==="air")&&(r=Math.cos(tn.degToRad(n.fromDeg-t.heading))<-.1);let a=r?-1:1,o=(t.heading+(r?180:0))%360,c=new C;switch(e){case"apron":{let l=t.apron.s1-35,h=(t.apron.t0+t.apron.t1)/2-t.side*10;return t.toWorld(l,h,c),{x:c.x,z:c.z,headingDeg:(t.heading-90*t.side+360)%360,onGround:!0}}case"air":{let l=this.player.spec.starts?.air||{speed:50,throttle:.62,agl:490};return t.toWorld(a*(-s/2-4500),0,c),{x:c.x,z:c.z,y:t.elev+l.agl,headingDeg:o,onGround:!1,speed:l.speed,throttle:l.throttle,pitchDeg:0,gearUp:!!l.gearUp}}case"final":{let l=this.player.spec.starts?.final||{speed:36,throttle:.3,flapIndex:1,dist:2600},h=l.dist;return t.toWorld(a*(-s/2-h),0,c),{x:c.x,z:c.z,y:t.elev+h*Math.tan(tn.degToRad(3))+18,headingDeg:o,onGround:!1,speed:l.speed,throttle:l.throttle,flapIndex:l.flapIndex,pitchDeg:-3}}default:return t.toWorld(a*(-s/2+28),0,c),{x:c.x,z:c.z,headingDeg:o,onGround:!0}}}setAircraft(t){let e=uc.find(n=>n.id===t&&n.available)||uc[0];this.player&&this.player.spec===e.spec||(this.player&&(this.camera.parent&&this.camera.parent.remove(this.camera),this.player.dispose(this.scene)),this.player=new nc(this.scene,this.world,e.spec,this.mapImage),this.player.head.add(this.camera),this.camera.position.set(0,0,0),this.camera.quaternion.identity(),this.player.fm.assist=Ye.assist!==!1,this.player.setView(this.viewMode||"cockpit"),this.player.fm.maneuver=!!this.maneuverMode)}startFlight(t){this.setAircraft(t.aircraft||"c172"),this.flightCfg=t,this.audio.init(),this.world.setEnvironment({time:t.time,clouds:t.clouds,wind:t.wind});let e=this.world.airportById(t.airport);this.startAirport=e;let n=this.startPosition(e,t.start),s=this.player.fm;if(s.reset(n),(t.parkingBrake||t.start==="apron")&&(s.controls.parkingBrake=!0),this.endCrashCam(),this.player.model.visible=!0,this.player.resetView(),this.player.acc=0,this.player.shake=0,this.player.input={elevator:0,aileron:0,rudder:0},this.player.panel.efb.flash=null,this.crashTimer=0,this.tutorial=null,this.voice.stop(),t.lesson){let r=Fa.find(a=>a.id===t.lesson);this.tutorial=new oc(r,this)}else this.freeflightPage(!0);this.input.reset(),this.input.enabled=!0,this.state="flying",this.input.requestLock(),this.ui.onFlightStarted()}freeflightPage(t){let e=this.player.fm,n=this.world.nearestAirport(e.pos.x,e.pos.z),s=n.airport,r=Math.atan2(s.x-e.pos.x,-(s.z-e.pos.z))*180/Math.PI;r<0&&(r+=360);let a=this.world.wind,o=a.speed>0?`Wind ${String(Math.round(a.fromDeg)).padStart(3,"0")}\xB0 / ${Math.round(a.speed*1.944)} kt`:"Wind ruhig";this.player.panel.efb.setPage({header:`FREEFLIGHT \xB7 ${this.player.spec.short||(this.player.spec.id==="cub"?"J-3 CUB":"C172")}`,progress:"",title:n.dist<2500?`${s.name} (${s.id})`:`N\xE4chster Platz: ${s.name}`,body:`${(n.dist/1852).toFixed(1)} NM \xB7 Kurs ${String(Math.round(r)%360).padStart(3,"0")}\xB0 \xB7 Piste ${s.numberA}/${s.numberB}
${o} \xB7 Platzh\xF6he ${Math.round(s.elev*3.281)} ft`,footer:e.maneuver?"MAN\xD6VERMODUS \xB7 M zum Ausschalten":this.player.spec.efbFooter||(this.player.spec.flaps.none?"B Bremse (vorsichtig!) \xB7 P Parkbremse \xB7 Q/E am Boden lenken":"F Klappen \xB7 B Bremse \xB7 P Parkbremse \xB7 \u2191\u2193 Trimm"),accent:"#3a8ee6"})}freeflightPageSafe(){this.tutorial||this.freeflightPage(!1)}restart(){this.flightCfg&&(this.ui.hideOverlays(),this.startFlight(this.flightCfg))}pause(){this.state==="flying"&&(this.state="paused",this.input.enabled=!1,document.pointerLockElement&&(this.ignoreUnlock=!0,this.input.releaseLock()),this.audio.mute(!0),window.speechSynthesis&&window.speechSynthesis.pause(),this.ui.onPause())}resume(){this.state==="paused"&&(this.state="flying",this.input.reset(),this.input.enabled=!0,this.lastT=performance.now(),window.speechSynthesis&&window.speechSynthesis.resume(),this.input.requestLock())}toMenu(){this.state="menu",this.input.enabled=!1,this.ignoreUnlock=!0,this.input.releaseLock(),this.audio.mute(!0),this.voice.stop(),this.endCrashCam(),this.player.model.visible=!1,this.world.setEnvironment({time:"evening",clouds:"few",wind:"light"})}startCrash(){let t=this.player,e=t.fm,n=this.camera;t.model.updateMatrixWorld(!0),this.explosion.start(e.pos,e.vel),this.scene.attach(n);let s=this.world.wind.fromDeg*Math.PI/180,r=new C(Math.sin(s),0,-Math.cos(s)),a=e.vel.clone().setY(0).negate(),o=new C().copy(r).applyAxisAngle(Le.DEFAULT_UP,.9),c=new C().copy(r).applyAxisAngle(Le.DEFAULT_UP,-.9),l=a.lengthSq()>1&&c.dot(a)>o.dot(a)?c:o;this.crashCam={t:0,from:n.position.clone(),fromQ:n.quaternion.clone(),target:this.explosion.origin.clone(),back:l,ang:0,hidden:!1,look:new Le,end:new C,g:{}};let h=document.getElementById("flash");h&&(h.classList.remove("go"),h.offsetWidth,h.classList.add("go"))}updateCrash(t){let e=this.crashCam;if(!e)return;e.t+=t,this.explosion.update(t),!e.hidden&&e.t>.12&&(this.player.model.visible=!1,e.hidden=!0);let n=this.camera,s=ii(.15,1.9,e.t);e.ang+=t*.035*s,e.end.copy(e.back).applyAxisAngle(Le.DEFAULT_UP,e.ang).multiplyScalar(32).add(e.target),e.end.y+=12,e.end.y=Math.max(e.end.y,this.world.groundAt(e.end.x,e.end.z,e.g).h+4),n.position.copy(e.from).lerp(e.end,s),e.look.position.copy(n.position),e.look.lookAt(e.target.x,e.target.y+2.5,e.target.z),e.look.rotateY(Math.PI),n.quaternion.copy(e.fromQ).slerp(e.look.quaternion,s);let r=Math.max(0,1-e.t/1.6)**2*.5;r>0&&n.position.add(new C(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(r))}endCrashCam(){this.crashCam=null,this.explosion&&this.explosion.clear(),this.camera.parent!==this.player.head&&this.player.head.add(this.camera),this.camera.position.set(0,0,0),this.camera.quaternion.identity()}handleKeys(){let t=this.player.fm,e=this.player.panel.efb;for(let n of this.input.takePresses())switch(n){case"KeyF":{if(this.player.spec.flaps.none){e.showFlash("Keine Klappen an diesem Flugzeug",2.5,"#ffb3a8");break}let s=t.cycleFlaps(1);this.audio.click(),e.showFlash(`Klappen: ${this.player.spec.flaps.labels[s]}`,2);break}case"KeyG":this.player.spec.gear.retractable?t.state.onGround&&t.gearDown?e.showFlash("Fahrwerk gesperrt: Flugzeug steht am Boden",2.5,"#ffb3a8"):(t.gearDown=!t.gearDown,this.audio.click(),e.showFlash(t.gearDown?"Fahrwerk wird ausgefahren":"Fahrwerk wird eingefahren",2)):e.showFlash("Festes Fahrwerk \u2013 nicht einziehbar",2.5,"#ffb3a8");break;case"KeyP":t.controls.parkingBrake=!t.controls.parkingBrake,this.audio.click(),e.showFlash(t.controls.parkingBrake?"Parkbremse gesetzt":"Parkbremse gel\xF6st",2);break;case"KeyV":this.player.resetView();break;case"KeyM":this.maneuverMode=t.maneuver=!t.maneuver,this.audio.click(),e.showFlash(t.maneuver?"Man\xF6vermodus AN \u2013 Begrenzer aus":"Man\xF6vermodus AUS",3,t.maneuver?"#ffcf5a":void 0),this.freeflightPageSafe();break;case"KeyK":this.viewMode=this.player.view==="chase"?"cockpit":"chase",this.player.setView(this.viewMode),this.audio.click();break;case"KeyR":t.crashed&&this.restart();break;case"Escape":this.pause();break;default:break}}handleEvents(){let t=this.player.fm;for(let e of t.events)if(e.type==="touch"){let n=Math.round(-e.vs*196.85),s=Math.min(1,Math.max(0,n/700));if(this.audio.touchdown(s),this.player.shake=Math.max(this.player.shake,s*.6),t._airborneTime>5){let r="Harte Landung!",a="#ffb3a8";n<120?(r="Butterweich!",a="#9ff0b5"):n<300?(r="Gute Landung",a="#9ff0b5"):n<550&&(r="Etwas hart",a="#ffe38a"),this.player.panel.efb.showFlash(`${r}  ${n} ft/min`,5,a),t._airborneTime=0}}else e.type==="scrape"?this.audio.scrape():e.type==="crash"&&(this.audio.crash(),this.audio.explosion(),this.player.shake=1.2,this.crashTimer=4.2,this.startCrash(),this.voice.stop());t.events.length=0}loop(){requestAnimationFrame(()=>this.loop());let t=performance.now(),e=Math.min(.05,Math.max(0,(t-this.lastT)/1e3));this.lastT=t;let n=this.camera;if(this.state==="flying"||this.state==="paused"){let s=this.player;this.state==="flying"&&(this.handleKeys(),s.fm.crashed||s.handleInput(this.input,e,Ye),s.stepPhysics(e),this.handleEvents(),this.tutorial?this.tutorial.update(e):Math.floor(this.world.time)!==Math.floor(this.world.time-e)&&this.freeflightPage(!1),this.crashTimer>0&&(this.crashTimer-=e,this.crashTimer<=0&&(this.state="paused",this.input.enabled=!1,this.ignoreUnlock=!0,this.input.releaseLock(),this.audio.mute(!0),this.ui.onCrash(s.fm.crashReason))),this.world.update(e),this.audio.update(s.fm)),this.crashCam&&this.updateCrash(e);let r=this.state==="flying"&&(this.input.rightDown||this.input.key("KeyC"));s.updateVisuals(this.state==="flying"?e:0,this.camera,this.state==="flying"?this.input:null,Ye,r,!this.crashCam),this.world.sky.update(this.camera,s.fm.pos),this.hud.show(this.state==="flying"&&s.view==="chase"&&!this.crashCam&&!s.fm.crashed),this.hud.update(e,s,!!this.tutorial)}else if(this.state==="menu"){this.hud.show(!1),n=this.menuCam,this.menuT+=e;let s=this.menuT*.018+2.2,r=7200,a=1e3,o=1500;this.menuCam.position.set(a+Math.cos(s)*r,620+Math.sin(this.menuT*.05)*80,o+Math.sin(s)*r);let c=s+.65;this.menuCam.lookAt(a+Math.cos(c)*r*.45,180,o+Math.sin(c)*r*.45),this.world.update(e),this.world.sky.update(this.menuCam,this.menuCam.position)}this.renderer.render(this.scene,n)}};var Te=(i,t=document)=>t.querySelector(i),ai=(i,t=document)=>[...t.querySelectorAll(i)],kv=[["W / S","Nase runter / hoch"],["A / D","Rollen links / rechts"],["Q / E","Seitenruder links / rechts"],["Leertaste / Shift","Mehr / weniger Schub (Jet: \xFCber 85 % Nachbrenner)"],["F","Klappen: Fliegen \u2192 Abheben \u2192 Landen"],["G","Fahrwerk ein- / ausfahren (F-22)"],["B (halten)","Radbremse"],["P","Parkbremse"],["Pfeil \u2191 / \u2193","Trimmung Nase runter / hoch"],["Maus","Umschauen (Klick ins Bild f\xE4ngt die Maus)"],["Rechte Maustaste / C","Zoom (Instrumente ablesen)"],["Mausrad","Stufenloser Zoom"],["K","Kamera: Cockpit / Au\xDFenansicht"],["M","Man\xF6vermodus: freie Steuerung ohne Begrenzer"],["V","Blick zentrieren"],["Esc","Pause / Men\xFC"],["iPad: wischen","Umschauen"],["iPad: 2 Finger spreizen","Zoom"],["iPad: Doppeltipp / 3 Finger","Blick zentrieren / Pause"]],fc=class{constructor(){this.game=null,this.free={aircraft:"c172",airport:"SFI",start:"runway",time:"noon",clouds:"few",wind:"calm"},this.returnTo="main",this.build()}attach(t){this.game=t}build(){Te("#aircraft-list").innerHTML=uc.map(e=>`
      <button class="card ${e.available?"":"locked"} ${e.id===this.free.aircraft?"selected":""}" data-aircraft="${e.id}" ${e.available?"":"disabled"}>
        <div class="card-icon">${zv(e.id)}</div>
        <div class="card-title">${e.name}</div>
        <div class="card-sub">${e.info}</div>
        ${e.available?"":'<em class="badge">BALD</em>'}
      </button>`).join(""),Te("#airport-list").innerHTML=Qh.map(e=>`
      <button class="row ${e.id===this.free.airport?"selected":""}" data-airport="${e.id}">
        <b>${e.id}</b><span>${e.name}</span><small>${e.length} m \xB7 ${e.surface==="grass"?"Gras":"Asphalt"}</small>
      </button>`).join(""),Te("#lesson-list").innerHTML=Fa.map((e,n)=>`
      <button class="lesson" data-lesson="${e.id}">
        <div class="lesson-num">${n+1}</div>
        <div><div class="card-title">${e.title.split(": ")[1]}</div><div class="card-sub">${e.desc}</div></div>
        <div class="go">Start \u203A</div>
      </button>`).join("");let t=kv.map(([e,n])=>`<div class="key"><kbd>${e}</kbd><span>${n}</span></div>`).join("");ai(".controls-ref").forEach(e=>{e.innerHTML=t}),ai("[data-go]").forEach(e=>e.addEventListener("click",()=>this.show(e.dataset.go))),ai("[data-back]").forEach(e=>e.addEventListener("click",()=>this.show(this.returnTo==="pause"&&e.closest("#scr-settings")?"pause":"main"))),ai("[data-aircraft]").forEach(e=>e.addEventListener("click",()=>this.pick("aircraft",e))),ai("[data-airport]").forEach(e=>e.addEventListener("click",()=>this.pick("airport",e))),ai(".seg").forEach(e=>{let n=e.dataset.key;ai("button",e).forEach(s=>{s.dataset.v===this.free[n]&&s.classList.add("selected"),s.addEventListener("click",()=>{ai("button",e).forEach(r=>r.classList.remove("selected")),s.classList.add("selected"),this.free[n]=s.dataset.v})})}),Te("#btn-fly").addEventListener("click",()=>this.game.startFlight({...this.free})),ai("[data-lesson]").forEach(e=>e.addEventListener("click",()=>{let n=Fa.find(s=>s.id===e.dataset.lesson);this.game.startFlight({airport:n.start.airport,start:n.start.start,parkingBrake:n.start.parkingBrake,time:"noon",clouds:"few",wind:"calm",lesson:n.id})})),Te("#btn-resume").addEventListener("click",()=>{this.hideOverlays(),this.game.resume()}),Te("#btn-restart").addEventListener("click",()=>this.game.restart()),Te("#btn-pause-settings").addEventListener("click",()=>{this.returnTo="pause",Te("#pause").classList.add("hidden"),this.show("settings")}),Te("#btn-pause-menu").addEventListener("click",()=>{this.hideOverlays(),this.game.toMenu(),this.show("main")}),Te("#btn-crash-restart").addEventListener("click",()=>this.game.restart()),Te("#btn-crash-menu").addEventListener("click",()=>{this.hideOverlays(),this.game.toMenu(),this.show("main")}),this.buildSettings()}pick(t,e){ai(`[data-${t}]`).forEach(n=>n.classList.remove("selected")),e.classList.add("selected"),this.free[t]=e.dataset[t]}buildSettings(){let t=(e,n,s=a=>a,r)=>{let a=Te(e);a.type==="checkbox"?a.checked=!!Ye[n]:a.value=Ye[n];let o=Te(`${e}-val`),c=()=>{o&&(o.textContent=a.type==="range"?n==="volume"?Math.round(a.value*100)+"%":n==="fov"?a.value+"\xB0":Number(a.value).toFixed(1):"")};c(),a.addEventListener("input",()=>{Ye[n]=a.type==="checkbox"?a.checked:s(a.value),c(),Cu(),this.game&&this.game.world&&(this.game.applySettings(),r&&r())})};t("#set-quality","quality"),t("#set-shadows","shadows"),t("#set-trees","trees",e=>e,()=>this.game.rebuildTrees()),t("#set-fov","fov",Number),t("#set-mouse","mouseSens",Number),t("#set-control","controlSens",Number),t("#set-invert","invertY"),t("#set-assist","assist"),t("#set-volume","volume",Number),t("#set-voice","voice")}show(t){if(Te("#menu").classList.remove("hidden"),ai("#menu .screen").forEach(e=>e.classList.add("hidden")),t==="pause"){Te("#menu").classList.add("hidden"),Te("#pause").classList.remove("hidden"),this.returnTo="main";return}t==="main"&&(this.returnTo="main"),Te(`#scr-${t}`).classList.remove("hidden"),Te("#menu").classList.toggle("dim",this.returnTo==="pause")}setLoading(t,e){Te("#load-bar").style.width=`${Math.round(t*100)}%`,Te("#load-text").textContent=e,t>=1&&setTimeout(()=>{Te("#loading").classList.add("gone"),(!this.game||this.game.state==="menu")&&this.show("main")},250)}onFlightStarted(){this.hideOverlays(),Te("#menu").classList.add("hidden")}onPause(){this.returnTo="main",Te("#pause").classList.remove("hidden")}onCrash(t){Te("#crash-reason").textContent=t||"Das Flugzeug ist abgest\xFCrzt.",setTimeout(()=>Te("#crash").classList.remove("hidden"),200)}hideOverlays(){Te("#pause").classList.add("hidden"),Te("#crash").classList.add("hidden"),Te("#fade").classList.remove("on"),Te("#menu").classList.add("hidden"),Te("#menu").classList.remove("dim")}};function zv(i){let t={c172:'<path d="M8 30h48M30 30l-4-14h8l-4 14M30 30v20M22 50h16" />',cub:'<path d="M10 28h44M32 28v22M24 50h16M32 14v14" />',baron:'<path d="M6 30h52M18 26v8M46 26v8M32 18v32M24 50h16" />',jet:'<path d="M32 8v44M12 36l20-10 20 10M24 52h16" />',f22:'<path d="M32 6l5 14 15 16v6l-15-3-2 9 7 5v4H22v-4l7-5-2-9-15 3v-6l15-16z" />'};return`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${t[i]||t.c172}</svg>`}Ru();var mu=new fc,Hv=document.getElementById("game"),pc;try{pc=new dc(Hv,mu)}catch(i){throw document.getElementById("load-text").textContent="WebGL wird von diesem Browser nicht unterst\xFCtzt.",i}mu.attach(pc);window.__game=pc;pc.load((i,t)=>mu.setLoading(i,t)).catch(i=>{console.error(i),document.getElementById("load-text").textContent="Fehler beim Laden: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
