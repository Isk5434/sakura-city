(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const To="184",Hh=0,pl=1,Vh=2,xr=1,Wh=2,dr=3,Xn=0,Kt=1,Lt=2,Cn=0,Yi=1,Ms=2,ml=3,gl=4,Xh=5,mi=100,qh=101,Yh=102,Zh=103,$h=104,Kh=200,Jh=201,jh=202,Qh=203,La=204,Da=205,eu=206,tu=207,nu=208,iu=209,ru=210,su=211,au=212,ou=213,lu=214,Ia=0,Ua=1,Na=2,Ki=3,Fa=4,Oa=5,Ba=6,za=7,Gc=0,cu=1,hu=2,gn=0,wo=1,Ao=2,Ro=3,Co=4,Po=5,Lo=6,Do=7,Hc=300,vi=301,Ji=302,zs=303,ks=304,Ls=306,Ss=1e3,Hn=1001,ka=1002,Dt=1003,uu=1004,Br=1005,kt=1006,Gs=1007,xi=1008,jt=1009,Vc=1010,Wc=1011,br=1012,Io=1013,xn=1014,wn=1015,Qt=1016,Uo=1017,No=1018,Er=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,hn=1023,Pn=1026,_i=1027,$c=1028,Fo=1029,Mi=1030,Oo=1031,Bo=1033,ps=33776,ms=33777,gs=33778,xs=33779,Ga=35840,Ha=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,Za=37488,$a=37489,ys=37490,Ka=37491,Ja=37808,ja=37809,Qa=37810,eo=37811,to=37812,no=37813,io=37814,ro=37815,so=37816,ao=37817,oo=37818,lo=37819,co=37820,ho=37821,uo=36492,fo=36494,po=36495,mo=36283,go=36284,bs=36285,xo=36286,fu=3200,Es=0,du=1,si="",Jt="srgb",Ts="srgb-linear",ws="linear",ct="srgb",Ri=7680,xl=519,pu=512,mu=513,gu=514,zo=515,xu=516,_u=517,ko=518,vu=519,_l=35044,vl="300 es",An=2e3,Tr=2001;function Mu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Su(){const n=wr("canvas");return n.style.display="block",n}const Ml={};function Sl(...n){const e="THREE."+n.shift();console.log(e,...n)}function Kc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Kc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Kc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _o(...n){const e=n.join(" ");e in Ml||(Ml[e]=!0,ze(...n))}function yu(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const bu={[Ia]:Ua,[Na]:Ba,[Fa]:za,[Ki]:Oa,[Ua]:Ia,[Ba]:Na,[za]:Fa,[Oa]:Ki};class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yl=1234567;const _r=Math.PI/180,Ar=180/Math.PI;function Ei(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Go(n,e){return(n%e+e)%e}function Eu(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Tu(n,e,t){return n!==e?(t-n)/(e-n):0}function vr(n,e,t){return(1-t)*n+t*e}function wu(n,e,t,i){return vr(n,e,1-Math.exp(-t*i))}function Au(n,e=1){return e-Math.abs(Go(n,e*2)-e)}function Ru(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lu(n,e){return n+Math.random()*(e-n)}function Du(n){return n*(.5-Math.random())}function Iu(n){n!==void 0&&(yl=n);let e=yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uu(n){return n*_r}function Nu(n){return n*Ar}function Fu(n){return(n&n-1)===0&&n!==0}function Ou(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zu(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),f=s((e-i)/2),h=a((e-i)/2),d=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*u,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Et={DEG2RAD:_r,RAD2DEG:Ar,generateUUID:Ei,clamp:tt,euclideanModulo:Go,mapLinear:Eu,inverseLerp:Tu,lerp:vr,damp:wu,pingpong:Au,smoothstep:Ru,smootherstep:Cu,randInt:Pu,randFloat:Lu,randFloatSpread:Du,seededRandom:Iu,degToRad:Uu,radToDeg:Nu,isPowerOfTwo:Fu,ceilPowerOfTwo:Ou,floorPowerOfTwo:Bu,setQuaternionFromProperEuler:zu,normalize:Zt,denormalize:Xi},tl=class tl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tl.prototype.isVector2=!0;let ce=tl;class Ln{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(f!==v||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*v;m<0&&(h=-h,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),_=Math.sin(y);p=Math.sin(p*y)/_,o=Math.sin(o*y)/_,l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+v*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+v*o;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-o*d,e[t+2]=c*g+u*d+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nl=class nl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hs.copy(this).projectOnVector(e),this.sub(Hs)}reflect(e){return this.sub(Hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nl.prototype.isVector3=!0;let U=nl;const Hs=new U,bl=new Ln,il=class il{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],y=r[1],_=r[4],S=r[7],R=r[2],b=r[5],A=r[8];return s[0]=a*v+o*y+l*R,s[3]=a*m+o*_+l*b,s[6]=a*p+o*S+l*A,s[1]=c*v+u*y+f*R,s[4]=c*m+u*_+f*b,s[7]=c*p+u*S+f*A,s[2]=h*v+d*y+g*R,s[5]=h*m+d*_+g*b,s[8]=h*p+d*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,g=t*f+i*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vs.makeScale(e,t)),this}rotate(e){return this.premultiply(Vs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};il.prototype.isMatrix3=!0;let Ye=il;const Vs=new Ye,El=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){const n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=Vn(r.r),r.g=Vn(r.g),r.b=Vn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _o("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _o("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:e,whitePoint:i,transfer:ws,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}const nt=ku();function Vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class Gu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ci===void 0&&(Ci=wr("canvas")),Ci.width=e.width,Ci.height=e.height;const r=Ci.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ci}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vn(t[i]/255)*255):t[i]=Vn(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hu=0;class Ho{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ws(r[a].image)):s.push(Ws(r[a]))}else s=Ws(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ws(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let Vu=0;const Xs=new U;class Gt extends bi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=Hn,r=Hn,s=kt,a=xi,o=hn,l=jt,c=Gt.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ei(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xs).x}get height(){return this.source.getSize(Xs).y}get depth(){return this.source.getSize(Xs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Hc;Gt.DEFAULT_ANISOTROPY=1;const rl=class rl{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,S=(d+1)/2,R=(p+1)/2,b=(u+h)/4,A=(f+v)/4,x=(g+m)/4;return _>S&&_>R?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=b/i,s=A/i):S>R?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=x/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=A/s,r=x/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rl.prototype.isVector4=!0;let St=rl;class Wu extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Gt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends Wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Jc extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ps=class Ps{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,g,v,m)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ps().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Pi.setFromMatrixColumn(e,0).length(),s=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*u,d=a*f,g=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,g=c*u,v=c*f;t[0]=h+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,g=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,g=o*u,v=o*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qu,e,Yu)}lookAt(e,t,i){const r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Jn.crossVectors(i,tn),Jn.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Jn.crossVectors(i,tn)),Jn.normalize(),zr.crossVectors(tn,Jn),r[0]=Jn.x,r[4]=zr.x,r[8]=tn.x,r[1]=Jn.y,r[5]=zr.y,r[9]=tn.y,r[2]=Jn.z,r[6]=zr.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],_=i[7],S=i[11],R=i[15],b=r[0],A=r[4],x=r[8],T=r[12],D=r[1],P=r[5],O=r[9],W=r[13],I=r[2],C=r[6],F=r[10],z=r[14],ee=r[3],ne=r[7],me=r[11],Me=r[15];return s[0]=a*b+o*D+l*I+c*ee,s[4]=a*A+o*P+l*C+c*ne,s[8]=a*x+o*O+l*F+c*me,s[12]=a*T+o*W+l*z+c*Me,s[1]=u*b+f*D+h*I+d*ee,s[5]=u*A+f*P+h*C+d*ne,s[9]=u*x+f*O+h*F+d*me,s[13]=u*T+f*W+h*z+d*Me,s[2]=g*b+v*D+m*I+p*ee,s[6]=g*A+v*P+m*C+p*ne,s[10]=g*x+v*O+m*F+p*me,s[14]=g*T+v*W+m*z+p*Me,s[3]=y*b+_*D+S*I+R*ee,s[7]=y*A+_*P+S*C+R*ne,s[11]=y*x+_*O+S*F+R*me,s[15]=y*T+_*W+S*z+R*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*d-c*h,_=o*d-c*f,S=o*h-l*f,R=a*d-c*u,b=a*h-l*u,A=a*f-o*u;return t*(v*y-m*_+p*S)-i*(g*y-m*R+p*b)+r*(g*_-v*R+p*A)-s*(g*S-v*b+m*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*o-i*a,_=t*l-r*a,S=t*c-s*a,R=i*l-r*o,b=i*c-s*o,A=r*c-s*l,x=u*v-f*g,T=u*m-h*g,D=u*p-d*g,P=f*m-h*v,O=f*p-d*v,W=h*p-d*m,I=y*W-_*O+S*P+R*D-b*T+A*x;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/I;return e[0]=(o*W-l*O+c*P)*C,e[1]=(r*O-i*W-s*P)*C,e[2]=(v*A-m*b+p*R)*C,e[3]=(h*b-f*A-d*R)*C,e[4]=(l*D-a*W-c*T)*C,e[5]=(t*W-r*D+s*T)*C,e[6]=(m*S-g*A-p*_)*C,e[7]=(u*A-h*S+d*_)*C,e[8]=(a*O-o*D+c*x)*C,e[9]=(i*D-t*O-s*x)*C,e[10]=(g*b-v*S+p*y)*C,e[11]=(f*S-u*b-d*y)*C,e[12]=(o*T-a*P-l*x)*C,e[13]=(t*P-i*T+r*x)*C,e[14]=(v*_-g*R-m*y)*C,e[15]=(u*R-f*_+h*y)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,g=s*f,v=a*u,m=a*f,p=o*f,y=l*c,_=l*u,S=l*f,R=i.x,b=i.y,A=i.z;return r[0]=(1-(v+p))*R,r[1]=(d+S)*R,r[2]=(g-_)*R,r[3]=0,r[4]=(d-S)*b,r[5]=(1-(h+p))*b,r[6]=(m+y)*b,r[7]=0,r[8]=(g+_)*A,r[9]=(m-y)*A,r[10]=(1-(h+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Pi.set(r[0],r[1],r[2]).length();const o=Pi.set(r[4],r[5],r[6]).length(),l=Pi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),un.copy(this);const c=1/a,u=1/o,f=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,t.setFromRotationMatrix(un),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=An,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===An)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Tr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=An,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===An)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Tr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ps.prototype.isMatrix4=!0;let pt=Ps;const Pi=new U,un=new pt,qu=new U(0,0,0),Yu=new U(1,1,1),Jn=new U,zr=new U,tn=new U,wl=new pt,Al=new Ln;class qn{constructor(e=0,t=0,i=0,r=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zu=0;const Rl=new U,Li=new Ln,Un=new pt,kr=new U,ar=new U,$u=new U,Ku=new Ln,Cl=new U(1,0,0),Pl=new U(0,1,0),Ll=new U(0,0,1),Dl={type:"added"},Ju={type:"removed"},Di={type:"childadded",child:null},qs={type:"childremoved",child:null};class Ht extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new U,t=new qn,i=new Ln,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ye}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Cl,e)}rotateY(e){return this.rotateOnAxis(Pl,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cl,e)}translateY(e){return this.translateOnAxis(Pl,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kr.copy(e):kr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ar,kr,this.up):Un.lookAt(kr,ar,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),Li.setFromRotationMatrix(Un),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dl),Di.child=e,this.dispatchEvent(Di),Di.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),qs.child=e,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dl),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,$u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ht.DEFAULT_UP=new U(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rn extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ju={type:"move"};class Ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Zs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Go(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Zs(a,s,e+1/3),this.g=Zs(a,s,e),this.b=Zs(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const i=Qc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return nt.workingToColorSpace(qt.copy(this),e),Math.round(tt(qt.r*255,0,255))*65536+Math.round(tt(qt.g*255,0,255))*256+Math.round(tt(qt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(qt.copy(this),t);const i=qt.r,r=qt.g,s=qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Jt){nt.workingToColorSpace(qt.copy(this),e);const t=qt.r,i=qt.g,r=qt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Gr);const i=vr(jn.h,Gr.h,t),r=vr(jn.s,Gr.s,t),s=vr(jn.l,Gr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Oe;Oe.NAMES=Qc;class Vo{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new Vo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qu extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fn=new U,Nn=new U,$s=new U,Fn=new U,Ii=new U,Ui=new U,Il=new U,Ks=new U,Js=new U,js=new U,Qs=new St,ea=new St,ta=new St;class mn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fn.subVectors(e,t),r.cross(fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fn.subVectors(r,t),Nn.subVectors(i,t),$s.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(Nn),l=fn.dot($s),c=Nn.dot(Nn),u=Nn.dot($s),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Qs.setScalar(0),ea.setScalar(0),ta.setScalar(0),Qs.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,i),ta.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qs,s.x),a.addScaledVector(ea,s.y),a.addScaledVector(ta,s.z),a}static isFrontFacing(e,t,i,r){return fn.subVectors(i,t),Nn.subVectors(e,t),fn.cross(Nn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),fn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return mn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ii.subVectors(r,i),Ui.subVectors(s,i),Ks.subVectors(e,i);const l=Ii.dot(Ks),c=Ui.dot(Ks);if(l<=0&&c<=0)return t.copy(i);Js.subVectors(e,r);const u=Ii.dot(Js),f=Ui.dot(Js);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ii,a);js.subVectors(e,s);const d=Ii.dot(js),g=Ui.dot(js);if(g>=0&&d<=g)return t.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ui,o);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Il.subVectors(s,r),o=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Il,o);const p=1/(m+v+h);return a=v*p,o=h*p,t.copy(i).addScaledVector(Ii,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Nr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Vr.subVectors(this.max,or),Ni.subVectors(e.a,or),Fi.subVectors(e.b,or),Oi.subVectors(e.c,or),Qn.subVectors(Fi,Ni),ei.subVectors(Oi,Fi),hi.subVectors(Ni,Oi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-hi.z,hi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,hi.z,0,-hi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-hi.y,hi.x,0];return!na(t,Ni,Fi,Oi,Vr)||(t=[1,0,0,0,1,0,0,0,1],!na(t,Ni,Fi,Oi,Vr))?!1:(Wr.crossVectors(Qn,ei),t=[Wr.x,Wr.y,Wr.z],na(t,Ni,Fi,Oi,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,Hr=new Nr,Ni=new U,Fi=new U,Oi=new U,Qn=new U,ei=new U,hi=new U,or=new U,Vr=new U,Wr=new U,ui=new U;function na(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ui.fromArray(n,s);const o=r.x*Math.abs(ui.x)+r.y*Math.abs(ui.y)+r.z*Math.abs(ui.z),l=e.dot(ui),c=t.dot(ui),u=i.dot(ui);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Rt=new U,Xr=new ce;let ef=0;class sn extends bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class eh extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class th extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const tf=new Nr,lr=new U,ia=new U;class Wo{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):tf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);const t=lr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(ia)),this.expandByPoint(lr.copy(e.center).sub(ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nf=0;const on=new pt,ra=new Ht,Bi=new U,nn=new Nr,cr=new Nr,Ot=new U;class Vt extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?th:eh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,i){return on.makeTranslation(e,t,i),this.applyMatrix4(on),this}scale(e,t,i){return on.makeScale(e,t,i),this.applyMatrix4(on),this}lookAt(e){return ra.lookAt(e),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(nn.min,cr.min),nn.expandByPoint(Ot),Ot.addVectors(nn.max,cr.max),nn.expandByPoint(Ot)):(nn.expandByPoint(cr.min),nn.expandByPoint(cr.max))}nn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ot.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ot));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ot.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),Ot.add(Bi)),r=Math.max(r,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new U,l[x]=new U;const c=new U,u=new U,f=new U,h=new ce,d=new ce,g=new ce,v=new U,m=new U;function p(x,T,D){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),h.fromBufferAttribute(s,x),d.fromBufferAttribute(s,T),g.fromBufferAttribute(s,D),u.sub(c),f.sub(c),d.sub(h),g.sub(h);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[x].add(v),o[T].add(v),o[D].add(v),l[x].add(m),l[T].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,T=y.length;x<T;++x){const D=y[x],P=D.start,O=D.count;for(let W=P,I=P+O;W<I;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const _=new U,S=new U,R=new U,b=new U;function A(x){R.fromBufferAttribute(r,x),b.copy(R);const T=o[x];_.copy(T),_.sub(R.multiplyScalar(R.dot(T))).normalize(),S.crossVectors(b,T);const P=S.dot(l[x])<0?-1:1;a.setXYZW(x,_.x,_.y,_.z,P)}for(let x=0,T=y.length;x<T;++x){const D=y[x],P=D.start,O=D.count;for(let W=P,I=P+O;W<I;W+=3)A(e.getX(W+0)),A(e.getX(W+1)),A(e.getX(W+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new sn(h,u,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let rf=0;class nr extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Yi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Bn=new U,sa=new U,qr=new U,ti=new U,aa=new U,Yr=new U,oa=new U;class sf{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sa.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(sa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=ti.dot(this.direction),l=-ti.dot(qr),c=ti.lengthSq(),u=Math.abs(1-a*a);let f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=s*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(sa).addScaledVector(qr,h),d}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const i=Bn.dot(this.direction),r=Bn.dot(Bn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,i,r,s){aa.subVectors(t,e),Yr.subVectors(i,e),oa.crossVectors(aa,Yr);let a=this.direction.dot(oa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,e);const l=o*this.direction.dot(Yr.crossVectors(ti,Yr));if(l<0)return null;const c=o*this.direction.dot(aa.cross(ti));if(c<0||l+c>a)return null;const u=-o*ti.dot(oa);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ir extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ul=new pt,fi=new sf,Zr=new Wo,Nl=new U,$r=new U,Kr=new U,Jr=new U,la=new U,jr=new U,Fl=new U,Qr=new U;class Bt extends Ht{constructor(e=new Vt,t=new ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(la.fromBufferAttribute(f,e),a?jr.addScaledVector(la,u):jr.addScaledVector(la.sub(t),u))}t.add(jr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!(Zr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Zr,Nl)===null||fi.origin.distanceToSquared(Nl)>(e.far-e.near)**2))&&(Ul.copy(s).invert(),fi.copy(e.ray).applyMatrix4(Ul),!(i.boundingBox!==null&&fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,R=_;S<R;S+=3){const b=o.getX(S),A=o.getX(S+1),x=o.getX(S+2);r=es(this,p,e,i,c,u,f,b,A,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);r=es(this,a,e,i,c,u,f,y,_,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,R=_;S<R;S+=3){const b=S,A=S+1,x=S+2;r=es(this,p,e,i,c,u,f,b,A,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,S=m+2;r=es(this,a,e,i,c,u,f,y,_,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function af(n,e,t,i,r,s,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Xn,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Qr);return c<t.near||c>t.far?null:{distance:c,point:Qr.clone(),object:n}}function es(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,$r),n.getVertexPosition(l,Kr),n.getVertexPosition(c,Jr);const u=af(n,e,t,i,$r,Kr,Jr,Fl);if(u){const f=new U;mn.getBarycoord(Fl,$r,Kr,Jr,f),r&&(u.uv=mn.getInterpolatedAttribute(r,o,l,c,f,new ce)),s&&(u.uv1=mn.getInterpolatedAttribute(s,o,l,c,f,new ce)),a&&(u.normal=mn.getInterpolatedAttribute(a,o,l,c,f,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new U,materialIndex:0};mn.getNormal($r,Kr,Jr,h.normal),u.face=h,u.barycoord=f}return u}class nh extends Gt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Dt,u=Dt,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ol extends sn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ca=new U,of=new U,lf=new Ye;class pi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ca.subVectors(i,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ca),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||lf.getNormalMatrix(e),r=this.coplanarPoint(ca).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Wo,cf=new ce(.5,.5),ts=new U;class Xo{constructor(e=new pi,t=new pi,i=new pi,r=new pi,s=new pi,a=new pi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],_=s[13],S=s[14],R=s[15];if(r[0].setComponents(c-a,d-u,p-g,R-y).normalize(),r[1].setComponents(c+a,d+u,p+g,R+y).normalize(),r[2].setComponents(c+o,d+f,p+v,R+_).normalize(),r[3].setComponents(c-o,d-f,p-v,R-_).normalize(),i)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,d-h,p-m,R-S).normalize();else if(r[4].setComponents(c-l,d-h,p-m,R-S).normalize(),t===An)r[5].setComponents(c+l,d+h,p+m,R+S).normalize();else if(t===Tr)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);const t=cf.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ts.x=r.normal.x>0?e.max.x:e.min.x,ts.y=r.normal.y>0?e.max.y:e.min.y,ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ts)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ih extends Gt{constructor(e=[],t=vi,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hf extends Gt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Si extends Gt{constructor(e,t,i=xn,r,s,a,o=Dt,l=Dt,c,u=Pn,f=1){if(u!==Pn&&u!==_i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class uf extends Si{constructor(e,t=xn,i=vi,r,s,a=Dt,o=Dt,l,c=Pn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class rh extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rr extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function g(v,m,p,y,_,S,R,b,A,x,T){const D=S/A,P=R/x,O=S/2,W=R/2,I=b/2,C=A+1,F=x+1;let z=0,ee=0;const ne=new U;for(let me=0;me<F;me++){const Me=me*P-W;for(let Pe=0;Pe<C;Pe++){const Ke=Pe*D-O;ne[v]=Ke*y,ne[m]=Me*_,ne[p]=I,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[p]=b>0?1:-1,u.push(ne.x,ne.y,ne.z),f.push(Pe/A),f.push(1-me/x),z+=1}}for(let me=0;me<x;me++)for(let Me=0;Me<A;Me++){const Pe=h+Me+C*me,Ke=h+Me+C*(me+1),rt=h+(Me+1)+C*(me+1),We=h+(Me+1)+C*me;l.push(Pe,Ke,We),l.push(Ke,rt,We),ee+=6}o.addGroup(d,ee,T),d+=ee,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Rr extends Vt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new U,u=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $i extends Vt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let g=0;const v=[],m=i/2;let p=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function y(){const S=new U,R=new U;let b=0;const A=(t-e)/i;for(let x=0;x<=s;x++){const T=[],D=x/s,P=D*(t-e)+e;for(let O=0;O<=r;O++){const W=O/r,I=W*l+o,C=Math.sin(I),F=Math.cos(I);R.x=P*C,R.y=-D*i+m,R.z=P*F,f.push(R.x,R.y,R.z),S.set(C,A,F).normalize(),h.push(S.x,S.y,S.z),d.push(W,1-D),T.push(g++)}v.push(T)}for(let x=0;x<r;x++)for(let T=0;T<s;T++){const D=v[T][x],P=v[T+1][x],O=v[T+1][x+1],W=v[T][x+1];(e>0||T!==0)&&(u.push(D,P,W),b+=3),(t>0||T!==s-1)&&(u.push(P,O,W),b+=3)}c.addGroup(p,b,0),p+=b}function _(S){const R=g,b=new ce,A=new U;let x=0;const T=S===!0?e:t,D=S===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,m*D,0),h.push(0,D,0),d.push(.5,.5),g++;const P=g;for(let O=0;O<=r;O++){const I=O/r*l+o,C=Math.cos(I),F=Math.sin(I);A.x=T*F,A.y=m*D,A.z=T*C,f.push(A.x,A.y,A.z),h.push(0,D,0),b.x=C*.5+.5,b.y=F*.5*D+.5,d.push(b.x,b.y),g++}for(let O=0;O<r;O++){const W=R+O,I=P+O;S===!0?u.push(I,I+1,W):u.push(I+1,I,W),x+=3}c.addGroup(p,x,S===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qo extends $i{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new qo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],a=[],o=new U,l=new pt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(tt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(tt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Yo extends Dn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ff extends Yo{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zo(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Bl=new U,zl=new U,ha=new Zo,ua=new Zo,fa=new Zo;class df extends Dn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(zl.subVectors(r[0],r[1]).add(r[0]),c=zl);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Bl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ha.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,v,m),ua.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,v,m),fa.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ha.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),ua.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),fa.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(ha.calc(l),ua.calc(l),fa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kl(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function pf(n,e){const t=1-n;return t*t*e}function mf(n,e){return 2*(1-n)*n*e}function gf(n,e){return n*n*e}function Mr(n,e,t,i){return pf(n,e)+mf(n,t)+gf(n,i)}function xf(n,e){const t=1-n;return t*t*t*e}function _f(n,e){const t=1-n;return 3*t*t*n*e}function vf(n,e){return 3*(1-n)*n*n*e}function Mf(n,e){return n*n*n*e}function Sr(n,e,t,i,r){return xf(n,e)+_f(n,t)+vf(n,i)+Mf(n,r)}class sh extends Dn{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Sr(e,r.x,s.x,a.x,o.x),Sr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sf extends Dn{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Sr(e,r.x,s.x,a.x,o.x),Sr(e,r.y,s.y,a.y,o.y),Sr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ah extends Dn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends Dn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oh extends Dn{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Mr(e,r.x,s.x,a.x),Mr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bf extends Dn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Mr(e,r.x,s.x,a.x),Mr(e,r.y,s.y,a.y),Mr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lh extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(kl(o,l.x,c.x,u.x,f.x),kl(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var vo=Object.freeze({__proto__:null,ArcCurve:ff,CatmullRomCurve3:df,CubicBezierCurve:sh,CubicBezierCurve3:Sf,EllipseCurve:Yo,LineCurve:ah,LineCurve3:yf,QuadraticBezierCurve:oh,QuadraticBezierCurve3:bf,SplineCurve:lh});class Ef extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new vo[r.type]().fromJSON(r))}return this}}class Gl extends Ef{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ah(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new oh(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new sh(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new lh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Yo(e,t,i,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ch extends Gl{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Gl().fromJSON(r))}return this}}function Tf(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=hh(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Pf(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let h=t;h<r;h+=t){const d=n[h],g=n[h+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Cr(s,a,t,o,l,c,0),a}function hh(n,e,t,i,r){let s;if(r===Gf(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Hl(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Hl(a/i|0,n[a],n[a+1],s);return s&&ji(s,s.next)&&(Lr(s),s=s.next),s}function yi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ji(t,t.next)||yt(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Nf(n,i,r,s);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Af(n,i,r,s):wf(n)){e.push(l.i,n.i,c.i),Lr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Rf(yi(n),e),Cr(n,e,t,i,r,s,2)):a===2&&Cf(n,e,t,i,r,s):Cr(yi(n),e,t,i,r,s,1);break}}}function wf(n){const e=n.prev,t=n,i=n.next;if(yt(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),h=Math.max(r,s,a),d=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&pr(r,o,s,l,a,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Af(n,e,t,i){const r=n.prev,s=n,a=n.next;if(yt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,h=a.y,d=Math.min(o,l,c),g=Math.min(u,f,h),v=Math.max(o,l,c),m=Math.max(u,f,h),p=Mo(d,g,e,t,i),y=Mo(v,m,e,t,i);let _=n.prevZ,S=n.nextZ;for(;_&&_.z>=p&&S&&S.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&pr(o,u,l,f,c,h,_.x,_.y)&&yt(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&pr(o,u,l,f,c,h,S.x,S.y)&&yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&pr(o,u,l,f,c,h,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&pr(o,u,l,f,c,h,S.x,S.y)&&yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Rf(n,e){let t=n;do{const i=t.prev,r=t.next.next;!ji(i,r)&&fh(i,t,t.next,r)&&Pr(i,r)&&Pr(r,i)&&(e.push(i.i,t.i,r.i),Lr(t),Lr(t.next),t=n=r),t=t.next}while(t!==n);return yi(t)}function Cf(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bf(a,o)){let l=dh(a,o);a=yi(a,a.next),l=yi(l,l.next),Cr(a,e,t,i,r,s,0),Cr(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Pf(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=hh(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Of(c))}r.sort(Lf);for(let s=0;s<r.length;s++)t=Df(r[s],t);return t}function Lf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Df(n,e){const t=If(n,e);if(!t)return e;const i=dh(t,n);return yi(i,i.next),yi(t,t.next)}function If(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(ji(n,t))return t;do{if(ji(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&uh(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Pr(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Uf(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Uf(n,e){return yt(n.prev,n,e.prev)<0&&yt(e.next,n,n.next)<0}function Nf(n,e,t,i){let r=n;do r.z===0&&(r.z=Mo(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ff(r)}function Ff(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Mo(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Of(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function uh(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function pr(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&uh(n,e,t,i,r,s,a,o)}function Bf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zf(n,e)&&(Pr(n,e)&&Pr(e,n)&&kf(n,e)&&(yt(n.prev,n,e.prev)||yt(n,e.prev,e))||ji(n,e)&&yt(n.prev,n,n.next)>0&&yt(e.prev,e,e.next)>0)}function yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ji(n,e){return n.x===e.x&&n.y===e.y}function fh(n,e,t,i){const r=is(yt(n,e,t)),s=is(yt(n,e,i)),a=is(yt(t,i,n)),o=is(yt(t,i,e));return!!(r!==s&&a!==o||r===0&&ns(n,t,e)||s===0&&ns(n,i,e)||a===0&&ns(t,n,i)||o===0&&ns(t,e,i))}function ns(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function is(n){return n>0?1:n<0?-1:0}function zf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Pr(n,e){return yt(n.prev,n,n.next)<0?yt(n,e,n.next)>=0&&yt(n,n.prev,e)>=0:yt(n,e,n.prev)<0||yt(n,n.next,e)<0}function kf(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dh(n,e){const t=So(n.i,n.x,n.y),i=So(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Hl(n,e,t,i){const r=So(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function So(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gf(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Hf{static triangulate(e,t,i=2){return Tf(e,t,i)}}class qi{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return qi.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Vl(e),Wl(i,e);let a=e.length;t.forEach(Vl);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Wl(i,t[l]);const o=Hf.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Vl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class $o extends Vt{constructor(e=new ch([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Vf;let _,S=!1,R,b,A,x;if(p){_=p.getSpacedPoints(u),S=!0,h=!1;const Q=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(u,Q),b=new U,A=new U,x=new U}h||(m=0,d=0,g=0,v=0);const T=o.extractPoints(c);let D=T.shape;const P=T.holes;if(!qi.isClockWise(D)){D=D.reverse();for(let Q=0,oe=P.length;Q<oe;Q++){const te=P[Q];qi.isClockWise(te)&&(P[Q]=te.reverse())}}function W(Q){const te=10000000000000001e-36;let be=Q[0];for(let _e=1;_e<=Q.length;_e++){const He=_e%Q.length,L=Q[He],Xe=L.x-be.x,Le=L.y-be.y,Ve=Xe*Xe+Le*Le,le=Math.max(Math.abs(L.x),Math.abs(L.y),Math.abs(be.x),Math.abs(be.y)),lt=te*le*le;if(Ve<=lt){Q.splice(He,1),_e--;continue}be=L}}W(D),P.forEach(W);const I=P.length,C=D;for(let Q=0;Q<I;Q++){const oe=P[Q];D=D.concat(oe)}function F(Q,oe,te){return oe||it("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(oe,te)}const z=D.length;function ee(Q,oe,te){let be,_e,He;const L=Q.x-oe.x,Xe=Q.y-oe.y,Le=te.x-Q.x,Ve=te.y-Q.y,le=L*L+Xe*Xe,lt=L*Ve-Xe*Le;if(Math.abs(lt)>Number.EPSILON){const w=Math.sqrt(le),M=Math.sqrt(Le*Le+Ve*Ve),k=oe.x-Xe/w,Z=oe.y+L/w,ie=te.x-Ve/M,he=te.y+Le/M,pe=((ie-k)*Ve-(he-Z)*Le)/(L*Ve-Xe*Le);be=k+L*pe-Q.x,_e=Z+Xe*pe-Q.y;const q=be*be+_e*_e;if(q<=2)return new ce(be,_e);He=Math.sqrt(q/2)}else{let w=!1;L>Number.EPSILON?Le>Number.EPSILON&&(w=!0):L<-Number.EPSILON?Le<-Number.EPSILON&&(w=!0):Math.sign(Xe)===Math.sign(Ve)&&(w=!0),w?(be=-Xe,_e=L,He=Math.sqrt(le)):(be=L,_e=Xe,He=Math.sqrt(le/2))}return new ce(be/He,_e/He)}const ne=[];for(let Q=0,oe=C.length,te=oe-1,be=Q+1;Q<oe;Q++,te++,be++)te===oe&&(te=0),be===oe&&(be=0),ne[Q]=ee(C[Q],C[te],C[be]);const me=[];let Me,Pe=ne.concat();for(let Q=0,oe=I;Q<oe;Q++){const te=P[Q];Me=[];for(let be=0,_e=te.length,He=_e-1,L=be+1;be<_e;be++,He++,L++)He===_e&&(He=0),L===_e&&(L=0),Me[be]=ee(te[be],te[He],te[L]);me.push(Me),Pe=Pe.concat(Me)}let Ke;if(m===0)Ke=qi.triangulateShape(C,P);else{const Q=[],oe=[];for(let te=0;te<m;te++){const be=te/m,_e=d*Math.cos(be*Math.PI/2),He=g*Math.sin(be*Math.PI/2)+v;for(let L=0,Xe=C.length;L<Xe;L++){const Le=F(C[L],ne[L],He);Ie(Le.x,Le.y,-_e),be===0&&Q.push(Le)}for(let L=0,Xe=I;L<Xe;L++){const Le=P[L];Me=me[L];const Ve=[];for(let le=0,lt=Le.length;le<lt;le++){const w=F(Le[le],Me[le],He);Ie(w.x,w.y,-_e),be===0&&Ve.push(w)}be===0&&oe.push(Ve)}}Ke=qi.triangulateShape(Q,oe)}const rt=Ke.length,We=g+v;for(let Q=0;Q<z;Q++){const oe=h?F(D[Q],Pe[Q],We):D[Q];S?(A.copy(R.normals[0]).multiplyScalar(oe.x),b.copy(R.binormals[0]).multiplyScalar(oe.y),x.copy(_[0]).add(A).add(b),Ie(x.x,x.y,x.z)):Ie(oe.x,oe.y,0)}for(let Q=1;Q<=u;Q++)for(let oe=0;oe<z;oe++){const te=h?F(D[oe],Pe[oe],We):D[oe];S?(A.copy(R.normals[Q]).multiplyScalar(te.x),b.copy(R.binormals[Q]).multiplyScalar(te.y),x.copy(_[Q]).add(A).add(b),Ie(x.x,x.y,x.z)):Ie(te.x,te.y,f/u*Q)}for(let Q=m-1;Q>=0;Q--){const oe=Q/m,te=d*Math.cos(oe*Math.PI/2),be=g*Math.sin(oe*Math.PI/2)+v;for(let _e=0,He=C.length;_e<He;_e++){const L=F(C[_e],ne[_e],be);Ie(L.x,L.y,f+te)}for(let _e=0,He=P.length;_e<He;_e++){const L=P[_e];Me=me[_e];for(let Xe=0,Le=L.length;Xe<Le;Xe++){const Ve=F(L[Xe],Me[Xe],be);S?Ie(Ve.x,Ve.y+_[u-1].y,_[u-1].x+te):Ie(Ve.x,Ve.y,f+te)}}}j(),Se();function j(){const Q=r.length/3;if(h){let oe=0,te=z*oe;for(let be=0;be<rt;be++){const _e=Ke[be];ke(_e[2]+te,_e[1]+te,_e[0]+te)}oe=u+m*2,te=z*oe;for(let be=0;be<rt;be++){const _e=Ke[be];ke(_e[0]+te,_e[1]+te,_e[2]+te)}}else{for(let oe=0;oe<rt;oe++){const te=Ke[oe];ke(te[2],te[1],te[0])}for(let oe=0;oe<rt;oe++){const te=Ke[oe];ke(te[0]+z*u,te[1]+z*u,te[2]+z*u)}}i.addGroup(Q,r.length/3-Q,0)}function Se(){const Q=r.length/3;let oe=0;ue(C,oe),oe+=C.length;for(let te=0,be=P.length;te<be;te++){const _e=P[te];ue(_e,oe),oe+=_e.length}i.addGroup(Q,r.length/3-Q,1)}function ue(Q,oe){let te=Q.length;for(;--te>=0;){const be=te;let _e=te-1;_e<0&&(_e=Q.length-1);for(let He=0,L=u+m*2;He<L;He++){const Xe=z*He,Le=z*(He+1),Ve=oe+be+Xe,le=oe+_e+Xe,lt=oe+_e+Le,w=oe+be+Le;Be(Ve,le,lt,w)}}}function Ie(Q,oe,te){l.push(Q),l.push(oe),l.push(te)}function ke(Q,oe,te){st(Q),st(oe),st(te);const be=r.length/3,_e=y.generateTopUV(i,r,be-3,be-2,be-1);Ge(_e[0]),Ge(_e[1]),Ge(_e[2])}function Be(Q,oe,te,be){st(Q),st(oe),st(be),st(oe),st(te),st(be);const _e=r.length/3,He=y.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);Ge(He[0]),Ge(He[1]),Ge(He[3]),Ge(He[1]),Ge(He[2]),Ge(He[3])}function st(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Ge(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Wf(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vo[r.type]().fromJSON(r)),new $o(i,e.options)}}const Vf={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ce(s,a),new ce(o,l),new ce(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],d=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-f),new ce(h,1-g),new ce(v,1-p)]:[new ce(o,1-l),new ce(u,1-f),new ce(d,1-g),new ce(m,1-p)]}};function Wf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class li extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*h-a;for(let _=0;_<c;_++){const S=_*f-s;g.push(S,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const _=y+c*p,S=y+c*(p+1),R=y+1+c*(p+1),b=y+1+c*p;d.push(_,S,b),d.push(S,R,b)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dr extends Vt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new U,h=new U,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],_=p/i;let S=0;p===0&&a===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){const b=R/t;f.x=-e*Math.cos(r+b*s)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(r+b*s)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(b+S,1-_),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const _=u[p][y+1],S=u[p][y],R=u[p+1][y],b=u[p+1][y+1];(p!==0||a>0)&&d.push(_,S,b),(p!==i-1||l<Math.PI)&&d.push(S,R,b)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ko extends Vt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],h=new U,d=new U,g=new U;for(let v=0;v<=i;v++){const m=a+v/i*o;for(let p=0;p<=r;p++){const y=p/r*s;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/r),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=r;m++){const p=(r+1)*v+m-1,y=(r+1)*(v-1)+m-1,_=(r+1)*(v-1)+m,S=(r+1)*v+m;l.push(p,y,S),l.push(y,_,S)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Xl(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Xl(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const r in i)e[r]=i[r]}return e}function Xl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ph(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Ir={clone:Qi,merge:$t};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class It extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class mh extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zf extends nr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class $f extends nr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Kf extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jf extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const da={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ql(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ql(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ql(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jf{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Qf=new jf;class Jo{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";const zi=new WeakMap;class ed extends Jo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=da.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=zi.get(a);f===void 0&&(f=[],zi.set(a,f)),f.push({onLoad:t,onError:r})}return a}const o=wr("img");function l(){u(),t&&t(this);const f=zi.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}zi.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),da.remove(`image:${e}`);const h=zi.get(this)||[];for(let d=0;d<h.length;d++){const g=h[d];g.onError&&g.onError(f)}zi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),da.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class td extends Jo{constructor(e){super(e)}load(e,t,i,r){const s=new Gt,a=new ed(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class jo extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class nd extends jo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const pa=new pt,Yl=new U,Zl=new U;class id{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Yl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yl),Zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zl),t.updateMatrixWorld(),pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Tr||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rs=new U,ss=new Ln,bn=new U;class gh extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rs,ss,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(rs,ss,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new U,$l=new ce,Kl=new ce;class cn extends gh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Kl),t.subVectors(Kl,$l)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_r*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ds extends gh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class rd extends id{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sd extends jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new rd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ad extends jo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class od extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ki=-90,Gi=1;class ld extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(ki,Gi,e,t);r.layers=this.layers,this.add(r);const s=new cn(ki,Gi,e,t);s.layers=this.layers,this.add(s);const a=new cn(ki,Gi,e,t);a.layers=this.layers,this.add(a);const o=new cn(ki,Gi,e,t);o.layers=this.layers,this.add(o);const l=new cn(ki,Gi,e,t);l.layers=this.layers,this.add(l);const c=new cn(ki,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class cd extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class xh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hd.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function hd(){this._document.hidden===!1&&this.reset()}const sl=class sl{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};sl.prototype.isMatrix2=!0;let Jl=sl;function jl(n,e,t,i){const r=ud(i);switch(t){case Yc:return n*e;case $c:return n*e/r.components*r.byteLength;case Fo:return n*e/r.components*r.byteLength;case Mi:return n*e*2/r.components*r.byteLength;case Oo:return n*e*2/r.components*r.byteLength;case Zc:return n*e*3/r.components*r.byteLength;case hn:return n*e*4/r.components*r.byteLength;case Bo:return n*e*4/r.components*r.byteLength;case ps:case ms:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gs:case xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ha:case Wa:return Math.max(n,16)*Math.max(e,8)/4;case Ga:case Va:return Math.max(n,8)*Math.max(e,8)/2;case Xa:case qa:case Za:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ya:case ys:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case no:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case co:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ho:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uo:case fo:case po:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mo:case go:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bs:case xo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ud(n){switch(n){case jt:case Vc:return{byteLength:1,components:1};case br:case Wc:case Qt:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case xn:case Io:case wn:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);function _h(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function fd(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,up=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,fp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,jp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,F0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,k0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:xd,alphatest_pars_fragment:_d,aomap_fragment:vd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:yd,begin_vertex:bd,beginnormal_vertex:Ed,bsdfs:Td,iridescence_fragment:wd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Ld,color_fragment:Dd,color_pars_fragment:Id,color_pars_vertex:Ud,color_vertex:Nd,common:Fd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:sp,envmap_vertex:$d,fog_vertex:Kd,fog_pars_vertex:Jd,fog_fragment:jd,fog_pars_fragment:Qd,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,lightprobes_pars_fragment:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:vp,map_fragment:Mp,map_pars_fragment:Sp,map_particle_fragment:yp,map_particle_pars_fragment:bp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:Tp,morphinstance_vertex:wp,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Pp,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Ip,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:kp,opaque_fragment:Gp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Kp,shadowmap_vertex:Jp,shadowmask_pars_fragment:jp,skinbase_vertex:Qp,skinning_pars_vertex:e0,skinning_vertex:t0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:r0,tonemapping_fragment:s0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:M0,distance_vert:S0,distance_frag:y0,equirect_vert:b0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:w0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:I0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:G0,points_frag:H0,shadow_vert:V0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},ve={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Tn={basic:{uniforms:$t([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:$t([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:$t([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:$t([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:$t([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:$t([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:$t([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:$t([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:$t([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:$t([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:$t([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:$t([ve.common,ve.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:$t([ve.lights,ve.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Tn.physical={uniforms:$t([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const as={r:0,b:0,g:0},Y0=new pt,vh=new Ye;vh.set(-1,0,0,0,1,0,0,0,1);function Z0(n,e,t,i,r,s){const a=new Oe(0);let o=r===!0?0:1,l,c,u=null,f=0,h=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){const S=y.backgroundBlurriness>0;_=e.get(_,S)}return _}function g(y){let _=!1;const S=d(y);S===null?m(a,o):S&&S.isColor&&(m(S,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,_){const S=d(_);S&&(S.isCubeTexture||S.mapping===Ls)?(c===void 0&&(c=new Bt(new rr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Qi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vh),c.material.toneMapped=nt.getTransfer(S.colorSpace)!==ct,(u!==S||f!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Bt(new li(2,2),new It({name:"BackgroundMaterial",uniforms:Qi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=nt.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(as,ph(n)),t.buffers.color.setClear(as.r,as.g,as.b,_,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:v,dispose:p}}function $0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(P,O,W,I,C){let F=!1;const z=f(P,I,W,O);s!==z&&(s=z,c(s.object)),F=d(P,I,W,C),F&&g(P,I,W,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,S(P,O,W,I),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function f(P,O,W,I){const C=I.wireframe===!0;let F=i[O.id];F===void 0&&(F={},i[O.id]=F);const z=P.isInstancedMesh===!0?P.id:0;let ee=F[z];ee===void 0&&(ee={},F[z]=ee);let ne=ee[W.id];ne===void 0&&(ne={},ee[W.id]=ne);let me=ne[C];return me===void 0&&(me=h(l()),ne[C]=me),me}function h(P){const O=[],W=[],I=[];for(let C=0;C<t;C++)O[C]=0,W[C]=0,I[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:I,object:P,attributes:{},index:null}}function d(P,O,W,I){const C=s.attributes,F=O.attributes;let z=0;const ee=W.getAttributes();for(const ne in ee)if(ee[ne].location>=0){const Me=C[ne];let Pe=F[ne];if(Pe===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(Pe=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(Pe=P.instanceColor)),Me===void 0||Me.attribute!==Pe||Pe&&Me.data!==Pe.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function g(P,O,W,I){const C={},F=O.attributes;let z=0;const ee=W.getAttributes();for(const ne in ee)if(ee[ne].location>=0){let Me=F[ne];Me===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor));const Pe={};Pe.attribute=Me,Me&&Me.data&&(Pe.data=Me.data),C[ne]=Pe,z++}s.attributes=C,s.attributesNum=z,s.index=I}function v(){const P=s.newAttributes;for(let O=0,W=P.length;O<W;O++)P[O]=0}function m(P){p(P,0)}function p(P,O){const W=s.newAttributes,I=s.enabledAttributes,C=s.attributeDivisors;W[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),C[P]!==O&&(n.vertexAttribDivisor(P,O),C[P]=O)}function y(){const P=s.newAttributes,O=s.enabledAttributes;for(let W=0,I=O.length;W<I;W++)O[W]!==P[W]&&(n.disableVertexAttribArray(W),O[W]=0)}function _(P,O,W,I,C,F,z){z===!0?n.vertexAttribIPointer(P,O,W,C,F):n.vertexAttribPointer(P,O,W,I,C,F)}function S(P,O,W,I){v();const C=I.attributes,F=W.getAttributes(),z=O.defaultAttributeValues;for(const ee in F){const ne=F[ee];if(ne.location>=0){let me=C[ee];if(me===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),me!==void 0){const Me=me.normalized,Pe=me.itemSize,Ke=e.get(me);if(Ke===void 0)continue;const rt=Ke.buffer,We=Ke.type,j=Ke.bytesPerElement,Se=We===n.INT||We===n.UNSIGNED_INT||me.gpuType===Io;if(me.isInterleavedBufferAttribute){const ue=me.data,Ie=ue.stride,ke=me.offset;if(ue.isInstancedInterleavedBuffer){for(let Be=0;Be<ne.locationSize;Be++)p(ne.location+Be,ue.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Be=0;Be<ne.locationSize;Be++)m(ne.location+Be);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Be=0;Be<ne.locationSize;Be++)_(ne.location+Be,Pe/ne.locationSize,We,Me,Ie*j,(ke+Pe/ne.locationSize*Be)*j,Se)}else{if(me.isInstancedBufferAttribute){for(let ue=0;ue<ne.locationSize;ue++)p(ne.location+ue,me.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ue=0;ue<ne.locationSize;ue++)m(ne.location+ue);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let ue=0;ue<ne.locationSize;ue++)_(ne.location+ue,Pe/ne.locationSize,We,Me,Pe*j,Pe/ne.locationSize*ue*j,Se)}}else if(z!==void 0){const Me=z[ee];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(ne.location,Me);break;case 3:n.vertexAttrib3fv(ne.location,Me);break;case 4:n.vertexAttrib4fv(ne.location,Me);break;default:n.vertexAttrib1fv(ne.location,Me)}}}}y()}function R(){T();for(const P in i){const O=i[P];for(const W in O){const I=O[W];for(const C in I){const F=I[C];for(const z in F)u(F[z].object),delete F[z];delete I[C]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;const O=i[P.id];for(const W in O){const I=O[W];for(const C in I){const F=I[C];for(const z in F)u(F[z].object),delete F[z];delete I[C]}}delete i[P.id]}function A(P){for(const O in i){const W=i[O];for(const I in W){const C=W[I];if(C[P.id]===void 0)continue;const F=C[P.id];for(const z in F)u(F[z].object),delete F[z];delete C[P.id]}}}function x(P){for(const O in i){const W=i[O],I=P.isInstancedMesh===!0?P.id:0,C=W[I];if(C!==void 0){for(const F in C){const z=C[F];for(const ee in z)u(z[ee].object),delete z[ee];delete C[F]}delete W[I],Object.keys(W).length===0&&delete i[O]}}}function T(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function K0(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function J0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==hn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===Qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==jt&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!x)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,maxSamples:R,samples:b}}function j0(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new pi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,_=y*4;let S=p.clippingState||null;l.value=S,S=u(g,h,_,d);for(let R=0;R!==_;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=d;_!==v;++_,S+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const ai=4,Ql=[.125,.215,.35,.446,.526,.582],gi=20,Q0=256,hr=new Ds,ec=new Oe;let ma=null,ga=0,xa=0,_a=!1;const em=new U;class tc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=em}=s;ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ma,ga,xa),this._renderer.xr.enabled=_a,e.scissorTest=!1,Hi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Qt,format:hn,colorSpace:Ts,depthBuffer:!1},r=nc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nc(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tm(s)),this._blurMaterial=im(s,e,t),this._ggxMaterial=nm(s,e,t)}return r}_compileMaterial(e){const t=new Bt(new Vt,e);this._renderer.compile(t,hr)}_sceneToCubeUV(e,t,i,r,s){const l=new cn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(ec),f.toneMapping=gn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bt(new rr,new ir({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let p=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(ec),p=!0);for(let _=0;_<6;_++){const S=_%3;S===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):S===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));const R=this._cubeSize;Hi(r,S*R,_>2?R:0,R,R),f.setRenderTarget(r),p&&f.render(v,l),f.render(e,l)}f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===vi||e.mapping===Ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Hi(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,hr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,d=f*h,{_lodMax:g}=this,v=this._sizeLods[i],m=3*v*(i>g-ai?i-g+ai:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,Hi(s,m,p,3*v,2*v),r.setRenderTarget(s),r.render(o,hr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,Hi(e,m,p,3*v,2*v),r.setRenderTarget(e),r.render(o,hr)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[r];f.material=c;const h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*gi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):gi;m>gi&&ze(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let y=0;for(let A=0;A<gi;++A){const x=A/v,T=Math.exp(-x*x/2);p.push(T),A===0?y+=T:A<m&&(y+=2*T)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;const S=this._sizeLods[r],R=3*S*(r>_-ai?r-_+ai:0),b=4*(this._cubeSize-S);Hi(t,R,b,3*S,2*S),l.setRenderTarget(t),l.render(f,hr)}}function tm(n){const e=[],t=[],i=[];let r=n;const s=n-ai+1+Ql.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>n-ai?l=Ql[a-n+ai-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),_=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,x=b>2?0:-1,T=[A,x,0,A+2/3,x,0,A+2/3,x+1,0,A,x,0,A+2/3,x+1,0,A,x+1,0];y.set(T,v*g*b),_.set(h,m*g*b);const D=[b,b,b,b,b,b];S.set(D,p*g*b)}const R=new Vt;R.setAttribute("position",new sn(y,v)),R.setAttribute("uv",new sn(_,m)),R.setAttribute("faceIndex",new sn(S,p)),i.push(new Bt(R,null)),r>ai&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function nc(n,e,t){const i=new Yt(n,e,t);return i.texture.mapping=Ls,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hi(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function nm(n,e,t){return new It({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Is(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function im(n,e,t){const i=new Float32Array(gi),r=new U(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Is(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function ic(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Is(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function rc(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Is(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Is(){return`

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
	`}class Mh extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ih(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rr(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Cn});s.uniforms.tEquirect.value=t;const a=new Bt(r,s),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=kt),new ld(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function rm(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===zs||d===ks)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const v=new Mh(g.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const d=h.mapping,g=d===zs||d===ks,v=d===vi||d===Ji;if(g||v){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new tc(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new tc(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===zs?h.mapping=vi:d===ks&&(h.mapping=Ji),h}function l(h){let d=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&d++;return d===g}function c(h){const d=h.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function sm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&_o("WebGLRenderer: "+i+" extension not supported."),r}}}function am(n,e,t,i){const r={},s=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const d in h)e.update(h[d],n.ARRAY_BUFFER)}function c(f){const h=[],d=f.index,g=f.attributes.position;let v=0;if(g===void 0)return;if(d!==null){const y=d.array;v=d.version;for(let _=0,S=y.length;_<S;_+=3){const R=y[_+0],b=y[_+1],A=y[_+2];h.push(R,b,b,A,A,R)}}else{const y=g.array;v=g.version;for(let _=0,S=y.length/3-1;_<S;_+=3){const R=_+0,b=_+1,A=_+2;h.push(R,b,b,A,A,R)}}const m=new(g.count>=65535?th:eh)(h,1);m.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function om(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function lm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cm(n,e,t){const i=new WeakMap,r=new St;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let S=o.attributes.position.count*_,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*R*4*f),A=new Jc(b,S,R,f);A.type=wn,A.needsUpdate=!0;const x=_*4;for(let D=0;D<f;D++){const P=m[D],O=p[D],W=y[D],I=S*R*4*D;for(let C=0;C<P.count;C++){const F=C*x;d===!0&&(r.fromBufferAttribute(P,C),b[I+F+0]=r.x,b[I+F+1]=r.y,b[I+F+2]=r.z,b[I+F+3]=0),g===!0&&(r.fromBufferAttribute(O,C),b[I+F+4]=r.x,b[I+F+5]=r.y,b[I+F+6]=r.z,b[I+F+7]=0),v===!0&&(r.fromBufferAttribute(W,C),b[I+F+8]=r.x,b[I+F+9]=r.y,b[I+F+10]=r.z,b[I+F+11]=W.itemSize===4?r.w:1)}}h={count:f,texture:A,size:new ce(S,R)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function hm(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const um={[wo]:"LINEAR_TONE_MAPPING",[Ao]:"REINHARD_TONE_MAPPING",[Ro]:"CINEON_TONE_MAPPING",[Co]:"ACES_FILMIC_TONE_MAPPING",[Lo]:"AGX_TONE_MAPPING",[Do]:"NEUTRAL_TONE_MAPPING",[Po]:"CUSTOM_TONE_MAPPING"};function fm(n,e,t,i,r){const s=new Yt(e,t,{type:n,depthBuffer:i,stencilBuffer:r,depthTexture:i?new Si(e,t):void 0}),a=new Yt(e,t,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),o=new Vt;o.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new xt([0,2,0,0,2,0],2));const l=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Bt(o,l),u=new Ds(-1,1,1,-1,0,1);let f=null,h=null,d=!1,g,v=null,m=[],p=!1;this.setSize=function(y,_){s.setSize(y,_),a.setSize(y,_);for(let S=0;S<m.length;S++){const R=m[S];R.setSize&&R.setSize(y,_)}},this.setEffects=function(y){m=y,p=m.length>0&&m[0].isRenderPass===!0;const _=s.width,S=s.height;for(let R=0;R<m.length;R++){const b=m[R];b.setSize&&b.setSize(_,S)}},this.begin=function(y,_){if(d||y.toneMapping===gn&&m.length===0)return!1;if(v=_,_!==null){const S=_.width,R=_.height;(s.width!==S||s.height!==R)&&this.setSize(S,R)}return p===!1&&y.setRenderTarget(s),g=y.toneMapping,y.toneMapping=gn,!0},this.hasRenderPass=function(){return p},this.end=function(y,_){y.toneMapping=g,d=!0;let S=s,R=a;for(let b=0;b<m.length;b++){const A=m[b];if(A.enabled!==!1&&(A.render(y,R,S,_),A.needsSwap!==!1)){const x=S;S=R,R=x}}if(f!==y.outputColorSpace||h!==y.toneMapping){f=y.outputColorSpace,h=y.toneMapping,l.defines={},nt.getTransfer(f)===ct&&(l.defines.SRGB_TRANSFER="");const b=um[h];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(v),y.render(c,u),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Sh=new Gt,yo=new Si(1,1),yh=new Jc,bh=new Xu,Eh=new ih,sc=[],ac=[],oc=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function sr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=sc[r];if(s===void 0&&(s=new Float32Array(r),sc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Us(n,e){let t=ac[e];t===void 0&&(t=new Int32Array(e),ac[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function xm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;cc.set(i),n.uniformMatrix2fv(this.addr,!1,cc),Nt(t,i)}}function _m(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;lc.set(i),n.uniformMatrix3fv(this.addr,!1,lc),Nt(t,i)}}function vm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;oc.set(i),n.uniformMatrix4fv(this.addr,!1,oc),Nt(t,i)}}function Mm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function Em(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Rm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(yo.compareFunction=t.isReversedDepthBuffer()?ko:zo,s=yo):s=Sh,t.setTexture2D(e||s,r)}function Cm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||bh,r)}function Pm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Eh,r)}function Lm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yh,r)}function Dm(n){switch(n){case 5126:return dm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return _m;case 35676:return vm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return ym;case 35669:case 35673:return bm;case 5125:return Em;case 36294:return Tm;case 36295:return wm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Im(n,e){n.uniform1fv(this.addr,e)}function Um(n,e){const t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function Nm(n,e){const t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function Fm(n,e){const t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function Om(n,e){const t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bm(n,e){const t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zm(n,e){const t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function km(n,e){n.uniform1iv(this.addr,e)}function Gm(n,e){n.uniform2iv(this.addr,e)}function Hm(n,e){n.uniform3iv(this.addr,e)}function Vm(n,e){n.uniform4iv(this.addr,e)}function Wm(n,e){n.uniform1uiv(this.addr,e)}function Xm(n,e){n.uniform2uiv(this.addr,e)}function qm(n,e){n.uniform3uiv(this.addr,e)}function Ym(n,e){n.uniform4uiv(this.addr,e)}function Zm(n,e,t){const i=this.cache,r=e.length,s=Us(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=yo:a=Sh;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function $m(n,e,t){const i=this.cache,r=e.length,s=Us(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||bh,s[a])}function Km(n,e,t){const i=this.cache,r=e.length,s=Us(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Eh,s[a])}function Jm(n,e,t){const i=this.cache,r=e.length,s=Us(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||yh,s[a])}function jm(n){switch(n){case 5126:return Im;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Jm}}class Qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dm(t.type)}}class eg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jm(t.type)}}class tg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const va=/(\w+)(\])?(\[|\.)?/g;function hc(n,e){n.seq.push(e),n.map[e.id]=e}function ng(n,e,t){const i=n.name,r=i.length;for(va.lastIndex=0;;){const s=va.exec(i),a=va.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){hc(t,c===void 0?new Qm(o,n,e):new eg(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new tg(o),hc(t,f)),t=f}}}class _s{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ng(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function uc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ig=37297;let rg=0;function sg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const fc=new Ye;function ag(n){nt._getMatrix(fc,nt.workingColorSpace,n);const e=`mat3( ${fc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case ws:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+sg(n.getShaderSource(e),o)}else return s}function og(n,e){const t=ag(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const lg={[wo]:"Linear",[Ao]:"Reinhard",[Ro]:"Cineon",[Co]:"ACESFilmic",[Lo]:"AgX",[Do]:"Neutral",[Po]:"Custom"};function cg(n,e){const t=lg[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const os=new U;function hg(){nt.getLuminanceCoefficients(os);const n=os.x.toFixed(4),e=os.y.toFixed(4),t=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function fg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mr(n){return n!==""}function pc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(n){return n.replace(pg,gg)}const mg=new Map;function gg(n,e){let t=Qe[e];if(t===void 0){const i=mg.get(e);if(i!==void 0)t=Qe[i],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bo(t)}const xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(n){return n.replace(xg,_g)}function _g(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const vg={[xr]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Mg(n){return vg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sg={[vi]:"ENVMAP_TYPE_CUBE",[Ji]:"ENVMAP_TYPE_CUBE",[Ls]:"ENVMAP_TYPE_CUBE_UV"};function yg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Sg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const bg={[Ji]:"ENVMAP_MODE_REFRACTION"};function Eg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tg={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[cu]:"ENVMAP_BLENDING_MIX",[hu]:"ENVMAP_BLENDING_ADD"};function wg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tg[n.combine]||"ENVMAP_BLENDING_NONE"}function Ag(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rg(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Mg(t),c=yg(t),u=Eg(t),f=wg(t),h=Ag(t),d=ug(t),g=fg(s),v=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(m=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==gn?cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,og("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=bo(a),a=pc(a,t),a=mc(a,t),o=bo(o),o=pc(o,t),o=mc(o,t),a=gc(a),o=gc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+a,S=y+p+o,R=uc(r,r.VERTEX_SHADER,_),b=uc(r,r.FRAGMENT_SHADER,S);r.attachShader(v,R),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(P){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(v)||"",W=r.getShaderInfoLog(R)||"",I=r.getShaderInfoLog(b)||"",C=O.trim(),F=W.trim(),z=I.trim();let ee=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,b);else{const me=dc(r,R,"vertex"),Me=dc(r,b,"fragment");it("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+me+`
`+Me)}else C!==""?ze("WebGLProgram: Program Info Log:",C):(F===""||z==="")&&(ne=!1);ne&&(P.diagnostics={runnable:ee,programLog:C,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}r.deleteShader(R),r.deleteShader(b),x=new _s(r,v),T=dg(r,v)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(v,ig)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}let Cg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Lg(e),t.set(e,i)),i}}class Lg{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}}function Dg(n){return n===Mi||n===ys||n===bs}function Ig(n,e,t,i,r,s){const a=new jc,o=new Pg,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer;let h=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,D,P,O,W){const I=P.fog,C=O.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ee=e.get(x.envMap||F,z),ne=ee&&ee.mapping===Ls?ee.image.height:null,me=d[x.type];x.precision!==null&&(h=i.getMaxPrecision(x.precision),h!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const Me=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Pe=Me!==void 0?Me.length:0;let Ke=0;C.morphAttributes.position!==void 0&&(Ke=1),C.morphAttributes.normal!==void 0&&(Ke=2),C.morphAttributes.color!==void 0&&(Ke=3);let rt,We,j,Se;if(me){const Ze=Tn[me];rt=Ze.vertexShader,We=Ze.fragmentShader}else rt=x.vertexShader,We=x.fragmentShader,o.update(x),j=o.getVertexShaderID(x),Se=o.getFragmentShaderID(x);const ue=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),ke=O.isInstancedMesh===!0,Be=O.isBatchedMesh===!0,st=!!x.map,Ge=!!x.matcap,Q=!!ee,oe=!!x.aoMap,te=!!x.lightMap,be=!!x.bumpMap,_e=!!x.normalMap,He=!!x.displacementMap,L=!!x.emissiveMap,Xe=!!x.metalnessMap,Le=!!x.roughnessMap,Ve=x.anisotropy>0,le=x.clearcoat>0,lt=x.dispersion>0,w=x.iridescence>0,M=x.sheen>0,k=x.transmission>0,Z=Ve&&!!x.anisotropyMap,ie=le&&!!x.clearcoatMap,he=le&&!!x.clearcoatNormalMap,pe=le&&!!x.clearcoatRoughnessMap,q=w&&!!x.iridescenceMap,J=w&&!!x.iridescenceThicknessMap,Te=M&&!!x.sheenColorMap,Re=M&&!!x.sheenRoughnessMap,ge=!!x.specularMap,fe=!!x.specularColorMap,qe=!!x.specularIntensityMap,Je=k&&!!x.transmissionMap,ot=k&&!!x.thicknessMap,N=!!x.gradientMap,de=!!x.alphaMap,Y=x.alphaTest>0,we=!!x.alphaHash,xe=!!x.extensions;let re=gn;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(re=n.toneMapping);const Ue={shaderID:me,shaderType:x.type,shaderName:x.name,vertexShader:rt,fragmentShader:We,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Be,batchingColor:Be&&O._colorsTexture!==null,instancing:ke,instancingColor:ke&&O.instanceColor!==null,instancingMorph:ke&&O.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:Ge,envMap:Q,envMapMode:Q&&ee.mapping,envMapCubeUVHeight:ne,aoMap:oe,lightMap:te,bumpMap:be,normalMap:_e,displacementMap:He,emissiveMap:L,normalMapObjectSpace:_e&&x.normalMapType===du,normalMapTangentSpace:_e&&x.normalMapType===Es,packedNormalMap:_e&&x.normalMapType===Es&&Dg(x.normalMap.format),metalnessMap:Xe,roughnessMap:Le,anisotropy:Ve,anisotropyMap:Z,clearcoat:le,clearcoatMap:ie,clearcoatNormalMap:he,clearcoatRoughnessMap:pe,dispersion:lt,iridescence:w,iridescenceMap:q,iridescenceThicknessMap:J,sheen:M,sheenColorMap:Te,sheenRoughnessMap:Re,specularMap:ge,specularColorMap:fe,specularIntensityMap:qe,transmission:k,transmissionMap:Je,thicknessMap:ot,gradientMap:N,opaque:x.transparent===!1&&x.blending===Yi&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Y,alphaHash:we,combine:x.combine,mapUv:st&&g(x.map.channel),aoMapUv:oe&&g(x.aoMap.channel),lightMapUv:te&&g(x.lightMap.channel),bumpMapUv:be&&g(x.bumpMap.channel),normalMapUv:_e&&g(x.normalMap.channel),displacementMapUv:He&&g(x.displacementMap.channel),emissiveMapUv:L&&g(x.emissiveMap.channel),metalnessMapUv:Xe&&g(x.metalnessMap.channel),roughnessMapUv:Le&&g(x.roughnessMap.channel),anisotropyMapUv:Z&&g(x.anisotropyMap.channel),clearcoatMapUv:ie&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Re&&g(x.sheenRoughnessMap.channel),specularMapUv:ge&&g(x.specularMap.channel),specularColorMapUv:fe&&g(x.specularColorMap.channel),specularIntensityMapUv:qe&&g(x.specularIntensityMap.channel),transmissionMapUv:Je&&g(x.transmissionMap.channel),thicknessMapUv:ot&&g(x.thicknessMap.channel),alphaMapUv:de&&g(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||Ve),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(st||de),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ie,skinning:O.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ke,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:L&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Lt,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function m(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)T.push(D),T.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(T,x),y(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function y(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function _(x){const T=d[x.type];let D;if(T){const P=Tn[T];D=Ir.clone(P.uniforms)}else D=x.uniforms;return D}function S(x,T){let D=u.get(T);return D!==void 0?++D.usedTimes:(D=new Rg(n,T,x,r),c.push(D),u.set(T,D)),D}function R(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:A}}function Ug(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _c(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,v,m,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=g,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=p),e++,y}function l(h,d,g,v,m,p){const y=o(h,d,g,v,m,p);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function c(h,d,g,v,m,p){const y=o(h,d,g,v,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(h,d){t.length>1&&t.sort(h||Ng),i.length>1&&i.sort(d||_c),r.length>1&&r.sort(d||_c)}function f(){for(let h=e,d=n.length;h<d;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function Fg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new vc,n.set(i,[a])):r>=s.length?(a=new vc,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Og(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Oe};break;case"SpotLight":t={position:new U,direction:new U,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Bg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zg=0;function kg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gg(n){const e=new Og,t=Bg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new pt,a=new pt;function o(c){let u=0,f=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,_=0,S=0,R=0,b=0,A=0;c.sort(kg);for(let T=0,D=c.length;T<D;T++){const P=c[T],O=P.color,W=P.intensity,I=P.distance;let C=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Mi?C=P.shadow.map.texture:C=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*W,f+=O.g*W,h+=O.b*W;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],W);A++}else if(P.isDirectionalLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const z=P.shadow,ee=t.get(P);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,i.directionalShadow[d]=ee,i.directionalShadowMap[d]=C,i.directionalShadowMatrix[d]=P.shadow.matrix,y++}i.directional[d]=F,d++}else if(P.isSpotLight){const F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(O).multiplyScalar(W),F.distance=I,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;const z=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,z.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[v]=z.matrix,P.castShadow){const ee=t.get(P);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=C,S++}v++}else if(P.isRectAreaLight){const F=e.get(P);F.color.copy(O).multiplyScalar(W),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=F,m++}else if(P.isPointLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const z=P.shadow,ee=t.get(P);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,ee.shadowCameraNear=z.camera.near,ee.shadowCameraFar=z.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=C,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=F,g++}else if(P.isHemisphereLight){const F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(W),F.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const x=i.hash;(x.directionalLength!==d||x.pointLength!==g||x.spotLength!==v||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==y||x.numPointShadows!==_||x.numSpotShadows!==S||x.numSpotMaps!==R||x.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,x.directionalLength=d,x.pointLength=g,x.spotLength=v,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=y,x.numPointShadows=_,x.numSpotShadows=S,x.numSpotMaps=R,x.numLightProbes=A,i.version=zg++)}function l(c,u){let f=0,h=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(_.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Mc(n){const e=new Gg(n),t=[],i=[],r=[];function s(h){f.camera=h,t.length=0,i.length=0,r.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function l(h){r.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Hg(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Mc(n),e.set(r,[o])):s>=a.length?(o=new Mc(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`,Xg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],qg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sc=new pt,ur=new U,Ma=new U;function Yg(n,e,t){let i=new Xo;const r=new ce,s=new ce,a=new St,o=new Kf,l=new Jf,c={},u=t.maxTextureSize,f={[Xn]:Kt,[Kt]:Xn,[Lt]:Lt},h=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let p=this.type;this.render=function(b,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Wh&&(ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=xr);const T=n.getRenderTarget(),D=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Cn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=p!==this.type;W&&A.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(C=>C.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,C=b.length;I<C;I++){const F=b[I],z=F.shadow;if(z===void 0){ze("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ee=z.getFrameExtents();r.multiply(ee),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,z.mapSize.y=s.y));const ne=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=ne,z.map===null||W===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===dr){if(F.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Yt(r.x,r.y,{format:Mi,type:Qt,minFilter:kt,magFilter:kt,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Si(r.x,r.y,wn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Pn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Dt,z.map.depthTexture.magFilter=Dt}else F.isPointLight?(z.map=new Mh(r.x),z.map.depthTexture=new uf(r.x,xn)):(z.map=new Yt(r.x,r.y),z.map.depthTexture=new Si(r.x,r.y,xn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Pn,this.type===xr?(z.map.depthTexture.compareFunction=ne?ko:zo,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Dt,z.map.depthTexture.magFilter=Dt);z.camera.updateProjectionMatrix()}const me=z.map.isWebGLCubeRenderTarget?6:1;for(let Me=0;Me<me;Me++){if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(z.map),n.clear());const Pe=z.getViewport(Me);a.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),O.viewport(a)}if(F.isPointLight){const Pe=z.camera,Ke=z.matrix,rt=F.distance||Pe.far;rt!==Pe.far&&(Pe.far=rt,Pe.updateProjectionMatrix()),ur.setFromMatrixPosition(F.matrixWorld),Pe.position.copy(ur),Ma.copy(Pe.position),Ma.add(Xg[Me]),Pe.up.copy(qg[Me]),Pe.lookAt(Ma),Pe.updateMatrixWorld(),Ke.makeTranslation(-ur.x,-ur.y,-ur.z),Sc.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Sc,Pe.coordinateSystem,Pe.reversedDepth)}else z.updateMatrices(F);i=z.getFrustum(),S(A,x,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===dr&&y(z,x),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,D,P)};function y(b,A){const x=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Yt(r.x,r.y,{format:Mi,type:Qt})),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,x,h,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,x,d,v,null)}function _(b,A,x,T){let D=null;const P=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)D=P;else if(D=x.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const O=D.uuid,W=A.uuid;let I=c[O];I===void 0&&(I={},c[O]=I);let C=I[W];C===void 0&&(C=D.clone(),I[W]=C,A.addEventListener("dispose",R)),D=C}if(D.visible=A.visible,D.wireframe=A.wireframe,T===dr?D.side=A.shadowSide!==null?A.shadowSide:A.side:D.side=A.shadowSide!==null?A.shadowSide:f[A.side],D.alphaMap=A.alphaMap,D.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,D.map=A.map,D.clipShadows=A.clipShadows,D.clippingPlanes=A.clippingPlanes,D.clipIntersection=A.clipIntersection,D.displacementMap=A.displacementMap,D.displacementScale=A.displacementScale,D.displacementBias=A.displacementBias,D.wireframeLinewidth=A.wireframeLinewidth,D.linewidth=A.linewidth,x.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const O=n.properties.get(D);O.light=x}return D}function S(b,A,x,T,D){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===dr)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const W=e.update(b),I=b.material;if(Array.isArray(I)){const C=W.groups;for(let F=0,z=C.length;F<z;F++){const ee=C[F],ne=I[ee.materialIndex];if(ne&&ne.visible){const me=_(b,ne,T,D);b.onBeforeShadow(n,b,A,x,W,me,ee),n.renderBufferDirect(x,null,W,me,b,ee),b.onAfterShadow(n,b,A,x,W,me,ee)}}}else if(I.visible){const C=_(b,I,T,D);b.onBeforeShadow(n,b,A,x,W,C,null),n.renderBufferDirect(x,null,W,C,b,null),b.onAfterShadow(n,b,A,x,W,C,null)}}const O=b.children;for(let W=0,I=O.length;W<I;W++)S(O[W],A,x,T,D)}function R(b){b.target.removeEventListener("dispose",R);for(const x in c){const T=c[x],D=b.target.uuid;D in T&&(T[D].dispose(),delete T[D])}}}function Zg(n,e){function t(){let N=!1;const de=new St;let Y=null;const we=new St(0,0,0,0);return{setMask:function(xe){Y!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),Y=xe)},setLocked:function(xe){N=xe},setClear:function(xe,re,Ue,Ze,Tt){Tt===!0&&(xe*=Ze,re*=Ze,Ue*=Ze),de.set(xe,re,Ue,Ze),we.equals(de)===!1&&(n.clearColor(xe,re,Ue,Ze),we.copy(de))},reset:function(){N=!1,Y=null,we.set(-1,0,0,0)}}}function i(){let N=!1,de=!1,Y=null,we=null,xe=null;return{setReversed:function(re){if(de!==re){const Ue=e.get("EXT_clip_control");re?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),de=re;const Ze=xe;xe=null,this.setClear(Ze)}},getReversed:function(){return de},setTest:function(re){re?ue(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(re){Y!==re&&!N&&(n.depthMask(re),Y=re)},setFunc:function(re){if(de&&(re=bu[re]),we!==re){switch(re){case Ia:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Na:n.depthFunc(n.LESS);break;case Ki:n.depthFunc(n.LEQUAL);break;case Fa:n.depthFunc(n.EQUAL);break;case Oa:n.depthFunc(n.GEQUAL);break;case Ba:n.depthFunc(n.GREATER);break;case za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=re}},setLocked:function(re){N=re},setClear:function(re){xe!==re&&(xe=re,de&&(re=1-re),n.clearDepth(re))},reset:function(){N=!1,Y=null,we=null,xe=null,de=!1}}}function r(){let N=!1,de=null,Y=null,we=null,xe=null,re=null,Ue=null,Ze=null,Tt=null;return{setTest:function(ht){N||(ht?ue(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(ht){de!==ht&&!N&&(n.stencilMask(ht),de=ht)},setFunc:function(ht,In,Sn){(Y!==ht||we!==In||xe!==Sn)&&(n.stencilFunc(ht,In,Sn),Y=ht,we=In,xe=Sn)},setOp:function(ht,In,Sn){(re!==ht||Ue!==In||Ze!==Sn)&&(n.stencilOp(ht,In,Sn),re=ht,Ue=In,Ze=Sn)},setLocked:function(ht){N=ht},setClear:function(ht){Tt!==ht&&(n.clearStencil(ht),Tt=ht)},reset:function(){N=!1,de=null,Y=null,we=null,xe=null,re=null,Ue=null,Ze=null,Tt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h={},d=new WeakMap,g=[],v=null,m=!1,p=null,y=null,_=null,S=null,R=null,b=null,A=null,x=new Oe(0,0,0),T=0,D=!1,P=null,O=null,W=null,I=null,C=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ee=0;const ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(ne)[1]),z=ee>=1):ne.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),z=ee>=2);let me=null,Me={};const Pe=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),rt=new St().fromArray(Pe),We=new St().fromArray(Ke);function j(N,de,Y,we){const xe=new Uint8Array(4),re=n.createTexture();n.bindTexture(N,re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<Y;Ue++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(de+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return re}const Se={};Se[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(Ki),be(!1),_e(pl),ue(n.CULL_FACE),oe(Cn);function ue(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ie(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function ke(N,de){return h[N]!==de?(n.bindFramebuffer(N,de),h[N]=de,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=de),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Be(N,de){let Y=g,we=!1;if(N){Y=d.get(de),Y===void 0&&(Y=[],d.set(de,Y));const xe=N.textures;if(Y.length!==xe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ue=xe.length;re<Ue;re++)Y[re]=n.COLOR_ATTACHMENT0+re;Y.length=xe.length,we=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,we=!0);we&&n.drawBuffers(Y)}function st(N){return v!==N?(n.useProgram(N),v=N,!0):!1}const Ge={[mi]:n.FUNC_ADD,[qh]:n.FUNC_SUBTRACT,[Yh]:n.FUNC_REVERSE_SUBTRACT};Ge[Zh]=n.MIN,Ge[$h]=n.MAX;const Q={[Kh]:n.ZERO,[Jh]:n.ONE,[jh]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[ru]:n.SRC_ALPHA_SATURATE,[nu]:n.DST_COLOR,[eu]:n.DST_ALPHA,[Qh]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[iu]:n.ONE_MINUS_DST_COLOR,[tu]:n.ONE_MINUS_DST_ALPHA,[su]:n.CONSTANT_COLOR,[au]:n.ONE_MINUS_CONSTANT_COLOR,[ou]:n.CONSTANT_ALPHA,[lu]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(N,de,Y,we,xe,re,Ue,Ze,Tt,ht){if(N===Cn){m===!0&&(Ie(n.BLEND),m=!1);return}if(m===!1&&(ue(n.BLEND),m=!0),N!==Xh){if(N!==p||ht!==D){if((y!==mi||R!==mi)&&(n.blendEquation(n.FUNC_ADD),y=mi,R=mi),ht)switch(N){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ms:n.blendFunc(n.ONE,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",N);break}else switch(N){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ml:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",N);break}_=null,S=null,b=null,A=null,x.set(0,0,0),T=0,p=N,D=ht}return}xe=xe||de,re=re||Y,Ue=Ue||we,(de!==y||xe!==R)&&(n.blendEquationSeparate(Ge[de],Ge[xe]),y=de,R=xe),(Y!==_||we!==S||re!==b||Ue!==A)&&(n.blendFuncSeparate(Q[Y],Q[we],Q[re],Q[Ue]),_=Y,S=we,b=re,A=Ue),(Ze.equals(x)===!1||Tt!==T)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Tt),x.copy(Ze),T=Tt),p=N,D=!1}function te(N,de){N.side===Lt?Ie(n.CULL_FACE):ue(n.CULL_FACE);let Y=N.side===Kt;de&&(Y=!Y),be(Y),N.blending===Yi&&N.transparent===!1?oe(Cn):oe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const we=N.stencilWrite;o.setTest(we),we&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),L(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function _e(N){N!==Hh?(ue(n.CULL_FACE),N!==O&&(N===pl?n.cullFace(n.BACK):N===Vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),O=N}function He(N){N!==W&&(z&&n.lineWidth(N),W=N)}function L(N,de,Y){N?(ue(n.POLYGON_OFFSET_FILL),(I!==de||C!==Y)&&(I=de,C=Y,a.getReversed()&&(de=-de),n.polygonOffset(de,Y))):Ie(n.POLYGON_OFFSET_FILL)}function Xe(N){N?ue(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function Le(N){N===void 0&&(N=n.TEXTURE0+F-1),me!==N&&(n.activeTexture(N),me=N)}function Ve(N,de,Y){Y===void 0&&(me===null?Y=n.TEXTURE0+F-1:Y=me);let we=Me[Y];we===void 0&&(we={type:void 0,texture:void 0},Me[Y]=we),(we.type!==N||we.texture!==de)&&(me!==Y&&(n.activeTexture(Y),me=Y),n.bindTexture(N,de||Se[N]),we.type=N,we.texture=de)}function le(){const N=Me[me];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function w(){try{n.compressedTexImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function M(){try{n.texSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function k(){try{n.texSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function he(){try{n.texStorage2D(...arguments)}catch(N){it("WebGLState:",N)}}function pe(){try{n.texStorage3D(...arguments)}catch(N){it("WebGLState:",N)}}function q(){try{n.texImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function J(){try{n.texImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function Te(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function Re(N,de){f[N]!==de&&(n.pixelStorei(N,de),f[N]=de)}function ge(N){rt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function fe(N){We.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),We.copy(N))}function qe(N,de){let Y=c.get(de);Y===void 0&&(Y=new WeakMap,c.set(de,Y));let we=Y.get(N);we===void 0&&(we=n.getUniformBlockIndex(de,N.name),Y.set(N,we))}function Je(N,de){const we=c.get(de).get(N);l.get(de)!==we&&(n.uniformBlockBinding(de,we,N.__bindingPointIndex),l.set(de,we))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},me=null,Me={},h={},d=new WeakMap,g=[],v=null,m=!1,p=null,y=null,_=null,S=null,R=null,b=null,A=null,x=new Oe(0,0,0),T=0,D=!1,P=null,O=null,W=null,I=null,C=null,rt.set(0,0,n.canvas.width,n.canvas.height),We.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:Ie,bindFramebuffer:ke,drawBuffers:Be,useProgram:st,setBlending:oe,setMaterial:te,setFlipSided:be,setCullFace:_e,setLineWidth:He,setPolygonOffset:L,setScissorTest:Xe,activeTexture:Le,bindTexture:Ve,unbindTexture:le,compressedTexImage2D:lt,compressedTexImage3D:w,texImage2D:q,texImage3D:J,pixelStorei:Re,getParameter:Te,updateUBOMapping:qe,uniformBlockBinding:Je,texStorage2D:he,texStorage3D:pe,texSubImage2D:M,texSubImage3D:k,compressedTexSubImage2D:Z,compressedTexSubImage3D:ie,scissor:ge,viewport:fe,reset:ot}}function $g(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,f=new Set;let h;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,M){return g?new OffscreenCanvas(w,M):wr("canvas")}function m(w,M,k){let Z=1;const ie=lt(w);if((ie.width>k||ie.height>k)&&(Z=k/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const he=Math.floor(Z*ie.width),pe=Math.floor(Z*ie.height);h===void 0&&(h=v(he,pe));const q=M?v(he,pe):h;return q.width=he,q.height=pe,q.getContext("2d").drawImage(w,0,0,he,pe),ze("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+pe+")."),q}else return"data"in w&&ze("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function p(w){return w.generateMipmaps}function y(w){n.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,M,k,Z,ie,he=!1){if(w!==null){if(n[w]!==void 0)return n[w];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe;Z&&(pe=e.get("EXT_texture_norm16"),pe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=M;if(M===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8),k===n.UNSIGNED_SHORT&&pe&&(q=pe.R16_EXT),k===n.SHORT&&pe&&(q=pe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),M===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8),k===n.UNSIGNED_SHORT&&pe&&(q=pe.RG16_EXT),k===n.SHORT&&pe&&(q=pe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&pe&&(q=pe.RGB16_EXT),k===n.SHORT&&pe&&(q=pe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),M===n.RGBA){const J=he?ws:nt.getTransfer(ie);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=J===ct?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&pe&&(q=pe.RGBA16_EXT),k===n.SHORT&&pe&&(q=pe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function R(w,M){let k;return w?M===null||M===xn||M===Er?k=n.DEPTH24_STENCIL8:M===wn?k=n.DEPTH32F_STENCIL8:M===br&&(k=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xn||M===Er?k=n.DEPTH_COMPONENT24:M===wn?k=n.DEPTH_COMPONENT32F:M===br&&(k=n.DEPTH_COMPONENT16),k}function b(w,M){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Dt&&w.minFilter!==kt?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){const M=w.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&f.delete(M)}function x(w){const M=w.target;M.removeEventListener("dispose",x),P(M)}function T(w){const M=i.get(w);if(M.__webglInit===void 0)return;const k=w.source,Z=d.get(k);if(Z){const ie=Z[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&D(w),Object.keys(Z).length===0&&d.delete(k)}i.remove(w)}function D(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const k=w.source,Z=d.get(k);delete Z[M.__cacheKey],a.memory.textures--}function P(w){const M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ie=0;ie<M.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=w.textures;for(let Z=0,ie=k.length;Z<ie;Z++){const he=i.get(k[Z]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(k[Z])}i.remove(w)}let O=0;function W(){O=0}function I(){return O}function C(w){O=w}function F(){const w=O;return w>=r.maxTextures&&ze("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),O+=1,w}function z(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function ee(w,M){const k=i.get(w);if(w.isVideoTexture&&Ve(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){const Z=w.image;if(Z===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(k,w,M);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function ne(w,M){const k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){Ie(k,w,M);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function me(w,M){const k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){Ie(k,w,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function Me(w,M){const k=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&k.__version!==w.version){ke(k,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}const Pe={[Ss]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[ka]:n.MIRRORED_REPEAT},Ke={[Dt]:n.NEAREST,[uu]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Gs]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},rt={[pu]:n.NEVER,[vu]:n.ALWAYS,[mu]:n.LESS,[zo]:n.LEQUAL,[gu]:n.EQUAL,[ko]:n.GEQUAL,[xu]:n.GREATER,[_u]:n.NOTEQUAL};function We(w,M){if(M.type===wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===kt||M.magFilter===Gs||M.magFilter===Br||M.magFilter===xi||M.minFilter===kt||M.minFilter===Gs||M.minFilter===Br||M.minFilter===xi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Pe[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Pe[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Pe[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Ke[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Ke[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,rt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Dt||M.minFilter!==Br&&M.minFilter!==xi||M.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function j(w,M){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));const Z=M.source;let ie=d.get(Z);ie===void 0&&(ie={},d.set(Z,ie));const he=z(M);if(he!==w.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ie[he].usedTimes++;const pe=ie[w.__cacheKey];pe!==void 0&&(ie[w.__cacheKey].usedTimes--,pe.usedTimes===0&&D(M)),w.__cacheKey=he,w.__webglTexture=ie[he].texture}return k}function Se(w,M,k){return Math.floor(Math.floor(w/k)/M)}function ue(w,M,k,Z){const he=w.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,Z,M.data);else{he.sort((Re,ge)=>Re.start-ge.start);let pe=0;for(let Re=1;Re<he.length;Re++){const ge=he[pe],fe=he[Re],qe=ge.start+ge.count,Je=Se(fe.start,M.width,4),ot=Se(ge.start,M.width,4);fe.start<=qe+1&&Je===ot&&Se(fe.start+fe.count-1,M.width,4)===Je?ge.count=Math.max(ge.count,fe.start+fe.count-ge.start):(++pe,he[pe]=fe)}he.length=pe+1;const q=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Re=0,ge=he.length;Re<ge;Re++){const fe=he[Re],qe=Math.floor(fe.start/4),Je=Math.ceil(fe.count/4),ot=qe%M.width,N=Math.floor(qe/M.width),de=Je,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),t.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,ot,N,de,Y,k,Z,M.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function Ie(w,M,k){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);const ie=j(w,M),he=M.source;t.bindTexture(Z,w.__webglTexture,n.TEXTURE0+k);const pe=i.get(he);if(he.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const Y=nt.getPrimaries(nt.workingColorSpace),we=M.colorSpace===si?null:nt.getPrimaries(M.colorSpace),xe=M.colorSpace===si||Y===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=m(M.image,!1,r.maxTextureSize);J=le(M,J);const Te=s.convert(M.format,M.colorSpace),Re=s.convert(M.type);let ge=S(M.internalFormat,Te,Re,M.normalized,M.colorSpace,M.isVideoTexture);We(Z,M);let fe;const qe=M.mipmaps,Je=M.isVideoTexture!==!0,ot=pe.__version===void 0||ie===!0,N=he.dataReady,de=b(M,J);if(M.isDepthTexture)ge=R(M.format===_i,M.type),ot&&(Je?t.texStorage2D(n.TEXTURE_2D,1,ge,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,ge,J.width,J.height,0,Te,Re,null));else if(M.isDataTexture)if(qe.length>0){Je&&ot&&t.texStorage2D(n.TEXTURE_2D,de,ge,qe[0].width,qe[0].height);for(let Y=0,we=qe.length;Y<we;Y++)fe=qe[Y],Je?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,fe.width,fe.height,Te,Re,fe.data):t.texImage2D(n.TEXTURE_2D,Y,ge,fe.width,fe.height,0,Te,Re,fe.data);M.generateMipmaps=!1}else Je?(ot&&t.texStorage2D(n.TEXTURE_2D,de,ge,J.width,J.height),N&&ue(M,J,Te,Re)):t.texImage2D(n.TEXTURE_2D,0,ge,J.width,J.height,0,Te,Re,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Je&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ge,qe[0].width,qe[0].height,J.depth);for(let Y=0,we=qe.length;Y<we;Y++)if(fe=qe[Y],M.format!==hn)if(Te!==null)if(Je){if(N)if(M.layerUpdates.size>0){const xe=jl(fe.width,fe.height,M.format,M.type);for(const re of M.layerUpdates){const Ue=fe.data.subarray(re*xe/fe.data.BYTES_PER_ELEMENT,(re+1)*xe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,re,fe.width,fe.height,1,Te,Ue)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,fe.width,fe.height,J.depth,Te,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ge,fe.width,fe.height,J.depth,0,fe.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,fe.width,fe.height,J.depth,Te,Re,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ge,fe.width,fe.height,J.depth,0,Te,Re,fe.data)}else{Je&&ot&&t.texStorage2D(n.TEXTURE_2D,de,ge,qe[0].width,qe[0].height);for(let Y=0,we=qe.length;Y<we;Y++)fe=qe[Y],M.format!==hn?Te!==null?Je?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,fe.width,fe.height,Te,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ge,fe.width,fe.height,0,fe.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,fe.width,fe.height,Te,Re,fe.data):t.texImage2D(n.TEXTURE_2D,Y,ge,fe.width,fe.height,0,Te,Re,fe.data)}else if(M.isDataArrayTexture)if(Je){if(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ge,J.width,J.height,J.depth),N)if(M.layerUpdates.size>0){const Y=jl(J.width,J.height,M.format,M.type);for(const we of M.layerUpdates){const xe=J.data.subarray(we*Y/J.data.BYTES_PER_ELEMENT,(we+1)*Y/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,J.width,J.height,1,Te,Re,xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Te,Re,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,J.width,J.height,J.depth,0,Te,Re,J.data);else if(M.isData3DTexture)Je?(ot&&t.texStorage3D(n.TEXTURE_3D,de,ge,J.width,J.height,J.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Te,Re,J.data)):t.texImage3D(n.TEXTURE_3D,0,ge,J.width,J.height,J.depth,0,Te,Re,J.data);else if(M.isFramebufferTexture){if(ot)if(Je)t.texStorage2D(n.TEXTURE_2D,de,ge,J.width,J.height);else{let Y=J.width,we=J.height;for(let xe=0;xe<de;xe++)t.texImage2D(n.TEXTURE_2D,xe,ge,Y,we,0,Te,Re,null),Y>>=1,we>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),J.parentNode!==Y){Y.appendChild(J),f.add(M),Y.onpaint=Ze=>{const Tt=Ze.changedElements;for(const ht of f)Tt.includes(ht.image)&&(ht.needsUpdate=!0)},Y.requestPaint();return}const we=0,xe=n.RGBA,re=n.RGBA,Ue=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,we,xe,re,Ue,J),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Je&&ot){const Y=lt(qe[0]);t.texStorage2D(n.TEXTURE_2D,de,ge,Y.width,Y.height)}for(let Y=0,we=qe.length;Y<we;Y++)fe=qe[Y],Je?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Te,Re,fe):t.texImage2D(n.TEXTURE_2D,Y,ge,Te,Re,fe);M.generateMipmaps=!1}else if(Je){if(ot){const Y=lt(J);t.texStorage2D(n.TEXTURE_2D,de,ge,Y.width,Y.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Re,J)}else t.texImage2D(n.TEXTURE_2D,0,ge,Te,Re,J);p(M)&&y(Z),pe.__version=he.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ke(w,M,k){if(M.image.length!==6)return;const Z=j(w,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);const he=i.get(ie);if(ie.version!==he.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);const pe=nt.getPrimaries(nt.workingColorSpace),q=M.colorSpace===si?null:nt.getPrimaries(M.colorSpace),J=M.colorSpace===si||pe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const Te=M.isCompressedTexture||M.image[0].isCompressedTexture,Re=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let re=0;re<6;re++)!Te&&!Re?ge[re]=m(M.image[re],!0,r.maxCubemapSize):ge[re]=Re?M.image[re].image:M.image[re],ge[re]=le(M,ge[re]);const fe=ge[0],qe=s.convert(M.format,M.colorSpace),Je=s.convert(M.type),ot=S(M.internalFormat,qe,Je,M.normalized,M.colorSpace),N=M.isVideoTexture!==!0,de=he.__version===void 0||Z===!0,Y=ie.dataReady;let we=b(M,fe);We(n.TEXTURE_CUBE_MAP,M);let xe;if(Te){N&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ot,fe.width,fe.height);for(let re=0;re<6;re++){xe=ge[re].mipmaps;for(let Ue=0;Ue<xe.length;Ue++){const Ze=xe[Ue];M.format!==hn?qe!==null?N?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,0,0,Ze.width,Ze.height,qe,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,ot,Ze.width,Ze.height,0,Ze.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,0,0,Ze.width,Ze.height,qe,Je,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,ot,Ze.width,Ze.height,0,qe,Je,Ze.data)}}}else{if(xe=M.mipmaps,N&&de){xe.length>0&&we++;const re=lt(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ot,re.width,re.height)}for(let re=0;re<6;re++)if(Re){N?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge[re].width,ge[re].height,qe,Je,ge[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ot,ge[re].width,ge[re].height,0,qe,Je,ge[re].data);for(let Ue=0;Ue<xe.length;Ue++){const Tt=xe[Ue].image[re].image;N?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,0,0,Tt.width,Tt.height,qe,Je,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,ot,Tt.width,Tt.height,0,qe,Je,Tt.data)}}else{N?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,qe,Je,ge[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ot,qe,Je,ge[re]);for(let Ue=0;Ue<xe.length;Ue++){const Ze=xe[Ue];N?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,0,0,qe,Je,Ze.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,ot,qe,Je,Ze.image[re])}}}p(M)&&y(n.TEXTURE_CUBE_MAP),he.__version=ie.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Be(w,M,k,Z,ie,he){const pe=s.convert(k.format,k.colorSpace),q=s.convert(k.type),J=S(k.internalFormat,pe,q,k.normalized,k.colorSpace),Te=i.get(M),Re=i.get(k);if(Re.__renderTarget=M,!Te.__hasExternalTextures){const ge=Math.max(1,M.width>>he),fe=Math.max(1,M.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,J,ge,fe,M.depth,0,pe,q,null):t.texImage2D(ie,he,J,ge,fe,0,pe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,Re.__webglTexture,0,Xe(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,Re.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(w,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const Z=M.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,he=R(M.stencilBuffer,ie),pe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Le(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(M),he,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,w)}else{const Z=M.textures;for(let ie=0;ie<Z.length;ie++){const he=Z[ie],pe=s.convert(he.format,he.colorSpace),q=s.convert(he.type),J=S(he.internalFormat,pe,q,he.normalized,he.colorSpace);Le(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(M),J,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(w,M,k){const Z=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=i.get(M.depthTexture);if(ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,M.depthTexture.addEventListener("dispose",A)),ie.__webglTexture===void 0){ie.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),We(n.TEXTURE_CUBE_MAP,M.depthTexture);const Te=s.convert(M.depthTexture.format),Re=s.convert(M.depthTexture.type);let ge;M.depthTexture.format===Pn?ge=n.DEPTH_COMPONENT24:M.depthTexture.format===_i&&(ge=n.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ge,M.width,M.height,0,Te,Re,null)}}else ee(M.depthTexture,0);const he=ie.__webglTexture,pe=Xe(M),q=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,J=M.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Pn)Le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,q,he,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,J,q,he,0);else if(M.depthTexture.format===_i)Le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,q,he,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,J,q,he,0);else throw new Error("Unknown depthTexture format")}function Q(w){const M=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const Z=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=Z}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let Z=0;Z<6;Z++)Ge(M.__webglFramebuffer[Z],w,Z);else{const Z=w.texture.mipmaps;Z&&Z.length>0?Ge(M.__webglFramebuffer[0],w,0):Ge(M.__webglFramebuffer,w,0)}else if(k){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),st(M.__webglDepthbuffer[Z],w,!1);else{const ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}else{const Z=w.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),st(M.__webglDepthbuffer,w,!1);else{const ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(w,M,k){const Z=i.get(w);M!==void 0&&Be(Z.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Q(w)}function te(w){const M=w.texture,k=i.get(w),Z=i.get(M);w.addEventListener("dispose",x);const ie=w.textures,he=w.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,a.memory.textures++),he){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[q][J]=n.createFramebuffer()}else k.__webglFramebuffer[q]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<M.mipmaps.length;q++)k.__webglFramebuffer[q]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(pe)for(let q=0,J=ie.length;q<J;q++){const Te=i.get(ie[q]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&Le(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<ie.length;q++){const J=ie[q];k.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[q]);const Te=s.convert(J.format,J.colorSpace),Re=s.convert(J.type),ge=S(J.internalFormat,Te,Re,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),fe=Xe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ge,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,k.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),st(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),We(n.TEXTURE_CUBE_MAP,M);for(let q=0;q<6;q++)if(M.mipmaps&&M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Be(k.__webglFramebuffer[q][J],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else Be(k.__webglFramebuffer[q],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);p(M)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let q=0,J=ie.length;q<J;q++){const Te=ie[q],Re=i.get(Te);let ge=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,Re.__webglTexture),We(ge,Te),Be(k.__webglFramebuffer,w,Te,n.COLOR_ATTACHMENT0+q,ge,0),p(Te)&&y(ge)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,Z.__webglTexture),We(q,M),M.mipmaps&&M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Be(k.__webglFramebuffer[J],w,M,n.COLOR_ATTACHMENT0,q,J);else Be(k.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,q,0);p(M)&&y(q),t.unbindTexture()}w.depthBuffer&&Q(w)}function be(w){const M=w.textures;for(let k=0,Z=M.length;k<Z;k++){const ie=M[k];if(p(ie)){const he=_(w),pe=i.get(ie).__webglTexture;t.bindTexture(he,pe),y(he),t.unbindTexture()}}}const _e=[],He=[];function L(w){if(w.samples>0){if(Le(w)===!1){const M=w.textures,k=w.width,Z=w.height;let ie=n.COLOR_BUFFER_BIT;const he=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(w),q=M.length>1;if(q)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);const J=w.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[Te]);const Re=i.get(M[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,ie,n.NEAREST),l===!0&&(_e.length=0,He.length=0,_e.push(n.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.resolveDepthBuffer===!1&&(_e.push(he),He.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,He)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,pe.__webglColorRenderbuffer[Te]);const Re=i.get(M[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Xe(w){return Math.min(r.maxSamples,w.samples)}function Le(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ve(w){const M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function le(w,M){const k=w.colorSpace,Z=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Ts&&k!==si&&(nt.getTransfer(k)===ct?(Z!==hn||ie!==jt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",k)),M}function lt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=W,this.getTextureUnits=I,this.setTextureUnits=C,this.setTexture2D=ee,this.setTexture2DArray=ne,this.setTexture3D=me,this.setTextureCube=Me,this.rebindTextures=oe,this.setupRenderTarget=te,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Le,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Kg(n,e){function t(i,r=si){let s;const a=nt.getTransfer(r);if(i===jt)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===No)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vc)return n.BYTE;if(i===Wc)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===Io)return n.INT;if(i===xn)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===Qt)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Zc)return n.RGB;if(i===hn)return n.RGBA;if(i===Pn)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===$c)return n.RED;if(i===Fo)return n.RED_INTEGER;if(i===Mi)return n.RG;if(i===Oo)return n.RG_INTEGER;if(i===Bo)return n.RGBA_INTEGER;if(i===ps||i===ms||i===gs||i===xs)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ms)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Ha||i===Va||i===Wa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===$a||i===ys||i===Ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xa||i===qa)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ya)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Za)return s.COMPRESSED_R11_EAC;if(i===$a)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ys)return s.COMPRESSED_RG11_EAC;if(i===Ka)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ja||i===ja||i===Qa||i===eo||i===to||i===no||i===io||i===ro||i===so||i===ao||i===oo||i===lo||i===co||i===ho)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ja)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===to)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===no)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===io)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===so)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ao)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===co)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ho)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===fo||i===po)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===uo)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===po)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mo||i===go||i===bs||i===xo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===mo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===go)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`;class Qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new rh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new It({vertexShader:Jg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ex extends bi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Qg,p={},y=t.getContextAttributes();let _=null,S=null;const R=[],b=[],A=new ce;let x=null;const T=new cn;T.viewport=new St;const D=new cn;D.viewport=new St;const P=[T,D],O=new cd;let W=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Se=R[j];return Se===void 0&&(Se=new Ys,R[j]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(j){let Se=R[j];return Se===void 0&&(Se=new Ys,R[j]=Se),Se.getGripSpace()},this.getHand=function(j){let Se=R[j];return Se===void 0&&(Se=new Ys,R[j]=Se),Se.getHandSpace()};function C(j){const Se=b.indexOf(j.inputSource);if(Se===-1)return;const ue=R[Se];ue!==void 0&&(ue.update(j.inputSource,j.frame,c||a),ue.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",z);for(let j=0;j<R.length;j++){const Se=b[j];Se!==null&&(b[j]=null,R[j].disconnect(Se))}W=null,I=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(_),d=null,h=null,f=null,r=null,S=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",F),r.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ie=null,ke=null;y.depth&&(ke=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?_i:Pn,Ie=y.stencil?Er:xn);const Be={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Yt(h.textureWidth,h.textureHeight,{format:hn,type:jt,depthTexture:new Si(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Yt(d.framebufferWidth,d.framebufferHeight,{format:hn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(j){for(let Se=0;Se<j.removed.length;Se++){const ue=j.removed[Se],Ie=b.indexOf(ue);Ie>=0&&(b[Ie]=null,R[Ie].disconnect(ue))}for(let Se=0;Se<j.added.length;Se++){const ue=j.added[Se];let Ie=b.indexOf(ue);if(Ie===-1){for(let Be=0;Be<R.length;Be++)if(Be>=b.length){b.push(ue),Ie=Be;break}else if(b[Be]===null){b[Be]=ue,Ie=Be;break}if(Ie===-1)break}const ke=R[Ie];ke&&ke.connect(ue)}}const ee=new U,ne=new U;function me(j,Se,ue){ee.setFromMatrixPosition(Se.matrixWorld),ne.setFromMatrixPosition(ue.matrixWorld);const Ie=ee.distanceTo(ne),ke=Se.projectionMatrix.elements,Be=ue.projectionMatrix.elements,st=ke[14]/(ke[10]-1),Ge=ke[14]/(ke[10]+1),Q=(ke[9]+1)/ke[5],oe=(ke[9]-1)/ke[5],te=(ke[8]-1)/ke[0],be=(Be[8]+1)/Be[0],_e=st*te,He=st*be,L=Ie/(-te+be),Xe=L*-te;if(Se.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Xe),j.translateZ(L),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ke[10]===-1)j.projectionMatrix.copy(Se.projectionMatrix),j.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const Le=st+L,Ve=Ge+L,le=_e-Xe,lt=He+(Ie-Xe),w=Q*Ge/Ve*Le,M=oe*Ge/Ve*Le;j.projectionMatrix.makePerspective(le,lt,w,M,Le,Ve),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Me(j,Se){Se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let Se=j.near,ue=j.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),O.near=D.near=T.near=Se,O.far=D.far=T.far=ue,(W!==O.near||I!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,I=O.far),O.layers.mask=j.layers.mask|6,T.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;const Ie=j.parent,ke=O.cameras;Me(O,Ie);for(let Be=0;Be<ke.length;Be++)Me(ke[Be],Ie);ke.length===2?me(O,T,D):O.projectionMatrix.copy(T.projectionMatrix),Pe(j,O,Ie)};function Pe(j,Se,ue){ue===null?j.matrix.copy(Se.matrixWorld):(j.matrix.copy(ue.matrixWorld),j.matrix.invert(),j.matrix.multiply(Se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Se.projectionMatrix),j.projectionMatrixInverse.copy(Se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ar*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(j){return p[j]};let Ke=null;function rt(j,Se){if(u=Se.getViewerPose(c||a),g=Se,u!==null){const ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ie=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let Ge=0;Ge<ue.length;Ge++){const Q=ue[Ge];let oe=null;if(d!==null)oe=d.getViewport(Q);else{const be=f.getViewSubImage(h,Q);oe=be.viewport,Ge===0&&(e.setRenderTargetTextures(S,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(S))}let te=P[Ge];te===void 0&&(te=new cn,te.layers.enable(Ge),te.viewport=new St,P[Ge]=te),te.matrix.fromArray(Q.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Q.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(oe.x,oe.y,oe.width,oe.height),Ge===0&&(O.matrix.copy(te.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(te)}const ke=r.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Ge=f.getDepthInformation(ue[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,r.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Ge=0;Ge<ue.length;Ge++){const Q=ue[Ge].camera;if(Q){let oe=p[Q];oe||(oe=new rh,p[Q]=oe);const te=f.getCameraImage(Q);oe.sourceTexture=te}}}}for(let ue=0;ue<R.length;ue++){const Ie=b[ue],ke=R[ue];Ie!==null&&ke!==void 0&&ke.update(Ie,Se,c||a)}Ke&&Ke(j,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),g=null}const We=new _h;We.setAnimationLoop(rt),this.setAnimationLoop=function(j){Ke=j},this.dispose=function(){}}}const tx=new pt,Th=new Ye;Th.set(-1,0,0,0,1,0,0,0,1);function nx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ph(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,S=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Th),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ix(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const S=_.program;i.uniformBlockBinding(y,S)}function c(y,_){let S=r[y.id];S===void 0&&(g(y),S=u(y),r[y.id]=S,y.addEventListener("dispose",m));const R=_.program;i.updateUBOMapping(y,R);const b=e.render.frame;s[y.id]!==b&&(h(y),s[y.id]=b)}function u(y){const _=f();y.__bindingPointIndex=_;const S=n.createBuffer(),R=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,S),S}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const _=r[y.id],S=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,A=S.length;b<A;b++){const x=Array.isArray(S[b])?S[b]:[S[b]];for(let T=0,D=x.length;T<D;T++){const P=x[T];if(d(P,b,T,R)===!0){const O=P.__offset,W=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let C=0;C<W.length;C++){const F=W[C],z=v(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,O+I,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):ArrayBuffer.isView(F)?P.__data.set(new F.constructor(F.buffer,F.byteOffset,P.__data.length)):(F.toArray(P.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,_,S,R){const b=y.value,A=_+"_"+S;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:ArrayBuffer.isView(b)?R[A]=b.slice():R[A]=b.clone(),!0;{const x=R[A];if(typeof b=="number"||typeof b=="boolean"){if(x!==b)return R[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(x.equals(b)===!1)return x.copy(b),!0}}return!1}function g(y){const _=y.uniforms;let S=0;const R=16;for(let A=0,x=_.length;A<x;A++){const T=Array.isArray(_[A])?_[A]:[_[A]];for(let D=0,P=T.length;D<P;D++){const O=T[D],W=Array.isArray(O.value)?O.value:[O.value];for(let I=0,C=W.length;I<C;I++){const F=W[I],z=v(F),ee=S%R,ne=ee%z.boundary,me=ee+ne;S+=ne,me!==0&&R-me<z.storage&&(S+=R-me),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=z.storage}}}const b=S%R;return b>0&&(S+=R-b),y.__size=S,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}const rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function sx(){return En===null&&(En=new nh(rx,16,16,Mi,Qt),En.name="DFG_LUT",En.minFilter=kt,En.magFilter=kt,En.wrapS=Hn,En.wrapT=Hn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class ax{constructor(e={}){const{canvas:t=Su(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=jt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const v=d,m=new Set([Bo,Oo,Fo]),p=new Set([jt,xn,br,Er,Uo,No]),y=new Uint32Array(4),_=new Int32Array(4),S=new U;let R=null,b=null;const A=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let P=!1,O=null;this._outputColorSpace=Jt;let W=0,I=0,C=null,F=-1,z=null;const ee=new St,ne=new St;let me=null;const Me=new Oe(0);let Pe=0,Ke=t.width,rt=t.height,We=1,j=null,Se=null;const ue=new St(0,0,Ke,rt),Ie=new St(0,0,Ke,rt);let ke=!1;const Be=new Xo;let st=!1,Ge=!1;const Q=new pt,oe=new U,te=new St,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function He(){return C===null?We:1}let L=i;function Xe(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${To}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),L===null){const B="webgl2";if(L=Xe(B,E),L===null)throw Xe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw it("WebGLRenderer: "+E.message),E}let Le,Ve,le,lt,w,M,k,Z,ie,he,pe,q,J,Te,Re,ge,fe,qe,Je,ot,N,de,Y;function we(){Le=new sm(L),Le.init(),N=new Kg(L,Le),Ve=new J0(L,Le,e,N),le=new Zg(L,Le),Ve.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),lt=new lm(L),w=new Ug,M=new $g(L,Le,le,w,Ve,N,lt),k=new rm(D),Z=new fd(L),de=new $0(L,Z),ie=new am(L,Z,lt,de),he=new hm(L,ie,Z,de,lt),qe=new cm(L,Ve,M),Re=new j0(w),pe=new Ig(D,k,Le,Ve,de,Re),q=new nx(D,w),J=new Fg,Te=new Hg(Le),fe=new Z0(D,k,le,he,g,l),ge=new Yg(D,he,Ve),Y=new ix(L,lt,Ve,le),Je=new K0(L,Le,lt),ot=new om(L,Le,lt),lt.programs=pe.programs,D.capabilities=Ve,D.extensions=Le,D.properties=w,D.renderLists=J,D.shadowMap=ge,D.state=le,D.info=lt}we(),v!==jt&&(T=new fm(v,t.width,t.height,r,s));const xe=new ex(D,L);this.xr=xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(E){E!==void 0&&(We=E,this.setSize(Ke,rt,!1))},this.getSize=function(E){return E.set(Ke,rt)},this.setSize=function(E,B,X=!0){if(xe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ke=E,rt=B,t.width=Math.floor(E*We),t.height=Math.floor(B*We),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Ke*We,rt*We).floor()},this.setDrawingBufferSize=function(E,B,X){Ke=E,rt=B,We=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===jt){it("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){ze("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,B,X,G){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,B,X,G),le.viewport(ee.copy(ue).multiplyScalar(We).round())},this.getScissor=function(E){return E.copy(Ie)},this.setScissor=function(E,B,X,G){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,B,X,G),le.scissor(ne.copy(Ie).multiplyScalar(We).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(E){le.setScissorTest(ke=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,X=!0){let G=0;if(E){let H=!1;if(C!==null){const Ee=C.texture.format;H=m.has(Ee)}if(H){const Ee=C.texture.type,Ce=p.has(Ee),ye=fe.getClearColor(),De=fe.getClearAlpha(),Ne=ye.r,$e=ye.g,et=ye.b;Ce?(y[0]=Ne,y[1]=$e,y[2]=et,y[3]=De,L.clearBufferuiv(L.COLOR,0,y)):(_[0]=Ne,_[1]=$e,_[2]=et,_[3]=De,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}B&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),fe.dispose(),J.dispose(),Te.dispose(),w.dispose(),k.dispose(),he.dispose(),de.dispose(),Y.dispose(),pe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",al),xe.removeEventListener("sessionend",ol),ci.stop()};function re(E){E.preventDefault(),Sl("WebGLRenderer: Context Lost."),P=!0}function Ue(){Sl("WebGLRenderer: Context Restored."),P=!1;const E=lt.autoReset,B=ge.enabled,X=ge.autoUpdate,G=ge.needsUpdate,H=ge.type;we(),lt.autoReset=E,ge.enabled=B,ge.autoUpdate=X,ge.needsUpdate=G,ge.type=H}function Ze(E){it("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Tt(E){const B=E.target;B.removeEventListener("dispose",Tt),ht(B)}function ht(E){In(E),w.remove(E)}function In(E){const B=w.get(E).programs;B!==void 0&&(B.forEach(function(X){pe.releaseProgram(X)}),E.isShaderMaterial&&pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,G,H,Ee){B===null&&(B=be);const Ce=H.isMesh&&H.matrixWorld.determinant()<0,ye=Fh(E,B,X,G,H);le.setMaterial(G,Ce);let De=X.index,Ne=1;if(G.wireframe===!0){if(De=ie.getWireframeAttribute(X),De===void 0)return;Ne=2}const $e=X.drawRange,et=X.attributes.position;let Fe=$e.start*Ne,ut=($e.start+$e.count)*Ne;Ee!==null&&(Fe=Math.max(Fe,Ee.start*Ne),ut=Math.min(ut,(Ee.start+Ee.count)*Ne)),De!==null?(Fe=Math.max(Fe,0),ut=Math.min(ut,De.count)):et!=null&&(Fe=Math.max(Fe,0),ut=Math.min(ut,et.count));const wt=ut-Fe;if(wt<0||wt===1/0)return;de.setup(H,G,ye,X,De);let bt,ft=Je;if(De!==null&&(bt=Z.get(De),ft=ot,ft.setIndex(bt)),H.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*He()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(H.isLine){let Wt=G.linewidth;Wt===void 0&&(Wt=1),le.setLineWidth(Wt*He()),H.isLineSegments?ft.setMode(L.LINES):H.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else H.isPoints?ft.setMode(L.POINTS):H.isSprite&&ft.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Wt=H._multiDrawStarts,Ae=H._multiDrawCounts,en=H._multiDrawCount,at=De?Z.get(De).bytesPerElement:1,an=w.get(G).currentProgram.getUniforms();for(let yn=0;yn<en;yn++)an.setValue(L,"_gl_DrawID",yn),ft.render(Wt[yn]/at,Ae[yn])}else if(H.isInstancedMesh)ft.renderInstances(Fe,wt,H.count);else if(X.isInstancedBufferGeometry){const Wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Wt);ft.renderInstances(Fe,wt,Ae)}else ft.render(Fe,wt)};function Sn(E,B,X){E.transparent===!0&&E.side===Lt&&E.forceSinglePass===!1?(E.side=Kt,E.needsUpdate=!0,Or(E,B,X),E.side=Xn,E.needsUpdate=!0,Or(E,B,X),E.side=Lt):Or(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),b=Te.get(X),b.init(B),x.push(b),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights();const G=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const Ee=H.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const ye=Ee[Ce];Sn(ye,X,H),G.add(ye)}else Sn(Ee,X,H),G.add(Ee)}),b=x.pop(),G},this.compileAsync=function(E,B,X=null){const G=this.compile(E,B,X);return new Promise(H=>{function Ee(){if(G.forEach(function(Ce){w.get(Ce).currentProgram.isReady()&&G.delete(Ce)}),G.size===0){H(E);return}setTimeout(Ee,10)}Le.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Os=null;function Uh(E){Os&&Os(E)}function al(){ci.stop()}function ol(){ci.start()}const ci=new _h;ci.setAnimationLoop(Uh),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(E){Os=E,xe.setAnimationLoop(E),E===null?ci.stop():ci.start()},xe.addEventListener("sessionstart",al),xe.addEventListener("sessionend",ol),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(E,B);const X=xe.enabled===!0&&xe.isPresenting===!0,G=T!==null&&(C===null||X)&&T.begin(D,C);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(B),B=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(D,E,B,C),b=Te.get(E,x.length),b.init(B),b.state.textureUnits=M.getTextureUnits(),x.push(b),Q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Be.setFromProjectionMatrix(Q,An,B.reversedDepth),Ge=this.localClippingEnabled,st=Re.init(this.clippingPlanes,Ge),R=J.get(E,A.length),R.init(),A.push(R),xe.enabled===!0&&xe.isPresenting===!0){const Ce=D.xr.getDepthSensingMesh();Ce!==null&&Bs(Ce,B,-1/0,D.sortObjects)}Bs(E,B,0,D.sortObjects),R.finish(),D.sortObjects===!0&&R.sort(j,Se),_e=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,_e&&fe.addToRenderList(R,E),this.info.render.frame++,st===!0&&Re.beginShadows();const H=b.state.shadowsArray;if(ge.render(H,E,B),st===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&T.hasRenderPass())===!1){const Ce=R.opaque,ye=R.transmissive;if(b.setupLights(),B.isArrayCamera){const De=B.cameras;if(ye.length>0)for(let Ne=0,$e=De.length;Ne<$e;Ne++){const et=De[Ne];cl(Ce,ye,E,et)}_e&&fe.render(E);for(let Ne=0,$e=De.length;Ne<$e;Ne++){const et=De[Ne];ll(R,E,et,et.viewport)}}else ye.length>0&&cl(Ce,ye,E,B),_e&&fe.render(E),ll(R,E,B)}C!==null&&I===0&&(M.updateMultisampleRenderTarget(C),M.updateRenderTargetMipmap(C)),G&&T.end(D),E.isScene===!0&&E.onAfterRender(D,E,B),de.resetDefaultState(),F=-1,z=null,x.pop(),x.length>0?(b=x[x.length-1],M.setTextureUnits(b.state.textureUnits),st===!0&&Re.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?R=A[A.length-1]:R=null,O!==null&&O.renderEnd()};function Bs(E,B,X,G){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLightProbeGrid)b.pushLightProbeGrid(E);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Be.intersectsSprite(E)){G&&te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);const Ce=he.update(E),ye=E.material;ye.visible&&R.push(E,Ce,ye,X,te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Be.intersectsObject(E))){const Ce=he.update(E),ye=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),te.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),te.copy(Ce.boundingSphere.center)),te.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(ye)){const De=Ce.groups;for(let Ne=0,$e=De.length;Ne<$e;Ne++){const et=De[Ne],Fe=ye[et.materialIndex];Fe&&Fe.visible&&R.push(E,Ce,Fe,X,te.z,et)}}else ye.visible&&R.push(E,Ce,ye,X,te.z,null)}}const Ee=E.children;for(let Ce=0,ye=Ee.length;Ce<ye;Ce++)Bs(Ee[Ce],B,X,G)}function ll(E,B,X,G){const{opaque:H,transmissive:Ee,transparent:Ce}=E;b.setupLightsView(X),st===!0&&Re.setGlobalState(D.clippingPlanes,X),G&&le.viewport(ee.copy(G)),H.length>0&&Fr(H,B,X),Ee.length>0&&Fr(Ee,B,X),Ce.length>0&&Fr(Ce,B,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function cl(E,B,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const Fe=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Yt(1,1,{generateMipmaps:!0,type:Fe?Qt:jt,minFilter:xi,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const Ee=b.state.transmissionRenderTarget[G.id],Ce=G.viewport||ee;Ee.setSize(Ce.z*D.transmissionResolutionScale,Ce.w*D.transmissionResolutionScale);const ye=D.getRenderTarget(),De=D.getActiveCubeFace(),Ne=D.getActiveMipmapLevel();D.setRenderTarget(Ee),D.getClearColor(Me),Pe=D.getClearAlpha(),Pe<1&&D.setClearColor(16777215,.5),D.clear(),_e&&fe.render(X);const $e=D.toneMapping;D.toneMapping=gn;const et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),st===!0&&Re.setGlobalState(D.clippingPlanes,G),Fr(E,X,G),M.updateMultisampleRenderTarget(Ee),M.updateRenderTargetMipmap(Ee),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ut=0,wt=B.length;ut<wt;ut++){const bt=B[ut],{object:ft,geometry:Wt,material:Ae,group:en}=bt;if(Ae.side===Lt&&ft.layers.test(G.layers)){const at=Ae.side;Ae.side=Kt,Ae.needsUpdate=!0,hl(ft,X,G,Wt,Ae,en),Ae.side=at,Ae.needsUpdate=!0,Fe=!0}}Fe===!0&&(M.updateMultisampleRenderTarget(Ee),M.updateRenderTargetMipmap(Ee))}D.setRenderTarget(ye,De,Ne),D.setClearColor(Me,Pe),et!==void 0&&(G.viewport=et),D.toneMapping=$e}function Fr(E,B,X){const G=B.isScene===!0?B.overrideMaterial:null;for(let H=0,Ee=E.length;H<Ee;H++){const Ce=E[H],{object:ye,geometry:De,group:Ne}=Ce;let $e=Ce.material;$e.allowOverride===!0&&G!==null&&($e=G),ye.layers.test(X.layers)&&hl(ye,B,X,De,$e,Ne)}}function hl(E,B,X,G,H,Ee){E.onBeforeRender(D,B,X,G,H,Ee),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(D,B,X,G,E,Ee),H.transparent===!0&&H.side===Lt&&H.forceSinglePass===!1?(H.side=Kt,H.needsUpdate=!0,D.renderBufferDirect(X,B,G,H,E,Ee),H.side=Xn,H.needsUpdate=!0,D.renderBufferDirect(X,B,G,H,E,Ee),H.side=Lt):D.renderBufferDirect(X,B,G,H,E,Ee),E.onAfterRender(D,B,X,G,H,Ee)}function Or(E,B,X){B.isScene!==!0&&(B=be);const G=w.get(E),H=b.state.lights,Ee=b.state.shadowsArray,Ce=H.state.version,ye=pe.getParameters(E,H.state,Ee,B,X,b.state.lightProbeGridArray),De=pe.getProgramCacheKey(ye);let Ne=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;const $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=k.get(E.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",Tt),Ne=new Map,G.programs=Ne);let et=Ne.get(De);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Ce)return fl(E,ye),et}else ye.uniforms=pe.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,X,ye),E.onBeforeCompile(ye,D),et=pe.acquireProgram(ye,De),Ne.set(De,et),G.uniforms=ye.uniforms;const Fe=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=Re.uniform),fl(E,ye),G.needsLights=Bh(E),G.lightsStateVersion=Ce,G.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=et,G.uniformsList=null,et}function ul(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=_s.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function fl(E,B){const X=w.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Nh(E,B){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;S.setFromMatrixPosition(B.matrixWorld);for(let X=0,G=E.length;X<G;X++){const H=E[X];if(H.texture!==null&&H.boundingBox.containsPoint(S))return H}return null}function Fh(E,B,X,G,H){B.isScene!==!0&&(B=be),M.resetTextureUnits();const Ee=B.fog,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,ye=C===null?D.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:nt.workingColorSpace,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ne=k.get(G.envMap||Ce,De),$e=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,wt=!!X.morphAttributes.color;let bt=gn;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(bt=D.toneMapping);const ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Wt=ft!==void 0?ft.length:0,Ae=w.get(G),en=b.state.lights;if(st===!0&&(Ge===!0||E!==z)){const mt=E===z&&G.id===F;Re.setState(G,E,mt)}let at=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==en.state.version||Ae.outputColorSpace!==ye||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Ne||G.fog===!0&&Ae.fog!==Ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Re.numPlanes||Ae.numIntersection!==Re.numIntersection)||Ae.vertexAlphas!==$e||Ae.vertexTangents!==et||Ae.morphTargets!==Fe||Ae.morphNormals!==ut||Ae.morphColors!==wt||Ae.toneMapping!==bt||Ae.morphTargetsCount!==Wt||!!Ae.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Ae.__version=G.version);let an=Ae.currentProgram;at===!0&&(an=Or(G,B,H),O&&G.isNodeMaterial&&O.onUpdateProgram(G,an,Ae));let yn=!1,Zn=!1,wi=!1;const dt=an.getUniforms(),At=Ae.uniforms;if(le.useProgram(an.program)&&(yn=!0,Zn=!0,wi=!0),G.id!==F&&(F=G.id,Zn=!0),Ae.needsLights){const mt=Nh(b.state.lightProbeGridArray,H);Ae.lightProbeGrid!==mt&&(Ae.lightProbeGrid=mt,Zn=!0)}if(yn||z!==E){le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(L,"projectionMatrix",E.projectionMatrix),dt.setValue(L,"viewMatrix",E.matrixWorldInverse);const Kn=dt.map.cameraPosition;Kn!==void 0&&Kn.setValue(L,oe.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&dt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Zn=!0,wi=!0)}if(Ae.needsLights&&(en.state.directionalShadowMap.length>0&&dt.setValue(L,"directionalShadowMap",en.state.directionalShadowMap,M),en.state.spotShadowMap.length>0&&dt.setValue(L,"spotShadowMap",en.state.spotShadowMap,M),en.state.pointShadowMap.length>0&&dt.setValue(L,"pointShadowMap",en.state.pointShadowMap,M)),H.isSkinnedMesh){dt.setOptional(L,H,"bindMatrix"),dt.setOptional(L,H,"bindMatrixInverse");const mt=H.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),dt.setValue(L,"boneTexture",mt.boneTexture,M))}H.isBatchedMesh&&(dt.setOptional(L,H,"batchingTexture"),dt.setValue(L,"batchingTexture",H._matricesTexture,M),dt.setOptional(L,H,"batchingIdTexture"),dt.setValue(L,"batchingIdTexture",H._indirectTexture,M),dt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(L,"batchingColorTexture",H._colorsTexture,M));const $n=X.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&qe.update(H,X,an),(Zn||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,dt.setValue(L,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(At.envMapIntensity.value=B.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=sx()),Zn){if(dt.setValue(L,"toneMappingExposure",D.toneMappingExposure),Ae.needsLights&&Oh(At,wi),Ee&&G.fog===!0&&q.refreshFogUniforms(At,Ee),q.refreshMaterialUniforms(At,G,We,rt,b.state.transmissionRenderTarget[E.id]),Ae.needsLights&&Ae.lightProbeGrid){const mt=Ae.lightProbeGrid;At.probesSH.value=mt.texture,At.probesMin.value.copy(mt.boundingBox.min),At.probesMax.value.copy(mt.boundingBox.max),At.probesResolution.value.copy(mt.resolution)}_s.upload(L,ul(Ae),At,M)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_s.upload(L,ul(Ae),At,M),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(L,"center",H.center),dt.setValue(L,"modelViewMatrix",H.modelViewMatrix),dt.setValue(L,"normalMatrix",H.normalMatrix),dt.setValue(L,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){const mt=G.uniformsGroups;for(let Kn=0,Ai=mt.length;Kn<Ai;Kn++){const dl=mt[Kn];Y.update(dl,an),Y.bind(dl,an)}}return an}function Oh(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Bh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,X){const G=w.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),w.get(E.texture).__webglTexture=B,w.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const X=w.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};const zh=L.createFramebuffer();this.setRenderTarget=function(E,B=0,X=0){C=E,W=B,I=X;let G=null,H=!1,Ee=!1;if(E){const ye=w.get(E);if(ye.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(L.FRAMEBUFFER,ye.__webglFramebuffer),ee.copy(E.viewport),ne.copy(E.scissor),me=E.scissorTest,le.viewport(ee),le.scissor(ne),le.setScissorTest(me),F=-1;return}else if(ye.__webglFramebuffer===void 0)M.setupRenderTarget(E);else if(ye.__hasExternalTextures)M.rebindTextures(E,w.get(E.texture).__webglTexture,w.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const $e=E.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&w.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);const Ne=w.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?G=Ne[B][X]:G=Ne[B],H=!0):E.samples>0&&M.useMultisampledRTT(E)===!1?G=w.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[X]:G=Ne,ee.copy(E.viewport),ne.copy(E.scissor),me=E.scissorTest}else ee.copy(ue).multiplyScalar(We).floor(),ne.copy(Ie).multiplyScalar(We).floor(),me=ke;if(X!==0&&(G=zh),le.bindFramebuffer(L.FRAMEBUFFER,G)&&le.drawBuffers(E,G),le.viewport(ee),le.scissor(ne),le.setScissorTest(me),H){const ye=w.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,X)}else if(Ee){const ye=B;for(let De=0;De<E.textures.length;De++){const Ne=w.get(E.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,Ne.__webglTexture,X,ye)}}else if(E!==null&&X!==0){const ye=w.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,X)}F=-1},this.readRenderTargetPixels=function(E,B,X,G,H,Ee,Ce,ye=0){if(!(E&&E.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=w.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){le.bindFramebuffer(L.FRAMEBUFFER,De);try{const Ne=E.textures[ye],$e=Ne.format,et=Ne.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),!Ve.textureFormatReadable($e)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(et)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-G&&X>=0&&X<=E.height-H&&L.readPixels(B,X,G,H,N.convert($e),N.convert(et),Ee)}finally{const Ne=C!==null?w.get(C).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,G,H,Ee,Ce,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=w.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(B>=0&&B<=E.width-G&&X>=0&&X<=E.height-H){le.bindFramebuffer(L.FRAMEBUFFER,De);const Ne=E.textures[ye],$e=Ne.format,et=Ne.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),!Ve.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.bufferData(L.PIXEL_PACK_BUFFER,Ee.byteLength,L.STREAM_READ),L.readPixels(B,X,G,H,N.convert($e),N.convert(et),0);const ut=C!==null?w.get(C).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,ut);const wt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yu(L,wt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ee),L.deleteBuffer(Fe),L.deleteSync(wt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,X=0){const G=Math.pow(2,-X),H=Math.floor(E.image.width*G),Ee=Math.floor(E.image.height*G),Ce=B!==null?B.x:0,ye=B!==null?B.y:0;M.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ce,ye,H,Ee),le.unbindTexture()};const kh=L.createFramebuffer(),Gh=L.createFramebuffer();this.copyTextureToTexture=function(E,B,X=null,G=null,H=0,Ee=0){let Ce,ye,De,Ne,$e,et,Fe,ut,wt;const bt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(X!==null)Ce=X.max.x-X.min.x,ye=X.max.y-X.min.y,De=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,$e=X.min.y,et=X.isBox3?X.min.z:0;else{const At=Math.pow(2,-H);Ce=Math.floor(bt.width*At),ye=Math.floor(bt.height*At),E.isDataArrayTexture?De=bt.depth:E.isData3DTexture?De=Math.floor(bt.depth*At):De=1,Ne=0,$e=0,et=0}G!==null?(Fe=G.x,ut=G.y,wt=G.z):(Fe=0,ut=0,wt=0);const ft=N.convert(B.format),Wt=N.convert(B.type);let Ae;B.isData3DTexture?(M.setTexture3D(B,0),Ae=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(M.setTexture2DArray(B,0),Ae=L.TEXTURE_2D_ARRAY):(M.setTexture2D(B,0),Ae=L.TEXTURE_2D),le.activeTexture(L.TEXTURE0),le.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),le.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),le.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const en=le.getParameter(L.UNPACK_ROW_LENGTH),at=le.getParameter(L.UNPACK_IMAGE_HEIGHT),an=le.getParameter(L.UNPACK_SKIP_PIXELS),yn=le.getParameter(L.UNPACK_SKIP_ROWS),Zn=le.getParameter(L.UNPACK_SKIP_IMAGES);le.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),le.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),le.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),le.pixelStorei(L.UNPACK_SKIP_ROWS,$e),le.pixelStorei(L.UNPACK_SKIP_IMAGES,et);const wi=E.isDataArrayTexture||E.isData3DTexture,dt=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const At=w.get(E),$n=w.get(B),mt=w.get(At.__renderTarget),Kn=w.get($n.__renderTarget);le.bindFramebuffer(L.READ_FRAMEBUFFER,mt.__webglFramebuffer),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Ai=0;Ai<De;Ai++)wi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,w.get(E).__webglTexture,H,et+Ai),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,w.get(B).__webglTexture,Ee,wt+Ai)),L.blitFramebuffer(Ne,$e,Ce,ye,Fe,ut,Ce,ye,L.DEPTH_BUFFER_BIT,L.NEAREST);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||w.has(E)){const At=w.get(E),$n=w.get(B);le.bindFramebuffer(L.READ_FRAMEBUFFER,kh),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gh);for(let mt=0;mt<De;mt++)wi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.__webglTexture,H,et+mt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,At.__webglTexture,H),dt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$n.__webglTexture,Ee,wt+mt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$n.__webglTexture,Ee),H!==0?L.blitFramebuffer(Ne,$e,Ce,ye,Fe,ut,Ce,ye,L.COLOR_BUFFER_BIT,L.NEAREST):dt?L.copyTexSubImage3D(Ae,Ee,Fe,ut,wt+mt,Ne,$e,Ce,ye):L.copyTexSubImage2D(Ae,Ee,Fe,ut,Ne,$e,Ce,ye);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else dt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ae,Ee,Fe,ut,wt,Ce,ye,De,ft,Wt,bt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,Ee,Fe,ut,wt,Ce,ye,De,ft,bt.data):L.texSubImage3D(Ae,Ee,Fe,ut,wt,Ce,ye,De,ft,Wt,bt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ee,Fe,ut,Ce,ye,ft,Wt,bt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ee,Fe,ut,bt.width,bt.height,ft,bt.data):L.texSubImage2D(L.TEXTURE_2D,Ee,Fe,ut,Ce,ye,ft,Wt,bt);le.pixelStorei(L.UNPACK_ROW_LENGTH,en),le.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at),le.pixelStorei(L.UNPACK_SKIP_PIXELS,an),le.pixelStorei(L.UNPACK_SKIP_ROWS,yn),le.pixelStorei(L.UNPACK_SKIP_IMAGES,Zn),Ee===0&&B.generateMipmaps&&L.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(E){w.get(E).__webglFramebuffer===void 0&&M.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?M.setTextureCube(E,0):E.isData3DTexture?M.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?M.setTexture2DArray(E,0):M.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){W=0,I=0,C=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const ii={sun:16773842,sunIntensity:2.8,skyFill:14478335,groundFill:11117256,hemiIntensity:.55,ambient:11709901,ambientIntensity:.36,sunPosition:[-24,60,-19]},Vi={sun:16773846,sunLevel:1.06,shade:13617886,shadeLevel:.9,lo:.32,hi:.72},Wi={zenith:9422062,middle:13165303,horizon:16771564,glow:16772811,cloud:16249576,cloudShade:13884143},ae={asphalt:11118256,asphaltWorn:11710392,roadLine:16052974,sidewalk:12763083,sidewalkEdge:14078940,curb:13552598,tactile:15910207,drain:9144472,manhole:9407644,dirt:11839381,ballast:10130576,sleeper:7168088,rail:11973565,railSide:8156288,crossingDeck:12170944,barrierYellow:16107836,barrierBlack:3091251,signalBody:3617597,signalPole:15780159,trainBody:15659252,trainRoof:12172486,trainSkirt:6117992,trainStripe:14837823,trainGlass:7180456,trainDoor:15001324,bogie:4867923,wallCream:15918802,wallBeige:14931133,wallWarm:15257006,wallMint:13622994,wallBlue:13162212,wallPink:15783634,wallGrey:14276313,roofTile:6253434,roofTileWarm:8022627,roofDark:4871009,concrete:13486541,blockWall:13815498,woodDark:8019012,woodLight:12163187,glass:10470102,glassDark:7310241,shutter:12567497,awningRed:13191748,awningGreen:5214059,awningStripe:16117732,signBlue:2580134,signWhite:16316145,noren:3104138,poleConcrete:13223368,poleBand:14736602,wire:3880770,vendRed:14172986,vendBlue:3108789,mirrorOrange:15237434,mirrorFace:14214380,guardrail:14473428,bikeFrame:4153210,bikeFrame2:9061712,bikeMetal:10132132,tyre:3749181,cone:15229500,planter:11890778,leaf:6066006,leafDark:4156486,bin:5990002,catFur:14996928,crow:3025717,bark:9271164,barkLight:11244185,blossom:16170191,blossomLight:16636388,blossomDeep:14849203,petal:16567516},ox=[15222844,16098851,4165592,5223282,15917898,15232676,9400272,16249832,3100556,14710330,6211273,14240362],lx=`
varying vec3 vDir;
void main() {
	vDir = normalize( position );
	vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
	gl_Position = projectionMatrix * mvPosition;
	gl_Position.z = gl_Position.w; // pin to the far plane
}
`,cx=`
precision highp float;

varying vec3 vDir;

uniform vec3 uZenith;
uniform vec3 uMiddle;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uCloud;
uniform vec3 uCloudShade;
uniform vec3 uSunDir;
uniform float uTime;

float hash( vec2 p ) {
	p = fract( p * vec2( 233.34, 851.73 ) );
	p += dot( p, p + 23.45 );
	return fract( p.x * p.y );
}

float noise( vec2 p ) {
	vec2 i = floor( p );
	vec2 f = fract( p );
	f = f * f * ( 3.0 - 2.0 * f );
	float a = hash( i );
	float b = hash( i + vec2( 1.0, 0.0 ) );
	float c = hash( i + vec2( 0.0, 1.0 ) );
	float d = hash( i + vec2( 1.0, 1.0 ) );
	return mix( mix( a, b, f.x ), mix( c, d, f.x ), f.y );
}

float fbm( vec2 p ) {
	float v = 0.0;
	float amp = 0.5;
	mat2 rot = mat2( 0.8, 0.6, -0.6, 0.8 );
	for ( int i = 0; i < 5; i ++ ) {
		v += amp * noise( p );
		p = rot * p * 2.02;
		amp *= 0.5;
	}
	return v;
}

void main() {
	vec3 dir = normalize( vDir );
	float h = clamp( dir.y, -1.0, 1.0 );

	// Two-stage vertical ramp: hot pastel at the horizon, cooling upward.
	float lowT = smoothstep( -0.06, 0.30, h );
	float highT = smoothstep( 0.16, 0.78, h );
	vec3 col = mix( uHorizon, uMiddle, lowT );
	col = mix( col, uZenith, highT );

	// Warm bloom hugging the sun. Deliberately restrained — a blown-out sun
	// fights the flat cel shading rather than supporting it.
	float sd = max( dot( dir, normalize( uSunDir ) ), 0.0 );
	col = mix( col, uGlow, pow( sd, 7.0 ) * 0.42 );
	col = mix( col, uGlow, pow( sd, 90.0 ) * 0.30 );

	// Clouds. Project onto a plane above the viewer so they stretch toward
	// the horizon the way real cloud decks do.
	float above = max( h, 0.035 );
	vec2 uv = dir.xz / above;
	uv *= 0.22;
	uv += vec2( uTime * 0.0032, uTime * 0.0011 );

	float n = fbm( uv * 1.6 );
	float n2 = fbm( uv * 3.4 + 11.7 );
	float shelf = n * 0.76 + n2 * 0.24;

	// Posterise into body + a lower, brighter core: two flat tones, no gradient.
	float body = smoothstep( 0.455, 0.50, shelf );
	float core = smoothstep( 0.535, 0.58, shelf );

	// Fade clouds out near the horizon so the dome edge never shows a seam.
	float band = smoothstep( 0.02, 0.26, h ) * ( 1.0 - smoothstep( 0.75, 1.0, h ) * 0.35 );
	body *= band;
	core *= band;

	col = mix( col, uCloudShade, body * 0.92 );
	col = mix( col, uCloud, core * 0.96 );

	// Very faint paper-grain so large flat areas don't band on cheap panels.
	col += ( hash( gl_FragCoord.xy * 0.7 ) - 0.5 ) * 0.010;

	gl_FragColor = vec4( col, 1.0 );
	#include <colorspace_fragment>
}
`;function hx(n){const e={uZenith:{value:new Oe(Wi.zenith)},uMiddle:{value:new Oe(Wi.middle)},uHorizon:{value:new Oe(Wi.horizon)},uGlow:{value:new Oe(Wi.glow)},uCloud:{value:new Oe(Wi.cloud)},uCloudShade:{value:new Oe(Wi.cloudShade)},uSunDir:{value:n.clone().normalize()},uTime:{value:0}},t=new Bt(new Dr(1,32,20),new It({uniforms:e,vertexShader:lx,fragmentShader:cx,side:Kt,depthWrite:!1,depthTest:!1,fog:!1}));return t.name="sky",t.frustumCulled=!1,t.renderOrder=-1e3,t.onBeforeRender=(i,r,s)=>{t.position.copy(s.position)},t.userData.update=i=>{e.uTime.value=i},t}const yc=new pt,As=new pt,ux=new Ye,Rs=new Ln,bc=new qn,Cs=new U,Ec=new U,yr=new U,fx=new U(0,1,0);class Sa{constructor(e,t=4096){this.stride=e,this.data=new Float32Array(e*t),this.length=0}reserve(e){if(this.length+e<=this.data.length)return;let t=this.data.length||1024;for(;t<this.length+e;)t*=2;const i=new Float32Array(t);i.set(this.data.subarray(0,this.length)),this.data=i}finish(){return new sn(this.data.slice(0,this.length),this.stride)}}class dx{constructor(){this.pos=new Sa(3),this.nor=new Sa(3),this.uv=new Sa(2)}reserve(e){this.pos.reserve(e*3),this.nor.reserve(e*3),this.uv.reserve(e*2)}}const Tc=new Map;function zn(n,e){let t=Tc.get(n);return t||(t=wh(e()),Tc.set(n,t)),t}function wh(n){if(n.userData.__baked)return n;const e=n.index?n.toNonIndexed():n;for(const t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);if(e.attributes.normal||e.computeVertexNormals(),!e.attributes.uv){const t=e.attributes.position.count;e.setAttribute("uv",new sn(new Float32Array(t*2),2))}return e.clearGroups(),e.userData.__baked=!0,e}function ya(n){if(!n)return As.identity();const e=n.p||[0,0,0];bc.set(n.rx||0,n.ry||0,n.rz||0),Rs.setFromEuler(bc),Cs.set(e[0],e[1],e[2]);const t=n.s;return Array.isArray(t)?yr.set(t[0],t[1],t[2]):yr.set(t??1,t??1,t??1),As.compose(Cs,Rs,yr)}class Yn{constructor(e="batch",{chunk:t=0}={}){this.name=e,this.chunk=t,this.batches=new Map,this.stack=[new pt],this.loose=[]}get current(){return this.stack[this.stack.length-1]}at(e,t){const i=new pt().multiplyMatrices(this.current,ya(e));return this.stack.push(i),t(this),this.stack.pop(),this}_batch(e,t){let i=e;if(this.chunk>0){const s=t.elements;i=`${e.uuid}|${Math.floor(s[12]/this.chunk)}|${Math.floor(s[14]/this.chunk)}`}let r=this.batches.get(i);return r||(r={mat:e,batch:new dx},this.batches.set(i,r)),r.batch}bake(e,t,i){const r=wh(e),s=r.attributes.position,a=r.attributes.normal,o=r.attributes.uv,l=s.count,c=this._batch(t,i);c.reserve(l);const u=i.elements,f=ux.getNormalMatrix(i).elements,h=s.array,d=a.array,g=o.array,v=c.pos.data,m=c.nor.data,p=c.uv.data;let y=c.pos.length,_=c.nor.length,S=c.uv.length;for(let R=0;R<l;R++){const b=R*3,A=R*2,x=h[b],T=h[b+1],D=h[b+2];v[y++]=u[0]*x+u[4]*T+u[8]*D+u[12],v[y++]=u[1]*x+u[5]*T+u[9]*D+u[13],v[y++]=u[2]*x+u[6]*T+u[10]*D+u[14];const P=d[b],O=d[b+1],W=d[b+2];let I=f[0]*P+f[3]*O+f[6]*W,C=f[1]*P+f[4]*O+f[7]*W,F=f[2]*P+f[5]*O+f[8]*W;const z=Math.sqrt(I*I+C*C+F*F)||1;m[_++]=I/z,m[_++]=C/z,m[_++]=F/z,p[S++]=g[A],p[S++]=g[A+1]}return c.pos.length=y,c.nor.length=_,c.uv.length=S,this}add(e,t,i){return this.bake(e,t,yc.multiplyMatrices(this.current,ya(i)))}attach(e,t){const i=t?new pt().multiplyMatrices(this.current,ya(t)):this.current;return e.applyMatrix4(i),this.loose.push(e),e}locate(e=[0,0,0]){return new U(e[0],e[1],e[2]).applyMatrix4(this.current)}box(e,t){return this.add(zn("box",()=>new rr(1,1,1)),e,t)}boxOn(e,t){const i=Array.isArray(t.s)?t.s:[t.s,t.s,t.s],r=t.p||[0,0,0];return this.box(e,{...t,s:i,p:[r[0],r[1]+i[1]/2,r[2]]})}plane(e,t){return this.add(zn("plane",()=>new li(1,1)),e,t)}slab(e,t){const i=t.s||[1,1];return this.plane(e,{...t,rx:-Math.PI/2+(t.rx||0),s:[i[0],i[1],1]})}cyl(e,t){const i=t.seg||10,r=t.r??.5,s=t.h??1,a=t.r2;if(a!==void 0){const l=zn(`taper${r.toFixed(3)}|${a.toFixed(3)}|${s.toFixed(3)}|${i}|${t.open?1:0}`,()=>new $i(a,r,s,i,1,!!t.open));return this.add(l,e,{...t,s:void 0})}const o=zn(`cyl${i}${t.open?"o":""}`,()=>new $i(.5,.5,1,i,1,!!t.open));return this.add(o,e,{...t,s:[r*2,s,r*2]})}cone(e,t){const i=t.seg||8,r=zn(`cone${i}`,()=>new qo(.5,1,i)),s=t.r??.5,a=t.h??1;return this.add(r,e,{...t,s:[s*2,a,s*2]})}sphere(e,t){const i=t.w||10,r=t.hs||7,s=zn(`sph${i}x${r}`,()=>new Dr(.5,i,r)),a=t.r??.5,o=Array.isArray(t.s)?t.s:[a*2,a*2,a*2];return this.add(s,e,{...t,s:o})}torus(e,t){const i=t.seg||14,r=t.rseg||6,s=t.tube??.06,a=zn(`torus${i}x${r}x${s}`,()=>new Ko(.5,s,r,i)),o=t.r??.5;return this.add(a,e,{...t,s:[o*2,o*2,o*2]})}blob(e,t){const i=t.seed??1,r=t.w||7,s=t.hs||5,a=zn(`blob${i}x${r}x${s}`,()=>{const c=new Dr(.5,r,s),u=c.attributes.position,f=Ft(i*9781);for(let h=0;h<u.count;h++){const d=1+(f()-.5)*(t.jitter??.34);u.setXYZ(h,u.getX(h)*d,u.getY(h)*d,u.getZ(h)*d)}return c.computeVertexNormals(),c}),o=t.r??.5,l=Array.isArray(t.s)?t.s:[o*2,o*2,o*2];return this.add(a,e,{...t,s:l})}rod(e,t,i,r,s=6){const a=t[0],o=t[1],l=t[2],c=i[0]-a,u=i[1]-o,f=i[2]-l,h=Math.sqrt(c*c+u*u+f*f);if(h<1e-5)return this;Cs.set(c/h,u/h,f/h),Rs.setFromUnitVectors(fx,Cs),yr.set(r*2,h,r*2),Ec.set((a+i[0])/2,(o+i[1])/2,(l+i[2])/2),As.compose(Ec,Rs,yr);const d=zn(`cyl${s}`,()=>new $i(.5,.5,1,s,1,!1));return this.bake(d,e,yc.multiplyMatrices(this.current,As))}wire(e,t,i,r=.6,s=.022,a=8){let o=t[0],l=t[1],c=t[2];for(let u=1;u<=a;u++){const f=u/a,h=t[0]+(i[0]-t[0])*f,d=t[1]+(i[1]-t[1])*f-Math.sin(f*Math.PI)*r,g=t[2]+(i[2]-t[2])*f;this.rod(e,[o,l,c],[h,d,g],s,4),o=h,l=d,c=g}return this}shape(e,t,i,r={}){const s=new ch;s.moveTo(t[0][0],t[0][1]);for(let o=1;o<t.length;o++)s.lineTo(t[o][0],t[o][1]);s.closePath();const a=new $o(s,{depth:i,bevelEnabled:!1});return a.translate(0,0,-i/2),this.add(a,e,r),a.dispose(),this}build({castShadow:e=!0,receiveShadow:t=!0}={}){const i=new Rn;i.name=this.name;for(const{mat:r,batch:s}of this.batches.values()){if(s.pos.length===0)continue;const a=new Vt;a.setAttribute("position",s.pos.finish()),a.setAttribute("normal",s.nor.finish()),a.setAttribute("uv",s.uv.finish()),a.computeBoundingSphere(),a.computeBoundingBox();const o=new Bt(a,r);o.castShadow=e&&!r.transparent,o.receiveShadow=t,o.matrixAutoUpdate=!1,i.add(o)}for(const r of this.loose)i.add(r);return this.batches.clear(),this.loose.length=0,i}get vertexCount(){let e=0;for(const t of this.batches.values())e+=t.pos.length/3;return e}}function Ft(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function er(n,e){return e[Math.floor(n()*e.length)%e.length]}function se(n,e,t){return e+n()*(t-e)}function wc(n,e){const t=new Oe(n),i=t.r*.2126+t.g*.7152+t.b*.0722;return t.multiplyScalar(e/Math.max(i,1e-4))}const ls={uSunTint:{value:wc(Vi.sun,Vi.sunLevel)},uShadeTint:{value:wc(Vi.shade,Vi.shadeLevel)},uShadeLo:{value:Vi.lo},uShadeHi:{value:Vi.hi}};function cs(n){const e=new Uint8Array(n.length*4);n.forEach((i,r)=>{const s=Math.round(Et.clamp(i,0,1)*255);e[r*4]=e[r*4+1]=e[r*4+2]=s,e[r*4+3]=255});const t=new nh(e,n.length,1,hn);return t.minFilter=t.magFilter=Dt,t.generateMipmaps=!1,t.needsUpdate=!0,t}const $={three:cs([.34,.7,1]),four:cs([.4,.62,.82,1]),two:cs([.46,1]),bloom:cs([.66,.8,.91,1])},px=`
uniform vec3 uSunTint;
uniform vec3 uShadeTint;
uniform float uShadeLo;
uniform float uShadeHi;
#ifdef ANIME_RIM
uniform float uRimStrength;
#endif
`,mx="vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;",gx=`
vec3 _lightSum = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

// Recover the *light* by dividing the albedo back out, so the warm/cool split
// keys off illumination rather than off how dark the paint happens to be.
vec3 _albedo = max( diffuseColor.rgb, vec3( 1e-3 ) );
float _lum = clamp( dot( _lightSum / _albedo, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.0, 4.0 );
float _lit = smoothstep( uShadeLo, uShadeHi, _lum );

vec3 outgoingLight = _lightSum * mix( uShadeTint, uSunTint, _lit ) + totalEmissiveRadiance;

#ifdef ANIME_RIM
	float _rim = 1.0 - clamp( dot( normalize( vViewPosition ), normal ), 0.0, 1.0 );
	outgoingLight += smoothstep( 0.55, 1.0, _rim ) * _lit * uRimStrength * uSunTint * _albedo;
#endif
`;let xx=0;const ba=new Map;function K(n={}){const{color:e=16777215,ramp:t=$.three,emissive:i=0,emissiveIntensity:r=1,rim:s=.22,emissiveMap:a=null,transparent:o=!1,opacity:l=1,side:c=Xn,map:u=null,alphaTest:f=0,depthWrite:h=void 0,fog:d=!0}=n,g=[e,t.uuid,i,r,s,o,l,c,u?u.uuid:0,a?a.uuid:0,f,h,d].join("|");if(ba.has(g))return ba.get(g);const v=new Zf({color:e,gradientMap:t,emissive:i,emissiveIntensity:r,emissiveMap:a,transparent:o,opacity:l,side:c,map:u,alphaTest:f,fog:d});h!==void 0&&(v.depthWrite=h);const m=s>0;return v.onBeforeCompile=p=>{p.uniforms.uSunTint=ls.uSunTint,p.uniforms.uShadeTint=ls.uShadeTint,p.uniforms.uShadeLo=ls.uShadeLo,p.uniforms.uShadeHi=ls.uShadeHi,m&&(p.uniforms.uRimStrength={value:s}),p.fragmentShader=(m?`#define ANIME_RIM
`:"")+px+p.fragmentShader.replace(mx,gx)},v.customProgramCacheKey=()=>`anime:${m?1:0}`,v.userData.animeId=xx++,ba.set(g,v),v}const Ea=new Map;function _n(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function vn(n,{repeat:e,aniso:t=8}={}){const i=new hf(n);return i.colorSpace=Jt,i.anisotropy=t,e&&(i.wrapS=i.wrapT=Ss,i.repeat.set(e[0],e[1])),i}function Mn(n,e){if(Ea.has(n))return Ea.get(n);const t=e();return Ea.set(n,t),t}function Wn(n){return"#"+n.toString(16).padStart(6,"0")}function Qo({text:n,sub:e="",bg:t=2580134,fg:i=16316145,border:r=null,w:s=1024,h:a=256,serif:o=!1,letterSpacing:l=.14}){return Mn(`sign|${n}|${e}|${t}|${i}|${r}|${s}|${a}|${o}`,()=>{const c=_n(s,a),u=c.getContext("2d");u.fillStyle=Wn(t),u.fillRect(0,0,s,a),r!==null&&(u.strokeStyle=Wn(r),u.lineWidth=a*.045,u.strokeRect(a*.05,a*.05,s-a*.1,a-a*.1));const f=u.createLinearGradient(0,0,0,a);return f.addColorStop(0,"rgba(255,255,255,0.13)"),f.addColorStop(.45,"rgba(255,255,255,0.0)"),f.addColorStop(1,"rgba(0,0,0,0.10)"),u.fillStyle=f,u.fillRect(0,0,s,a),vn(c)})}function Ah({text:n,bg:e=13191748,fg:t=16316145,w:i=256,h:r=1024,serif:s=!0}){return Mn(`vsign|${n}|${e}|${t}|${i}|${r}`,()=>{const a=_n(i,r),o=a.getContext("2d");return o.fillStyle=Wn(e),o.fillRect(0,0,i,r),o.strokeStyle=Wn(t),o.lineWidth=i*.05,o.strokeRect(i*.09,i*.09,i-i*.18,r-i*.18),vn(a)})}function _x(){return Mn("stopsign",()=>{const e=_n(512,512),t=e.getContext("2d");return t.clearRect(0,0,512,512),t.fillStyle="#f8f6f1",t.beginPath(),t.moveTo(512*.5,512*.955),t.lineTo(512*.032,512*.13),t.lineTo(512*.968,512*.13),t.closePath(),t.fill(),t.fillStyle="#cf2b28",t.beginPath(),t.moveTo(512*.5,512*.885),t.lineTo(512*.095,512*.185),t.lineTo(512*.905,512*.185),t.closePath(),t.fill(),vn(e)})}function vx(){return Mn("xingwarn",()=>{const e=_n(512,512),t=e.getContext("2d");return t.fillStyle="#f2c53f",t.fillRect(0,0,512,512),t.strokeStyle="#2f2b33",t.lineWidth=512*.05,t.strokeRect(512*.06,512*.06,512*.88,512*.88),vn(e)})}function Mx({accent:n=14172986,drinks:e,rows:t=3,cols:i=5,seed:r=1}){return Mn(`vend|${n}|${t}|${i}|${r}`,()=>{const o=_n(512,1024),l=o.getContext("2d");l.fillStyle=Wn(n),l.fillRect(0,0,512,1024),l.fillStyle="#f5f2ea",l.fillRect(512*.04,1024*.115,512*.92,1024*.52),l.textAlign="center",l.textBaseline="middle";let c=r*7;const u=512*.92/i,f=1024*.52/t;for(let h=0;h<t;h++)for(let d=0;d<i;d++){const g=20.48+d*u,v=1024*.115+h*f;l.fillStyle="#e2ded4",l.fillRect(g,v,u-2,f-2);const m=e[(c=c*1103515245+12345&2147483647)%e.length],p=u*.42,y=f*.6,_=g+(u-p)/2,S=v+f*.11;l.fillStyle=Wn(m),l.fillRect(_,S+y*.22,p,y*.78),l.fillRect(_+p*.32,S,p*.36,y*.24),l.fillStyle="rgba(255,255,255,0.55)",l.fillRect(_+p*.08,S+y*.3,p*.16,y*.55),l.fillStyle="rgba(255,255,255,0.88)",l.fillRect(_,S+y*.45,p,y*.2);const R=h===t-1&&d%3===0;l.fillStyle=R?"#d2352c":"#2f6fb5",l.fillRect(g+u*.14,v+f*.78,u*.72,f*.15)}return l.fillStyle="#2b2830",l.fillRect(512*.04,1024*.665,512*.92,1024*.15),l.fillStyle="#8e8a96",l.fillRect(512*.62,1024*.69,512*.3,1024*.045),l.fillStyle="#f0c93f",l.fillRect(512*.09,1024*.695,512*.16,1024*.035),l.fillStyle="#4fb372",l.fillRect(512*.29,1024*.695,512*.16,1024*.035),l.fillStyle="#e2ded4",l.fillRect(512*.09,1024*.755,512*.36,1024*.04),l.fillStyle=Wn(n),l.fillRect(0,1024*.82,512,1024*.18),l.fillStyle="#3a3640",l.fillRect(512*.1,1024*.855,512*.5,1024*.1),vn(o)})}function Rh({tint:n=15918802,seed:e=3}){return Mn(`shopint|${n}|${e}`,()=>{const r=_n(1024,512),s=r.getContext("2d");s.fillStyle=Wn(n),s.fillRect(0,0,1024,512);const a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"rgba(48,40,58,0.68)"),a.addColorStop(.55,"rgba(52,44,62,0.34)"),a.addColorStop(1,"rgba(52,44,62,0.16)"),s.fillStyle=a,s.fillRect(0,0,1024,512);let o=e*31;const l=()=>(o=o*1103515245+12345&2147483647)/2147483647;for(let c=0;c<4;c++){const u=512*(.3+c*.185);s.fillStyle="rgba(96,78,68,0.65)",s.fillRect(0,u,1024,512*.014);let f=1024*(.01+l()*.03);for(;f<1024*.98;){const h=1024*(.012+l()*.03),d=512*(.045+l()*.085);if(l()<.82){const g=Math.floor(l()*360);s.fillStyle=`hsl(${g} ${34+l()*30}% ${40+l()*24}%)`,s.fillRect(f,u-d,h,d),l()<.5&&(s.fillStyle="rgba(240,236,226,0.55)",s.fillRect(f,u-d*.62,h,d*.22))}f+=h+1024*(.002+l()*.01)}}s.fillStyle="rgba(146,176,203,0.34)",s.fillRect(0,0,1024,512),s.save(),s.translate(1024*.5,512*.5),s.rotate(-.42);for(const[c,u,f]of[[-.6,.17,.4],[-.36,.075,.24],[.12,.11,.16],[.34,.05,.11]])s.fillStyle=`rgba(255,255,255,${f})`,s.fillRect(-1024*.9,512*c,1024*1.8,512*u);return s.restore(),vn(r)})}function Ch({a:n=13191748,b:e=16117732,count:t=12}){return Mn(`awn|${n}|${e}|${t}`,()=>{const s=_n(512,64),a=s.getContext("2d"),o=512/t;for(let l=0;l<t;l++)a.fillStyle=Wn(l%2?e:n),a.fillRect(l*o,0,o+1,64);return vn(s)})}function Sx(n){return Mn(`poletag|${n}`,()=>{const i=_n(128,256),r=i.getContext("2d");return r.fillStyle="#e8e4dc",r.fillRect(0,0,128,256),r.strokeStyle="#3a3640",r.lineWidth=5,r.strokeRect(4,4,120,248),vn(i)})}function yx(n,{w:e=512,h:t=1024,color:i="#f4f2ee"}={}){return Mn(`roadtext|${n}|${e}|${t}`,()=>{const r=_n(e,t);return r.getContext("2d").clearRect(0,0,e,t),vn(r)})}function bx(n="#ffffff"){return Mn(`disc|${n}`,()=>{const t=_n(64,64),i=t.getContext("2d"),r=i.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return r.addColorStop(0,n),r.addColorStop(.55,n),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,64,64),vn(t)})}function Ex(){return Mn("petal",()=>{const e=_n(64,64),t=e.getContext("2d");return t.clearRect(0,0,64,64),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(64*.5,64*.06),t.bezierCurveTo(64*.9,64*.28,64*.86,64*.72,64*.5,64*.94),t.bezierCurveTo(64*.14,64*.72,64*.1,64*.28,64*.5,64*.06),t.fill(),t.globalCompositeOperation="destination-out",t.beginPath(),t.moveTo(64*.5,64*.05),t.lineTo(64*.6,64*.24),t.lineTo(64*.4,64*.24),t.closePath(),t.fill(),vn(e)})}const V={roadHalf:3,lineX:2.72,kerbH:.14,kerbW:.18,walkOuter:5.3,walkLimit:4.55,buildLine:4.95,walkY:.16,zMin:-78,zMax:62,gauge:1.067,trackA:17.9,trackB:21.9,railZ:19.9,crossHalfX:5.4,ballastHalf:3.6,gateNear:15.2,gateFar:24.6,railTop:.3,eye:1.62,spawn:[.9,1.62,-8.5],spawnYaw:Math.PI};V.deckZ0=V.trackA-1.3;V.deckZ1=V.trackB+1.3;V.roadEndNear=V.deckZ0-.85;V.roadEndFar=V.deckZ1+.85;const Tx=[[V.zMin,V.roadEndNear],[V.roadEndFar,V.zMax]];function wx(n,e=0){return n>V.roadEndNear-e&&n<V.roadEndFar+e}function Ax(n,e=1.2){return n.z>V.roadEndNear-e&&n.z<V.roadEndFar+e&&Math.abs(n.x)<V.crossHalfX+e}function Rx(n,e=1){return K({color:16777215,map:n,ramp:$.two,rim:0,transparent:!0,opacity:e,depthWrite:!1,alphaTest:.04})}function Cx(){const n=new Yn("road",{chunk:44}),e=Ft(20260730),t=K({color:ae.dirt,ramp:$.four,rim:0}),i=K({color:ae.asphalt,ramp:$.three,rim:.05}),r=K({color:ae.asphaltWorn,ramp:$.three,rim:0}),s=K({color:ae.roadLine,ramp:$.two,rim:0}),a=K({color:ae.sidewalk,ramp:$.three,rim:.06}),o=K({color:ae.curb,ramp:$.three,rim:.1}),l=K({color:ae.tactile,ramp:$.three,rim:.12}),c=K({color:ae.drain,ramp:$.three,rim:.08}),u=K({color:ae.sidewalkEdge,ramp:$.three,rim:0}),f=K({color:ae.manhole,ramp:$.three,rim:.1});n.slab(t,{p:[0,-.06,-8],s:[420,420]});const h=Tx;for(const[_,S]of h)n.slab(i,{p:[0,0,(_+S)/2],s:[V.roadHalf*2,S-_]});for(let _=0;_<22;_++){const S=se(e,V.zMin+6,V.zMax-6);wx(S,2)||n.slab(r,{p:[se(e,-2.3,2.3),.004,S],s:[se(e,.9,3.4),se(e,.7,2.6)],rx:se(e,-.05,.05)})}n.slab(r,{p:[-1.35,.005,-30],s:[.75,62]});for(const _ of[-1,1])for(const[S,R]of h)n.slab(s,{p:[_*V.lineX,.008,(S+R)/2],s:[.15,R-S]});for(const[_,S]of[[V.gateNear-2.6,1],[V.gateFar+2.6,-1]])n.slab(s,{p:[S*1.4,.009,_],s:[2.6,.32]});const d=Rx(yx("とまれ"));n.slab(d,{p:[1.4,.011,V.gateNear-5.4],s:[1.5,3.6]}),n.slab(d,{p:[-1.4,.011,V.gateFar+5.4],s:[1.5,3.6],rz:Math.PI});const g=V.walkOuter-(V.roadHalf+V.kerbW);for(const _ of[-1,1]){const S=_*(V.roadHalf+V.kerbW/2),R=_*(V.roadHalf+V.kerbW+g/2);for(const[b,A]of h){for(let T=b;T<A;T+=2){const D=Math.min(2,A-T)-.03;D<.2||n.boxOn(o,{p:[S,0,T+D/2],s:[V.kerbW,V.kerbH,D]})}n.slab(a,{p:[R,V.walkY,(b+A)/2],s:[g,A-b]}),n.boxOn(u,{p:[R,0,(b+A)/2],s:[g,V.walkY,A-b]});const x=_*(V.roadHalf-.16);n.slab(u,{p:[x,.006,(b+A)/2],s:[.3,A-b]});for(let T=b+.4;T<A-.4;T+=.62){n.box(c,{p:[x,.012,T],s:[.26,.012,.42]});for(let D=0;D<4;D++)n.box(u,{p:[x,.019,T-.15+D*.1],s:[.24,.014,.035]})}}}const v=V.roadHalf+V.kerbW+.34,m=V.walkY+.01,p=[[-46,V.roadEndNear],[V.roadEndFar,46]];for(const[_,S]of p){n.slab(l,{p:[v,m,(_+S)/2],s:[.34,S-_]});for(let b=_+.05;b<S-.05;b+=.1)(Math.abs(b-(_<0?S:_))<1.2&&_<0?b>S-1.2:b<_+1.2)||n.box(l,{p:[v,m+.008,b],s:[.3,.016,.055]});const R=_<0?S-1.15:_+.05;for(let b=R;b<R+1.1;b+=.11)for(let A=-1;A<=1;A++)n.cyl(l,{p:[v+A*.1,m+.008,b],r:.028,h:.016,seg:6})}for(const[_,S]of[[V.zMax-.1,140],[-140,V.zMin+.1]]){n.slab(i,{p:[0,0,(_+S)/2],s:[V.roadHalf*2,S-_]});for(const R of[-1,1])n.slab(s,{p:[R*V.lineX,.008,(_+S)/2],s:[.15,S-_]}),n.boxOn(a,{p:[R*(V.roadHalf+.9),0,(_+S)/2],s:[1.8,V.walkY,S-_]})}const y=[[-1.1,-34],[1.6,-12],[-.7,6],[1.2,34],[-1.8,48]];for(const[_,S]of y){n.cyl(f,{p:[_,.008,S],r:.33,h:.02,seg:16}),n.cyl(c,{p:[_,.019,S],r:.28,h:.008,seg:16});for(let R=0;R<8;R++){const b=R/8*Math.PI*2;n.box(f,{p:[_+Math.cos(b)*.16,.024,S+Math.sin(b)*.16],s:[.16,.008,.05],ry:-b})}}for(const _ of[-1,1])for(const S of[V.gateNear-1.9,V.gateFar+1.9])n.cyl(o,{p:[_*(V.roadHalf+V.kerbW+.5),V.walkY+.34,S],r:.055,h:.68,seg:8}),n.sphere(K({color:ae.roadLine,rim:.2}),{p:[_*(V.roadHalf+V.kerbW+.5),V.walkY+.7,S],r:.058,w:8,hs:6});return n.build()}function Px(){const n=new Yn("backdrop"),e=Ft(4477),t=K({color:10262964,ramp:$.two,rim:0}),i=K({color:9078694,ramp:$.two,rim:0}),r=K({color:9413534,ramp:$.two,rim:0}),s=(l,c)=>Math.abs(l)<13&&c>-96&&c<78;for(let l=0;l<190;l++){const c=e()*Math.PI*2,u=se(e,88,165),f=Math.cos(c)*u,h=Math.sin(c)*u-6;if(s(f,h))continue;const d=se(e,5,13),g=se(e,4,13),v=se(e,5,12);n.boxOn(t,{p:[f,-.4,h],s:[d,g,v],ry:se(e,-.5,.5)}),e()<.6&&n.boxOn(i,{p:[f,g-.4,h],s:[d*1.06,.5,v*1.06],ry:0})}for(const[l,c]of[[124,44],[-136,44]])for(let u=0;u<34;u++){const f=se(e,-c,c);if(Math.abs(f)<9)continue;const h=l+se(e,-22,30),d=se(e,5,13),g=se(e,3.5,12);n.boxOn(t,{p:[f,-.4,h],s:[d,g,se(e,6,12)],ry:se(e,-.35,.35)}),n.boxOn(i,{p:[f,g-.4,h],s:[d*1.08,.6,8]})}for(let l=0;l<120;l++){const c=e()*Math.PI*2,u=se(e,80,175),f=Math.cos(c)*u,h=Math.sin(c)*u-6;s(f,h)||n.blob(r,{p:[f,se(e,3,7),h],r:se(e,3,6.5),seed:l+1,w:6,hs:4})}const a=K({color:11845076,ramp:$.two,rim:0});for(let l=0;l<16;l++){const c=l/16*Math.PI*2;n.sphere(a,{p:[Math.cos(c)*230,-8,Math.sin(c)*230-6],s:[se(e,90,150),se(e,26,46),70],w:10,hs:6})}const o=n.build({castShadow:!1,receiveShadow:!1});return o.traverse(l=>{l.frustumCulled=!1}),o}const kn=-160,Gn=160;function Lx(){const n=new ir({toneMapped:!1});return n.color.setRGB(.3,.05,.05),n}function Ac(n,{armDir:e=1}={}){const t=new Rn,{pole:i,black:r,yellow:s,plateWarn:a,metal:o,white:l}=n,c=new Yn("gate-static");c.boxOn(o,{p:[0,0,0],s:[.46,.12,.46]}),c.cyl(i,{p:[0,.75,0],r:.075,h:1.4,seg:10}),c.box(o,{p:[0,1.42,0],s:[.34,.46,.3]}),c.box(r,{p:[0,1.66,0],s:[.38,.06,.34]}),c.cyl(i,{p:[0,2.1,-.34],r:.055,h:3,seg:8});for(const m of[Math.PI/4,-Math.PI/4])c.box(s,{p:[0,3.62,-.34],s:[1.16,.13,.05],rz:m}),c.box(r,{p:[0,3.62,-.325],s:[1.2,.035,.052],rz:m});c.box(r,{p:[0,3.02,-.36],s:[.94,.3,.14]}),c.box(r,{p:[0,3.2,-.36],s:[1,.06,.2]});for(const m of[-1,1])c.cyl(r,{p:[m*.24,3.02,-.44],r:.135,r2:.155,h:.09,seg:12,rx:Math.PI/2,open:!0});c.cyl(o,{p:[0,2.62,-.36],r:.13,h:.16,seg:12}),c.sphere(o,{p:[0,2.53,-.36],r:.13,w:10,hs:5}),c.box(a,{p:[0,2.22,-.4],s:[.56,.56,.03]}),c.box(r,{p:[0,2.22,-.385],s:[.6,.6,.02]}),t.add(c.build());const u=[];for(const m of[-1,1]){const p=new Bt(new Rr(.115,16),Lx());p.position.set(m*.24,3.02,-.492),p.rotation.y=Math.PI,t.add(p),u.push(p.material)}const f=new Rn;f.position.set(0,1.42,-.02),e<0&&(f.rotation.y=Math.PI),t.add(f);const h=new Rn;f.add(h);const d=new Yn("gate-arm"),g=7;d.box(o,{p:[.1,0,0],s:[.34,.18,.16]}),d.box(r,{p:[-.3,-.04,0],s:[.26,.22,.22]}),d.cyl(o,{p:[-.3,-.26,0],r:.1,h:.3,seg:10});const v=.42;for(let m=.24,p=0;m<g;m+=v,p++){const y=Math.min(v,g-m);d.box(p%2?r:s,{p:[m+y/2,0,0],s:[y,.115,.075]})}for(let m=.6;m<g;m+=.84)d.cyl(l,{p:[m,0,.042],r:.038,h:.012,seg:8,rx:Math.PI/2}),d.box(r,{p:[m,-.14,0],s:[.02,.17,.02]}),d.box(l,{p:[m,-.27,0],s:[.13,.11,.012]});return d.sphere(l,{p:[g-.04,0,0],r:.05,w:8,hs:6}),h.add(d.build()),{group:t,pivot:h,lamps:u}}function Dx(){const n=new Yn("railway",{chunk:44}),e=Ft(8823),t=K({color:ae.ballast,ramp:$.three,rim:.05}),i=K({color:ae.sleeper,ramp:$.three,rim:.08}),r=K({color:ae.rail,ramp:$.three,rim:.4}),s=K({color:ae.railSide,ramp:$.three,rim:.1}),a=K({color:ae.crossingDeck,ramp:$.three,rim:.06}),o=K({color:ae.signalPole,ramp:$.three,rim:.15}),l=K({color:ae.barrierBlack,ramp:$.two,rim:.25}),c=K({color:ae.barrierYellow,ramp:$.three,rim:.2}),u=K({color:ae.signalBody,ramp:$.three,rim:.2}),f=K({color:ae.roadLine,ramp:$.two,rim:.2}),h=K({color:11052718,ramp:$.three,rim:.25}),d=K({color:ae.wire,ramp:$.two,rim:.35}),g=K({color:9414776,ramp:$.four,rim:.1}),v=K({color:16777215,map:vx(),ramp:$.two,rim:.1}),m=V.railZ;n.box(t,{p:[0,.09,m],s:[Gn-kn,.18,V.ballastHalf*2]});for(const I of[-1,1])n.box(t,{p:[0,.05,m+I*(V.ballastHalf+.32)],s:[Gn-kn,.1,.9],rx:I*.28});for(let I=0;I<340;I++){const C=se(e,kn+4,Gn-4);if(Math.abs(C)<V.crossHalfX+1.4)continue;const F=e()<.5?-1:1,z=m+F*se(e,V.ballastHalf-.1,V.ballastHalf+1.5);n.cone(g,{p:[C,.16,z],r:se(e,.07,.2),h:se(e,.2,.55),seg:5,rz:se(e,-.3,.3)})}const p=V.gauge/2;for(const I of[V.trackA,V.trackB]){for(let C=-95;C<95;C+=.62)Math.abs(C)<V.crossHalfX||n.box(i,{p:[C,.2,I],s:[.24,.1,2.2]});for(const C of[-1,1]){const F=I+C*p;n.box(s,{p:[0,.255,F],s:[Gn-kn,.03,.13]}),n.box(s,{p:[0,.28,F],s:[Gn-kn,.05,.035]}),n.box(r,{p:[0,V.railTop,F],s:[Gn-kn,.035,.075]})}}const y=V.trackA-1.3,_=V.trackB+1.3;n.box(a,{p:[0,.145,(y+_)/2],s:[V.crossHalfX*2,.29,_-y]});for(const I of[V.trackA,V.trackB]){n.box(a,{p:[0,.3,I],s:[V.crossHalfX*2,.3,V.gauge-.16]});for(const C of[-1,1])n.box(a,{p:[0,.3,I+C*(p+.36)],s:[V.crossHalfX*2,.3,.52]});for(const C of[-1,1]){const F=I+C*p;n.box(s,{p:[0,.255,F],s:[V.crossHalfX*2,.06,.13]}),n.box(r,{p:[0,V.railTop,F],s:[V.crossHalfX*2,.035,.075]})}}for(let I=-5.4;I<=V.crossHalfX;I+=1.2)n.box(s,{p:[I,.452,(y+_)/2],s:[.03,.01,_-y]});for(const[I,C]of[[y-.35,-1],[_+.35,1]])n.box(a,{p:[0,.13,I],s:[V.crossHalfX*2,.3,.9],rx:C*.32});for(const I of[-1,1]){const C=m+I*(V.ballastHalf+1.1);for(let F=kn+20;F<Gn-20;F+=1.9)Math.abs(F)<V.crossHalfX+.5||n.cyl(h,{p:[F,.55,C],r:.036,h:1.1,seg:6});for(const F of[.36,.72,1.04])for(const[z,ee]of[[kn+20,-5.4-.5],[V.crossHalfX+.5,Gn-20]])n.box(h,{p:[(z+ee)/2,F,C],s:[ee-z,.035,.035]});for(let F=-52;F<52;F+=.26)Math.abs(F)<V.crossHalfX+.5||n.box(h,{p:[F,.7,C],s:[.012,.7,.012]})}const S=m-(V.ballastHalf+.55),R=[];for(let I=kn+12;I<Gn-12;I+=26)if(!(Math.abs(I)<V.crossHalfX+3)){R.push(I),n.box(h,{p:[I,.14,S],s:[.5,.28,.5]}),n.cyl(h,{p:[I,2.9,S],r:.1,h:5.5,seg:8});for(let C=1;C<5.4;C+=.9)n.rod(h,[I-.09,C,S],[I+.09,C+.45,S],.018,4),n.rod(h,[I+.09,C,S],[I-.09,C+.45,S],.018,4);n.rod(h,[I,5.35,S],[I,5.35,V.trackB+.9],.055,6),n.rod(h,[I,4.5,S+.02],[I,5.3,V.trackA],.035,5);for(const C of[V.trackA,V.trackB])n.cyl(l,{p:[I,5.16,C],r:.055,h:.24,seg:8}),n.cyl(h,{p:[I,4.98,C],r:.02,h:.16,seg:6})}for(let I=0;I<R.length-1;I++){const C=R[I],F=R[I+1];if(!(F-C>30)){for(const z of[V.trackA,V.trackB])n.wire(d,[C,4.88,z],[F,4.88,z],.06,.018,5),n.wire(d,[C,5.32,z],[F,5.32,z],.34,.018,6);n.wire(d,[C,5.8,S-.1],[F,5.8,S-.1],.5,.016,6)}}n.box(v,{p:[-5.4-.3,2,V.gateNear-1.2],s:[.6,.6,.03],ry:.4}),n.cyl(h,{p:[-5.4-.3,1,V.gateNear-1.2],r:.04,h:2,seg:6});const b=n.build(),A={pole:o,black:l,yellow:c,plateWarn:v,metal:u,white:f},x=Ac(A,{armDir:-1});x.group.position.set(V.roadHalf+.42,V.walkY,V.gateNear);const T=Ac(A,{armDir:-1});T.group.position.set(-3.42,V.walkY,V.gateFar),T.group.rotation.y=Math.PI;const D=new Rn;D.name="railway",D.add(b,x.group,T.group);const P=[x,T],O=P.flatMap(I=>I.lamps);return{group:D,crossing:{down:0,active:!1,_blink:0,_bell:0,onBell:null,setActive(I){this.active=I},update(I){const C=this.active?1:0,F=this.active?1/4.6:1/5.4;this.down=Et.clamp(this.down+Math.sign(C-this.down)*F*I,0,1);const z=this.down<.5?2*this.down*this.down:1-Math.pow(-2*this.down+2,2)/2;for(const ne of P)ne.pivot.rotation.z=Math.PI/2*(1-z);if(this.active||this.down>.001){this._blink+=I;const ne=Math.floor(this._blink/.52)%2;for(let me=0;me<O.length;me++){const Me=me%2===ne;O[me].color.setRGB(Me?2.6:.3,Me?.42:.05,Me?.34:.05)}this._bell+=I,this._bell>=.52&&(this._bell-=.52,this.onBell&&this.onBell(ne))}else{this._blink=0,this._bell=0;for(const ne of O)ne.color.setRGB(.3,.05,.05)}}}}}const Mt=19.5,Rc=.55,Ct=1.44,je=1.12,oi=2.06,pn=2.2,vt=3.02,Pt=3.46,_t=3.62,Ph=[-7.35,-2.45,2.45,7.35],ln=.66;function Ta(n){const e=new ir({toneMapped:!1});return e.color.setRGB(n[0],n[1],n[2]),e}function Ix(){const n=[-Mt/2+.55];for(const t of Ph)n.push(t-ln-.12),n.push(t+ln+.12);n.push(Mt/2-.55);const e=[];for(let t=0;t<n.length;t+=2){const i=n[t],s=n[t+1]-i;if(s<.7)continue;const a=Math.max(1,Math.round(s/1.62)),o=.14,l=(s-o*(a-1))/a;for(let c=0;c<a;c++)e.push({x:i+c*(l+o)+l/2,w:l})}return e}const Ux=Ix();function Nx(n,e,t){const i=t*Ct,r=t*(Ct-.055);for(const s of Ux){n.box(e.recess,{p:[s.x,(pn+vt)/2,r+t*.004],s:[s.w,vt-pn,.02]}),n.box(e.glass,{p:[s.x,(pn+vt)/2+.02,r+t*.016],s:[s.w-.13,vt-pn-.16,.02]}),n.box(e.frame,{p:[s.x,vt-.05,i-t*.012],s:[s.w,.07,.055]}),n.box(e.frame,{p:[s.x,pn+.06,i-t*.012],s:[s.w,.09,.06]});for(const l of[-1,1])n.box(e.frame,{p:[s.x+l*(s.w/2-.03),(pn+vt)/2,i-t*.012],s:[.06,vt-pn,.055]});n.box(e.frame,{p:[s.x,vt-.26,i-t*.02],s:[s.w-.1,.045,.04]});const a=Ft(Math.round((s.x+40)*97)+(t>0?3:11)),o=Math.floor(se(a,0,3.4));for(let l=0;l<o;l++){const c=s.x+se(a,-s.w*.33,s.w*.33);n.box(e.passenger,{p:[c,pn+.3,r-t*.05],s:[se(a,.24,.34),.62,.02]}),n.sphere(e.passenger,{p:[c,pn+.66,r-t*.05],r:.11,w:7,hs:5})}}for(const s of Ph){n.box(e.recess,{p:[s,(je+Pt)/2+.06,r],s:[ln*2+.09,Pt-je-.22,.02]});for(const a of[-1,1]){const o=s+a*(ln/2+.015);n.box(e.door,{p:[o,(je+Pt)/2+.06,i-t*.022],s:[ln-.03,Pt-je-.3,.05]}),n.box(e.glass,{p:[o,vt-.42,i-t*.006],s:[ln-.2,.78,.02]}),n.box(e.frame,{p:[o,vt-.02,i-t*.012],s:[ln-.12,.05,.05]}),n.box(e.frame,{p:[o,vt-.83,i-t*.012],s:[ln-.12,.05,.05]})}n.box(e.seal,{p:[s,(je+Pt)/2+.06,i-t*.01],s:[.045,Pt-je-.3,.055]}),n.box(e.frame,{p:[s,Pt-.16,i-t*.01],s:[ln*2+.1,.05,.05]}),n.box(e.frame,{p:[s,je+.14,i-t*.01],s:[ln*2+.1,.05,.05]}),n.rod(e.frame,[s+ln+.11,je+.35,i-t*.03],[s+ln+.11,vt-.1,i-t*.03],.022,5)}for(let s=je+.2;s<oi-.3;s+=.155)n.box(e.rib,{p:[0,s,i+t*.006],s:[Mt-.3,.028,.016]});n.box(e.sheen,{p:[0,Pt-.1,i+t*.004],s:[Mt-.2,.16,.012]}),n.box(e.frame,{p:[-Mt/2+1,oi-.3,i+t*.008],s:[.62,.13,.012]})}function Cc(n,e,t){const{bogie:i,metal:r,tyre:s,recess:a}=e,o=V.gauge/2;n.box(i,{p:[t,je-.5,0],s:[2.6,.3,2.05]}),n.box(i,{p:[t,je-.26,0],s:[1.45,.24,1.7]}),n.box(a,{p:[t,je-.52,.42],s:[1.1,.42,.62]});for(const l of[-.95,.95]){for(const c of[-1,1])n.cyl(s,{p:[t+l,je-.74,c*o],r:.43,h:.13,seg:16,rx:Math.PI/2}),n.cyl(r,{p:[t+l,je-.74,c*(o-.1)],r:.31,h:.1,seg:14,rx:Math.PI/2}),n.cyl(i,{p:[t+l,je-.74,c*(o-.28)],r:.24,h:.09,seg:14,rx:Math.PI/2}),n.box(i,{p:[t+l,je-.7,c*(o+.32)],s:[.32,.3,.3]}),n.cyl(r,{p:[t+l,je-.44,c*(o+.32)],r:.1,h:.26,seg:8});n.cyl(r,{p:[t+l,je-.74,0],r:.075,h:V.gauge-.2,seg:8,rx:Math.PI/2})}for(const l of[-1,1])n.rod(r,[t-1.25,je-.36,l*.72],[t-1.32,je-.66,l*(o-.05)],.025,5)}function Fx(n,e){const{recess:t,metal:i,bogie:r}=e,s=[[-4.2,2.6,.62,1.5,0],[-1.4,1.9,.5,1.2,.35],[1.6,2.9,.66,1.6,-.2],[4.4,1.6,.44,1,.4]];for(const[a,o,l,c,u]of s)n.box(t,{p:[a,je-.06-l/2,u],s:[o,l,c]}),n.box(r,{p:[a,je-.08-l,u],s:[o*.92,.05,c*.92]});for(const[a,o]of[[-6,-.55],[-6,.35]])n.cyl(i,{p:[a,je-.34,o],r:.19,h:1.7,seg:12,rz:Math.PI/2});for(const a of[-.95,.95])n.box(r,{p:[0,je-.12,a],s:[Mt-1.2,.1,.14]})}function Ox(n,e){const{roofMat:t,recess:i,metal:r,rib:s}=e;for(const a of[-1,1])n.box(t,{p:[0,Pt+.05,a*(Ct-.16)],s:[Mt,.3,.4],rx:a*.72}),n.box(e.frame,{p:[0,Pt-.02,a*(Ct+.012)],s:[Mt,.05,.07]});n.box(t,{p:[0,_t-.04,0],s:[Mt,.1,Ct*2-.52]});for(let a=-Mt/2+.7;a<Mt/2-.5;a+=1.05)n.box(s,{p:[a,_t+.015,0],s:[.05,.03,Ct*2-.58]});for(const a of[-5.6,.4,5.6]){n.box(i,{p:[a,_t+.2,0],s:[2.35,.34,1.72]}),n.box(e.frame,{p:[a,_t+.38,0],s:[2.15,.04,1.52]});for(const o of[-.42,.42]){n.cyl(r,{p:[a,_t+.4,o],r:.3,h:.04,seg:14});for(let l=0;l<5;l++)n.box(e.frame,{p:[a-.24+l*.12,_t+.42,o],s:[.04,.02,.56]})}}n.box(i,{p:[-2.6,_t+.1,.62],s:[3.2,.12,.26]}),n.rod(r,[3,_t+.05,-.5],[3,_t+.55,-.5],.018,5)}function Bx(n,e,t){const{metal:i,recess:r}=e;n.box(r,{p:[t,_t+.08,0],s:[2.2,.12,2]});for(const s of[-.75,.75])n.cyl(r,{p:[t-.9,_t+.22,s],r:.12,h:.18,seg:10}),n.cyl(e.frame,{p:[t-.9,_t+.34,s],r:.09,h:.08,seg:10});n.rod(i,[t-.9,_t+.36,0],[t+.1,_t+1.1,0],.05,8),n.rod(i,[t+.1,_t+1.1,0],[t-.6,_t+1.66,0],.038,8),n.rod(i,[t-.9,_t+.36,.36],[t+.08,_t+1.06,.18],.02,5),n.rod(i,[t-.9,_t+.36,-.36],[t+.08,_t+1.06,-.18],.02,5),n.box(i,{p:[t-.6,_t+1.72,0],s:[.36,.06,1.56]}),n.box(r,{p:[t-.6,_t+1.77,0],s:[.2,.04,1.48]});for(const s of[-.78,.78])n.rod(i,[t-.6,_t+1.72,s],[t-.42,_t+1.62,s*1.14],.022,5)}function zx(n,e,t){const i=t,r=i*(Mt/2+.1),{body:s,recess:a,glass:o,metal:l,frame:c,skirt:u}=e,f=[];n.box(s,{p:[i*(Mt/2-.25),(je+Pt)/2,0],s:[.72,Pt-je,Ct*2]}),n.box(s,{p:[r-i*.06,(je+oi)/2+.1,0],s:[.16,oi-je+.2,Ct*2-.05]}),n.box(a,{p:[r,vt-.38,0],s:[.13,1.1,Ct*2-.24]}),n.box(o,{p:[r+i*.05,vt-.38,0],s:[.05,.92,Ct*2-.48]}),n.box(a,{p:[r+i*.06,vt-.38,0],s:[.06,.94,.1]}),n.box(c,{p:[r+i*.03,vt+.2,0],s:[.12,.09,Ct*2-.2]}),n.box(c,{p:[r+i*.03,vt-.95,0],s:[.12,.09,Ct*2-.2]}),n.rod(a,[r+i*.09,vt-.82,-.55],[r+i*.09,vt-.42,.42],.022,5),n.box(a,{p:[r+i*.02,Pt-.16,-.52],s:[.09,.28,.98]});const h=new Bt(new li(.88,.2),Ta([2,1.85,1.4]));h.position.set(r+i*.075,Pt-.16,-.52),h.rotation.y=i>0?Math.PI/2:-Math.PI/2,n.attach(h);for(const d of[-1,1]){n.box(a,{p:[r+i*.02,je+.62,d*1.05],s:[.1,.3,.56]});const g=new Bt(new Rr(.115,14),Ta([3.2,3,2.5]));g.position.set(r+i*.08,je+.62,d*.93),g.rotation.y=i>0?Math.PI/2:-Math.PI/2,n.attach(g),f.push({mesh:g,kind:"head",end:i});const v=new Bt(new Rr(.075,12),Ta([2.4,.22,.2]));v.position.set(r+i*.08,je+.62,d*1.17),v.rotation.y=i>0?Math.PI/2:-Math.PI/2,n.attach(v),f.push({mesh:v,kind:"tail",end:i})}n.box(u,{p:[r-i*.02,je-.1,0],s:[.24,.5,Ct*2-.16]}),n.box(a,{p:[r+i*.1,je-.34,0],s:[.42,.46,.62]}),n.box(l,{p:[r+i*.3,je-.34,0],s:[.24,.2,.3]}),n.box(c,{p:[r+i*.02,je+.12,0],s:[.14,.09,Ct*2-.2]}),n.cyl(l,{p:[r+i*.04,Pt-.05,.72],r:.06,h:.16,seg:10,rz:Math.PI/2});for(const d of[-1,1])n.rod(c,[r+i*.05,Pt-.32,d*1.3],[r+i*.05,je+.45,d*1.3],.024,6);return f}function kx(n,{end:e=0,panto:t=!1}){const i=new Yn("car");i.box(n.body,{p:[0,(je+oi)/2,0],s:[Mt,oi-je,Ct*2]}),i.box(n.recess,{p:[0,(pn+vt)/2,0],s:[Mt,vt-pn,Ct*2-.11]}),i.box(n.body,{p:[0,(vt+Pt)/2+.03,0],s:[Mt,Pt-vt-.06,Ct*2]}),i.box(n.frame,{p:[0,oi+.07,0],s:[Mt,.1,Ct*2+.03]}),i.box(n.frame,{p:[0,vt+.05,0],s:[Mt,.08,Ct*2+.03]}),i.box(n.stripe,{p:[0,oi-.2,0],s:[Mt,.26,Ct*2+.014]});for(const a of[-1,1])Nx(i,n,a);Ox(i,n),Fx(i,n),Cc(i,n,-6.9),Cc(i,n,6.9),t&&Bx(i,n,3.4);for(const a of[-1,1])e!==a&&(i.box(n.recess,{p:[a*(Mt/2+.04),(je+Pt)/2,0],s:[.14,2.05,1.42]}),i.box(n.seal,{p:[a*(Mt/2+.13),(je+Pt)/2,0],s:[.06,2,1.36]}),i.box(n.metal,{p:[a*(Mt/2+.2),je+.06,0],s:[.3,.26,.5]}));const r=e!==0?zx(i,n,e):[],s=i.build();return s.userData.lights=r,s}function Pc({cars:n=4,livery:e=ae.trainStripe}={}){const t={body:K({color:ae.trainBody,ramp:$.three,rim:.52}),sheen:K({color:16185855,ramp:$.two,rim:.7}),rib:K({color:12173516,ramp:$.three,rim:.45}),recess:K({color:7304836,ramp:$.three,rim:.2}),frame:K({color:13225945,ramp:$.three,rim:.6}),door:K({color:ae.trainDoor,ramp:$.three,rim:.45}),seal:K({color:3948359,ramp:$.two,rim:.25}),glass:K({color:ae.trainGlass,ramp:$.two,rim:.62}),passenger:K({color:3752014,ramp:$.two,rim:.1}),roofMat:K({color:ae.trainRoof,ramp:$.three,rim:.35}),skirt:K({color:ae.trainSkirt,ramp:$.three,rim:.25}),metal:K({color:11054778,ramp:$.three,rim:.55}),bogie:K({color:ae.bogie,ramp:$.three,rim:.3}),tyre:K({color:ae.tyre,ramp:$.two,rim:.3}),stripe:K({color:e,ramp:$.three,rim:.3})},i=new Rn;i.name="train",i.visible=!1;const r=Mt+Rc,s=n*r-Rc,a=[];for(let l=0;l<n;l++){const c=l===0?-1:l===n-1?1:0,u=kx(t,{end:c,panto:l===1||l===n-2});u.position.x=-s/2+r*l+Mt/2,i.add(u);for(const f of u.userData.lights)a.push(f)}const o={active:!1,dir:1,speed:0,x:0};return{group:i,length:s,get active(){return o.active},get nose(){return o.x+o.dir*(s/2)},launch({dir:l=1,trackZ:c=V.trackA,speed:u=21,from:f=215}){o.active=!0,o.dir=l,o.speed=u,o.x=-l*f,i.visible=!0,i.position.set(o.x,V.railTop,c),i.rotation.y=l>0?0:Math.PI;for(const h of a){const d=h.end===(l>0?1:-1),g=h.kind==="head"?d:!d;h.kind==="head"?h.mesh.material.color.setRGB(g?3.2:.16,g?3:.15,g?2.5:.13):h.mesh.material.color.setRGB(g?2.4:.18,g?.22:.04,g?.2:.04)}return this},update(l){return o.active?(o.x+=o.dir*o.speed*l,i.position.x=o.x,Math.abs(o.x)>215+s&&(o.active=!1,i.visible=!1),o.active):!1}}}function Gx(){return{wall:{cream:K({color:ae.wallCream,ramp:$.three,rim:.12}),beige:K({color:ae.wallBeige,ramp:$.three,rim:.12}),warm:K({color:ae.wallWarm,ramp:$.three,rim:.12}),mint:K({color:ae.wallMint,ramp:$.three,rim:.12}),blue:K({color:ae.wallBlue,ramp:$.three,rim:.12}),pink:K({color:ae.wallPink,ramp:$.three,rim:.12}),grey:K({color:ae.wallGrey,ramp:$.three,rim:.12})},roof:{slate:K({color:ae.roofTile,ramp:$.three,rim:.22}),warm:K({color:ae.roofTileWarm,ramp:$.three,rim:.22}),dark:K({color:ae.roofDark,ramp:$.three,rim:.22})},concrete:K({color:ae.concrete,ramp:$.three,rim:.1}),block:K({color:ae.blockWall,ramp:$.three,rim:.1}),woodDark:K({color:ae.woodDark,ramp:$.three,rim:.15}),woodLight:K({color:ae.woodLight,ramp:$.three,rim:.15}),glass:K({color:ae.glass,ramp:$.two,rim:.55}),glassDark:K({color:ae.glassDark,ramp:$.two,rim:.5}),frame:K({color:15131616,ramp:$.three,rim:.25}),metal:K({color:10855341,ramp:$.three,rim:.3}),dark:K({color:4933459,ramp:$.two,rim:.25}),shutter:K({color:ae.shutter,ramp:$.three,rim:.2}),white:K({color:16184302,ramp:$.three,rim:.2}),cloth:K({color:15986662,ramp:$.four,rim:.15,side:Lt}),tarp:K({color:7315140,ramp:$.four,rim:.15,side:Lt}),leaf:K({color:ae.leaf,ramp:$.four,rim:.15}),leafDark:K({color:ae.leafDark,ramp:$.four,rim:.15}),planter:K({color:ae.planter,ramp:$.three,rim:.15}),ac:K({color:14605270,ramp:$.three,rim:.2})}}function Lh(n,e,{w:t,d:i,y:r,rise:s,tile:a,overhang:o=.42,hip:l=!1}){const c=Math.atan2(s,i/2+o),u=Math.hypot(i/2+o,s),f=t+o*2;for(const h of[-1,1]){n.at({p:[0,r,h*(i/2+o)/2+(h>0?i/2:0)*0],rx:0},()=>{});const d=h*(i/2+o)/2,g=r+s/2;n.box(a,{p:[0,g,d+(h>0,0)],s:[f,.09,u],rx:h*c});const v=Math.max(3,Math.floor(u/.34));for(let p=1;p<v;p++){const y=p/v,_=Et.lerp(0,h*(i/2+o),y),S=r+s*(1-y);n.box(e.roof.dark,{p:[0,S+.045,_],s:[f,.05,.05],rx:h*c})}for(let p=-f/2+.16;p<f/2;p+=.3)n.box(a,{p:[p,g+.05,d],s:[.085,.05,u],rx:h*c});const m=h*(i/2+o);n.box(a,{p:[0,r-s+.02,m-h*.05],s:[f,.16,.14]}),n.box(e.roof.dark,{p:[0,r-s-.04,m],s:[f,.07,.06]});for(let p=-f/2+.2;p<f/2;p+=.55)n.box(e.woodDark,{p:[p,r-s+.06,m-h*.22],s:[.07,.09,.5]});n.cyl(e.white,{p:[0,r-s-.09,m-h*.02],r:.055,h:f,seg:8,rz:Math.PI/2})}n.box(e.roof.dark,{p:[0,r+.1,0],s:[f,.14,.46]}),n.box(a,{p:[0,r+.2,0],s:[f,.1,.38]}),n.box(e.roof.dark,{p:[0,r+.28,0],s:[f,.08,.3]});for(const h of[-1,1])n.box(a,{p:[h*(f/2-.06),r+.3,0],s:[.16,.3,.42]}),n.box(e.roof.dark,{p:[h*(f/2-.06),r+.46,0],s:[.18,.1,.36]});if(!l)for(const h of[-1,1])n.at({p:[h*(t/2),r-s,0],ry:Math.PI/2},()=>{n.shape(e.wall.cream,[[-(i/2+o),0],[i/2+o,0],[0,s]],.12,{})});return c}function gr(n,e,{x:t,y:i,z:r,w:s,h:a,grille:o=!1,shutter:l=!1,dark:c=!1,sill:u=!0}){if(n.box(e.frame,{p:[t,i,r],s:[s+.1,a+.1,.09]}),n.box(c?e.glassDark:e.glass,{p:[t,i,r-.03],s:[s,a,.03]}),n.box(e.frame,{p:[t,i,r-.045],s:[.05,a,.04]}),n.box(e.frame,{p:[t,i+a*.5-.02,r-.045],s:[s,.05,.04]}),u&&n.box(e.concrete,{p:[t,i-a/2-.07,r-.05],s:[s+.24,.07,.16]}),o){for(let f=t-s/2+.09;f<t+s/2;f+=.11)n.box(e.metal,{p:[f,i,r-.1],s:[.022,a-.02,.022]});n.box(e.metal,{p:[t,i+a/2-.03,r-.1],s:[s,.03,.03]}),n.box(e.metal,{p:[t,i-a/2+.03,r-.1],s:[s,.03,.03]})}l&&n.box(e.shutter,{p:[t,i+a/2+.14,r-.06],s:[s+.22,.2,.18]})}function Dh(n,e,{z:t=.12,w:i,h:r=1.05,gateX:s=null,gateW:a=1.1}){const o=Math.max(2,Math.round(r/.2)),l=s===null?[[-i/2,i/2]]:[[-i/2,s-a/2],[s+a/2,i/2]];for(const[c,u]of l)if(!(u-c<.1)){for(let f=0;f<o;f++){const h=.02+f*(r/o)+r/o/2;n.box(e.block,{p:[(c+u)/2,h,t],s:[u-c,r/o-.018,.17]})}n.box(e.concrete,{p:[(c+u)/2,r+.05,t],s:[u-c+.06,.07,.23]});for(let f=0;f<o;f++){const h=.02+f*(r/o),d=r/o-.018;for(let g=c+(f%2?.2:.5);g<u-.1;g+=.62)n.box(e.concrete,{p:[g,h+d/2,t-.09],s:[.022,d*.82,.02]})}}if(s!==null){for(const c of[-1,1])n.box(e.metal,{p:[s+c*a/2,.62,t],s:[.09,1.24,.14]});for(let c=s-a/2+.12;c<s+a/2-.05;c+=.13)n.box(e.metal,{p:[c,.55,t],s:[.03,.98,.03]});n.box(e.metal,{p:[s,1.06,t],s:[a-.06,.05,.05]}),n.box(e.metal,{p:[s,.12,t],s:[a-.06,.05,.05]})}}function Ns(n,e,{x:t,y:i,z:r,ry:s=0}){n.at({p:[t,i,r],ry:s},()=>{n.box(e.ac,{p:[0,0,.24],s:[.78,.55,.3]}),n.cyl(e.dark,{p:[0,0,.085],r:.2,h:.03,seg:14,rx:Math.PI/2});for(let a=0;a<5;a++)n.box(e.metal,{p:[0,-.18+a*.09,.09],s:[.7,.02,.02]});n.box(e.metal,{p:[0,-.32,.24],s:[.86,.05,.36]}),n.cyl(e.white,{p:[.3,-.1,.42],r:.03,h:.5,seg:6,rx:.4})})}function Ur(n,e,{x:t,z:i,scale:r=1,seed:s=1}){const a=Ft(s*977);n.at({p:[t,0,i],s:r},()=>{n.cyl(e.planter,{p:[0,.13,0],r:.17,r2:.2,h:.26,seg:10}),n.cyl(e.planter,{p:[0,.27,0],r:.21,h:.04,seg:10});const o=a()<.5?e.leaf:e.leafDark,l=3+Math.floor(a()*3);for(let c=0;c<l;c++)n.blob(o,{p:[se(a,-.12,.12),se(a,.36,.62),se(a,-.12,.12)],r:se(a,.14,.24),seed:c+s,w:6,hs:4})})}function rn(n,e,{w:t=7.2,d:i=8,seed:r=1,wall:s,roof:a,storeys:o=2}){const l=Ft(r*5501),c=s||er(l,Object.values(e.wall)),u=a||er(l,[e.roof.slate,e.roof.warm,e.roof.dark]),f=se(l,1.5,2.6),h=o===2?5.5:3.2,d=f+i/2;n.boxOn(e.concrete,{p:[0,0,d],s:[t+.16,.42,i+.16]}),n.boxOn(c,{p:[0,.4,d],s:[t,h,i]}),o===2&&n.box(e.white,{p:[0,3.05,d],s:[t+.06,.14,i+.06]});for(const _ of[-1,1])n.box(e.white,{p:[_*t/2,.4+h/2,f+.01],s:[.09,h,.09]});const g=.4+h;Lh(n,e,{w:t,d:i,y:g+1.05,rise:1.05,tile:u});const v=f-.03,m=l()<.5?-t*.28:t*.28;n.box(e.dark,{p:[m,1.55,v+.16],s:[1.22,2.2,.4]}),n.box(e.woodDark,{p:[m,1.48,v+.02],s:[.98,2,.07]}),n.box(e.glassDark,{p:[m,2.05,v-.02],s:[.34,.72,.03]}),n.box(e.metal,{p:[m+.38,1.42,v-.05],s:[.05,.7,.05]}),n.box(e.concrete,{p:[m,.32,v-.36],s:[1.5,.16,.8]}),n.box(e.concrete,{p:[m,.16,v-.62],s:[1.5,.16,.5]}),n.box(e.metal,{p:[m,2.72,v-.36],s:[1.7,.07,.95],rx:.11});for(const _ of[-1,1])n.rod(e.metal,[m+_*.7,2.62,v+.02],[m+_*.7,2.9,v-.5],.02,4);n.box(e.white,{p:[m+.78,1.62,v+.01],s:[.26,.11,.03]}),n.box(e.dark,{p:[m+.78,1.35,v+.01],s:[.11,.16,.04]});const p=-m;if(gr(n,e,{x:p,y:1.72,z:v,w:1.9,h:1.35,grille:!0,shutter:l()<.5}),gr(n,e,{x:m+(m>0?-1.5:1.5),y:2.1,z:v,w:.6,h:.7,grille:!0}),o===2){const _=p;n.box(e.concrete,{p:[_,3.32,v-.42],s:[3,.12,.95]}),n.box(e.metal,{p:[_,3.82,v-.86],s:[3,.9,.06]});for(let S=_-1.42;S<=_+1.42;S+=.16)n.box(e.metal,{p:[S,3.82,v-.86],s:[.025,.86,.03]});n.box(e.metal,{p:[_,4.28,v-.86],s:[3.06,.06,.09]});for(const S of[-1,1])n.box(e.metal,{p:[_+S*1.5,3.82,v-.64],s:[.05,.9,.5]});for(const S of[-1,1])n.box(e.metal,{p:[_+S*1.15,4.42,v-.36],s:[.05,.62,.05]}),n.box(e.metal,{p:[_+S*1.15,4.7,v-.36],s:[.06,.08,.26]});if(n.cyl(e.metal,{p:[_,4.72,v-.36],r:.026,h:2.6,seg:6,rz:Math.PI/2}),l()<.75){const S=2+Math.floor(l()*3);for(let R=0;R<S;R++){const b=_-1+R*(2/Math.max(1,S-1)),A=se(l,.34,.52),x=se(l,.5,.78);n.plane(R%2?e.cloth:e.tarp,{p:[b,4.7-x/2-.03,v-.36],s:[A,x,1]})}}l()<.4&&n.box(e.cloth,{p:[_+se(l,-.5,.5),4.16,v-.86],s:[1.3,.22,.6]}),gr(n,e,{x:_,y:4.2,z:v-.02,w:2.4,h:1.35,dark:!0,sill:!1}),gr(n,e,{x:m,y:4.24,z:v,w:1.1,h:1.1,shutter:l()<.4})}for(const _ of[-1,1])n.cyl(e.white,{p:[_*(t/2-.09),(.4+h)/2,f+.06],r:.045,h:.4+h,seg:8});n.box(e.white,{p:[-m*.2+t*.42,1.55,v+.01],s:[.3,.42,.13]}),n.box(e.metal,{p:[-m*.2+t*.42,1.15,v+.01],s:[.24,.3,.1]}),Ns(n,e,{x:t*.36,y:.72,z:f-.35,ry:Math.PI});const y=m;Dh(n,e,{w:t+1.4,h:se(l,.85,1.25),gateX:y,gateW:1.15}),n.slab(e.concrete,{p:[y,.03,f/2],s:[1.2,f]});for(let _=0;_<4+Math.floor(l()*4);_++)Ur(n,e,{x:se(l,-t/2+.4,t/2-.4),z:se(l,.45,f-.25),scale:se(l,.8,1.25),seed:r*7+_});l()<.5&&n.box(e.metal,{p:[t*.36,.02,f*.55],s:[.6,.03,1.5]})}function Hx(n,e,{name:t="青空商店",sub:i="AOZORA STORE",seed:r=3,w:s=9.5,d:a=7.5,accent:o=ae.awningRed,signBg:l=ae.signBlue}){const c=Ft(r*331),u=.85,f=4.4,h=u+a/2;n.boxOn(e.concrete,{p:[0,0,h],s:[s+.18,.3,a+.18]}),n.boxOn(e.wall.beige,{p:[0,.28,h],s:[s,f,a]}),n.box(e.concrete,{p:[0,.28+f+.24,h],s:[s+.3,.48,a+.3]}),n.box(e.roof.dark,{p:[0,.28+f+.5,h],s:[s+.36,.08,a+.36]});const d=u-.02,g=Qo({text:t,sub:i,bg:l,fg:ae.signWhite,border:16316145}),v=K({color:16777215,map:g,ramp:$.three,rim:.15});n.box(e.dark,{p:[0,3.92,d-.06],s:[s-.3,1.06,.16]}),n.plane(v,{p:[0,3.92,d-.15],s:[s-.42,.92,1],ry:Math.PI});for(const T of[-1,1])n.rod(e.metal,[T*s*.26,4.62,d-.1],[T*s*.26,4.62,d-.62],.026,5),n.cyl(e.metal,{p:[T*s*.26,4.56,d-.66],r:.13,r2:.06,h:.16,seg:10});const m=Ah({text:"商店",bg:l,fg:ae.signWhite}),p=K({color:16777215,map:m,ramp:$.three,rim:.15,side:Lt});n.box(e.metal,{p:[-s/2-.05,3.3,d-.02],s:[.12,.12,.5]}),n.plane(p,{p:[-s/2-.42,2.9,d-.02],s:[.62,1.9,1],ry:Math.PI/2});const y=K({color:16777215,ramp:$.four,rim:.1,side:Lt,map:Ch({a:o,b:ae.awningStripe,count:14})}),_=1.85;n.box(y,{p:[0,3.06,d-_/2],s:[s-.5,.06,_],rx:.16}),n.box(y,{p:[0,2.72,d-_],s:[s-.5,.34,.05]});for(const T of[-1,1])n.rod(e.metal,[T*(s/2-.3),3.32,d-.02],[T*(s/2-.3),2.94,d-_],.03,5),n.rod(e.metal,[T*(s/2-.3),2.96,d-_],[T*(s/2-.3),2.2,d-.02],.022,5);n.rod(e.metal,[-(s/2-.3),2.94,d-_],[s/2-.3,2.94,d-_],.03,6);const S=K({color:16777215,ramp:$.two,rim:.05,map:Rh({tint:ae.wallCream,seed:r})}),R=s-2.6;n.plane(S,{p:[-.4,1.62,d-.03],s:[R,2.5,1],ry:Math.PI});for(let T=-.4-R/2;T<=-.4+R/2+.01;T+=R/4)n.box(e.frame,{p:[T,1.62,d-.07],s:[.07,2.56,.08]});n.box(e.frame,{p:[-.4,2.9,d-.07],s:[R+.1,.12,.1]}),n.box(e.frame,{p:[-.4,.4,d-.07],s:[R+.1,.24,.12]}),n.box(e.shutter,{p:[-.4,3.12,d+.04],s:[R+.3,.3,.28]});const b=K({color:ae.noren,ramp:$.four,rim:.1,side:Lt});for(let T=0;T<4;T++)n.plane(b,{p:[-.4-1.2+T*.8,2.44,d-.14],s:[.74,.62,1]});n.cyl(e.woodDark,{p:[-.4,2.76,d-.14],r:.028,h:3.4,seg:6,rz:Math.PI/2});const A=K({color:14272936,ramp:$.three,rim:.15}),x=[15229500,6989903,15910207,14240362,9400272];for(let T=0;T<4;T++){const D=s*.3-T*.62,P=d-.62-T%2*.5;n.box(A,{p:[D,.16,P],s:[.56,.3,.42],ry:se(c,-.15,.15)}),n.box(A,{p:[D,.46,P],s:[.56,.3,.42],ry:se(c,-.15,.15)});for(let O=0;O<5;O++)n.sphere(K({color:er(c,x),ramp:$.four,rim:.2}),{p:[D+se(c,-.2,.2),.66,P+se(c,-.14,.14)],r:se(c,.06,.1),w:7,hs:5})}for(const T of[.18,-.18])n.box(e.woodLight,{p:[-s*.36+T*.8,.42,d-1.3],s:[.5,.84,.04],rx:T});Ur(n,e,{x:-s*.44,z:d-.5,scale:1.35,seed:r+11}),Ur(n,e,{x:-s*.44,z:d-1.05,scale:1.1,seed:r+12}),Ns(n,e,{x:s*.42,y:3.6,z:u+.1,ry:Math.PI})}function hs(n,e,{name:t,sub:i="",accent:r,signBg:s,w:a=6.2,d:o=6.5,seed:l=5,banner:c=null}){const u=Ft(l*719),f=.7,h=3.5,d=f+o/2;n.boxOn(e.concrete,{p:[0,0,d],s:[a+.14,.26,o+.14]}),n.boxOn(e.wall.warm,{p:[0,.24,d],s:[a,h,o]}),n.box(e.concrete,{p:[0,.24+h+.2,d],s:[a+.26,.4,o+.26]});const g=f-.02,v=Qo({text:t,sub:i,bg:s,fg:ae.signWhite,border:null,h:200}),m=K({color:16777215,map:v,ramp:$.three,rim:.15});n.box(e.dark,{p:[0,3.16,g-.05],s:[a-.2,.8,.14]}),n.plane(m,{p:[0,3.16,g-.13],s:[a-.34,.68,1],ry:Math.PI});const p=K({color:16777215,ramp:$.four,rim:.1,side:Lt,map:Ch({a:r,b:ae.awningStripe,count:10})});n.box(p,{p:[0,2.5,g-.75],s:[a-.4,.05,1.5],rx:.19}),n.box(p,{p:[0,2.2,g-1.5],s:[a-.4,.3,.05]});for(const _ of[-1,1])n.rod(e.metal,[_*(a/2-.26),2.68,g],[_*(a/2-.26),2.4,g-1.5],.026,5);const y=K({color:16777215,ramp:$.two,rim:.05,map:Rh({tint:ae.wallBeige,seed:l+2})});n.plane(y,{p:[0,1.4,g-.03],s:[a-1.4,2.1,1],ry:Math.PI});for(let _=-(a-1.4)/2;_<=(a-1.4)/2+.01;_+=(a-1.4)/3)n.box(e.frame,{p:[_,1.4,g-.07],s:[.07,2.16,.08]});if(n.box(e.frame,{p:[0,.36,g-.07],s:[a-1.3,.2,.11]}),c){const _=K({color:16777215,ramp:$.three,rim:.1,side:Lt,map:Ah({text:c.text,bg:c.bg,fg:c.fg})}),S=-a*.4;n.cyl(e.metal,{p:[S,1.3,g-1.75],r:.03,h:2.6,seg:6}),n.box(e.metal,{p:[S,.06,g-1.75],s:[.4,.12,.4]}),n.plane(_,{p:[S+.36,1.72,g-1.75],s:[.66,1.72,1]}),n.cyl(e.metal,{p:[S+.2,2.58,g-1.75],r:.018,h:.42,seg:5,rz:Math.PI/2})}for(let _=0;_<3;_++)Ur(n,e,{x:se(u,-a*.45,a*.45),z:g-se(u,.3,.9),scale:se(u,.9,1.3),seed:l*3+_});Ns(n,e,{x:a*.38,y:2.9,z:f+.08,ry:Math.PI})}function wa(n,e,{w:t=11,d:i=7,seed:r=9,wall:s}){const a=Ft(r*1301),o=s||e.wall.grey,l=1.4,c=l+i/2,u=5.9;n.boxOn(e.concrete,{p:[0,0,c],s:[t+.2,.35,i+.2]}),n.boxOn(o,{p:[0,.33,c],s:[t,u,i]}),Lh(n,e,{w:t,d:i,y:.33+u+.75,rise:.75,tile:e.roof.dark,overhang:.5});const f=l-.02;n.box(e.concrete,{p:[0,3.02,f-.62],s:[t,.16,1.25]}),n.box(e.metal,{p:[0,3.52,f-1.2],s:[t,.05,.07]}),n.box(e.metal,{p:[0,3.14,f-1.2],s:[t,.05,.07]});for(let A=-t/2+.1;A<t/2;A+=.15)n.box(e.metal,{p:[A,3.34,f-1.2],s:[.025,.44,.03]});for(let A=-t/2+.6;A<t/2;A+=2.4)n.box(e.metal,{p:[A,1.6,f-1.2],s:[.11,3,.11]});for(let A=0;A<4;A++){const x=-t/2+t*(A+.5)/4;for(const[T,D]of[[1.35,f],[4.05,f-.05]])n.box(e.dark,{p:[x,T,D+.12],s:[1,2.1,.3]}),n.box(e.woodDark,{p:[x,T,D],s:[.86,1.98,.06]}),n.box(e.metal,{p:[x+.32,T-.05,D-.05],s:[.04,.5,.04]}),n.box(e.white,{p:[x+.62,T+.5,D],s:[.22,.3,.1]}),gr(n,e,{x:x-.85,y:T+.35,z:D,w:.55,h:.65,grille:!0,sill:!1});Ns(n,e,{x:x+.3,y:.6,z:l-.4,ry:Math.PI})}const h=13,d=.232,g=.27,v=f-1.62,m=t/2-.25,p=.28,y=Math.hypot(d,g)*h,_=-Math.atan2(d,g),S=m-g*(h-1)/2,R=p+d*(h-1)/2;for(let A=0;A<h;A++){const x=m-A*g,T=p+A*d;n.box(e.metal,{p:[x,T,v],s:[g+.03,.045,1.05]}),n.box(e.dark,{p:[x+g/2-.02,T-d/2,v],s:[.03,d-.05,1.05]})}for(const A of[-1,1]){const x=v+A*.55;n.box(e.metal,{p:[S,R-.14,x],s:[y,.2,.06],rz:_}),n.box(e.metal,{p:[S,R+.9,x],s:[y,.05,.05],rz:_});for(let T=1;T<h;T+=3)n.box(e.metal,{p:[m-T*g,p+T*d+.45,x],s:[.04,.94,.04]})}const b=m-(h-1)*g;n.box(e.concrete,{p:[b-.45,p+(h-1)*d,v],s:[.9,.1,1.05]}),n.box(e.concrete,{p:[b-.45,p+(h-1)*d,v+.62],s:[.9,.1,.9]});for(const A of[m-g*3,m-g*8])n.box(e.metal,{p:[A,(p+d*((m-A)/g))/2,v],s:[.09,p+d*((m-A)/g),.09]});n.box(e.metal,{p:[-t/2+.9,1.1,f-1.5],s:[1.3,.75,.3]});for(let A=0;A<4;A++)n.box(e.dark,{p:[-t/2+.42+A*.32,1.1,f-1.66],s:[.28,.66,.03]});n.box(e.metal,{p:[-t/2+.9,.36,f-1.5],s:[.1,.72,.1]});for(let A=0;A<5;A++)Ur(n,e,{x:se(a,-t/2+.5,t/2-.5),z:se(a,.3,l-.2),scale:se(a,.85,1.2),seed:r*13+A});Dh(n,e,{w:t+.8,h:.62,gateX:-t*.3,gateW:2.6})}function Lc(n,e,{w:t=6,seed:i=11,kind:r="parking"}){const s=Ft(i*173);if(r==="parking"){n.slab(e.concrete,{p:[0,.02,3.2],s:[t,6.4]});for(let a=0;a<=2;a++)n.slab(e.white,{p:[-t/2+t*a/2,.03,3.2],s:[.1,6.2]});n.slab(e.white,{p:[0,.03,.35],s:[t,.1]});for(let a=0;a<2;a++)n.boxOn(e.concrete,{p:[-t/4+a*t/2,.02,5.4],s:[1.5,.12,.16]});for(let a=0;a<3;a++)n.cyl(e.metal,{p:[-t/2+.3+a*(t-.6)/2,.4,.3],r:.04,h:.8,seg:6}),n.sphere(e.dark,{p:[-t/2+.3+a*(t-.6)/2,.82,.3],r:.05,w:8,hs:6}),n.box(e.metal,{p:[-t/2+.3+a*(t-.6)/2+(t-.6)/4,.7,.3],s:[(t-.6)/2,.03,.03]})}else{n.slab(e.concrete,{p:[0,.02,3],s:[t,6]});for(let a=0;a<8;a++)n.blob(e.leafDark,{p:[se(s,-t/2,t/2),.6,5.6],r:se(s,.55,.85),seed:i+a,w:6,hs:4});n.boxOn(e.block,{p:[0,0,5.95],s:[t,1.5,.18]})}}const Vx=[["E",-58,rn,{w:7.6,d:8.2,seed:21}],["E",-48,rn,{w:7,d:7.6,seed:22,storeys:2}],["E",-38,wa,{w:11.5,d:7.5,seed:23}],["E",-27,Lc,{w:6.5,seed:24,kind:"parking"}],["E",-18.5,rn,{w:7.4,d:8,seed:25}],["E",-8.5,hs,{name:"田中ベーカリー",sub:"BAKERY",accent:ae.awningGreen,signBg:4156234,w:6.6,d:6.8,seed:26}],["E",2.5,Hx,{name:"青空商店",sub:"AOZORA STORE",seed:27,w:9.8,d:7.8,accent:ae.awningRed,signBg:ae.signBlue}],["E",11.5,hs,{name:"丸山米穀店",sub:"",accent:14197050,signBg:9067050,w:6,d:6.4,seed:28}],["E",30.5,rn,{w:7.2,d:7.8,seed:29}],["E",40,hs,{name:"こばやし理容",sub:"BARBER",accent:4027056,signBg:3104138,w:6,d:6.2,seed:30}],["E",50,rn,{w:7.6,d:8,seed:31}],["W",-60,rn,{w:7.2,d:7.8,seed:41}],["W",-50,Lc,{w:6,seed:42,kind:"alley"}],["W",-41,rn,{w:7.8,d:8.4,seed:43}],["W",-30,wa,{w:11,d:7.2,seed:44,wall:null}],["W",-19,rn,{w:7,d:7.4,seed:45}],["W",-9.5,hs,{name:"氷",sub:"KAKIGŌRI",accent:13191748,signBg:13191748,w:5.8,d:6,seed:46,banner:{text:"氷",bg:16316145,fg:12726063}}],["W",.5,rn,{w:7.4,d:8,seed:47}],["W",10.5,rn,{w:7,d:7.6,seed:48,storeys:2}],["W",31,wa,{w:11,d:7.4,seed:49}],["W",42,rn,{w:7.4,d:7.8,seed:50}],["W",52,rn,{w:7,d:7.4,seed:51}]];function Wx(){const n=new Yn("buildings",{chunk:44}),e=Gx();for(const[i,r,s,a]of Vx){const o=i==="E";n.at({p:[o?V.buildLine:-4.95,V.walkY,r],ry:o?Math.PI/2:-Math.PI/2},()=>s(n,e,a))}const t=Ft(60321);for(let i=0;i<15;i++){const r=i%2===0,s=-70+i*9.6+se(t,-2,2),a=(r?1:-1)*se(t,17,27);Math.abs(s-V.railZ)<9||n.at({p:[a,0,s],ry:se(t,-Math.PI,Math.PI)},()=>{rn(n,e,{w:se(t,6.4,8.4),d:se(t,6.5,8.5),seed:100+i})})}return n.build()}function Ih(n,e,{from:t,dir:i,len:r,radius:s,depth:a,rnd:o,tips:l}){const c=t.clone().addScaledVector(i,r);if(n.rod(e.bark,t.toArray(),c.toArray(),s,a>1?6:5),a<=0||r<.5){l.push({p:c,r:s});return}const u=a>2||o()<.65?2:3;for(let f=0;f<u;f++){const h=i.clone(),d=new U(o()-.5,o()*.3,o()-.5).normalize();h.applyAxisAngle(d,se(o,.38,.78)),h.y+=se(o,.05,.3),h.normalize(),Ih(n,e,{from:c,dir:h,len:r*se(o,.6,.78),radius:s*.66,depth:a-1,rnd:o,tips:l})}}function Xx(n,e,{h:t=7.5,seed:i=1,lean:r=.1,canopy:s=1}){const a=Ft(i*7919),o=[],l=new U(0,0,0),c=t*se(a,.36,.46),u=new U(Math.cos(i)*r,1,Math.sin(i*1.7)*r).normalize();let f=l.clone(),h=t*.042;n.cyl(e.bark,{p:[0,.12,0],r:h*1.5,r2:h*1.15,h:.26,seg:9});for(let m=0;m<3;m++){const p=c/3,y=u.clone();y.x+=se(a,-.09,.09),y.z+=se(a,-.09,.09),y.normalize();const _=f.clone().addScaledVector(y,p);n.rod(e.bark,f.toArray(),_.toArray(),h,9);for(let S=0;S<3;S++){const R=(S+.5)/3,b=f.clone().lerp(_,R);n.cyl(e.barkLight,{p:b.toArray(),r:h*1.02,h:.05,seg:9})}f=_,h*=.84}const d=3+Math.floor(a()*3);for(let m=0;m<d;m++){const p=m/d*Math.PI*2+a()*.8,y=new U(Math.cos(p)*.75,se(a,.55,.95),Math.sin(p)*.75).normalize();Ih(n,e,{from:f,dir:y,len:t*se(a,.2,.28),radius:h*.8,depth:3,rnd:a,tips:o})}const g=[e.blossom,e.blossomLight,e.blossomDeep],v=o.slice();for(const m of v){const p=1+Math.floor(a()*2);for(let y=0;y<p;y++){const _=new U(se(a,-.5,.5),se(a,-.25,.5),se(a,-.5,.5)),S=m.p.clone().add(_),b=S.y>f.y+t*.16?er(a,[g[0],g[1],g[1]]):er(a,[g[0],g[2]]);n.blob(b,{p:S.toArray(),s:[se(a,.9,1.5)*s,se(a,.6,.95)*s,se(a,.9,1.5)*s],seed:Math.floor(a()*8)+1,jitter:.42,w:6,hs:4})}}for(let m=0;m<3;m++){const p=a()*Math.PI*2,y=t*se(a,.1,.26);n.blob(g[0],{p:[Math.cos(p)*y,f.y+t*se(a,.18,.34),Math.sin(p)*y],s:[se(a,2.2,3.2)*s,se(a,1.4,2)*s,se(a,2.2,3.2)*s],seed:m+2,jitter:.38,w:7,hs:4})}}function Dc(n,e,t,{x:i,z:r,radius:s,count:a}){for(let o=0;o<a;o++){const l=t()*Math.PI*2,c=Math.sqrt(t())*s;n.plane(e,{p:[i+Math.cos(l)*c,.014,r+Math.sin(l)*c],s:[se(t,.05,.1),se(t,.05,.1),1],rx:-Math.PI/2,rz:t()*Math.PI})}}const qx=[...Array.from({length:9},(n,e)=>({x:-46+e*11.5,z:V.railZ+5.6,h:8.2,seed:200+e})).filter(n=>Math.abs(n.x)>14),...Array.from({length:8},(n,e)=>({x:-42+e*11.5,z:V.railZ-5.9,h:7.6,seed:300+e})).filter(n=>Math.abs(n.x)>14),{x:7.4,z:-31.2,h:8.6,seed:401,lean:.22},{x:-7,z:-45.9,h:8,seed:402,lean:.2},{x:7.2,z:-13.3,h:7.4,seed:403,lean:.24},{x:-6.8,z:-14,h:8.8,seed:404,lean:.26},{x:7.6,z:-3.8,h:7.8,seed:405,lean:.2},{x:-7.4,z:5.6,h:8.4,seed:406,lean:.24},{x:7.4,z:35.6,h:8.2,seed:409,lean:.22},{x:-7,z:47,h:7.8,seed:410,lean:.2},{x:-6.6,z:14.6,h:5.8,seed:501,lean:.3,canopy:.78},{x:6.8,z:25.8,h:6.8,seed:502,lean:.3,canopy:.9}];function Yx(){const n=new Yn("sakura",{chunk:44}),e=Ft(31337),t={bark:K({color:ae.bark,ramp:$.three,rim:.2}),barkLight:K({color:ae.barkLight,ramp:$.three,rim:.2}),blossom:K({color:ae.blossom,ramp:$.bloom,rim:.3,emissive:14252966,emissiveIntensity:.17}),blossomLight:K({color:ae.blossomLight,ramp:$.bloom,rim:.35,emissive:15246014,emissiveIntensity:.16}),blossomDeep:K({color:ae.blossomDeep,ramp:$.bloom,rim:.25,emissive:12871055,emissiveIntensity:.18})},i=K({color:ae.petal,ramp:$.two,rim:0});for(const r of qx)n.at({p:[r.x,0,r.z]},()=>{Xx(n,t,{h:r.h,seed:r.seed,lean:r.lean??.12,canopy:r.canopy??1})}),Dc(n,i,e,{x:r.x,z:r.z,radius:r.h*.5,count:90});for(const r of[-1,1])for(let s=V.zMin+8;s<V.zMax-8;s+=1.1)s>V.gateNear-2&&s<V.gateFar+2||Dc(n,i,e,{x:r*(V.roadHalf-.16),z:s,radius:.42,count:4});return n.build({castShadow:!0,receiveShadow:!0})}const Zx=`
attribute vec3 aOffset;
attribute vec4 aRand;

uniform float uTime;
uniform vec3 uOrigin;
uniform vec3 uSize;
uniform float uScale;
uniform float uWind;

varying float vFace;
varying float vHeight;
varying vec2 vUv;

void main() {
	float t = uTime;

	// Fall, then wrap through the volume height.
	float fall = 0.30 + aRand.x * 0.55;
	float y = mod( aOffset.y - t * fall, uSize.y );

	// Two out-of-phase oscillations give the side-to-side flutter that makes
	// a falling petal read as a petal rather than as snow.
	float sway = 0.55 + aRand.w * 1.5;
	float px = aOffset.x + sin( t * ( 0.45 + aRand.y * 0.6 ) + aRand.z * 6.283 ) * sway
		+ t * uWind;
	float pz = aOffset.z + cos( t * ( 0.38 + aRand.z * 0.5 ) + aRand.y * 6.283 ) * sway * 0.8;

	// Wrap horizontally around the player so the drift never runs out.
	px = mod( px - uOrigin.x + uSize.x * 0.5, uSize.x ) - uSize.x * 0.5 + uOrigin.x;
	pz = mod( pz - uOrigin.z + uSize.z * 0.5, uSize.z ) - uSize.z * 0.5 + uOrigin.z;

	vec3 world = vec3( px, y, pz );
	vHeight = y / uSize.y;

	vec4 mv = modelViewMatrix * vec4( world, 1.0 );

	// Billboard, spin in screen space, and squash on one axis to fake the
	// petal turning edge-on as it tumbles.
	float spin = t * ( 0.9 + aRand.x * 2.2 ) + aRand.y * 6.283;
	float tumble = sin( t * ( 0.8 + aRand.w * 1.6 ) + aRand.x * 6.283 );
	vFace = tumble;

	vec2 q = position.xy * uScale * ( 0.8 + aRand.z * 0.5 );
	q.x *= 0.28 + 0.72 * abs( tumble );
	float c = cos( spin ), s = sin( spin );
	q = vec2( q.x * c - q.y * s, q.x * s + q.y * c );

	mv.xy += q;
	gl_Position = projectionMatrix * mv;
	vUv = uv;
}
`,$x=`
uniform sampler2D uMap;
uniform vec3 uFront;
uniform vec3 uBack;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;

varying float vFace;
varying float vHeight;
varying vec2 vUv;

void main() {
	float a = texture2D( uMap, vUv ).a;
	if ( a < 0.35 ) discard;

	// The back of a petal is in its own shadow — swapping tone as it tumbles
	// is what gives the drift its shimmer.
	vec3 col = mix( uBack, uFront, smoothstep( -0.2, 0.4, vFace ) );
	// Petals higher in the column catch more light.
	col *= 0.88 + 0.20 * vHeight;

	float depth = gl_FragCoord.z / gl_FragCoord.w;
	float fog = smoothstep( uFogNear, uFogFar, depth );
	col = mix( col, uFogColor, fog * 0.85 );

	gl_FragColor = vec4( col, 1.0 );
	#include <colorspace_fragment>
}
`;function Kx({count:n=2600,size:e=[64,26,64],fog:t}={}){const i=new li(1,1),r=new od;r.index=i.index,r.attributes.position=i.attributes.position,r.attributes.uv=i.attributes.uv,r.instanceCount=n;const s=Ft(9182),a=new Float32Array(n*3),o=new Float32Array(n*4);for(let u=0;u<n;u++)a[u*3]=se(s,-e[0]/2,e[0]/2),a[u*3+1]=s()*e[1],a[u*3+2]=se(s,-e[2]/2,e[2]/2),o[u*4]=s(),o[u*4+1]=s(),o[u*4+2]=s(),o[u*4+3]=s();r.setAttribute("aOffset",new Ol(a,3)),r.setAttribute("aRand",new Ol(o,4));const l={uTime:{value:0},uOrigin:{value:new U},uSize:{value:new U(...e)},uScale:{value:.115},uWind:{value:.2},uMap:{value:Ex()},uFront:{value:new Oe(ae.petal).convertSRGBToLinear()},uBack:{value:new Oe(ae.blossomDeep).convertSRGBToLinear().multiplyScalar(.82)},uFogColor:{value:new Oe(t?.color??16771564).convertSRGBToLinear()},uFogNear:{value:t?.near??40},uFogFar:{value:t?.far??190}},c=new Bt(r,new It({uniforms:l,vertexShader:Zx,fragmentShader:$x,side:Lt,transparent:!1,depthWrite:!0}));return c.name="petals",c.frustumCulled=!1,{mesh:c,update(u,f){l.uTime.value=u,l.uOrigin.value.set(f.x,0,f.z)}}}function Jx(){return{concrete:K({color:ae.poleConcrete,ramp:$.three,rim:.18}),band:K({color:ae.poleBand,ramp:$.three,rim:.2}),metal:K({color:10855341,ramp:$.three,rim:.3}),darkMetal:K({color:6051942,ramp:$.three,rim:.25}),wire:K({color:ae.wire,ramp:$.two,rim:.3}),dark:K({color:3814976,ramp:$.two,rim:.25}),white:K({color:16184302,ramp:$.three,rim:.25}),grey:K({color:9407640,ramp:$.three,rim:.2}),vendRed:K({color:ae.vendRed,ramp:$.three,rim:.2}),vendBlue:K({color:ae.vendBlue,ramp:$.three,rim:.2}),mirrorPole:K({color:ae.mirrorOrange,ramp:$.three,rim:.25}),mirrorFace:K({color:ae.mirrorFace,ramp:$.two,rim:.6}),guardrail:K({color:ae.guardrail,ramp:$.three,rim:.3}),tyre:K({color:ae.tyre,ramp:$.two,rim:.25}),bike:K({color:ae.bikeFrame,ramp:$.three,rim:.3}),bike2:K({color:ae.bikeFrame2,ramp:$.three,rim:.3}),basket:K({color:10133672,ramp:$.three,rim:.3}),rim:K({color:ae.bikeMetal,ramp:$.three,rim:.55}),cloth:K({color:14273979,ramp:$.four,rim:.2}),cone:K({color:ae.cone,ramp:$.three,rim:.25}),bin:K({color:ae.bin,ramp:$.three,rim:.2}),post:K({color:13645359,ramp:$.three,rim:.25}),cat:K({color:ae.catFur,ramp:$.four,rim:.3}),crow:K({color:ae.crow,ramp:$.two,rim:.4}),leaf:K({color:ae.leaf,ramp:$.four,rim:.15}),wood:K({color:ae.woodLight,ramp:$.three,rim:.2}),stopSign:K({color:16777215,map:_x(),ramp:$.two,rim:.15,transparent:!0,alphaTest:.5,side:Lt}),glowPatch:new ir({map:bx("rgba(255,238,200,0.20)"),transparent:!0,depthWrite:!1,blending:Ms,toneMapped:!1,opacity:.55})}}function Ic(n,e,{accent:t=ae.vendRed,seed:i=1,sold:r=!1}){const l=t===ae.vendRed?e.vendRed:e.vendBlue,c=Mx({accent:t,drinks:ox,seed:i}),u=K({color:16777215,map:c,emissiveMap:c,emissive:16773848,emissiveIntensity:r?.09:.19,ramp:$.three,rim:.15});n.boxOn(l,{p:[0,.04,0],s:[1.12,1.86,.78]}),n.boxOn(e.dark,{p:[0,0,0],s:[1.12-.06,.06,.78-.04]}),n.plane(u,{p:[0,.04+1.86/2,-.78/2-.012],s:[1.12-.09,1.86-.07,1],ry:Math.PI});for(const[h,d,g,v]of[[0,1.86-.035,1.12,.07],[0,.035,1.12,.07],[-.538,1.86/2,.045,1.86],[1.12/2-.022,1.86/2,.045,1.86]])n.box(l,{p:[h,.04+d,-.78/2-.02],s:[g,v,.05]});n.box(l,{p:[0,.04+1.86+.06,0],s:[1.12+.04,.12,.78+.03]}),n.box(e.metal,{p:[1.12*.3,1.28,-.78/2-.05],s:[.09,.14,.05]}),n.cyl(e.metal,{p:[1.12*.3,1.08,-.78/2-.05],r:.035,h:.05,seg:10,rx:Math.PI/2}),n.box(e.dark,{p:[-1.12*.1,.36,-.78/2-.06],s:[.56,.22,.06],rx:.18});for(const h of[-1,1])for(const d of[-1,1])n.box(e.dark,{p:[h*(1.12/2-.1),.02,d*(.78/2-.1)],s:[.12,.04,.12]});const f=new Bt(new li(1.7,1.7),e.glowPatch);f.rotation.x=-Math.PI/2,f.position.set(0,.015,-.72),f.renderOrder=5,n.attach(f)}function jx(n,e){n.boxOn(e.bin,{p:[0,0,0],s:[.52,.98,.52]}),n.box(e.dark,{p:[0,1,0],s:[.56,.06,.56]}),n.cyl(e.dark,{p:[0,.86,-.27],r:.16,h:.06,seg:12,rx:Math.PI/2}),n.box(e.white,{p:[0,.5,-.27],s:[.34,.2,.02]})}function Uc(n,e,{h:t=9.4,transformer:i=!1,lamp:r=!1,tag:s="",lean:a=0}){n.at({rz:a},()=>{n.cyl(e.concrete,{p:[0,t/2,0],r:.14,r2:.09,h:t,seg:10}),n.cyl(e.concrete,{p:[0,.06,0],r:.19,h:.12,seg:10});for(let o=1.6;o<t-.6;o+=2.2)n.cyl(e.band,{p:[0,o,0],r:.135-o*.004,h:.1,seg:10});for(const[o,l,c]of[[t-.5,1.9,3],[t-1.35,1.6,3]]){n.box(e.darkMetal,{p:[0,o,0],s:[l,.09,.09]}),n.box(e.darkMetal,{p:[0,o-.24,0],s:[.5,.06,.06],rz:.5});for(let u=0;u<c;u++){const f=-l/2+l*u/(c-1);n.cyl(e.grey,{p:[f,o+.14,0],r:.055,h:.14,seg:8}),n.cyl(e.grey,{p:[f,o+.24,0],r:.075,h:.06,seg:8}),n.cyl(e.darkMetal,{p:[f,o+.06,0],r:.02,h:.12,seg:6})}}if(i){n.box(e.darkMetal,{p:[0,t-2.5,0],s:[1.1,.07,.5]});for(const o of[-.3,.3])n.cyl(e.grey,{p:[o,t-2.9,.06],r:.24,h:.72,seg:12}),n.cyl(e.grey,{p:[o,t-2.52,.06],r:.26,h:.06,seg:12}),n.cyl(e.band,{p:[o,t-2.44,.06],r:.06,h:.12,seg:8});n.box(e.darkMetal,{p:[0,t-2.2,0],s:[.9,.5,.06]})}if(r&&(n.rod(e.metal,[0,t-3.6,0],[0,t-3.4,-.85],.03,5),n.box(e.white,{p:[0,t-3.42,-.95],s:[.26,.1,.5]}),n.box(e.band,{p:[0,t-3.49,-.95],s:[.2,.04,.42]})),n.torus(e.wire,{p:[0,t-3,.22],r:.26,tube:.045,rx:.4,seg:12,rseg:5}),n.box(e.grey,{p:[0,t-4.2,.2],s:[.26,.4,.18]}),s){const o=K({color:16777215,map:Sx(s),ramp:$.two,rim:.1,side:Lt});n.plane(o,{p:[0,3.1,-.16],s:[.16,.32,1],ry:Math.PI})}})}function Qx(n,e,{frame:t=e.bike,seed:i=1}){const r=Ft(i*613),s=.335,a=[-.55,s],o=[.55,s],l=[-.09,.27],c=[-.27,.8],u=[.41,.51],f=[.47,.76],h=[.5,.98],d=(p,y,_,S,R=6,b=0)=>n.rod(p,[y[0],y[1],b],[_[0],_[1],b],S,R);for(const[p,y]of[a,o]){n.torus(e.tyre,{p:[p,y,0],r:s,tube:.036,seg:20,rseg:5}),n.torus(e.rim,{p:[p,y,0],r:s-.05,tube:.014,seg:20,rseg:4});for(let _=0;_<9;_++){const S=_/9*Math.PI,R=Math.cos(S)*(s-.055),b=Math.sin(S)*(s-.055);n.rod(e.rim,[p-R,y-b,0],[p+R,y+b,0],.006,3)}n.cyl(e.rim,{p:[p,y,0],r:.045,h:.09,seg:10,rx:Math.PI/2}),n.cyl(e.dark,{p:[p,y+s-.05,0],r:.011,h:.06,seg:5})}const g=(p,y,_)=>{for(let R=0;R<=9;R++){const b=y+(_-y)*(R/9);n.box(t,{p:[p[0]+Math.cos(b)*(s+.055),p[1]+Math.sin(b)*(s+.055),0],s:[.1,.018,.1],rz:b-Math.PI/2})}};g(o,.35,Math.PI-.55),g(a,.55,Math.PI-.3),d(t,l,c,.021,8),d(t,l,u,.024,8),d(t,u,f,.026,8),d(t,f,[.13,.66],.019,6),d(t,[.13,.66],[-.2,.66],.019,6),d(t,[-.2,.66],c,.019,6);for(const p of[-.055,.055])n.rod(t,[l[0],l[1],p],[a[0],a[1],p],.015,5),n.rod(t,[c[0],c[1]-.05,p],[a[0],a[1],p],.014,5);for(const p of[-.05,.05])n.rod(t,[u[0],u[1],p],[o[0],o[1],p],.017,5);n.cyl(e.rim,{p:[l[0],l[1],0],r:.032,h:.13,seg:10,rx:Math.PI/2}),n.cyl(e.rim,{p:[l[0],l[1],.075],r:.1,h:.012,seg:16,rx:Math.PI/2}),n.box(t,{p:[(l[0]+a[0])/2,l[1]-.02,.075],s:[.5,.13,.035]}),n.cyl(t,{p:[l[0],l[1],.075],r:.125,h:.035,seg:16,rx:Math.PI/2}),n.cyl(e.rim,{p:[a[0],a[1],.062],r:.055,h:.02,seg:12,rx:Math.PI/2});for(const p of[-1,1])n.rod(e.rim,[l[0],l[1],p*.075],[l[0]+p*.14,l[1]-p*.1,p*.085],.015,5),n.box(e.dark,{p:[l[0]+p*.14,l[1]-p*.1,p*.135],s:[.11,.025,.07]});n.rod(e.rim,[f[0],f[1],0],[h[0],h[1],0],.019,6),n.rod(e.rim,[h[0],h[1],-.14],[h[0],h[1],.14],.016,6);for(const p of[-1,1])n.rod(e.rim,[h[0],h[1],p*.14],[h[0]-.08,h[1]+.02,p*.26],.016,5),n.cyl(e.dark,{p:[h[0]-.1,h[1]+.025,p*.28],r:.022,h:.11,seg:8,rz:Math.PI/2,ry:p*.5}),n.rod(e.rim,[h[0]-.06,h[1]+.01,p*.22],[h[0]+.08,h[1]-.04,p*.2],.011,4);n.cyl(e.rim,{p:[h[0]-.02,h[1]+.04,.11],r:.026,h:.03,seg:10}),n.rod(e.rim,[c[0],c[1],0],[c[0],c[1]+.06,0],.017,6),n.box(e.dark,{p:[c[0]-.02,c[1]+.1,0],s:[.26,.055,.15]}),n.sphere(e.dark,{p:[c[0]+.11,c[1]+.1,0],s:[.12,.05,.09],w:8,hs:5});const v=.66,m=.8;n.box(e.basket,{p:[v,m,0],s:[.3,.24,.32]}),n.box(e.basket,{p:[v,m+.13,0],s:[.33,.025,.35]});for(let p=-1;p<=1;p++)n.box(e.rim,{p:[v,m,p*.11],s:[.31,.245,.012]}),n.box(e.rim,{p:[v+p*.1,m,0],s:[.012,.245,.33]});n.rod(e.rim,[v-.13,m-.1,0],[f[0],f[1]-.08,0],.014,5),n.box(t,{p:[-.47,.63,0],s:[.36,.028,.2]});for(const p of[-1,1])n.rod(e.rim,[-.6,.62,p*.09],[a[0]+.02,a[1]+.04,p*.075],.011,4);n.rod(e.rim,[-.28,.24,.06],[-.4,0,.15],.014,5),n.cyl(e.rim,{p:[.5,.6,0],r:.038,h:.07,seg:10,rz:Math.PI/2}),n.cyl(e.mirrorFace,{p:[.545,.6,0],r:.034,h:.012,seg:10,rz:Math.PI/2}),n.box(e.cone,{p:[-.62,.6,0],s:[.03,.05,.09]}),r()<.5&&n.box(e.cloth??e.basket,{p:[v,m+.06,0],s:[.24,.2,.26]})}function Nc(n,e,{h:t=2.9,ry:i=0}){n.cyl(e.mirrorPole,{p:[0,t/2,0],r:.05,h:t,seg:8});for(let r=.4;r<t-.4;r+=.7)n.cyl(e.white,{p:[0,r,0],r:.052,h:.22,seg:8});n.box(e.dark,{p:[0,.06,0],s:[.3,.12,.3]}),n.at({p:[0,t-.1,0],ry:i},()=>{n.rod(e.mirrorPole,[0,0,0],[0,.34,-.42],.035,6),n.cyl(e.mirrorPole,{p:[0,.34,-.5],r:.44,h:.07,seg:20,rx:Math.PI/2+.22}),n.cyl(e.mirrorFace,{p:[0,.35,-.545],r:.4,h:.03,seg:20,rx:Math.PI/2+.22}),n.cyl(e.mirrorPole,{p:[0,.34,-.46],r:.46,h:.04,seg:20,rx:Math.PI/2+.22})})}function e_(n,e,{len:t=6,ry:i=0}){const r=Math.max(2,Math.round(t/2));for(let s=0;s<=r;s++){const a=-t/2+t*s/r;n.cyl(e.guardrail,{p:[a,.34,0],r:.05,h:.68,seg:8}),n.box(e.dark,{p:[a,.02,0],s:[.16,.04,.16]})}n.box(e.guardrail,{p:[0,.62,0],s:[t,.09,.05]}),n.box(e.guardrail,{p:[0,.5,-.02],s:[t,.09,.05]}),n.box(e.guardrail,{p:[0,.38,0],s:[t,.09,.05]});for(let s=0;s<=r;s++){const a=-t/2+t*s/r;n.box(e.white,{p:[a,.5,-.05],s:[.07,.07,.02]})}}function t_(n,e,{seed:t=1}){const i=Ft(t*97);n.at({rz:se(i,-.06,.06)},()=>{n.box(e.cone,{p:[0,.02,0],s:[.34,.04,.34]}),n.cone(e.cone,{p:[0,.36,0],r:.13,h:.66,seg:10}),n.cyl(e.white,{p:[0,.36,0],r:.088,h:.09,seg:10}),n.cyl(e.white,{p:[0,.18,0],r:.115,h:.07,seg:10})})}function n_(n,e){n.cyl(e.post,{p:[0,.72,0],r:.24,h:1.36,seg:14}),n.cyl(e.post,{p:[0,1.42,0],r:.26,h:.06,seg:14}),n.sphere(e.post,{p:[0,1.46,0],r:.26,w:14,hs:7,s:[.52,.3,.52]}),n.box(e.dark,{p:[0,1.16,-.23],s:[.28,.07,.06]}),n.box(e.dark,{p:[0,.48,-.22],s:[.3,.36,.06]}),n.cyl(e.dark,{p:[0,.06,0],r:.28,h:.12,seg:14}),n.box(e.white,{p:[0,.92,-.23],s:[.22,.16,.02]})}function i_(n,e){for(const i of[-1,1])n.cyl(e.wood,{p:[i*.62,.7,0],r:.05,h:1.4,seg:8});n.box(e.wood,{p:[0,1.5,0],s:[1.5,1,.09]}),n.box(e.white,{p:[0,1.5,-.06],s:[1.36,.88,.02]}),n.box(e.dark,{p:[0,2.06,-.06],s:[1.6,.06,.34],rx:.3});const t=Ft(4242);for(let i=0;i<5;i++)n.plane(e.band,{p:[se(t,-.55,.55),se(t,1.2,1.8),-.072],s:[se(t,.2,.32),se(t,.26,.38),1],rz:se(t,-.06,.06),ry:Math.PI})}function r_(n,e){n.sphere(e.cat,{p:[0,.1,0],s:[.46,.19,.24],w:9,hs:6}),n.sphere(e.cat,{p:[.2,.15,0],r:.13,w:9,hs:6});for(const t of[-1,1])n.cone(e.cat,{p:[.22,.24,t*.06],r:.045,h:.09,seg:4});for(let t=0;t<6;t++){const i=t/6*Math.PI*1.2;n.sphere(e.cat,{p:[-.22-Math.sin(i)*.13,.07,Math.cos(i)*.13-.06],r:.045,w:6,hs:4})}}function s_(n,e){n.sphere(e.crow,{p:[0,0,0],s:[.22,.15,.13],w:8,hs:5}),n.sphere(e.crow,{p:[.11,.09,0],r:.08,w:8,hs:5}),n.cone(e.crow,{p:[.19,.09,0],r:.026,h:.09,seg:5,rz:-Math.PI/2}),n.cone(e.crow,{p:[-.16,-.02,0],r:.05,h:.18,seg:5,rz:Math.PI/2+.5})}const Aa=[-64,-52,-40,-28,-16,-4,8,28,40,52,62],zt=V.roadHalf+V.kerbW+1.05,gt=V.walkY;function a_(){const n=new Yn("props",{chunk:44}),e=Jx(),t=Ft(777);n.at({p:[zt-.35,gt,7.7],ry:Math.PI/2},()=>{Ic(n,e,{accent:ae.vendRed,seed:1})}),n.at({p:[zt-.35,gt,9],ry:Math.PI/2},()=>{Ic(n,e,{accent:ae.vendBlue,seed:5})}),n.at({p:[zt-.35,gt,10.1],ry:Math.PI/2},()=>jx(n,e)),Aa.forEach((c,u)=>{n.at({p:[zt,gt,c],ry:Math.PI/2},()=>{Uc(n,e,{h:9.4+u%3*.3,transformer:u%3===1,lamp:u%2===0,tag:`幸町${12+u}`,lean:(u%4===2?.018:0)*(u%8<4?1:-1)})})});const i=[-58,-34,-10,14,34,56];i.forEach((c,u)=>{n.at({p:[-zt,gt,c],ry:-Math.PI/2},()=>{Uc(n,e,{h:8.8,transformer:u===2,lamp:u%2===1,tag:`幸町${40+u}`})})});const r=(c,u)=>{for(let f=0;f<u.length-1;f++){const h=u[f],d=u[f+1];if(!(d-h>26))for(const[g,v,m]of[[8.9,-.95,.3],[8.9,0,.28],[8.9,.95,.3],[8.05,-.8,.42],[8.05,.8,.42],[6.6,.1,.55],[6.45,-.15,.62],[6.3,.25,.5]])n.wire(e.wire,[c+v,g+gt,h],[c+v,g+gt,d],m,.021,7)}};r(zt,Aa),r(-zt,i);for(const[c,u]of[[-52,-58],[-28,-34],[-4,-10],[40,34]])n.wire(e.wire,[zt,8.4+gt,c],[-zt,8.2+gt,u],.75,.021,9),n.wire(e.wire,[zt,6.5+gt,c],[-zt,6.4+gt,u],.9,.019,9);for(const c of Aa)Math.abs(c-V.railZ)<12||n.wire(e.wire,[zt,6.4+gt,c],[V.buildLine+1.4,4.4,c+se(t,-2.5,2.5)],.35,.017,6);for(const c of i)Math.abs(c-V.railZ)<12||n.wire(e.wire,[-zt,6.3+gt,c],[-4.95-1.4,4.35,c+se(t,-2.5,2.5)],.35,.017,6);for(const[c,u]of[[-4.4,0],[-3.6,0],[-2.2,0]])n.at({p:[zt-.15,8.9+gt-.04,c+u],ry:se(t,-.5,.5)},()=>s_(n,e));for(const[c,u,f]of[[V.roadHalf+.5,V.gateNear-3.4,Math.PI],[-3.5,V.gateFar+3.4,0]])n.cyl(e.metal,{p:[c,gt+1.1,u],r:.042,h:2.2,seg:8}),n.box(e.dark,{p:[c,gt+.06,u],s:[.24,.12,.24]}),n.plane(e.stopSign,{p:[c,gt+2.35,u+(f?-.05:.05)],s:[.86,.86,1],ry:f});const s=K({color:16777215,ramp:$.two,rim:.1,side:Lt,map:Qo({text:"幸町 二丁目",sub:"SAIWAI-CHO 2",bg:16316145,fg:3104138,h:200})});n.plane(s,{p:[zt-.16,gt+2.5,-16],s:[.9,.24,1],ry:-Math.PI/2}),n.at({p:[-4.1,gt,V.gateNear-5.2],ry:-.5},()=>{Nc(n,e,{h:3,ry:.9})}),n.at({p:[V.roadHalf+1.15,gt,44],ry:.4},()=>Nc(n,e,{h:2.8,ry:-2.2})),n.at({p:[zt-.1,gt,-20.5],ry:Math.PI/2},()=>n_(n,e)),n.at({p:[-4.03,gt,-26],ry:-Math.PI/2},()=>i_(n,e));for(const[c,u,f,h]of[[-3.62,V.gateNear-4.6,5,Math.PI/2],[V.roadHalf+.62,V.gateFar+4.6,5,Math.PI/2]])n.at({p:[c,gt,u],ry:h},()=>e_(n,e,{len:f}));const a=0,o=Math.PI;[[4.15,12.45,a+.05,e.bike],[4.15,13.1,a-.04,e.bike2],[4.15,13.78,a+.07,e.bike],[-4.15,-12.35,o+.06,e.bike2],[-4.15,-13.02,o-.05,e.bike],[4.12,-30.6,a+.09,e.bike],[-4.12,32.4,o-.07,e.bike2]].forEach(([c,u,f,h],d)=>{n.at({p:[c,gt,u],ry:f},()=>Qx(n,e,{frame:h,seed:d+1}))});for(const[c,u]of[[-2.1,-37.2],[-2.4,-36.2],[2.2,44.5]])n.at({p:[c,0,u]},()=>t_(n,e,{seed:c*u}));return n.at({p:[-5.07,gt+1.12,-6.4],ry:1.9},()=>r_(n,e)),n.at({p:[zt-.7,gt,-6.2],ry:-Math.PI/2},()=>{n.cyl(e.grey,{p:[0,.28,0],r:.16,h:.56,seg:10});for(let c=0;c<3;c++)n.cyl(er(t,[e.bike,e.bike2,e.dark]),{p:[se(t,-.06,.06),.62,se(t,-.06,.06)],r:.028,h:.9,seg:6,rz:se(t,-.12,.12)})}),n.build()}const us={color:15327982,near:52,far:215};function o_(){const n=new Qu;n.fog=new Vo(us.color,us.near,us.far);const e=new U(...ii.sunPosition),t=new sd(ii.sun,ii.sunIntensity);t.position.copy(e),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=1,t.shadow.camera.far=220,t.shadow.bias=-9e-4,t.shadow.normalBias=.035;const i=46;Object.assign(t.shadow.camera,{left:-i,right:i,top:i,bottom:-i}),t.shadow.camera.updateProjectionMatrix(),n.add(t,t.target),n.add(new nd(ii.skyFill,ii.groundFill,ii.hemiIntensity)),n.add(new ad(ii.ambient,ii.ambientIntensity));const r=hx(e);n.add(r);const s=(b,A)=>{const x=performance.now(),T=A();return console.info(`[sakura]   ${b}: ${(performance.now()-x).toFixed(0)}ms`),T},a=s("road",Cx),o=s("backdrop",Px),{group:l,crossing:c}=s("railway",Dx),u=s("buildings",Wx),f=s("sakura",Yx),h=s("props",a_);n.add(a,o,l,u,f,h);const d=Kx({count:2600,size:[70,24,70],fog:us});n.add(d.mesh);const g=[Pc({cars:4}),Pc({cars:4,livery:5152092})];for(const b of g)n.add(b.group);const v=V.roadHalf+V.kerbW+1.05,m=[];for(const b of[-64,-52,-40,-28,-16,-4,8,28,40,52,62])m.push({x:v,z:b,r:.2});for(const b of[-58,-34,-10,14,34,56])m.push({x:-v,z:b,r:.2});for(const b of[7.7,9,10.1])m.push({x:v-.35,z:b,r:.55});m.push({x:v-.1,z:-20.5,r:.35}),m.push({x:-4.03,z:-26,r:.5}),m.push({x:-4.1,z:V.gateNear-5.2,r:.25}),m.push({x:V.roadHalf+1.15,z:44,r:.25});const p=()=>c.down>.55,y=[{x0:-6,x1:6,z0:V.gateNear-.25,z1:V.gateNear+.25,active:p},{x0:-6,x1:6,z0:V.gateFar-.25,z1:V.gateFar+.25,active:p}],_=e.clone().normalize(),S=i*2/2048;function R(b){const A=Math.round(b.x/S)*S,x=Math.round(b.z/S)*S;t.target.position.set(A,0,x),t.position.set(A+_.x*100,_.y*100,x+_.z*100),t.target.updateMatrixWorld()}return{scene:n,sky:r,crossing:c,petals:d,trains:g,sun:t,colliders:{circles:m,boxes:y},trackShadow:R,inkExclude:[r,d.mesh,o]}}class l_{constructor(e,t){this.world=e,this.audio=t,this.timer=9,this.flip=0,this._handles=new Map,this._clack=0,e.crossing.onBell=i=>this.audio?.bell(i,.14)}update(e,t){const{trains:i}=this.world;if(this.timer-=e,this.timer<=0){if(Ax(t.position)){this.timer=2.5,this._step(e,t);return}const r=i.find(s=>!s.active);if(r){const s=this.flip%2===0?1:-1;r.launch({dir:s,trackZ:s>0?V.trackA:V.trackB,speed:20+Math.random()*6,from:215}),this._handles.set(r,this.audio?.trainStart()??null),this.flip++;const a=i.find(o=>o!==r&&!o.active);a&&Math.random()<.3&&setTimeout(()=>{a.active||(a.launch({dir:-s,trackZ:s>0?V.trackB:V.trackA,speed:20+Math.random()*6,from:215}),this._handles.set(a,this.audio?.trainStart()??null))},2600+Math.random()*2600)}this.timer=26+Math.random()*22}this._step(e,t)}_step(e,t){const{crossing:i,trains:r}=this.world;let s=!1;for(const a of r){if(!a.active)continue;a.update(e);const o=a.group.position.x,l=a.group.rotation.y===0?1:-1,c=o-l*(a.length/2);l*c<34&&(s=!0);const u=this._handles.get(a);if(u){const f=a.group.position.distanceTo(t.position),h=Et.clamp(1-(f-12)/105,0,1)**1.6,d=a.group.position.clone().project(t);u.set(h,Et.clamp(d.x,-1,1),Math.abs(l*22)),this._clack-=e,this._clack<=0&&h>.05&&(this._clack=.34+Math.random()*.12,this.audio?.clack(h*.1,Et.clamp(d.x,-1,1)))}!a.active&&u&&(u.stop(),this._handles.delete(a))}for(const[a,o]of this._handles)!a.active&&o&&(o.stop(),this._handles.delete(a));i.setActive(s),i.update(e)}}const vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ti{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const c_=new Ds(-1,1,1,-1,0,1);class h_ extends Vt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const u_=new h_;class Fs{constructor(e){this._mesh=new Bt(u_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,c_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class el extends Ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof It?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ir.clone(e.uniforms),this.material=new It({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fc extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class f_ extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class d_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new el(vs),this.copyPass.material.blending=Cn,this.timer=new xh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fc!==void 0&&(a instanceof Fc?i=!0:a instanceof f_&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class p_ extends Ti{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const m_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class tr extends Ti{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(s,a,{type:Qt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Yt(s,a,{type:Qt});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Yt(s,a,{type:Qt});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=m_;this.highPassUniforms=Ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ir.clone(vs.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,premultipliedAlpha:!0,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new ir,this._fsQuad=new Fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=tr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=tr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);return new It({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new It({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}tr.BlurDirectionX=new ce(1,0);tr.BlurDirectionY=new ce(0,1);const fs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class g_ extends Ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ir.clone(fs.uniforms),this.material=new mh({name:fs.name,uniforms:this.uniforms,vertexShader:fs.vertexShader,fragmentShader:fs.fragmentShader}),this._fsQuad=new Fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Eo=24,x_=`
	varying vec2 vUv;
	void main() {
		vUv = uv;
		gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
	}
`,__=`
	precision highp float;
	#define MAXD ${Eo}

	varying vec2 vUv;

	uniform sampler2D tDiffuse;   // the finished, graded frame — the world
	uniform sampler2D uCard;      // the entrance photo — see reveal.js
	uniform vec2 uResolution;
	uniform vec2 uCardSize;       // the photo's natural pixel dimensions
	uniform float uTime;
	uniform vec4 uDrops[ MAXD ];  // xy: position, z: spawn time, w: strength
	uniform float uWet;           // overall transition progress, 0..1
	uniform float uSettle;        // 1 → 0 once uWet reaches 1: fades any last
	                               // ripple sparkle out on its own clock, so the
	                               // pass never has to cut away mid-glint

	// Same crop-to-fill behaviour as CSS background-size: cover — the photo's
	// own aspect ratio almost never matches the viewport's, and letterboxing
	// it would look like a placeholder rather than a chosen composition.
	vec2 coverUv( vec2 uv ) {
		float scale = max( uResolution.x / uCardSize.x, uResolution.y / uCardSize.y );
		vec2 k = uResolution / ( scale * uCardSize );
		return 0.5 + ( uv - 0.5 ) * k;
	}

	void main() {
		vec2 uv = vUv;
		vec2 asp = vec2( uResolution.x / uResolution.y, 1.0 );

		float w = 0.0;    // wave height, for the refraction and highlight
		float wet = 0.0;  // how much of the card this frame's drops have soaked
		for ( int i = 0; i < MAXD; i ++ ) {
			vec4 d = uDrops[ i ];
			if ( d.w < 0.001 ) continue;
			float age = uTime - d.z;
			if ( age < 0.0 ) continue;
			float dist = length( ( uv - d.xy ) * asp );
			float front = age * 0.5;
			float x = dist - front;
			float amp = exp( -age * 1.1 ) * d.w;
			w += sin( x * 60.0 ) * exp( -x * x * 260.0 ) * amp;
			wet += smoothstep( front, front * 0.15, dist ) * amp * 1.6;
		}

		vec2 grad = vec2( dFdx( w ), dFdy( w ) );
		vec2 refr = grad * 4.0;

		// Local ripple wetness only matters once the transition is actually
		// running (uWet > 0) — before that, drops sparkle on the card's
		// surface but never let the world underneath show through.
		float m = clamp( wet * uWet * 2.2 + uWet * uWet * 1.3 - 0.25, 0.0, 1.0 );

		vec3 a = texture2D( uCard, coverUv( uv + refr ) ).rgb;
		vec3 b = texture2D( tDiffuse, uv + refr ).rgb;
		vec3 col = mix( a, b, m );
		col += vec3( 1.0 ) * max( 0.0, w ) * 0.8 * uSettle;          // wave-crest highlight
		col += vec3( 0.3, 0.55, 1.0 ) * abs( w ) * 0.4 * uSettle;    // cool glint
		// The screen settles to a calm wash right as the transition finishes.
		col = mix( col, vec3( 0.55, 0.75, 0.95 ),
			smoothstep( 0.85, 1.0, uWet ) * ( 1.0 - smoothstep( 0.97, 1.0, uWet ) ) * 0.18 * uSettle );

		gl_FragColor = vec4( col, 1.0 );
	}
`;class v_ extends el{constructor(){super({name:"RevealPass",uniforms:{tDiffuse:{value:null},uCard:{value:null},uResolution:{value:new ce(1,1)},uCardSize:{value:new ce(1,1)},uTime:{value:0},uWet:{value:0},uSettle:{value:1},uDrops:{value:Array.from({length:Eo},()=>new St(0,0,-999,0))}},vertexShader:x_,fragmentShader:__}),this.enabled=!1,this._t=0,this._head=0,this._idleNext=1.4+Math.random()*1.6,this._phase="idle",this._t0=0,this._duration=1.8,this._settleT=0,this._settleDuration=.7,this._onComplete=null}setCard(e){this.uniforms.uCard.value=e;const t=e.image;this.uniforms.uCardSize.value.set(t.naturalWidth||t.width,t.naturalHeight||t.height)}setSize(e,t){this.uniforms.uResolution.value.set(e,t)}_drop(e,t,i){this.uniforms.uDrops.value[this._head].set(e,t,this._t,i),this._head=(this._head+1)%Eo}start(e,t=1.8){this._phase==="idle"&&(this._phase="running",this._t0=this._t,this._duration=t,this._onComplete=e,this._drop(.5,.46,.9))}update(e){if(this._t+=e,this.uniforms.uTime.value=this._t,this._phase==="running"){const t=Math.min(1,(this._t-this._t0)/this._duration),i=Math.sin(t*Math.PI);Math.random()<.035+i*.22&&this._drop(Math.random(),Math.random(),.35+Math.random()*.85),this.uniforms.uWet.value=t<.5?2*t*t:1-(-2*t+2)**2/2,t>=1&&(this._phase="settling",this._settleT=0)}else if(this._phase==="settling"){this._settleT+=e;const t=Math.max(0,1-this._settleT/this._settleDuration);if(this.uniforms.uSettle.value=t,this._settleT>=this._settleDuration){this._phase="done";const i=this._onComplete;this._onComplete=null,i?.()}}else this._phase==="idle"&&this.enabled&&(this._idleNext-=e,this._idleNext<=0&&(this._idleNext=2.8+Math.random()*3.6,this._drop(.16+Math.random()*.68,.18+Math.random()*.4,.28+Math.random()*.24)))}}function M_(n){return new Promise((e,t)=>{new td().load(n,i=>{i.minFilter=kt,i.generateMipmaps=!1,e(i)},void 0,t)})}class S_ extends Ti{constructor(e,t,i={}){super(),this.scene=e,this.camera=t,this.exclude=[];const r=new Si(1,1,xn);r.format=Pn,this.normalRT=new Yt(1,1,{minFilter:Dt,magFilter:Dt,depthTexture:r,type:jt}),this.normalMaterial=new $f,this._clearColor=new Oe;const s=new Oe(i.ink??2761523).convertSRGBToLinear();this.material=new It({uniforms:{tDiffuse:{value:null},tNormal:{value:this.normalRT.texture},tDepth:{value:r},uTexel:{value:new ce},uThickness:{value:i.thickness??1.15},uDepthSensitivity:{value:i.depthSensitivity??.028},uNormalSensitivity:{value:i.normalSensitivity??.55},uInk:{value:s},uInkBlend:{value:i.inkBlend??.42},uStrength:{value:i.strength??.92},uFadeStart:{value:i.fadeStart??46},uFadeEnd:{value:i.fadeEnd??132},uNear:{value:t.near},uFar:{value:t.far}},vertexShader:`
				varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}
			`,fragmentShader:`
				#include <packing>

				varying vec2 vUv;

				uniform sampler2D tDiffuse;
				uniform sampler2D tNormal;
				uniform sampler2D tDepth;
				uniform vec2 uTexel;
				uniform float uThickness;
				uniform float uDepthSensitivity;
				uniform float uNormalSensitivity;
				uniform vec3 uInk;
				uniform float uInkBlend;
				uniform float uStrength;
				uniform float uFadeStart;
				uniform float uFadeEnd;
				uniform float uNear;
				uniform float uFar;

				float eyeDepth( vec2 uv ) {
					float d = texture2D( tDepth, uv ).x;
					return - perspectiveDepthToViewZ( d, uNear, uFar );
				}

				vec3 viewNormal( vec2 uv ) {
					return texture2D( tNormal, uv ).xyz * 2.0 - 1.0;
				}

				void main() {
					vec3 base = texture2D( tDiffuse, vUv ).rgb;

					vec2 o = uTexel * uThickness;
					vec2 a = clamp( vUv + vec2(  o.x,  o.y ), vec2( 0.0 ), vec2( 1.0 ) );
					vec2 b = clamp( vUv + vec2( -o.x, -o.y ), vec2( 0.0 ), vec2( 1.0 ) );
					vec2 c = clamp( vUv + vec2(  o.x, -o.y ), vec2( 0.0 ), vec2( 1.0 ) );
					vec2 d = clamp( vUv + vec2( -o.x,  o.y ), vec2( 0.0 ), vec2( 1.0 ) );

					float da = eyeDepth( a ), db = eyeDepth( b );
					float dc = eyeDepth( c ), dd = eyeDepth( d );
					float d0 = eyeDepth( vUv );

					// Anchor to whichever sample is closest: the line belongs to the
					// near surface, not to the far one behind it.
					float dRef = min( min( min( da, db ), min( dc, dd ) ), d0 );
					float depthDiff = abs( da - db ) + abs( dc - dd );

					vec3 n0 = viewNormal( vUv );
					// abs(n.z) ~ how square-on the surface is. Grazing surfaces get a
					// much looser threshold or every floor becomes an ink puddle.
					float facing = clamp( abs( n0.z ), 0.10, 1.0 );

					float threshold = uDepthSensitivity * dRef / facing;
					float depthEdge = smoothstep( threshold, threshold * 2.2, depthDiff );

					vec3 na = viewNormal( a ), nb = viewNormal( b );
					vec3 nc = viewNormal( c ), nd2 = viewNormal( d );
					float normalDiff = dot( abs( na - nb ) + abs( nc - nd2 ), vec3( 1.0 ) );
					float normalEdge = smoothstep( uNormalSensitivity, uNormalSensitivity * 1.9, normalDiff );

					// Creases dissolve into noise with distance; silhouettes survive.
					float near = 1.0 - smoothstep( uFadeStart, uFadeEnd, dRef );
					float edge = max( depthEdge * mix( 0.45, 1.0, near ), normalEdge * near * 0.9 );

					vec3 line = mix( uInk, base * 0.30, uInkBlend );
					gl_FragColor = vec4( mix( base, line, clamp( edge, 0.0, 1.0 ) * uStrength ), 1.0 );
				}
			`}),this.fsQuad=new Fs(this.material)}setSize(e,t){this.normalRT.setSize(e,t),this.material.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,i){const r=this.scene.overrideMaterial,s=this.scene.background,a=e.autoClear;e.getClearColor(this._clearColor);const o=e.getClearAlpha(),l=[];for(const c of this.exclude)c&&c.visible&&(l.push(c),c.visible=!1);this.scene.overrideMaterial=this.normalMaterial,this.scene.background=null,e.setRenderTarget(this.normalRT),e.setClearColor(8421631,1),e.clear(),e.render(this.scene,this.camera),this.scene.overrideMaterial=r,this.scene.background=s,e.setClearColor(this._clearColor,o),e.autoClear=a;for(const c of l)c.visible=!0;this.material.uniforms.tDiffuse.value=i.texture,this.material.uniforms.uNear.value=this.camera.near,this.material.uniforms.uFar.value=this.camera.far,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear()),this.fsQuad.render(e)}dispose(){this.normalRT.dispose(),this.material.dispose(),this.normalMaterial.dispose(),this.fsQuad.dispose()}}const y_={uniforms:{tDiffuse:{value:null},uShadowTone:{value:new Oe(.92,.9,1.02)},uHighTone:{value:new Oe(1.04,1.01,.95)},uSaturation:{value:1.14},uExposure:{value:1.02},uVignette:{value:.3},uGrain:{value:.018},uTime:{value:0}},vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}
	`,fragmentShader:`
		varying vec2 vUv;
		uniform sampler2D tDiffuse;
		uniform vec3 uShadowTone;
		uniform vec3 uHighTone;
		uniform float uSaturation;
		uniform float uExposure;
		uniform float uVignette;
		uniform float uGrain;
		uniform float uTime;

		float hash( vec2 p ) {
			return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
		}

		void main() {
			vec3 c = texture2D( tDiffuse, vUv ).rgb;

			float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
			c *= mix( uShadowTone, uHighTone, smoothstep( 0.06, 0.62, l ) );
			c = mix( vec3( l ), c, uSaturation );
			c *= uExposure;

			float r = length( ( vUv - 0.5 ) * vec2( 1.05, 1.0 ) );
			c *= 1.0 - smoothstep( 0.42, 0.92, r ) * uVignette;

			// Faint animated grain keeps flat cel areas from looking like vector art.
			c += ( hash( vUv * 900.0 + fract( uTime ) * 37.0 ) - 0.5 ) * uGrain;

			gl_FragColor = vec4( max( c, vec3( 0.0 ) ), 1.0 );
		}
	`};function b_(n,e,t){const i=n.getDrawingBufferSize(new ce),r=new Yt(i.x,i.y,{type:Qt,samples:4}),s=new d_(n,r);s.addPass(new p_(e,t));const a=new S_(e,t);s.addPass(a);const o=new tr(i,.55,.7,1.05);s.addPass(o);const l=new el(y_);s.addPass(l),s.addPass(new g_);const c=new v_;return s.addPass(c),{composer:s,ink:a,bloom:o,grade:l,reveal:c}}const E_=new U(0,1,0);class T_{constructor(e,t,{colliders:i,crossing:r}={}){this.camera=e,this.dom=t,this.colliders=i||{circles:[],boxes:[]},this.crossing=r,this.position=new U(...V.spawn),this.velocity=new U,this.yaw=V.spawnYaw,this.pitch=-.02,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.walkSpeed=2.55,this.runSpeed=4.7,this.locked=!1,this.cinematic=!1,this._bob=0,this._bobAmount=0,this._cineT=0,this._keys=new Set,this._stick=null,this.yawBase=this.yaw,this.gyro=null,this._bind()}_bind(){const e=(i,r)=>{const s=i.code;r?(this._keys.add(s),s==="KeyC"&&this.toggleCinematic()):this._keys.delete(s),["KeyW","KeyA","KeyS","KeyD","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s)&&(i.preventDefault(),r&&(this.cinematic=!1))};window.addEventListener("keydown",i=>e(i,!0)),window.addEventListener("keyup",i=>e(i,!1)),!window.matchMedia?.("(pointer: coarse)").matches&&this.dom.requestPointerLock&&this.dom.addEventListener("click",()=>{this.locked||this.dom.requestPointerLock()}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,this.onLockChange?.(this.locked)}),document.addEventListener("mousemove",i=>{this.locked&&this.look(i.movementX*.0021,i.movementY*.0021)})}setTouchSource(e){this._stick=e}look(e,t){if(this.cinematic=!1,this.gyro?.active){this.yawBase-=e;return}this.targetYaw-=e,this.targetPitch=Et.clamp(this.targetPitch-t,-1.15,1.05)}attachGyro(e){this.gyro=e,e.onChange=t=>{t?this.yawBase=this.targetYaw:this.targetYaw=this.yaw,this.onGyroChange?.(t)}}toggleCinematic(){this.cinematic=!this.cinematic,this.cinematic&&(this._cineT=0),this.onCinematic?.(this.cinematic)}_wish(){const e=this._keys;let t=0,i=0;(e.has("KeyW")||e.has("ArrowUp"))&&(t+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(t-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(i-=1);let r=e.has("ShiftLeft")||e.has("ShiftRight");this._stick&&(t-=this._stick.y,i+=this._stick.x,r=r||this._stick.run);const s=Math.hypot(t,i);return s>1&&(t/=s,i/=s),{f:t,r:i,run:r}}_resolve(e){e.x=Et.clamp(e.x,-4.55,V.walkLimit),e.z=Et.clamp(e.z,V.zMin+6,V.zMax-6);for(const t of this.colliders.circles){const i=e.x-t.x,r=e.z-t.z,s=Math.hypot(i,r),a=t.r+.32;s<a&&s>1e-4&&(e.x=t.x+i/s*a,e.z=t.z+r/s*a)}for(const t of this.colliders.boxes){if(t.active&&!t.active())continue;const{x0:i,x1:r,z0:s,z1:a}=t;if(e.x>i-.3&&e.x<r+.3&&e.z>s-.3&&e.z<a+.3){const o=Math.abs(e.x-(i-.3)),l=Math.abs(e.x-(r+.3)),c=Math.abs(e.z-(s-.3)),u=Math.abs(e.z-(a+.3)),f=Math.min(o,l,c,u);f===o?e.x=i-.3:f===l?e.x=r+.3:f===c?e.z=s-.3:e.z=a+.3}}return e}update(e){const t=Math.min(e,.03333333333333333);if(this.cinematic)this._updateCinematic(t);else{const{f:l,r:c,run:u}=this._wish(),f=u?this.runSpeed:this.walkSpeed,h=new U(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),d=new U().crossVectors(h,E_),g=new U().addScaledVector(h,l).addScaledVector(d,c);g.lengthSq()>0&&g.normalize().multiplyScalar(f);const v=g.lengthSq()>0?13:11;this.velocity.lerp(g,1-Math.exp(-v*t)),this.velocity.lengthSq()<1e-5&&this.velocity.set(0,0,0);const m=this.position.clone().addScaledVector(this.velocity,t);this._resolve(m),this.position.copy(m)}this.gyro?.active&&!this.cinematic&&(this.targetYaw=this.yawBase+this.gyro.relativeYaw,this.targetPitch=this.gyro.pitch);const i=1-Math.exp(-(this.gyro?.active?14:26)*t);this.yaw+=(this.targetYaw-this.yaw)*i,this.pitch+=(this.targetPitch-this.pitch)*i;const r=Math.hypot(this.velocity.x,this.velocity.z);this._bobAmount+=(Math.min(r/this.walkSpeed,1.35)-this._bobAmount)*(1-Math.exp(-8*t)),this._bob+=r*t*2.5;const s=Math.sin(this._bob*2)*.03*this._bobAmount,a=Math.sin(this._bob)*.018*this._bobAmount,o=Math.sin(this._bob)*.006*this._bobAmount;return this.camera.position.set(this.position.x+Math.cos(this.yaw)*a,this.position.y+s,this.position.z-Math.sin(this.yaw)*a),this.camera.rotation.set(0,0,0),this.camera.rotateY(this.yaw),this.camera.rotateX(this.pitch),this.camera.rotateZ(o),r}_updateCinematic(e){this._cineT+=e;const t=[{t:0,p:[.9,1.62,-26],look:[.2,1.5,4]},{t:14,p:[.9,1.6,-6],look:[1.4,1.7,10]},{t:24,p:[1.2,1.62,4],look:[4,2.6,8]},{t:34,p:[.6,1.6,11.5],look:[0,1.6,22]},{t:48,p:[.6,1.6,13.2],look:[-4,2,20]},{t:60,p:[-1.2,1.62,13],look:[6,2.2,20]},{t:74,p:[.9,1.62,-26],look:[.2,1.5,4]}],i=t[t.length-1].t,r=this._cineT%i;let s=0;for(;s<t.length-2&&t[s+1].t<=r;)s++;const a=t[s],o=t[s+1],l=(r-a.t)/(o.t-a.t),c=l*l*(3-2*l);this.position.set(Et.lerp(a.p[0],o.p[0],c),Et.lerp(a.p[1],o.p[1],c),Et.lerp(a.p[2],o.p[2],c));const f=new U(Et.lerp(a.look[0],o.look[0],c),Et.lerp(a.look[1],o.look[1],c),Et.lerp(a.look[2],o.look[2],c)).sub(this.position);this.targetYaw=Math.atan2(-f.x,-f.z),this.targetPitch=Math.atan2(f.y,Math.hypot(f.x,f.z)),this.velocity.set(0,0,0)}}const w_=new U(0,0,1),fr=new qn,A_=new Ln,R_=new Ln(-Math.sqrt(.5),0,0,Math.sqrt(.5));class C_{constructor(){this.available=typeof window<"u"&&"DeviceOrientationEvent"in window,this.active=!1,this.denied=!1,this.yaw=0,this.pitch=0,this.yawRef=0,this._calibrated=!1,this._quat=new Ln,this._onOrientation=this._onOrientation.bind(this),this.onChange=null}get needsPermission(){return typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"}async enable(){if(!this.available)return!1;if(this.needsPermission)try{if(await DeviceOrientationEvent.requestPermission()!=="granted")return this.denied=!0,this._emit(),!1}catch{return this.denied=!0,this._emit(),!1}return this._calibrated=!1,window.addEventListener("deviceorientation",this._onOrientation,!0),!0}disable(){window.removeEventListener("deviceorientation",this._onOrientation,!0),this.active=!1,this._calibrated=!1,this._emit()}async toggle(){return this.active?(this.disable(),!1):(await this.enable(),!0)}recalibrate(){this._calibrated=!1}_emit(){this.onChange?.(this.active,this.denied)}_onOrientation(e){if(e.alpha===null&&e.beta===null&&e.gamma===null)return;const t=Et.degToRad(e.alpha??0),i=Et.degToRad(e.beta??0),r=Et.degToRad(e.gamma??0),s=Et.degToRad(screen.orientation?.angle??window.orientation??0);fr.set(i,t,-r,"YXZ"),this._quat.setFromEuler(fr),this._quat.multiply(R_),this._quat.multiply(A_.setFromAxisAngle(w_,-s)),fr.setFromQuaternion(this._quat,"YXZ"),this.yaw=fr.y,this.pitch=Et.clamp(fr.x,-1.2,1.1),this._calibrated||(this.yawRef=this.yaw,this._calibrated=!0),this.active||(this.active=!0,this._emit())}get relativeYaw(){let e=this.yaw-this.yawRef;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}}const Ra={run:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4a1.6 1.6 0 1 0 0-.01"/><path d="M8 21l2.5-5.5L8 12l1-5 3 2 3 1"/><path d="M12 14l3 2 1 5"/><path d="M4 9l3-1"/></svg>',gyro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="8.5" ry="3.4"/><ellipse cx="12" cy="12" rx="3.4" ry="8.5"/></svg>',film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 6v12M17 6v12M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>'},P_=`
#touch { position: fixed; inset: 0; pointer-events: none; z-index: 15;
         opacity: 0; transition: opacity .4s ease; }
#touch.on { opacity: 1; }

#stick { position: absolute; left: max(22px, env(safe-area-inset-left));
         bottom: max(26px, env(safe-area-inset-bottom)); width: 122px; height: 122px;
         border-radius: 50%; pointer-events: auto; touch-action: none;
         background: rgba(255,255,255,.13); backdrop-filter: blur(10px);
         -webkit-backdrop-filter: blur(10px);
         border: 1px solid rgba(255,255,255,.30);
         box-shadow: 0 6px 22px rgba(30,22,42,.22); }
#stick::after { content: ''; position: absolute; inset: 50% auto auto 50%;
         width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%;
         border: 1px dashed rgba(255,255,255,.28); }
#knob { position: absolute; left: 50%; top: 50%; width: 54px; height: 54px;
        margin: -27px 0 0 -27px; border-radius: 50%;
        background: rgba(255,255,255,.42); border: 1px solid rgba(255,255,255,.55);
        box-shadow: 0 3px 12px rgba(30,22,42,.28);
        transition: transform .10s ease-out; will-change: transform; }
#stick.held #knob { transition: none; background: rgba(255,255,255,.58); }

#tbtns { position: absolute; right: max(20px, env(safe-area-inset-right));
         bottom: max(26px, env(safe-area-inset-bottom));
         display: flex; flex-direction: column-reverse; gap: 12px; }
.tbtn { pointer-events: auto; touch-action: none; -webkit-tap-highlight-color: transparent;
        width: 60px; height: 60px; border-radius: 50%; border: 1px solid rgba(255,255,255,.30);
        background: rgba(255,255,255,.13); backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px); color: rgba(255,255,255,.88);
        box-shadow: 0 6px 22px rgba(30,22,42,.22);
        display: grid; place-items: center; padding: 0; }
.tbtn svg { width: 25px; height: 25px; }
.tbtn.small { width: 50px; height: 50px; }
.tbtn.small svg { width: 21px; height: 21px; }
.tbtn.held, .tbtn.active { background: rgba(255,255,255,.42); color: #3a2f47;
        border-color: rgba(255,255,255,.7); }
.tbtn:disabled { opacity: .34; }

#thint { position: absolute; left: 0; right: 0;
         bottom: calc(max(26px, env(safe-area-inset-bottom)) + 132px);
         text-align: center; font-size: .68rem; letter-spacing: .1em;
         color: rgba(255,255,255,.82); text-shadow: 0 1px 6px rgba(35,25,45,.7);
         opacity: 0; transition: opacity .4s ease; pointer-events: none; }
#thint.on { opacity: 1; }
`;function L_(){const n=new URLSearchParams(location.search).get("touch");return n==="1"?!0:n==="0"?!1:window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window}function D_({onLook:n,onRunToggle:e,onGyroToggle:t,onCinematic:i,gyro:r}){const s={x:0,y:0,run:!1},a=document.createElement("style");a.textContent=P_,document.head.appendChild(a);const o=document.createElement("div");o.id="touch",o.innerHTML=`
    <div id="stick"><div id="knob"></div></div>
    <div id="tbtns">
      <button class="tbtn" id="btn-run" aria-label="走る">${Ra.run}</button>
      <button class="tbtn" id="btn-gyro" aria-label="ジャイロ視点">${Ra.gyro}</button>
      <button class="tbtn small" id="btn-film" aria-label="シネマティック">${Ra.film}</button>
    </div>
    <div id="thint"></div>`,document.body.appendChild(o);const l=o.querySelector("#stick"),c=o.querySelector("#knob"),u=o.querySelector("#btn-run"),f=o.querySelector("#btn-gyro"),h=o.querySelector("#btn-film"),d=o.querySelector("#thint");let g=0;function v(b,A=2400){d.textContent=b,d.classList.add("on"),clearTimeout(g),g=setTimeout(()=>d.classList.remove("on"),A)}const m=46;let p=null;function y(b,A,x){let T=b-(x.left+x.width/2),D=A-(x.top+x.height/2);const P=Math.hypot(T,D);P>m&&(T=T/P*m,D=D/P*m),c.style.transform=`translate(${T}px, ${D}px)`;const O=Math.min(Math.hypot(T,D)/m,1),W=O<.14?0:(O-.14)/.86,I=Math.atan2(D,T);s.x=Math.cos(I)*W,s.y=Math.sin(I)*W}function _(){p=null,l.classList.remove("held"),c.style.transform="translate(0px, 0px)",s.x=0,s.y=0}l.addEventListener("touchstart",b=>{const A=b.changedTouches[0];p=A.identifier,l.classList.add("held"),y(A.clientX,A.clientY,l.getBoundingClientRect()),b.preventDefault()},{passive:!1}),l.addEventListener("touchmove",b=>{const A=l.getBoundingClientRect();for(const x of b.changedTouches)x.identifier===p&&y(x.clientX,x.clientY,A);b.preventDefault()},{passive:!1});for(const b of["touchend","touchcancel"])l.addEventListener(b,A=>{for(const x of A.changedTouches)x.identifier===p&&_()},{passive:!0});const S=new Map,R=b=>!!b.closest?.("#stick, #tbtns");window.addEventListener("touchstart",b=>{for(const A of b.changedTouches)R(A.target)||S.set(A.identifier,{x:A.clientX,y:A.clientY})},{passive:!0}),window.addEventListener("touchmove",b=>{for(const A of b.changedTouches){const x=S.get(A.identifier);x&&(n((A.clientX-x.x)*.0055,(A.clientY-x.y)*.0055),x.x=A.clientX,x.y=A.clientY)}},{passive:!0});for(const b of["touchend","touchcancel"])window.addEventListener(b,A=>{for(const x of A.changedTouches)S.delete(x.identifier)},{passive:!0});u.addEventListener("touchstart",b=>{s.run=!0,u.classList.add("held"),e?.(!0),b.preventDefault()},{passive:!1});for(const b of["touchend","touchcancel"])u.addEventListener(b,()=>{s.run=!1,u.classList.remove("held"),e?.(!1)},{passive:!0});return f.addEventListener("click",async()=>{const b=await t?.();f.classList.toggle("active",!!b),b?v("ジャイロ ON — 端末を動かして見回す"):r?.denied?v("ジャイロが許可されていません",3200):v("ジャイロ OFF — ドラッグで見回す")}),h.addEventListener("click",()=>{const b=i?.();h.classList.toggle("active",!!b),v(b?"シネマティック — 触れると解除":"探索モード")}),r&&(r.onChange=(b,A)=>{f.classList.toggle("active",b),A&&(f.disabled=!0)}),{state:s,show(){o.classList.add("on")},hide(){o.classList.remove("on")},say:v,setGyroActive(b){f.classList.toggle("active",!!b)},setCinematic(b){h.classList.toggle("active",!!b)}}}class I_{constructor(){this.ctx=null,this.enabled=!1,this.master=null,this._nodes={}}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination),this._buildAmbience(),this.enabled=!0,this.setVolume(.55))}setVolume(e){this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(e,this.ctx.currentTime+.6))}toggle(){if(!this.ctx)return this.start(),!0;const e=this.master.gain.value<.05;return this.setVolume(e?.55:0),e}_noise(e=2){const t=Math.floor(this.ctx.sampleRate*e),i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=i.getChannelData(0);for(let s=0;s<t;s++)r[s]=Math.random()*2-1;return i}_buildAmbience(){const e=this.ctx,t=e.createBufferSource();t.buffer=this._noise(4),t.loop=!0;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=420,i.Q.value=.7;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900;const s=e.createGain();s.gain.value=.035,t.connect(i).connect(r).connect(s).connect(this.master),t.start();const a=e.createOscillator();a.frequency.value=.07;const o=e.createGain();o.gain.value=.022,a.connect(o).connect(s.gain),a.start(),this._nodes.wind={g:s};const l=e.createOscillator();l.type="sine",l.frequency.value=62;const c=e.createGain();c.gain.value=.012,l.connect(c).connect(this.master),l.start(),this._birdTimer=0}bell(e=0,t=.16){if(!this.enabled)return;const i=this.ctx,r=i.currentTime,s=e?742:668,a=i.createGain();a.gain.value=1,a.connect(this.master);const o=[1,2.02,2.73,3.91,5.42,6.81],l=[1,.62,.42,.3,.18,.1];o.forEach((h,d)=>{const g=i.createOscillator();g.type=d<2?"triangle":"sine",g.frequency.value=s*h;const v=i.createGain(),m=t*l[d];v.gain.setValueAtTime(0,r),v.gain.linearRampToValueAtTime(m,r+.003),v.gain.exponentialRampToValueAtTime(m*.001,r+.42-d*.04),g.connect(v).connect(a),g.start(r),g.stop(r+.5)});const c=i.createBufferSource();c.buffer=this._noise(.2);const u=i.createBiquadFilter();u.type="highpass",u.frequency.value=2400;const f=i.createGain();f.gain.setValueAtTime(t*.5,r),f.gain.exponentialRampToValueAtTime(1e-4,r+.05),c.connect(u).connect(f).connect(a),c.start(r),c.stop(r+.1)}trainStart(){if(!this.enabled)return null;const e=this.ctx,t=e.createBufferSource();t.buffer=this._noise(3),t.loop=!0;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=300;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1100,r.Q.value=1.2;const s=e.createGain();s.gain.value=0;const a=e.createGain();a.gain.value=0;const o=e.createStereoPanner?e.createStereoPanner():null,l=o||e.createGain();return t.connect(i).connect(s).connect(l),t.connect(r).connect(a).connect(l),l.connect(this.master),t.start(),{set(c,u,f){const h=e.currentTime;s.gain.setTargetAtTime(.5*c,h,.08),a.gain.setTargetAtTime(.1*c,h,.08),i.frequency.setTargetAtTime(240+f*14,h,.1),r.frequency.setTargetAtTime(900+f*40,h,.1),o&&o.pan.setTargetAtTime(Et.clamp(u,-1,1),h,.06)},stop(){const c=e.currentTime;s.gain.setTargetAtTime(0,c,.2),a.gain.setTargetAtTime(0,c,.2);try{t.stop(c+1.2)}catch{}}}}clack(e=.1,t=0){if(!this.enabled||e<.01)return;const i=this.ctx,r=i.currentTime,s=i.createBufferSource();s.buffer=this._noise(.12);const a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=260+Math.random()*220,a.Q.value=2.4;const o=i.createGain();o.gain.setValueAtTime(e,r),o.gain.exponentialRampToValueAtTime(1e-4,r+.09);const l=i.createStereoPanner?i.createStereoPanner():i.createGain();l.pan&&(l.pan.value=Et.clamp(t,-1,1)),s.connect(a).connect(o).connect(l).connect(this.master),s.start(r),s.stop(r+.15)}footstep(e=!1){if(!this.enabled)return;const t=this.ctx,i=t.currentTime,r=t.createBufferSource();r.buffer=this._noise(.15);const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1400+Math.random()*700;const a=t.createGain(),o=(e?.055:.032)*(.8+Math.random()*.4);a.gain.setValueAtTime(o,i),a.gain.exponentialRampToValueAtTime(1e-4,i+.11),r.connect(s).connect(a).connect(this.master),r.start(i),r.stop(i+.16)}update(e){if(!this.enabled||(this._birdTimer-=e,this._birdTimer>0))return;this._birdTimer=4+Math.random()*11;const t=this.ctx,i=t.currentTime,r=2+Math.floor(Math.random()*3);for(let s=0;s<r;s++){const a=i+s*(.07+Math.random()*.06),o=t.createOscillator();o.type="sine";const l=2600+Math.random()*1500;o.frequency.setValueAtTime(l,a),o.frequency.exponentialRampToValueAtTime(l*(.7+Math.random()*.7),a+.06);const c=t.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.022,a+.008),c.gain.exponentialRampToValueAtTime(1e-4,a+.075),o.connect(c).connect(this.master),o.start(a),o.stop(a+.1)}}}const U_=""+new URL("entrance-mobile-CyBoImuG.jpg",import.meta.url).href,N_=""+new URL("entrance-desktop-Do63qLoT.jpg",import.meta.url).href,ri=document.getElementById("gate"),F_=document.getElementById("gate-bg"),O_=document.getElementById("gate-card"),B_=document.getElementById("dot"),Ca=document.getElementById("toast"),Oc=document.getElementById("click-hint"),Bc=document.getElementById("ui-toggle"),zc=()=>new Promise(n=>{let e=!1;const t=()=>{e||(e=!0,n())};requestAnimationFrame(t),setTimeout(t,32)});async function ds(n,e){await zc();const t=performance.now(),i=e();return await zc(),console.info(`[sakura] ${n}: ${(performance.now()-t).toFixed(0)}ms`),i}let kc=0;function Pa(n,e=1800){Ca.textContent=n,Ca.classList.add("on"),clearTimeout(kc),kc=setTimeout(()=>Ca.classList.remove("on"),e)}async function z_(){const n=new ax({antialias:!1,powerPreference:"high-performance",stencil:!1});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(window.innerWidth,window.innerHeight),n.shadowMap.enabled=!0,n.shadowMap.type=xr,n.toneMapping=gn,n.outputColorSpace=Jt,document.body.appendChild(n.domElement);const e=new cn(58,window.innerWidth/window.innerHeight,.1,400);e.rotation.order="YXZ",e.position.set(...V.spawn);const t=L_();document.body.classList.toggle("is-touch",t);const i=t?U_:N_;F_.style.backgroundImage=`url(${i})`;const r=M_(i),s=await ds("world",()=>o_()),{scene:a,sky:o,crossing:l,petals:c,colliders:u,trackShadow:f}=s,{composer:h,ink:d,grade:g,reveal:v}=await ds("post",()=>b_(n,a,e));d.exclude=s.inkExclude;const m=new I_,p=new l_(s,m),y=await ds("player",()=>new T_(e,n.domElement,{colliders:u,crossing:l}));await ds("compile",()=>{f(y.position),n.compile(a,e)});const _=new C_;y.attachGyro(_);let S=null;t&&(S=D_({gyro:_,onLook:(I,C)=>y.look(I,C),onGyroToggle:async()=>await _.toggle(),onCinematic:()=>(y.toggleCinematic(),y.cinematic)}),y.setTouchSource(S.state)),y.onLockChange=I=>{B_.classList.toggle("on",I),Oc.classList.toggle("on",!I&&!t),I&&m.start()},y.onGyroChange=I=>S?.setGyroActive(I),y.onCinematic=I=>{S?.setCinematic(I),Pa(I?"シネマティック — 操作で解除":"探索モード")},window.addEventListener("keydown",I=>{I.code==="KeyM"&&Pa(m.toggle()?"サウンド ON":"サウンド OFF")}),screen.orientation?.addEventListener?.("change",()=>_.recalibrate()),window.addEventListener("resize",()=>{const I=window.innerWidth,C=window.innerHeight;e.aspect=I/C,e.updateProjectionMatrix(),n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(I,C),h.setSize(I,C)});const R=new xh;R.connect(document);let b=0,A=0,x=0,T=0,D=!1,P=0,O=performance.now();function W(){P=requestAnimationFrame(W),O=performance.now(),R.update();const I=Math.min(R.getDelta(),.1);b+=I;const C=y.update(I);if(f(y.position),p.update(I,e),c.update(b,y.position),o.userData.update(b),g.uniforms.uTime.value=b,v.update(I),m.update(I),C>.4&&!y.cinematic?(A-=C*I,A<=0&&(A=.78,m.footstep(C>3.4))):A=.2,h.render(),x++,T+=I,T>3){const F=x/T;!D&&F<40&&n.getPixelRatio()>1&&(D=!0,n.setPixelRatio(1),h.setSize(window.innerWidth,window.innerHeight),Pa("描画解像度を下げました",2200)),x=0,T=0}}W(),setInterval(()=>{document.visibilityState==="hidden"&&!window.SAKURA?.forceRender||performance.now()-O<90||(P&&cancelAnimationFrame(P),W())},30),v.setCard(await r),v.enabled=!0,ri.classList.add("ready"),ri.addEventListener("click",()=>{!ri.classList.contains("ready")||ri.classList.contains("leaving")||(t||n.domElement.requestPointerLock?.(),ri.classList.add("leaving"),m.start(),t&&(S?.show(),_.enable().then(I=>{S?.say(I?"端末を動かして見回す · 左のスティックで移動":"ドラッグで見回す · 左のスティックで移動",4200)})),v.start(()=>{v.enabled=!1,ri.remove(),Bc.classList.add("on"),Oc.classList.toggle("on",!y.locked&&!t)}))},{once:!0}),Bc.addEventListener("click",()=>{document.body.classList.toggle("ui-hidden")}),window.SAKURA={renderer:n,scene:a,camera:e,world:s,player:y,ink:d,grade:g,composer:h,audio:m,director:p,forceRender:!1,look(I,C,F,z=0,ee=V.eye){y.position.set(I,ee,C),y.velocity.set(0,0,0),y.yaw=y.targetYaw=F,y.pitch=y.targetPitch=z,y.cinematic=!1},train(I=1,C=22){const F=s.trains.find(z=>!z.active)||s.trains[0];return F.launch({dir:I,trackZ:I>0?17.9:21.9,speed:C,from:215}),F},skipGate(){v.enabled=!1,ri.remove()}}}z_().catch(n=>{console.error(n),ri.classList.remove("ready","leaving"),O_.innerHTML=`
    <h1 style="font-size:1.2rem;color:#f8eee1">読み込みに失敗しました</h1>
    <p style="max-width:40ch;margin:.8rem auto 0;font-size:.78rem;line-height:1.7;color:rgba(248,238,225,.8)">
      ${n.message}
    </p>`});
