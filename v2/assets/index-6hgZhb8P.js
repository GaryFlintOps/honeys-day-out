var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d=`attached`,f=1e3,p=1001,m=1002,h=1003,g=1004,_=1005,v=1006,y=1007,b=1008,x=1009,S=1010,C=1011,w=1012,T=1013,E=1014,D=1015,O=1016,k=1017,A=1018,j=1020,M=35902,N=35899,P=1021,ee=1022,te=1023,ne=1026,re=1027,ie=1028,F=1029,ae=1030,I=1031,L=1033,R=33776,oe=33777,se=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37488,_e=37489,ve=37490,ye=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,et=37815,tt=37816,nt=37817,z=37818,rt=37819,B=37820,it=37821,V=36492,at=36494,H=36495,U=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,pt=2400,mt=2401,ht=2402,gt=3200,_t=3201,W=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function on(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in nn||(nn[t]=!0,G(...e))}function cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ln={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=Math.PI/180,pn=180/Math.PI;function mn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function hn(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t){return(e%t+t)%t}function _n(e,t,n){return(1-n)*e+n*t}function vn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function yn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}c=Symbol.iterator;var K=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hn(this.x,e.x,t.x),this.y=hn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hn(this.x,e,t),this.y=hn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[c](){yield this.x,yield this.y}};n=K,n.prototype.isVector2=!0;var bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};l=Symbol.iterator;var q=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hn(this.x,e.x,t.x),this.y=hn(this.y,e.y,t.y),this.z=hn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hn(this.x,e,t),this.y=hn(this.y,e,t),this.z=hn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[l](){yield this.x,yield this.y,yield this.z}};r=q,r.prototype.isVector3=!0;var xn=new q,Sn=new bn,Cn=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};i=Cn,i.prototype.isMatrix3=!0;var wn=new Cn,Tn=new Cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new Cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return sn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return sn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:W},outputColorSpaceConfig:{drawingBufferColorSpace:W}},[W]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:W}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=en(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new q,ur=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=p,i=p,a=v,o=b,s=te,c=x,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=mn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case f:e.x-=Math.floor(e.x);break;case p:e.x=e.x<0?0:1;break;case m:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case f:e.y-=Math.floor(e.y);break;case p:e.y=e.y<0?0:1;break;case m:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1,u=Symbol.iterator;var dr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hn(this.x,e.x,t.x),this.y=hn(this.y,e.y,t.y),this.z=hn(this.z,e.z,t.z),this.w=hn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hn(this.x,e,t),this.y=hn(this.y,e,t),this.z=hn(this.z,e,t),this.w=hn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[u](){yield this.x,yield this.y,yield this.z,yield this.w}};a=dr,a.prototype.isVector4=!0;var fr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:v,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=new ur({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:v,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gr=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};o=gr,o.prototype.isMatrix4=!0;var _r=new q,vr=new gr,yr=new q(0,0,0),br=new q(1,1,1),xr=new q,Sr=new q,Cr=new q,wr=new gr,Tr=new bn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new q,ri=new bn,ii=new gr,ai=new q,oi=new q,si=new q,ci=new bn,li=new q(1,0,0),ui=new q(0,1,0),di=new q(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=mn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new Er,r=new bn,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gr},normalMatrix:{value:new Cn}}),this.matrix=new gr,this.matrixWorld=new gr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(on(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):on(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};gi.DEFAULT_UP=new q(0,1,0),gi.DEFAULT_MATRIX_AUTO_UPDATE=!0,gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=W){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=gn(e,1),t=hn(t,0,1),n=hn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=W){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=W){let n=bi[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=W){return er.workingToColorSpace(wi.copy(this),e),Math.round(hn(wi.r*255,0,255))*65536+Math.round(hn(wi.g*255,0,255))*256+Math.round(hn(wi.b*255,0,255))}getHexString(e=W){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=W){er.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si);let n=_n(xi.h,Si.h,t),r=_n(xi.s,Si.s,t),i=_n(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new J;J.NAMES=bi;var Ti=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ei=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=new q,ta=new q,na=new q,ra=new q,ia=new q,aa=new q,oa=new q,sa=new q,ca=new q,la=new q,ua=new dr,da=new dr,fa=new dr,pa=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ea.subVectors(e,t),r.cross(ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ea.subVectors(r,t),ta.subVectors(n,t),na.subVectors(e,t);let a=ea.dot(ea),o=ea.dot(ta),s=ea.dot(na),c=ta.dot(ta),l=ta.dot(na),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ra)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ra.x),s.addScaledVector(a,ra.y),s.addScaledVector(o,ra.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,i.x),a.addScaledVector(da,i.y),a.addScaledVector(fa,i.z),a}static isFrontFacing(e,t,n,r){return ea.subVectors(n,t),ta.subVectors(e,t),ea.cross(ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ea.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),ea.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ia.subVectors(r,n),aa.subVectors(i,n),sa.subVectors(e,n);let s=ia.dot(sa),c=aa.dot(sa);if(s<=0&&c<=0)return t.copy(n);ca.subVectors(e,r);let l=ia.dot(ca),u=aa.dot(ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ia,a);la.subVectors(e,i);let f=ia.dot(la),p=aa.dot(la);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(aa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ia,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ga.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ga.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ga.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ga):ga.fromBufferAttribute(r,t),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),Ta.subVectors(this.max,wa),va.subVectors(e.a,wa),ya.subVectors(e.b,wa),ba.subVectors(e.c,wa),xa.subVectors(ya,va),Sa.subVectors(ba,ya),Ca.subVectors(va,ba);let t=[0,-xa.z,xa.y,0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,xa.z,0,-xa.x,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,-xa.y,xa.x,0,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0];return!to(t,va,ya,ba,Ta)||(t=[1,0,0,0,1,0,0,0,1],!to(t,va,ya,ba,Ta))?!1:(Ea.crossVectors(xa,Sa),t=[Ea.x,Ea.y,Ea.z],to(t,va,ya,ba,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ha=[new q,new q,new q,new q,new q,new q,new q,new q],ga=new q,_a=new ma,va=new q,ya=new q,ba=new q,xa=new q,Sa=new q,Ca=new q,wa=new q,Ta=new q,Ea=new q,eo=new q;function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eo.fromArray(e,a);let o=i.x*Math.abs(eo.x)+i.y*Math.abs(eo.y)+i.z*Math.abs(eo.z),s=t.dot(eo),c=n.dot(eo),l=r.dot(eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ro(e){Math.abs(e)>65504&&G(`DataUtils.toHalfFloat(): Value out of range.`),e=hn(e,-65504,65504),no.floatView[0]=e;let t=no.uint32View[0],n=t>>23&511;return no.baseTable[n]+((t&8388607)>>no.shiftTable[n])}function io(e){let t=e>>10;return no.uint32View[0]=no.mantissaTable[no.offsetTable[t]+(e&1023)]+no.exponentTable[t],no.floatView[0]}var ao=class{static toHalfFloat(e){return ro(e)}static fromHalfFloat(e){return io(e)}},oo=new q,so=new K,co=0,lo=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=D,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),r=yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),r=yn(r,this.array),i=yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},uo=class extends lo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends lo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends lo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new ma,ho=new q,go=new q,_o=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new gr,bo=new gi,xo=new q,So=new ma,Co=new ma,wo=new q,To=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=mn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)on(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,So.min),this.boundingBox.expandByPoint(wo),wo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&on(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)on(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(So.min,Co.min),So.expandByPoint(wo),wo.addVectors(So.max,Co.max),So.expandByPoint(wo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&on(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){on(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let c=new q,l=new q,u=new q,d=new K,f=new K,p=new K,m=new q,h=new q;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new q,y=new q,b=new q,x=new q;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lo(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=St,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},es=new q,ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),r=yn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),r=yn(r,this.array),i=yn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ns=0,rs=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=mn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,os=new q,ss=new q,cs=new q,ls=new K,us=new K,ds=new gr,fs=new q,ps=new q,ms=new q,hs=new K,gs=new K,_s=new K,vs=class extends gi{constructor(e=new is){if(super(),this.isSprite=!0,this.type=`Sprite`,as===void 0){as=new To;let e=new Eo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);as.setIndex([0,1,2,0,2,3]),as.setAttribute(`position`,new ts(e,3,0,!1)),as.setAttribute(`uv`,new ts(e,2,3,!1))}this.geometry=as,this.material=e,this.center=new K(.5,.5),this.count=1}raycast(e,t){e.camera===null&&on(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ss.setFromMatrixScale(this.matrixWorld),ds.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-cs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ys(fs.set(-.5,-.5,0),cs,a,ss,r,i),ys(ps.set(.5,-.5,0),cs,a,ss,r,i),ys(ms.set(.5,.5,0),cs,a,ss,r,i),hs.set(0,0),gs.set(1,0),_s.set(1,1);let o=e.ray.intersectTriangle(fs,ps,ms,!1,os);if(o===null&&(ys(ps.set(-.5,.5,0),cs,a,ss,r,i),gs.set(0,1),(o=e.ray.intersectTriangle(fs,ms,ps,!1,os))===null))return;let s=e.ray.origin.distanceTo(os);s<e.near||s>e.far||t.push({distance:s,point:os.clone(),uv:pa.getInterpolation(os,fs,ps,ms,hs,gs,_s,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ys(e,t,n,r,i,a){ls.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?us.copy(ls):(us.x=a*ls.x-i*ls.y,us.y=i*ls.x+a*ls.y),e.copy(t),e.x+=us.x,e.y+=us.y,e.applyMatrix4(ds)}var bs=new q,xs=new q,Ss=new q,Cs=new q,ws=new q,Ts=new q,Es=new q,ec=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){ws.subVectors(t,e),Ts.subVectors(n,e),Es.crossVectors(ws,Ts);let a=this.direction.dot(Es),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cs.subVectors(this.origin,e);let s=o*this.direction.dot(Ts.crossVectors(Cs,Ts));if(s<0)return null;let c=o*this.direction.dot(ws.cross(Cs));if(c<0||s+c>a)return null;let l=-o*Cs.dot(Es);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tc=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nc=new gr,rc=new ec,ic=new _o,ac=new q,oc=new q,sc=new q,cc=new q,lc=new q,uc=new q,dc=new q,fc=new q,pc=class extends gi{constructor(e=new To,t=new tc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){uc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(lc.fromBufferAttribute(s,e),a?uc.addScaledVector(lc,r):uc.addScaledVector(lc.sub(t),r))}t.add(uc)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(i),rc.copy(e.ray).recast(e.near),ic.containsPoint(rc.origin)===!1&&(rc.intersectSphere(ic,ac)===null||rc.origin.distanceToSquared(ac)>(e.far-e.near)**2)||(nc.copy(i).invert(),rc.copy(e.ray).applyMatrix4(nc),(n.boundingBox===null||rc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fc.copy(s),fc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fc);return c<n.near||c>n.far?null:{distance:c,point:fc.clone(),object:e}}function hc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,oc),e.getVertexPosition(c,sc),e.getVertexPosition(l,cc);let u=mc(e,t,n,r,oc,sc,cc,dc);if(u){let e=new q;pa.getBarycoord(dc,oc,sc,cc,e),i&&(u.uv=pa.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=pa.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=pa.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};pa.getNormal(oc,sc,cc,t.normal),u.face=t,u.barycoord=e}return u}var gc=new dr,_c=new dr,vc=new dr,yc=new dr,bc=new gr,xc=new q,Sc=new _o,Cc=new gr,wc=new ec,Tc=class extends pc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=d,this.bindMatrix=new gr,this.bindMatrixInverse=new gr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ma),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _o),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xc),this.boundingSphere.expandByPoint(xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(r),e.ray.intersectsSphere(Sc)!==!1&&(Cc.copy(r).invert(),wc.copy(e.ray).applyMatrix4(Cc),this.boundingBox===null||wc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,wc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():G(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_c.fromBufferAttribute(r.attributes.skinIndex,e),vc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gc.copy(t),t.set(0,0,0,0)):(gc.set(...t,1),t.set(0,0,0)),gc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=vc.getComponent(e);if(r!==0){let i=_c.getComponent(e);bc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(yc.copy(gc).applyMatrix4(bc),r)}}return t.isVector4&&(t.w=gc.w),t.applyMatrix4(this.bindMatrixInverse)}},Ec=class extends gi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},el=class extends ur{constructor(e=null,t=1,n=1,r,i,a,o,s,c=h,l=h,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tl=new gr,nl=new gr,rl=class e{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){G(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new gr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new gr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:nl;tl.multiplyMatrices(i,t[r]),tl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new el(t,e,e,te,D);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(G(`Skeleton: No bone found with UUID:`,r),i=new Ec),this.bones.push(i),this.boneInverses.push(new gr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},il=class extends lo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},al=new gr,ol=new gr,sl=[],cl=new ma,ll=new gr,ul=new pc,dl=new _o,fl=class extends pc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ll)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ma),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,al),cl.copy(e.boundingBox).applyMatrix4(al),this.boundingBox.union(cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,al),dl.copy(e.boundingSphere).applyMatrix4(al),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ul.geometry=this.geometry,ul.material=this.material,ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(n),e.ray.intersectsSphere(dl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,al),ol.multiplyMatrices(n,al),ul.matrixWorld=ol,ul.raycast(e,sl);for(let e=0,n=sl.length;e<n;e++){let n=sl[e];n.instanceId=i,n.object=this,t.push(n)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(r*this.count),r,this.count,ie,D));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new q,ml=new q,hl=new Cn,gl=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pl.subVectors(n,t).cross(ml.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hl.getNormalMatrix(e),r=this.coplanarPoint(pl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_l=new _o,vl=new K(.5,.5),yl=new q,bl=class{constructor(e=new gl,t=new gl,n=new gl,r=new gl,i=new gl,a=new gl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_l.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_l.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_l)}intersectsSprite(e){return _l.center.set(0,0,0),_l.radius=.7071067811865476+vl.distanceTo(e.center),_l.applyMatrix4(e.matrixWorld),this.intersectsSphere(_l)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new gr,Cl=new ec,wl=new _o,Tl=new q,El=class extends gi{constructor(e=new To,t=new xl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tl.fromBufferAttribute(l,n),eu(Tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tl.fromBufferAttribute(l,a),eu(Tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=Cl.distanceSqToPoint(e);if(s<n){let n=new q;Cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tu=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends ur{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ru=class extends ur{constructor(e,t,n=E,r,i,a,o=h,s=h,c,l=ne,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},iu=class extends ru{constructor(e,t=E,n=301,r,i,a=h,o=h,s,c=ne){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},au=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ou=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},su=class e extends To{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new q,g=new q;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new po(o,3)),this.setAttribute(`normal`,new po(s,3)),this.setAttribute(`uv`,new po(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cu=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`normal`,new po(o,3)),this.setAttribute(`uv`,new po(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lu=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends lu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new po(i,3)),this.setAttribute(`normal`,new po(i.slice(),3)),this.setAttribute(`uv`,new po(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new gr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(hn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(hn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pu=class extends fu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mu=class extends pu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function hu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gu=new q,_u=new q,vu=new hu,yu=new hu,bu=new hu,xu=class extends fu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(_u.subVectors(r[0],r[1]).add(r[0]),c=_u);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(gu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=gu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),yu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),bu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(vu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),yu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),bu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(vu.calc(s),yu.calc(s),bu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Cu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function wu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Tu=class extends fu{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wu(e,r.x,i.x,a.x,o.x),wu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends fu{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wu(e,r.x,i.x,a.x,o.x),wu(e,r.y,i.y,a.y,o.y),wu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends fu{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends fu{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends fu{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Cu(e,r.x,i.x,a.x),Cu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends fu{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Cu(e,r.x,i.x,a.x),Cu(e,r.y,i.y,a.y),Cu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends fu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Su(o,s.x,c.x,l.x,u.x),Su(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:mu,CatmullRomCurve3:xu,CubicBezierCurve:Tu,CubicBezierCurve3:Eu,EllipseCurve:pu,LineCurve:ed,LineCurve3:td,QuadraticBezierCurve:nd,QuadraticBezierCurve3:rd,SplineCurve:id}),od=class extends fu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ad[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ad[n.type]().fromJSON(n))}return this}},sd=class extends od{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ed(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new nd(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tu(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new id([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cd=class extends sd{constructor(e){super(e),this.uuid=mn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sd().fromJSON(n))}return this}};function ld(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ud(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=_d(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fd(a,o,n,s,c,l,0),o}function ud(e,t,n,r,i){let a;if(i===hf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ff(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ff(i/r|0,e[i],e[i+1],a);return a&&rf(a,a.next)&&(pf(a),a=a.next),a}function dd(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(rf(n,n.next)||nf(n.prev,n,n.next)===0)){if(pf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Sd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?md(e,r,i,a):pd(e))t.push(c.i,e.i,l.i),pf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hd(dd(e),t),fd(e,t,n,r,i,a,2)):o===2&&gd(e,t,n,r,i,a):fd(dd(e),t,n,r,i,a,1);break}}}function pd(e){let t=e.prev,n=e,r=e.next;if(nf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ef(i,s,a,c,o,l,m.x,m.y)&&nf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function md(e,t,n,r){let i=e.prev,a=e,o=e.next;if(nf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wd(p,m,t,n,r),v=wd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ef(s,u,c,d,l,f,y.x,y.y)&&nf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ef(s,u,c,d,l,f,b.x,b.y)&&nf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ef(s,u,c,d,l,f,y.x,y.y)&&nf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ef(s,u,c,d,l,f,b.x,b.y)&&nf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rf(r,i)&&af(r,n,n.next,i)&&lf(r,i)&&lf(i,r)&&(t.push(r.i,n.i,i.i),pf(n),pf(n.next),n=e=i),n=n.next}while(n!==e);return dd(n)}function gd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tf(o,e)){let s=df(o,e);o=dd(o,o.next),s=dd(s,s.next),fd(o,t,n,r,i,a,0),fd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _d(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ud(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Td(o))}i.sort(vd);for(let e=0;e<i.length;e++)n=yd(i[e],n);return n}function vd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yd(e,t){let n=bd(e,t);if(!n)return t;let r=df(n,e);return dd(r,r.next),dd(n,n.next)}function bd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rf(e,n))return n;do{if(rf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ed(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xd(e,t){return nf(e.prev,e,t.prev)<0&&nf(t.next,e,e.next)<0}function Sd(e,t,n,r){let i=e;do i.z===0&&(i.z=wd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Cd(i)}function Cd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Td(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ed(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ef(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ed(e,t,n,r,i,a,o,s)}function tf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cf(e,t)&&(lf(e,t)&&lf(t,e)&&uf(e,t)&&(nf(e.prev,e,t.prev)||nf(e,t.prev,t))||rf(e,t)&&nf(e.prev,e,e.next)>0&&nf(t.prev,t,t.next)>0)}function nf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rf(e,t){return e.x===t.x&&e.y===t.y}function af(e,t,n,r){let i=sf(nf(e,t,n)),a=sf(nf(e,t,r)),o=sf(nf(n,r,e)),s=sf(nf(n,r,t));return!!(i!==a&&o!==s||i===0&&of(e,n,t)||a===0&&of(e,r,t)||o===0&&of(n,e,r)||s===0&&of(n,t,r))}function of(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sf(e){return e>0?1:e<0?-1:0}function cf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&af(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lf(e,t){return nf(e.prev,e,e.next)<0?nf(e,t,e.next)>=0&&nf(e,e.prev,t)>=0:nf(e,t,e.prev)<0||nf(e,e.next,t)<0}function uf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function df(e,t){let n=mf(e.i,e.x,e.y),r=mf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ff(e,t,n,r){let i=mf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gf=class{static triangulate(e,t,n=2){return ld(e,t,n)}},_f=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vf(e),yf(n,e);let a=e.length;t.forEach(vf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yf(n,t[e]);let o=gf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bf=class e extends To{constructor(e=new cd([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new po(r,3)),this.setAttribute(`uv`,new po(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!_f.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];_f.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||on(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=_f.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=_f.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];F(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];F(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];F(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];F(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function F(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ad[i.type]().fromJSON(i)),new e(r,t.options)}},xf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function Sf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Cf=class e extends du{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wf=class e extends du{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tf=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ef=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new K;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new po(s,3)),this.setAttribute(`normal`,new po(c,3)),this.setAttribute(`uv`,new po(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ep=class e extends To{constructor(e=new cd([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new po(r,3)),this.setAttribute(`normal`,new po(i,3)),this.setAttribute(`uv`,new po(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_f.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_f.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_f.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return tp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function tp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var np=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rp=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function ip(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(op(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(op(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ap(e){let t={};for(let n=0;n<e.length;n++){let r=ip(e[n]);for(let e in r)t[e]=r[e]}return t}function op(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var lp={clone:ip,merge:ap},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fp=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ip(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pp=class extends fp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},mp=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hp=class extends rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gp=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_p=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var yp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bp=class extends yp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mt:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mt:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cp=class extends yp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},wp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vp(t,this.TimeBufferType),this.values=vp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vp(e.times,Array),values:vp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(on(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(on(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){on(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){on(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){on(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};wp.prototype.ValueTypeName=``,wp.prototype.TimeBufferType=Float32Array,wp.prototype.ValueBufferType=Float32Array,wp.prototype.DefaultInterpolation=ut;var Tp=class extends wp{constructor(e,t,n){super(e,t,n)}};Tp.prototype.ValueTypeName=`bool`,Tp.prototype.ValueBufferType=Array,Tp.prototype.DefaultInterpolation=lt,Tp.prototype.InterpolantFactoryMethodLinear=void 0,Tp.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};Ep.prototype.ValueTypeName=`color`;var em=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`number`;var tm=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},nm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tm(this.times,this.values,this.getValueSize(),e)}};nm.prototype.ValueTypeName=`quaternion`,nm.prototype.InterpolantFactoryMethodSmooth=void 0;var rm=class extends wp{constructor(e,t,n){super(e,t,n)}};rm.prototype.ValueTypeName=`string`,rm.prototype.ValueBufferType=Array,rm.prototype.DefaultInterpolation=lt,rm.prototype.InterpolantFactoryMethodLinear=void 0,rm.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};im.prototype.ValueTypeName=`vector`;var am={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(om(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!om(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function om(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var sm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=class{constructor(e){this.manager=e===void 0?sm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};cm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var lm=new WeakMap,um=class extends cm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=am.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lm.get(a);e===void 0&&(e=[],lm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),am.remove(`image:${e}`);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),am.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},dm=class extends cm{constructor(e){super(e)}load(e,t,n,r){let i=new ur,a=new um(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fm=class extends gi{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=class extends fm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mm=new gr,hm=new q,gm=new q,_m=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=x,this.map=null,this.mapPass=null,this.matrix=new gr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gm),t.updateMatrixWorld(),mm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mm,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vm=new q,ym=new bn,bm=new q,xm=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gr,this.projectionMatrix=new gr,this.projectionMatrixInverse=new gr,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sm=new q,Cm=new K,wm=new K,Tm=class extends xm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pn*2*Math.atan(Math.tan(fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z),Sm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,wm),t.subVectors(wm,Cm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Em=class extends _m{constructor(){super(new Tm(90,1,.5,500)),this.isPointLightShadow=!0}},eh=class extends fm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Em}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},th=class extends xm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends _m{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rh=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ih=class extends To{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ah=-90,oh=1,sh=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tm(ah,oh,e,t);r.layers=this.layers,this.add(r);let i=new Tm(ah,oh,e,t);i.layers=this.layers,this.add(i);let a=new Tm(ah,oh,e,t);a.layers=this.layers,this.add(a);let o=new Tm(ah,oh,e,t);o.layers=this.layers,this.add(o);let s=new Tm(ah,oh,e,t);s.layers=this.layers,this.add(s);let c=new Tm(ah,oh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends Tm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},lh=RegExp(`[\\[\\]\\.:\\/]`,`g`),uh=`[^\\[\\]\\.:\\/]`,dh=`((?:WC+[\\/:])*)`.replace(`WC`,uh),fh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uh),ph=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uh),mh=RegExp(`^`+dh+`([^\\[\\]:\\/]+)?`+fh+ph+`$`),hh=[`material`,`materials`,`bones`,`map`],gh=class{constructor(e,t,n){let r=n||_h.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_h=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lh,``)}static parseTrackName(e){let t=mh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){on(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){on(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){on(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){on(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){on(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){on(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){on(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){on(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){on(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){on(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_h.Composite=gh,_h.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_h.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_h.prototype.GetterByBindingType=[_h.prototype._getValue_direct,_h.prototype._getValue_array,_h.prototype._getValue_arrayElement,_h.prototype._getValue_toArray],_h.prototype.SetterByBindingTypeAndVersioning=[[_h.prototype._setValue_direct,_h.prototype._setValue_direct_setNeedsUpdate,_h.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_array,_h.prototype._setValue_array_setNeedsUpdate,_h.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_arrayElement,_h.prototype._setValue_arrayElement_setNeedsUpdate,_h.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_fromArray,_h.prototype._setValue_fromArray_setNeedsUpdate,_h.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vh=new gr,yh=class{constructor(e,t,n=0,r=1/0){this.ray=new ec(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ei,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):on(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(bh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xh(e[r],this,n,t);return n.sort(bh),n}};function bh(e,t){return e.distance-t.distance}function xh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xh(r[e],t,n,!0)}}s=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},s.prototype.isMatrix2=!0;function Sh(e,t,n,r){let i=Ch(r);switch(n){case P:return e*t;case ie:case F:return e*t/i.components*i.byteLength;case ae:case I:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case te:case L:return e*t*4/i.components*i.byteLength;case R:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ve:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case B:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case V:case at:case H:return Math.ceil(e/4)*Math.ceil(t/4)*16;case U:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ch(e){switch(e){case x:case S:return{byteLength:1,components:1};case w:case C:case O:return{byteLength:2,components:1};case k:case A:return{byteLength:2,components:4};case E:case T:case D:return{byteLength:4,components:1};case M:case N:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function wh(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Th(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Eh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cn}},envmap:{envMap:{value:null},envMapRotation:{value:new Cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cn},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0},uvTransform:{value:new Cn}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}}},eg={basic:{uniforms:ap([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Eh.meshbasic_vert,fragmentShader:Eh.meshbasic_frag},lambert:{uniforms:ap([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Eh.meshlambert_vert,fragmentShader:Eh.meshlambert_frag},phong:{uniforms:ap([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Eh.meshphong_vert,fragmentShader:Eh.meshphong_frag},standard:{uniforms:ap([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Eh.meshphysical_vert,fragmentShader:Eh.meshphysical_frag},toon:{uniforms:ap([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new J(0)}}]),vertexShader:Eh.meshtoon_vert,fragmentShader:Eh.meshtoon_frag},matcap:{uniforms:ap([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Eh.meshmatcap_vert,fragmentShader:Eh.meshmatcap_frag},points:{uniforms:ap([Y.points,Y.fog]),vertexShader:Eh.points_vert,fragmentShader:Eh.points_frag},dashed:{uniforms:ap([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Eh.linedashed_vert,fragmentShader:Eh.linedashed_frag},depth:{uniforms:ap([Y.common,Y.displacementmap]),vertexShader:Eh.depth_vert,fragmentShader:Eh.depth_frag},normal:{uniforms:ap([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Eh.meshnormal_vert,fragmentShader:Eh.meshnormal_frag},sprite:{uniforms:ap([Y.sprite,Y.fog]),vertexShader:Eh.sprite_vert,fragmentShader:Eh.sprite_frag},background:{uniforms:{uvTransform:{value:new Cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Eh.background_vert,fragmentShader:Eh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cn}},vertexShader:Eh.backgroundCube_vert,fragmentShader:Eh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Eh.cube_vert,fragmentShader:Eh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Eh.equirect_vert,fragmentShader:Eh.equirect_frag},distance:{uniforms:ap([Y.common,Y.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Eh.distance_vert,fragmentShader:Eh.distance_frag},shadow:{uniforms:ap([Y.lights,Y.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Eh.shadow_vert,fragmentShader:Eh.shadow_frag}};eg.physical={uniforms:ap([eg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cn},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cn},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cn},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cn},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cn},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cn}}]),vertexShader:Eh.meshphysical_vert,fragmentShader:Eh.meshphysical_frag};var tg={r:0,b:0,g:0},ng=new gr,rg=new Cn;rg.set(-1,0,0,0,1,0,0,0,1);function ig(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(tg,cp(e)),n.buffers.color.setClear(tg.r,tg.g,tg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new pc(new ou(1,1,1),new fp({name:`BackgroundCubeMaterial`,uniforms:ip(eg.backgroundCube.uniforms),vertexShader:eg.backgroundCube.vertexShader,fragmentShader:eg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rg),l.material.toneMapped=er.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new pc(new Tf(2,2),new fp({name:`BackgroundMaterial`,uniforms:ip(eg.background.uniforms),vertexShader:eg.background.vertexShader,fragmentShader:eg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ag(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function og(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gl,s=new Cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lg=4,ug=[.125,.215,.35,.446,.526,.582],dg=20,fg=256,pg=new th,mg=new J,hg=null,gg=0,_g=0,vg=!1,yg=new q,bg=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yg}=i;hg=this._renderer.getRenderTarget(),gg=this._renderer.getActiveCubeFace(),_g=this._renderer.getActiveMipmapLevel(),vg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(hg,gg,_g),this._renderer.xr.enabled=vg,e.scissorTest=!1,Cg(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hg=this._renderer.getRenderTarget(),gg=this._renderer.getActiveCubeFace(),_g=this._renderer.getActiveMipmapLevel(),vg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:v,minFilter:v,generateMipmaps:!1,type:O,format:te,colorSpace:vt,depthBuffer:!1},r=Sg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sg(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=xg(r)),this._blurMaterial=Tg(r,e,t),this._ggxMaterial=wg(r,e,t)}return r}_compileMaterial(e){let t=new pc(new To,e);this._renderer.compile(t,pg)}_sceneToCubeUV(e,t,n,r,i){let a=new Tm(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(mg),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pc(new ou,new tc({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(mg),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Cg(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=e_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eg());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Cg(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,pg)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-lg?n-d+lg:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Cg(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,pg),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Cg(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,pg)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&on(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):dg;m>dg&&G(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dg}`);let h=[],g=0;for(let e=0;e<dg;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Cg(t,3*v*(r>_-lg?r-_+lg:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,pg)}};function xg(e){let t=[],n=[],r=[],i=e,a=e-lg+1+ug.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-lg?s=ug[o-e+lg-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new To;h.setAttribute(`position`,new lo(f,3)),h.setAttribute(`uv`,new lo(p,2)),h.setAttribute(`faceIndex`,new lo(m,1)),r.push(new pc(h,null)),i>lg&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Sg(e,t,n){let r=new pr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Cg(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function wg(e,t,n){return new fp({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:fg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:t_(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tg(e,t,n){let r=new Float32Array(dg),i=new q(0,1,0);return new fp({name:`SphericalGaussianBlur`,defines:{n:dg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:t_(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Eg(){return new fp({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:t_(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function e_(){return new fp({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:t_(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function t_(){return`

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
	`}var n_=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ou(5,5,5),i=new fp({name:`CubemapFromEquirect`,uniforms:ip(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=v),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function r_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new n_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new bg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a_(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?fo:uo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function o_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:on(`WebGLInfo: Unknown draw mode:`,r)}}}}function c_(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mr(h,p,m,u);g.type=D,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d_(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new ru(t,n):void 0}),s=new pr(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}),c=new To;c.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let l=new pp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pc(c,l),d=new th(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},er.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=u_[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var f_=new ur,p_=new ru(1,1),m_=new mr,h_=new hr,g_=new tu,__=[],v_=[],y_=new Float32Array(16),b_=new Float32Array(9),x_=new Float32Array(4);function S_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=__[i];if(a===void 0&&(a=new Float32Array(i),__[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function C_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function w_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function T_(e,t){let n=v_[t];n===void 0&&(n=new Int32Array(t),v_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2fv(this.addr,t),w_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(C_(n,t))return;e.uniform3fv(this.addr,t),w_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4fv(this.addr,t),w_(n,t)}}function r1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;x_.set(r),e.uniformMatrix2fv(this.addr,!1,x_),w_(n,r)}}function i1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;b_.set(r),e.uniformMatrix3fv(this.addr,!1,b_),w_(n,r)}}function a1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;y_.set(r),e.uniformMatrix4fv(this.addr,!1,y_),w_(n,r)}}function o1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2iv(this.addr,t),w_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C_(n,t))return;e.uniform3iv(this.addr,t),w_(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4iv(this.addr,t),w_(n,t)}}function u1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2uiv(this.addr,t),w_(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C_(n,t))return;e.uniform3uiv(this.addr,t),w_(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4uiv(this.addr,t),w_(n,t)}}function m1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(p_.compareFunction=n.isReversedDepthBuffer()?518:515,a=p_):a=f_,n.setTexture2D(t||a,i)}function h1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||h_,i)}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||g_,i)}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||m_,i)}function v1(e){switch(e){case 5126:return E_;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return r1;case 35675:return i1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return s1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}function y1(e,t){e.uniform1fv(this.addr,t)}function b1(e,t){let n=S_(t,this.size,2);e.uniform2fv(this.addr,n)}function x1(e,t){let n=S_(t,this.size,3);e.uniform3fv(this.addr,n)}function S1(e,t){let n=S_(t,this.size,4);e.uniform4fv(this.addr,n)}function C1(e,t){let n=S_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function w1(e,t){let n=S_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function T1(e,t){let n=S_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function E1(e,t){e.uniform1iv(this.addr,t)}function e0(e,t){e.uniform2iv(this.addr,t)}function t0(e,t){e.uniform3iv(this.addr,t)}function n0(e,t){e.uniform4iv(this.addr,t)}function r0(e,t){e.uniform1uiv(this.addr,t)}function i0(e,t){e.uniform2uiv(this.addr,t)}function a0(e,t){e.uniform3uiv(this.addr,t)}function o0(e,t){e.uniform4uiv(this.addr,t)}function s0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i),o;C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?p_:f_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||h_,a[e])}function l0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||g_,a[e])}function u0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||m_,a[e])}function d0(e){switch(e){case 5126:return y1;case 35664:return b1;case 35665:return x1;case 35666:return S1;case 35674:return C1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return E1;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return r0;case 36294:return i0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return u0}}var f0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v1(t.type)}},p0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d0(t.type)}},m0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},h0=/(\w+)(\])?(\[|\.)?/g;function g0(e,t){e.seq.push(t),e.map[t.id]=t}function _0(e,t,n){let r=e.name,i=r.length;for(h0.lastIndex=0;;){let a=h0.exec(r),o=h0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){g0(n,l===void 0?new f0(s,e,t):new p0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new m0(s),g0(n,e)),n=e}}}var v0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function y0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var b0=37297,x0=0;function S0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var C0=new Cn;function w0(e){er._getMatrix(C0,er.workingColorSpace,e);let t=`mat3( ${C0.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function T0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+S0(e.getShaderSource(t),r)}return i}var E0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ev=new q;function tv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rv(e){return e!==``}function iv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function av(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function sv(e){return e.replace(ov,lv)}var cv=new Map;function lv(e,t){let n=Eh[t];if(n===void 0){let e=cv.get(t);if(e!==void 0)n=Eh[e],G(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return sv(n)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(e){return e.replace(uv,fv)}function fv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function pv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var mv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hv={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},gv={302:`ENVMAP_MODE_REFRACTION`},_v={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function yv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:hv[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_v[n.combine]||`ENVMAP_BLENDING_NONE`,f=vv(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rv).join(`
`),m=tv(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(rv).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(rv).join(`
`)).length>0&&(_+=`
`)):(g=[pv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rv).join(`
`),_=[pv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Eh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=E0[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Eh.colorspace_pars_fragment,function(e,t){let n=w0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(ev),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ev.x.toFixed(4)}, ${ev.y.toFixed(4)}, ${ev.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rv).join(`
`)),o=sv(o),o=iv(o,n),o=av(o,n),s=sv(s),s=iv(s,n),s=av(s,n),o=dv(o),s=dv(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=y0(i,i.VERTEX_SHADER,y),S=y0(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=T0(i,x,`vertex`),n=T0(i,S,`fragment`);on(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new v0(i,h),T=nv(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,b0)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=x0++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var bv=0,xv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sv(e),t.set(e,n)),n}},Sv=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Cv(e,t,n,r,i,a){let o=new ei,s=new xv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=eg[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=h.isInstancedMesh===!0,ee=h.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!S,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,R=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.dispersion>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=ce&&!!i.anisotropyMap,he=le&&!!i.clearcoatMap,ge=le&&!!i.clearcoatNormalMap,_e=le&&!!i.clearcoatRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,xe=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,z=!!i.alphaHash,rt=!!i.extensions,B=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(B=e.toneMapping);let it={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ee,batchingColor:ee&&h._colorsTexture!==null,instancing:P,instancingColor:P&&h.instanceColor!==null,instancingMorph:P&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&S.mapping,envMapCubeUVHeight:C,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:I,displacementMap:L,emissiveMap:R,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:me,clearcoat:le,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:z,combine:i.combine,mapUv:te&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:F&&m(i.lightMap.channel),bumpMapUv:ae&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:L&&m(i.displacementMap.channel),emissiveMapUv:R&&m(i.emissiveMap.channel),metalnessMapUv:oe&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:me&&m(i.anisotropyMap.channel),clearcoatMapUv:he&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&m(i.sheenRoughnessMap.channel),specularMapUv:Se&&m(i.specularMap.channel),specularColorMapUv:Ce&&m(i.specularColorMap.channel),specularIntensityMapUv:we&&m(i.specularIntensityMap.channel),transmissionMapUv:Te&&m(i.transmissionMap.channel),thicknessMapUv:Ee&&m(i.thicknessMap.channel),alphaMapUv:tt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(I||ce),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(te||tt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(h(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=eg[t];n=lp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ev(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ey(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t,a){n.length>1&&n.sort(e||Tv),r.length>1&&r.sort(t||Ev),i.length>1&&i.sort(t||Ev),a&&(n.reverse(),r.reverse(),i.reverse())}}}function ty(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ey,e.set(t,[i])):n>=r.length?(i=new ey,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ny(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new q,color:new J};break;case`SpotLight`:n={position:new q,direction:new q,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function ry(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var iy=0;function ay(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function oy(e){let t=new ny,n=ry(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new gr,o=new gr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ay);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=iy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function sy(e){let t=new oy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function cy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sy(e),t.set(n,[a])):r>=i.length?(a=new sy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`,dy=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],fy=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],py=new gr,my=new q,hy=new q;function gy(e,t,n){let r=new bl,i=new K,a=new K,o=new dr,s=new gp,c=new _p,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:ly,fragmentShader:uy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new To;m.setAttribute(`position`,new lo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pc(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pr(i.x,i.y,{format:ae,type:O,minFilter:v,magFilter:v,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ru(i.x,i.y,D),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ne,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h}else l.isPointLight?(d.map=new n_(i.x),d.map.depthTexture=new iu(i.x,E)):(d.map=new pr(i.x,i.y),d.map.depthTexture=new ru(i.x,i.y,E)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ne,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h);d.camera.updateProjectionMatrix()}let _=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<_;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),my.setFromMatrixPosition(l.matrixWorld),e.position.copy(my),hy.copy(e.position),hy.add(dy[t]),e.up.copy(fy[t]),e.lookAt(hy),e.updateMatrixWorld(),n.makeTranslation(-my.x,-my.y,-my.z),py.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(py,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),S(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new pr(i.x,i.y,{format:ae,type:O})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _y(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new dr().fromArray(ee),re=new dr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ae(e.CULL_FACE),oe(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:on(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:on(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:on(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:on(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function vy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):en(`canvas`)}function T(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),P(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),te(t)}function P(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let ne=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ae={[f]:e.REPEAT,[p]:e.CLAMP_TO_EDGE,[m]:e.MIRRORED_REPEAT},I={[h]:e.NEAREST,[g]:e.NEAREST_MIPMAP_NEAREST,[_]:e.NEAREST_MIPMAP_LINEAR,[v]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&G(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=k(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=j(o,t);if(o.isDepthTexture)m=A(o.format===re,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&ce(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=Sh(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=Sh(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=be(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);E(o)&&D(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=k(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h),C;if(R(e.TEXTURE_CUBE_MAP,o),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,M)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),R(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else F(i.depthTexture,0);let u=l.__webglTexture,d=_e(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[],ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):on(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&D(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&D(r),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,ge.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(he.push(l),ge.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function yy(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Sy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fp({vertexShader:by,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pc(new Tf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cy=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Sy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],C=new K,w=null,T=new Tm;T.viewport=new dr;let D=new Tm;D.viewport=new dr;let O=[T,D],k=new ch,A=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new yi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new yi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new yi,b[e]=t),t.getHandSpace()};function N(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=S[e];t!==null&&(S[e]=null,b[e].disconnect(t))}A=null,M=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?re:ne,a=_.stencil?j:E);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pr(d.textureWidth,d.textureHeight,{format:te,type:x,depthTexture:new ru(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pr(f.framebufferWidth,f.framebufferHeight,{format:te,type:x,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ie=new q,F=new q;function ae(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),F.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(F),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=T.near=t,k.far=D.far=T.far=n,(A!==k.near||M!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,M=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;I(k,i);for(let e=0;e<a.length;e++)I(a[e],i);a.length===2?ae(k,T,D):k.projectionMatrix.copy(T.projectionMatrix),L(e,k,i)};function L(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let R=null,oe=new wh;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new Tm,o.layers.enable(n),o.viewport=new dr,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new au,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=S[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}R&&R(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){R=e},this.dispose=function(){}}},wy=new gr,Ty=new Cn;Ty.set(-1,0,0,0,1,0,0,0,1);function Ey(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ty),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function e2(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return on(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i);f(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var t2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),n2=null;function r2(){return n2===null&&(n2=new el(t2,16,16,ae,O),n2.name=`DFG_LUT`,n2.minFilter=v,n2.magFilter=v,n2.wrapS=p,n2.wrapT=p,n2.generateMipmaps=!1,n2.needsUpdate=!0),n2}var i2=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=x}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([L,I,F]),g=new Set([x,E,w,j,k,A]),_=new Uint32Array(4),v=new Int32Array(4),y=new q,S=null,C=null,T=[],D=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,ee=null,te=null,ne=null,re=null;this._outputColorSpace=W;let ie=0,ae=0,R=null,oe=-1,se=null,ce=new dr,le=new dr,ue=null,de=new J(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new dr(0,0,pe,me),ye=new dr(0,0,pe,me),be=!1,xe=new bl,Se=!1,Ce=!1,we=new gr,Te=new q,Ee=new dr,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return R===null?he:1}let z=n;function rt(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,en,!1),t.addEventListener(`webglcontextcreationerror`,nn,!1),z===null){let t=`webgl2`;if((z=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw on(`WebGLRenderer: `+e.message),e}let B,it,V,at,H,U,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St;function Ct(){B=new i_(z),B.init(),bt=new yy(z,B),it=new sg(z,B,e,bt),V=new _y(z,B),it.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),te=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),at=new s_(z),H=new wv,U=new vy(z,B,V,H,it,bt,at),ot=new r_(N),st=new Th(z),xt=new ag(z,st),ct=new a_(z,st,at,xt),lt=new l_(z,ct,st,xt,at),_t=new c_(z,it,U),mt=new cg(H),ut=new Cv(N,ot,B,it,xt,mt),dt=new Ey(N,H),ft=new ty,pt=new cy(B),gt=new ig(N,ot,V,lt,p,s),ht=new gy(N,lt,it),St=new e2(z,at,it,V),vt=new og(z,B,at),yt=new o_(z,B,at),at.programs=ut.programs,N.capabilities=it,N.extensions=B,N.properties=H,N.renderLists=ft,N.shadowMap=ht,N.state=V,N.info=at}Ct(),m!==1009&&(M=new d_(m,t.width,t.height,o,r,i));let Tt=new Cy(N,z);this.xr=Tt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){Tt.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)on(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.viewport(ce.copy(ve).multiplyScalar(he).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),V.scissor(le.copy(ye).multiplyScalar(he).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){V.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=h.has(t)}if(e){let e=R.texture.type,t=g.has(e),n=gt.getClearColor(),r=gt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ee=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),gt.dispose(),ft.dispose(),pt.dispose(),H.dispose(),ot.dispose(),lt.dispose(),xt.dispose(),St.dispose(),ut.dispose(),Tt.dispose(),Tt.removeEventListener(`sessionstart`,un),Tt.removeEventListener(`sessionend`,dn),fn.stop()};function Et(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),P=!0}function en(){rn(`WebGLRenderer: Context Restored.`),P=!1;let e=at.autoReset,t=ht.enabled,n=ht.autoUpdate,r=ht.needsUpdate,i=ht.type;Ct(),at.autoReset=e,ht.enabled=t,ht.autoUpdate=n,ht.needsUpdate=r,ht.type=i}function nn(e){on(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function an(e){let t=e.target;t.removeEventListener(`dispose`,an),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ut.releaseProgram(e)}),e.isShaderMaterial&&ut.releaseShaderCache(e))})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=xn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;xt.setup(i,r,s,n,c);let h,g=vt;if(c!==null&&(h=st.get(c),(g=yt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*nt()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?st.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sn(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vn(e,t,n),e.side=0,e.needsUpdate=!0,vn(e,t,n),e.side=2):vn(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),C=pt.get(n),C.init(t),D.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];sn(a,n,e),r.add(a)}else sn(t,n,e),r.add(t)}}),C=D.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){H.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){fn.stop()}function dn(){fn.start()}let fn=new wh;fn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){ln=e,Tt.setAnimationLoop(e),e===null?fn.stop():fn.start()},Tt.addEventListener(`sessionstart`,un),Tt.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){on(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;ee!==null&&ee.renderStart(e,t);let n=Tt.enabled===!0&&Tt.isPresenting===!0,r=M!==null&&(R===null||n)&&M.begin(N,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(t),t=Tt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,R),C=pt.get(e,D.length),C.init(t),C.state.textureUnits=U.getTextureUnits(),D.push(C),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),xe.setFromProjectionMatrix(we,wt,t.reversedDepth),Ce=this.localClippingEnabled,Se=mt.init(this.clippingPlanes,Ce),S=ft.get(e,T.length),S.init(),T.push(S),Tt.enabled===!0&&Tt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,N.sortObjects)}pn(e,t,0,N.sortObjects),S.finish(),N.sortObjects===!0&&S.sort(ge,_e,t.reversedDepth),(tt=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1)&&gt.addToRenderList(S,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Se===!0&&mt.beginShadows();let i=C.state.shadowsArray;if(ht.render(i,e,t),Se===!0&&mt.endShadows(),(r&&M.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);tt&&gt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(S,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),tt&&gt.render(e),mn(S,e,t)}R!==null&&ae===0&&(U.updateMultisampleRenderTarget(R),U.updateRenderTargetMipmap(R)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),xt.resetDefaultState(),oe=-1,se=null,D.pop(),D.length>0?(C=D[D.length-1],U.setTextureUnits(C.state.textureUnits),Se===!0&&mt.setGlobalState(N.clippingPlanes,C.state.camera)):C=null,T.pop(),S=T.length>0?T[T.length-1]:null,ee!==null&&ee.renderEnd()};function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)C.pushLightProbeGrid(e);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||xe.intersectsSprite(e)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let t=lt.update(e),i=e.material;i.visible&&S.push(e,t,i,n,Ee.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||xe.intersectsObject(e))){let t=lt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Ee.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&S.push(e,t,s,n,Ee.z,o)}}else i.visible&&S.push(e,t,i,n,Ee.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),Se===!0&&mt.setGlobalState(N.clippingPlanes,n),r&&V.viewport(ce.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?O:x,minFilter:b,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(de),(fe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),tt&&gt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),Se===!0&&mt.setGlobalState(N.clippingPlanes,r),gn(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(de,fe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function vn(e,t,n){t.isScene!==!0&&(t=et);let r=H.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=ut.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=ut.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,an),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return K(e,s),d}else s.uniforms=ut.getUniforms(e),ee!==null&&e.isNodeMaterial&&ee.build(e,n,s),e.onBeforeCompile(s,N),d=ut.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mt.uniform),K(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=C.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function yn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=v0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function K(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bn(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function xn(e,t,n,r,i){t.isScene!==!0&&(t=et),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?N.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=C.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===oe;mt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mt.numPlanes||v.numIntersection!==mt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=C.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=vn(r,t,i),ee&&r.isNodeMaterial&&ee.onUpdateProgram(r,x,v));let S=!1,w=!1,T=!1,E=x.getUniforms(),D=v.uniforms;if(V.useProgram(x.program)&&(T=w=S=!0),r.id!==oe&&(oe=r.id,w=!0),v.needsLights){let e=bn(C.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(S||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Te.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,T=w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,U),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,U),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,U));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&_t.update(i,n,x),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=r2()),w){if(E.setValue(z,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Sn(D,T),a&&r.fog===!0&&dt.refreshFogUniforms(D,a),dt.refreshMaterialUniforms(D,r,he,me,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;D.probesSH.value=e.texture,D.probesMin.value.copy(e.boundingBox.min),D.probesMax.value.copy(e.boundingBox.max),D.probesResolution.value.copy(e.resolution)}v0.upload(z,yn(v),D,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(v0.upload(z,yn(v),D,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,x),St.bind(n,x)}}return x}function Sn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,V.viewport(ce),V.scissor(le),V.setScissorTest(ue),oe=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=te),V.bindFramebuffer(z.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ce),V.scissor(le),V.setScissorTest(ue),i){let r=H.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}oe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){on(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!it.textureFormatReadable(c)){on(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!it.textureTypeReadable(l)){on(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,bt.convert(c),bt.convert(l),a)}finally{let e=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!it.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!it.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,bt.convert(l),bt.convert(u),0);let f=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(z.FRAMEBUFFER,f);let p=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cn(z,p,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.deleteBuffer(d),z.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=bt.convert(t.format),_=bt.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=z.TEXTURE_2D),V.activeTexture(z.TEXTURE0),V.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(z.UNPACK_ROW_LENGTH),b=V.getParameter(z.UNPACK_IMAGE_HEIGHT),x=V.getParameter(z.UNPACK_SKIP_PIXELS),S=V.getParameter(z.UNPACK_SKIP_ROWS),C=V.getParameter(z.UNPACK_SKIP_IMAGES);V.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(z.UNPACK_SKIP_PIXELS,l),V.pixelStorei(z.UNPACK_SKIP_ROWS,u),V.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(z.READ_FRAMEBUFFER,ne),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(z.UNPACK_ROW_LENGTH,y),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(z.UNPACK_SKIP_PIXELS,x),V.pixelStorei(z.UNPACK_SKIP_ROWS,S),V.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,V.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},a2=new Uint8Array(512),o2=new Float32Array(256),s2=e=>{let t=e*7919+13;return()=>(t=t*16807%0x7fffffff)/0x7fffffff};{let e=s2(20241),t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)a2[e]=t[e&255];for(let t=0;t<256;t++)o2[t]=e()*2-1}function c2(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=n&255,l=r&255,u=(e,t)=>o2[a2[a2[c+e&255]+(l+t&255)]],d=u(0,0),f=u(1,0),p=u(0,1),m=u(1,1);return(d+(f-d)*o)*(1-s)+(p+(m-p)*o)*s}var l2=(e,t,n=4)=>{let r=.5,i=0;for(let a=0;a<n;a++)i+=r*c2(e,t),e=e*2.03+17.1,t=t*2.03-9.7,r*=.5;return i},u2=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},d2=(e,t,n)=>e+(t-e)*n,X=(e,t,n)=>Math.min(n,Math.max(t,e)),f2=1.25,p2=[{id:`home`,name:`Honey’s Home`,icon:`🏡`,x:0,z:10,r:30},{id:`beach`,name:`Sunny Beach`,icon:`🏖️`,x:40,z:190,r:62},{id:`park`,name:`Agility Park`,icon:`🎪`,x:-105,z:88,r:42},{id:`farm`,name:`Windmill Farm`,icon:`🐑`,x:128,z:42,r:52},{id:`savanna`,name:`Golden Savanna`,icon:`🦌`,x:145,z:-112,r:62},{id:`forest`,name:`Whispering Forest`,icon:`🌲`,x:-152,z:-28,r:60},{id:`lake`,name:`Mirror Lake`,icon:`🦆`,x:-62,z:-112,r:46},{id:`snow`,name:`Snowy Peak`,icon:`🏔️`,x:28,z:-205,r:56}],Z={x:-62,z:-112,r:27,y:9.2},m2={x:152,z:66,r:8.5,y:5.3},h2=e=>p2.find(t=>t.id===e),g2=[[0,10,25,6.4,20],[-105,88,30,5.6,22],[126,40,34,6.2,22],[26,-178,9,34,12],[-150,-30,9,11.5,10]],_2=[[[0,24],[6,50],[20,85],[30,120],[38,158]],[[-12,12],[-40,30],[-72,62],[-98,80]],[[14,12],[45,20],[78,30],[108,40]],[[0,-8],[-14,-40],[-34,-70],[-42,-88]],[[-14,-40],[-60,-44],[-105,-36],[-142,-30]],[[108,36],[122,0],[128,-50],[138,-98]],[[-14,-40],[2,-78],[10,-118],[2,-148],[24,-172]],[[128,-50],[80,-70],[30,-88],[6,-98]]],v2=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=X(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a),0,1);return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)},y2=(e,t)=>{let n=99;for(let r of _2)for(let i=1;i<r.length;i++)n=Math.min(n,v2(e,t,r[i-1],r[i]));return n};function b2(e,t){let n=Math.hypot(e*.98,t),r=Math.atan2(t,e),i=232+26*c2(Math.cos(r)*1.7+5,Math.sin(r)*1.7)+12*c2(Math.cos(r)*5,Math.sin(r)*5+9)-n,a=-9+u2(-46,62,i)*15.5+u2(20,120,i)*1.5;a+=(l2(e*.012+3,t*.012-7,4)*11+l2(e*.045,t*.045+20,3)*2.4)*u2(8,90,i);let o=u2(85,160,t)*u2(150,60,Math.abs(e-40));a=d2(a,X((228-t-8*c2(e*.02,3))*.075,-8,4.6)+l2(e*.05,t*.05,2)*.7,o);let s=e-30,c=t+215,l=Math.hypot(s*.86,c),u=1-Math.abs(l2(e*.021+40,t*.021,4))*2.1;a+=u2(100,6,l)*(46+20*u)*(.62+.38*u2(-1,.4,u)),a+=u2(118,40,l)*l2(e*.06,t*.06,3)*8;for(let[n,r,i,o]of[[172,-132,19,11],[118,-140,12,6.5]]){let s=Math.hypot(e-n,t-r)+c2(e*.12,t*.12)*4;a+=u2(i,i*.35,s)*o}a+=u2(75,20,Math.hypot(e+160,t+30))*l2(e*.05+9,t*.05,3)*7;{let n=Math.hypot(e-Z.x,t-Z.z)+c2(e*.06,t*.06)*5;a=d2(a,Z.y+.7+Math.max(0,n-Z.r)*.05,u2(Z.r+26,Z.r+2,n)),a=d2(a,Z.y-3.4,u2(Z.r+2,Z.r-11,n))}{let n=Math.hypot((e+62)*.75,t+151);a+=u2(19,11,n)*11}{let n=Math.hypot(e-m2.x,t-m2.z);a=d2(a,m2.y+.5,u2(m2.r+8,m2.r,n)),a=d2(a,m2.y-1.5,u2(m2.r,m2.r-5,n))}return a}function x2(){let e=new Float32Array(263169);for(let t=0;t<513;t++)for(let n=0;n<513;n++){let r=n*f2-320,i=t*f2-320,a=b2(r,i);for(let[e,t,n,o,s]of g2){let c=Math.hypot(r-e,i-t);c<n+s&&(a=d2(a,o,u2(n+s,n,c)))}e[t*513+n]=a}let t=new Float32Array(263169).fill(99),n=e.slice();for(let r=0;r<513;r++)for(let i=0;i<513;i++){let a=i*f2-320,o=r*f2-320;if(Math.hypot(a,o)>240)continue;let s=y2(a,o)+c2(a*.2,o*.2)*.5;if(t[r*513+i]=s,s<6&&i>2&&r>2&&i<510&&r<510){let t=0;for(let n=-2;n<=2;n++)for(let a=-2;a<=2;a++)t+=e[(r+n)*513+i+a];n[r*513+i]=d2(e[r*513+i],t/25-.12,u2(6,1.5,s))}}e.set(n);let r=new xu([[8,63.5,-206],[28,62.5,-214],[47,56,-219],[62,48,-212],[70,39.5,-198],[74,31,-182],[84,22,-168],[87,14.5,-151],[78,11,-137]].map(e=>new q(...e))).getSpacedPoints(110),i=new Float32Array(263169).fill(99);for(let t=0;t<513;t++)for(let n=0;n<513;n++){let a=n*f2-320,o=t*f2-320;if(a<-8||a>104||o<-236||o>-120)continue;let s=99,c=0;for(let e of r){let t=Math.hypot(e.x-a,e.z-o);t<s&&(s=t,c=e.y)}i[t*513+n]=s,s<13&&(e[t*513+n]=d2(e[t*513+n],c+Math.min(s,6)**2*.03,u2(13,5,s)))}let a=(t,n)=>e[X(n,0,512)*513+X(t,0,512)],o=(t,n)=>{let r=X((t+320)/f2,0,511.999),i=X((n+320)/f2,0,511.999),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=e[o*513+a],u=e[o*513+a+1],d=e[(o+1)*513+a],f=e[(o+1)*513+a+1];return s+c<=1?l+(u-l)*s+(d-l)*c:f+(d-f)*(1-s)+(u-f)*(1-c)},s=(e,t)=>{let n=1.2;return Math.hypot(o(e+n,t)-o(e-n,t),o(e,t+n)-o(e,t-n))/(2*n)},c=(e,t,n,r=1)=>{let i=h2(e);return u2(i.r*1.25*r,i.r*.7*r,Math.hypot(t-i.x,n-i.z)+c2(t*.05,n*.05)*10)},l=new Uint8Array(1052676),u=new Uint8Array(1052676);for(let n=0;n<513;n++)for(let r=0;r<513;r++){let o=r*f2-320,s=n*f2-320,d=e[n*513+r],f=(n*513+r)*4,p=c2(o*.09,s*.09),m=Math.hypot(a(r+1,n)-a(r-1,n),a(r,n+1)-a(r,n-1))/(2*f2),h=u2(2.3,1.2,t[n*513+r]),g=u2(3.6,2.2,d+p*.7)*u2(300,60,Math.abs(d)*10);g=Math.max(g,u2(Z.y+.85,Z.y+.3,d)*u2(Z.r+12,Z.r+4,Math.hypot(o-Z.x,s-Z.z))*.8);let _=Math.max(u2(7,5,i[n*513+r])/Math.max(.001,u2(-120,-140,s)),u2(27,35,d+p*5),u2(24,14,Math.hypot(o-26,s+180)))*u2(-120,-140,s),v=c(`forest`,o,s,1.1),y=c(`savanna`,o,s,1.25),b=u2(.75,1.05,m+p*.12)*(1-_*.75),x=(1-g)*(1-h)*(1-b)*(1-_)*(1-u2(20,32,d)*.6);x*=d2(1,.45+.4*p,v);let S=X(.45*u2(.1,.5,c2(o*.035+50,s*.035))+u2(.35,.6,c2(o*.09,s*.09+80)),0,1)*(1-y*.85)*(1-v*.6)*x,C=e=>X(e,0,1)*255;l[f]=C(x),l[f+1]=C(y*.9+.22*u2(.1,.7,p)+u2(14,26,d)*.3),l[f+2]=C(h),l[f+3]=C(g),u[f]=C(_),u[f+1]=C(v),u[f+2]=C(b),u[f+3]=C(S)}let d=(e,t,n,r)=>{let i=X(Math.round((n+320)/f2),0,512);return e[(X(Math.round((r+320)/f2),0,512)*513+i)*4+t]/255},f=(e,t=te,n=x)=>{let r=new el(e,513,513,t,n);return r.magFilter=r.minFilter=v,r.needsUpdate=!0,r},p=new Uint16Array(263169);for(let t=0;t<e.length;t++)p[t]=ao.toHalfFloat(e[t]);let m={H:e,W:513,piste:r,heightAt:o,slopeAt:s,grass:(e,t)=>d(l,0,e,t),dry:(e,t)=>d(l,1,e,t),path:(e,t)=>d(l,2,e,t),sand:(e,t)=>d(l,3,e,t),snow:(e,t)=>d(u,0,e,t),forest:(e,t)=>d(u,1,e,t),rock:(e,t)=>d(u,2,e,t),flowers:(e,t)=>d(u,3,e,t),texA:f(l),texB:f(u),texH:f(p,ie,O),detail:S2()};return m.normalAt=(e,t,n)=>{let r=.5;return n.set(o(e-r,t)-o(e+r,t),2*r,o(e,t-r)-o(e,t+r)).normalize()},m.waterAt=(e,t)=>Math.hypot(e-Z.x,t-Z.z)<Z.r+9?Z.y:Math.hypot(e-m2.x,t-m2.z)<m2.r+5?m2.y:0,m.bare=(e,t,n)=>{for(let r=Math.floor((t-n+320)/f2);r<=Math.ceil((t+n+320)/f2);r++)for(let i=Math.floor((e-n+320)/f2);i<=Math.ceil((e+n+320)/f2);i++)if(i>=0&&r>=0&&i<513&&r<513&&Math.hypot(i*1.25-320-e,r*1.25-320-t)<n){let e=(r*513+i)*4;l[e]=0,u[e+3]=0}m.texA.needsUpdate=m.texB.needsUpdate=!0},m.group=w2(m,513),m}function S2(){let e=new Uint8Array(1048576),t=s2(5),n=(e,t)=>{let n=s2(t),r=Array.from({length:e*e},n);return(t,n)=>{let i=t/512*e,a=n/512*e,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(t,n)=>r[(n+e)%e*e+(t+e)%e];return d2(d2(f(o,s),f(o+1,s),u),d2(f(o,s+1),f(o+1,s+1),u),d)}},r=n(8,3),i=n(16,4),a=n(37,6),o=n(83,7),s=n(170,8),c=Array.from({length:196},()=>[t(),t()]),l=(e,t)=>{let n=e/512*14,r=t/512*14,i=Math.floor(n),a=Math.floor(r),o=9,s=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let l=c[(a+e+14)%14*14+(i+t+14)%14],u=Math.hypot(i+t+l[0]-n,a+e+l[1]-r);u<o?(s=o,o=u):u<s&&(s=u)}return s-o};for(let t=0;t<512;t++)for(let n=0;n<512;n++){let c=(t*512+n)*4;e[c]=255*X(o(n,t)*.45+s(n,t)*.55,0,1),e[c+1]=255*(r(n,t)*.5+i(n,t)*.3+a(n,t)*.2),e[c+2]=255*X(l(n,t)*2.4,0,1),e[c+3]=255*X(a(n,t*.3)*.5+o(n,t)*.5,0,1)}let u=new el(e,512,512);return u.wrapS=u.wrapT=f,u.magFilter=v,u.minFilter=b,u.generateMipmaps=!0,u.anisotropy=8,u.needsUpdate=!0,u}var C2=`
vec3 grassTint(vec2 w, float dry, float blotch){ vec3 a = vec3(0.105,0.205,0.035), b = vec3(0.225,0.300,0.055), c = vec3(0.470,0.350,0.120); vec3 g = mix(a, b, blotch); return mix(g, c * (0.75 + 0.5 * blotch), clamp(dry * 1.1, 0.0, 1.0)); }
`;function w2(e,t){let n=new mp({roughness:1});n.onBeforeCompile=n=>{Object.assign(n.uniforms,{tA:{value:e.texA},tB:{value:e.texB},tD:{value:e.detail}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = position; vN2 = normal;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tA, tB, tD; varying vec3 vW; varying vec3 vN2; ${C2}`).replace(`#include <map_fragment>`,`
vec2 cu = (vW.xz + ${320 .toFixed(1)} + ${(f2/2).toFixed(4)}) / ${(t*f2).toFixed(4)}; vec4 A = texture2D(tA, cu), B = texture2D(tB, cu);
vec4 d1 = texture2D(tD, vW.xz * 0.23), d2 = texture2D(tD, vW.xz * 0.031 + 0.3), d3 = texture2D(tD, vW.xz * 0.9);
float blotch = clamp(d2.g * 1.5 - 0.3 + (d1.g - 0.5) * 0.5, 0.0, 1.0); vec3 an = abs(vN2);
vec3 col = grassTint(vW.xz, A.g, blotch) * (0.62 + 0.55 * d3.r) * (0.8 + 0.4 * d1.a);
vec3 soil = vec3(0.21,0.135,0.075) * (0.6 + 0.8 * d3.r) * (0.75 + 0.5 * d1.g);
col = mix(col, mix(soil, vec3(0.115,0.085,0.035), 0.6) * (0.7 + 0.6 * d3.r), B.g * 0.8);
col = mix(col, vec3(0.42,0.30,0.175) * (0.72 + 0.4 * d3.r) * (0.92 + 0.1 * d1.b) * (0.8 + 0.4 * d1.g), smoothstep(0.25, 0.75, A.b + (d1.r - 0.5) * 0.5));
float wet = smoothstep(1.05, 0.25, vW.y) ; vec3 sand = vec3(0.78,0.62,0.40) * (0.86 + 0.2 * d3.r) * (0.9 + 0.2 * d1.g) * (0.96 + 0.08 * sin(vW.x * 0.6 + vW.z * 3.2 + d2.g * 14.0)); sand = mix(sand, sand * vec3(0.52,0.50,0.50), wet);
col = mix(col, sand, smoothstep(0.35, 0.65, A.a + (d1.g - 0.5) * 0.4));
vec2 ru = an.x > an.z ? vW.zy : vW.xy; vec4 rk = texture2D(tD, ru * vec2(0.09, 0.13)), rk2 = texture2D(tD, ru * 0.45); vec3 rock = mix(vec3(0.22,0.20,0.18), vec3(0.42,0.37,0.31), rk.g) * (0.55 + 0.6 * smoothstep(0.0, 0.35, rk.b)) * (0.8 + 0.4 * rk2.r);
col = mix(col, rock, smoothstep(0.35, 0.6, B.b + (d1.g - 0.5) * 0.3));
vec3 snow = vec3(0.86,0.90,0.97) * (0.93 + 0.09 * d3.r); float sn = smoothstep(0.35, 0.6, B.r * (0.55 + 0.6 * vN2.y) + (d1.g - 0.5) * 0.35); col = mix(col, snow, sn);
diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(1.0, 0.45, wet * step(0.4, A.a)); roughnessFactor = mix(roughnessFactor, 0.6, sn);`).replace(`#include <normal_fragment_maps>`,`{ vec2 e = vec2(dFdx(d3.r + rk2.r * B.b * 2.0), dFdy(d3.r + rk2.r * B.b * 2.0)); float nd = length(vViewPosition); normal = normalize(normal - vec3(e, 0.0) * 0.55 * smoothstep(22.0, 3.0, nd)); }`)};let r=new _i,i=e.H,a={},o=e=>a[e]||(a[e]=(()=>{let t=32/e,n=t+1,r=[];for(let e=0;e<t;e++)for(let i=0;i<t;i++){let t=e*n+i;r.push(t,t+n,t+1,t+1,t+n,t+n+1)}let i=n*n,a=[];for(let e=0;e<=t;e++)a.push(e);for(let e=1;e<=t;e++)a.push(e*n+t);for(let e=t-1;e>=0;e--)a.push(t*n+e);for(let e=t-1;e>=0;e--)a.push(e*n);for(let e=0;e<a.length-1;e++)r.push(a[e],a[e+1],i+e,a[e+1],i+e+1,i+e);return{a:new lo(new Uint16Array(r),1),ring:a}})()),s=(t,n,r)=>{let a=32/r,s=a+1,{a:c,ring:l}=o(r),u=s*s+l.length,d=new Float32Array(u*3),f=new Float32Array(u*3),p=(t,n)=>i[X(n,0,512)*e.W+X(t,0,512)],m=0;for(let e=0;e<=a;e++)for(let i=0;i<=a;i++){let a=t*32+i*r,o=n*32+e*r,s=a*f2-320,c=o*f2-320;d[m*3]=s,d[m*3+1]=p(a,o),d[m*3+2]=c;let l=p(a-1,o)-p(a+1,o),u=p(a,o-1)-p(a,o+1),h=2*f2,g=Math.hypot(l,h,u);f[m*3]=l/g,f[m*3+1]=h/g,f[m*3+2]=u/g,m++}l.forEach(e=>{for(let t=0;t<3;t++)d[m*3+t]=d[e*3+t]-(t===1?2.2:0),f[m*3+t]=f[e*3+t];m++});let h=new To;return h.setAttribute(`position`,new lo(d,3)),h.setAttribute(`normal`,new lo(f,3)),h.setIndex(c),h.computeBoundingSphere(),h};for(let t=0;t<16;t++)for(let a=0;a<16;a++){let o=-99;for(let n=0;n<=32;n+=4)for(let r=0;r<=32;r+=4)o=Math.max(o,i[(t*32+n)*e.W+a*32+r]);if(o<-7)continue;let c=new pc(s(a,t,1),n);c.userData.lods=[c.geometry,s(a,t,2),s(a,t,4)],c.userData.c=[(a+.5)*32*f2-320,(t+.5)*32*f2-320],c.receiveShadow=!0,c.matrixAutoUpdate=!1,r.add(c)}return e.lod=(e,t)=>{for(let n of r.children){let r=Math.hypot(n.userData.c[0]-e,n.userData.c[1]-t);n.geometry=n.userData.lods[r<62?0:r<140?1:2]}},r}var T2=[[0,330268,1055283,0xa8bcf0,1.3,9217252,5661822,2],[4.8,660016,2763852,0xa8bcf0,1.2,9217252,5661822,2],[6.2,3495055,0xf0a878,0xffa060,1.5,0x9aa4cc,5917244,1],[8,3832520,0xd6e2ea,0xffe0b0,2.7,0xbcd6f4,7172168,1.25],[12.5,2781388,0xbfdcf0,0xfff1da,3.2,0xc6def8,8027216,1.35],[16.5,3502784,0xe2dcc8,0xffdca4,2.9,0xc4d4ea,7892040,1.25],[18.4,3820684,0xf59a62,0xff8a48,1.9,0xb09ab8,6047288,1],[19.6,1317958,5915752,0xa8a0d8,.9,9476312,5790840,1.6],[24,330268,1055283,0xa8bcf0,1.3,9217252,5661822,2]];function E2(e,t){let n={top:{value:new J},hor:{value:new J},sunC:{value:new J},sun:{value:new q(0,1,0)},moon:{value:new q},t:{value:0},night:{value:0},rain:{value:0},bow:{value:0},bowD:{value:new q(0,-.2,-1).normalize()},tD:{value:t}},r=new pc(new np(900,32,20),new fp({side:1,depthWrite:!1,fog:!1,uniforms:n,vertexShader:`varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`uniform vec3 top, hor, sunC, sun, moon, bowD; uniform float t, night, rain, bow; uniform sampler2D tD; varying vec3 d;
float n(vec2 p){ return texture2D(tD, p).g; }
void main(){ vec3 v = normalize(d); float h = max(v.y, 0.0); vec3 c = mix(hor, top, pow(smoothstep(0.0, 0.75, h), 0.55));
float s = max(dot(v, sun), 0.0); float up = smoothstep(-0.12, 0.05, sun.y); c += sunC * (pow(s, 900.0) * 6.0 + pow(s, 60.0) * 0.28 + pow(s, 7.0) * 0.16) * up * (1.0 - rain * 0.92);
float m = max(dot(v, moon), 0.0); c += vec3(0.85,0.9,1.0) * (smoothstep(0.9994, 0.9996, m) * 1.6 + pow(m, 220.0) * 0.16) * night;
if (night > 0.02) { vec3 q = v * 210.0; vec3 f = floor(q); float r = fract(sin(dot(f, vec3(12.99,78.23,37.72))) * 43758.5); vec3 o = fract(q) - 0.5; c += vec3(1.0) * step(0.9875, r) * smoothstep(0.32, 0.0, length(o)) * night * (0.65 + 0.35 * sin(t * 2.0 + r * 900.0)) * smoothstep(0.02, 0.25, v.y); }
if (v.y > 0.02) { vec2 p = v.xz / (v.y + 0.16) * 0.060 + t * 0.00045; float a = n(p) * 0.55 + n(p * 2.3 + 0.37) * 0.28 + n(p * 5.1 - t * 0.0006) * 0.17; float k = mix(smoothstep(0.51, 0.70, a), 0.55 + 0.45 * smoothstep(0.38, 0.62, a), rain); vec2 l = sun.xz * 0.012; float b = n(p + l) * 0.55 + n((p + l) * 2.3 + 0.37) * 0.28; float lit = clamp(0.62 + (a - 0.17 * 0.5 - b) * 3.2, 0.25, 1.1);
 vec3 cc = mix(mix(hor, top, 0.45) * 0.9, hor * 0.35 + sunC * 0.85 + 0.12, lit); cc = mix(cc, hor * (0.62 + 0.42 * lit), rain); cc = mix(cc, vec3(0.045,0.06,0.11), night * 0.88); c = mix(c, cc, k * 0.92 * smoothstep(0.02, 0.16, v.y)); }
if (bow > 0.01) { float an = acos(clamp(dot(v, bowD), -1.0, 1.0)), q = (an - 0.655) / 0.075; vec3 rc = clamp(abs(fract(vec3((1.0 - q) * 0.80) + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); float in1 = smoothstep(0.0, 0.16, q) * smoothstep(1.0, 0.84, q); c += (rc * in1 * 0.42 + vec3(0.05) * smoothstep(0.5, 0.0, q) * step(q, 0.5)) * bow * smoothstep(-0.02, 0.06, v.y); }
gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));r.frustumCulled=!1,r.renderOrder=-10,e.add(r);let i=new pm(0xffffff,7829333,1),a=new rh(0xffffff,3);e.add(i,a,a.target),a.castShadow=!0,a.shadow.bias=-5e-4,a.shadow.normalBias=.045,Object.assign(a.shadow.camera,{near:1,far:190}),e.fog=new Ti(0xffffff,.0024);let o=new J,s=new J,c=new q,l=new q,u=new q,d={hour:9.2,speed:24/900,dome:r,sun:a,hemi:i,U:n,night:0,rain:0,light:new q};return d.setShadow=(e,t)=>{d.range=t,d.map=e,a.shadow.mapSize.set(e,e),Object.assign(a.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),a.shadow.camera.updateProjectionMatrix(),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)},d.setShadow(2048,26),d.update=(t,f,p)=>{d.hour=(d.hour+t*d.speed*(d.night>.8?1.8:1))%24,n.t.value+=t;let m=d.hour,h=0;for(;m>T2[h+1][0];)h++;let g=T2[h],_=T2[h+1],v=u2(0,1,(m-g[0])/(_[0]-g[0])),y=(e,t)=>t.copy(o.set(g[e]).lerp(s.set(_[e]),v));if(y(1,n.top.value),y(2,n.hor.value),y(3,a.color),a.intensity=d2(g[4],_[4],v),y(5,i.color),y(6,i.groundColor),i.intensity=d2(g[7],_[7],v)*1.3,n.rain.value=d.rain,d.rain>0){let e=d.rain,t=(t,n)=>{let r=(t.r*.3+t.g*.59+t.b*.11)*n;t.lerp(o.setRGB(r*.94,r,r*1.07),.8*e)};t(n.top.value,1.5),t(n.hor.value,.74),t(a.color,1),t(i.color,1),a.intensity*=1-.66*e,i.intensity*=1-.06*e}e.fog.density=.0024+.0022*d.rain,a.shadow.intensity=1-.6*d.rain;let b=(m-6)/12.8*Math.PI;n.sun.value.set(Math.cos(b)*.85,Math.sin(b)*.86,.46).normalize();let x=b+Math.PI;n.moon.value.set(Math.cos(x)*.8,Math.abs(Math.sin(x))*.7+.12,.5).normalize(),d.night=Math.max(u2(18.7,20,m),1-u2(4.6,6,m)),n.night.value=d.night,n.sunC.value.copy(a.color).multiplyScalar(Math.min(1.2,a.intensity*.4)),c.copy(d.night>.55?n.moon.value:n.sun.value),c.y=Math.max(c.y,.24),c.normalize(),d.light.copy(c);let S=2*d.range/d.map,C=f;l.set(c.z,0,-c.x).normalize(),u.crossVectors(c,l);let w=C.dot(l),T=C.dot(u),E=C.dot(c);a.target.position.set(0,0,0).addScaledVector(l,Math.round(w/S)*S).addScaledVector(u,Math.round(T/S)*S).addScaledVector(c,E),a.position.copy(a.target.position).addScaledVector(c,90),e.fog.color.copy(n.hor.value).lerp(n.top.value,.16),r.position.copy(p)},d.bowAt=()=>{let e=n.sun.value;n.bowD.value.set(-e.x,0,-e.z).normalize().setY(-.16).normalize()},d}function e4(e,t,n){let r={tH:{value:t.texH},tD:{value:t.detail},t:n.U.t,top:n.U.top,hor:n.U.hor,sunC:n.U.sunC,sunD:{value:n.light},night:n.U.night,fogD:{value:.0024},fogC:{value:e.fog.color},rip:{value:Array.from({length:6},()=>new dr(0,0,0,0))}},i=(e,t)=>new fp({transparent:!0,depthWrite:!1,uniforms:{...r,level:{value:e},foamK:{value:t}},vertexShader:`varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`uniform sampler2D tH, tD; uniform float t, level, foamK, night, fogD; uniform vec3 top, hor, sunC, sunD, fogC; uniform vec4 rip[6]; varying vec3 w;
float N(vec2 p){ vec4 a = texture2D(tD, p); return a.g; }
void main(){ vec2 cu = (w.xz + ${320 .toFixed(1)} + ${(f2/2).toFixed(4)}) / ${(513*f2).toFixed(4)}; float inside = step(0.0, cu.x) * step(cu.x, 1.0) * step(0.0, cu.y) * step(cu.y, 1.0);
float h = mix(-9.0, texture2D(tH, cu).r, inside); float dep = max(0.0, level - h); vec3 V = cameraPosition - w; float dist = length(V); V /= dist;
vec2 p = w.xz; vec2 e = vec2(0.012, 0.0); float cal = mix(0.35, 1.0, foamK);
#define F(q) (N((q) * 0.021 + vec2(t * 0.006, t * 0.004)) + 0.6 * N((q) * 0.053 - vec2(t * 0.011, -t * 0.005)) + 0.32 * N((q) * 0.16 + vec2(-t * 0.02, t * 0.017)))
float f0 = F(p); vec2 gr = vec2(F(p + vec2(0.5, 0.0)) - f0, F(p + vec2(0.0, 0.5)) - f0);
vec2 rg = vec2(0.0); float rf = 0.0; for (int i = 0; i < 6; i++) { vec4 r = rip[i]; if (r.w > 0.0) { vec2 q = p - r.xy; float d = length(q), R = r.z * 1.9; float s = exp(-pow((d - R) * 3.0, 2.0)) * r.w; rg += q / max(d, 0.01) * s * 0.35; rf += s * 0.35; } }
vec3 n = normalize(vec3(-gr.x * 2.1 * cal - rg.x, 1.0, -gr.y * 2.1 * cal - rg.y)); float fr = 0.025 + 0.975 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
vec3 R = reflect(-V, n); R.y = abs(R.y); vec3 sky = mix(hor, top, pow(smoothstep(0.0, 0.75, R.y), 0.55)); float day = 1.0 - night * 0.86;
vec3 sh = vec3(0.10,0.50,0.46), dp = vec3(0.008,0.115,0.21); if (foamK < 0.5) { sh = vec3(0.10,0.30,0.22); dp = vec3(0.012,0.085,0.10); }
vec3 body = mix(sh, dp, 1.0 - exp(-dep * 0.42)) * day * (0.55 + 0.45 * clamp(sunD.y * 1.5, 0.0, 1.0)); body += sh * 0.12 * max(0.0, f0 - 0.85) * day;
vec3 c = mix(body, sky, fr * 0.85); float sp = pow(max(dot(R, sunD), 0.0), 420.0) * 5.0 + pow(max(dot(R, sunD), 0.0), 60.0) * 0.22; c += sunC * sp * (1.0 - night * 0.6);
float sw = dep * 1.15 - t * 0.55 + N(p * 0.02) * 5.0; float wave = smoothstep(0.80, 0.98, 0.5 + 0.5 * sin(sw * 2.2)) * smoothstep(1.9, 0.15, dep); float edge = smoothstep(0.20, 0.02, dep + (f0 - 0.95) * 0.16); float lace = smoothstep(0.38, 0.75, texture2D(tD, p * 0.33 + t * 0.012).b * 0.5 + texture2D(tD, p * 0.19 - t * 0.008).a * 0.7);
float foam = clamp(edge * (0.45 + lace) + wave * lace * 1.1, 0.0, 1.0) * mix(0.35, 1.0, foamK) + rf * (0.4 + lace); c = mix(c, vec3(0.92,0.96,0.97) * (0.25 + 0.75 * day), clamp(foam, 0.0, 0.92));
float al = clamp(mix(0.30, 0.97, 1.0 - exp(-dep * 0.95)) + fr * 0.6 + foam, 0.0, 1.0) * smoothstep(0.0, 0.07, dep + foam * 0.05); float fo = 1.0 - exp(-fogD * fogD * dist * dist); c = mix(c, fogC, fo); al = mix(al, 1.0, fo * step(0.4, dep));
gl_FragColor = vec4(c, al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=(t,n,r,i,a)=>{let o=new pc(t,n);return o.rotation.x=-Math.PI/2,o.position.set(r,i,a),o.renderOrder=2,e.add(o),o},o=a(new Ef(120,1100,64,6),i(0,1),0,0,0);a(new cu(Z.r+8,40),i(Z.y,.2),Z.x,Z.y,Z.z),a(new cu(m2.r+3,28),i(m2.y,.1),m2.x,m2.y,m2.z);let s={x:-62,z:-141.5},c=t.heightAt(s.x,s.z-7)+.1,l=new Tf(1,1,14,30),u=l.attributes.position,d=c-Z.y;for(let e=0;e<u.count;e++){let n=u.getX(e),r=u.getY(e)+.5,i=Z.y-.2+r*d,a=s.z-9;for(let e of[-.6,0,.6])for(let r=s.z+14;r>s.z-9;r-=.3)if(t.heightAt(s.x+n*6+e,r)>i-.7){a=Math.max(a,r);break}u.setXYZ(e,s.x+n*(5.2+(1-r)*1.8),i,a+.75+.35*Math.sin(n*9))}l.computeVertexNormals();let f=new pc(l,new fp({transparent:!0,depthWrite:!1,side:2,uniforms:{...r},vertexShader:`varying vec2 u; varying float d; void main(){ u = uv; vec4 p = modelViewMatrix * vec4(position,1.0); d = -p.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D tD; uniform float t, night, fogD; uniform vec3 fogC; varying vec2 u; varying float d; void main(){ float a = texture2D(tD, vec2(u.x * 0.55, u.y * 0.28 + t * 0.30)).a, b = texture2D(tD, vec2(u.x * 1.3 + 0.3, u.y * 0.5 + t * 0.48)).r; float s = smoothstep(0.35, 0.85, a * 0.75 + b * 0.5); float e = smoothstep(0.0, 0.16, u.x) * smoothstep(1.0, 0.84, u.x); vec3 c = mix(vec3(0.30,0.55,0.62), vec3(0.95,0.98,1.0), s + smoothstep(0.2, 0.0, u.y) * 0.5) * (1.0 - night * 0.8); float fo = 1.0 - exp(-fogD * fogD * d * d); gl_FragColor = vec4(mix(c, fogC, fo), e * (0.55 + 0.45 * s));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.renderOrder=3,f.frustumCulled=!1,e.add(f);let p=0;return{fog(e){r.fogD.value=e},sea:o,fall:new q(s.x,Z.y,s.z+6),ripple(e,t,n=1){r.rip.value[p=(p+1)%6].set(e,t,.02,n)},update(e,t){o.position.x=0;for(let t of r.rip.value)t.w>0&&(t.z+=e,t.w=Math.max(0,t.w-e*.7))}}}var t4=q,n4=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n);function r4(e){let{S:t,T:n,scene:r,sky:i,water:a,puddles:o,fx:s,sfx:c,phys:l,say:u,big:d,news:f,love:p,count:m}=e,h={rain:0,fill:0,bow:0,state:`dry`,t:170+Math.random()*80,pot:null},g=s2(5),_=[[-3,26],[9,22],[-14,16],[20,26],[-108,78],[-118,92],[112,46],[130,62],[-136,-28],[44,150],[-40,-72],[140,-84],[2,48],[26,6]];for(let e of _2)for(let t=1;t<e.length;t++)if(g()<.75){let n=.2+g()*.6;_.push([e[t-1][0]+(e[t][0]-e[t-1][0])*n+(g()-.5)*1.6,e[t-1][1]+(e[t][1]-e[t-1][1])*n+(g()-.5)*1.6])}for(let[e,t]of _)for(let r=0;r<30;r++){let i=r*2.4,a=Math.sqrt(r)*.7,s=e+Math.cos(i)*a,c=t+Math.sin(i)*a,u=n.heightAt(s,c),d=.75+g()*.85;if(!(u<n.waterAt(s,c)+.3||n.slopeAt(s,c)>.1||n.snow(s,c)>.1||l.resolve({x:s,z:c},d*.7,u,1.5)||o.list.some(e=>Math.hypot(e.x-s,e.z-c)<e.r+d+.6))){o.add(s,c,d,!1);break}}let v=2600,y=new ih;y.setAttribute(`position`,new po([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),y.setIndex([0,1,2,0,2,3]);let b=new Float32Array(v*4);for(let e=0;e<b.length;e++)b[e]=Math.random();y.setAttribute(`seed`,new il(b,4)),y.instanceCount=0;let x={t:{value:0},k:{value:0},col:{value:new J},cp:{value:new t4}},S=new pc(y,new fp({transparent:!0,depthWrite:!1,side:2,uniforms:x,vertexShader:`attribute vec4 seed; uniform float t; uniform vec3 cp; varying float v; varying float a; void main(){ vec3 box = vec3(24.0, 15.0, 24.0), vel = vec3(-1.4, -15.0 - seed.w * 4.0, 0.7);
vec3 p = mod(seed.xyz * box + vel * t - cp, box) - box * 0.5 + cp; vec3 d = normalize(vel), to = normalize(p - cp), s = normalize(cross(d, to)); float dist = length(p - cp); p += d * position.y * (0.42 + seed.w * 0.25) + s * position.x * (0.0035 + dist * 0.0007); v = position.y; a = smoothstep(0.6, 2.0, dist) * smoothstep(12.0, 7.0, dist); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 col; uniform float k; varying float v; varying float a; void main(){ gl_FragColor = vec4(col, a * k * 0.5 * smoothstep(0.0, 0.35, v) * smoothstep(1.0, 0.75, v));
#include <colorspace_fragment>
}`}));S.frustumCulled=!1,S.renderOrder=6,S.visible=!1,r.add(S);let C={t:x.t,k:{value:0}},w=new pc(new lu(1.5,1.5,46,40,1,!0).translate(0,22,0),new fp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:C,vertexShader:`varying vec3 n; varying float h; void main(){ n = normalize(normalMatrix * normal); h = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float t, k; varying vec3 n; varying float h; void main(){ if (n.z < 0.0) discard; float x = n.x * 0.5 + 0.5; vec3 c = clamp(abs(fract(vec3(x * 0.80) + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); float e = smoothstep(0.0, 0.18, x) * smoothstep(1.0, 0.82, x); gl_FragColor = vec4(c, e * k * 0.42 * pow(1.0 - h, 1.3) * (0.9 + 0.1 * sin(t * 2.0 + h * 30.0))); }`}));w.visible=!1,w.renderOrder=5,w.frustumCulled=!1,r.add(w);function T(e){for(let t=0;t<80;t++){let t=Math.random()*6.28,r=26+Math.random()*30,i=e.x+Math.cos(t)*r,a=e.z+Math.sin(t)*r,o=n.heightAt(i,a);if(!(Math.hypot(i,a)>235||o<n.waterAt(i,a)+.4||n.slopeAt(i,a)>.45||!l.reach(i,a)||l.resolve({x:i,z:a},1,o,1.5))){h.pot={x:i,y:o,z:a},w.position.set(i,o-.5,a);return}}}let E=n=>{h.state=n,n===`rain`?(h.t=75+Math.random()*45,t.seen.rain||(t.seen.rain=1,u(`It is starting to rain! Look for puddles to splash in.`,{time:5}))):n===`bow`?(h.t=95,T(e.lead().group.position),i.bowAt(),setTimeout(()=>{h.state===`bow`&&(d(`Look, a rainbow!`,h.pot?`Can you find the place where it touches the ground?`:`Look up at the sky!`),c.found())},2600)):(h.t=260+Math.random()*200,h.pot=null)};return h.choose=e=>{t.set.weather=e===`bow`?`auto`:e,e===`rain`?E(`rain`):(e===`bow`||e===`sun`&&h.state===`rain`)&&E(`bow`)},h.update=(r,u)=>{let g=t.set.weather||`auto`,_=e.lead().group.position;r>0&&(h.t-=r),g===`rain`?h.state!==`rain`&&E(`rain`):h.t<0&&E(h.state===`dry`?g===`sun`?`dry`:`rain`:h.state===`rain`&&i.night<.3?`bow`:`dry`);let b=+(h.state===`rain`);h.rain=n4(h.rain,b,r/9),h.fill=n4(h.fill,b,r/(b?32:190)),h.bow=n4(h.bow,+(h.state===`bow`&&h.rain<.45&&i.night<.4),r/5),i.rain=h.rain,i.U.bow.value=h.bow,o.set(h.rain,h.fill);let T=X(n.snow(u.x,u.z)*1.6,0,1),D=h.rain*(1-T);if(x.t.value=(x.t.value+r)%960,x.k.value=D,x.cp.value.copy(u),x.col.value.copy(i.U.hor.value).lerp(x.col.value.clone().set(0xffffff),.45).multiplyScalar(1.15),S.visible=D>.02,y.instanceCount=Math.round(v*Math.min(1,D*1.2)),h.snow=h.rain*T,D>.15){for(let e=0;e<3;e++)if(Math.random()<r*34*D){let e=Math.random()*6.28,t=1+Math.random()*7,r=_.x+Math.cos(e)*t,i=_.z+Math.sin(e)*t,o=Math.max(l.ground(r,i,_.y+3),n.waterAt(r,i));s.add(`drop`,r,o+.03,i,{vy:.7,g:7,size:.045,life:.22,color:0xe8f4f8,a:.75}),o===n.waterAt(r,i)&&Math.random()<.12&&a.ripple(r,i,.25)}}if(w.visible=!!h.pot&&h.bow>.02,C.k.value=h.bow,h.pot&&h.bow>.3){if(Math.random()<r*14){let e=Math.random()*6.28;s.add(`star`,h.pot.x+Math.cos(e)*1.3,h.pot.y+Math.random()*1.8,h.pot.z+Math.sin(e)*1.3,{vy:.5,size:.14,life:1,color:[0xff7a7a,0xffd24a,8052874,8042751,0xd08aff][Math.floor(Math.random()*5)]})}if(Math.hypot(_.x-h.pot.x,_.z-h.pot.z)<1.7){let n=h.pot;h.pot=null,m(`rainbows`),p(t.lead,8),s.burst(`star`,n.x,n.y+.8,n.z,40,{speed:2.2,up:2.8,g:2.4,size:.2,life:1.5,color:[0xff7a7a,0xffd24a,8052874,8042751,0xd08aff]}),c.fanfare(),e.lead().play(`spin`,1.3),d(`The end of the rainbow!`,`${e.lead().name} found a pot of golden treats.`),e.reward?.(),f()}}},h.soak=(e,t)=>{h.rain<.3||e.state===`swim`||n.snow(e.group.position.x,e.group.position.z)>.4||(e.wet=Math.min(.75,Math.max(e.wet,0)+t*.06),e.dirt=Math.max(0,e.dirt-t*.006),e.mud=Math.max(0,e.mud-t*.007),e.rainT=(e.rainT??8+Math.random()*10)-t,e.rainT<0&&(e.rainT=14+Math.random()*16,e.shakeIn=0))},h}function i4(e,t,n,r){let i={tD:{value:r},t:n.U.t,top:n.U.top,hor:n.U.hor,sunC:n.U.sunC,sunD:{value:n.light},night:n.U.night,fogD:{value:.0024},fogC:{value:e.fog.color},rain:{value:0},fill:{value:0}},a=[],o=s2(77),s=e=>new fp({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:i,defines:e?{MUD:1}:{},vertexShader:`attribute float edge; varying float e; varying vec3 w; void main(){ e = edge; vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`uniform sampler2D tD; uniform float t, night, fogD, rain, fill; uniform vec3 top, hor, sunC, sunD, fogC; varying float e; varying vec3 w;
float N(vec2 p){ return texture2D(tD, p).g; }
float H(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec2 p = w.xz; vec3 V = cameraPosition - w; float dist = length(V); V /= dist; float day = 1.0 - night * 0.86;
float a = N(p * 0.11), b = N(p * 0.42), q = e + (a - 0.5) * 0.7 + (b - 0.5) * 0.35;
vec2 g = vec2(N((p + vec2(0.05, 0.0)) * 0.42) - b, N((p + vec2(0.0, 0.05)) * 0.42) - b), k = vec2(N(p * 0.09 + t * 0.012) - 0.5, N(p * 0.09 - t * 0.010) - 0.5) * mix(0.028, 0.05, fill);
for (int i = 0; i < 2; i++) { vec2 c = p * (i == 0 ? 2.6 : 3.7) + float(i) * 7.3, f = floor(c); float o = H(f + float(i)), s = fract(t * 1.3 + o), on = step(o, rain); vec2 d = fract(c) - 0.5 - (vec2(H(f + 3.1), H(f + 9.7)) - 0.5) * 0.4; float l = length(d); k += d / max(l, 0.01) * exp(-pow((l - s * 0.42) * 16.0, 2.0)) * (1.0 - s) * on * 0.55; }
float li = (0.30 + 0.85 * clamp(sunD.y, 0.0, 1.0)) * day;
#ifdef MUD
float wet = smoothstep(0.80, 0.62, q); vec3 n = normalize(vec3(mix(-g.x * 9.0, -g.x * 1.2 + k.x, wet), 1.0, mix(-g.y * 9.0, -g.y * 1.2 + k.y, wet)));
vec3 body = mix(vec3(0.230, 0.125, 0.058), vec3(0.135, 0.068, 0.028), wet) * (0.75 + 0.5 * b) * li * (0.55 + 0.6 * clamp(dot(n, sunD), 0.0, 1.0)); float al = smoothstep(1.02, 0.84, q), gl = mix(0.08, 0.55, wet) * (0.55 + 0.9 * smoothstep(0.35, 0.6, a));
#else
float lim = mix(0.05, 0.98, fill); float wet = smoothstep(lim, lim - 0.10, q); vec3 n = normalize(vec3(k.x, 1.0, k.y)); vec3 body = vec3(0.10, 0.085, 0.06) * li; float al = wet * 0.92 * smoothstep(0.02, 0.2, fill), gl = 0.95;
#endif
float fr = 0.04 + 0.96 * pow(1.0 - max(dot(n, V), 0.0), 5.0); vec3 R = reflect(-V, n); R.y = abs(R.y); vec3 sk = mix(hor, top, pow(smoothstep(0.0, 0.75, R.y), 0.55));

#ifndef MUD
fr = max(fr, 0.34);
#endif
vec3 c = mix(body, sk, fr * gl); c += sunC * (pow(max(dot(R, sunD), 0.0), 220.0) * 2.5 + pow(max(dot(R, sunD), 0.0), 24.0) * 0.10) * gl * (1.0 - night * 0.6) * (1.0 - rain);
#ifndef MUD
al = mix(al * 0.72, al, smoothstep(0.3, 0.7, fr));
#endif
float fo = 1.0 - exp(-fogD * fogD * dist * dist); gl_FragColor = vec4(mix(c, fogC, fo), al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),c=[s(!1),s(!0)];return{add:function(n,r,i,s){let l=[],u=[],d=[],f=o()*6.28,p=.72+o()*.2;l.push(n,t.heightAt(n,r)+.03,r),u.push(0);for(let e=1;e<=9;e++)for(let a=0;a<40;a++){let o=a/40*Math.PI*2,s=e/9*i*1.12,c=Math.cos(o)*s,d=Math.sin(o)*s*p,m=n+c*Math.cos(f)-d*Math.sin(f),h=r+c*Math.sin(f)+d*Math.cos(f);l.push(m,t.heightAt(m,h)+.03,h),u.push(e/9*1.12)}for(let e=0;e<40;e++){d.push(0,1+(e+1)%40,1+e);for(let t=0;t<8;t++){let n=1+t*40+e,r=1+t*40+(e+1)%40;d.push(n,r,n+40,r,r+40,n+40)}}let m=new To;m.setAttribute(`position`,new po(l,3)),m.setAttribute(`edge`,new po(u,1)),m.setIndex(d),m.computeBoundingSphere();let h=new pc(m,c[+!!s]);h.renderOrder=1,e.add(h);let g={x:n,z:r,r:i*(1+p)/2,mud:s,m:h};return a.push(g),s||(h.visible=!1),g},list:a,U:i,at(e,t){for(let n of a){let r=n.mud?.82:i.fill.value*.85;if(r>.2&&Math.hypot(e-n.x,t-n.z)<n.r*r)return n}return null},set(e,t){i.rain.value=e,i.fill.value=t;for(let e of a)e.mud||(e.m.visible=t>.03)}}}function a4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new To,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=o4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=o4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function o4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new lo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var s4={value:0},c4=q;function l4(e,t,n=3e4,r=29){new To;let i=[],a=[],o=[],s=s2(3);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+s(),n=Math.cos(t)*.09*(.4+s()),r=Math.sin(t)*.09*(.4+s()),c=.014+s()*.008,l=.75+s()*.45,u=.12+s()*.22,d=t+1.2+s(),f=Math.cos(d),p=Math.sin(d),m=Math.cos(t),h=Math.sin(t),g=i.length/3;for(let[e,t]of[[0,1],[.45,.85],[.8,.5]])for(let o of[-1,1])i.push(n+f*c*t*o+m*u*e*e,l*e,r+p*c*t*o+h*u*e*e),a.push(e);i.push(n+m*u,l*.98,r+h*u),a.push(1),o.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}let c=new ih;c.setAttribute(`position`,new po(i,3)),c.setAttribute(`tip`,new po(a,1)),c.setAttribute(`normal`,new po(new Float32Array(i.length),3)),c.setIndex(o);let l=new Float32Array(n*4),u=Math.ceil(Math.sqrt(n));for(let e=0;e<n;e++)l[e*4]=(e%u+s())/u,l[e*4+1]=(Math.floor(e/u)+s())/u,l[e*4+2]=s(),l[e*4+3]=s();for(let e=n-1;e>0;e--){let t=Math.floor(s()*(e+1));for(let n=0;n<4;n++){let r=l[e*4+n];l[e*4+n]=l[t*4+n],l[t*4+n]=r}}c.setAttribute(`off`,new il(l,4)),c.instanceCount=n,c.boundingSphere=new _o(new c4,1e6);let d={tA:{value:t.texA},tB:{value:t.texB},tH:{value:t.texH},tD:{value:t.detail},uC:{value:new c4},uR:{value:r},uT:s4,uDogs:{value:Array.from({length:6},()=>new c4(0,-99,0))}},f=`attribute float tip; attribute vec4 off; uniform sampler2D tA, tB, tH, tD; uniform vec3 uC; uniform float uR, uT; uniform vec3 uDogs[6]; varying vec3 vCol; ${C2}
vec2 cuv(vec2 w){ return (w + ${320 .toFixed(1)} + ${(f2/2).toFixed(4)}) / ${(513*f2).toFixed(4)}; }`,p=new hp({side:2});p.onBeforeCompile=e=>{Object.assign(e.uniforms,d),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+f).replace(`#include <beginnormal_vertex>`,`
float L = uR * 2.0; vec2 w = off.xy * L; w += floor((uC.xz - w) / L + 0.5) * L; vec2 q = cuv(w); vec4 A = texture2D(tA, q), Bc = texture2D(tB, q); float dst = distance(w, uC.xz) / uR;
float gr = smoothstep(0.18, 0.7, A.r - off.z * 0.35); float dry = A.g; float bl = texture2D(tD, w * 0.031 + 0.3).g * 1.5 - 0.3; float tall = mix(0.125, 0.44, dry * dry) * (0.65 + 0.75 * off.w) * (0.75 + 0.7 * clamp(bl, 0.0, 1.0));
float sc = tall * gr * smoothstep(1.0, 0.72, dst); float an = off.z * 6.283; mat2 ro = mat2(cos(an), sin(an), -sin(an), cos(an)); vec3 p = position; p.xz = ro * p.xz * (0.62 + 1.5 * dst) * step(0.02, sc); p.y *= sc;
p.xz *= mix(1.0, 1.35, dry); vec2 wd = vec2(sin(uT * 1.5 + w.x * 0.21 + w.y * 0.13), cos(uT * 1.2 + w.y * 0.19)) * 0.5 + (texture2D(tD, w * 0.012 + uT * 0.022).g - 0.35) * vec2(1.7, 1.0); p.xz += wd * tip * tip * sc * 0.55;
for (int i = 0; i < 6; i++) { vec2 d = w - uDogs[i].xz; float l = length(d); float k = smoothstep(0.62, 0.12, l); p.y *= 1.0 - 0.72 * k; p.xz += d / max(l, 0.05) * k * 0.22 * tip; }
vec3 objectNormal = normalize(vec3(p.x * 0.5, 1.0, p.z * 0.5));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(w.x + p.x, texture2D(tH, q).r + p.y - 0.02, w.y + p.z);
vec3 gc = grassTint(w, dry, clamp(bl, 0.0, 1.0)); vCol = gc * mix(0.42, 1.45, tip) * (0.82 + 0.36 * off.w); vCol = mix(vCol, vec3(0.42,0.36,0.13) * mix(0.5, 1.4, tip), step(0.86, off.z) * 0.55); vCol *= mix(1.0, 0.72, Bc.g);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCol;`).replace(`#include <map_fragment>`,`diffuseColor.rgb = vCol;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`)};let m=new pc(c,p);m.receiveShadow=!0,m.frustumCulled=!1,e.add(m);let h=new ih,g=[],_=[],v=[],y=(e,t,n,r,i)=>{let a=g.length/3;g.push(...e,...t,...n,...r),_.push(i,i,i,i),v.push(a,a+1,a+2,a,a+2,a+3)};y([-.006,0,0],[.006,0,0],[.005,1,0],[-.005,1,0],0);for(let e=0;e<6;e++){let t=e/6*6.283,n=Math.cos(t),r=Math.sin(t),i=(e,t,i)=>[n*e-r*i,t,r*e+n*i];y(i(.006,1,0),i(.03,1.02,.018),i(.052,1,0),i(.03,1.02,-.018),1)}{let e=g.length/3;g.push(0,1.035,0),_.push(2);for(let t=0;t<6;t++)g.push(Math.cos(t*1.047)*.014,1.015,Math.sin(t*1.047)*.014),_.push(2),v.push(e,e+1+(t+1)%6,e+1+t)}h.setAttribute(`position`,new po(g,3)),h.setAttribute(`normal`,new po(new Float32Array(g.length),3)),h.setAttribute(`part`,new po(_,1)),h.setIndex(v);let b=5200,x=new Float32Array(b*4);for(let e=0;e<b*4;e++)x[e]=s();h.setAttribute(`off`,new il(x,4)),h.instanceCount=b;let S=new hp({side:2}),C={...d,uR:{value:38}};S.onBeforeCompile=e=>{Object.assign(e.uniforms,C),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float part;
`+f.replace(`attribute float tip;`,``)).replace(`#include <beginnormal_vertex>`,`
float L = uR * 2.0; vec2 w = off.xy * L; w += floor((uC.xz - w) / L + 0.5) * L; vec2 q = cuv(w); float fl = texture2D(tB, q).a; float dst = distance(w, uC.xz) / uR; float on = step(off.z * 0.95 + 0.05, fl) * smoothstep(1.0, 0.8, dst); vec3 p = position * vec3(1.0 + off.w * 0.6, 0.20 + 0.20 * off.w, 1.0 + off.w * 0.6); if (part > 0.5) p.y = (0.20 + 0.20 * off.w) + (position.y - 1.0) * 1.4; float an = off.w * 40.0; p.xz = mat2(cos(an), sin(an), -sin(an), cos(an)) * p.xz; p.xz += vec2(sin(uT * 1.7 + w.x), cos(uT * 1.3 + w.y)) * 0.035 * position.y; p *= on; vec3 objectNormal = vec3(0.0, 1.0, 0.0);`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(w.x + p.x, texture2D(tH, q).r + p.y, w.y + p.z); float pk = floor(texture2D(tD, w * 0.012).g * 9.0 + off.w * 1.6); vec3 pc = mod(pk, 5.0) < 1.0 ? vec3(0.92,0.90,0.86) : mod(pk, 5.0) < 2.0 ? vec3(0.95,0.62,0.04) : mod(pk, 5.0) < 3.0 ? vec3(0.42,0.20,0.72) : mod(pk, 5.0) < 4.0 ? vec3(0.90,0.22,0.36) : vec3(0.95,0.42,0.10); vCol = part < 0.5 ? vec3(0.10,0.22,0.04) : part < 1.5 ? pc : vec3(0.85,0.55,0.05);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCol;`).replace(`#include <map_fragment>`,`diffuseColor.rgb = vCol;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`)},S.customProgramCacheKey=()=>`flower`;let w=new pc(h,S);return w.frustumCulled=!1,w.receiveShadow=!0,e.add(w),{mesh:m,flowers:w,U:d,setQuality(e){c.instanceCount=Math.floor(n*e),h.instanceCount=Math.floor(b*e)},update(e,t){d.uC.value.copy(e);for(let e=0;e<6;e++)t[e]?d.uDogs.value[e].copy(t[e]):(d.uDogs.value[e].y=-99,d.uDogs.value[e].x=1e5)}}}function u4(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=s2(e.length*31+e.charCodeAt(0));n.clearRect(0,0,256,256);let i=(e,t,r,i,a,o)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=o,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(i*.45,-a,i,0),n.quadraticCurveTo(i*.45,a,0,0),n.fill(),n.strokeStyle=`rgba(255,255,230,.16)`,n.lineWidth=1,n.beginPath(),n.moveTo(0,0),n.lineTo(i*.9,0),n.stroke(),n.restore()},a=(e=0)=>{let t=120+r()*110+e;return`rgb(${t*.93|0},${t|0},${t*.86|0})`};if(e===`oak`){n.strokeStyle=`rgb(90,80,60)`,n.lineWidth=3;for(let e=0;e<9;e++){let e=r()*6.28;n.beginPath(),n.moveTo(128,128),n.lineTo(128+Math.cos(e)*95,128+Math.sin(e)*95),n.stroke()}for(let e=0;e<230;e++){let e=r()*6.28,t=Math.sqrt(r())*104;i(128+Math.cos(e)*t,128+Math.sin(e)*t,e+(r()-.5)*2,15+r()*13,4+r()*3,a(t*.25))}}else if(e===`pine`){n.lineCap=`round`;let e=(e,t,i,o,s,c)=>{let l=Math.atan2(o-t,i-e);for(let u=0;u<s;u++){let d=u/s,f=e+(i-e)*d,p=t+(o-t)*d;for(let e of[-1,1]){let t=l+e*(.55+r()*.5),i=c*(.7+r()*.5);n.strokeStyle=a(d*45-15),n.lineWidth=2.6,n.beginPath(),n.moveTo(f,p),n.lineTo(f+Math.cos(t)*i,p+Math.sin(t)*i),n.stroke()}}};n.strokeStyle=`rgb(86,70,50)`,n.lineWidth=5,n.beginPath(),n.moveTo(0,128),n.lineTo(236,128),n.stroke();for(let t=0;t<13;t++){let n=t/13,r=10+n*216,i=104*Math.sin(Math.PI*(.22+n*.72));for(let t of[-1,1])e(r,128,r+i*.62,128+t*i,22,17)}e(0,128,240,128,60,17)}else if(e===`acacia`){for(let e=0;e<900;e++){let e=r()*6.28,t=Math.sqrt(r());i(128+Math.cos(e)*t*112,128+Math.sin(e)*t*112,r()*6.28,10+r()*8,3+r()*1.5,a())}n.strokeStyle=`rgba(96,80,58,.9)`;for(let e=0;e<12;e++){let e=r()*6.28;n.lineWidth=1.6,n.beginPath(),n.moveTo(128,128),n.lineTo(128+Math.cos(e)*100,128+Math.sin(e)*100),n.stroke()}}else if(e===`palm`){n.fillStyle=`rgb(170,170,120)`,n.fillRect(0,125,256,6);for(let e=0;e<64;e++){let t=e/64,n=118*Math.sin(Math.PI*Math.min(1,.16+t*.86))**.7;for(let e of[-1,1])i(t*256,128,e*(1.12-t*.55),n,3.4,a())}}else for(let e=0;e<260;e++){let e=-Math.PI/2+(r()-.5)*2.4,t=r()*85;i(128+Math.cos(e)*t*(.6+r()),235.52+Math.sin(e)*t*1.9,e+(r()-.5),24+r()*20,5+r()*4,a())}let o=n.getImageData(0,0,256,256).data,s=0,c=0,l=0,u=0;for(let e=0;e<o.length;e+=4)o[e+3]>200&&(s+=o[e],c+=o[e+1],l+=o[e+2],u++);s/=u,c/=u,l/=u;let d=new Uint8Array(o.length);for(let e=0;e<o.length;e+=4){let t=o[e+3]/255;d[e]=o[e]*t+s*(1-t),d[e+1]=o[e+1]*t+c*(1-t),d[e+2]=o[e+2]*t+l*(1-t),d[e+3]=o[e+3]}let f=new el(d,256,256);return f.colorSpace=W,f.flipY=!0,f.magFilter=v,f.minFilter=b,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var d4=(e,t,n,r=7,i=1)=>{let a=new xu(e),o=new lu(1,1,1,r,Math.max(2,e.length*2),!0),s=o.attributes.position,c=o.attributes.uv,l=new c4,u=new c4,d=new c4,f=new c4;for(let e=0;e<s.count;e++){let r=s.getY(e)+.5,o=t+(n-t)*r;a.getPoint(r,l),a.getTangent(r,u),d.set(1,0,0).addScaledVector(u,-u.x).normalize(),f.crossVectors(d,u);let p=s.getX(e),m=s.getZ(e);s.setXYZ(e,l.x+(d.x*p+f.x*m)*o,l.y+(d.y*p+f.y*m)*o,l.z+(d.z*p+f.z*m)*o),c.setY(e,c.getY(e)*i)}return o.computeVertexNormals(),o};function f4(e,t,n=1){let r=[],i=[],a=[],o=[],s=[],c=new c4,l=new c4,u=new c4,d=new c4,f=new c4;for(let p of e){u.copy(p.n).normalize(),c.set(0,1,0).cross(u),c.lengthSq()<.001&&c.set(1,0,0),c.normalize(),l.crossVectors(u,c),p.dir?(c.copy(p.dir).normalize(),l.crossVectors(u,c).normalize()):(c.applyAxisAngle(u,p.roll||0),l.applyAxisAngle(u,p.roll||0));let e=r.length/3;for(let[e,s]of[[0,0],[1,0],[1,1],[0,1]])d.copy(p.p).addScaledVector(c,(e-(p.dir?0:.5))*p.s).addScaledVector(l,(s-.5)*p.s*(p.w||1)),r.push(d.x,d.y,d.z),f.copy(d).sub(t),f.y/=n,f.normalize(),f.y+=.42,f.normalize(),i.push(f.x,f.y,f.z),a.push(e,s),o.push(p.sw??1);s.push(e,e+1,e+2,e,e+2,e+3)}let p=new To;return p.setAttribute(`position`,new po(r,3)),p.setAttribute(`normal`,new po(i,3)),p.setAttribute(`uv`,new po(a,2)),p.setAttribute(`sway`,new po(o,1)),p.setIndex(s),p}var p4=e=>new c4(e()*2-1,e()*2-1,e()*2-1).normalize(),m4={oak(e,t){let n=[d4([new c4(0,-.4,0),new c4(.05,.9,.04),new c4(-.05,2.3,0),new c4(.1,4,.1)],.34,.13,t?5:8,3)],r=[],i=new c4(0,4.4,0),a=[[0,5,0,1.75]];for(let r=0;r<6;r++){let i=r/6*6.28+e(),o=1.35+e()*.5;a.push([Math.cos(i)*o,3.7+e()*1.1,Math.sin(i)*o,1.15+e()*.35]),!t&&r<5&&n.push(d4([new c4(0,1.9999999999999998,0),new c4(Math.cos(i)*o*.5,3,Math.sin(i)*o*.5),new c4(Math.cos(i)*o,4,Math.sin(i)*o)],.13,.04,5,2))}for(let[n,i,o,s]of a)for(let a=0;a<(t?5:24);a++){let a=p4(e);a.y=a.y*.8+.1,r.push({p:new c4(n,i,o).addScaledVector(a,s*(.62+e()*.35)),n:a.clone().add(p4(e).multiplyScalar(.7)),s:t?2.5:1.35+e()*.35,roll:e()*6.28})}return[n,f4(r,i,.9)]},pine(e,t){let n=[d4([new c4(0,-.5,0),new c4(.04,3,0),new c4(0,8.8,0)],.24,.03,t?5:7,4)],r=[],i=t?7:15;for(let n=0;n<i;n++){let a=n/(i-1),o=1.9+a*6.6000000000000005,s=(1-a)**.8*2.5+.35,c=t?5:Math.round(9-a*4);for(let i=0;i<c;i++){let l=i/c*6.28+n*1.7+e()*.3,u=new c4(Math.cos(l),-.42+a*.4,Math.sin(l));r.push({p:new c4(0,o+.15,0),dir:u,n:new c4(Math.cos(l)*.3,1,Math.sin(l)*.3),s:s*(.9+e()*.2),w:t?1.2:.85})}}return r.push({p:new c4(0,8.700000000000001,0),n:new c4(1,0,0),s:.8,roll:0}),[n,f4(r,new c4(0,3.2,0),2.2)]},acacia(e,t){let n=[d4([new c4(0,-.4,0),new c4(.25,1.4,.1),new c4(.05,2.7,0)],.24,.15,t?5:7,3)],r=[],i=new c4(0,3,0);for(let i=0;i<7;i++){let a=i/7*6.28+e()*.5,o=1.3+e()*1.5,s=4.3+e()*.7,c=new c4(Math.cos(a)*o,s,Math.sin(a)*o);(!t||i%2)&&n.push(d4([new c4(.05,2.5,0),new c4(Math.cos(a)*o*.45,3.4,Math.sin(a)*o*.45),c],.1,.03,4,2));for(let n=0;n<(t?3:15);n++){let n=e()*6.28,i=Math.sqrt(e())*1.35;r.push({p:new c4(c.x+Math.cos(n)*i,s+.12+e()*.35,c.z+Math.sin(n)*i),n:new c4((e()-.5)*.9,1,(e()-.5)*.9),s:t?2.7:1.45,roll:e()*6.28})}}return[n,f4(r,i,.45)]},palm(e,t){let n=new c4(1,6.3,.2),r=[d4([new c4(0,-.5,0),new c4(.12,1.8,0),new c4(.45,4.2,.1),n],.21,.13,t?5:8,7)],i=[],a=t?9:15;for(let r=0;r<a;r++){let o=r/a*6.28+e()*.2,s=.55-r%3*.42,c=n.clone(),l=new c4(Math.cos(o),s,Math.sin(o)),u=t?2:4;for(let e=0;e<u;e++)i.push({p:c.clone(),dir:l.clone(),n:new c4(-Math.cos(o)*l.y,1,-Math.sin(o)*l.y),s:2.7/u,w:u*.42,sw:.5+e*.6,u:e/u,u1:(e+1)/u}),c.addScaledVector(l.clone().normalize(),2.7/u),l.y-=t?1:.52}let o=f4(i,new c4(1,5,.2),1),s=o.attributes.uv;return i.forEach((e,t)=>{for(let n=0;n<4;n++)s.setX(t*4+n,s.getX(t*4+n)?e.u1:e.u)}),[r,o]},bush(e,t){let n=[];for(let r=0;r<(t?5:16);r++){let r=e()*6.28,i=Math.sqrt(e())*.5;n.push({p:new c4(Math.cos(r)*i,.42+e()*.12,Math.sin(r)*i),n:new c4(Math.cos(r),.35,Math.sin(r)),s:t?1.35:.98+e()*.3,roll:0})}return[[],f4(n,new c4(0,.1,0),1)]}};function h4(e,t){let n=new mp({color:t,roughness:1});return n.onBeforeCompile=t=>{t.uniforms.tD={value:e.detail},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vB; varying float vY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vB = uv; vY = position.y;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tD; varying vec2 vB; varying float vY;`).replace(`#include <map_fragment>`,`vec4 b = texture2D(tD, vec2(vB.x * 1.0, vB.y * 0.22)); diffuseColor.rgb *= (0.45 + 0.75 * smoothstep(0.0, 0.5, b.b)) * (0.7 + 0.5 * b.r) * mix(0.55, 1.0, smoothstep(-0.2, 0.9, vY));`)},n}function g4(e,t){let n=new hp({map:e,alphaTest:.42,side:2}),r=e=>{e.uniforms.uT=s4,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT; attribute float sway;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 ip = instanceMatrix[3].xyz; float a = uT * 1.1 + ip.x * 0.13 + ip.z * 0.17; transformed.xz += vec2(sin(a), cos(a * 0.8)) * ${t} * sway * max(0.0, transformed.y) * 0.022; transformed += normal * sin(uT * 2.6 + position.x * 3.1 + position.z * 2.3 + ip.x) * 0.030 * sway; }`)};return n.onBeforeCompile=e=>{r(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ float vd = length(vViewPosition); if (vd < 4.2 && fract(52.98 * fract(dot(floor(gl_FragCoord.xy), vec2(0.0671, 0.00584)))) > (vd - 1.4) / 2.8) discard; }`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`).replace(`#include <opaque_fragment>`,`#if NUM_DIR_LIGHTS > 0
{ float back = pow(max(dot(normalize(vViewPosition), -directionalLights[0].direction), 0.0), 3.0); outgoingLight += diffuseColor.rgb * directionalLights[0].color * back * 0.35 * vec3(1.1, 1.0, 0.5); }
#endif
#include <opaque_fragment>`)},n.userData.depth=new gp({depthPacking:_t,map:e,alphaTest:.42}),n.userData.depth.onBeforeCompile=r,n.customProgramCacheKey=()=>`leaf`+t,n}var _4={oak:{shape:`oak`,bark:7033144,cols:[6130220,5077544,8100405,4156711],near:75,r:.42},blossom:{shape:`oak`,bark:6178362,cols:[0xf0a8bd,0xf7c6d2,0xe88fae],near:75,r:.38,scale:.72},pine:{shape:`pine`,bark:5914928,cols:[4881733,4157246,5802570],near:75,r:.36},snowpine:{shape:`pine`,bark:5914928,cols:[0x9fb5b0,0xb9cac8,8232080],near:70,r:.36},acacia:{shape:`acacia`,bark:7232066,cols:[8163132,7111222,9607752],near:80,r:.34},palm:{shape:`palm`,bark:9270608,cols:[7313978,6130228],near:80,r:.3},bush:{shape:`bush`,bark:0,cols:[5603373,4681514,7179319],near:42,r:0},drybush:{shape:`bush`,bark:0,cols:[0xa8954a,9407044,0xb7a35a],near:42,r:0},fern:{shape:`bush`,bark:0,cols:[4160051,5147194],near:42,r:0}};function v4(e,t,n,r){let i=Object.fromEntries(Object.keys(_4).map(e=>[e,[]])),a=s2(77),o=new Map,s=(e,t,n)=>{let r=Math.floor(e/6),i=Math.floor(t/6);for(let a=-1;a<=1;a++)for(let s=-1;s<=1;s++)for(let c of o.get(`${r+a},${i+s}`)||[])if(Math.hypot(c[0]-e,c[1]-t)<Math.max(n,c[2]))return!0;return!1},c=(e,c,l,u,d=1)=>{let f=t.heightAt(c,l);if(f<.9||t.path(c,l)>.12||t.slopeAt(c,l)>.75||s(c,l,u)||r(c,l)||Math.hypot(c-Z.x,l-Z.z)<Z.r+4||Math.hypot(c-m2.x,l-m2.z)<m2.r+3)return!1;let p=`${Math.floor(c/6)},${Math.floor(l/6)}`;(o.get(p)||o.set(p,[]).get(p)).push([c,l,u]);let m=_4[e],h=d*(.8+a()*.5)*(m.scale||1);return i[e].push({x:c,y:f,z:l,s:h,ry:a()*6.28,c:m.cols[Math.floor(a()*m.cols.length)],t:.85+a()*.3}),m.r&&n.push({x:c,z:l,r:m.r*h,y0:f-1,y1:f+9}),!0},l=e=>p2.find(t=>t.id===e),u=l(`forest`);l(`savanna`);for(let e=0;e<9e3;e++){let e=a()*6.28,n=Math.sqrt(a())*262,r=Math.cos(e)*n,i=Math.sin(e)*n,o=t.heightAt(r,i);if(o<1.2)continue;let s=c2(r*.022+9,i*.022),l=t.dry(r,i),u=t.forest(r,i),d=t.sand(r,i),f=t.snow(r,i),p=a();f>.25?o<48&&p<.35&&c(`snowpine`,r,i,3.6,.95):u>.4?c(p<.62?`pine`:`oak`,r,i,3.9,1.25):l>.5?p<.1?c(`acacia`,r,i,8,1.15):p<.28&&c(`drybush`,r,i,2.5,.9):d>.3?o>1.9&&p<.1&&c(`palm`,r,i,5,1):i<-120&&o>13?p<.45&&c(`pine`,r,i,3.8,1):s>.12&&p<.6?c(p<.5?`oak`:`blossom`,r,i,5.2,1):p<.1&&c(p<.07?`bush`:`blossom`,r,i,4.5,.95)}for(let e=0;e<420;e++){let e=a()*6.28,n=Math.sqrt(a())*62,r=u.x+Math.cos(e)*n,i=u.z+Math.sin(e)*n;t.forest(r,i)>.4&&c(`fern`,r,i,1.4,.75)}for(let[e,t,n]of[[-19,26,1.25],[21,30,1],[-24,-6,1.1]])c(`oak`,e,t,3,n);for(let[e,t]of[[17,-9],[-16,38]])c(`blossom`,e,t,3,1.15);for(let[e,t]of[[16,168],[62,166],[70,176],[6,178],[88,170],[-14,172],[52,160]])c(`palm`,e,t,3,1.1);let d={oak:u4(`oak`),pine:u4(`pine`),acacia:u4(`acacia`),palm:u4(`palm`),bush:u4(`bush`)},f={},p=[],m=new J;new J(1,1,1);for(let[n,r]of Object.entries(_4)){let a=i[n];if(!a.length)continue;let o=g4(d[r.shape],r.shape===`palm`?`1.6`:`1.0`),s=r.bark?h4(t,r.bark):null;for(let t of[0,1]){var h,g;let[n,i]=f[h=r.shape+t]||(f[h]=m4[r.shape](s2(12),t)),c=(n,r,i)=>{let o=new fl(n,r,a.length);return o.count=0,o.frustumCulled=!1,o.castShadow=!t,o.receiveShadow=!t,i&&(o.instanceColor=new il(new Float32Array(a.length*3),3),o.customDepthMaterial=r.userData.depth),e.add(o),o};p.push({L:a,lod:t,near:r.near,leaf:c(i,o,!0),bark:n.length?c(f[g=r.shape+t+`b`]||(f[g]=a4(n)),s,!1):null,small:r.shape===`bush`})}}let _=new gr,v=new bn,y=new c4,b=new c4,x=new c4(0,1,0),S=1e9,C=1e9,w={list:i,q:1,update(e,t,n){if(!(!n&&Math.hypot(e-S,t-C)<5)){S=e,C=t;for(let n of p){let r=0,i=n.near*w.q,a=n.small?120*w.q:1e9;for(let o of n.L){let s=Math.hypot(o.x-e,o.z-t);(n.lod?s<i||s>a:s>=i)||(_.compose(y.set(o.x,o.y-.05,o.z),v.setFromAxisAngle(x,o.ry),b.set(o.s,o.s*o.t,o.s)),n.leaf.setMatrixAt(r,_),m.set(o.c).multiplyScalar(1.5).toArray(n.leaf.instanceColor.array,r*3),n.bark&&n.bark.setMatrixAt(r,_),r++)}n.leaf.count=r,n.leaf.visible=r>0,n.leaf.instanceMatrix.needsUpdate=n.leaf.instanceColor.needsUpdate=!0,n.bark&&(n.bark.count=r,n.bark.visible=r>0,n.bark.instanceMatrix.needsUpdate=!0)}}}};return w}var y4=new J,b4=gr,x4=q,S4=null,C4=null;function w4(e){return S4=new mp({vertexColors:!0,roughness:.85}),S4.onBeforeCompile=t=>{t.uniforms.tD={value:e.detail},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO; varying vec3 vNo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO = position; vNo = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tD; varying vec3 vO; varying vec3 vNo;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ vec3 a = abs(vNo); vec2 q = a.y > max(a.x, a.z) ? vO.xz : a.x > a.z ? vO.zy : vO.xy; vec4 d = texture2D(tD, q * 0.55), e = texture2D(tD, q * vec2(0.5, 0.05) + 0.3); diffuseColor.rgb *= (0.80 + 0.26 * d.r) * (0.80 + 0.36 * e.a) * (0.9 + 0.2 * d.g); }`)},C4=new mp({color:0x9fc4d8,emissive:0xffc060,emissiveIntensity:0,roughness:.15}),{paintMat:S4,glowMat:C4}}var T4=class{constructor(){this.g=[],this.w=[],this.m=new b4,this.stack=[]}push(e=0,t=0,n=0,r=0,i=0,a=0){return this.stack.push(this.m.clone()),this.m.multiply(new b4().makeRotationFromEuler(new Er(i,r,a,`YXZ`)).setPosition(e,t,n)),this}pop(){return this.m=this.stack.pop(),this}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1){let l=e.index?e.toNonIndexed():e.clone(),u=new b4().compose(new x4(n,r,i),new bn().setFromEuler(new Er(a,o,s,`YXZ`)),typeof c==`number`?new x4(c,c,c):new x4(...c));if(l.applyMatrix4(u).applyMatrix4(this.m),t===`glow`){for(let e of Object.keys(l.attributes))e!==`position`&&e!==`normal`&&l.deleteAttribute(e);return this.w.push(l),this}if(!l.attributes.color){let e=l.attributes.position.count,n=new Float32Array(e*3);y4.set(t);for(let t=0;t<e;t++){let e=.96+t*7919%13/160;n[t*3]=y4.r*e,n[t*3+1]=y4.g*e,n[t*3+2]=y4.b*e}l.setAttribute(`color`,new lo(n,3))}for(let e of Object.keys(l.attributes))[`position`,`normal`,`color`].includes(e)||l.deleteAttribute(e);return this.g.push(l),this}box(e,t,n,r,i,a,o,s,c,l){return this.add(new ou(e,t,n),r,i,a,o,s,c,l)}cyl(e,t,n,r,i,a,o,s,c,l,u=12){return this.add(new lu(t,e,n,u),r,i,a,o,s,c,l)}ball(e,t,n,r,i,a=1,o=14){return this.add(new np(e,o,Math.round(o*.7)),t,n,r,i,0,0,0,a)}prism(e,t,n,r,i,a,o,s=0){let c=new bf(new cd([new K(-e/2,0),new K(e/2,0),new K(0,t)]),{depth:n,bevelEnabled:!1});return c.translate(0,0,-n/2),this.add(c,r,i,a,o,0,s,0)}beam(e,t,n,r,i=6){let a=new x4(...e),o=new x4(...t),s=o.clone().sub(a),c=new lu(n,n,s.length(),i);return c.applyQuaternion(new bn().setFromUnitVectors(new x4(0,1,0),s.normalize())),this.add(c,r,(a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2)}mesh(){let e=new _i;if(this.g.length){let t=new pc(a4(this.g),S4);t.castShadow=t.receiveShadow=!0,e.add(t)}return this.w.length&&e.add(new pc(a4(this.w),C4)),e}};function E4(e,t=.05,n=.08){let r=new x4(1e9,1e9,1e9),i=new x4(-1e9,-1e9,-1e9),a=e.map(e=>{let a=new x4(...e.a),o=new x4(...e.b||e.a),s=e.r,c=e.r2??e.r;for(let[e,n]of[[a,s],[o,c]])r.min(e.clone().subScalar(n+t*2)),i.max(e.clone().addScalar(n+t*2));return{a,d:o.clone().sub(a),l:Math.max(1e-6,o.distanceToSquared(a)),r:s,r2:c,c:new J(e.c),k:e.k??n}}),o=(e,t,n)=>{let r=1e9;for(let i of a){let a=e-i.a.x,o=t-i.a.y,s=n-i.a.z,c=Math.min(1,Math.max(0,(a*i.d.x+o*i.d.y+s*i.d.z)/i.l)),l=Math.hypot(a-i.d.x*c,o-i.d.y*c,s-i.d.z*c)-(i.r+(i.r2-i.r)*c),u=Math.max(0,i.k-Math.abs(r-l))/i.k;r=Math.min(r,l)-u*u*i.k*.25}return r},[s,c,l]=[0,1,2].map(e=>Math.ceil((i.getComponent(e)-r.getComponent(e))/t)+1),u=new Float32Array(s*c*l),d=(e,t,n)=>e+s*(t+c*n);for(let e=0;e<l;e++)for(let n=0;n<c;n++)for(let i=0;i<s;i++)u[d(i,n,e)]=o(r.x+i*t,r.y+n*t,r.z+e*t);let f=new Int32Array(s*c*l).fill(-1),p=[],m=[],h=[],g=[];for(let e=0;e<l-1;e++)for(let n=0;n<c-1;n++)for(let i=0;i<s-1;i++){let s=0,c=0,l=0,g=0,_=0,v=[];for(let t=0;t<8;t++)v[t]=u[d(i+(t&1),n+(t>>1&1),e+(t>>2))],v[t]<0&&(s|=1<<t);if(!s||s===255)continue;for(let e=0;e<8;e++)for(let t of[1,2,4])if(!(e&t)){let n=e|t;if(v[e]<0!=v[n]<0){let r=v[e]/(v[e]-v[n]);c+=(e&1)+(t===1?r:0),l+=(e>>1&1)+(t===2?r:0),g+=(e>>2)+(t===4?r:0),_++}}let y=r.x+(i+c/_)*t,b=r.y+(n+l/_)*t,x=r.z+(e+g/_)*t;f[d(i,n,e)]=p.length/3,p.push(y,b,x);let S=t*.5,C=new x4(o(y+S,b,x)-o(y-S,b,x),o(y,b+S,x)-o(y,b-S,x),o(y,b,x+S)-o(y,b,x-S)).normalize();h.push(C.x,C.y,C.z);let w=0,T=0,E=0,D=0;for(let e of a){let n=y-e.a.x,r=b-e.a.y,i=x-e.a.z,a=Math.min(1,Math.max(0,(n*e.d.x+r*e.d.y+i*e.d.z)/e.l)),o=Math.hypot(n-e.d.x*a,r-e.d.y*a,i-e.d.z*a)-(e.r+(e.r2-e.r)*a),s=1/Math.max(5e-4,o+t*.2)**4;w+=e.c.r*s,T+=e.c.g*s,E+=e.c.b*s,D+=s}m.push(w/D,T/D,E/D)}for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++)for(let n=1;n<s-1;n++){let r=u[d(n,t,e)]<0,i=(e,t,n,r,i)=>i?g.push(e,t,n,e,n,r):g.push(e,n,t,e,r,n);r!==u[d(n+1,t,e)]<0&&i(f[d(n,t-1,e-1)],f[d(n,t,e-1)],f[d(n,t,e)],f[d(n,t-1,e)],r),r!==u[d(n,t+1,e)]<0&&i(f[d(n-1,t,e-1)],f[d(n-1,t,e)],f[d(n,t,e)],f[d(n,t,e-1)],r),r!==u[d(n,t,e+1)]<0&&i(f[d(n-1,t-1,e)],f[d(n,t-1,e)],f[d(n,t,e)],f[d(n-1,t,e)],r)}let _=new To;return _.setAttribute(`position`,new po(p,3)),_.setAttribute(`normal`,new po(h,3)),_.setAttribute(`color`,new po(m,3)),_.setIndex(g),_}var e3=q,t3=0x9a6d42,n3=6965033,r3=0xc9a878,i3=0xf0ece2,a3=9276036;function o3(e,t){let{glowMat:n}=w4(t),r=[],i=[],a=[],o=[],s={},c=[],l=s2(9),u=(n,r,i,a=0,o=null,s=0)=>{let c=n.mesh();return c.position.set(r,(o??t.heightAt(r,i))-s,i),c.rotation.y=a,e.add(c),c.updateMatrixWorld(!0),c.traverse(e=>{e.matrixAutoUpdate=!1}),c},d=(e,t,n)=>{let r=Math.cos(e.rotation.y),i=Math.sin(e.rotation.y);return[e.position.x+t*r+n*i,e.position.z-t*i+n*r]},f=(e,t,n,i,a,o=3,s=-1)=>{let[c,l]=d(e,t,n);r.push({x:c,z:l,ry:e.rotation.y,hw:i/2,hd:a/2,y0:e.position.y+s,y1:e.position.y+o})},p=(e,t,n,r,a=3)=>{let[o,s]=d(e,t,n);i.push({x:o,z:s,r,y0:e.position.y-1,y1:e.position.y+a})},m=(e,t,n,r,i,o,s=null)=>{let[c,l]=d(e,t,n);a.push({x:c,z:l,ry:e.rotation.y,hw:r/2,hd:i/2,y:e.position.y+o,f:s?(t,n)=>e.position.y+s(t,n):null})};{let e=new T4;e.box(8.6,.7,6.6,a3,0,.05,0).box(8.2,3,6.2,0xf3e6cd,0,1.8,0).prism(6.2,2.2,8.2,0xf3e6cd,0,3.3,0,Math.PI/2);for(let t of[-1,1]){e.push(0,4.35,t*1.75,0,t*.617).box(9.4,.16,4.5,0xa84f36,0,0,0);for(let t=0;t<24;t++)e.cyl(.075,.075,4.5,0xb65c40,-4.6+t*.4,.08,0,Math.PI/2,0,0,6);e.pop()}e.cyl(.16,.16,9.5,9519660,0,5.62,0,0,0,Math.PI/2,8),e.box(.8,2.2,.8,0x9b6a55,2.6,5.3,-1.2).box(1,.18,1,a3,2.6,6.45,-1.2),e.box(1.15,2.15,.12,3108724,0,1.45,3.13).box(1.45,2.4,.06,i3,0,1.55,3.12).ball(.05,0xe0b040,.4,1.4,3.22),e.box(.5,.5,.05,2051410,0,.75,3.2);let t=(t,n,r,i)=>{e.push(t,n,r,i).box(1.45,1.35,.1,i3,0,0,0).box(1.2,1.1,.13,`glow`,0,0,.01).box(.06,1.1,.16,i3,0,0,.01).box(1.2,.06,.16,i3,0,0,.01).box(1.7,.1,.3,0xb48a5c,0,-.75,.1);for(let t of[-1,1])e.box(.42,1.35,.08,3108724,t*.95,0,.02);e.box(1.4,.24,.26,9067066,0,-.95,.2);for(let t=0;t<9;t++)e.ball(.1,[0xe4574f,0xf4c542,0xf2f0ea,0xd86aa0][t%4],-.6+t*.15,-.78+t%2*.05,.22,1,7);e.pop()};t(-2.6,2,3.12,0),t(2.6,2,3.12,0),t(4.12,2,0,Math.PI/2),t(-4.12,2,0,-Math.PI/2),t(0,2,-3.12,Math.PI),e.box(8.6,.32,2.6,0xb58a5e,0,.22,4.4);for(let t=0;t<17;t++)e.box(.03,.02,2.6,n3,-4+t*.5,.385,4.4);e.push(0,3.2,4.5,0,.13).box(9,.12,2.9,0xa84f36,0,0,0).pop();for(let t of[-4.1,-1.5,1.5,4.1])e.box(.16,2.9,.16,i3,t,1.6,5.5);e.box(1.8,.16,.5,0xb58a5e,0,.08,5.95),e.push(-3.1,.38,4.2).box(1.4,.08,.5,4161414,0,.45,0).box(1.4,.6,.07,4161414,0,.8,-.25).box(.08,.45,.45,3104870,-.6,.22,0).box(.08,.45,.45,3104870,.6,.22,0).pop();let n=u(e,0,2,0);f(n,0,0,8.5,6.5,6),m(n,0,4.4,8.6,2.6,.38),p(n,-3.1,4.1,.6,1),c.push(new e3(0,n.position.y+2.7,7.4))}{let e=new T4;e.box(1.5,.1,1.7,n3,0,.1,0);for(let t=0;t<6;t++)e.box(.08,.19,1.6,0xb98052,-.68,.24+t*.185,0).box(.08,.19,1.6,0xb98052,.68,.24+t*.185,0).box(1.4,.19,.08,0xb98052,0,.24+t*.185,-.78);for(let t of[-1,1])e.box(.36,1.1,.08,0xb98052,t*.5,.7,.78);e.box(.7,.3,.08,0xb98052,0,1.12,.78).prism(1.4,.65,.08,0xb98052,0,1.25,.78).prism(1.4,.65,.08,0xb98052,0,1.25,-.78),e.box(1.2,.9,.02,2102542,0,.65,-.7);for(let t of[-1,1])e.push(t*.43,1.6,0,0,0,t*-.76).box(1.15,.09,2,0xb0392e,0,0,0).pop();e.push(0,1.42,.86).box(.62,.2,.04,i3,0,0,0).pop();let t=u(e,7.6,9,-.75);f(t,-.69,0,.14,1.7,1.6),f(t,.69,0,.14,1.7,1.6),f(t,0,-.78,1.4,.14,1.6),s.kennel=new e3(...(e=>[e[0],t.position.y,e[1]])(d(t,0,1.6)))}{let e=new T4;e.add(new rp(.52,.15,10,26),4161414,0,.17,0,Math.PI/2,0,0,[1.25,1,1]).add(new lu(.5,.5,.1,24),0xf0dfc4,0,.12,0,0,0,0,[1.25,1,1]);let n=t.heightAt(0,2)+.38;u(e,2.9,6.3,0,n),s.bed=new e3(2.9,n+.12,6.3),a.push({x:2.9,z:6.3,ry:0,hw:.7,hd:.55,y:n+.14})}{let e=new T4;for(let[t,n,r]of[[0,0xc8332b,`food`],[.7,3110080,`water`]])if(e.cyl(.26,.21,.13,n,t,.065,0,0,0,0,20).cyl(.185,.185,.02,r===`food`?8016432:0x9fd4e8,t,.13,0,0,0,0,18),r===`food`)for(let n=0;n<22;n++)e.ball(.028,9396790,t+Math.cos(n*2.4)*.15*Math.sqrt(n/22),.15,Math.sin(n*2.4)*.15*Math.sqrt(n/22),1,5);u(e,-2.6,9.6,.1),s.food=new e3(-2.6,t.heightAt(-2.6,9.6),9.6),s.bowl=new e3(-1.9,t.heightAt(-1.9,9.6),9.6)}{let e=new T4;e.cyl(.42,.42,.3,2500138,0,.85,0,0,0,0,20).ball(.42,2500138,0,1,0,[1,.7,1],18).cyl(.03,.03,.2,0xaaaaaa,0,1.36,0);for(let t=0;t<3;t++){let n=t*2.09;e.beam([Math.cos(n)*.3,.75,Math.sin(n)*.3],[Math.cos(n)*.45,0,Math.sin(n)*.45],.025,5592410)}e.box(1.8,.08,.9,r3,2,.78,0);for(let[t,n]of[[1.2,.35],[2.8,.35],[1.2,-.35],[2.8,-.35]])e.box(.08,.78,.08,t3,t,.39,n);for(let t of[-.8,.8])e.box(1.7,.07,.35,r3,2,.45,t).box(.08,.45,.3,t3,1.4,.22,t).box(.08,.45,.3,t3,2.6,.22,t);e.cyl(.18,.18,.02,i3,1.7,.83,0).ball(.1,0xb5462f,2.3,.88,.1);let t=u(e,-11.5,8,.4);p(t,0,0,.5,1.3),f(t,2,0,1.8,.9,.85)}{let e=new T4;for(let t of[-1.6,0,1.6]){e.box(1.2,.26,3.2,5849130,t,.08,0);for(let n=0;n<7;n++){let r=-1.3+n*.43;if(t<0)e.ball(.17,7318090,t,.32,r,[1,.8,1],8).ball(.1,0x9cc96a,t,.4,r,1,7);else if(t===0){for(let n=0;n<4;n++)e.beam([t,.2,r],[t+Math.cos(n*1.6)*.12,.5,r+Math.sin(n*1.6)*.12],.012,5082933);e.cyl(0,.05,.1,0xe87a28,t,.23,r)}else{e.beam([t,.1,r],[t,1,r],.02,r3);for(let n=0;n<4;n++)e.ball(.06,n%2?0xd8392b:6067264,t+Math.cos(n*1.9)*.1,.4+n*.15,r+Math.sin(n*1.9)*.1,1,7)}}}u(e,-11,-2.5,.15)}{let e=new T4,n=[];for(let e=0;e<=46;e++){let t=e/46*Math.PI*2,r=Math.cos(t)*17.5,i=6+Math.sin(t)*15;n.push([r,i,t])}for(let i=0;i<46;i++){let[a,o]=n[i],[s,c]=n[i+1],l=(a+s)/2,u=(o+c)/2;if(t.path(l,u)>.1||t.path(a,o)>.1||t.path(s,c)>.1||Math.hypot(l,u-21)<4)continue;let d=t.heightAt(a,o),f=t.heightAt(s,c),p=Math.hypot(s-a,c-o),m=Math.atan2(-(c-o),s-a);for(let t of[.3,.68])e.beam([a,d+t,o],[s,f+t,c],.03,i3,4);for(let t=0;t<7;t++){let n=t/7,r=d+(f-d)*n;e.push(a+(s-a)*n,r,o+(c-o)*n,m).box(.11,.85,.035,i3,0,.45,.03).add(new uu(.075,.12,4),i3,0,.93,.03,0,Math.PI/4,0).pop()}r.push({x:l,z:u,ry:m,hw:p/2,hd:.08,y0:d-1,y1:d+.8})}u(e,0,0,0,0)}{let e=new T4;for(let t=0;t<68;t++)e.box(3,.09,.46,t%3?0xa98a66:0x9a7b58,0,1.35,t*.5);for(let t=0;t<=8;t++)for(let n of[-1,1])e.cyl(.14,.12,7,8020552,n*1.4,-1.4,t*4.2,0,0,0,8),t>2&&e.cyl(.07,.07,1,9072722,n*1.45,1.8,t*4.2,0,0,0,6);for(let t of[-1,1])e.beam([t*1.45,2.2,12.6],[t*1.45,2.2,33.6],.035,0xe8dcc0);e.push(0,1.4,33).cyl(.06,.06,2.6,n3,1.2,1.3,0).ball(.16,`glow`,1.2,2.7,0).pop();let n=205;for(let e=170;e<240;e+=.5)if(t.heightAt(74,e)<1.28){n=e;break}m(u(e,74,n,0,0),0,16.75,3,34,1.4),c.push(new e3(75.2,4.1,n+33)),s.pier=new e3(74,1.4,n+31)}[0xd8433a,0xf2b632,3114680,4891482,0xd9679a].forEach((e,t)=>{let n=new T4;for(let[e,t]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])n.cyl(.08,.08,1.4,n3,e,0,t,0,0,0,6);n.box(2.2,.12,2.9,0xb89468,0,.62,.3).box(2.1,1.9,2.1,e,0,1.6,0);for(let e=0;e<6;e++)n.box(.04,1.9,.02,0xffffff,-.9+e*.36,1.6,1.06);n.box(.75,1.45,.06,i3,0,1.4,1.06).prism(2.3,.85,2.1,e,0,2.55,0);for(let e of[-1,1])n.push(e*.62,2.98,0,0,0,-e*.63).box(1.55,.08,2.6,i3,0,0,0).pop();for(let e=0;e<3;e++)n.box(.8,.08,.25,0xb89468,0,.45-e*.2,1.85+e*.25);let r=2+t*3.4,i=u(n,r,163+Math.sin(t)*.6,.05*(t-2));f(i,0,0,2.2,2.3,3.4)}),[[22,188,0xe4574f],[34,193,3114680],[48,187,0xf2b632],[58,194,4891482]].forEach(([e,t,n],r)=>{let i=new T4;i.cyl(.035,.035,2.6,i3,0,1.2,0,.12);let a=new uu(1.7,.6,16,1,!0).toNonIndexed(),o=a.attributes.position.count,s=new Float32Array(o*3),c=new J(n),l=new J(0xf7f3ea);for(let e=0;e<o;e++)(Math.floor(e/6)%2?c:l).toArray(s,e*3);a.setAttribute(`color`,new lo(s,3)),i.add(a,null,0,2.55,.3,.12);let d=a.clone();d.scale(1,-1,1),d.translate(0,0,0),i.add(new lu(1.55,1.68,.02,16),n,0,2.27,.28,.12),i.box(.95,.03,1.9,n,1.4,.03,.2).box(.95,.034,.2,i3,1.4,.03,-.3).box(.95,.034,.2,i3,1.4,.03,.7);let f=u(i,e,t,r*.6-.8);p(f,0,0,.12)});{let e=new T4;for(let t=0;t<4;t++)e.push(t*.75,1,0,0,-.16,.05).add(new su(.26,1.7,4,14),[0xf2b632,3114680,0xe4574f,0xf3efe6][t],0,0,0,0,0,0,[1,1,.14]).box(.05,2,.085,i3,0,0,0).pop();e.box(3.2,.09,.09,t3,1.1,1.2,.35).box(.09,1.3,.09,t3,-.45,.6,.35).box(.09,1.3,.09,t3,2.7,.6,.35),f(u(e,24,170,.2),1.1,.1,3.2,.6,2)}{let e=new T4;for(let[t,n,r,i]of[[0,0,.55,.3],[.5,.45,.4,.17],[-.5,.45,.4,.17],[.5,-.45,.4,.17],[-.5,-.45,.4,.17]])e.cyl(i,i*.85,r,0xdcb980,t,r/2,n,0,0,0,14).add(new uu(i*.95,i*1.2,14),0xd2ac70,t,r+i*.55,n);e.box(1,.25,.9,0xdcb980,0,.12,0).beam([0,.8,0],[0,1.25,0],.012,t3).box(.22,.13,.01,0xd8433a,.11,1.18,0),p(u(e,41,200,.3),0,0,.75,.7)}{let e=new T4;_(e,3114680),f(u(e,8,192,1.1,null,.05),0,0,1.3,3.4,.8)}let h=[];{let e=-105,n=(t,n)=>[e+t,88+n],r=(e,t,r,i)=>{let a=new T4,[o,s]=n(e,t);if(i===`jump`){for(let e of[-1,1]){a.box(.12,1.1,.4,i3,e*.95,.55,0);for(let t=0;t<3;t++)a.box(.13,.12,.41,0xd8433a,e*.95,.2+t*.32,0)}for(let e=0;e<7;e++)a.cyl(.035,.035,.26,e%2?0xd8433a:i3,-.78+e*.26,.42,0,0,0,Math.PI/2,8)}else if(i===`hoop`)a.add(new rp(.62,.075,10,30),0xf2b632,0,1,0).box(.1,1.9,.1,3114680,-.85,.95,0).box(.1,1.9,.1,3114680,.85,.95,0).box(1.8,.1,.1,3114680,0,1.9,0);else if(i===`tunnel`)for(let e=0;e<11;e++)a.add(new lu(.66,.66,.42,18,1,!0,-Math.PI/2-.35,Math.PI+.7),e%2?3114680:0xf2b632,0,.5,-2.1+e*.42,Math.PI/2,0,0);else if(i===`weave`)for(let e=0;e<7;e++)a.cyl(.03,.03,1.05,e%2?0xf3efe6:0xd9679a,0,.52,-2.4+e*.8,0,0,0,8);else if(i===`ramp`){for(let e of[-1,1])a.push(0,.68,e*1.32,0,e*.475).box(1.15,.1,3,4891482,0,0,0);a.stack.length,a.pop(),a.pop()}if(i===`ramp`){let e=new T4;for(let t of[-1,1]){e.push(0,.68,t*1.32,0,t*.475).box(1.15,.1,3,4891482,0,0,0);for(let t=0;t<6;t++)e.box(1.15,.05,.06,0xf2b632,0,.06,-1.2+t*.48);e.pop()}a.g=e.g}let c=u(a,o,s,r);if(i===`jump`&&(f(c,0,0,1.75,.1,.4),p(c,-.95,0,.12,1),p(c,.95,0,.12,1)),i===`hoop`&&(p(c,-.85,0,.1,2),p(c,.85,0,.1,2)),i===`tunnel`&&(f(c,-.72,0,.14,4.6,1.2),f(c,.72,0,.14,4.6,1.2)),i===`weave`)for(let e=0;e<7;e++)p(c,0,-2.4+e*.8,.05,1);i===`ramp`&&m(c,0,0,1.2,5.4,0,(e,t)=>Math.max(0,1.38-Math.abs(t)*.51)),h.push({x:o,z:s,y:c.position.y,ry:r,kind:i,h:i===`jump`?.5:i===`hoop`?.35:0})};r(13,10,0,`jump`),r(13,0,0,`hoop`),r(9,-11,.7,`jump`),r(-1,-16,Math.PI/2,`tunnel`),r(-11,-12,2.3,`jump`),r(-15,0,0,`weave`),r(-11,12,-.7,`jump`),r(0,16,Math.PI/2,`ramp`);{let t=new T4;t.cyl(2.5,2.4,.55,0xb9b2a4,0,.27,0,0,0,0,28).cyl(2.12,2.12,.05,6271172,0,.53,0,0,0,0,28).add(new rp(2.3,.18,8,36),0xcfc8b8,0,.56,0,Math.PI/2).cyl(.35,.22,1.2,0xb9b2a4,0,1,0).cyl(.25,.95,.3,0xcfc8b8,0,1.65,0,0,0,0,20).cyl(.16,.1,.6,0xb9b2a4,0,2,0).ball(.2,0xcfc8b8,0,2.35,0);let n=u(t,e,88,0);p(n,0,0,2.5,1.5),s.fountain=new e3(e,n.position.y+2.3,88)}for(let[t,n,r]of[[4.6,4.6,-2.35],[-4.6,4.6,2.35],[4.6,-4.6,-.8],[-4.6,-4.6,.8],[22,4,-1.57],[22,9,-1.57]]){let i=new T4;for(let e=0;e<4;e++)i.box(1.7,.05,.11,t3,0,.45,-.18+e*.13);for(let e=0;e<3;e++)i.box(1.7,.1,.04,t3,0,.62+e*.14,-.27-e*.03);for(let e of[-1,1])i.box(.07,.45,.45,3356218,e*.7,.22,-.02).box(.07,.55,.06,3356218,e*.7,.7,-.27);m(u(i,e+t,88+n,r),0,0,1.7,.55,.48)}{let e=new T4;for(let t of[-1,1])e.beam([-1.7,0,t*.9],[-1.7,2.6,0],.06,0xd8433a).beam([1.7,0,t*.9],[1.7,2.6,0],.06,0xd8433a);e.beam([-1.8,2.6,0],[1.8,2.6,0],.06,0xd8433a);for(let t of[-.8,.8]){for(let n of[-1,1])e.beam([t+n*.25,2.6,0],[t+n*.25,.55,.1],.015,8947848);e.box(.6,.05,.25,3114680,t,.55,.1)}let t=u(e,-81,80,.5);p(t,-1.7,0,.3),p(t,1.7,0,.3)}{let n=new T4,r=[0xd8433a,0xf2b632,3114680,4891482,0xd9679a];for(let a=0;a<8;a++){let o=a/8*6.283,s=(a+1)/8*6.283,c=e=>[Math.cos(e)*20.5,Math.sin(e)*20.5],l=c(o),u=c(s),d=t.heightAt(e+l[0],88+l[1]),f=t.heightAt(e+u[0],88+u[1]);n.cyl(.06,.05,3.2,i3,l[0],d+1.5,l[1]),i.push({x:e+l[0],z:88+l[1],r:.1,y0:d-1,y1:d+3});let p=null;for(let e=0;e<=12;e++){let t=e/12,i=l[0]+(u[0]-l[0])*t,a=l[1]+(u[1]-l[1])*t,o=d+(f-d)*t+3-Math.sin(t*Math.PI)*.5;p&&n.beam(p,[i,o,a],.012,0xdddddd,4),p=[i,o,a],e%1==0&&e>0&&e<12&&n.push(i,o,a,-Math.atan2(u[1]-l[1],u[0]-l[0])).add(new uu(.15,.32,3),r[e%5],0,-.17,0,Math.PI,0,0,[1,1,.12]).pop()}}u(n,e,88,0,0)}}let g={x:118,z:57,hw:8,hd:6.5,gate:new e3(118,0,63.5)};{let e=new T4,t=0xa03a2e;e.box(9,4,12,t,0,2,0);for(let t=0;t<=18;t++)e.box(.05,4,.03,8137250,-4.5+t*.5,2,6.01);for(let t=0;t<=24;t++)for(let n of[-1,1])e.box(.03,4,.05,8137250,n*4.51,2,-6+t*.5);let n=new bf(new cd([[-4.5,0],[4.5,0],[3.3,2.3],[0,3.5],[-3.3,2.3]].map(e=>new K(...e))),{depth:12,bevelEnabled:!1});n.translate(0,4,-6),e.add(n,t);for(let t of[-1,1])e.push(t*3.98,5.18,0,0,0,-t*1.09).box(2.9,.14,13,6053990,0,0,0).pop(),e.push(t*1.68,6.98,0,0,0,-t*.35).box(3.75,.14,13,6777713,0,0,0).pop();for(let n of[-1,1]){e.push(n*.95,1.6,6.08).box(1.8,3.1,.1,t,0,0,0);for(let[t,r,i,a,o]of[[1.8,.16,0,1.5,0],[1.8,.16,0,-1.5,0],[.16,3.1,-.85,0,0],[.16,3.1,.85,0,0],[.14,3.3,0,0,n*.5]])e.box(t,r,.13,i3,i,a,.01,0,0,o);e.pop()}e.box(1.4,1.3,.12,3351579,0,5.3,6.04);for(let t of[-1,1])e.box(.12,1.5,.16,i3,t*.75,5.3,6.06).box(1.6,.12,.16,i3,0,5.3+t*.7,6.06);f(u(e,136,30,-.5),0,0,9.2,12.2,7)}{let e=new T4;e.cyl(1.7,1.7,7,0xb9bec4,0,3.5,0,0,0,0,24);for(let t=0;t<8;t++)e.add(new rp(1.71,.045,6,28),0x9aa0a6,0,.6+t*.85,0,Math.PI/2);e.add(new np(1.72,24,10,0,6.3,0,Math.PI/2),9146776,0,7,0,0,0,0,[1,.62,1]),p(u(e,146,34,0),0,0,1.75,8)}{let e=new T4;for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.beam([t*1.5,0,n*1.5],[t*.3,9,n*.3],.07,0xa7a9ac);for(let t=1;t<6;t++){let n=1.5-t*.2,r=t*1.5;for(let[t,i]of[[[-n,r,-n],[n,r,-n]],[[n,r,-n],[n,r,n]],[[n,r,n],[-n,r,n]],[[-n,r,n],[-n,r,-n]]])e.beam(t,i,.035,0xa7a9ac,4)}e.box(.5,.4,.9,9059120,0,9.2,0).box(.05,.9,1.3,0xd8433a,0,9.3,-1.2);let t=u(e,108,24,.5);p(t,0,0,1.6,5);let n=new T4;n.cyl(.18,.18,.25,9059120,0,0,0,Math.PI/2);for(let e=0;e<14;e++)n.push(0,0,0,0,0,e/14*6.283).box(.42,1.5,.03,e%2?0xd4d6d8:0xb9bcc0,0,1.15,0,0,.45,0).pop();let r=n.mesh();r.position.set(0,9.2,.62),t.add(r),o.push([r,1.1])}{let e=new T4,{x:n,z:i,hw:a,hd:o}=g,s=(n,i,a,o)=>{let s=Math.round(Math.hypot(a-n,o-i)/2.1);for(let r=0;r<s;r++){let c=[n+(a-n)*r/s,i+(o-i)*r/s],l=[n+(a-n)*(r+1)/s,i+(o-i)*(r+1)/s],u=t.heightAt(...c),d=t.heightAt(...l);for(let t of[[c,u],[l,d]])e.cyl(.08,.07,1.2,n3,t[0][0],t[1]+.55,t[0][1],0,0,0,7);for(let t of[.35,.68,1])e.beam([c[0],u+t,c[1]],[l[0],d+t,l[1]],.045,t3,6)}r.push({x:(n+a)/2,z:(i+o)/2,ry:Math.atan2(-(o-i),a-n),hw:Math.hypot(a-n,o-i)/2,hd:.1,y0:0,y1:t.heightAt((n+a)/2,(i+o)/2)+1.5})};s(n-a,i+o,n-2.2,i+o),s(n+2.2,i+o,n+a,i+o),s(n+a,i-o,n+a,i+o),s(n+a,i-o,n-a,i-o),s(n-a,i+o,n-a,i-o);for(let r of[-1,1]){let a=t.heightAt(n+r*2.2,i+o);e.cyl(.13,.12,2.8,n3,n+r*2.2,a+1.3,i+o)}let c=t.heightAt(n,i+o);e.box(4.9,.4,.12,r3,n,c+2.75,i+o).box(2.2,.35,1,8227472,n+4,t.heightAt(n+4,i-4)+.2,i-4),u(e,0,0,0,0)}[[124,22,.3,0],[125.6,23.4,1.2,0],[124.8,22.7,.7,1],[116,38,.2,0],[118,39.4,.9,0],[150,46,0,0],[98,48,2,0],[151.4,47.6,1,0]].forEach(([e,n,r,i])=>{let a=new T4;a.box(1.6,.9,1,0xd2ab55,0,.45,0);for(let e=0;e<40;e++)a.box(.015,.02,.3+l()*.3,0xe2c272,(l()-.5)*1.6,.9,(l()-.5)*.7,l()*.3,l()*3);for(let e of[-.45,.45])a.box(.04,.92,1.02,0x9a7a40,e,.45,0);let o=u(a,e,n,r,t.heightAt(e,n)+i*.9);m(o,0,0,1.6,1,.9),f(o,0,0,1.6,1,.8,i?0:-1)});{let e=new T4,t=3898694;e.box(.9,.55,1.7,t,0,.95,.75).box(.92,.1,1.72,2974263,0,1.25,.75).box(1.1,.12,1.1,t,0,.8,-.5).box(.6,.5,.12,2500138,0,1.2,-.85).cyl(.05,.05,.8,2500138,.28,1.65,1.1).box(1.3,.06,1.3,t,0,2.3,-.45);for(let[t,n]of[[-.55,-1],[.55,-1],[-.55,.1],[.55,.1]])e.beam([t,.9,n],[t,2.3,n],.03,2500138);for(let t of[-1,1])e.cyl(.75,.75,.36,1973792,t*.78,.75,-.55,0,0,Math.PI/2,20).cyl(.4,.4,.38,0xe2b93b,t*.78,.75,-.55,0,0,Math.PI/2,14).cyl(.4,.4,.26,1973792,t*.6,.4,1.3,0,0,Math.PI/2,18).cyl(.2,.2,.28,0xe2b93b,t*.6,.4,1.3,0,0,Math.PI/2,12);f(u(e,128,50,2.2),0,.1,1.8,3.2,2)}{let e=new T4;for(let n=0;n<16;n++){let r=n%4*1.4+l()*.5,i=Math.floor(n/4)*1.4+l()*.5,a=.16+l()*.16,o=t.heightAt(158+r,22+i)-t.heightAt(158,22);for(let t=0;t<7;t++){let n=t*.9;e.ball(a*.62,t%2?0xe07b22:0xd06a18,r+Math.cos(n)*a*.5,o+a*.7,i+Math.sin(n)*a*.5,[1,1.1,1],8)}e.cyl(.03,.02,.12,5073706,r,o+a*1.45,i,.2)}u(e,158,22,0)}s.pen=g;{let e=-150,n=new T4;for(let r=0;r<13;r++){let a=r/13*6.283,o=6+l()*.6,s=Math.cos(a)*o,c=Math.sin(a)*o,u=t.heightAt(e+s,-30+c),d=.5+l()*.7,f=[0xc8372b,0xd9742c,0xb94a6a][r%3];n.cyl(.1*(.6+d),.07*(.6+d),d,0xeee3cc,s,u+d/2,c,l()*.1,0,l()*.1,9);let p=.32*(.6+d);n.add(new np(p,16,8,0,6.3,0,Math.PI/2),f,s,u+d-.03,c,0,0,0,[1,.75,1]).add(new cu(p*.98,16),0xf0dfc0,s,u+d-.03,c,Math.PI/2);for(let e=0;e<7;e++){let t=e*2.4,r=.35+e%3*.32;n.ball(p*.11,i3,s+Math.cos(t)*Math.sin(r)*p,u+d+Math.cos(r)*p*.75-.03,c+Math.sin(t)*Math.sin(r)*p,1,6)}i.push({x:e+s,z:-30+c,r:.14,y0:u-1,y1:u+d})}for(let r=0;r<9;r++){let i=r/9*6.283;n.ball(.24+l()*.12,a3,Math.cos(i)*.95,t.heightAt(e,-30)+.08,Math.sin(i)*.95,[1,.7,1],7)}for(let r=0;r<5;r++)n.beam([Math.cos(r*1.26)*.55,t.heightAt(e,-30),Math.sin(r*1.26)*.55],[0,t.heightAt(e,-30)+.6,0],.07,n3);u(n,e,-30,0,0),s.campfire=new e3(e,t.heightAt(e,-30)+.25,-30),c.push(new e3(e,t.heightAt(e,-30)+1,-30)),i.push({x:e,z:-30,r:.9,y0:0,y1:t.heightAt(e,-30)+.35})}[[-146,-26.5,.8],[-153,-26,2.2],[-128,-52,.4],[-170,-12,1.4],[-137,2,2.6]].forEach(([e,t,n])=>{let r=new T4;r.cyl(.34,.3,3,6967096,0,.3,0,0,0,Math.PI/2,12).cyl(.29,.29,3.02,0xc9a877,0,.3,0,0,0,Math.PI/2,12);for(let e=0;e<7;e++)r.ball(.16,5798452,-1.3+e*.42,.55,(l()-.5)*.2,[1.5,.4,1],7);let i=u(r,e,t,n);m(i,0,0,3,.5,.62),f(i,0,0,3,.5,.45)});{let t=new T4;for(let e=0;e<22;e++)t.box(2.2,.08,.42,e%3?0xa98a66:9860688,0,.45,-e*.46);for(let e=0;e<4;e++)for(let n of[-1,1])t.cyl(.1,.09,4.6,n3,n,-1.5,-e*3.1,0,0,0,8);let n=u(t,Z.x+14,Z.z+26,.55,Z.y+.12);m(n,0,-4.8,2.2,10,.5);let[r,a]=d(n,2.4,-7),s=new T4;_(s,0xc8433a);let c=s.mesh();c.position.set(r,Z.y-.12,a),c.rotation.y=.5,e.add(c),o.push([c,`bob`]),i.push({x:r,z:a,r:1.2,y0:5,y1:Z.y+.8})}{let e=new T4;for(let t=0;t<26;t++){let n=t%2?Z:m2,r=l()*6.28,i=n.r*(.55+l()*.32),a=.22+l()*.25,o=n.x+Math.cos(r)*i,s=n.z+Math.sin(r)*i;if(e.add(new cu(a,16,.25,5.9),5212732,o,n.y+.03,s,-Math.PI/2,l()*6,0),t%3==0)for(let t=0;t<8;t++)e.add(new uu(.045,.17,5),t%2?0xf2a8c4:0xf9dfe8,o+Math.cos(t*.785)*.07,n.y+.1,s+Math.sin(t*.785)*.07,Math.sin(t*.785)*.7,0,-Math.cos(t*.785)*.7)}for(let n=0;n<90;n++){let r=n%3?Z:m2,i=l()*6.28,a=r.r+.2+l()*1.4,o=r.x+Math.cos(i)*a,s=r.z+Math.sin(i)*a,c=t.heightAt(o,s);if(c>r.y+.7||r===Z&&s>Z.z+12)continue;let u=1+l()*.7;e.beam([o,c-.1,s],[o+(l()-.5)*.3,c+u,s+(l()-.5)*.3],.014,7179322,4),n%2&&e.cyl(.04,.04,.22,5979170,o,c+u*.92,s,0,0,0,6)}u(e,0,0,0,0)}{let e=new T4;for(let t=0;t<9;t++)for(let[n,r,i,a]of[[4.6,0,1.9,0],[4.6,0,-1.9,0],[3.9,2.2,0,Math.PI/2],[3.9,-2.2,0,Math.PI/2]])e.cyl(.15,.15,n+.5,t%2?9067832:8081712,r,.15+t*.27,i,0,a,Math.PI/2,9);e.prism(4,1.6,4.5,8081712,0,2.45,0,Math.PI/2);for(let t of[-1,1])e.push(0,3.3,t*1.2,0,t*.675).box(5.6,.14,3.2,6965033,0,0,0).box(5.7,.2,3.25,0xf4f8ff,0,.15,0).pop();e.box(1,1.8,.1,4993568,0,.95,2.08).box(.8,.7,.12,`glow`,1.4,1.5,2.06).box(.8,.7,.12,`glow`,-1.4,1.5,2.06).box(.5,1.6,.5,a3,1.5,4.1,-.7);let t=u(e,22,-183,.35);f(t,0,0,4.8,4.1,5),c.push(new e3(23.5,t.position.y+2,-179.6));let n=new T4;n.ball(.62,0xf6f9ff,0,.5,0,1,20).ball(.45,0xf6f9ff,0,1.28,0,1,18).ball(.32,0xf6f9ff,0,1.9,0,1,16).add(new uu(.05,.32,8),0xe87a28,0,1.9,.42,Math.PI/2);for(let e of[-1,1])n.ball(.04,1513242,e*.11,2,.28,1,6).beam([e*.35,1.4,0],[e*.95,1.75,.1],.025,n3);for(let e=0;e<5;e++)n.ball(.025,1513242,-.12+e*.06,1.78-Math.sin(e/4*3.14)*.05,.3,1,5);for(let e=0;e<3;e++)n.ball(.04,1513242,0,1.05+e*.2,.44-e*.01,1,6);n.add(new rp(.33,.075,8,20),0xc8332b,0,1.62,0,Math.PI/2).box(.13,.5,.06,0xc8332b,.2,1.4,.34).cyl(.4,.4,.04,2236966,0,2.15,0).cyl(.24,.22,.36,2236966,0,2.34,0),p(u(n,31,-177,-.3),0,0,.6,2)}[[128,-98],[156,-92],[140,-122],[170,-108],[112,-112]].forEach(([e,t],n)=>{let r=new T4,i=[];for(let e=0;e<6;e++)i.push({a:[(l()-.5)*.5,0,(l()-.5)*.5],b:[(l()-.5)*.5,.8+l()*1.3,(l()-.5)*.5],r:.42,r2:.12,c:0xa9693f});r.add(E4(i,.11,.2),null);let a=u(r,e,t,n);p(a,0,0,.6,2)});{let n=[0,1,2].map(e=>{let t=new Cf(1,3),n=t.attributes.position,r=new e3;for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t);let i=1+c2(r.x*1.4+e*9,r.y*1.4+r.z*1.7)*.42+c2(r.x*4+e,r.z*4+r.y*3)*.12;n.setXYZ(t,r.x*i,r.y*i*.72,r.z*i)}t.toNonIndexed().deleteAttribute(`uv`),t.computeVertexNormals();let i=new Float32Array(t.attributes.position.count*3).fill(1);return t.setAttribute(`color`,new lo(i,3)),t.deleteAttribute(`uv`),t}),r=[[],[],[]];for(let e=0;e<900&&r[0].length+r[1].length+r[2].length<170;e++){let n=l()*6.28,o=Math.sqrt(l())*250,s=Math.cos(n)*o,c=Math.sin(n)*o,u=t.heightAt(s,c);if(u<-.6||t.path(s,c)>.05||p2.some(e=>e.id!==`savanna`&&e.id!==`snow`&&e.id!==`forest`&&Math.hypot(e.x-s,e.z-c)<e.r*.8))continue;let d=t.rock(s,c)*.5+(u<1.5?.35:0)+t.dry(s,c)*.2+.04;if(l()>d)continue;let f=.35+l()**3*1.9;r[e%3].push([s,u-f*.22,c,f,l()*6]),i.push({x:s,z:c,r:f*.95,y0:u-1,y1:u+f*.5}),f>.6&&a.push({x:s,z:c,ry:0,hw:f*.75,hd:f*.75,y:u+f*.45,round:1})}let{paintMat:o}=w4(t);r.forEach((r,i)=>{let a=new fl(n[i],o,r.length),s=new gr,c=new J;r.forEach((e,n)=>{s.compose(new e3(e[0],e[1],e[2]),new bn().setFromAxisAngle(new e3(0,1,0),e[4]),new e3(e[3],e[3],e[3])),a.setMatrixAt(n,s),a.setColorAt(n,c.set(t.dry(e[0],e[2])>.5?0xb58a63:9473156))}),a.castShadow=a.receiveShadow=!0,e.add(a)})}function _(e,t){let n=new np(1,20,10,0,6.3,Math.PI/2,Math.PI/2);e.add(n,t,0,.5,0,0,0,0,[.72,.52,1.85]).add(new cu(1,24),0xa98a66,0,.3,0,-Math.PI/2,0,0,[.62,1.7,1]).add(new rp(1,.05,6,30),i3,0,.5,0,Math.PI/2,0,0,[.72,1.85,1]).box(1.2,.05,.3,t3,0,.42,.4).box(1.2,.05,.3,t3,0,.42,-.6).beam([-.5,.5,-.6],[1.1,.62,.9],.03,r3)}for(let[e,t]of[[3.2,26],[8,56],[-20,14],[24,13],[18,84],[-62,50],[78,34],[-92,70],[104,32]]){let n=new T4;n.cyl(.09,.06,2.7,2895924,0,1.35,0,0,0,0,8).cyl(.14,.14,.12,2895924,0,.06,0).ball(.17,`glow`,0,2.82,0,1,12).add(new uu(.24,.16,10),2895924,0,3.03,0);let r=u(n,e+1.6,t+1.2,0);p(r,0,0,.12),c.push(new e3(e+1.6,r.position.y+2.7,t+1.2))}return{boxes:r,circles:i,plats:a,spin:o,spots:s,course:h,lamps:c,glowMat:n,pen:g}}var s3=0xefe9de,c3=0xd8a08f,l3=2761504,u3=0xb98577,d3=0xd9ccae,f3=e=>[...e(1),...e(-1)],p3=Math.sin,m3=Math.cos;function h3(e,t=!1){let n=new mp({vertexColors:!0,roughness:.82});return n.onBeforeCompile=n=>{n.uniforms.uAt={value:new q(...e)},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float seed; uniform vec3 uAt; varying vec3 vP; varying vec3 vL; varying float vSeed;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vL = position; vP = position + uAt; vSeed = seed;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; varying vec3 vL; varying float vSeed;
float h3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ float white = smoothstep(0.52, 0.72, diffuseColor.g);
  float fine = n3(vP * vec3(90.0, 34.0, 90.0)), edge = (n3(vP * 22.0) - 0.5) * 0.035 + (fine - 0.5) * 0.03;
  ${t?`float blaze = abs(vL.x) - 0.030 - 0.035 * smoothstep(0.02, 0.12, vL.z) * (1.0 - smoothstep(0.2, 0.4, vL.z)) + (fract(vSeed * 3.7) - 0.4) * 0.03 + edge * 0.18; float dark = smoothstep(-0.006, 0.008, blaze) * (1.0 - smoothstep(0.31, 0.36, vL.z + edge * 0.4));`:`vec3 q = vP * vec3(1.7, 1.75, 1.75) + vSeed * vec3(17.3, 5.1, 29.7); float b = n3(q) * 0.72 + n3(q * 2.1 + 7.0) * 0.28 + edge; float dark = smoothstep(0.515, 0.54, b) * smoothstep(0.50, 0.62, vP.y + edge);`}
  ${t?`float eye = distance(vec3(abs(vL.x), vL.yz), vec3(0.122, 0.036, 0.137)); if (eye < 0.062) { white = 1.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.76, 0.68), smoothstep(0.026, 0.030, eye)); }`:``}
  vec3 hair = fract(vSeed * 1.37) > 0.72 ? vec3(0.24, 0.085, 0.03) : vec3(0.017, 0.014, 0.013);
  diffuseColor.rgb = mix(diffuseColor.rgb, hair, dark * white);
  ${t?`diffuseColor.rgb = mix(vec3(0.012, 0.007, 0.005), diffuseColor.rgb, smoothstep(0.024, 0.031, eye)); diffuseColor.rgb += 0.8 * (1.0 - smoothstep(0.004, 0.007, distance(vec3(abs(vL.x), vL.yz), vec3(0.137, 0.046, 0.143))));`:``}
  diffuseColor.rgb *= (0.86 + 0.28 * fine) * mix(0.72, 1.0, smoothstep(0.55, 1.0, vP.y)) * mix(vec3(0.86, 0.76, 0.60), vec3(1.0), smoothstep(0.08, 0.55, vP.y)); }`)},n.customProgramCacheKey=()=>t?`cowhead`:`cow`,n}function g3(){let e=E4([...f3(e=>[{a:[e*.13,1.16,-.7],b:[e*.11,1.17,.45],r:.205,r2:.2,c:s3},{a:[e*.13,.98,-.3],b:[e*.1,.99,.34],r:.325,r2:.29,c:s3,k:.16},{a:[e*.215,1.27,-.5],r:.085,c:s3,k:.1},{a:[e*.1,1.25,-.88],r:.07,c:s3,k:.09},{a:[e*.18,1.06,-.72],b:[e*.19,.78,-.62],r:.185,r2:.135,c:s3},{a:[e*.18,1.12,.47],b:[e*.165,.82,.52],r:.165,r2:.12,c:s3},{a:[e*.075,.67,-.36],r:.115,c:c3,k:.07},{a:[e*.075,.66,-.5],r:.115,c:c3,k:.07},{a:[e*.075,.56,-.34],b:[e*.08,.49,-.34],r:.022,r2:.017,c:u3,k:.03},{a:[e*.075,.55,-.51],b:[e*.08,.48,-.51],r:.022,r2:.017,c:u3,k:.03}]),{a:[0,1.31,.42],r:.1,c:s3,k:.14},{a:[0,.86,.6],r:.17,c:s3,k:.14},{a:[0,1.29,-.9],r:.05,c:s3,k:.08}],.036,.12),t=E4([{a:[0,-.02,-.1],b:[0,.25,.46],r:.225,r2:.112,c:s3},{a:[0,.1,-.06],b:[0,.27,.36],r:.14,r2:.09,c:s3},{a:[0,-.2,.02],b:[0,.1,.4],r:.075,r2:.05,c:s3,k:.12}],.032,.1),n=E4([{a:[0,.015,-.02],b:[0,0,.17],r:.118,r2:.112,c:s3},{a:[0,0,.17],b:[0,-.02,.4],r:.098,r2:.08,c:s3},{a:[0,-.1,.06],b:[0,-.085,.39],r:.072,r2:.055,c:s3,k:.06},{a:[0,.085,-.03],r:.062,c:s3,k:.05},...f3(e=>[{a:[e*.038,-.03,.455],r:.076,c:c3,k:.05},{a:[e*.03,-.095,.425],r:.052,c:c3,k:.04},{a:[e*.05,-.005,.525],r:.017,c:3809564,k:.006},{a:[e*.088,.045,.125],r:.042,c:s3,k:.03},{a:[e*.116,.036,.135],r:.024,c:525830,k:.004},{a:[e*.1,.035,-.02],b:[e*.2,.03,-.045],r:.03,r2:.047,c:s3,k:.03},{a:[e*.2,.03,-.045],b:[e*.305,.005,-.05],r:.047,r2:.02,c:s3,k:.03},{a:[e*.17,.008,-.005],b:[e*.25,-.004,-.018],r:.02,r2:.013,c:c3,k:.012},{a:[e*.068,.1,-.045],b:[e*.135,.145,-.04],r:.027,r2:.021,c:d3,k:.02},{a:[e*.135,.145,-.04],b:[e*.15,.215,.005],r:.021,r2:.007,c:d3,k:.01}])],.0175,.055),r=(e,t)=>f3(n=>[{a:[n*.021,e,t+.035],b:[n*.021,e+.035,t-.012],r:.03,r2:.036,c:l3,k:.008}]),i=E4([{a:[0,.02,0],b:[0,-.34,0],r:.112,r2:.058,c:s3},{a:[0,-.4,.006],r:.06,c:s3,k:.05}],.024,.05),a=E4([{a:[0,0,.004],b:[0,-.29,0],r:.05,r2:.039,c:s3},{a:[0,-.31,-.004],r:.048,c:s3,k:.03},...r(-.39,.01)],.019,.03),o=E4([{a:[0,.02,0],b:[0,-.14,.05],r:.145,r2:.115,c:s3},{a:[0,-.14,.05],b:[0,-.4,-.115],r:.105,r2:.05,c:s3},{a:[0,-.385,-.145],r:.036,c:s3,k:.05}],.026,.06),s=E4([{a:[0,0,0],b:[0,-.33,.035],r:.05,r2:.04,c:s3},{a:[0,-.35,.035],r:.049,c:s3,k:.03},...r(-.43,.05)],.019,.03),c=E4([{a:[0,0,0],b:[0,-.1,-.05],r:.034,r2:.028,c:s3},{a:[0,-.1,-.05],b:[0,-.6,-.06],r:.026,r2:.017,c:s3},{a:[0,-.62,-.06],b:[0,-.8,-.05],r:.04,r2:.018,c:l3,k:.03}],.015,.03),l=[0,1.14,.6],u=[.275,.5],d=e=>(e.graze||0)*1.62+p3(e.t*.9)*.02,f=[{geo:e,mat:h3([0,0,0]),pivot:[0,0,0]},{geo:t,mat:h3(l),pivot:l,rot:e=>[d(e),(e.look||0)*.4,0]},{geo:n,mat:h3([0,1.1,1],!0),pivot:l,rot:e=>{let t=d(e),n=e.graze||0;return[.62+n*.78+p3(e.t*4.5)*.025*n,p3(e.t*.37)*.3*(1-n),0,u[0]*m3(t)-u[1]*p3(t),u[0]*p3(t)+u[1]*m3(t)]}},{geo:c,mat:h3([0,1.27,-.95]),pivot:[0,1.27,-.945],rot:e=>[-.04,0,p3(e.t*1.7)*.1+Math.max(0,p3(e.t*.45))**6*p3(e.t*5)*.45]}];for(let[e,t,n]of[[1,1,0],[-1,1,Math.PI],[1,0,Math.PI*.55],[-1,0,Math.PI*1.55]]){let r=t?[e*.165,.83,.5]:[e*.185,.88,-.62],c=t?-.4:-.41,l=t?.004:-.115,u=e=>Math.min(1.2,(e.v||0)*1.6),d=e=>p3((e.ph||0)+n)*.3*u(e),p=e=>Math.max(0,-m3((e.ph||0)+n))*(t?.75:.55)*u(e);f.push({geo:t?i:o,mat:h3(r),pivot:r,rot:e=>[d(e),0,0]},{geo:t?a:s,mat:h3([r[0],r[1]+c,r[2]+l]),pivot:r,rot:e=>{let t=d(e);return[t+p(e),0,0,c*m3(t)-l*p3(t),c*p3(t)+l*m3(t)]}})}return f}var _3=q,v3=gr,y3=e=>Math.atan2(Math.sin(e),Math.cos(e)),b3=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),x3=class{constructor(e,t,n){this.list=[],this.parts=t.map(t=>{let r=t.mat||new mp({vertexColors:!0,roughness:.95});t.mat&&!t.geo.attributes.seed&&t.geo.setAttribute(`seed`,new il(new Float32Array(n),1));let i=new fl(t.geo,r,n);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,e.add(i),{...t,m:i}}),this.A=new v3,this.B=new v3,this.C=new v3,this.E=new Er(0,0,0,`YXZ`),this.Q=new bn,this.S=new _3,this.P=new _3}draw(e,t=130){let n=0;for(let r of this.list)if(!(Math.hypot(r.x-e.x,r.z-e.z)>t)){this.A.compose(this.P.set(r.x,r.y,r.z),this.Q.setFromEuler(this.E.set(r.pitch||0,r.ry,r.roll||0)),this.S.setScalar(r.s||1));for(let e of this.parts){let t=e.rot?e.rot(r):[0,0,0];this.B.makeRotationFromEuler(this.E.set(t[0],t[1],t[2])).setPosition(e.pivot[0],e.pivot[1]+(t[3]||0),e.pivot[2]+(t[4]||0)),this.C.multiplyMatrices(this.A,this.B),e.m.setMatrixAt(n,this.C),e.mat&&(e.geo.attributes.seed.array[n]=r.seed||0)}n++}for(let e of this.parts)e.m.count=n,e.m.visible=n>0,e.m.instanceMatrix.needsUpdate=!0,e.mat&&(e.geo.attributes.seed.needsUpdate=!0)}},S3=(e,t,n,r,i,a,o=.55)=>[[1,i,0],[-1,i,Math.PI],[1,a,Math.PI],[-1,a,0]].map(([a,s,c])=>({geo:s===i?e:t,pivot:[a*n,r,s],rot:e=>[Math.sin((e.ph||0)+c)*o*X((e.v||0)*.7,0,1.3),0,0]}));function C3(e,t,n,r,i){let a=s2(21),o={};{let t=0xe9e2d2,n=3879468,i=[];for(let e=0;e<46;e++){let n=1-(e+.5)/46*2,r=e*2.4,a=Math.sqrt(1-n*n);i.push({a:[Math.cos(r)*a*.21,.56+n*.18,Math.sin(r)*a*.36],r:.085+e%3*.012,c:e%4?t:0xdcd3bf,k:.03})}i.push({a:[0,.56,-.25],b:[0,.56,.25],r:.22,c:t});let s=E4(i,.032,.05),c=E4([{a:[0,0,0],b:[0,.02,.16],r:.085,r2:.055,c:n},{a:[0,.075,-.02],r:.085,c:t},{a:[.07,.03,0],b:[.17,0,0],r:.028,c:n,k:.02},{a:[-.07,.03,0],b:[-.17,0,0],r:.028,c:n,k:.02},{a:[.058,.035,.09],r:.014,c:0xf2d060,k:.004},{a:[-.058,.035,.09],r:.014,c:0xf2d060,k:.004}],.016,.03),l=E4([{a:[0,0,0],b:[0,-.36,0],r:.045,r2:.032,c:n}],.022);o.sheep=new x3(e,[{geo:s,pivot:[0,0,0]},{geo:c,pivot:[0,.68,.36],rot:e=>[(e.graze||0)*.95+Math.sin(e.t*9)*.03*(e.graze||0),e.look||0,0,-(e.graze||0)*.3]},...S3(l,l,.12,.4,.2,-.2)],9);for(let e=0;e<8;e++){let e,t;do e=128+(a()-.5)*60,t=68+a()*26;while(Math.hypot(e-m2.x,t-m2.z)<14||Math.abs(e-r.x)<r.hw+2&&Math.abs(t-r.z)<r.hd+2);o.sheep.list.push({x:e,z:t,y:0,ry:a()*6.28,v:0,t:a()*9,ph:0,s:.9+a()*.25,wait:a()*5,graze:1})}}o.cow=new x3(e,g3(),5),[[160,40,.44],[166,48,.58],[156,54,.62],[170,38,.12]].forEach(([e,t,n])=>o.cow.list.push({x:e,z:t,y:0,ry:a()*6,v:0,t:a()*9,ph:0,s:.98+a()*.12,wait:a()*6,graze:1,hx:e,hz:t,seed:n}));{let t=0xb9793f,n=0xf3ebdc,r=5911328,i=E4([{a:[0,.74,-.26],b:[0,.74,.24],r:.155,r2:.15,c:t},{a:[0,.64,-.16],b:[0,.63,.2],r:.125,c:n,k:.05},{a:[.1,.685,-.2],b:[.1,.69,.2],r:.066,c:r,k:.02},{a:[-.1,.685,-.2],b:[-.1,.69,.2],r:.066,c:r,k:.02},{a:[0,.8,.28],b:[0,1.08,.42],r:.1,r2:.06,c:t,k:.1},{a:[0,.78,-.4],r:.08,c:n,k:.05}],.032,.07),s=E4([{a:[0,0,0],b:[0,-.06,.17],r:.066,r2:.036,c:n},{a:[0,.035,.02],b:[0,0,.1],r:.05,c:t,k:.03},{a:[.045,.05,-.02],b:[.11,.13,-.05],r:.026,r2:.012,c:t,k:.02},{a:[-.045,.05,-.02],b:[-.11,.13,-.05],r:.026,r2:.012,c:t,k:.02},{a:[.03,.06,0],b:[.055,.2,-.03],r:.014,c:2760730,k:.01},{a:[.055,.2,-.03],b:[.025,.28,0],r:.012,r2:.006,c:2760730,k:.01},{a:[-.03,.06,0],b:[-.055,.2,-.03],r:.014,c:2760730,k:.01},{a:[-.055,.2,-.03],b:[-.025,.28,0],r:.012,r2:.006,c:2760730,k:.01},{a:[.052,.01,.055],r:.014,c:722952,k:.004},{a:[-.052,.01,.055],r:.014,c:722952,k:.004}],.014,.03),c=E4([{a:[0,0,0],b:[0,-.3,-.03],r:.055,r2:.026,c:t},{a:[0,-.3,-.03],b:[0,-.62,0],r:.022,r2:.017,c:n},{a:[0,-.63,.01],r:.026,c:1840402,k:.01}],.018,.03);o.buck=new x3(e,[{geo:i,pivot:[0,0,0]},{geo:s,pivot:[0,1.12,.45],rot:e=>[(e.graze||0)*.9,e.look||0,0,-(e.graze||0)*.62]},...S3(c,c,.085,.66,.2,-.24,.85)],10);for(let e=0;e<9;e++){let e=140+(a()-.5)*46,t=-112+(a()-.5)*40;o.buck.list.push({x:e,z:t,y:0,ry:a()*6,v:0,t:a()*9,ph:0,s:.92+a()*.2,wait:a()*6,graze:1,hx:e,hz:t})}}{let t=(e,t,n,r,i)=>({body:E4([{a:[0,.17,-.03],b:[0,.18,.05],r:.095,r2:.085,c:e},{a:[0,.22,-.11],b:[0,.29,-.17],r:.05,r2:.02,c:t},{a:[.075,.18,-.02],b:[.06,.18,-.1],r:.04,r2:.02,c:t,k:.02},{a:[-.075,.18,-.02],b:[-.06,.18,-.1],r:.04,r2:.02,c:t,k:.02}],.018,.05),head:E4([{a:[0,-.1,-.02],b:[0,.04,.02],r:.045,r2:.036,c:i||e},{a:[0,.035,.04],b:[0,.028,i?.1:.085],r:i?.016:.013,r2:i?.017:.004,c:n,k:.008},...r?[{a:[0,.075,-.01],b:[0,.07,.035],r:.015,c:r,k:.01},{a:[0,0,.055],r:.012,c:r,k:.008}]:[],{a:[.03,.045,.03],r:.007,c:526344,k:.002},{a:[-.03,.045,.03],r:.007,c:526344,k:.002}],.0095,.02)}),n=t(0xf1ead9,0xd6bd92,0xe8a030,0xd23a2c),r=E4([{a:[0,0,0],b:[0,-.1,0],r:.01,c:0xe8a030},{a:[0,-.105,0],b:[0,-.105,.035],r:.009,c:0xe8a030}],.007);o.hen=new x3(e,[{geo:n.body,pivot:[0,0,0]},{geo:n.head,pivot:[0,.31,.1],rot:e=>[(e.graze||0)*(.9+.6*Math.max(0,Math.sin(e.t*7))),0,0,-(e.graze||0)*.12]},{geo:r,pivot:[.035,.11,0],rot:e=>[Math.sin(e.ph)*.6*Math.min(1,e.v),0,0]},{geo:r,pivot:[-.035,.11,0],rot:e=>[-Math.sin(e.ph)*.6*Math.min(1,e.v),0,0]}],8);for(let e=0;e<7;e++){let e=122+(a()-.5)*12,t=32+(a()-.5)*10;o.hen.list.push({x:e,z:t,y:0,ry:a()*6,v:0,t:a()*9,ph:0,s:1.15+a()*.3,wait:a()*3,graze:1,hx:e,hz:t})}let i=t(0x9a8468,6179384,0xe0a22c,0,2059082);o.duck=new x3(e,[{geo:i.body,pivot:[0,-.1,0]},{geo:i.head,pivot:[0,.21,.1],rot:e=>[Math.sin(e.t*.7)>.93?1.1:0,Math.sin(e.t*.5)*.4,0]}],10);for(let e=0;e<9;e++){let t=e<6?Z:m2;o.duck.list.push({c:t,a:a()*6.28,R:t.r*(.3+a()*.35),x:0,z:0,y:t.y,ry:0,t:a()*20,s:e%3==2?.8:1.35,sp:.35+a()*.2,scare:0})}}let s=(t,n,r,i,a)=>{let o=new fl(n,r,t);r.side=2;let s={uT:{value:0}};return r.onBeforeCompile=e=>{e.uniforms.uT=s.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ float o = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z; float k = sin(uT * ${i} + float(gl_InstanceID) * 2.1); float a = k * ${a} * smoothstep(0.0, 0.02, abs(position.x)); float x = abs(position.x); transformed.y += sin(a) * x; transformed.x *= cos(a); }`)},o.frustumCulled=!1,e.add(o),{m:o,U:s,list:[]}},c=(e,t)=>{let n=e.attributes.position,r=new Float32Array(n.count*3),i=new J;for(let e=0;e<n.count;e++)i.set(t(n.getX(e),n.getY(e),n.getZ(e))).toArray(r,e*3);return e.setAttribute(`color`,new lo(r,3)),e};{let e=[],t=(...t)=>e.push(...t);for(let e of[-1,1])t(0,0,.12,e*.45,.02,.06,0,0,-.1),t(e*.45,.02,.06,e*.95,0,-.16,e*.4,0,-.1),t(0,0,-.1,e*.45,.02,.06,e*.4,0,-.1);t(-.06,.02,.1,.06,.02,.1,0,.02,.42,-.06,.02,.1,0,.02,-.42,.06,.02,.1);let n=new To;n.setAttribute(`position`,new po(e,3)),n.computeVertexNormals(),c(n,(e,t,n)=>Math.abs(e)>.8?3356220:n>.38?0xe8a030:0xf5f5f2),o.gull=s(12,n,new mp({vertexColors:!0,roughness:.9}),`5.0`,`0.42`);for(let e=0;e<12;e++)o.gull.list.push({cx:e<9?30+a()*60:-62,cz:e<9?200+a()*25:-115,R:10+a()*26,h:9+a()*12,a:a()*6,sp:(.18+a()*.12)*(a()<.5?-1:1),s:.75})}{let e=[];for(let t of[-1,1])for(let n of[[0,0,.02,t*.07,0,.07,t*.085,0,.01],[0,0,.02,t*.085,0,.01,0,0,-.01],[0,0,0,t*.06,0,-.01,t*.05,0,-.06],[0,0,0,t*.05,0,-.06,0,0,-.03]])e.push(...n);let t=new To;t.setAttribute(`position`,new po(e,3)),t.computeVertexNormals(),o.fly=s(26,t,new mp({roughness:.8,emissive:2236962}),`17.0`,`1.15`);let n=[0xf4a020,5218280,0xf4efe0,0xe86a97,0xf2d33c];for(let e=0;e<26;e++)o.fly.list.push({x:0,z:0,y:1,a:a()*6,t:a()*50,s:1.1+a()*.5,far:1}),o.fly.m.setColorAt(e,new J(n[e%5]))}let l=e=>Math.abs(e.x-r.x)<r.hw&&Math.abs(e.z-r.z)<r.hd;o.sheepIn=()=>{o.sheep.list.forEach((e,t)=>{e.x=r.x-5+t%4*3.2,e.z=r.z-3+Math.floor(t/4)*5,e.inside=!0}),o.penned=8},o.sheepOut=()=>{for(let e of o.sheep.list)e.x=r.x+(Math.random()-.5)*22,e.z=r.gate.z+9+Math.random()*10,e.goal=null,e.inside=!1;o.penned=0},o.penned=0,o.bark=0;let u=new v3,d=new bn,f=new Er(0,0,0,`YXZ`),p=new _3,m=new _3;return o.update=(e,n,s,c,h)=>{o.bark=Math.max(0,o.bark-e);let g=n[0],_=(i,{fear:s,run:u,walk:d,home:f,wall:p,herd:m})=>{i.t+=e;let _=0,v=i.ry,y=1e9,b=0,x=0;for(let e of n){let t=Math.hypot(e.x-i.x,e.z-i.z)/(e===g?1:.55);t<y&&(y=t,b=e.x,x=e.z)}let S=s*(o.bark>0?1.8:1),C=m&&l(i);if(y<S&&!(C&&y>2.5)){let t=Math.atan2(i.x-b,i.z-x);if(v=t,m){let e=Math.sin(t),n=Math.cos(t);for(let t of m)if(t!==i){let r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a);if(o<9&&o>.01){let t=o<1.1?-1.2:.16;e+=r/o*t,n+=a/o*t}}if(!C){let t=Math.abs(i.x-r.gate.x)<1.5?r.z:r.gate.z+1.6,a=r.gate.x-i.x,o=t-i.z,s=Math.hypot(a,o)||1,c=(e*a+n*o)/s;if(i.z>r.gate.z-.5&&s<45){let t=1.5*X(c+.75,0,1)*(s<10?1.6:1);e+=a/s*t,n+=o/s*t}}v=Math.atan2(e,n)}_=u*d2(1.1,.55,X(y/S,0,1)),i.wait=1+a()*3,i.graze=b3(i.graze,0,9,e),i.goal=null}else{if(i.wait-=e,i.wait<0){if(i.wait=3+a()*7,a()<.55){let e=i.hx??i.x,t=i.hz??i.z,n=a()*6.28,o=C?3:f;i.goal=C?[r.x+(a()-.5)*r.hw*1.5,r.z+(a()-.3)*r.hd*1.2]:[e+Math.cos(n)*o*a(),t+Math.sin(n)*o*a()]}else i.goal=null}if(i.goal){let e=i.goal[0]-i.x,t=i.goal[1]-i.z;Math.hypot(e,t)<.7?i.goal=null:(v=Math.atan2(e,t),_=d)}i.graze=b3(i.graze,_?0:c>.7?.1:1,2,e)}if(i.v=b3(i.v,_,5,e),i.ry+=y3(v-i.ry)*Math.min(1,e*(_>d?6:2.4)),i.ph+=i.v*e*(4.4/(i.s||1))*(i.v>4?.62:1),i.v>.03){let n=i.x,a=i.z;i.x+=Math.sin(i.ry)*i.v*e,i.z+=Math.cos(i.ry)*i.v*e;let o=t.heightAt(i.x,i.z);(o<t.waterAt(i.x,i.z)+.15||t.slopeAt(i.x,i.z)>.85)&&(i.x=n,i.z=a,i.ry+=2.2,i.goal=null),h(i,.4*(i.s||1),o),m&&(l(i)&&i.z<r.gate.z-.7&&(i.inside=!0),i.inside&&(i.x=X(i.x,r.x-r.hw+.5,r.x+r.hw-.5),i.z=X(i.z,r.z-r.hd+.5,r.gate.z-.6)))}i.y=t.heightAt(i.x,i.z)+(i.v>4?Math.abs(Math.sin(i.ph*.5))*.35:0);let w=.4;i.pitch=Math.atan2(t.heightAt(i.x-Math.sin(i.ry)*w,i.z-Math.cos(i.ry)*w)-t.heightAt(i.x+Math.sin(i.ry)*w,i.z+Math.cos(i.ry)*w),2*w)},v=(e,t,n)=>Math.hypot(s.x-e,s.z-t)<n;if(v(125,60,170)){let t=o.sheep.list;for(let e of t)_(e,{fear:6.5,run:4.4,walk:.6,home:8,herd:t});for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let r=t[n].x-t[e].x,i=t[n].z-t[e].z,a=Math.hypot(r,i);if(a<.75&&a>.001){let o=(.75-a)/a/2;t[e].x-=r*o,t[e].z-=i*o,t[n].x+=r*o,t[n].z+=i*o}}o.penned=t.filter(l).length;for(let e of o.cow.list)_(e,{fear:1.8,run:1.3,walk:.45,home:7});for(let e of o.hen.list)_(e,{fear:2.6,run:2.7,walk:.35,home:5});Math.random()<e*.12&&i.baa(X(1-Math.hypot(s.x-125,s.z-65)/60,0,1))}if(v(140,-112,170))for(let e of o.buck.list)_(e,{fear:12,run:9.5,walk:.8,home:16});for(let t of o.duck.list){t.t+=e;let r=0;for(let e of n)Math.hypot(e.x-t.x,e.z-t.z)<4.5&&(r=1);t.scare=b3(t.scare,r,2,e),t.a+=e*t.sp*(1+t.scare*5)/t.R*1.6;let i=t.R*(1+.15*Math.sin(t.t*.2)),a=t.c.x+Math.cos(t.a)*i,o=t.c.z+Math.sin(t.a)*i;t.ry=-t.a,t.x=a,t.z=o,t.y=t.c.y+.02+Math.sin(t.t*2)*.012}for(let e of[o.sheep,o.cow,o.buck,o.hen,o.duck])e.draw(s,e===o.hen||e===o.duck?70:150);let y=c<.6;o.gull.U.uT.value+=e,o.gull.list.forEach((t,n)=>{t.a+=t.sp*e,m.set(t.cx+Math.cos(t.a)*t.R,t.h+Math.sin(t.a*2.3)*1.5,t.cz+Math.sin(t.a)*t.R),f.set(0,-t.a+(t.sp>0?0:Math.PI),t.sp>0?.3:-.3),u.compose(m,d.setFromEuler(f),p.setScalar(y?t.s:0)),o.gull.m.setMatrixAt(n,u)}),o.gull.m.instanceMatrix.needsUpdate=!0,o.fly.U.uT.value+=e,o.fly.list.forEach((r,i)=>{if(r.t+=e,Math.hypot(r.x-s.x,r.z-s.z)>24){let e=a()*6.28,n=6+a()*16;r.x=s.x+Math.cos(e)*n,r.z=s.z+Math.sin(e)*n,r.ok=t.flowers(r.x,r.z)>.12&&t.heightAt(r.x,r.z)>1}let c=.9;for(let e of n)Math.hypot(e.x-r.x,e.z-r.z)<1.8&&(r.a=Math.atan2(r.x-e.x,r.z-e.z),c=3,r.up=1);r.up=b3(r.up||0,0,.7,e),r.a+=Math.sin(r.t*1.7+i)*e*2.4,r.x+=Math.sin(r.a)*c*e,r.z+=Math.cos(r.a)*c*e,r.y=t.heightAt(r.x,r.z)+.65+Math.sin(r.t*2.3)*.25+r.up*.9,u.compose(m.set(r.x,r.y,r.z),d.setFromEuler(f.set(-.3,r.a,0)),p.setScalar(y&&r.ok?r.s:0)),o.fly.m.setMatrixAt(i,u)}),o.fly.m.instanceMatrix.needsUpdate=!0},o}var w3=8,T3=(e,t)=>e*4096+t;function E3(e,t,n){let r=new Map,i=(e,t)=>{for(let n=Math.floor((e.x-t)/w3);n<=Math.floor((e.x+t)/w3);n++)for(let i=Math.floor((e.z-t)/w3);i<=Math.floor((e.z+t)/w3);i++){let t=T3(n+99,i+99),a=r.get(t);a||r.set(t,a={circles:[],boxes:[],plats:[]}),a[e.kind].push(e)}};for(let e of[...n,...t.circles])e.kind=`circles`,i(e,e.r+1);for(let[e,n]of[[`boxes`,t.boxes],[`plats`,t.plats]])for(let t of n)t.kind=e,t.c=Math.cos(t.ry),t.s=Math.sin(t.ry),i(t,Math.hypot(t.hw,t.hd)+1);let a={circles:[],boxes:[],plats:[]},o=(e,t)=>r.get(T3(Math.floor(e/w3)+99,Math.floor(t/w3)+99))||a,s=(e,t,n)=>{let r=t-e.x,i=n-e.z;return[r*e.c-i*e.s,r*e.s+i*e.c]},c=(t,n,r=1e9,i=.42)=>{let a=e.heightAt(t,n);for(let e of o(t,n).plats){let[o,c]=s(e,t,n);if(e.round?Math.hypot(o,c)>e.hw:Math.abs(o)>e.hw||Math.abs(c)>e.hd)continue;let l=e.f?e.f(o,c):e.y;l<=r+i&&l>a&&(a=l)}return a},l=(e,t,n,r=.5)=>{let i=!1,a=o(e.x,e.z);for(let o of a.circles){if(o.y1<n+.22||o.y0>n+r)continue;let a=e.x-o.x,s=e.z-o.z,c=Math.hypot(a,s),l=o.r+t;if(c<l){let t=c>1e-4?(l-c)/c:1;e.x+=a*t,e.z+=s*t,i=!0}}for(let o of a.boxes){if(o.y1<n+.22||o.y0>n+r)continue;let[a,c]=s(o,e.x,e.z),l=o.hw+t-Math.abs(a),u=o.hd+t-Math.abs(c);l<=0||u<=0||(l<u?a+=Math.sign(a||1)*l:c+=Math.sign(c||1)*u,e.x=o.x+a*o.c+c*o.s,e.z=o.z-a*o.s+c*o.c,i=!0)}return i},u=(e,t,n,r=.25)=>{for(let i of o(e,n).boxes){if(t>i.y1+r||t<i.y0)continue;let[a,o]=s(i,e,n);if(Math.abs(a)<i.hw+r&&Math.abs(o)<i.hd+r)return!0}return!1},d=(e,t)=>{for(let n=2;n<=14;n++){let r=n/14,i=e.x+(t.x-e.x)*r,a=e.y+(t.y-e.y)*r,o=e.z+(t.z-e.z)*r;if(u(i,a,o))return Math.max(.22,(n-1.4)/14)}return 1},f=(t,n)=>{let r=e.waterAt(t,n),i=e.heightAt(t,n);for(let e of o(t,n).plats){let[r,i]=s(e,t,n);if(Math.abs(r)<e.hw&&Math.abs(i)<e.hd)return`wood`}return i<r+.04?`water`:e.snow(t,n)>.4?`snow`:e.sand(t,n)>.45?`sand`:e.path(t,n)>.35?`path`:`grass`},p=e=>{e.kind=`plats`,e.c=Math.cos(e.ry),e.s=Math.sin(e.ry),i(e,Math.hypot(e.hw,e.hd)+1)},m=e=>{e.kind=`circles`,i(e,e.r+1)},h=(e,t,n)=>o(e,t).plats.some(r=>r.bounce&&Math.hypot(e-r.x,t-r.z)<r.hw&&Math.abs(r.y-n)<.15),g=new Uint8Array(9e4),_=(t,n)=>{let r=t*2-300,i=n*2-300;return Math.max(e.heightAt(r,i),e.waterAt(r,i)-.2)},v=[[150,160]];for(g[48150]=1;v.length;){let[e,t]=v.pop(),n=_(e,t);for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=e+r,o=t+i;a<0||o<0||a>=300||o>=300||g[o*300+a]||Math.hypot(a*2-300,o*2-300)>292||Math.abs(_(a,o)-n)<1.6&&(g[o*300+a]=1,v.push([a,o]))}}return{ground:c,resolve:l,sight:d,surface:f,addPlat:p,addCircle:m,bouncy:h,reach:(e,t)=>{let n=Math.floor((e+300)/2),r=Math.floor((t+300)/2);for(let e of[0,1])for(let t of[0,1])if(!g[(r+t)*300+n+e])return!1;return!0},depth:(t,n)=>X(e.waterAt(t,n)-e.heightAt(t,n),0,99)}}var e6=420,t6={dot:0,heart:1,star:2,puff:3,drop:4,note:5,zzz:6,ring:7};function n6(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=t.strokeStyle=`#fff`,t.lineCap=t.lineJoin=`round`;let n=(e,n)=>{t.save(),t.translate(e%4*128+64,Math.floor(e/4)*128+64),n(),t.restore()},r=(e,n)=>{let r=t.createRadialGradient(0,0,0,0,0,e);r.addColorStop(0,`rgba(255,255,255,${n})`),r.addColorStop(.45,`rgba(255,255,255,${n*.55})`),r.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=r,t.fillRect(-64,-64,128,128)};n(0,()=>r(56,1)),n(1,()=>{t.beginPath(),t.moveTo(0,40),t.bezierCurveTo(-70,-8,-38,-52,0,-20),t.bezierCurveTo(38,-52,70,-8,0,40),t.fill()}),n(2,()=>{t.beginPath();for(let e=0;e<8;e++){let n=e*Math.PI/4,r=e%2?11:52;t.lineTo(Math.sin(n)*r,-Math.cos(n)*r)}t.fill()}),n(3,()=>{for(let[e,n,r]of[[-14,8,34],[16,6,36],[0,-14,34]]){t.save(),t.translate(e,n);let i=t.createRadialGradient(0,0,0,0,0,r);i.addColorStop(0,`rgba(255,255,255,.7)`),i.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=i,t.beginPath(),t.arc(0,0,r,0,7),t.fill(),t.restore()}}),n(4,()=>{t.beginPath(),t.arc(0,12,22,0,7),t.fill(),t.beginPath(),t.moveTo(-19,2),t.lineTo(0,-44),t.lineTo(19,2),t.fill()}),n(5,()=>{t.beginPath(),t.ellipse(-14,28,18,13,-.4,0,7),t.fill(),t.lineWidth=8,t.beginPath(),t.moveTo(1,26),t.lineTo(1,-40),t.quadraticCurveTo(30,-30,26,-4),t.stroke()}),n(6,()=>{t.lineWidth=11,t.beginPath(),t.moveTo(-24,-28),t.lineTo(24,-28),t.lineTo(-24,28),t.lineTo(24,28),t.stroke()}),n(7,()=>{t.lineWidth=6,t.beginPath(),t.arc(0,0,46,0,7),t.stroke()});let i=new nu(e);return i.flipY=!1,i}function r6(e){let t=new To,n=new Float32Array(e6*3),r=new Float32Array(e6*4),i=new Float32Array(e6*2),a=[];for(let e=0;e<e6;e++)a.push({life:0});for(let[e,a,o]of[[`position`,n,3],[`aCol`,r,4],[`aInf`,i,2]])t.setAttribute(e,new lo(a,o).setUsage(Ct));let o=new fp({transparent:!0,depthWrite:!1,uniforms:{t:{value:n6()},h:{value:600}},vertexShader:`attribute vec4 aCol; attribute vec2 aInf; uniform float h; varying vec4 c; varying float k; void main(){ c = aCol; k = aInf.y; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(aInf.x * h / max(-p.z, 0.1), h * 0.3); if (aCol.a <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`uniform sampler2D t; varying vec4 c; varying float k; void main(){ float i = floor(k + 0.5); vec2 u = (gl_PointCoord + vec2(mod(i, 4.0), floor(i / 4.0))) / vec2(4.0, 2.0); float a = texture2D(t, u).a * c.a; if (a < 0.01) discard; gl_FragColor = vec4(c.rgb, a);
#include <colorspace_fragment>
}`}),s=new El(t,o);s.frustumCulled=!1,s.renderOrder=5,e.add(s);let c=0,l=new J,u={mat:o,add(e,t,n,r,i={}){let o=a[c=(c+1)%e6];return Object.assign(o,{kind:t6[e],x:t,y:n,z:r,vx:0,vy:0,vz:0,g:0,drag:0,size:.1,grow:0,a:1,life:1,sway:0},i),o.max=o.life,l.set(i.color??0xffffff),o.r=l.r,o.gg=l.g,o.b=l.b,o},burst(e,t,n,r,i,a={}){let o=a.speed??1;for(let s=0;s<i;s++){let i=Math.random()*6.283,c=Math.random();u.add(e,t+Math.cos(i)*(a.r||0)*c,n,r+Math.sin(i)*(a.r||0)*c,{...a,color:Array.isArray(a.color)?a.color[s%a.color.length]:a.color,vx:Math.cos(i)*o*(.3+c),vy:(a.up??1)*(.6+Math.random()*.7),vz:Math.sin(i)*o*(.3+c),life:(a.life||1)*(.7+Math.random()*.6),size:(a.size||.1)*(.7+Math.random()*.6)})}},update(e){for(let t=0;t<e6;t++){let o=a[t];if(o.life<=0){r[t*4+3]=0;continue}o.life-=e;let s=Math.exp(-o.drag*e);o.vx*=s,o.vz*=s,o.vy=o.vy*s-o.g*e,o.x+=(o.vx+Math.sin(o.life*5+t)*o.sway)*e,o.y+=o.vy*e,o.z+=o.vz*e,o.floor!==void 0&&o.y<o.floor&&(o.life=0);let c=Math.max(0,o.life/o.max);n[t*3]=o.x,n[t*3+1]=o.y,n[t*3+2]=o.z,r[t*4]=o.r,r[t*4+1]=o.gg,r[t*4+2]=o.b,r[t*4+3]=o.a*Math.min(1,c*3)*Math.min(1,(1-c)*9+.15),i[t*2]=o.size*(1+o.grow*(1-c)),i[t*2+1]=o.kind}t.attributes.position.needsUpdate=t.attributes.aCol.needsUpdate=t.attributes.aInf.needsUpdate=!0}};return u}function i6(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.fillStyle=`#fff`,n.beginPath(),n.ellipse(32,42,13,11,0,0,7),n.fill();for(let[e,t]of[[14,28],[25,16],[39,16],[50,28]])n.beginPath(),n.ellipse(e,t,6,8,0,0,7),n.fill();let r=new Tf(1,1).rotateX(-Math.PI/2),i=new tc({map:new nu(t),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),a=new fl(r,i,260),o=new il(new Float32Array(260),1),s=new J;r.setAttribute(`aA`,o),i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aA; varying float vA;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vA = aA;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vA;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.a *= vA;`)},a.setColorAt(0,s),a.frustumCulled=!1,a.count=0,e.add(a);let c=new gr,l=new bn,u=new bn,d=new q(0,1,0),f=new q,p=new q,m=0;return(e,t,n,r,i,h,g=4997683,_=.42)=>{o.array[m]=_,o.needsUpdate=!0,a.setColorAt(m,s.set(g)),a.instanceColor.needsUpdate=!0,l.setFromUnitVectors(d,h),u.setFromAxisAngle(d,r+Math.PI),c.compose(f.set(e,t+.012,n),l.multiply(u),p.setScalar(i)),a.setMatrixAt(m,c),m=(m+1)%260,a.count=Math.max(a.count,m),m===0&&(a.count=260),a.instanceMatrix.needsUpdate=!0}}function a6(e,t,n,r,i){let a=s2(77),o=[],s={beach:[r.pier.x,r.pier.z,1.4],farm:[124.8,22.7,t.heightAt(124.8,22.7)+1.8],park:[-105,104,t.heightAt(-105,104)+1.4],forest:[-128,-52,t.heightAt(-128,-52)+.65]};for(let e of p2)for(let r=0;r<5;r++){let i=`${e.id}${r}`;if(r===0&&s[e.id]){let[t,n,r]=s[e.id];o.push({id:i,place:e.id,x:t,y:r,z:n,buried:!1});continue}let c,l,u,d=0;do{let n=a()*6.283,r=7+a()*(e.r*.86-7);c=e.x+Math.cos(n)*r,l=e.z+Math.sin(n)*r,u=t.heightAt(c,l)}while(++d<400&&(u<t.waterAt(c,l)+.45||t.slopeAt(c,l)>.55||!n.reach(c,l)||n.resolve({x:c,z:l},1.1,u,2)||Math.hypot(c,l-3)<11||o.some(e=>Math.hypot(e.x-c,e.z-l)<9)));o.push({id:i,place:e.id,x:c,y:u,z:l,buried:r>2})}for(let e of o)e.got=i.includes(e.id);let c=new fl(E4([{a:[-.13,0,0],b:[.13,0,0],r:.045,c:0xf5b81f},...[[-1,1],[-1,-1],[1,1],[1,-1]].map(([e,t])=>({a:[e*.17,t*.05,0],r:.066,c:0xf5b81f}))],.02,.035),new mp({vertexColors:!0,roughness:.28,metalness:.15,emissive:0xc07a08,emissiveIntensity:.55}),o.length);c.frustumCulled=!1,c.castShadow=!0;let l=new np(.42,14,7,0,6.3,0,Math.PI/2),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=.86+a()*.28;u.setXYZ(e,u.getX(e)*t,u.getY(e)*.42*t,u.getZ(e)*t)}l.computeVertexNormals();let d=new fl(l,new mp({color:8017462,roughness:1}),o.length);d.frustumCulled=!1,d.receiveShadow=!0,e.add(c,d);let f=new gr,p=new bn,m=new Er,h=new q,g=new q,_=0;return{list:o,left:e=>o.filter(t=>!t.got&&(!e||t.place===e)),update(e,t,n){_+=e;let r=0,i=0;for(let a of o)a.got||Math.hypot(a.x-t.x,a.z-t.z)>120||(a.buried?d.setMatrixAt(i++,f.compose(g.set(a.x,a.y-.02,a.z),p.identity(),h.setScalar(1))):(c.setMatrixAt(r++,f.compose(g.set(a.x,a.y+.62+Math.sin(_*2+a.x)*.07,a.z),p.setFromEuler(m.set(.35,_*1.6+a.z,.5)),h.setScalar(1.25))),Math.random()<e*1.6&&n.add(`star`,a.x+(Math.random()-.5)*.7,a.y+.4+Math.random()*.6,a.z+(Math.random()-.5)*.7,{size:.1,life:.8,vy:.2,color:0xffe08a})));c.count=r,d.count=i,c.instanceMatrix.needsUpdate=d.instanceMatrix.needsUpdate=!0}}}var o6=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},s6=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],c6=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],l6=e=>o6(-.24,-.32,e.z)*o6(.12,.17,e.y),u6=e=>o6(.125,.165,Math.abs(e.x))*o6(.55,.6,e.y),d6=e=>o6(1,1.14,e.z)*o6(.3,.42,e.y),f6=e=>o6(1.24,1.36,e.z)*o6(.25,.3,e.y),p6=(e,t=-.35,n=.2)=>1-o6(t-n,t+n,e.y),m6=e=>1-o6(-.12,.02,e.y+(e.z>.1&&e.z<.7?0:.05)),h6=e=>o6(.8,.98,e.z)*(1-o6(.12,.3,e.y))*(1-o6(.06,.13,Math.abs(e.x))),g6=e=>o6(1,1.1,e.z)*(1-o6(.36,.46,e.y))*o6(.1,.2,e.y),_6=(e,t=.03)=>o6(1.12,1.22,e.z)*o6(.5,.56,e.y)*(1-o6(t,t+.03,Math.abs(e.x))),v6=(e,t)=>Math.sin(e.x*t*1.7+1.3)*Math.sin(e.y*t+.7)*Math.sin(e.z*t*1.1+2.1),y6=(e,t,n)=>r=>{let i=s6(c6(e),c6(t),.55*o6(.12,.34,r.y)*(1-d6(r)));return i=s6(i,c6(n),.7*Math.max(m6(r)*.8,g6(r),h6(r)*.7,p6(r,-.4)*.35)),i=s6(i,c6(t),.65*u6(r))},b6=[0xc8332b,3110080,3116874,0xe86a97,9263042,0xf0b429,1907999,0xf2f2ee],x6={honey:{label:`Golden mix`,icon:`🐕`,size:.5,voice:1.1,fur:.03,shape:{girth:1.08,head:1.1,neck:.93,leg:.94},collar:1907999,eye:7028502,texture:!0},golden:{label:`Golden retriever`,icon:`🦮`,size:.53,voice:.95,fur:.062,feather:1,eye:4860432,shape:{leg:.94,girth:1.14,neck:.8,snout:.88,snoutW:1.2,head:1.06,ear:`drop`,tail:`low`},coat:e=>s6(y6(0xc98d47,0xa9672a,0xe9cf9f)(e),c6(0xe2bd84),.55*l6(e))},yellowlab:{label:`Yellow lab`,icon:`🐕`,size:.52,voice:.92,fur:.026,eye:4860432,shape:{leg:.92,girth:1.2,neck:.78,snout:.86,snoutW:1.24,head:1.07,ear:`drop`,tail:`low`},coat:y6(0xdcc08c,0xc49c5e,0xf0e4c8)},cocoa:{label:`Chocolate lab`,icon:`🐶`,size:.52,voice:.92,fur:.026,collar:0xc8332b,eye:8016416,shape:{leg:.92,girth:1.2,neck:.78,snout:.86,snoutW:1.24,head:1.07,ear:`drop`,tail:`low`},coat:y6(5912614,4466712,7162163)},blacklab:{label:`Black lab`,icon:`🐕‍🦺`,size:.52,voice:.9,fur:.026,eye:4860432,shape:{leg:.92,girth:1.2,neck:.78,snout:.86,snoutW:1.24,head:1.07,ear:`drop`,tail:`low`},coat:y6(2500138,1710622,3158070)},snowy:{label:`Samoyed`,icon:`🐩`,size:.48,voice:1.15,fur:.08,ruff:1,feather:.7,eye:2759182,collar:3110080,shape:{leg:.86,girth:1.12,neck:.72,snout:.76,snoutW:1.12,head:1.04,ear:`erect`,earS:.6,tail:`curl`},coat:e=>s6(c6(0xf4f0e6),c6(0xe6d9c0),.5*u6(e)+.25*o6(.15,.35,e.y))},husky:{label:`Husky`,icon:`🐺`,size:.5,voice:.85,fur:.062,ruff:.6,eye:6266832,shape:{leg:.94,girth:1.08,neck:.8,snout:.88,snoutW:1.05,head:1.02,ear:`erect`,earS:.62,tail:`curl`},coat:e=>{let t=c6(0xf1f0ec),n=c6(6054507),r=c6(3422271),i=s6(t,n,o6(-.02,.12,e.y+v6(e,9)*.03));if(i=s6(i,r,.65*o6(.18,.33,e.y)),i=s6(i,t,p6(e,-.2,.12)),i=s6(i,t,Math.max(h6(e),g6(e))),e.z>.98&&e.y>.2){let n=Math.abs(e.x),a=o6(1.04,1.16,e.z),o=s6(r,t,Math.max(o6(1.2,1.3,e.z)*(1-o6(.62,.68,e.y)),1-o6(.46,.56,e.y)));o=s6(o,r,.85*o6(.62,.68,e.y)*(1-_6(e,.012))),o=s6(o,t,.9*Math.exp(-(((n-.075)/.028)**2+((e.y-.655)/.022)**2))*o6(1.15,1.2,e.z)),o=s6(o,r,.75*(1-o6(0,.03,n))*o6(1.28,1.36,e.z)*o6(.5,.56,e.y)),i=s6(i,o,a)}return i=s6(i,r,.9*u6(e)),s6(i,e.y>.55?r:n,.8*l6(e))}},dalmatian:{label:`Dalmatian`,icon:`🐕`,size:.54,voice:.95,fur:.014,spots:1,eye:4860432,shape:{neck:.92,girth:1.03,snout:.95,snoutW:1.1,ear:`drop`,tail:`low`},coat:e=>s6(c6(0xf6f4ef),c6(1841949),.95*u6(e))},corgi:{label:`Corgi`,icon:`🐶`,size:.44,voice:1.25,fur:.042,ruff:.4,eye:3940878,shape:{leg:.46,girth:1.12,body:1.04,neck:.7,snout:.8,snoutW:1,head:1.12,ear:`erect`,earS:.86,tail:`stub`},coat:e=>{let t=c6(0xf6f1e6),n=s6(c6(0xc98440),c6(0xa9632a),.45*o6(.15,.34,e.y));return n=s6(n,t,Math.max(m6(e),p6(e,-.42,.1),h6(e),g6(e))),n=s6(n,t,o6(.86,.95,e.z)*(1-o6(1,1.1,e.z))*(1-o6(.3,.42,e.y))*.95),s6(n,t,Math.max(_6(e,.02),o6(1.27,1.36,e.z)*(1-o6(.52,.58,e.y))))}},shepherd:{label:`German shepherd`,icon:`🐕‍🦺`,size:.55,voice:.8,fur:.05,ruff:.5,feather:.4,eye:4860432,shape:{leg:.95,girth:1.1,neck:.86,snout:.98,snoutW:1.08,ear:`erect`,earS:.84,tail:`low`},coat:e=>{let t=c6(0xa8763f),n=c6(2169366),r=s6(t,c6(0xc49a63),.5*Math.max(m6(e),p6(e,-.4))),i=o6(.02,.14,e.y+v6(e,8)*.04)*(1-o6(.78,.95,e.z))*(1-.4*l6(e));return r=s6(r,n,.93*i),r=s6(r,n,.6*o6(.8,.95,e.z)*(1-o6(1,1.12,e.z))*o6(.4,.6,e.y)),r=s6(r,n,.9*f6(e)),s6(r,n,.6*u6(e)+.35*l6(e)*o6(.4,.6,e.y))}},beagle:{label:`Beagle`,icon:`🐶`,size:.4,voice:1,fur:.02,eye:4860432,shape:{leg:.78,girth:1.14,neck:.8,snout:.88,snoutW:1.14,head:1.12,ear:`drop`,earS:1.3,tail:`up`},coat:e=>{let t=c6(0xf4efe4),n=c6(0xa5672f),r=c6(2826523),i=s6(t,n,o6(0,.06,e.y+v6(e,7)*.05));return i=s6(i,r,.95*o6(.12,.18,e.y+v6(e,6)*.05)*(1-o6(.72,.82,e.z))*(1-l6(e))),i=s6(i,t,p6(e,-.12,.08)),i=s6(i,n,d6(e)*.95),i=s6(i,t,Math.max(h6(e),g6(e),_6(e,.012),o6(1.29,1.36,e.z))),i=s6(i,c6(9064998),u6(e)),s6(i,t,l6(e)*o6(.45,.55,e.y))}},dane:{label:`Great Dane`,icon:`🐕`,size:.72,voice:.62,fur:.012,eye:4860432,shape:{leg:1.08,girth:1.02,neck:1,snout:1,snoutW:1.28,head:.94,ear:`drop`,tail:`low`},coat:y6(7830918,6120300,9278363)},tiny:{label:`Chihuahua`,icon:`🐕`,size:.26,voice:1.7,fur:.02,eye:2364426,eyeS:1.12,shape:{leg:.85,body:.88,girth:1,neck:.78,snout:.6,snoutW:.92,head:1.34,ear:`erect`,earS:.95,tail:`up`},coat:y6(0xcfa06a,0xb98550,0xf0e0c4)}},S6=(e,t,n={})=>({...x6[e],label:`Puppy`,pup:!0,hidden:!0,size:t,voice:1.75,eyeS:1.18,shape:{...x6[e].shape,head:1.42,snout:.62,snoutW:1.02,leg:(x6[e].shape.leg||1)*.74,neck:.62,body:.82,girth:1.12,...n}});Object.assign(x6,{pupHoney:S6(`honey`,.27),pupHusky:S6(`husky`,.27),pupLab:S6(`blacklab`,.27),pupDal:S6(`dalmatian`,.27),pupCorgi:S6(`corgi`,.28,{leg:.46})});var C6=[{name:`Honey`,breed:`honey`},{name:`Cocoa`,breed:`cocoa`},{name:`Snowy`,breed:`snowy`}],w6=q,T6=bn,E6=new w6(1,0,0),eb=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},tb=`./`,nb=new w6(.088,.592,1.283),rb=null;async function ib(){if(rb)return rb;let e=new dm,[t,n,r]=await Promise.all([fetch(`${tb}dog/dog.json`).then(e=>e.json()),e.loadAsync(`${tb}dog/coat.jpg`),e.loadAsync(`${tb}dog/mask.png`)]);for(let e of[n,r])e.flipY=!1,e.anisotropy=4;n.colorSpace=W;let i=Uint8Array.from(atob(t.data),e=>e.charCodeAt(0)).buffer,a={uint16:Uint16Array,uint8:Uint8Array,int8:Int8Array},o=e=>new a[t[e][1]](i,t[e][0],t[e][2]),s=t.n,c=o(`pos`),l=o(`uv`),u=o(`idx`),d=o(`si`),f=o(`sw`),p=o(`comb`),m=o(`weld`),h=t.bones.map(([e])=>{let n=e.at(-1);return e.startsWith(`tail`)||n!==`L`&&n!==`R`?t.bones.findIndex(t=>t[0]===e):t.bones.findIndex(t=>t[0]===e.slice(0,-1)+(n===`L`?`R`:`L`))}),g=s*2,_=new Float32Array(g*3),v=new Float32Array(g*2),y=new Uint16Array(g*4),b=new Float32Array(g*4),x=new Float32Array(g*3),S=new Uint32Array(g),C=Math.max(...m)+1;for(let e=0;e<s;e++){for(let n=0;n<3;n++){let r=t.lo[n]+c[e*3+n]/65535*(t.hi[n]-t.lo[n]);n===0&&r>-1e-4&&(r=0);let i=p[e*3+n]/127;_[e*3+n]=r,x[e*3+n]=i,_[(s+e)*3+n]=n?r:-r,x[(s+e)*3+n]=n?i:-i}for(let t=0;t<2;t++)v[e*2+t]=v[(s+e)*2+t]=l[e*2+t]/65535;let n=0;for(let t=0;t<4;t++)n+=f[e*4+t];for(let t=0;t<4;t++)y[e*4+t]=d[e*4+t],y[(s+e)*4+t]=h[d[e*4+t]],b[e*4+t]=b[(s+e)*4+t]=f[e*4+t]/n;if(S[e]=m[e],S[s+e]=_[e*3]===0?m[e]:m[e]+C,_[e*3]===0){let t=new Map;for(let n=0;n<4;n++)for(let r of[d[e*4+n],h[d[e*4+n]]])t.set(r,(t.get(r)||0)+b[e*4+n]/2);let n=[...t].sort((e,t)=>t[1]-e[1]).slice(0,4),r=n.reduce((e,t)=>e+t[1],0);for(let t=0;t<4;t++)y[e*4+t]=y[(s+e)*4+t]=n[t]?.[0]??0,b[e*4+t]=b[(s+e)*4+t]=(n[t]?.[1]??0)/r}}let w=new Uint16Array(u.length*2);for(let e=0;e<u.length;e+=3){w[e]=u[e],w[e+1]=u[e+1],w[e+2]=u[e+2];let t=u.length+e;w[t]=u[e]+s,w[t+1]=u[e+2]+s,w[t+2]=u[e+1]+s}let T=t.lod?o(`lod`):null,E=w;if(T){E=new Uint16Array(T.length*2);for(let e=0;e<T.length;e+=3){E[e]=T[e],E[e+1]=T[e+1],E[e+2]=T[e+2];let t=T.length+e;E[t]=T[e]+s,E[t+1]=T[e+2]+s,E[t+2]=T[e+1]+s}}let D=t.bones.map(([e,t,n])=>({name:e,parent:t,p:new w6(...n)}));return rb={N:g,pos:_,uv:v,si:y,sw:b,comb:x,weld:S,idx:w,idxL:E,bones:D,bi:Object.fromEntries(D.map((e,t)=>[e.name,t])),coat:n,mask:r,furTex:ab()}}function ab(){let e=new Uint8Array(262144),t=77,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=new Float32Array(65536),i=new Float32Array(65536);for(let e=0;e<5200;e++){let e=n()*256,t=n()*256,a=.45+.55*Math.sqrt(n()),o=1.9+n()*.9,s=n();for(let n=-3;n<=3;n++)for(let c=-3;c<=3;c++){let l=Math.floor(e)+c,u=Math.floor(t)+n,d=Math.hypot(l+.5-e,u+.5-t)/o;if(d>1)continue;let f=(u+256)%256*256+(l+256)%256,p=a*(1-d*d*.95);p>r[f]&&(r[f]=p,i[f]=s)}}for(let t=0;t<65536;t++)e[t*4]=r[t]*255,e[t*4+1]=i[t]*255,e[t*4+2]=0,e[t*4+3]=255;let a=new el(e,256,256);return a.wrapS=a.wrapT=f,a.magFilter=v,a.minFilter=b,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function ob(e,t){let{leg:n=1,girth:r=1,body:i=1,neck:a=1,head:o=1,snout:s=1,snoutW:c=1,ear:l=`fold`,earS:u=1,tail:d=`up`,belly:f=.14}=t,p=e=>{let t=eb(1.2,1.32,e.z)*eb(.24,.3,e.y);if(t>0){let n=1.23;e.z>n&&(e.z=n+(e.z-n)*(1+(s-1)*t)),e.x*=1+(c-1)*t,e.y=.45+(e.y-.45)*(1+(c-1)*.6*t)}return e},m=e.bones.map(e=>p(e.p.clone())),h=e.bones.map(e=>e.parent),g=e.bi,_=m.length,v=m.map(()=>new T6),y=m.map(()=>new w6(1,1,1)),b=m.map(()=>null),x=m.map(e=>e.clone()),S=(e,t)=>{b[e]=t};for(let e of[`L`,`R`])for(let t of[`uarm`,`farm`,`hand`,`thigh`,`shin`,`foot`])S(g[t+e],n);let C={};for(let e of[`hips`,`spine1`,`spine2`,`chest`])C[e]=[r,1+(r-1)*.7,1];let w=1+(r-1)*1.1;C.neck1=C.neck2=[w,w,1];for(let e of[`head`,`jaw`,`tongue`])C[e]=[o,o,o];for(let e of[`L`,`R`]){let t=1+(r-1)*.8;for(let r of[`uarm`,`farm`,`hand`,`thigh`,`shin`,`foot`])C[r+e]=[t,n,t];C[`ftoe`+e]=C[`btoe`+e]=[t,Math.min(1,.4+n*.6),t],C[`scap`+e]=[r,1,1];let i=u*o;C[`ear1`+e]=C[`ear2`+e]=[i,i,i];let a=e===`L`?1:-1,s=v[g[`ear1`+e]],c=v[g[`ear2`+e]],d=(e,t,n)=>new T6().setFromEuler(new Er(e,t*a,n*a,`YXZ`));l===`erect`?(s.copy(d(-.1,-.7,1.38)),c.copy(d(-.12,-.7,2.82))):l===`drop`&&(s.copy(d(.05,.12,-.85)),c.copy(d(.04,.35,-.42)))}let T={up:[0,0,0,0,0],low:[.2,.95,1.75,2.15,2.3],curl:[-.45,-.72,-1.05,-1.55,-2.2],stub:[0,0,0,0,0]}[d],E={up:1,low:.95,curl:.95,stub:.24}[d];for(let e=0;e<5;e++)v[g[`tail`+(e+1)]].setFromAxisAngle(E6,-T[e]),C[`tail`+(e+1)]=[d===`stub`?.7:1,E,E];for(let e in C)y[g[e]].set(...C[e]);for(let t=0;t<_;t++){let n=h[t];if(n<0)continue;let s=m[t].clone().sub(m[n]),c=e.bones[t].name,l=e.bones[n].name;[`spine1`,`spine2`,`chest`].includes(c)?s.z*=i:c===`neck1`?s.z*=1:[`neck2`,`head`].includes(c)?s.multiplyScalar(a):l===`head`||l===`jaw`?s.multiplyScalar(o):b[n]?(s.y*=b[n],s.x*=1,s.z*=.4+.6*b[n]):c.startsWith(`scap`)||c.startsWith(`thigh`)?s.x*=r:(l.startsWith(`ear`)||l.startsWith(`tail`))&&s.multiply(y[n]),(l.startsWith(`ear`)||l.startsWith(`tail`))&&s.applyQuaternion(v[n]),x[t].copy(x[n]).add(s)}let D=new Float32Array(e.N*3),O=new Float32Array(e.N*3),k=new w6,A=new w6,j=new w6,M=new w6,N=(t,n)=>[`hips`,`spine1`,`spine2`].includes(e.bones[t].name)?n*i:n,P=new Set([`hips`,`spine1`,`spine2`,`chest`].map(e=>g[e])),ee=new Float32Array(40).fill(9),te=t=>{let n=0;for(let r=0;r<4;r++)P.has(e.si[t*4+r])&&(n+=e.sw[t*4+r]);return n};for(let t=0;t<e.N;t++)if(Math.abs(e.pos[t*3])<.05&&te(t)>.6){let n=Math.round((e.pos[t*3+2]+.3)/.04);n>=0&&n<40&&(ee[n]=Math.min(ee[n],e.pos[t*3+1]))}for(let e=1;e<39;e++)ee[e]=Math.min(ee[e],(ee[e-1]+ee[e+1])/2+.03);let ne=ee.map((e,t)=>{let n=t*.04-.3;return e>1?0:Math.max(0,e+.075+f*eb(-.15,.62,n))*eb(-.16,.04,n)*(1-eb(.66,.82,n))}),re=e=>{let t=0,n=(e+.3)/.04;for(let e=-3;e<=3;e++){let r=Math.min(39,Math.max(0,n+e)),i=Math.floor(r);t+=ne[i]+(ne[Math.min(39,i+1)]-ne[i])*(r-i)}return t/7};for(let t=0;t<e.N;t++){let n=0,r=e.pos[t*3+2],i=e.pos[t*3+1];n=te(t);let a=f?n*re(r):0;k.fromArray(e.pos,t*3),p(k),A.set(0,0,0),j.set(0,0,0),M.fromArray(e.comb,t*3);for(let n=0;n<4;n++){let r=e.sw[t*4+n];if(!r)continue;let i=e.si[t*4+n],a=k.clone().sub(m[i]).multiply(y[i]);a.z=N(i,a.z),A.addScaledVector(a.applyQuaternion(v[i]).add(x[i]),r),j.addScaledVector(a.copy(M).applyQuaternion(v[i]),r)}A.y-=a*(1-eb(-.1,.17,i)),A.x*=1+a*.8*(1-eb(.05,.24,i)),A.toArray(D,t*3),j.toArray(O,t*3)}return{pos:D,comb:O,joints:x,eye:p(nb.clone()).sub(m[g.head]).multiplyScalar(o).add(x[g.head])}}var sb=new Map;function cb(e,t){if(sb.has(t))return sb.get(t);let n=x6[t],r=ob(e,n.shape),i=e.N,a=Math.max(...e.weld)+1,o=new Float32Array(a*3),s=new Float32Array(i*3),c=new w6,l=new w6,u=new w6;for(let t=0;t<e.idx.length;t+=3){let[n,i,a]=[e.idx[t],e.idx[t+1],e.idx[t+2]];c.fromArray(r.pos,n*3),l.fromArray(r.pos,i*3).sub(c),u.fromArray(r.pos,a*3).sub(c),l.cross(u);for(let t of[n,i,a]){let n=e.weld[t]*3;o[n]+=l.x,o[n+1]+=l.y,o[n+2]+=l.z}}let d=9;for(let t=0;t<i;t++){let n=e.weld[t]*3;c.set(o[n],o[n+1],o[n+2]).normalize().toArray(s,t*3),d=Math.min(d,r.pos[t*3+1])}let f=new Float32Array(i*3),p=new Float32Array(i),m=new J;for(let t=0;t<i;t++){let r={x:e.pos[t*3],y:e.pos[t*3+1],z:e.pos[t*3+2]},i=r.z>1.45&&r.y>.42?[.13,.11,.105]:n.coat?n.coat(r):[1,1,1];m.setRGB(i[0],i[1],i[2],W).toArray(f,t*3);let a=eb(-.24,-.34,r.z)*eb(.12,.17,r.y),o=eb(.62,.86,r.z)*(1-eb(1.04,1.16,r.z))*eb(-.15,0,r.y),s=n.feather||0,c=n.fur*(1+.45*(n.ruff||0)*o+a*(.35+.9*Math.max(s,n.ruff||0))),l=+(Math.abs(r.x)>.1&&r.y<-.05&&r.y>-.62);s&&(c*=1+s*.5*l,c*=1+s*.55*eb(0,-.12,r.y)*(r.z>.1&&r.z<1&&Math.abs(r.x)<.14)),n.shape.ear===`drop`&&Math.abs(r.x)>.17&&r.y>.55&&(c*=1.2),p[t]=c}let h={R:r,nor:s,col:f,fur:p,miny:d};return sb.set(t,h),h}var lb={pars_v:`attribute vec3 color2; attribute float furLen; attribute vec3 comb; uniform sampler2D uMask; varying vec3 vBind; varying vec3 vCoat; varying float vH; varying vec2 vU;
#ifdef SHELL
attribute float shell; uniform vec3 uBend;
#endif
`};function ub(e,t,n){return e.defines={...e.defines||{},...n?{SHELL:1}:{}},e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+lb.pars_v).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBind = position; vCoat = color2; vU = uv; vH = 0.0;
#ifdef SHELL
vH = shell; float fl = texture2D(uMask, uv).r * 1.6 * furLen;
transformed += normal * fl * shell * (1.0 - 0.25 * shell) + (comb * 1.15 + uBend) * fl * shell * shell;
if (fl < 0.0015) transformed = position - normal * 0.004;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uMask, uFur, uCoatTex; uniform vec3 uCollar, uIris, uEye; uniform float uTex, uSpots, uDens, uBlink, uEyeR, uWet, uDirt, uMud; varying vec3 vBind; varying vec3 vCoat; varying float vH; varying vec2 vU;
float dh(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(dh(i), dh(i + vec3(1,0,0)), f.x), mix(dh(i + vec3(0,1,0)), dh(i + vec3(1,1,0)), f.x), f.y), mix(mix(dh(i + vec3(0,0,1)), dh(i + vec3(1,0,1)), f.x), mix(dh(i + vec3(0,1,1)), dh(i + vec3(1,1,1)), f.x), f.y), f.z); }
float spotField(vec3 p){ vec3 c = floor(p), f = fract(p); float m = 0.0; for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++) for (int k=-1;k<=1;k++) { vec3 g = vec3(float(i),float(j),float(k)); float h = dh(c+g); vec3 o = vec3(h, fract(h*17.3), fract(h*91.7)); float r = 0.24 + 0.24*fract(h*37.1); m = max(m, smoothstep(r, r-0.09, length(g+o-f))); } return m; }
`).replace(`#include <map_fragment>`,`
vec3 mk = texture2D(uMask, vU).rgb; vec4 fx = texture2D(uFur, vU * uDens);
${n?`if (mk.r < 0.02 || fx.r < 0.08 + vH * 0.92) discard;`:``}
vec3 tx = texture2D(uCoatTex, vU).rgb; vec3 coat = mix(vCoat, tx, uTex);
if (uSpots > 0.5) coat = mix(coat, vec3(0.012), spotField(vBind * 9.5 + 3.0) * (1.0 - uTex));
coat *= 0.82 + 0.36 * fx.g;
float mudK = uDirt * smoothstep(-0.25, -0.65, vBind.y + 0.12 * fx.g);
if (uMud > 0.01) { float s1 = vn(vBind * 5.5 + 2.0) * 0.62 + vn(vBind * 13.0) * 0.38; float lv = 0.98 - uMud * 0.50 + 0.10 * smoothstep(0.35, 0.65, vBind.y); mudK = max(mudK, smoothstep(lv - 0.05, lv + 0.05, s1 + 0.12) * 0.96); }
coat = mix(coat, vec3(0.115, 0.058, 0.025) * (0.65 + 0.7 * fx.g), mudK);
coat *= 1.0 - 0.45 * uWet;
float eyeSpec = 0.0; vec3 eyeN = vec3(0.0);
${n?`vec2 fwu = fwidth(vU * uDens * 256.0); float farF = smoothstep(1.2, 5.0, max(fwu.x, fwu.y)); coat *= mix(mix(0.74, 1.12, vH), 0.98, farF * 0.8);`:`
coat *= mix(1.0, 0.74, smoothstep(0.02, 0.2, mk.r));
vec3 skin = mix(coat, tx, smoothstep(0.3, 0.6, mk.b));
skin = mix(skin, uCollar * (0.55 + 0.45 * tx.g), smoothstep(0.35, 0.6, mk.g)); coat = skin;
{ // the eye: dark rim, warm iris, deep pupil, lids that close
  vec3 q = vec3(abs(vBind.x), vBind.yz) - uEye; vec3 ax = normalize(vec3(0.55, 0.06, 0.83)); vec3 rt = normalize(cross(vec3(0.,1.,0.), ax)), up = cross(ax, rt);
  vec2 e = vec2(dot(q, rt), dot(q, up)) / uEyeR; e = mat2(0.97, 0.24, -0.24, 0.97) * e; float r = length(e * vec2(0.93, 1.0));
  if (dot(q, q) < uEyeR * uEyeR * 7.0) {
    float w1 = 1.0 - e.x * e.x * 0.80, arc = sqrt(max(0.0, w1)), out1 = max(0.0, -w1) * 3.0;
    float up1 = mix(0.62, -0.05, uBlink) * arc - out1, dn1 = mix(0.66, 0.08, uBlink) * arc - out1; float lid = max(e.y - up1, -e.y - dn1) + out1;
    vec3 ir = uIris * (0.62 + 0.75 * smoothstep(0.35, 0.85, r)) * (0.85 + 0.3 * dh(vec3(floor(atan(e.y, e.x) * 14.0))));
    vec3 ey = mix(vec3(0.003), ir, smoothstep(0.42, 0.54, r)); ey = mix(ey, vec3(0.012, 0.008, 0.006), smoothstep(0.80, 0.96, r));
    ey *= 0.55 + 0.45 * smoothstep(0.6, -0.1, e.y);
    vec2 sU = normalize(vec2(dFdy(e.x), dFdy(e.y)) + 1e-6), sR = normalize(vec2(dFdx(e.x), dFdx(e.y)) + 1e-6);
    ey += vec3(1.0, 0.98, 0.94) * (1.4 * smoothstep(0.17, 0.08, length(e - 0.36 * sU + 0.26 * sR)) + 0.12 * smoothstep(0.3, 0.0, length(e + 0.4 * sU - 0.2 * sR)));
    float inside = smoothstep(0.06, -0.02, lid); vec3 rim = vec3(0.012, 0.009, 0.008);
    float edge = smoothstep(0.34, 0.12, lid) ; coat = mix(coat, rim, edge); coat = mix(coat, ey, inside); eyeSpec = inside; eyeN = normalize(ax + rt * e.x * 0.6 + up * e.y * 0.6);
  }
}
`}
diffuseColor.rgb *= coat;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = ${n?`mix(0.85, 0.45, max(uWet, mudK * 0.7))`:`mix(0.9, 0.38, max(step(0.5, mk.b) * step(1.2, vBind.z), uWet * 0.6))`}; roughnessFactor = mix(roughnessFactor, 0.08, eyeSpec);`).replace(`#include <opaque_fragment>`,`
{ vec3 Vd = normalize(vViewPosition); float rim = pow(1.0 - clamp(dot(normal, Vd), 0.0, 1.0), 3.0);
  outgoingLight += diffuseColor.rgb * rim * ${n?`0.9 * vH`:`0.15`} * (reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02))) ;
  if (eyeSpec > 0.0) { vec3 ev = normal; vec2 h = ev.xy - vec2(-0.18, 0.34); outgoingLight += eyeSpec * (smoothstep(0.17, 0.06, length(h)) * 0.0); } }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n?`dog-shell`:`dog-base`,e}function db(e,t,n){let r=x6[t],i=cb(e,t),{R:a}=i,o=t=>(t.setAttribute(`position`,new lo(a.pos,3)),t.setAttribute(`normal`,new lo(i.nor,3)),t.setAttribute(`uv`,new lo(e.uv,2)),t.setAttribute(`skinIndex`,new lo(e.si,4)),t.setAttribute(`skinWeight`,new lo(e.sw,4)),t.setAttribute(`color2`,new lo(i.col,3)),t.setAttribute(`furLen`,new lo(i.fur,1)),t.setAttribute(`comb`,new lo(a.comb,3)),t),s={uMask:{value:e.mask},uFur:{value:e.furTex},uCoatTex:{value:e.coat},uCollar:{value:new J(n??r.collar??0xc8332b)},uIris:{value:new J(r.eye)},uEye:{value:a.eye},uEyeR:{value:.03*(r.eyeS||1)*(r.shape.head||1)},uTex:{value:+!!r.texture},uSpots:{value:+!!r.spots},uDens:{value:11},uBlink:{value:0},uWet:{value:0},uDirt:{value:0},uMud:{value:0},uBend:{value:new w6}},c=o(new To);c.setIndex(new lo(e.idx,1));let l=o(new ih),u=c.index,d=new lo(e.idxL,1);l.setIndex(u);let f=new il(new Float32Array(16),1);l.setAttribute(`shell`,f),l.instanceCount=0;let p=e.bones.map(e=>{let t=new Ec;return t.name=e.name,t});e.bones.forEach((e,t)=>{p[t].position.copy(a.joints[t]),e.parent>=0&&(p[t].position.sub(a.joints[e.parent]),p[e.parent].add(p[t]))});let m=new rl(p),h=new _i;h.add(p[0]),h.updateMatrixWorld(!0),m.calculateInverses();let g=new Tc(c,ub(new mp({roughness:.9}),s,!1)),_=new Tc(l,ub(new mp({roughness:.85}),s,!0)),v=new gr;g.bind(m,v),_.bind(m,v),g.frustumCulled=_.frustumCulled=!1,g.castShadow=!0,g.receiveShadow=_.receiveShadow=!0,h.add(g,_);let y=(e,t=!0)=>{let n=t?u:d;if(l.index!==n&&l.setIndex(n),e=Math.min(16,e),l.instanceCount!==e){for(let t=0;t<e;t++)f.array[t]=(t+1)/e*.97;f.needsUpdate=!0,l.instanceCount=e,_.visible=e>0}};return y(16),{root:h,skin:g,furMesh:_,bone:Object.fromEntries(p.map(e=>[e.name,e])),rest:Object.fromEntries(e.bones.map((e,t)=>[e.name,a.joints[t].clone()])),U:s,setShells:y,miny:i.miny,dispose(){c.dispose(),l.dispose(),g.material.dispose(),_.material.dispose(),m.dispose()}}}var fb=q,pb=Math.PI*2,mb=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),hb=e=>Math.atan2(Math.sin(e),Math.cos(e)),gb=(e,t,n)=>Math.min(n,Math.max(t,e)),_b=(e,t,n)=>e+(t-e)*n,vb=(e,t,n)=>{let r=gb((n-e)/(t-e),0,1);return r*r*(3-2*r)},yb=(e,t,n=.25,r=.25)=>Math.min(vb(0,n,e),1-vb(t-r,t,e)),bb={walk:{off:{bL:0,fL:.25,bR:.5,fR:.75},duty:.64,lift:.1},trot:{off:{bL:0,fR:.02,bR:.5,fL:.52},duty:.46,lift:.17},gallop:{off:{bL:0,bR:.12,fL:.46,fR:.6},duty:.27,lift:.26}},xb=[`fL`,`fR`,`bL`,`bR`],Sb={y:0,z:0,pitch:0,roll:0,yaw:0,flex:0,side:0,neck:0,neckY:0,head:0,headY:0,headZ:0,jaw:0,ear:0,tail:0,wag:.3,wagV:6,fz:0,bz:0,fw:0,flat:0,foreFlat:0,lift:0,pawR:0,pawL:0,tuck:0,blink:0,up:0,backTuck:0,beg:0},Cb=class{constructor(e,t,n,r){let i=x6[t]||x6.honey;this.B=i,this.breed=t,this.name=n,this.collar=r??i.collar??0xc8332b,this.m=db(e,t,this.collar),this.size=i.size;let a=i.size;this.group=new _i,this.tilt=new _i,this.group.add(this.tilt),this.tilt.add(this.m.root),this.m.root.scale.setScalar(a),this.group.rotation.order=`YXZ`;let o=this.m.rest;this.R=o,this.ground=this.m.miny,this.m.root.position.y=-this.ground*a,this.cz=(o.ftoeL.z+o.btoeL.z)/2,this.m.root.position.z=-this.cz*a,this.legLen=o.uarmL.y-this.ground,this.base=o.ftoeL.z-o.btoeL.z,this.t=Math.random()*20,this.ph=Math.random(),this.speed=0,this.vy=0,this.air=!1,this.vel=new fb,this.g={walk:1,trot:0,gallop:0},this.mv=0,this.pose={...Sb},this.act=null,this.state=`idle`,this.stateT=0,this.k={sit:0,lie:0,swim:0,sleep:0},this.lookAt=null,this.hy=0,this.hp=0,this.blinkT=2,this.pant=.5,this.ears={a:0,v:0,s:0,sv:0},this.tw=[0,0,0,0,0],this.turn=0,this.py=0,this.pvy=0,this.idleT=3,this.idleLook=0,this.heightAt=null,this.gh={fL:0,fR:0,bL:0,bR:0},this.wet=0,this.dirt=0,this.mud=0,this.paws=0,this.happy=.6,this.mouth=new gi,this.mouth.position.set(0,o.head.y?-.13*(i.shape.head||1):0,.36*(i.shape.snout||1)*(i.shape.head||1)),this.m.bone.head.add(this.mouth),this.headTop=new gi,this.headTop.position.set(0,.185*(i.shape.head||1),.1),this.m.bone.head.add(this.headTop),this.group.traverse(e=>{e.userData.dog=this})}get height(){return(this.R.head.y-this.ground+.2)*this.size}setCollar(e){this.collar=e,this.m.U.uCollar.value.set(e)}play(e,t,n){return this.act&&this.act.name===e?!1:(this.act={name:e,t:0,dur:t,done:n,n:0},!0)}stop(){this.act=null}slope(e,t,n){let r=this.tilt.rotation;r.x=mb(r.x,-Math.atan(gb(e,-1.2,1.2)),10,n),r.z=mb(r.z,Math.atan(gb(t,-1,1))*.6,10,n)}update(e,t=!0){this.t+=e;let n=this.t,r={...Sb},i=this.size,a=this.speed/i,o=this.act?.name===`beg`||this.act?.name===`paw`?`sit`:this.state,s=this.k;s.sit=mb(s.sit,+(o===`sit`),6,e),s.lie=mb(s.lie,+(o===`lie`||o===`sleep`),4,e),s.sleep=mb(s.sleep,+(o===`sleep`),2.5,e),s.swim=mb(s.swim,+(o===`swim`),6,e);let c=this.mv=mb(this.mv,+(a>.12),10,e),l=Math.sqrt(this.legLen/.8),u=2.7*l,d=8.2*l,f=1-vb(u*.85,u*1.35,a),p=vb(d*.85,d*1.12,a);this.g.walk=mb(this.g.walk,f,7,e),this.g.gallop=mb(this.g.gallop,p,7,e),this.g.trot=gb(1-this.g.walk-this.g.gallop,0,1);let{walk:m,trot:h,gallop:g}=this.g,_=this.legLen,v=m*bb.walk.duty+h*bb.trot.duty+g*bb.gallop.duty,y=m*(.75+a*.26)*_+h*(1.25+a*.17)*_+g*(2.2+a*.15)*_;y=Math.max(.35*_,y),s.swim>.5?this.ph+=e*1.5:this.ph+=a/y*e,this.ph%=1;let b=(m*bb.walk.lift+h*bb.trot.lift+g*bb.gallop.lift)*(.6+_*.5),x=this.ph,S=Math.cos(x*pb*2),C=Math.sin(x*pb),w=Math.cos(x*pb);r.y+=c*(m*.012*S+h*(.03*Math.cos((x-.23)*pb*2))+g*.075*Math.cos((x-.86)*pb)),r.roll+=c*m*.035*C,r.side+=c*m*.02*C,r.pitch+=c*g*.13*Math.sin((x-.8)*pb),r.flex+=c*g*.36*Math.cos((x-.8)*pb),r.yaw+=c*m*.05*w,r.neck+=c*(m*.05*S+h*.02*S+g*-.16*Math.sin((x-.8)*pb))+c*(h*.1+g*.34),r.y-=c*(h*.02+g*.06),r.wag=_b(.18+this.happy*.35,.16,c),r.wagV=_b(5+this.happy*6,6,c),r.tail=c*g*.35,r.ear=c*g*.5+c*h*.12,this.pant=mb(this.pant,gb(this.speed/7,.15,1)+(this.hot||0),.4,e);let T=Math.sin(n*_b(1.7,9,gb(this.pant*1.2-.3,0,1)*(1-s.sleep)));if(this.breath=T,r.jaw=gb(this.pant*1.15-.08,0,.85)*(1-s.sleep)+.035*T*this.pant,s.sit>.01){let e=s.sit;r.pitch-=.74*e,r.y-=.3*_/.8*e,r.z-=.06*e,r.bz+=.36*e*_/.8,r.flat+=e,r.neck+=.2*e,r.head+=.06*e,r.tail+=.75*e,r.fz-=.03*e,r.up+=0}if(s.lie>.01){let e=s.lie;r.y-=(_-.17)*e,r.pitch-=.05*e,r.bz+=.33*e*_/.8,r.flat+=e,r.fz+=.3*e*_/.8,r.foreFlat+=e,r.tail+=+e,r.wag*=1-.5*e,r.fw+=.03*e}if(s.sleep>.01){let e=s.sleep;r.neck+=1.12*e,r.head-=.62*e,r.headZ+=.12*e,r.blink=e,r.wag*=1-e,r.y-=.02*e,r.jaw*=1-e,r.roll+=.12*e}if(s.swim>.01){let e=s.swim;r.pitch-=.16*e,r.neck-=.26*e,r.head+=.22*e,r.tail+=.7*e,r.wag=_b(r.wag,.35,e),r.y+=.02*Math.sin(n*5)*e}if(this.air){let e=gb(this.vy/5,-1,1);r.pitch-=e*.32,r.flex-=.15,r.tuck=1,r.ear-=e*.8,r.tail+=e*.3}this.idleT-=e,this.idleT<0&&(this.idleT=1.5+Math.random()*4,this.idleLook=(Math.random()-.5)*1.3,this.idleP=(Math.random()-.4)*.3);let E=(1-c)*this.idleLook+gb(this.turn*.28,-.6,.6),D=(1-c)*(this.idleP||0);if(this.lookAt&&!(s.sleep>.5)){let e=this.group.position,t=this.lookAt.x-e.x,n=this.lookAt.z-e.z,r=Math.hypot(t,n),i=hb(Math.atan2(t,n)-this.group.rotation.y);Math.abs(i)<2.3&&(E=gb(i,-1.25,1.25),D=gb(-Math.atan2(this.lookAt.y-(e.y+this.height*.85),Math.max(.6,r)),-.7,.6))}this.hy=mb(this.hy,E,5,e),this.hp=mb(this.hp,D,5,e),r.neckY=this.hy*.45,r.headY=this.hy*.55,r.neck+=this.hp*.4,r.head+=this.hp*.6,this.act&&this.perform(r,e);let O=this.pose,k=c>.5||this.air||this.act&&[`shake`,`spin`,`roll`,`flip`,`dig`].includes(this.act.name)?26:10;for(let t in Sb)O[t]=mb(O[t],r[t],k,e);if(this.apply(O,e,{mv:c,duty:v,stride:y,lift:b,gw:m,gt:h,gg:g},t),this.act){let t=this.act;t.t+=e,t.t>=t.dur&&(this.act=null,t.done&&t.done())}}perform(e,t){let n=this.act,r=n.t,i=yb(r,n.dur),a=n.name;if(this.pose,a===`bark`){let t=r%.42/.42,i=Math.max(0,Math.sin(t*Math.PI*1.6))*+(t<.62);e.jaw=.1+i*.9,e.neck-=.14+i*.1,e.head-=.18*i,e.y+=.02*i,e.pitch-=.05*i,e.ear+=.3,e.wag=.5;let a=Math.floor(r/.42);a!==n.i&&(n.i=a,this.onBark&&this.onBark())}else if(a===`dig`)e.pitch+=.22*i,e.y-=.12*i,e.neck+=.75*i,e.head+=.2*i,e.wag=.7,e.wagV=13,e.jaw=.05,n.dig=i,e.fz+=.1*i;else if(a===`sniff`)e.neck+=1.62*i,e.head-=.05*i,e.neckY+=Math.sin(r*2.3)*.28*i,e.pitch+=.2*i,e.y-=.12*i,e.jaw=0,e.head+=.03*Math.sin(r*22)*i,e.wag=.45;else if(a===`eat`||a===`drink`)e.neck+=1.62*i,e.head-=.12*i,e.pitch+=.24*i,e.y-=.17*i,e.jaw=(.25+.25*Math.sin(r*(a===`eat`?14:20)))*i,e.neckY*=1-i,e.headY*=1-i,e.wag=.5;else if(a===`pick`){let t=Math.sin(gb(r/n.dur,0,1)*Math.PI);e.neck+=1.62*t,e.pitch+=.14*t,e.y-=.1*t,e.jaw=.55*(r<n.dur*.5?t:0),e.neckY*=1-t,e.headY*=1-t}else if(a===`shake`){let t=Math.sin(r*38)*i;e.roll+=t*.3,e.yaw+=t*.07,e.headZ+=Math.sin(r*38-.7)*.75*i,e.neckY+=Math.sin(r*38-.4)*.25*i,e.tail+=.2,e.wag=.8*i,e.wagV=38,e.y-=.05*i,e.ear=Math.sin(r*38-1.4)*1.3*i,e.blink=i,e.jaw=.1}else if(a===`bow`)e.pitch+=.5*i,e.y-=.16*i,e.fz+=.26*i,e.foreFlat+=i,e.neck-=.55*i,e.head-=.1*i,e.wag=.95,e.wagV=15,e.tail-=.25,e.jaw=.55;else if(a===`paw`)e.pawR=i*(.85+.12*Math.sin(r*8)),e.roll+=.05*i,e.neck-=.1*i,e.headZ=.22*i,e.wag=.6,e.wagV=11;else if(a===`beg`)e.pitch-=.68*i,e.flex+=.16*i,e.beg=i,e.neck-=.1*i,e.head-=.34*i,e.jaw=.62*i,e.headZ=.1*Math.sin(r*2.5)*i,e.wag=.7,e.wagV=12;else if(a===`stand`)e.pitch-=1.12*i,e.y+=.3*i,e.z-=.36*i,e.pawR=i*(.75+.15*Math.sin(r*7)),e.pawL=i*(.75+.15*Math.sin(r*7+2)),e.neck+=.08*i,e.head+=.06*i,e.roll+=.05*Math.sin(r*6)*i,e.wag=.7,e.bz+=.12*i+.03*Math.sin(r*6)*i;else if(a===`spin`)this.group.rotation.y+=t*pb/n.dur*1,e.yaw+=.3*i,e.neckY+=.5*i,e.headY+=.35*i,e.wag=.6,e.y+=Math.abs(Math.sin(r*9))*.05*i,n.step=1;else if(a===`roll`||a===`dead`||a===`belly`){let t=n.dur,i=vb(0,.4,r)*(1-vb(t-.4,t,r)),o;e.y-=(this.legLen-.19)*i,n.curl=i,e.neck+=.2*i,e.jaw=a===`dead`?.7*i:.4,e.wag=a===`dead`?0:.6,e.tail+=.5*i,e.neckY*=1-i,e.headY*=1-i,a===`roll`?o=pb*vb(.35,t-.35,r):(o=(a===`belly`?Math.PI*.94:1.5)*vb(.3,.75,r)*(1-vb(t-.7,t-.25,r)),a===`belly`&&(o+=Math.sin(r*7)*.12*i)),n.rollBy=o,e.y+=.1*Math.sin(Math.min(Math.PI,Math.abs(o%pb))/2)*i,a===`dead`&&(e.blink=i)}else if(a===`flip`){let t=gb((r-.22)/(n.dur-.42),0,1),i=Math.sin(t*Math.PI);e.y-=.18*(r<.22?vb(0,.18,r):0)+.12*(t>=1?1-vb(n.dur-.15,n.dur,r):0),n.flip=-pb*vb(0,1,t),n.hop=i*1.15,e.tuck=+(t>0&&t<1),e.flex+=.3*i}else a===`tilt`?(e.headZ=.42*i*(n.side||(n.side=Math.random()<.5?-1:1)),e.ear+=.5*i,e.jaw*=1-i,e.neckY*=1-i):a===`pet`?(e.neck-=.16*i,e.head-=.08*i,e.headZ=.22*Math.sin(r*2.4)*i,e.blink=.72*i,e.wag=.95,e.wagV=13,e.ear-=.5*i,e.jaw=.42):a===`howl`&&(e.neck-=.85*i,e.head-=.55*i,e.jaw=.42*i,e.blink=.6*i,e.wag=.1)}apply(e,t,n,r){let i=this.m.bone,a=this.R,o=this.act,s=this.legLen,c=(e,t=0,n=0,r=0)=>e.rotation.set(t,n,r),l=o?.rollBy||0,u=o?.flip||0,d=o?.hop||0,f=o?.curl||0,p=a.hips.y*.5+a.chest.y*.5-.02,m=(a.hips.z+a.chest.z)/2,h=i.hips,g=e.pitch,_=e.flex,v=new fb(a.hips.x,a.hips.y-p,a.hips.z-m).applyEuler(new Er(g+u,e.yaw,e.roll+l,`YXZ`));h.rotation.order=`YXZ`,h.rotation.set(g+u-_*.5,e.yaw,e.roll+l),h.position.set(e.side+v.x,p+v.y+e.y+d,m+v.z+e.z),e.beg>.01&&(h.position.y=_b(h.position.y,this.ground+.235,e.beg),h.position.z=_b(h.position.z,this.cz-.2,e.beg));let y=1+.018*this.breath*(.5+this.pant);i.chest.scale.set(y,y,1);for(let e of[`L`,`R`])i[`scap`+e].scale.set(1/y,1/y,1);i.neck1.scale.set(1/y,1/y,1);let b=gb(this.turn*.1,-.28,.28);c(i.spine1,_*.45,-e.yaw*.5+b*.5,0),c(i.spine2,_*.45,-e.yaw*.5+b*.5,0),c(i.chest,_*.25,b*.4,0);let x=-(g*.75+_*.65)*(l||u?0:1);c(i.neck1,e.neck*.45+x*.3,e.neckY*.6,0),c(i.neck2,e.neck*.4+x*.3,e.neckY*.6,e.headZ*.25),i.head.rotation.order=`YXZ`,c(i.head,e.neck*.05+e.head+x*.4,e.headY,e.headZ*.75);let S=gb(e.jaw,0,1);c(i.jaw,_b(-.36,.05,S)),i.tongue.scale.setScalar(_b(.45,1,vb(.18,.55,S))),c(i.tongue,.1*this.breath*S),i.tongue.position.z=a.tongue.z-a.jaw.z-_b(.09,0,vb(.15,.55,S));let C=this.group.position.y+e.y*this.size,w=(C-this.py)/Math.max(t,.001);this.py=C;let T=gb((w-this.pvy)/Math.max(t,.001),-60,60);this.pvy=w;let E=this.ears;E.v+=(-E.a*140-E.v*11+T*.9*-1+e.ear*90)*t,E.a=gb(E.a+E.v*t,-.9,1.2);let D=this.B.shape.ear===`erect`?.22:1,O=Math.sin(this.t*1.3)>.985?.25*Math.sin(this.t*60):0;for(let[t,n]of[[`L`,1],[`R`,-1]])c(i[`ear1`+t],0,(-E.a*.35+(n>0?O:0))*n*D,E.a*.42*n*D+e.headZ*-.2*D),c(i[`ear2`+t],-E.a*.2*D,0,E.a*.75*n*D);this.wagPh=(this.wagPh||0)+t*e.wagV;let k=Math.sin(this.wagPh)*e.wag,A=-this.turn*.22;for(let n=0;n<5;n++){let r=Math.sin(this.wagPh-n*.55)*e.wag*(.6+n*.09)+A*.4;this.tw[n]=mb(this.tw[n],r,22-n*2.5,t);let a=i[`tail`+(n+1)];a.rotation.order=`YXZ`;let o=this.B.shape.tail===`low`||this.B.shape.tail===`stub`?-.12:this.B.shape.tail===`curl`?.1:.26;a.rotation.set(-e.tail*o*2.2*(n?.8:1.3)-E.a*.1-(this.B.shape.tail===`low`&&e.wag>.5?-.1:0),this.tw[n]*.9,0)}this.B.shape.tail===`low`&&(i.tail1.rotation.x+=.55*gb(e.wag-.2,0,.6)+n.mv*.3*n.gg),i.hips.rotation.y+=k*.05,this.blinkT-=t,this.blinkT<-.14&&(this.blinkT=1.5+Math.random()*4.5);let j=this.blinkT<0?Math.sin(-this.blinkT/.14*Math.PI):0;this.m.U.uBlink.value=Math.max(j,e.blink),this.m.U.uWet.value=this.wet,this.m.U.uDirt.value=this.dirt,this.m.U.uMud.value=this.mud,this.m.U.uBend.value.set(0,-.25*this.wet-.1,-gb(this.speed*.045,0,.35));let M=this.group.rotation.y,N=Math.sin(M),P=Math.cos(M),ee=this.group.position,te=this.size,ne=Math.cos,re=Math.sin,ie=(e,t,n)=>[e*ne(n)-t*re(n),e*re(n)+t*ne(n)],F=h.rotation.x,ae=h.position.y,I=h.position.z,L={hips:[ae,I,F]},R=`hips`;for(let e of[`spine1`,`spine2`,`chest`]){let[t,n]=ie(a[e].y-a[R].y,a[e].z-a[R].z,F);ae+=t,I+=n,F+=i[e].rotation.x,L[e]=[ae,I,F],R=e}let oe=f>0||Math.abs(u)>.01;for(let r of xb){let l=r[0]===`f`,d=r[1],p=l?[`uarm`,`farm`,`hand`,`ftoe`]:[`thigh`,`shin`,`foot`,`btoe`],m=a[p[0]+d],_=a[p[1]+d],v=a[p[2]+d],y=a[p[3]+d],b=bb,x=b.walk.off[r],S=b.trot.off[r],C=b.gallop.off[r],w=n.gw*ne(x*pb)+n.gt*ne(S*pb)+n.gg*ne(C*pb),T=n.gw*re(x*pb)+n.gt*re(S*pb)+n.gg*re(C*pb),E=((this.ph-Math.atan2(T,w)/pb)%1+1)%1,D=n.duty,O=n.stride*D*.5*n.mv,k,A=0,j=0;if(E<D){let e=E/D;k=O*(1-2*e),j=-.25*(1-vb(0,.2,e))+vb(.72,1,e)*.55,A=vb(.75,1,e)*.03}else{let e=(E-D)/(1-D);k=O*(-1+2*(e*e*(3-2*e)))+0,A=re(e*Math.PI)**.9*n.lift*(l?1:.85),j=re(Math.min(1,e*1.25)*Math.PI)*(l?1.25:.9)-.25*vb(.8,1,e)+.55*(1-vb(0,.2,e))}A*=n.mv,j*=n.mv;let M=y.z+(l?e.fz+n.mv*n.gg*.1:e.bz+n.mv*n.gg*.1),F=j,ae=this.k.swim;if(ae>.01){let e=(this.ph+(l?0:.5)+(d===`L`?0:.5))*pb;k=_b(k,re(e)*.2+(l?.08:-.08),ae),A=_b(A,.22+ne(e)*.13,ae),F=_b(F,.6-ne(e)*.5,ae)}if(e.tuck>.01&&(A=_b(A,.16,e.tuck),k=_b(k,l?.2:-.24,e.tuck),F=_b(F,l?.7:.9,e.tuck)),o?.dig&&l){let e=this.t*26+(d===`L`?0:Math.PI);k+=(.1+re(e)*.12)*o.dig,A+=Math.max(0,ne(e))*.13*o.dig,F+=ne(e)*.6*o.dig}if(o?.step&&this.speed<.1){let e=this.t*16+(r===`fL`||r===`bR`?0:Math.PI);A+=Math.max(0,re(e))*.09}let I=l?d===`R`?e.pawR:e.pawL:0;I>.01&&(A=_b(A,.36*s/.8+Math.max(0,-g)*.3,I),k=_b(k,.18-Math.max(0,-g)*.1,I),F=_b(F,.75,I));let R=0;if(this.heightAt&&!this.air&&ae<.5){let e=y.x*te,t=(M+k-this.cz)*te,n=this.tilt.rotation,r=t*ne(n.x),i=e*ne(n.z);R=this.deck===void 0?gb((this.heightAt(ee.x+i*P+r*N,ee.z-i*N+r*P)-ee.y-(e*re(n.z)-t*re(n.x)))/te,-.28,.32):0}this.gh[r]=mb(this.gh[r],R,25,t);let[se,ce,le]=l?L.chest:L.hips,ue=l?a.chest:a.hips,de,fe,pe;if(l){let e=a[`scap`+d],[t,n]=ie(e.y-ue.y,e.z-ue.z,le),r=gb(-k*.42,-.35,.35)*(1-f);pe=le+r;let[o,s]=ie(m.y-e.y,m.z-e.z,pe);de=se+t+o,fe=ce+n+s,c(i[`scap`+d],r)}else{let[e,t]=ie(m.y-ue.y,m.z-ue.z,le);de=se+e,fe=ce+t,pe=le}if(oe){let e=.12*re(this.t*8+(d===`L`?0:2)+ +!l),n=Math.max(f,+(Math.abs(u)>.01));this.leg(i,p,d,l?-.75*n+e:-.95*n+e,l?-1.15*n*-1*-1:1.45*n,l?+n:-.9*n,.4*n,t);continue}!l&&e.beg>.01&&(M=_b(M,h.position.z+.4,e.beg));let me=y.y+A+this.gh[r],he=[y.y-v.y,y.z-v.z],ge=F*(l?1:.75);l?ge=_b(ge,-1.05,e.foreFlat*+(this.k.lie>.05||o?.name===`bow`)):(ge=_b(ge,-1.28,e.flat),ge+=n.mv*(1-e.flat)*gb(-k*.55,-.3,.45)),he=ie(he[0],he[1],ge);let _e=me,ve=M+k;if(!l&&e.flat>0&&(_e=_b(me,y.y,e.flat)),l&&e.beg>.01){let t=e.beg,n=Math.sin(this.t*7)*.035,r=s/.8,a=_b(ge,-2.2,t);he=ie(y.y-v.y,y.z-v.z,a),ge=a,_e=_b(_e,de+(.13+n)*r,t),ve=_b(ve,fe+.235*r,t),i[`scap`+d].rotation.z=(d===`L`?-1:1)*.56*t}let ye=_e-he[0],be=ve-he[1];l&&e.foreFlat>.01&&(ye=_b(ye,Math.max(ye,y.y+0),e.foreFlat));let xe=Math.hypot(_.y-m.y,_.z-m.z),Se=Math.hypot(v.y-_.y,v.z-_.z),Ce=ye-de,we=be-fe,Te=gb(Math.hypot(Ce,we),Math.abs(xe-Se)+.02,(xe+Se)*.998),Ee=Math.atan2(we,Ce),et=Math.acos(gb((xe*xe+Te*Te-Se*Se)/(2*xe*Te),-1,1)),tt=Math.acos(gb((xe*xe+Se*Se-Te*Te)/(2*xe*Se),-1,1)),nt=l?1:-1,z=Ee+nt*et,rt=z-nt*(Math.PI-tt),B=Math.atan2(_.z-m.z,_.y-m.y),it=Math.atan2(v.z-_.z,v.y-_.y),V=hb(z-B),at=hb(rt-it);this.leg(i,p,d,hb(V-pe),hb(at-V),hb(ge-at),hb(gb(F,-.3,1.2)*.75-ge)*(e.flat>.5||e.foreFlat,1),t,!0)}}leg(e,t,n,r,i,a,o,s,c){let l=c?1:1-Math.exp(-14*s),u=[r,i,a,o];for(let r=0;r<4;r++){let i=e[t[r]+n];i.rotation.x+=hb(u[r]-i.rotation.x)*l}}dispose(){this.m.dispose(),this.group.removeFromParent()}},wb=t({baa:()=>sx,bark:()=>u8,boing:()=>x8,dig:()=>g8,fanfare:()=>rx,found:()=>nx,gate:()=>ax,howl:()=>f8,lap:()=>w8,munch:()=>C8,paddle:()=>y8,pick:()=>tx,scape:()=>lx,setMusic:()=>s8,setMuted:()=>o8,shake:()=>T8,shutter:()=>ox,sniff:()=>h8,splash:()=>_8,spring:()=>S8,squelch:()=>v8,step:()=>m8,thud:()=>b8,tick:()=>ix,unlock:()=>a8,whine:()=>d8,whoosh:()=>E8}),Tb=null,Eb,e8=null,t8=!1,n8=!0,r8=null;function i8(){if(!Tb){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;Tb=new e,Eb=Tb.createGain(),Eb.gain.value=t8?0:.85;let t=Tb.createDynamicsCompressor();Eb.connect(t),t.connect(Tb.destination),r8=Tb.createBuffer(1,Tb.sampleRate*3,Tb.sampleRate);let n=r8.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}return Tb.state===`suspended`&&Tb.resume().catch(()=>{}),Tb}var a8=()=>{i8(),cx()},o8=e=>{t8=e,Eb&&Eb.gain.setTargetAtTime(e?0:.85,Tb.currentTime,.05)},s8=e=>{n8=e},c8=(e,t,n,r,i,a=1,o)=>{let s=Tb.createBufferSource();s.buffer=r8;let c=Tb.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(n,e),o&&c.frequency.exponentialRampToValueAtTime(o,e+t),c.Q.value=a;let l=Tb.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(Math.max(i,2e-4),e+Math.min(.012,t*.2)),l.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c),c.connect(l),l.connect(Eb),s.start(e,Math.random()*2,t+.05)},l8=(e,t,n,r,i=`sine`,a)=>{let o=Tb.createOscillator(),s=Tb.createGain();o.type=i,o.frequency.setValueAtTime(t,e),a&&o.frequency.exponentialRampToValueAtTime(a,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(r,e+.012),s.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(s),s.connect(Eb),o.start(e),o.stop(e+n+.05)};function u8(e=1,t=1){if(t<.02)return;let n=i8();if(!n)return;let r=n.currentTime,i=.17/Math.sqrt(e),a=n.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.exponentialRampToValueAtTime(.75*t,r+.014),a.gain.exponentialRampToValueAtTime(.32*t,r+i*.55),a.gain.exponentialRampToValueAtTime(1e-4,r+i+.06),a.connect(Eb);let o=n.createOscillator(),s=n.createOscillator();o.type=s.type=`sawtooth`;for(let[t,n]of[[o,1],[s,1.51]])t.frequency.setValueAtTime(230*e*n,r),t.frequency.exponentialRampToValueAtTime(430*e*n,r+.035),t.frequency.exponentialRampToValueAtTime(170*e*n,r+i+.05);let c=n.createBufferSource();c.buffer=r8;let l=n.createGain();l.gain.value=.55,c.connect(l);for(let[t,c,u]of[[620,4,1],[1250,5,.75],[2500,5,.25]]){let d=n.createBiquadFilter();d.type=`bandpass`,d.Q.value=c,d.frequency.setValueAtTime(t*.7*e**.5,r),d.frequency.exponentialRampToValueAtTime(t*1.15*e**.5,r+.04),d.frequency.exponentialRampToValueAtTime(t*.65*e**.5,r+i);let f=n.createGain();f.gain.value=u,o.connect(d),s.connect(d),l.connect(d),d.connect(f),f.connect(a)}for(let e of[o,s,c])e.start(r),e.stop(r+i+.1)}function d8(e=1,t=.12){let n=i8();if(!n)return;let r=n.currentTime;l8(r,900*e,.35,t,`triangle`,1350*e),l8(r+.3,1300*e,.4,t*.8,`triangle`,760*e)}function f8(e=1){let t=i8();if(!t)return;let n=t.currentTime,r=t.createOscillator(),i=t.createGain(),a=t.createBiquadFilter();r.type=`sawtooth`,a.type=`lowpass`,a.frequency.value=900*e,r.frequency.setValueAtTime(230*e,n),r.frequency.exponentialRampToValueAtTime(480*e,n+.6),r.frequency.setValueAtTime(480*e,n+1.6),r.frequency.exponentialRampToValueAtTime(260*e,n+2.6),i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(.25,n+.4),i.gain.setValueAtTime(.25,n+1.7),i.gain.exponentialRampToValueAtTime(1e-4,n+2.7),r.connect(a),a.connect(i),i.connect(Eb),r.start(n),r.stop(n+2.8)}var p8=e=>(...t)=>{let n=i8();n&&e(n.currentTime,...t)},m8=p8((e,t=`grass`,n=1)=>{let[r,i,a]={grass:[2600,.8,.03],sand:[1300,.7,.045],snow:[900,1.4,.075],wood:[320,2.5,.16],water:[900,.8,.1],path:[1900,.9,.045]}[t];c8(e,.07,r*(.85+Math.random()*.3),`bandpass`,a*n,i)}),h8=p8(e=>{for(let t=0;t<4;t++)c8(e+t*.17,.1,2800,`bandpass`,.1,1.2,1800)}),g8=p8(e=>{c8(e,.12,1700,`bandpass`,.14,.8,600)}),_8=p8((e,t=1)=>{c8(e,.5,1500,`bandpass`,.32*t,.6,500),c8(e+.04,.35,4200,`highpass`,.1*t)}),v8=p8((e,t=1)=>{c8(e,.13,520,`bandpass`,.17*t,1.6,240),c8(e+.05,.09,1300,`bandpass`,.07*t,1.2,600)}),y8=p8(e=>c8(e,.22,700,`bandpass`,.1,.9,1200)),b8=p8(e=>{l8(e,120,.12,.16,`sine`,50),c8(e,.08,800,`lowpass`,.1)}),x8=p8((e,t=1)=>{l8(e,200,.12,.18*t,`sine`,90),c8(e,.05,900,`bandpass`,.12*t)}),S8=p8(e=>{l8(e,180,.32,.2,`sine`,620),l8(e+.03,360,.25,.06,`triangle`,1100)}),C8=p8(e=>{for(let t=0;t<6;t++)c8(e+t*.24,.1,900+t%3*420,`bandpass`,.24,1.2)}),w8=p8(e=>{for(let t=0;t<9;t++)l8(e+t*.16,420,.06,.05,`sine`,900),c8(e+t*.16,.05,1800,`bandpass`,.08,2)}),T8=p8(e=>{for(let t=0;t<11;t++)c8(e+t*.085,.07,1500+t%2*900,`bandpass`,.13,.9)}),E8=p8(e=>c8(e,.3,500,`bandpass`,.16,1.2,1600)),ex=(e,t,n=.12,r=.9)=>{l8(e,t,r,n),l8(e,t*2.01,r*.5,n*.35),l8(e,t*3.98,r*.2,n*.14)},tx=p8(e=>{ex(e,784),ex(e+.08,1175)}),nx=p8(e=>[523,659,784,1047].forEach((t,n)=>ex(e+n*.09,t,.14))),rx=p8(e=>[[523,0],[659,.13],[784,.26],[1047,.42],[784,.6],[1047,.74],[1319,.9]].forEach(([t,n])=>{ex(e+n,t,.15,1.2),ex(e+n,t/2,.08,1)})),ix=p8(e=>l8(e,900,.05,.05)),ax=p8((e,t=0)=>ex(e,523*2**([0,2,4,7,9,12,14,16,19][t%9]/12),.15)),ox=p8(e=>{c8(e,.03,4e3,`highpass`,.25),c8(e+.09,.05,2500,`highpass`,.18)}),sx=p8((e,t=1)=>{if(t<.03)return;let n=Tb.createOscillator(),r=Tb.createOscillator(),i=Tb.createGain(),a=Tb.createGain(),o=Tb.createBiquadFilter(),s=.85+Math.random()*.4;n.type=`sawtooth`,n.frequency.setValueAtTime(360*s,e),n.frequency.linearRampToValueAtTime(300*s,e+.7),r.frequency.value=9,i.gain.value=32,r.connect(i),i.connect(n.frequency),o.type=`bandpass`,o.frequency.value=1100,o.Q.value=1.3,a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.13*t,e+.06),a.gain.exponentialRampToValueAtTime(1e-4,e+.75),n.connect(o),o.connect(a),a.connect(Eb),n.start(e),r.start(e),n.stop(e+.8),r.stop(e+.8)});function cx(){if(e8||!Tb)return;let e=(e,t,n=.5)=>{let r=Tb.createBufferSource();r.buffer=r8,r.loop=!0;let i=Tb.createBiquadFilter();i.type=e,i.frequency.value=t,i.Q.value=n;let a=Tb.createGain();return a.gain.value=0,r.connect(i),i.connect(a),a.connect(Eb),r.start(),{g:a,b:i}};e8={wind:e(`bandpass`,380,.4),sea:e(`lowpass`,620),fall:e(`bandpass`,1100,.3),rain:e(`bandpass`,2300,.25),drip:e(`highpass`,5200),t:0,bird:2,note:4,cr:0}}function lx(e,{sea:t,fall:n,night:r,height:i,speed:a,forest:o,rain:s=0}){if(!e8||!Tb||t8)return;e8.t+=e;let c=Tb.currentTime,l=(e,t)=>e.g.gain.setTargetAtTime(t,c,.4);if(l(e8.wind,.022+i*.07+a*.045),l(e8.sea,t*(.1+.08*Math.sin(e8.t*.75))),l(e8.fall,n*.13),l(e8.rain,s*.085),l(e8.drip,s*.022),e8.bird-=e,e8.bird<0){if(r<.5&&s>.4)e8.bird=3;else if(r<.5){e8.bird=1.2+Math.random()*(5-o*3);let e=2200+Math.random()*2200,t=2+Math.floor(Math.random()*4),n=Math.random();for(let r=0;r<t;r++)l8(c+r*.13,e*(1+r%2*.12),.09,.016,`sine`,e*(n<.5?1.25:.82))}else{e8.bird=.5+Math.random()*.8;for(let e=0;e<4;e++)l8(c+e*.045,4300,.03,.01,`sine`)}}if(n8&&(e8.note-=e,e8.note<0)){let e=r>.5?[220,261.6,329.6,392,440]:[261.6,293.7,329.6,392,440,523.3,587.3],t=e8.li=Math.max(0,Math.min(e.length-1,(e8.li??3)+Math.round((Math.random()-.5)*4)));ex(c,e[t],.028,2.4),Math.random()<.35&&ex(c,e[Math.max(0,t-2)]/2,.024,3),e8.note=[.45,.45,.9,.9,1.8,3.6][Math.floor(Math.random()*6)]}}var ux=15,dx=Math.PI*2,fx=new q,px=e=>e[Math.floor(Math.random()*e.length)],mx=[5978656,4861464,7161896],hx=new q(0,1,0);function gx(e,t,n,r,i,a,o){function s(o,s,u,d){let f=o.group.position,p=.8+o.size*.4,m=s.speed*p,h=o.state===`swim`;o.act&&[`dig`,`eat`,`drink`,`roll`,`dead`,`belly`,`flip`,`spin`,`shake`,`bow`,`pick`,`stand`,`howl`,`pet`].includes(o.act.name)&&(m=0),m>.3&&(o.state===`sit`||o.state===`lie`||o.state===`sleep`)&&(o.state=`idle`),(o.k.lie>.55||o.k.sit>.65)&&(m*=.15),h&&(m=Math.min(m,2.7));let g=Math.sin(o.group.rotation.y),_=Math.cos(o.group.rotation.y),v=(e.heightAt(f.x+g*.6,f.z+_*.6)-e.heightAt(f.x,f.z))/.6;!h&&!o.air&&(m*=X(1.08-Math.max(0,v)*.55,.3,1.1));let y=m>.05?hb(s.yaw-o.group.rotation.y):0,b=d2(9,4.6,X(o.speed/9,0,1)),x=X(y*7,-b,b);o.turn=mb(o.turn,x,14,u),o.group.rotation.y=hb(o.group.rotation.y+o.turn*u),m*=d2(1,.35,X((Math.abs(y)-.6)/1.6,0,1)),o.speed=mb(o.speed,m,m>o.speed?4.2:6.5,u),o.speed<.04&&(o.speed=0);let S=f.x,C=f.z;if(f.x+=Math.sin(o.group.rotation.y)*o.speed*u,f.z+=Math.cos(o.group.rotation.y)*o.speed*u,!h&&!o.air&&f.y<e.heightAt(f.x,f.z)+.3){e.normalAt(f.x,f.z,fx);let t=Math.hypot(fx.x,fx.z),n=t/fx.y;if(n>1.02){let e=-fx.x/t,r=-fx.z/t,i=(f.x-S)*e+(f.z-C)*r,a=Math.max(0,i)+(n-1.02)*2.5*u;f.x-=e*a,f.z-=r*a}}if(o.hit=t.resolve(f,.16+o.size*.26,f.y,o.height),Math.hypot(f.x,f.z)>296){let e=296/Math.hypot(f.x,f.z);f.x*=e,f.z*=e}e.heightAt(f.x,f.z)<e.waterAt(f.x,f.z)-7.5&&(f.x=S,f.z=C,o.hit=!0);let w=t.ground(f.x,f.z,f.y),T=e.waterAt(f.x,f.z),E=o.height*.5;if(o.air){if(o.vy-=ux*u,f.y+=o.vy*u,T-w>E&&f.y<T-E)o.air=!1,o.state=`swim`,l(o,T,1);else if(f.y<=w){if(f.y=w,o.air=!1,o.vy<-2&&(o.landed=1),t.bouncy(f.x,f.z,w)){o.air=!0,o.vy=X(1.5-o.vy*.86,5,9.6),o.bounced=1,d&&S8();return}o.vy<-3&&(b8(),d&&!a.at(f.x,f.z)&&r.burst(`puff`,f.x,w+.05,f.z,5,{speed:.8,up:.3,size:.35,life:.6,a:.4,color:0xd9ccb0,grow:1})),o.vy=0}}else T-w>E?(o.state!==`swim`&&(o.state=`swim`,l(o,T,X(o.speed/4,.3,1))),f.y=mb(f.y,T-E*1.04,9,u),o.wet=1,o.paws=0,o.dirt=mb(o.dirt,0,1.5,u),o.mud=mb(o.mud,0,.9,u),o.stroke=(o.stroke||0)-u,o.stroke<0&&(o.stroke=.75,n.ripple(f.x,f.z,.5),d&&y8())):(o.state===`swim`&&(o.state=`idle`,o.shakeIn=1.1),w<f.y-.4?(o.air=!0,o.vy=0):f.y=w>f.y?mb(f.y,w,24,u):Math.max(w,f.y-9*u),!o.air&&t.bouncy(f.x,f.z,w)&&(o.air=!0,o.vy=4.6,d&&S8()));if(o.air||o.state===`swim`)o.slope(0,0,u);else{let e=o.group.rotation.y,n=Math.sin(e),r=Math.cos(e),i=.62*o.size,a=(e,n)=>t.ground(e,n,f.y);o.slope((a(f.x+n*i,f.z+r*i)-a(f.x-n*i,f.z-r*i))/(2*i),(a(f.x+r*i*.6,f.z-n*i*.6)-a(f.x-r*i*.6,f.z+n*i*.6))/(1.2*i),u)}if(o.wet>0&&o.state!==`swim`&&(o.shakeIn!==void 0&&(o.shakeIn-=u)<0&&o.speed<1&&!o.act&&(o.shakeIn=void 0,o.state=`idle`,d&&T8(),o.play(`shake`,1.15,()=>{o.wet*=.25,o.mud*=.75}),o.spray=1),o.wet=Math.max(0,o.wet-u*.012)),o.spray>0){o.spray-=u;for(let e=0;e<3;e++){let t=Math.random()*6.28;r.add(`drop`,f.x+Math.cos(t)*.2,f.y+o.height*.6,f.z+Math.sin(t)*.2,{vx:Math.cos(t)*2.6,vz:Math.sin(t)*2.6,vy:1.6+Math.random()*1.5,g:9,size:.06,life:.7,color:o.mud+o.dirt>.5&&e?px(mx):0xdff2f8,a:.9})}}if(!o.air&&o.state!==`swim`&&o.speed>.4){let s=Math.floor(o.ph*(o.speed>6?2:4));if(s!==o.q){o.q=s;let l=t.surface(f.x,f.z),u=l===`water`,p=a.at(f.x,f.z);if(p?c(o,p,X(o.speed/6,.25,1),d):d&&m8(l,d*X(.5+o.speed/9,0,1.2)),u)n.ripple(f.x,f.z,.35),r.burst(`drop`,f.x,T,f.z,o.speed>3?5:2,{speed:1.2,up:1.6,g:8,size:.06,life:.5,color:0xe6f5f8,a:.85}),o.wet=Math.max(o.wet,.25);else if(!p){if(o.paws>0||l===`sand`||l===`snow`){let t=s%2?1:-1,n=o.group.rotation.y,r=f.x+Math.cos(n)*t*.1*o.size/.5,a=f.z-Math.sin(n)*t*.1*o.size/.5,c=l===`wood`,u=o.paws>0&&l!==`sand`;i(r,c?f.y:e.heightAt(r,a),a,n,.15*o.size/.5,c?hx:e.normalAt(r,a,fx),u?3809810:void 0,u?.25+.65*o.paws:void 0),o.paws=Math.max(0,o.paws-.028)}o.speed>5&&r.add(`puff`,f.x,f.y+.06,f.z,{vy:.3,size:.4,grow:1.4,life:.55,a:l===`snow`?.55:l===`grass`?.12:.32,color:l===`snow`?0xffffff:0xd8c49a})}}}}function c(e,t,n,i,a){let s=e.group.position,c=s.y+.05;e.group.rotation.y;let l=t.mud?mx:[0xe6f5f8,0xcfe6ee];i&&(a?_8(t.mud?.5:.6):t.mud?v8(i*(.5+n)):m8(`water`,i*(.5+n))),r.burst(`drop`,s.x,c,s.z,a?26:Math.round(3+7*n),{speed:a?2.6:.7+1.5*n,up:a?3.2:1.1+1.7*n,g:9,r:a?.35:.2,size:a?.15:.11,life:.75,color:l,a:.95}),t.mud?(e.paws=1,e.dirt=Math.min(1,e.dirt+.05+.1*n+(a?.35:0)),e.mud=Math.max(e.mud,Math.min(.62,e.mud+.035*n+(a?.22:0)))):(e.wet=Math.min(1,Math.max(e.wet,.25)+(a?.3:.03)),e.paws=0,e.dirt=Math.max(0,e.dirt-.05)),(e.shakeIn===void 0||e.shakeIn<1.2)&&(e.shakeIn=1.2+Math.random()),e.wet=Math.max(e.wet,.2),e.happy=1,a&&o?.(e,t)}return function(e,t,n,r=0){let i=e.group.position,o=i.x,l=i.y,u=i.z,d=e.group.rotation.y;if(Number.isFinite(t.yaw+t.speed)||(t={yaw:d,speed:0}),s(e,t,n,r),e.landed){e.landed=0;let t=a.at(i.x,i.z);t&&c(e,t,1,r,!0)}Number.isFinite(i.x+i.y+i.z+e.group.rotation.y+e.speed+e.turn)||(i.set(o,l,u),e.group.rotation.y=d,e.speed=e.turn=e.vy=0,e.air=!1)};function l(e,t,i){let a=e.group.position;i>.35&&_8(i*.8),n.ripple(a.x,a.z,1),r.burst(`drop`,a.x,t+.05,a.z,Math.round(18*i),{speed:2.2*i,up:3*i,g:9,r:.3,size:.09,life:.8,color:0xe6f5f8,a:.9})}}var _x=class{constructor(e,t){this.d=e,this.slot=t,this.t=Math.random()*3,this.goal=null,this.stuck=0,this.side=t%2?1:-1,this.hop=0,this.react=0,this.free(),this.greet=20}free(){this.with=!1,this.mode=null,this.plan=null,this.pause=0,this.goal=null,this.d.act&&(this.d.act=null),this.d.state!==`swim`&&(this.d.state=`idle`)}choose(e,t){let n=this.d.group.position,r=e.lead.group.position,i=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),a=e.plans.filter(e=>e&&e!==this.plan),o=i(n,r)>62,s=e=>e.place===`home`,c=e.hobbies.filter(e=>e!==this.plan?.h&&!a.some(t=>t.h===e||i(t.h.p,e.p)<9));c.length||(c=e.hobbies);let l=t?c.filter(s):o?c.filter(e=>i(e.p,r)>62&&a.filter(t=>t.h.place===e.place).length<1):c.filter(e=>i(e.p,n)<75);l.length||(l=c);let u=px(l);this.plan={h:u,on:!1,t:45,k:0},this.goal=null,o&&i(u.p,r)>62&&(e.place(this.d,u.p.x,u.p.z),this.begin())}begin(){let e=this.plan;e.on=!0,e.k=0,e.t={nap:40,watch:24,dig:22,sniff:22,roll:14,zoom:13,splash:24,kick:30}[e.h.kind]*(.7+Math.random()*.7)}far(e,t){this.plan||this.choose(t),this.plan.on||this.begin(),(this.plan.t-=e)<0&&this.choose(t)}want(e,t){let n=this.d,r=n.group.position,i=t.lead.group.position,a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o),c={yaw:n.group.rotation.y,speed:0};this.hop-=e,this.greet-=e;let l=(e,t,n,i=.4)=>{let a=e-r.x,o=t-r.z,s=Math.hypot(a,o);return s<i||(c.yaw=Math.atan2(a,o),c.speed=Math.min(n,.7+s*2),!1)},u=(e,t)=>{c.yaw=Math.atan2(e-r.x,t-r.z),Math.abs(hb(c.yaw-n.group.rotation.y))>.5&&(c.speed=.35)},d=t.ball;if(n.lookAt=null,d.for===n&&d.mode===`free`)return this.react+=e,this.react>.5&&(n.state=n.state===`swim`?`swim`:`idle`,n.lookAt=d.pos,l(d.pos.x,d.pos.z,7.8,.1),Math.hypot(d.pos.x-r.x,d.pos.z-r.z)<.55&&Math.abs(d.pos.y-r.y)<.8&&t.take(n)),this.finish(c,e);if(d.mode===`held`&&d.by===n)return this.react=0,l(i.x,i.z,6.5,1.35)&&(t.drop(n),this.pause=3),this.finish(c,e);if(this.react=0,this.mode===`tag`){let l=this.home,d=Math.hypot(r.x-l.x,r.z-l.z),f=Math.atan2(-a,-o);return s<7?(this.jink=(this.jink||0)-e,this.jink<0&&(this.jink=.5+Math.random(),this.bend=(Math.random()-.5)*1.7),c.yaw=f+this.bend,d>15&&(c.yaw=Math.atan2(l.x-r.x+Math.sin(f+this.side)*9,l.z-r.z+Math.cos(f+this.side)*9)),this.boost=Math.max(0,(this.boost??0)-e),c.speed=this.boost>0?10:s<4?7.4:5.5):(u(i.x,i.z),n.lookAt=t.lead.headPos,!n.act&&Math.random()<e*.6&&n.play(`bow`,1)),c.speed>1&&n.act&&(n.act=null),this.finish(c,e)}if(this.with||n.mode===`follow`){let a=t.lead.speed>.5;if(s>6.5||a&&s>2.4){let n=1.5+this.slot*.7,a=t.lead.group.rotation.y,o=this.side*(.9+this.slot*.25),s=i.x-Math.sin(a)*n+Math.cos(a)*o,u=i.z-Math.cos(a)*n-Math.sin(a)*o,d=Math.hypot(s-r.x,u-r.z);return l(s,u,11,.35),c.speed=X(t.lead.speed+(d-.7)*1.5,0,d>8?11.5:9.6),this.goal=null,this.t=1+Math.random()*2,c.speed<.6&&(c.speed=0),this.finish(c,e)}return this.idle(e,t,c,l,[i.x,i.z],4.5),s<7&&!this.goal&&(n.lookAt=t.lead.headPos),this.finish(c,e)}if(t.yard)return this.idle(e,t,c,l,t.yard,8),s<7&&!this.goal&&(n.lookAt=t.lead.headPos),this.finish(c,e);if(this.greet<0&&s<6&&n.state!==`sleep`&&n.state!==`swim`&&(this.greet=45+Math.random()*40,this.pause=2.6,n.happy=1,n.state=`idle`,n.act=null,n.play(px([`bow`,`bark`,`tilt`,`spin`]),1.3)),s<1.9&&t.lead.speed<.6&&n.state!==`sleep`?(this.near=(this.near||0)+e,this.near<14&&(this.pause=Math.max(this.pause,.8))):s>6&&(this.near=0),this.pause>0)return this.pause-=e,n.lookAt=t.lead.headPos,n.act||u(i.x,i.z),this.finish(c,e);this.plan||this.choose(t,t.first);let f=this.plan,p=f.h;if(f.t-=e,!f.on){n.state=n.state===`swim`?`swim`:`idle`;let i=Math.hypot(p.p.x-r.x,p.p.z-r.z)>14;return l(p.p.x,p.p.z,i?5.2:2,1)?this.begin():f.t<0&&this.choose(t),this.finish(c,e)}if(f.t<0)return n.state=n.state===`swim`?`swim`:`idle`,n.act=null,this.choose(t),this.finish(c,e);if(Math.hypot(p.p.x-r.x,p.p.z-r.z)>9&&p.kind!==`kick`)return l(p.p.x,p.p.z,3),this.finish(c,e);if(f.k-=e,p.kind===`nap`)n.state=f.t>36?`lie`:`sleep`;else if(p.kind===`watch`)n.state=`sit`,f.k<0&&(f.k=6+Math.random()*6,t.night>.5&&Math.random()<.6?n.play(`howl`,2.6):Math.random()<.4?n.play(`bark`,.8):n.play(`tilt`,1.4));else if(p.kind===`dig`){if(n.act){if(n.act.name===`dig`&&Math.random()<e*9){let e=n.group.rotation.y;t.fx.burst(`puff`,r.x+Math.sin(e)*.4,r.y+.1,r.z+Math.cos(e)*.4,3,{speed:1.2,up:1.5,g:5,size:.2,life:.6,a:.8,color:{sand:0xd8bd86,snow:0xffffff}[t.surface(r.x,r.z)]||8017462})}}else f.k<0&&(f.k=2.4+Math.random()*2,n.play(Math.random()<.7?`dig`:`sniff`,2.2))}else if(p.kind===`roll`)!n.act&&f.k<0&&(f.k=2.4+Math.random()*2.5,n.play(px([`roll`,`belly`,`roll`,`shake`]),1.9),p.place===`farm`&&(n.dirt=Math.min(1,n.dirt+.3),n.mud=Math.min(1,n.mud+.3),n.paws=1));else if(p.kind===`zoom`){let e=Math.atan2(r.x-p.p.x,r.z-p.p.z)+this.side*.75;l(p.p.x+Math.sin(e)*5,p.p.z+Math.cos(e)*5,7.4,.1)}else if(p.kind===`splash`)(!this.goal||l(this.goal[0],this.goal[1],4.4,.6))&&(this.goal=[p.p.x+(Math.random()-.5)*9,p.p.z+Math.random()*2.2-1.2,4.4,9]);else if(p.kind===`kick`){let e=t.toy;Math.hypot(e.x-p.p.x,e.z-p.p.z)>16?(u(e.x,e.z),f.k<0&&(f.k=4,n.play(`bark`,.8))):(n.lookAt=e,l(e.x,e.z,4.6,.05))}else this.idle(e,t,c,l,[p.p.x,p.p.z],5,!0);return this.finish(c,e)}idle(e,t,n,r,i,a,o){let s=this.d,c=s.group.position;if(this.goal){(r(this.goal[0],this.goal[1],this.goal[2],.45)||(this.goal[3]-=e)<0)&&(this.goal=null,Math.random()<(o?1:.6)&&s.play(`sniff`,1.8));return}if(s.act||(this.t-=e)>0)return;this.t=(o?1:2.5)+Math.random()*(o?2:5);let l=Math.random()*(o?.5:1),u=Math.random()*dx;if(t.night>.8&&l<.4&&!o)s.state=s.state===`lie`?`sleep`:`lie`;else if(l<.4)s.state=`idle`,this.goal=[i[0]+Math.cos(u)*a*(.4+Math.random()*.6),i[1]+Math.sin(u)*a*(.4+Math.random()*.6),Math.random()<.3?4.5:1.3,6];else if(l<.52)s.state=`sit`;else if(l<.62)s.state=`lie`;else if(l<.76)s.state=`idle`,s.play(`sniff`,2);else if(l<.88){let e=px(t.others.filter(e=>e!==s&&e.group.position.distanceTo(c)<8));if(s.state=`idle`,e){let t=e.group.position;n.yaw=s.group.rotation.y=Math.atan2(t.x-c.x,t.z-c.z)}s.play(`bow`,1.6)}else l<.95?s.play(`roll`,1.8):s.play(`bark`,.8)}finish(e,t){let n=this.d;return e.speed>1&&n.hit?(this.stuck+=t,this.hop<0&&!n.air&&(this.hop=1.6,n.air=!0,n.vy=5.6)):this.stuck=Math.max(0,this.stuck-t*.5),this.stuck>.3&&(e.yaw+=this.side*Math.min(1.5,this.stuck*1.6)),this.stuck>2.5&&(this.stuck=.31,this.side*=-1),e}},vx=(e,t=.6,n={})=>new mp({color:e,roughness:t,...n}),Q=(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0,l)=>{let u=new pc(t,n);return u.position.set(r,i,a),u.rotation.set(o,s,c),l&&u.scale.set(...l),u.castShadow=!0,e.add(u),u},yx={bandana:0xc8332b,bow:3110080,bell:6964006,medal:3104688},bx=(e,t,n,r,i=10)=>{let a=new Tf(e,t,i,i),o=a.attributes.position,s=new q;for(let n=0;n<o.count;n++)r(s.fromBufferAttribute(o,n),e,t),o.setXYZ(n,s.x,s.y,s.z);return a.computeVertexNormals(),new pc(a,vx(n,.85,{side:2}))},xx=[[`head`,`Hats`],[`face`,`Glasses`],[`neck`,`Neck`],[`back`,`Capes and wings`]],Sx=[{id:`bandana`,slot:`neck`,icon:`🧣`,name:`Red bandana`,how:`Find 3 golden bones`,ok:e=>e.bones.length>=3},{id:`bow`,slot:`neck`,icon:`🎀`,name:`Bow tie`,how:`Bring 1 lost puppy home`,ok:e=>e.pups.length>=1},{id:`bell`,slot:`neck`,icon:`🔔`,name:`Shepherd’s bell`,how:`Herd all 8 sheep into the pen`,ok:e=>e.herded},{id:`medal`,slot:`neck`,icon:`🏅`,name:`Gold medal`,how:`Finish the agility course`,ok:e=>e.course>0},{id:`flowers`,slot:`head`,icon:`🌸`,name:`Flower crown`,how:`Find every bone at Honey’s Home`,place:`home`},{id:`sunhat`,slot:`head`,icon:`👒`,name:`Straw hat`,how:`Find every bone at the farm`,place:`farm`},{id:`party`,slot:`head`,icon:`🥳`,name:`Party hat`,how:`Find every bone at the park`,place:`park`},{id:`wizard`,slot:`head`,icon:`🧙`,name:`Wizard hat`,how:`Find every bone in the forest`,place:`forest`},{id:`beanie`,slot:`head`,icon:`🧶`,name:`Woolly beanie`,how:`Find every bone on Snowy Peak`,place:`snow`},{id:`crown`,slot:`head`,icon:`👑`,name:`Royal crown`,how:`Bring all 5 puppies home`,ok:e=>e.pups.length>=5},{id:`shades`,slot:`face`,icon:`🕶️`,name:`Cool shades`,how:`Find every bone at the beach`,place:`beach`},{id:`hearts`,slot:`face`,icon:`😍`,name:`Heart glasses`,how:`Visit all 8 places`,ok:e=>e.places.length>=8},{id:`cape`,slot:`back`,icon:`🦸`,name:`Super cape`,how:`Find every bone on the savanna`,place:`savanna`},{id:`fairy`,slot:`back`,icon:`🧚`,name:`Fairy wings`,how:`Find every bone at the lake`,place:`lake`},{id:`captain`,slot:`head`,icon:`⚓`,name:`Captain’s hat`,how:`Finish the lake regatta`,ok:e=>e.dash.boat>0},{id:`pirate`,slot:`head`,icon:`🏴‍☠️`,name:`Pirate hat`,how:`Dig up 20 treasures`,ok:e=>e.finds.length>=20},{id:`chef`,slot:`head`,icon:`🧑‍🍳`,name:`Chef’s hat`,how:`Taste all 8 snacks`,ok:e=>e.snacks.length>=8},{id:`phones`,slot:`head`,icon:`🎧`,name:`Headphones`,how:`Do 5 flips on a ride`,ok:e=>e.n.tricks>=5},{id:`halo`,slot:`head`,icon:`😇`,name:`Helper’s halo`,how:`Do all 10 helping jobs`,ok:e=>e.jobs.length>=10},{id:`goggles`,slot:`face`,icon:`🥽`,name:`Snow goggles`,how:`Finish the snow slide`,ok:e=>e.dash.sled>0},{id:`shower`,slot:`head`,icon:`🛁`,name:`Shower cap`,how:`Wash your dogs 3 times`,ok:e=>e.n.washed>=3},{id:`ribbon`,slot:`head`,icon:`🎀`,name:`Pink ribbon`,how:`Brush your dogs 3 times`,ok:e=>e.n.brushed>=3},{id:`bee`,slot:`back`,icon:`🐝`,name:`Bee wings`,how:`Boop 10 butterflies`,ok:e=>e.n.flies>=10},{id:`rocket`,slot:`back`,icon:`🚀`,name:`Rocket pack`,how:`Dig up all 40 treasures`,ok:e=>e.finds.length>=40}],Cx={bandana(e){let t=bx(.3,.24,0xc8332b,(e,t,n)=>{let r=(e.y+n/2)/n;e.x*=r,e.z=.175-e.x*e.x*2.6+(r-1)*.03,e.y-=.16});t.rotation.x=-.12,e.add(t);for(let[t,n]of[[0,-.1],[-.06,-.07],[.06,-.07],[0,-.18]])Q(e,new cu(.012,10),vx(0xffffff),t,n-.02,.183-t*t*2.6+n*.1)},bow(e){for(let t of[-1,1])Q(e,E4([{a:[0,0,0],b:[t*.075,.018,0],r:.018,r2:.036,c:4032214},{a:[0,0,0],b:[t*.075,-.022,0],r:.018,r2:.036,c:4032214}],.009,.03),new mp({vertexColors:!0,roughness:.6}),0,-.095,.17);Q(e,new np(.026,12,10),vx(2448540),0,-.095,.18)},bell(e){let t=vx(0xe0b040,.25,{metalness:.5});Q(e,new lu(.028,.055,.075,18),t,0,-.14,.15),Q(e,new np(.029,14,8),t,0,-.102,.15),Q(e,new np(.016,10,8),t,0,-.182,.15)},medal(e){let t=vx(0xf0c040,.22,{metalness:.5});Q(e,new lu(.06,.06,.012,26),t,0,-.155,.165,Math.PI/2-.1),Q(e,new wf(.032),vx(0xfff0b0,.3),0,-.155,.172,0,0,0,[1,1,.25])},flowers(e){Q(e,new rp(.118,.012,6,30),vx(5214010),0,-.02,0,Math.PI/2-.12);let t=[0xe86a97,0xf6f1e6,0xf2b632,0xa06ad0,0xf08a5a];for(let n=0;n<11;n++){let r=n/11*6.283,i=Math.sin(r)*.118,a=Math.cos(r)*.118;for(let r=0;r<5;r++)Q(e,new np(.015,8,6),vx(t[n%5],.8),i+Math.cos(r*1.257)*.018,-.005-a*.12+Math.sin(r*1.257)*.004,a+Math.sin(r*1.257)*.018,0,0,0,[1,.6,1]);Q(e,new np(.011,8,6),vx(0xf6d860),i,.006-a*.12,a)}},sunhat(e){let t=vx(0xe2c27a,.95);Q(e,new lu(.27,.275,.01,34),t,0,0,0,-.12),Q(e,new lu(.095,.125,.1,26),t,0,.05,-.006,-.12),Q(e,new np(.095,22,10,0,6.3,0,1.57),t,0,.099,-.012,-.12,0,0,[1,.35,1]),Q(e,new lu(.122,.128,.032,26),vx(0xc8332b),0,.022,-.003,-.12)},party(e){Q(e,new uu(.085,.25,26),vx(3114680,.5),0,.105,-.02,-.16);for(let t=0;t<14;t++){let n=t%5/5,r=t*2.4,i=.086*(1-n)*.98;Q(e,new np(.011,8,6),vx([0xf2b632,0xe86a97,0xffffff][t%3]),Math.sin(r)*i,-.01+n*.24,-.02+Math.cos(r)*i-n*.035)}Q(e,new Cf(.032,1),vx(0xf2b632,.9),0,.235,-.04)},wizard(e){let t=vx(3816076,.8);Q(e,new lu(.22,.225,.01,32),t,0,0,0,-.12);let n=new uu(.115,.36,24,8),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=(r.getY(e)+.18)/.36;r.setZ(e,r.getZ(e)-t*t*.1)}n.computeVertexNormals(),Q(e,n,t,0,.18,0,-.12),Q(e,new lu(.108,.117,.03,24),vx(0xf2c84a,.4),0,.022,0,-.12);for(let t=0;t<8;t++){let n=t*2.4,r=.2+t%4*.16;Q(e,new wf(.015),vx(0xf2d870,.4,{emissive:6967312}),Math.sin(n)*.115*(1-r),r*.36,Math.cos(n)*.115*(1-r)-r*r*.1-r*.04,0,n,0,[1,1,.4])}},beanie(e){let t=vx(0xc8433a,1),n=vx(0xf3efe6,1);Q(e,new np(.135,26,14,0,6.3,0,1.6),t,0,-.035,-.01,-.12,0,0,[1,.95,1]),Q(e,new rp(.128,.024,10,30),n,0,-.03,-.008,Math.PI/2-.12),Q(e,new Cf(.042,2),n,0,.11,-.03)},crown(e){let t=vx(0xf0be3c,.22,{metalness:.55,emissive:3810816});Q(e,new lu(.108,.1,.05,28,1,!0),t,0,0,0,-.1).material.side=2;for(let n=0;n<7;n++){let r=n/7*6.283,i=Math.sin(r)*.107,a=Math.cos(r)*.107;Q(e,new uu(.03,.07,4),t,i,.055+a*.1,a,0,r,0,[1,1,.35]),Q(e,new np(.011,8,6),vx([0xd8334a,3832536,3844192][n%3],.15),i*1.02,0+a*.1,a*1.02),Q(e,new np(.009,8,6),t,i,.094+a*.1,a)}},shades(e){let t=vx(1052692,.12);for(let n of[-1,1])Q(e,new np(.05,20,14),t,n*.075,0,.02,0,n*.55,0,[1,.78,.22]),Q(e,new ou(.008,.012,.15),t,n*.128,.012,-.055,0,n*.12);Q(e,new ou(.07,.012,.012),t,0,.018,.045)},hearts(e){let t=vx(0xe8486a,.18),n=new cd;n.moveTo(0,-.045),n.bezierCurveTo(-.07,0,-.055,.055,-.025,.048),n.bezierCurveTo(-.01,.045,0,.03,0,.022),n.bezierCurveTo(0,.03,.01,.045,.025,.048),n.bezierCurveTo(.055,.055,.07,0,0,-.045);let r=new bf(n,{depth:.008,bevelSize:.005,bevelThickness:.005,bevelSegments:2});for(let n of[-1,1])Q(e,r,t,n*.075,0,.022,0,n*.55),Q(e,new ou(.008,.012,.15),t,n*.128,.012,-.055,0,n*.12);Q(e,new ou(.06,.012,.012),t,0,.012,.045)},cape(e){let t=bx(.42,.72,0xc8232b,(e,t,n)=>{let r=(n/2-e.y)/n,i=e.x*(.75+r*.55);e.set(i,.03-i*i*2.6-r*.02,.1-r*.66)},14);t.castShadow=!0,e.add(t),e.userData.cape={mesh:t,base:t.geometry.attributes.position.array.slice()},Q(e,new wf(.075),vx(0xf2c030,.4),0,.034,-.22,Math.PI/2,0,0,[1,1,.12])},fairy(e){let t=e=>new mp({color:e,transparent:!0,opacity:.78,roughness:.15,side:2,emissive:e,emissiveIntensity:.25});e.userData.wings=[];for(let n of[-1,1]){let r=new _i,i=(e,t)=>{let n=new cd;return n.moveTo(0,0),n.bezierCurveTo(e*.3,t*.9,e,t*1.1,e,t*.45),n.bezierCurveTo(e,0,e*.4,-t*.2,0,0),new ep(n,12)};Q(r,i(.42,.42),t(0xf3a8d8),0,0,0,0,0,0,[n,1,1]),Q(r,i(.28,-.22),t(0xb8a4f4),0,.01,-.01,0,0,0,[n,1,1]),r.position.set(n*.02,.02,0),r.rotation.set(-.22,0,0),r.scale.setScalar(1.2),e.add(r),e.userData.wings.push([r,n])}},captain(e){let t=vx(0xf6f3ea,.8),n=vx(2045272,.7);Q(e,new lu(.105,.108,.05,28),n,0,0,-.005,-.12),Q(e,new np(.14,28,12,0,6.3,0,1.57),t,0,.02,-.012,-.12,0,0,[1,.42,1]),Q(e,new lu(.14,.108,.02,28),t,0,.022,-.012,-.12),Q(e,new np(.095,20,8,0,6.3,0,1.57),vx(1316895,.2),0,-.035,.075,.25,0,0,[1,.12,.8]),Q(e,new wf(.022),vx(0xf0c040,.3),0,.01,.106,0,0,0,[1,1,.4])},pirate(e){let t=vx(1908004,.85);t.side=2,Q(e,new np(.115,24,12,0,6.3,0,1.57),t,0,-.01,-.01,-.12,0,0,[1,.8,1]);for(let t of[1,-1]){let n=bx(.46,.15,1908004,(e,t,n)=>{let r=Math.abs(e.x)/(t/2),i=(e.y+n/2)*(1-r*r*.75);e.set(e.x*.92,i-.03+r*r*.05,(.128+i*.25)*(1-r*r*.95))},16);n.rotation.y=t>0?0:Math.PI,n.castShadow=!0,e.add(n)}let n=vx(0xf6f1e6,.6);Q(e,new np(.026,14,10),n,0,.055,.158,0,0,0,[1,.95,.4]);for(let r of[-1,1])Q(e,new np(.007,8,6),t,r*.01,.056,.168),Q(e,new lu(.006,.006,.08,8),n,0,.022,.152,0,0,r*1.15)},chef(e){let t=vx(0xfbfaf5,.9);Q(e,new lu(.102,.098,.09,28),t,0,.025,-.008,-.1);for(let n=0;n<7;n++){let r=n*.898;Q(e,new np(.06,16,12),t,Math.sin(r)*.075,.105,Math.cos(r)*.075-.018)}Q(e,new np(.085,18,12),t,0,.125,-.02)},phones(e){let t=vx(2237998,.35),n=vx(0xe4573d,.4);Q(e,new rp(.135,.014,10,30,Math.PI),t,0,-.045,-.02);for(let r of[-1,1])Q(e,new lu(.048,.048,.035,22),n,r*.14,-.055,-.02,0,0,Math.PI/2),Q(e,new rp(.038,.016,8,22),t,r*.122,-.055,-.02,0,Math.PI/2)},shower(e){let t=vx(9426154,.35);Q(e,new np(.15,26,14,0,6.3,0,1.65),t,0,-.03,-.015,-.12,0,0,[1,.85,1]);for(let t=0;t<18;t++){let n=t*.349;Q(e,new np(.028,10,8),vx(0xf6fbff,.6),Math.sin(n)*.145,-.035-Math.cos(n)*.017,Math.cos(n)*.145-.012)}for(let t=0;t<9;t++){let n=t*2.4,r=.35+t%3*.35;Q(e,new np(.018,8,6),vx(0xf4c430,.6),Math.sin(n)*.15*Math.sin(r),-.03+Math.cos(r)*.128,Math.cos(n)*.15*Math.sin(r)-.025)}},ribbon(e){let t=new mp({vertexColors:!0,roughness:.6});for(let n of[-1,1])Q(e,E4([{a:[0,0,0],b:[n*.1,.045,0],r:.018,r2:.045,c:0xf07aa8},{a:[0,0,0],b:[n*.1,-.015,.01],r:.018,r2:.04,c:0xf07aa8}],.01,.03),t,0,.03,0);Q(e,new np(.032,14,10),vx(0xd84a82),0,.03,.012)},halo(e){Q(e,new rp(.115,.013,12,40),vx(0xffe27a,.3,{emissive:0xffc030,emissiveIntensity:.9}),0,.15,-.02,Math.PI/2-.12)},goggles(e){let t=vx(0xe4573d,.4),n=vx(8376560,.08,{metalness:.3});for(let r of[-1,1])Q(e,new np(.056,20,14),n,r*.072,0,.012,0,r*.55,0,[1,.8,.34]),Q(e,new rp(.052,.012,10,26),t,r*.074,0,.016,0,r*.55,0,[1,.82,1]),Q(e,new ou(.01,.034,.16),t,r*.131,.006,-.06,0,r*.12);Q(e,new ou(.05,.018,.018),t,0,.004,.044)},bee(e){let t=vx(0xf4c430,.8),n=vx(2499100,.8);[t,n,t,n,t].forEach((t,n)=>Q(e,new np(.075,20,12),t,0,.045,.02-n*.045,0,0,0,[1-Math.abs(n-2)*.14,.7-Math.abs(n-2)*.1,.45])),e.userData.wings=[];for(let t of[-1,1]){let n=new _i,r=new mp({color:0xeaf6ff,transparent:!0,opacity:.72,roughness:.1,side:2,emissive:0x9fc8e0,emissiveIntensity:.3});Q(n,new cu(.15,26),r,t*.15,.09,0,0,0,t*.5,[1,.55,1]),Q(n,new cu(.1,22),r,t*.1,0,-.05,0,0,t*.1,[1,.55,1]),n.position.set(t*.03,.07,-.03),n.rotation.x=-.35,e.add(n),e.userData.wings.push([n,t])}},rocket(e){let t=vx(0xd83a32,.3),n=vx(0xf6f3ea,.3),r=vx(9278618,.3,{metalness:.5});for(let i of[-1,1])Q(e,new lu(.052,.052,.24,20),n,i*.062,.07,-.08,Math.PI/2),Q(e,new uu(.052,.09,20),t,i*.062,.07,.085,Math.PI/2),Q(e,new lu(.03,.05,.05,18,1,!0),r,i*.062,.07,-.222,Math.PI/2).material.side=2,Q(e,new ou(.075,.01,.09),t,i*.13,.06,-.15,0,i*.4,0),Q(e,new uu(.03,.13,14),vx(0xffb030,.5,{emissive:0xff7a10,emissiveIntensity:1}),i*.062,.07,-.3,-Math.PI/2);Q(e,new ou(.1,.04,.12),t,0,.05,-.07)}};function wx(e,t={}){for(let t of e.worn||[])t.removeFromParent(),t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())});e.worn=[],e.m.U.uCollar.value.set(yx[t.neck]??e.collar);let n=e.B.shape,r=n.head||1,i=1+((n.girth||1)-1)*1.1,a=e.B.fur;for(let[o]of xx){let s=t[o];if(!Cx[s])continue;let c=new _i;if(Cx[s](c),c.traverse(t=>{t.userData.dog=e}),o===`head`)c.position.set(0,.178*r+a*.35,.09*r),c.rotation.x=-.05,c.scale.setScalar(r*1.06),e.m.bone.head.add(c);else if(o===`face`){let t=e.m.U.uEye.value,n=e.R.head;c.position.set(0,t.y-n.y+.004,t.z-n.z+.012),c.scale.setScalar(r*1.12),e.m.bone.head.add(c)}else o===`neck`?(c.position.set(0,.035,.085),c.scale.setScalar(i*(1.04+a*2.2)),e.m.bone.neck1.add(c)):(c.position.set(0,.175*(1+((n.girth||1)-1)*.7)+a*.8,-.06),c.scale.setScalar(1.05),e.m.bone.chest.add(c));e.worn.push(c)}}function Tx(e,t){for(let n of e.worn||[]){let r=n.userData.cape,i=n.userData.wings;if(r){let n=r.mesh.geometry.attributes.position,i=r.base,a=Math.min(1,e.speed/6);for(let e=0;e<n.count;e++){let r=Math.max(0,.1-i[e*3+2])/.66;n.setY(e,i[e*3+1]+r*(a*.16+Math.sin(t*(5+a*9)-r*5+i[e*3]*5)*(.012+a*.045))-(1-a)*r*r*.03)}n.needsUpdate=!0}if(i)for(let[n,r]of i)n.rotation.z=r*(.25+Math.sin(t*(4+Math.min(20,e.speed*3)))*.28)}}var Ex=q,e5=Math.random,t5=e=>e[Math.floor(e5()*e.length)],n5={home:[[`🧦`,`Lost sock`],[`🔑`,`Old key`],[`🪙`,`Shiny coin`],[`🥄`,`Silver spoon`],[`🧸`,`Tiny teddy`]],beach:[[`🐚`,`Spiral shell`],[`🦀`,`Cheeky crab`],[`⭐`,`Starfish`],[`📜`,`Treasure map`],[`💍`,`Pirate ring`]],park:[[`🧢`,`Blue cap`],[`🎀`,`Pink ribbon`],[`🪀`,`Yo-yo`],[`🎈`,`Red balloon`],[`🔔`,`Little bell`]],farm:[[`🥕`,`Huge carrot`],[`🥔`,`Muddy potato`],[`🌽`,`Golden corn`],[`🪱`,`Wiggly worm`],[`🥚`,`Speckled egg`]],savanna:[[`🪶`,`Long feather`],[`🦖`,`Dinosaur bone`],[`🪲`,`Shiny beetle`],[`🏺`,`Ancient pot`],[`💎`,`Blue crystal`]],forest:[[`🌰`,`Big acorn`],[`🍄`,`Spotty mushroom`],[`🐌`,`Slow snail`],[`🍂`,`Golden leaf`],[`🦉`,`Owl carving`]],lake:[[`🐸`,`Singing frog`],[`🪨`,`Smooth stone`],[`🦆`,`Rubber duck`],[`🐢`,`Sleepy turtle`],[`⚓`,`Tiny anchor`]],snow:[[`🧤`,`Red mitten`],[`🧊`,`Clear ice`],[`⛸️`,`Ice skate`],[`🧣`,`Warm scarf`],[`❄️`,`Perfect snowflake`]]},r5=Object.values(n5).flat().length;function i5(e){let{S:t,T:n,P:r,phys:i,scene:a,fx:o,sfx:s,water:c,puddles:l,zoo:u,dogs:d,pups:f,minds:p,love:m,say:h,big:g,news:_,store:v,setGuide:y,ui:b,placeAt:x}=e,S=()=>e.lead(),C=()=>S().group.position,w=0,T=(e,n=1)=>(t.n[e]=(t.n[e]||0)+n,t.n[e]),E=(e,t=.8,r=14)=>o.burst(`star`,e.x,(e.y??n.heightAt(e.x,e.z))+t,e.z,r,{speed:1.4,up:1.7,g:2,size:.17,life:1,color:[0xffd24a,0xfff0a8,0xe8f46a]}),D=[],O=(e,t,r=1.4,a=.3)=>{for(let o=0;o<700;o++){let s=o*2.4,c=Math.sqrt(o)*.75,l=e+Math.cos(s)*c,u=t+Math.sin(s)*c,d=n.heightAt(l,u);if(d<n.waterAt(l,u)+.35||n.slopeAt(l,u)>a||i.resolve({x:l,z:u},r,d,2.5)||!i.reach(l,u)||D.some(e=>Math.hypot(e.x-l,e.z-u)<e.r+r))continue;let f=new Ex(l,d,u);return D.push({x:l,z:u,r}),n.bare(l,u,r+.3),f}return new Ex(e,n.heightAt(e,t),t)},k=(e,t,n=0,r=0)=>{let i=e.isBuilder===!1?e:e.mesh();return i.position.set(t.x,t.y+r,t.z),i.rotation.y=n,a.add(i),i};for(let e of[r.spots.kennel,r.spots.bed,r.spots.food,r.spots.campfire,r.pen.gate])D.push({x:e.x,z:e.z,r:2.5});for(let t of e.bones.list)D.push({x:t.x,z:t.z,r:1.6});let A=[[-9,23],[-122,74],[60,176]].map(([e,t])=>{let n=O(e,t,1.9,.1),r=new T4;r.add(new lu(1.35,1.35,.04,30),2304046,0,.42,0).add(new rp(1.45,.12,8,34),3114680,0,.42,0,Math.PI/2);for(let e=0;e<6;e++)r.cyl(.04,.04,.42,9278618,Math.cos(e*1.047)*1.42,.2,Math.sin(e*1.047)*1.42);return k(r,n),i.addPlat({x:n.x,z:n.z,ry:0,hw:1.45,hd:1.45,y:n.y+.4,round:1,bounce:1}),n}),j=[[100,58,2.6],[-22,40,1.7],[-128,-20,2],[126,-78,2.2],[70,60,1.8]].map(([e,t,r])=>{let i=O(e,t,r,.16);return i.r=r,n.bare(i.x,i.z,r*.95),l.add(i.x,i.z,r*1.12,!0),i}),M=j[0],N=O(12,21,1.9);{let e=new T4;e.add(new rp(1.35,.17,10,34),0xf2b632,0,.16,0,Math.PI/2).add(new rp(1.35,.15,10,34),3121092,0,.38,0,Math.PI/2).cyl(1.32,1.32,.03,9428204,0,.32,0,0,0,0,30),k(e,N),i.addCircle({x:N.x,z:N.z,r:1.3,y0:N.y-1,y1:N.y+.5})}let P=[[`football`,-128,100,.2,9,.62],[`beach ball`,44,184,.34,3.6,.8],[`football`,4,30,.2,9,.62]].map(([e,t,n,r,i,o])=>{let s=O(t,n,1.6),c=new Cf(r,4),l=new Float32Array(c.attributes.position.count*3),u=new J,d=c.attributes.position;for(let t=0;t<d.count;t++){let n=e===`football`?ee(d.getX(t)/r,d.getY(t)/r,d.getZ(t)/r)?2106410:0xf6f6f2:[0xe4574f,0xfaf6ec,3114680,0xfaf6ec,0xf2b632,0xfaf6ec][Math.floor((Math.atan2(d.getZ(t),d.getX(t))/6.2832+.5)*5.999)];u.set(n).toArray(l,t*3)}c.setAttribute(`color`,new lo(l,3));let f=new pc(c,new mp({vertexColors:!0,roughness:.5}));return f.castShadow=!0,f.position.copy(s),f.position.y+=r,a.add(f),{name:e,m:f,p:f.position,v:new Ex,r,g:i,b:o,home:s.clone(),away:0}});function ee(e,t,n){let r=(1+Math.sqrt(5))/2,i=Math.hypot(1,r);for(let[a,o,s]of[[0,1,r],[0,-1,r],[0,1,-r],[0,-1,-r],[1,r,0],[-1,r,0],[1,-r,0],[-1,-r,0],[r,0,1],[-r,0,1],[r,0,-1],[-r,0,-1]])if((e*a+t*o+n*s)/i>.93)return!0;return!1}let te=O(-128,111,2.4);{let e=new T4,t=0xf6f6f2;for(let n of[-1,1])e.cyl(.06,.06,1.7,t,n*1.7,.85,0).beam([n*1.7,1.7,0],[n*1.7,0,1.1],.03,t);e.beam([-1.7,1.7,0],[1.7,1.7,0],.06,t);for(let n=0;n<=12;n++)e.beam([-1.7+n*.283,1.7,0],[-1.7+n*.283,0,1.1],.008,t,4);for(let n=1;n<6;n++)e.beam([-1.7,1.7-n*.3,n*.19],[1.7,1.7-n*.3,n*.19],.008,t,4);k(e,te);for(let e of[-1,1])i.addCircle({x:te.x+e*1.7,z:te.z,r:.08,y0:te.y-1,y1:te.y+1.7})}let ne=(e,t,n,r,i)=>{let a=O(e,t,1),o=new T4;o.cyl(.26,.2,.05,0xf3efe6,0,.04,0,0,0,0,20);for(let e=0;e<7;e++)o.ball(.055,n[e%n.length],Math.cos(e*2.4)*.028*e,.09,Math.sin(e*2.4)*.028*e,1,8);return k(o,a),{v:a,name:r,icon:i,at:-99}},re=[ne(-9,11,[0x9a4a2a,8206368],`sausages`,`🌭`),ne(34,188,[0xf7efe0,0xf3a8c4,9067066],`ice cream`,`🍦`),ne(-96,82,[0xf2b632,0xc8332b],`picnic`,`🧺`),ne(112,34,[0xc8332b,8826938],`apples`,`🍎`),ne(-146,-34,[5913242,0xb03060],`berries`,`🫐`),ne(132,-100,[0xe0485a,4165450],`watermelon`,`🍉`),ne(-44,-84,[0xe8b070,0xc88a48],`biscuits`,`🍪`),ne(20,-170,[8014378,0xffffff],`hot stew`,`🍲`)],ie=e=>{for(let t=170;t<280;t+=.5)if(n.heightAt(e,t)<-.1)return t;return 210},F=(e,t)=>n.waterAt(e,t)-n.heightAt(e,t),ae=[{id:`surf`,name:`surfboard`,icon:`🏄`,label:`Surf`,max:9.5,acc:1.3,turn:1.9,deck:.09,water:1,ok:(e,t)=>F(e,t)>.35&&n.waterAt(e,t)===0&&Math.hypot(e,t)<292,build:e=>e.add(new su(.33,1.7,5,18),0xf2b632,0,.03,0,Math.PI/2,0,0,[1,1,.13]).box(.07,.012,2.1,0xe4574f,0,.075,0),at:()=>{let e=ie(26);return O(26,e-4,1.2)},launch:()=>[26,ie(26)+7,0]},{id:`sled`,name:`sled`,icon:`🛷`,label:`Sled`,max:13,acc:.5,turn:1.7,deck:.26,snow:1,ok:(e,t)=>F(e,t)<.1,build:e=>{for(let t of[-1,1])e.beam([t*.27,.05,-.62],[t*.27,.05,.6],.03,0xc8332b).beam([t*.27,.05,.6],[t*.27,.3,.86],.03,0xc8332b).box(.05,.16,.05,9067832,t*.27,.13,-.35).box(.05,.16,.05,9067832,t*.27,.13,.35);for(let t=0;t<4;t++)e.box(.15,.035,1.3,0xb98a55,-.24+t*.16,.23,0)},at:()=>{let e=n.piste[14];return O(e.x,e.z,1.2,.6)}},{id:`boat`,name:`little boat`,icon:`🚣`,label:`Boat`,max:5.5,acc:.9,turn:1.3,deck:.26,water:1,sit:1,ok:(e,t)=>F(e,t)>.45&&n.waterAt(e,t)===Z.y,build:e=>{e.add(new np(1,20,10,0,6.3,Math.PI/2,Math.PI/2),3116906,0,.42,0,0,0,0,[.66,.46,1.4]).add(new cu(1,24),0xa98a66,0,.24,0,-Math.PI/2,0,0,[.57,1.28,1]).add(new rp(1,.05,6,30),0xfaf6ec,0,.42,0,Math.PI/2,0,0,[.66,1.4,1]).cyl(.03,.03,1.3,0xb98a55,0,.95,1.05).box(.5,.32,.02,0xe4574f,.26,1.42,1.05)},at:()=>{let e=.9;for(let t=Z.r+10;t>4;t-=.4){let n=Z.x+Math.sin(e)*t,r=Z.z+Math.cos(e)*t;if(F(n,r)>.25)return new Ex(n,Z.y-.12,r)}}},{id:`skate`,name:`skateboard`,icon:`🛹`,label:`Skate`,max:11,acc:1.2,turn:2.4,deck:.19,ok:(e,t)=>F(e,t)<.05,build:e=>{e.box(.34,.035,.95,3114680,0,.16,0).push(0,.195,.55,0,-.35).box(.34,.035,.24,3114680,0,0,0).pop().push(0,.195,-.55,0,.35).box(.34,.035,.24,3114680,0,0,0).pop();for(let t of[-.13,.13])for(let n of[-.34,.34])e.cyl(.055,.055,.06,0xf6f1e6,t,.055,n,0,0,Math.PI/2,12)},at:()=>O(-90,76,1.2)}].map(e=>{let t=new T4;e.build(t);let n=e.at(),r=k(t,n);return r.rotation.order=`YXZ`,e.id===`surf`&&r.rotation.set(0,.6,0),{...e,o:r,home:n.clone(),v:0,yaw:0,vy:0,h:0,spin:0}}),I=null,L=new Ex,R=new bn,oe=new bn,se=new Ex(0,1,0),ce=O(38,-170,1.6,.4),le=O(n.piste[4].x,n.piste[4].z,1.4,.7),ue=O(n.piste[106].x+7,n.piste[106].z,1.6,.5);for(let e of[ce,le,ue]){let t=new T4;t.cyl(.11,.09,3.6,4872806,.9,1.8,0).box(1.7,.1,.12,4872806,.35,3.55,0).beam([-.3,3.5,0],[-.3,2.1,0],.025,2106923).box(1,.08,1,0xc8332b,-.3,2.08,0).box(1,.5,1,0xe4574f,-.3,1,0).box(1.04,.07,1.04,0xfaf6ec,-.3,1.28,0);for(let e of[-.45,.45])for(let n of[-.45,.45])t.cyl(.03,.03,.85,0xfaf6ec,e-.3,1.65,n);k(t,e,.4),i.addCircle({x:e.x,z:e.z,r:.55,y0:e.y-1,y1:e.y+2.2})}let de=t=>{s.whoosh(),e.fade(()=>{x(S(),t.x+1.6,t.z+1.2,0);let r=e.C;r.yaw=Math.atan2(n.piste[16].x-t.x,n.piste[16].z-t.z),r.snap=!0})};function fe(r){let i=S();if(I=r,r.v=0,r.h=0,r.vy=0,r.spin=0,i.act=null,i.air=!1,i.speed=0,i.state=r.sit?`sit`:`idle`,r.launch&&!r.ok(r.o.position.x,r.o.position.z)){let[e,t,n]=r.launch();r.o.position.set(e,0,t),r.yaw=n}else r.yaw=r.id===`sled`?(()=>{let e=r.o.position,t=0,i=1e9;n.piste.forEach((n,r)=>{let a=Math.hypot(n.x-e.x,n.z-e.z);a<i&&(i=a,t=r)});let a=n.piste[Math.min(110,t+5)];return i<9?Math.atan2(a.x-e.x,a.z-e.z):me(e)})():r.id===`boat`?Math.atan2(Z.x-r.o.position.x,Z.z-r.o.position.z):i.group.rotation.y;if(r.id===`boat`)for(let e=0;e<30&&!r.ok(r.o.position.x,r.o.position.z);e++)r.o.position.x+=Math.sin(r.yaw)*.4,r.o.position.z+=Math.cos(r.yaw)*.4;e.C.yaw=r.yaw,s.pick(),E(r.o.position,.5,8),t.seen[`r`+r.id]||(t.seen[`r`+r.id]=1,h({surf:`Steer with the stick. Press Jump to flip off the waves!`,sled:`Point downhill and hold on!`,boat:`Sail around the lake. Look for the ring to race.`,skate:`Roll along and press Jump for a trick!`}[r.id],{time:5})),T(`ride_`+r.id),e.care.gain(i,`fun`,.3),_()}function pe(){let e=I,t=S();if(!e)return;I=null,t.deck=void 0,t.state=`idle`;let r=e.o.position;for(let a of[1.57,-1.57,3.14,0]){let o=r.x+Math.sin(e.yaw+a)*1.1,s=r.z+Math.cos(e.yaw+a)*1.1,c={x:o,z:s};if(!i.resolve(c,.3,r.y,.5)){t.group.position.set(o,Math.max(n.heightAt(o,s),r.y),s);break}}t.air=!0,t.vy=2,_e?.def.ride&&Ce()}let me=e=>(n.normalAt(e.x,e.z,L),Math.atan2(L.x,L.z)),he=(e,t=1.2)=>e.map(([e,r])=>{for(let a=0;a<300;a++){let o=a*2.4,s=Math.sqrt(a)*.6,c=e+Math.cos(o)*s,l=r+Math.sin(o)*s,u=n.heightAt(c,l);if(u>n.waterAt(c,l)+.2&&n.slopeAt(c,l)<.7&&i.reach(c,l)&&!i.resolve({x:c,z:l},t,u,2.5))return new Ex(c,u,l)}return new Ex(e,n.heightAt(e,r),r)}),ge=[{id:`home`,name:`Garden dash`,place:`home`,pts:he([[-12,34],[4,42],[20,34],[34,24],[42,38],[28,52],[8,56],[-10,48]])},{id:`beach`,name:`Beach dash`,place:`beach`,pts:he([[14,178],[28,190],[44,180],[62,190],[80,180],[92,170],[66,168],[40,170]])},{id:`farm`,name:`Farm dash`,place:`farm`,pts:he([[106,46],[98,62],[106,80],[124,84],[140,76],[144,58],[134,44],[116,42]])},{id:`savanna`,name:`Savanna dash`,place:`savanna`,pts:he([[134,-86],[152,-80],[168,-90],[172,-112],[152,-126],[130,-118],[122,-102]])},{id:`forest`,name:`Forest dash`,place:`forest`,pts:he([[-126,-32],[-136,-16],[-152,-8],[-170,-18],[-172,-36],[-156,-50],[-138,-46]])},{id:`surf`,name:`Wave race`,place:`beach`,ride:`surf`,pts:[[26,16],[12,26],[-6,20],[-14,34],[14,42],[42,34],[40,18]].map(([e,t])=>{let n=ie(e)+t;for(;F(e,n)<.6&&n<285;)n++;return new Ex(e,0,Math.min(n,280))})},{id:`sled`,name:`Snow slide`,place:`snow`,ride:`sled`,pts:[20,33,46,58,70,82,94,105].map(e=>n.piste[e].clone().setY(n.heightAt(n.piste[e].x,n.piste[e].z)))},{id:`boat`,name:`Lake regatta`,place:`lake`,ride:`boat`,pts:[.9,1.9,2.9,3.9,4.9,5.7].map((e,t)=>{let n=t%2?10:15;for(;F(Z.x+Math.sin(e)*n,Z.z+Math.cos(e)*n)<.7&&n>3;)n--;return new Ex(Z.x+Math.sin(e)*n,Z.y,Z.z+Math.cos(e)*n)})}].filter(e=>e.pts.length>3),_e=null,ve=new rp(1.5,.09,8,40),ye=(e,t)=>{let n=new pc(ve,new tc({color:e,transparent:!0,opacity:t}));return n.visible=!1,a.add(n),n},be=ge.map(e=>{let t=ye(0xf26a4a,.95);return t.position.copy(e.pts[0]),t.position.y+=1.15,t.rotation.y=Math.atan2(e.pts[1].x-e.pts[0].x,e.pts[1].z-e.pts[0].z),t}),xe=ye(0xffe14a,1),Se=ye(0xffffff,.35);function Ce(t){_e=null,xe.visible=Se.visible=!1,b.goal(null),e.regoal(),t&&h(t)}function we(n){let r=C();if(!_e){for(let n=0;n<ge.length;n++){let i=ge[n],a=i.pts[0],o=Math.hypot(a.x-r.x,a.z-r.z);be[n].visible=o<70&&!e.running(),o<1.6&&!e.running()&&!H&&(i.ride||0)===(I?.id||0)?(_e={def:i,i:1,t:0},y(null),s.gate(0),g(`${i.name}!`,`Follow the yellow rings.`),b.goal({text:`0.0 seconds`,stop:()=>Ce()}),be.forEach(e=>{e.visible=!1})):o<4&&i.ride&&!I&&!t.seen[`d`+i.id]&&(t.seen[`d`+i.id]=1,h(`This race needs the ${ae.find(e=>e.id===i.ride).name}.`))}return}let i=_e.def.pts,a=i[_e.i];_e.t+=n,b.goalText(`${_e.t.toFixed(1)} seconds   ${_e.i} of ${i.length}`),xe.visible=!0,xe.position.set(a.x,a.y+1.1,a.z);let o=i[_e.i-1];xe.rotation.y=Math.atan2(a.x-o.x,a.z-o.z),xe.scale.setScalar(1+Math.sin(w*6)*.05);let c=i[_e.i+1];if(Se.visible=!!c,c&&(Se.position.set(c.x,c.y+1.1,c.z),Se.rotation.y=Math.atan2(c.x-a.x,c.z-a.z)),Math.hypot(a.x-r.x,a.z-r.z)<(_e.def.ride?2.4:1.7)){if(E(a,1),s.gate(_e.i),++_e.i>=i.length){let{def:e,t:n}=_e,r=!t.dash[e.id]||n<t.dash[e.id];r&&(t.dash[e.id]=+n.toFixed(1)),Ce(),m(t.lead,7),s.fanfare(),g(r?`New best time!`:`You finished!`,`${e.name}: ${n.toFixed(1)} seconds`),_()}}else Math.hypot(a.x-r.x,a.z-r.z)>85&&Ce(`Race stopped.`)}let Te=(e,t=.02)=>new pc(E4(e,t,.02),new mp({vertexColors:!0,roughness:.75})),Ee={carrot:()=>Te([{a:[-.16,0,0],b:[.14,0,0],r:.018,r2:.05,c:0xf07a20},{a:[.17,0,0],b:[.27,.03,0],r:.02,c:5216826},{a:[.17,0,0],b:[.26,-.03,.02],r:.018,c:6269506}],.014),stick:()=>Te([{a:[-.3,0,0],b:[.3,.02,0],r:.03,r2:.024,c:8017464},{a:[.08,0,0],b:[.18,.12,.02],r:.018,c:8017464}],.014),paper:()=>Te([{a:[-.17,0,0],b:[.17,0,0],r:.055,c:0xf0ece0},{a:[0,0,0],r:.066,c:0xc8332b,k:.01}]),shell:()=>Te([{a:[0,0,0],r:.09,c:0xf6c9b4},{a:[.07,.02,0],b:[.16,.05,0],r:.05,r2:.015,c:0xf2a88c}]),apple:()=>Te([{a:[0,0,0],r:.09,c:0xd83a32},{a:[0,.09,0],b:[.02,.15,0],r:.012,c:5913120,k:.01}],.015),teddy:()=>Te([{a:[0,0,0],r:.1,c:0xb9824c},{a:[0,.15,0],r:.075,c:0xb9824c},{a:[.06,.22,0],r:.028,c:0x9a683a},{a:[-.06,.22,0],r:.028,c:0x9a683a},{a:[.08,.04,.03],b:[.15,-.02,.05],r:.033,c:0xb9824c},{a:[-.08,.04,.03],b:[-.15,-.02,.05],r:.033,c:0xb9824c},{a:[.06,-.08,.03],b:[.08,-.12,.1],r:.038,c:0xb9824c},{a:[-.06,-.08,.03],b:[-.08,-.12,.1],r:.038,c:0xb9824c},{a:[0,.135,.065],r:.03,c:0xe8cda0}]),fish:()=>et(),egg:()=>Te([{a:[0,0,0],b:[0,.03,0],r:.055,r2:.045,c:0xf6e8cc}],.012),flower:()=>Te([{a:[-.14,0,0],b:[.1,0,0],r:.011,c:5214010},...[0,1,2,3,4].map(e=>({a:[.14,Math.cos(e*1.257)*.045,Math.sin(e*1.257)*.045],r:.034,c:0xe86a97,k:.01})),{a:[.165,0,0],r:.028,c:0xf6d040,k:.005}],.011),hat:()=>Te([{a:[-.13,0,0],b:[.13,0,0],r:.025,c:0xe2c27a},{a:[0,0,-.13],b:[0,0,.13],r:.025,c:0xe2c27a},{a:[0,.04,0],r:.08,c:0xe2c27a}])},et=()=>Te([{a:[-.12,0,0],b:[.1,0,0],r:.03,r2:.06,c:0xf08a3a},{a:[-.13,0,0],b:[-.22,.06,0],r:.02,c:0xf0b060},{a:[-.13,0,0],b:[-.22,-.06,0],r:.02,c:0xf0b060},{a:[.11,.02,.045],r:.013,c:1052688,k:.003},{a:[.11,.02,-.045],r:.013,c:1052688,k:.003}],.014),tt=(e,t,n,r,i,a,o,s,c)=>({id:e,who:t,icon:n,item:r,from:O(...i,.8),to:O(...a,1),ask:o,take:s,thanks:c}),nt=[tt(`snowman`,`Snowman`,`⛄`,`carrot`,[-9,-5],[31,-171],`My nose is wobbly! Please bring me a fresh carrot from Honey’s garden.`,`Take the carrot to the snowman`,`A perfect nose! Thank you!`),tt(`paper`,`Front porch`,`🏡`,`paper`,[9,58],[-3,13],`The newspaper fell off the bike on the south path. Can you fetch it?`,`Bring the newspaper home`,`Good dog! Just in time for coffee.`),tt(`camp`,`Campers`,`🏕️`,`stick`,[-118,-44],[-147,-36],`Our fire is going out! Can you find a big stick by the path?`,`Take the stick to the campfire`,`Now the fire is warm again!`),tt(`cow`,`Daisy the cow`,`🐄`,`apple`,[84,34],[152,44],`Mooo! I can smell an apple near the west road. Yum!`,`Take the apple to Daisy`,`Crunch! Mooo, thank you!`),tt(`teddy`,`Beach family`,`🏖️`,`teddy`,[92,176],[40,184],`Our teddy blew away along the sand. Can you sniff it out?`,`Bring teddy back to the umbrellas`,`Teddy is safe! Big hugs!`),tt(`hen`,`Mother hen`,`🐔`,`egg`,[102,72],[120,28],`Cluck! One of my eggs rolled past the sheep pen!`,`Carry the egg gently to the hen`,`Cluck cluck! You are so gentle.`),tt(`shell`,`Fountain`,`⛲`,`shell`,[10,180],[-102,94],`Drop a pink beach shell in the fountain and make a wish!`,`Take the shell to the fountain`,`Splash! Your wish is on its way.`),tt(`duck`,`Lake ducks`,`🦆`,`flower`,[-70,-52],[-46,-86],`Quack! We want a pink flower from the meadow for our nest.`,`Take the flower to the ducks`,`Quack quack! So pretty!`),tt(`buck`,`Springbok`,`🦌`,`hat`,[112,-62],[142,-104],`The sun is so hot! My straw hat blew away up the road.`,`Take the hat to the springbok`,`Ahh, shade at last!`),tt(`fish`,`Hungry gull`,`🐦`,`fish`,[-40,-100],[66,184],`Squawk! I would love a fish from Mirror Lake!`,`Carry the fish to the beach`,`Gulp! Best lunch ever!`)],z=e=>{let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#fbfdfc`,n.beginPath(),n.arc(64,54,50,0,7),n.fill(),n.beginPath(),n.moveTo(46,96),n.lineTo(82,96),n.lineTo(64,126),n.fill(),n.font=`60px "Apple Color Emoji","Noto Color Emoji",sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,64,58);let r=new nu(t);r.colorSpace=W;let i=new vs(new is({map:r,depthWrite:!1,fog:!1}));return i.scale.setScalar(.8),a.add(i),i};for(let e of nt)e.sign=z(e.icon),e.sign.position.set(e.to.x,e.to.y+1.7,e.to.z),e.m=Ee[e.item](),e.m.castShadow=!0,e.m.scale.setScalar(1.25),e.m.visible=!1,a.add(e.m);let rt=null,B=!1,it=()=>rt&&y(B?{x:rt.to.x,z:rt.to.z,text:rt.take,keep:1}:{x:rt.from.x,z:rt.from.z,text:`Find the ${{paper:`newspaper`,hat:`straw hat`}[rt.item]||rt.item}`,keep:1,stop:V});function V(){rt&&(rt.m.visible=!1,rt=null,B=!1,y(null))}function at(e){rt&&V(),rt=e,B=!1,e.m.visible=!0,e.m.position.set(e.from.x,e.from.y+.35,e.from.z),g(e.who,e.ask,7),s.pick(),it()}let H=null,U=t=>{if(H){if(H.kind===`tag`&&p.get(H.d)?.free(),H.kind===`hide`)for(let e of H.all)e.mode=`yard`,e.state=`idle`;H.fish&&(H.fish.visible=!1),H=null,b.goal(null),e.regoal(),t&&h(t)}},ot=e=>{U(),y(null);let t=e.group.position;H={kind:`tag`,d:e,t:48,c:t.clone()},p.get(e).mode=`tag`,p.get(e).boost=2.5,p.get(e).home=t.clone(),e.state=`idle`,e.play(`bow`,.9),g(`Catch ${e.name}!`,`Ready, steady, go!`),b.goal({text:`Catch!`,stop:()=>U()})},st=()=>{let e=f.filter(e=>e.mode===`yard`);if(!e.length)return h(`Bring a lost puppy home first. Puppies love hide and seek!`);U(),y(null);let t=[[-24,2],[23,14],[-6,-14],[12,-12],[26,-8],[-22,24],[18,34],[-30,18]].sort(()=>e5()-.5);e.forEach((e,n)=>{let r=he([t[n]],.4)[0];x(e,r.x,r.z,e5()*6),e.mode=`hide`,e.state=`lie`}),H={kind:`hide`,all:e,left:[...e],t:120},g(`Hide and seek!`,`${e.length===1?`One puppy is`:`${e.length} puppies are`} hiding near the house. Listen for giggles.`),b.goal({text:`Seek!`,stop:()=>U()})},ct=[r.spots.pier,new Ex(Z.x+9.6,Z.y+.6,Z.z+18.8)],lt=et();lt.visible=!1,lt.scale.setScalar(1.6),a.add(lt);let ut=()=>{let e=S(),t=e.group.rotation.y,r=e.group.position,a=null;for(let e=0;e<16;e++)for(let o of[2.2,3,3.8]){let s=t+e*.393*(e%2?1:-1),c=r.x+Math.sin(s)*o,l=r.z+Math.cos(s)*o;!a&&F(c,l)>.5&&i.ground(c,l,r.y+1)<n.waterAt(c,l)&&(a=[c,l])}return a},dt=()=>{let e=S(),t=e.group.position,n=ut();n&&(U(),e.state=`idle`,e.group.rotation.y=Math.atan2(n[0]-t.x,n[1]-t.z),H={kind:`fish`,t:40,x:n[0],z:n[1],c:t.clone(),w:1.6,a:-1,n:0,fish:lt},g(`Fishing!`,`Press Snap when a fish jumps.`),b.goal({text:`0 fish`,stop:()=>U()}))};function ft(){let n=S(),r=H;n.play(`bark`,.3),r.a>.12&&r.a<.9?(r.n++,T(`fish`),e.care.gain(n,`food`,.08),r.a=-1,r.w=1+e5()*1.4,lt.visible=!1,E(lt.position,0,10),s.found(),s.munch(),m(t.lead,2),h(t5([`Got it!`,`Snap! Yummy!`,`What a catch!`])),r.n>=5&&(U(),g(`Five fish!`,`A true fishing dog.`),s.fanfare()),_()):(s.splash(.4),h(t5([`Too early!`,`Missed! Try again.`])))}function pt(r){let i=H,a=C();if(i.t-=r,i.kind===`tag`){let n=i.d.group.position;if(b.goalText(`Catch ${i.d.name}!   ${Math.min(45,Math.ceil(i.t))}`),i.t<45&&Math.hypot(n.x-a.x,n.z-a.z)<1.15){let n=i.d;U(),T(`tag`),e.care.gain(n,`fun`,.4),e.care.gain(S(),`fun`,.4),n.play(`roll`,1.6),m(t.lead,4),m(d.indexOf(n),4),s.fanfare(),g(`Got you!`,`${n.name} wants to play again soon.`),_()}else i.t<0&&U(`${i.d.name} got away! Try again.`)}else if(i.kind===`hide`){b.goalText(`${i.left.length} still hiding   ${Math.ceil(i.t)}`);for(let e of i.left){e.cry=(e.cry??1)-r;let t=e.group.position,n=Math.hypot(t.x-a.x,t.z-a.z);if(e.cry<0&&(e.cry=3+e5()*3,n<40&&(s.whine(1.8,.14*(1-n/45)),o.add(`note`,t.x,t.y+.9,t.z,{size:.32,vy:.6,life:1.6,color:0xfff0a0,sway:.2}))),n<1.7){e.mode=`yard`,e.state=`idle`,e.play(`spin`,1.2),i.left=i.left.filter(t=>t!==e),s.found(),E(t),h(`Found ${e.name}!`);break}}i.left.length?i.t<0&&U(`Time is up! The puppies win this time.`):(U(),T(`hide`),m(t.lead,6),s.fanfare(),g(`You found everyone!`),_())}else{if(b.goalText(`${i.n} fish   ${Math.ceil(i.t)}`),i.a<0)i.w-=r,i.w<0&&(i.a=0,s.splash(.3),c.ripple(i.x,i.z,1),i.d=e5()*6.28),lt.visible=!1;else{i.a+=r/1.15;let e=n.waterAt(i.x,i.z);lt.visible=!0,lt.position.set(i.x+Math.cos(i.d)*(i.a-.5)*.8,e+Math.sin(i.a*Math.PI)*1.25-.1,i.z-Math.sin(i.d)*(i.a-.5)*.8),lt.rotation.set(0,i.d,(.5-i.a)*2.4,`YXZ`),i.a>1&&(i.a=-1,i.w=.8+e5()*1.6,s.splash(.3),c.ripple(i.x,i.z,.8))}(i.t<0||Math.hypot(a.x-i.c.x,a.z-i.c.z)>3)&&U(i.n?`You caught ${i.n} fish!`:null)}}let mt=(e,t,n,r)=>({place:e,kind:t,p:[`splash`].includes(t)?new Ex(n,0,r):O(n,r,.8)}),ht=[mt(`home`,`dig`,-14,0),mt(`home`,`nap`,5,14),mt(`home`,`zoom`,8,28),mt(`home`,`sniff`,-8,28),mt(`beach`,`dig`,30,184),mt(`beach`,`splash`,46,ie(46)-.5),mt(`beach`,`nap`,50,186),mt(`beach`,`zoom`,70,182),mt(`park`,`kick`,P[0].home.x,P[0].home.z),mt(`park`,`sniff`,-98,100),mt(`park`,`nap`,-112,80),{place:`farm`,kind:`roll`,p:M.clone()},mt(`farm`,`watch`,106,70),mt(`farm`,`dig`,146,60),mt(`savanna`,`zoom`,146,-96),mt(`savanna`,`watch`,130,-106),mt(`forest`,`sniff`,-138,-40),mt(`forest`,`dig`,-156,-14),mt(`lake`,`watch`,-44,-90),mt(`lake`,`nap`,-36,-96),mt(`snow`,`roll`,14,-170),mt(`snow`,`dig`,24,-168)],gt=(e,t)=>()=>({x:e.x,z:e.z,text:t}),_t=e=>t.n[e]||0;return{splat:(e,n)=>{if(e!==S())return;T(`puddles`);let r=j.findIndex(e=>Math.hypot(e.x-n.x,e.z-n.z)<.1);t.splats||(t.splats=[]),r>=0&&!t.splats.includes(r)&&(t.splats.push(r),m(t.lead,3),s.found(),g(`Splat!`,t.splats.length<j.length?`${t.splats.length} of ${j.length} mud puddles splashed.`:`You have jumped in every mud puddle!`),_())},muds:j,options:function(r,a){if(I)return{icon:I.icon,label:`Hop off`,run:pe};let c=S();if(H?.kind===`fish`)return{icon:`🐟`,label:`Snap!`,hot:1,run:ft};if(c.state===`swim`){for(let e of ae)if(e.water&&a(e.o.position,2.2))return{icon:e.icon,label:e.label,hot:1,run:()=>fe(e)};return null}if(rt&&!B&&a(rt.from,1.6))return{icon:`✨`,label:`Pick up`,hot:1,run(){c.play(`pick`,.6),B=!0,s.found(),it()}};if(rt&&B&&a(rt.to,2.2))return{icon:rt.icon,label:`Give`,hot:1,run(){let e=rt;e.m.visible=!1,rt=null,B=!1,y(null),t.jobs.includes(e.id)||t.jobs.push(e.id),c.play(`spin`,1.2),m(t.lead,7),E(e.to,1.2,20),s.fanfare(),g(e.thanks,`${t.jobs.length} of ${nt.length} helping jobs done.`),_()}};for(let e of nt)if(e!==rt&&!t.jobs.includes(e.id)&&a(e.to,2.2))return{icon:e.icon,label:`Help`,hot:1,run:()=>at(e)};for(let e of ae)if(a(e.o.position,1.9))return{icon:e.icon,label:e.label,hot:1,run:()=>fe(e)};if(a(ce,2.3)||a(ue,2.3))return{icon:`🚡`,label:`Lift up`,hot:1,run:()=>de(le)};if(a(le,2.3))return{icon:`🚡`,label:`Lift down`,run:()=>de(ce)};for(let n of d)if(n!==c&&a(n.group.position,1.9)&&!H){let r=p.get(n);return{icon:`🐶`,label:`Play`,hot:1,run:()=>{r.pause=5,b.tray([[`🏃`,`Tag`,()=>ot(n)],r.with?[`👋`,`Bye for now`,()=>{r.free(),h(`${n.name} trots off to play.`)}]:[`🐾`,`Come along`,()=>{r.with=!0,n.state=`idle`,n.play(`spin`,1),h(`${n.name} is coming with you.`)}],[`🎵`,`Howl`,()=>{for(let e of[c,n])e.state=`idle`,e.play(`howl`,2.8),s.howl(e.B.voice||1);m(t.lead,1),m(d.indexOf(n),1),T(`howl`)}],[`🌀`,`Dance`,()=>{c.play(`spin`,1.3),setTimeout(()=>n.play(`spin`,1.3),300),setTimeout(()=>{c.play(`bow`,1.4),n.play(`bow`,1.4)},1700),m(d.indexOf(n),2)}],[`⭐`,`Be ${n.name}`,()=>e.setLead(d.indexOf(n))]])}}}if(!H){for(let e of f)if(e.mode===`yard`&&a(e.group.position,1.6))return{icon:`🙈`,label:`Hide & seek`,hot:1,run:st}}for(let n of re)if(a(n.v,1.2))return{icon:n.icon,label:`Eat`,run(){c.act||(c.group.rotation.y=Math.atan2(n.v.x-r.x,n.v.z-r.z),c.state=`idle`,s.munch(),c.play(`eat`,2,()=>{e.care.gain(c,`food`,.3),t.snacks.includes(n.name)||(t.snacks.push(n.name),h(`Yum, ${n.name}! ${t.snacks.length} of ${re.length} snacks tasted.`),_()),m(t.lead,w-n.at>60?3:.3),n.at=w}))}};return j.some(e=>a(e,e.r))?{icon:`🐖`,label:`Roll`,hot:1,run(){if(!c.act){c.state=`idle`,c.speed=0,c.play(`roll`,1.8,()=>{T(`mud`),c.mud>.95&&h(t5([`${c.name} is mud from nose to tail!`,`Is that ${c.name} under there?`,`Somebody needs a bath!`])),_()});for(let e=0;e<6;e++)setTimeout(()=>{c.act?.name===`roll`&&(c.dirt=Math.min(1,c.dirt+.25),c.mud=Math.min(1,c.mud+.22),c.paws=1,s.squelch(1.3),o.burst(`drop`,r.x,r.y+.12,r.z,9,{speed:1.9,up:2,g:8,r:.4,size:.11,life:.75,color:[5978656,4861464,7161896]}))},150+e*260)}}}:a(N,2.3)?{icon:`🛁`,label:`Bath`,hot:c.dirt>.3,run(){if(c.act)return;let n=r.clone();c.group.position.set(N.x,N.y+.1,N.z),c.state=`idle`,s.splash(.8);for(let e=0;e<5;e++)setTimeout(()=>o.burst(`dot`,N.x,N.y+.5,N.z,9,{speed:.9,up:1.1,size:.16,life:1.4,color:0xf2fcff,r:.7}),e*300);c.play(`spin`,1.5,()=>{c.dirt=c.mud=c.paws=0,e.care.gain(c,`clean`,1),c.wet=1,a(N,1.5)&&c.group.position.set(n.x,n.y,n.z),c.shakeIn=.4,m(t.lead,2),T(`bath`),h(`${c.name} is squeaky clean!`),_()})}}:ct.some(e=>a(e,7))&&i.surface(r.x,r.z)===`wood`&&r.y>n.waterAt(r.x,r.z)&&ut()?{icon:`🎣`,label:`Fish`,hot:1,run:dt}:null},step:function(e){w+=e;let r=C(),a=S();H&&pt(e),we(e);for(let n of nt){let i=t.jobs.includes(n.id);n.sign.visible=(!i||n===rt)&&Math.hypot(n.to.x-r.x,n.to.z-r.z)<90,n.sign.position.y=n.to.y+1.75+Math.sin(w*2+n.to.x)*.08,n===rt&&(B?(a.mouth.getWorldPosition(n.m.position),n.m.rotation.set(0,a.group.rotation.y,0)):(n.m.rotation.y+=e*1.5,e5()<e*5&&o.add(`star`,n.from.x+(e5()-.5)*.6,n.from.y+.3+e5()*.5,n.from.z+(e5()-.5)*.6,{size:.12,life:.7,vy:.3,color:0xffe08a})))}for(let e of ae)if(e!==I){let t=e.o.position;t.distanceTo(r)>45&&t.distanceTo(e.home)>1?(t.copy(e.home),e.o.rotation.set(0,.6,0),e.g=void 0):e.water&&n.waterAt(t.x,t.z)>n.heightAt(t.x,t.z)+.2&&(t.y=n.waterAt(t.x,t.z)+Math.sin(w*1.5+t.x)*.04-(e.id===`boat`?.14:0))}for(let o of P){let c=o.p;if(Math.hypot(c.x-r.x,c.z-r.z)>80){c.copy(o.home),c.y+=o.r,o.v.set(0,0,0);continue}o.v.y-=o.g*e,c.addScaledVector(o.v,e);let l={x:c.x,z:c.z};if(i.resolve(l,o.r,c.y-o.r,o.r)){let e=l.x-c.x,t=l.z-c.z,n=Math.hypot(e,t)||1,r=(o.v.x*e+o.v.z*t)/n;r<0&&(o.v.x-=1.6*r*e/n,o.v.z-=1.6*r*t/n),c.x=l.x,c.z=l.z}let u=n.waterAt(c.x,c.z),f=i.ground(c.x,c.z,c.y),p=Math.max(f+o.r,u+o.r*.4);if(c.y<p){c.y=p,o.v.y<-.9?(s.boing(X(-o.v.y/8,0,.7)),o.v.y*=-o.b):o.v.y=0,f>u&&(n.normalAt(c.x,c.z,L),o.v.x+=L.x*5*e,o.v.z+=L.z*5*e);let t=Math.exp(-(f>u?.75:1.6)*e);o.v.x*=t,o.v.z*=t,Math.hypot(o.v.x,o.v.z)<.12&&(o.v.x=o.v.z=0)}o.m.rotation.x+=o.v.z*e/o.r,o.m.rotation.z-=o.v.x*e/o.r,o.cd=(o.cd||0)-e;for(let e of d){if(!e.group.visible||o.cd>0)continue;let t=e.group.position,n=e.group.rotation.y,r=c.x-t.x-Math.sin(n)*.35*e.size,i=c.z-t.z-Math.cos(n)*.35*e.size,l=Math.hypot(r,i);if(l<o.r+.34&&c.y-t.y<1.1&&e.speed>.3){let t=Math.max(2.6,e.speed*1.35),u=l||1;if(o.v.set((r/u*.45+Math.sin(n)*.75)*t,1.4+e.speed*(o.g<5?.42:.3),(i/u*.45+Math.cos(n)*.75)*t),o.cd=.25,o===P[0]){let e=te.x-c.x,t=te.z+.5-c.z,n=Math.hypot(e,t),r=Math.hypot(o.v.x,o.v.z);if(n<16&&t>0&&(o.v.x*e+o.v.z*t)/(n*r)>.45){let i=Math.max(r,3+n*.5);o.v.x=e/n*i,o.v.z=t/n*i}}s.boing(.7),e===a&&o.name===`beach ball`&&T(`beachball`)}}if(o===P[0]&&!o.done&&Math.abs(c.x-te.x)<1.6&&c.z>te.z&&c.z<te.z+1.2&&c.y<te.y+1.7){o.done=1;let e=T(`goals`);E(te,1,24),s.fanfare(),g(`Goal!`,`${e} scored so far.`),m(t.lead,3),_(),setTimeout(()=>{c.copy(o.home),c.y+=1.5,o.v.set(0,0,0),o.done=0},2200)}}if(a.air&&a.bounced&&(a.bounced=0,T(`bounce`),t.n.bounce===10&&(g(`Boing master!`,`Ten bounces.`),_())),a.air){for(let e of u.fly.list)if(e.ok&&Math.hypot(e.x-r.x,e.z-r.z)<1&&Math.abs(e.y-r.y-.4)<.9){let t=T(`flies`);E({x:e.x,y:e.y,z:e.z},0,8),e.x+=1e4,s.pick(),h(`Butterfly boop! ${t} so far.`),t===10&&_()}}},drive:function(e,t){let r=I,a=r.o.position,l=S(),u=X(e.speed/9.2,0,1),d=X((u>.05?hb(e.yaw-r.yaw):0)*3,-r.turn,r.turn)*X(.35+r.v/4,0,1);r.yaw=hb(r.yaw+d*t),r.lean=mb(r.lean||0,d,6,t);let f=Math.sin(r.yaw),p=Math.cos(r.yaw),m=r.water?0:(n.heightAt(a.x+f*.7,a.z+p*.7)-n.heightAt(a.x-f*.7,a.z-p*.7))/1.4;if(r.snow){let e=n.snow(a.x,a.z)>.3;r.v+=(-m*11-r.v*(e?.16:.9)+(r.v<3.2?u*5:0))*t,r.v=X(r.v,0,r.max)}else r.v=mb(r.v,u*r.max*(r.water?1:X(1-m*1.4,.2,1.4)),u>.05?r.acc:.7,t);let g=a.x,_=a.z;a.x+=f*r.v*t,a.z+=p*r.v*t,i.resolve(a,.45,a.y+.1,.8)&&(r.v*=Math.exp(-5*t)),(!r.ok(a.x,a.z)||!r.water&&n.heightAt(a.x,a.z)-n.heightAt(g,_)>1.1*Math.hypot(a.x-g,a.z-_)+.01)&&(a.x=g,a.z=_,r.v>3&&s.thud(),r.v*=.3);let v=r.water?n.waterAt(a.x,a.z)+Math.sin(w*1.7+a.x*.2)*.05-(r.id===`boat`?.14:0):n.heightAt(a.x,a.z),y=r.g??v;r.h>0||r.vy>0?(r.vy-=13*t,r.h+=r.vy*t-(v-y),r.h<=0&&(r.h=0,r.vy=0,r.spin>.8&&(T(`tricks`),E(a,.7),h(t5([`Super flip!`,`What a trick!`,`Amazing!`])),s.found()),r.spin=0,r.water?s.splash(.5):s.thud())):r.snow&&y-v>r.v*t*.75&&(r.h=.02,r.vy=Math.max(0,r.vy)),r.g=v,a.y=v+r.h,r.h<=0&&(r.flip=0),r.spin=r.flip?Math.min(1,r.spin+t*1.35):0,r.down=r.water?0:mb(r.down||0,X(-m,0,.8),3,t),r.water?L.set(0,1,0):n.normalAt(a.x,a.z,L),R.setFromUnitVectors(se,L),r.o.quaternion.copy(R).multiply(oe.setFromEuler(new Er(r.water?-X(r.v*.018,0,.14):0,r.yaw+(r.h>0?r.spin*6.283:0),-r.lean*.16,`YXZ`))),l.group.position.set(a.x,a.y+r.deck,a.z),l.group.rotation.y=r.o.rotation.y;let b=r.h>0?r.yaw+r.spin*6.283:r.yaw;if(l.group.rotation.y=hb(b),l.deck=a.y+r.deck,l.slope(r.water?0:m,0,t),l.speed=0,l.turn=r.lean,l.air=!1,l.happy=1,r.v>2&&r.h===0&&e5()<t*r.v*5){let e=e5()<.5?-1:1;r.water?o.add(`drop`,a.x+p*e*.3,v+.05,a.z-f*e*.3,{vx:p*e*1.5,vz:-f*e*1.5,vy:1+r.v*.16,g:7,size:.08,life:.6,color:0xeefafc,a:.9}):r.snow&&o.add(`puff`,a.x-f*.6,v+.1,a.z-p*.6,{vy:.7,size:.4,grow:1.5,life:.7,color:0xffffff,a:.6})}r.rip=(r.rip||0)-t,r.water&&r.v>1&&r.rip<0&&(r.rip=.35,c.ripple(a.x,a.z,.7),s.paddle())},dig:function(){let r=S(),a=r.group.position;if(r.act||r.air)return;r.state=`idle`;let c={sand:0xd8bd86,snow:0xffffff,path:0xa98458}[i.surface(a.x,a.z)]||8017462,l=r.group.rotation.y,u=a.x+Math.sin(l)*.5*r.size/.5,d=a.z+Math.cos(l)*.5*r.size/.5,f=n.heightAt(u,d),p=0,v=setInterval(()=>{if(++p>7)return clearInterval(v);s.dig(),o.burst(`puff`,u,f+.12,d,5,{speed:1.3,up:1.6,g:5,size:.22,life:.6,a:.85,color:c})},210);T(`digs`),r.play(`dig`,1.75,()=>{r.dirt=Math.min(1,r.dirt+.12);let n=e.zone()?.id||t5(Object.keys(n5)),i=n5[n],a=i.map((e,t)=>t).filter(e=>!t.finds.includes(n+e)),o=e5();if(t.dry=(t.dry||0)+1,a.length&&(o<.42||t.dry>3)){let e=t5(a);t.finds.push(n+e),t.dry=0,r.play(`stand`,1),E({x:u,y:f,z:d},.4,16),s.found(),m(t.lead,2),g(`${i[e][0]} ${i[e][1]}!`,`New treasure. ${t.finds.length} of ${r5} found.`),_()}else o<.7?(h(`You dug up ${t5([`a muddy stick`,`an old bone`,`a round pebble`,`a bottle top`,`a surprised worm`,`some twisty roots`])}.`),s.pick()):h(t5([`Just a very good hole.`,`Nothing here. Try another spot!`,`Lots of lovely mud.`]))})},list:()=>[[`Helping jobs`,nt.map(e=>({icon:e.icon,name:`Help: ${e.who}`,sub:t.jobs.includes(e.id)?`Done. Thank you!`:e.ask,done:t.jobs.includes(e.id),go:gt(e.to,`Visit: ${e.who}`)}))],[`Rides`,ae.map(e=>({icon:e.icon,name:{surf:`Surf the waves`,sled:`Ride the sled`,boat:`Sail the little boat`,skate:`Ride the skateboard`}[e.id],sub:_t(`ride_`+e.id)?`You know how. Go again!`:`Not tried yet`,done:0,tick:_t(`ride_`+e.id),go:e.id===`sled`?()=>C().y>50?{x:e.home.x,z:e.home.z,text:`Find the sled`}:{x:ce.x,z:ce.z,text:`Take the lift up the mountain`}:gt(e.home,`Find the ${e.name}`)}))],[`Ring races`,ge.map(e=>({icon:`🏁`,name:e.name,sub:t.dash[e.id]?`Best time ${t.dash[e.id].toFixed(1)} seconds`:e.ride?`Take the ${ae.find(t=>t.id===e.ride).name} through the orange ring`:`Run through the orange ring to start`,tick:t.dash[e.id],go:e.ride===`sled`?gt(ce,`Take the lift up the mountain`):e.ride?gt(ae.find(t=>t.id===e.ride).home,`Get the ${ae.find(t=>t.id===e.ride).name}`):gt(e.pts[0],`Go to the orange ring`)}))],[`Games`,[{icon:`🏃`,name:`Play tag`,sub:`${_t(`tag`)} caught. Walk up to another dog and press Play`,tick:_t(`tag`),go:()=>{let e=d.filter(e=>e!==S()).sort((e,t)=>e.group.position.distanceTo(C())-t.group.position.distanceTo(C()))[0];return e?{x:e.group.position.x,z:e.group.position.z,text:`Find ${e.name}`}:{x:0,z:20,text:`Go home`}}},{icon:`🙈`,name:`Hide and seek`,sub:`${_t(`hide`)} won. Play with the puppies at home`,tick:_t(`hide`),go:gt({x:0,z:20},`Find the puppies at home`)},{icon:`⚽`,name:`Score goals`,sub:`${_t(`goals`)} goals scored`,tick:_t(`goals`),go:gt(P[0].home,`Find the football`)},{icon:`🏐`,name:`Bop the beach ball`,sub:`${_t(`beachball`)} bops`,tick:_t(`beachball`),go:gt(P[1].home,`Find the beach ball`)},{icon:`🤸`,name:`Bounce on a trampoline`,sub:`${Math.min(10,_t(`bounce`))} of 10 bounces`,done:_t(`bounce`)>=10,go:gt(A[0],`Find the trampoline`)},{icon:`🎣`,name:`Catch fish`,sub:`${_t(`fish`)} caught from the pier or the lake dock`,tick:_t(`fish`),go:gt(ct[1],`Go to the lake dock`)},{icon:`🦋`,name:`Boop butterflies`,sub:`${Math.min(10,_t(`flies`))} of 10. Jump at them near flowers`,done:_t(`flies`)>=10},{icon:`🎵`,name:`Howl with a friend`,sub:`Press Play beside another dog`,tick:_t(`howl`)}]],[`Messy fun`,[{icon:`🐖`,name:`Roll in the mud`,sub:`The biggest puddle is by the sheep pen`,tick:_t(`mud`),go:gt(M,`Find the mud puddle`)},{icon:`💦`,name:`Jump in the mud puddles`,sub:`${(t.splats||[]).length} of ${j.length} found. Jump and land in the middle!`,done:(t.splats||[]).length>=j.length,go:()=>{let e=j.filter((e,n)=>!(t.splats||[]).includes(n)).sort((e,t)=>e.distanceTo(C())-t.distanceTo(C()))[0];return{x:e.x,z:e.z,text:`Jump in the mud!`}}},{icon:`🌧️`,name:`Splash in the rain`,sub:`Rain fills puddles all over the island. The menu can make it rain`,tick:_t(`puddles`)},{icon:`🌈`,name:`Find the end of the rainbow`,sub:_t(`rainbows`)?`${_t(`rainbows`)} found so far`:`A rainbow comes out after the rain`,tick:_t(`rainbows`)},{icon:`🛁`,name:`Have a bath`,sub:`Splash in the pool at home`,tick:_t(`bath`),go:gt(N,`Go to the pool`)},{icon:`🌭`,name:`Taste every snack`,sub:`${t.snacks.length} of ${re.length} tasted`,done:t.snacks.length>=re.length,go:()=>{let e=re.filter(e=>!t.snacks.includes(e.name)).sort((e,t)=>e.v.distanceTo(C())-t.v.distanceTo(C()))[0];return{x:e.v.x,z:e.v.z,text:`Find the ${e.name}`}}}]]],hobbies:ht,jobs:nt,rides:ae,dashes:ge,toys:P,tramps:A,mud:M,pool:N,snacks:re,goal:te,fishAt:ct,startTag:ot,startHide:st,mount:fe,dismount:pe,liftA:ce,liftB:le,liftC:ue,get ride(){return I},get game(){return H},get dash(){return _e},get carry(){return B},get job(){return rt},get active(){return!!(I||H||_e)},jump(){I.h===0&&(I.vy=5.4,I.h=.02,I.flip=1,s.whoosh())},endGame(){U()},leave(){if(I){let e=I;I=null,S().deck=void 0,e.o.position.copy(e.home)}_e&&Ce(),U()},find:it,dropJob:V}}var a5=[[`food`,`🍖`,`hungry`],[`water`,`💧`,`thirsty`],[`clean`,`🛁`,`dirty`],[`fun`,`❤️`,`bored`],[`rest`,`😴`,`sleepy`]],o5=[[`kibble`,`🥣`,`Kibble`,[0x9a5a2c,8210210]],[`chicken`,`🍗`,`Chicken`,[0xd99a56,0xf0d2a0]],[`fish`,`🐟`,`Fish`,[0xf08a5a,0xf7c0a0]],[`veg`,`🥕`,`Carrots`,[0xf07a20,6269506]]],s5={food:1/900,water:1/720,clean:1/1500,fun:1/900,rest:625e-6},c5=.3,l5=q;function u5({S:e,scene:t,dogs:n,lead:r,phys:i,fx:a,sfx:o,cam:s,love:c,say:l,big:u,news:d,store:f,night:p}){let m=t=>{let n=e.pack[t],r=n.care||(n.care={});for(let[e]of a5)r[e]>=0||(r[e]=.75+Math.random()*.2);return r},h=e=>{let t=n.indexOf(e);return t<0?null:m(t)},g=(e,t,n)=>{let r=h(e);r&&(r[t]=X(r[t]+n,.1,1))},_=e=>{let t=h(e);return t&&a5.filter(([e])=>t[e]<c5).sort((e,n)=>t[e[0]]-t[n[0]])[0]},v=t=>{e.n[t]=(e.n[t]||0)+1},y={},b=e=>y[e]||(y[e]=(()=>{let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#fbfdfc`;for(let[e,t,r]of[[66,50,46],[38,104,11],[24,121,6]])n.beginPath(),n.arc(e,t,r,0,7),n.fill();n.font=`54px "Apple Color Emoji","Noto Color Emoji",sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,66,54);let r=new nu(t);return r.colorSpace=`srgb`,r})()),x=new Map,S=0,C=25,w=null,T=e=>{let t=new T4;t.cyl(.17,.13,.07,e?0xc8332b:3114680,0,.035,0,0,0,0,24).add(new rp(.135,.014,8,28),0xf6f3ea,0,.072,0,Math.PI/2);let n=t.mesh(),r=new T4;if(e)for(let t=0;t<24;t++)r.ball(.03,e[t%2],Math.cos(t*2.4)*.021*Math.sqrt(t),.085+(t<8?.025:0),Math.sin(t*2.4)*.021*Math.sqrt(t),1,8);else r.cyl(.128,.128,.012,0x9fdcf0,0,.078,0,0,0,0,24);let i=r.mesh();return n.add(i),n.userData.fill=i,n},E=new np(1,10,8),D=new mp({color:0xffffff,roughness:.35,emissive:0x9fb4c0,emissiveIntensity:.35}),O=[],k=new yh,A=new K,j=new l5,M=new l5,N=new l5,P=new l5,ee=()=>{for(let e of O.splice(0))e.removeFromParent()},te=e=>{let t=e.group.position;a.burst(`star`,t.x,t.y+e.height*.6,t.z,20,{speed:1.1,up:1.3,g:1.6,size:.15,life:1.1,r:.3,color:[0xffffff,0xbfeaff,0xfff0a8]})};function ne(){w&&(ee(),w.bowl?.removeFromParent(),(w.d.state===`sleep`||w.d.state===`sit`)&&(w.d.state=`idle`),w.d.lookAt=null,w=null,f())}function re(e){let t=w,r=t.d;t.busy=Math.max(0,t.busy-e),t.tick-=e,!r.act&&r.state!==`sleep`&&(r.lookAt=Math.sin(S*.5)>-.3?s.position:null),t.bowl&&t.bowl.userData.fill.scale.setScalar(X(t.busy/2.2,.02,1)),t.sleep>0&&(t.sleep-=e,t.sleep<=0&&(r.state=`idle`,r.play(`bow`,1.3),g(r,`rest`,1),v(`sleeps`),c(n.indexOf(r),2),l(`${r.name} feels wide awake!`),d()))}function ie(e,r,a,s,l){let u=w,f=u.d;if(u.busy>0||u.sleep>0)return;u.busy=2.9,f.state=`idle`,f.act=null;let p=f.group.position,m=f.group.rotation.y,h=(f.R.head.z-f.cz+.1)*f.size+.05,_=p.x+Math.sin(m)*h,v=p.z+Math.cos(m)*h;u.bowl?.removeFromParent(),u.bowl=T(e),u.bowl.scale.setScalar(.75+f.size*.5),u.bowl.position.set(_,i.ground(_,v,p.y),v),t.add(u.bowl),o.pick(),e?o.munch():o.lap(),f.play(r,2.7,()=>{w===u&&(u.bowl?.removeFromParent(),u.bowl=null,g(f,a,.6),c(n.indexOf(f),2.5),l(),d())})}let F={needs:m,gain:g,low:_,update:function(e){S+=e;for(let i of n){let n=h(i),a=i===r()?1:.5;if(!w)for(let t in s5)n[t]=Math.max(.1,n[t]-s5[t]*e*a);let o=i.dirt-(i._dirt??i.dirt);o>0&&(n.clean=Math.max(.1,n.clean-o*.55)),i.state===`swim`&&(n.clean=Math.min(1,n.clean+e*.05)),i.speed>3&&(n.fun=Math.min(1,n.fun+e*.006)),i.state===`sleep`&&(n.rest=Math.min(1,n.rest+e*.03)),i.dirt=Math.max(i.dirt,X(.5-n.clean,0,.4)),i._dirt=i.dirt;let s=x.get(i),c=i.group.visible&&!w&&i.deck===void 0?_(i):null;if(c&&!s&&(s=new vs(new is({transparent:!0,depthWrite:!1,fog:!1})),s.scale.setScalar(.42),t.add(s),x.set(i,s)),s&&(s.visible=!!c,c)){s.material.map!==b(c[1])&&(s.material.map=b(c[1]),s.material.needsUpdate=!0);let e=i.group.position;s.position.set(e.x,e.y+i.height+.42+Math.sin(S*2)*.03,e.z)}}for(let[e,t]of x)n.includes(e)||(t.removeFromParent(),x.delete(e));if((C-=e)<0){C=75;let e=_(r());e&&!w&&l(`${r().name} is ${e[2]}. Tap Care to help.`,{time:4.5})}w&&re(e)},start:function(e){ne(),w={d:e,tool:null,prog:0,busy:0,bowl:null,sleep:0,rub:0,tick:0},e.act=null,e.speed=0,e.state=`idle`},stop:ne,get dog(){return w?.d},get tool(){return w?.tool},get prog(){return w?.prog||0},get foam(){return O.length},feed(e){let t=o5.find(t=>t[0]===e);ie(t[3],`eat`,`food`,t[1],()=>{v(`fed`),l(`Yum! ${F.dog.name} loves ${t[2].toLowerCase()}.`)})},water(){ie(null,`drink`,`water`,`💧`,()=>{v(`watered`),l(`Ahh! ${F.dog.name} had a good drink.`)})},treat(){let e=w,t=e.d;e.busy>0||e.sleep>0||(e.busy=2.6,t.state=`sit`,t.play(`beg`,1.9,()=>{t.state=`idle`,o.munch(),g(t,`food`,.12),g(t,`fun`,.08),v(`treats`),c(n.indexOf(t),1)}),o.pick())},sleep(){let e=w;e.busy>0||e.sleep>0||(e.sleep=4.6,e.busy=4.6,e.d.act=null,e.d.state=`sleep`)},pick(e){let t=w;return t.sleep>0?!1:(e!==`rinse`&&t.tool!==e&&ee(),t.tool=e,t.prog=0,e&&(t.d.state=`idle`),!0)},rub(e,t,r){let i=w;if(!i||!i.tool||i.busy>0)return``;let u=i.d,p=u.m.bone,m=u.height*.34;A.set(e/innerWidth*2-1,1-t/innerHeight*2),k.setFromCamera(A,s);let _=1e9;for(let[e,t]of[[`head`,`chest`],[`chest`,`hips`]]){p[e].getWorldPosition(j),p[t].getWorldPosition(M);for(let e=0;e<=6;e++){P.copy(j).lerp(M,e/6);let t=k.ray.distanceToPoint(P);t<_&&(_=t,N.copy(P))}}if(_>m)return``;k.ray.closestPointToPoint(N,P),P.addScaledVector(k.ray.direction,-Math.sqrt(Math.max(0,(u.size*.19)**2-_*_*.6))),i.prog=Math.min(1,i.prog+r/4.5),u.happy=1;let y=i.tick<=0;if(i.tool===`pet`)y&&(i.tick=.35,a.add(`heart`,P.x,P.y+.08,P.z,{vy:.7,size:.17,life:1.1,sway:.2,color:Math.random()<.5?0xf0567a:0xff8fae})),u.act||u.play(Math.random()<.3?`belly`:`pet`,2),g(u,`fun`,r*.06);else if(i.tool===`brush`)y&&(i.tick=.09,a.add(`puff`,P.x,P.y,P.z,{vx:(Math.random()-.5)*.8,vy:.5,g:.5,size:.08,life:1,a:.7,color:0xe6d2b0}),Math.random()<.3&&a.add(`star`,P.x,P.y,P.z,{vy:.3,size:.09,life:.7,color:0xffffff}),Math.random()<.35&&o.step(`grass`,1.5)),u.dirt=Math.max(0,u.dirt-r*.06),u.mud=Math.max(0,u.mud-r*.05);else if(i.tool===`wash`){if(u.wet=Math.min(1,u.wet+r*.6),y&&O.length<100){i.tick=.045;for(let e=0;e<3;e++){let e=p.chest,t=1e9;for(let n of[`head`,`neck1`,`chest`,`spine1`,`hips`]){let r=p[n].getWorldPosition(j).distanceTo(P);r<t&&(t=r,e=p[n])}let n=new pc(E,D);e.add(n),j.copy(P).add(M.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.2*u.size)),n.position.copy(e.worldToLocal(j)),n.scale.setScalar(.045+Math.random()*.05),O.push(n)}Math.random()<.3&&a.add(`dot`,P.x,P.y,P.z,{vy:.5,sway:.4,size:.09,life:1.7,color:0xf2fcff}),Math.random()<.12&&o.paddle()}if(i.prog>=1)return i.tool=`rinse`,i.prog=0,`rinse`}else if(i.tool===`rinse`){u.wet=1;let e=Math.max(u.mud,u.dirt);if(u.mud=Math.min(u.mud,1-i.prog),u.dirt=u._dirt=Math.min(u.dirt,1-i.prog),y){i.tick=.04;for(let e=0;e<4;e++)a.add(`drop`,P.x+(Math.random()-.5)*.25,P.y+.4,P.z+(Math.random()-.5)*.25,{vy:-1.6,g:7,size:.06,life:.5,color:0xdff4fb,a:.9});if(e>.15)for(let e=0;e<2;e++)a.add(`drop`,P.x+(Math.random()-.5)*.3,P.y-.05,P.z+(Math.random()-.5)*.3,{vy:-.4,g:7,size:.07,life:.5,color:7161896,a:.9});Math.random()<.1&&o.splash(.25),O.sort((e,t)=>e.getWorldPosition(j).distanceTo(P)-t.getWorldPosition(M).distanceTo(P));for(let e of O.splice(0,3))e.removeFromParent()}}if(i.prog<1)return`on`;let b=n.indexOf(u),x=i.tool;return i.prog=0,x===`pet`?(c(b,3),v(`pets`),l(`${u.name} loves cuddles!`)):x===`brush`?(g(u,`clean`,.2),u.dirt=0,u._dirt=0,u.mud*=.4,u.paws=0,te(u),o.found(),c(b,2.5),v(`brushed`),l(`${u.name}’s fur is soft and shiny.`)):(ee(),i.tool=null,u.act=null,u.dirt=u._dirt=u.mud=u.paws=0,h(u).clean=1,i.busy=1.4,o.shake(),u.play(`shake`,1.2,()=>{u.wet=.25,te(u),o.found()}),u.spray=1,c(b,4),v(`washed`),l(`${u.name} is squeaky clean!`)),d(),f(),`done`},list(t){let n=t=>e.n[t]||0,r=(e,r,i,a)=>({icon:e,name:r,sub:n(i)?`${n(i)} ${n(i)===1?`time`:`times`} so far`:a,tick:n(i),run:t});return[`Look after the dogs`,[r(`🍖`,`Feed a dog`,`fed`,`Four kinds of food to try`),r(`💧`,`Give fresh water`,`watered`,`Fill the bowl`),r(`🤚`,`Give cuddles`,`pets`,`Stroke with your finger`),r(`🧽`,`Wash a dog`,`washed`,`Soap, rinse, shake. 3 washes earn a shower cap`),r(`✨`,`Brush the fur`,`brushed`,`3 brushes earn a ribbon`),r(`😴`,`Tuck a dog in for a sleep`,`sleeps`,`For sleepy dogs`)]]}};return F}var d5={jump:`<path d="M4 20c2-7 5-11 8-11s6 4 8 11"/><path d="M12 2v7M8.5 5.5 12 2l3.5 3.5"/>`,bark:`<path d="M3 10v4h4l6 5V5L7 10z"/><path d="M16.5 8.5c1.6 2 1.6 5 0 7M19.5 6c3 3.4 3 8.6 0 12"/>`,nose:`<path d="M5 9c0-3 3.2-4 7-4s7 1 7 4c0 3.5-3.6 7-7 7S5 12.500 5 9z"/><path d="M9 10.500h.1M15 10.500h.1M12 16v4"/>`,toy:`<circle cx="12" cy="12" r="9"/><path d="M5.500 5.800c3.400 3 3.400 9.400 0 12.400M18.500 5.800c-3.400 3-3.400 9.400 0 12.400"/>`,star:`<path d="m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>`,dog:`<path d="M7 5 4.500 11 7 12.500M17 5l2.500 6L17 12.500M7 5c1.500-1.300 8.500-1.300 10 0v7c0 5-2.500 8-5 8s-5-3-5-8z"/><path d="M9.800 10.500h.1M14.100 10.500h.1M10.800 14.500h2.400L12 16z"/>`,book:`<path d="M12 6c-2.500-2-6-2-9-1v14c3-1 6.500-1 9 1 2.500-2 6-2 9-1V5c-3-1-6.500-1-9 1zM12 6v14"/>`,cam:`<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.600"/>`,menu:`<path d="M5 7h14M5 12h14M5 17h14"/>`,x:`<path d="m6 6 12 12M18 6 6 18"/>`,ok:`<path d="m5 12.500 4.500 4.500L19 7.500"/>`,flag:`<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>`,paw:`<path d="M8 16c0-2.500 2-4 4-4s4 1.500 4 4-2 3-4 3-4-.5-4-3z"/><path d="M6 10.500v.1M10 7v.1M14 7v.1M18 10.500v.1"/>`};d5.heart=`<path d="M12 20C5 15 3 11.500 3 8.500 3 6 5 4 7.500 4 9.500 4 11 5 12 6.800 13 5 14.500 4 16.500 4 19 4 21 6 21 8.500c0 3-2 6.500-9 11.500z"/>`,d5.brush=`<rect x="3" y="5" width="12" height="6" rx="3"/><path d="M15 8h6M5 11v5M8 11v5M11 11v5"/>`,d5.list=`<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.500 6 1.200 1.200L7 5M3.500 12l1.200 1.200L7 11M3.500 18l1.200 1.200L7 17"/>`;var f5=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d5[e]}</svg>`,$=(e,t=``,n=``,r={})=>{let i=document.createElement(e);t&&(i.className=t),n&&(i.innerHTML=n);for(let e in r)i.setAttribute(e,r[e]);return i},p5=(e,t,n)=>{let r=$(e,t);return r.textContent=n,r},m5=(e,t)=>(e.addEventListener(`click`,n=>{n.preventDefault(),a8(),t(n),e.blur()}),e),h5=[[`sit`,`🐕`,`Sit`],[`paw`,`🐾`,`Paw`],[`beg`,`🙏`,`Beg`],[`bow`,`🎭`,`Bow`],[`spin`,`🌀`,`Spin`],[`roll`,`🛞`,`Roll`],[`flip`,`🤸`,`Flip`],[`dead`,`😵`,`Play dead`],[`howl`,`🎵`,`Howl`],[`lie`,`😴`,`Lie down`]];function g5(e,t=512){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=r.createImageData(t,t),a=i.data,o=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);for(let n=0;n<t;n++)for(let r=0;r<t;r++){let i=(r+.5)/t*640-320,s=(n+.5)/t*640-320,c=e.heightAt(i,s),l=e.waterAt(i,s),u;if(c<l)u=o([126,200,205],[47,128,160],Math.min(1,(l-c)/5));else{u=[138,184,92],u=o(u,[214,190,106],e.dry(i,s)),u=o(u,[70,128,84],e.forest(i,s)),u=o(u,[158,150,138],e.rock(i,s)*.8),u=o(u,[240,222,172],e.sand(i,s)),u=o(u,[248,251,253],e.snow(i,s)),u=o(u,[222,196,150],e.path(i,s)*.9);let t=1+Math.max(-.22,Math.min(.22,(e.heightAt(i-2,s-2)-e.heightAt(i+2,s+2))*-.1));u=u.map(e=>e*t)}let d=(n*t+r)*4;a[d]=u[0],a[d+1]=u[1],a[d+2]=u[2],a[d+3]=255}return r.putImageData(i,0,0),n}function _5(e,t,n){let r=$(`div`,`hud off`),i=()=>t.save;e.append(r);let a=g5(n),o=$(`div`,`tl`),s=m5($(`button`,`mini`,``,{"aria-label":`Open map`}),()=>F()),c=$(`canvas`);c.width=c.height=200,s.append(c);let l=$(`div`,`where`);o.append(s,l),r.append(o);let u=$(`div`,`tr`),d=(e,t,n)=>{let r=m5($(`button`,`disc`,f5(e),{"aria-label":t,title:t}),n);return u.append(r),r},f=d(`dog`,`My dogs`,()=>te());d(`list`,`Things to do`,()=>F(`do`)),d(`book`,`Island book`,()=>F()),d(`cam`,`Take a photo`,()=>t.photo()),d(`menu`,`Menu`,()=>ae()),r.append(u);let p=$(`div`,`goal`);p.hidden=!0,r.append(p);let m=$(`div`,`pack`);r.append(m);let h=$(`div`,`stick idle`,`<i>${f5(`paw`)}</i>`),g=h.firstChild;r.append(h);let _=()=>{h.style.left=`calc(var(--sx) + var(--sl))`,h.style.top=`calc(100% - 112px - var(--sb))`,g.style.transform=``,h.classList.add(`idle`)};_();let v=$(`div`,`pad`),y=m5($(`button`,`ball`,`<span></span>`),()=>t.act()),b=y.firstChild;v.append(y);let x=(e,t,n,r,i)=>{let a=$(`button`,`disc ${e}`,`${f5(t)}<small>${n}</small>`,{"aria-label":n});return i?(a.addEventListener(`pointerdown`,e=>{e.preventDefault(),a8(),r()}),a.addEventListener(`keydown`,e=>{e.key===`Enter`&&r()})):m5(a,r),v.append(a),a};x(`p1`,`jump`,`Jump`,()=>t.jump(),!0),x(`p2`,`nose`,`Sniff`,()=>t.sniff()),x(`p3`,`bark`,`Bark`,()=>t.bark()),x(`p4`,`toy`,`Ball`,()=>t.throwBall()),x(`p5`,`star`,`Tricks`,()=>{C.hidden=!0,S.hidden=!S.hidden}),r.append(v);let S=$(`div`,`tricks`);S.hidden=!0;for(let[e,n,r]of h5)S.append(m5($(`button`,``,`${n}<small>${r}</small>`),()=>t.trick(e)));r.append(S);let C=$(`div`,`tricks tray`);C.hidden=!0,r.append(C);let w=0,T=()=>{C.hidden=!0},E=$(`div`,`toasts`,``,{role:`status`,"aria-live":`polite`});e.append(E);let D={modal:null,stick:{show(e,t){h.style.left=`${e}px`,h.style.top=`${t}px`,h.classList.remove(`idle`)},move(e,t){g.style.transform=`translate(${e}px, ${t}px)`},hide:_},hud(e){r.classList.toggle(`off`,!e),e||(S.hidden=C.hidden=!0)}};D.trayOff=T,D.tray=e=>{S.hidden=!0,C.innerHTML=``;for(let[t,n,r]of e)C.append(m5($(`button`,``,`${t}<small>${n}</small>`),()=>{C.hidden=!0,r()}));C.hidden=!1,clearTimeout(w),w=setTimeout(()=>{C.hidden=!0},8e3)};let O=``;D.action=e=>{let t=e?e.icon+e.label:``;t!==O&&(O=t,b.innerHTML=`<em>${e.icon}</em>`,b.append(e.label),y.classList.toggle(`hot`,!!e.hot),y.setAttribute(`aria-label`,e.label))},D.toast=(e,{big:t=!1,sub:n=``,time:r=t?4.2:3}={})=>{let i=p5(`div`,`toast${t?` big`:``}`,e);for(n&&i.append(p5(`small`,``,n));E.children.length>1;)E.firstChild.remove();E.append(i),setTimeout(()=>i.classList.add(`bye`),r*1e3),setTimeout(()=>i.remove(),r*1e3+450)},D.goal=e=>{if(p.hidden=!e,e&&(p.innerHTML=`<i>${f5(`flag`)}</i>`,p.append(p5(`span`,``,e.text)),e.stop)){let t=m5($(`button`,``,`✕`,{"aria-label":`Stop`}),e.stop);p.append(t)}},D.goalText=e=>{let t=p.querySelector(`span`);t&&t.textContent!==e&&(t.textContent=e)},D.pack=()=>{m.innerHTML=``;let e=m5($(`button`,`carebtn`,`${f5(`heart`)}<small>Care</small>`,{"aria-label":`Look after your dog`}),()=>oe());if(i().pack.length<2)return m.append(e);i().pack.forEach((e,n)=>{let r=m5($(`button`,`chip${n===i().lead?` on`:``}`,``,{"aria-label":`Play as ${e.name}`}),()=>t.setLead(n));r.style.backgroundImage=`${t.portrait(e.breed)}`,m.append(r)}),m.append(e),A=``};let k=m5($(`button`,`needs`,a5.map(([,e])=>`<span><i>${e}</i><b><u></u></b></span>`).join(``),{"aria-label":`How your dog feels`}),()=>oe());r.append(k);let A=``,j=(e,t)=>a5.forEach(([n],r)=>{let i=e.children[r],a=Math.round(t[n]*100);i._v!==a&&(i._v=a,i.querySelector(`u`).style.width=`${a}%`,i.className=a<30?`n1`:a<55?`n2`:``)});D.needs=(e,t)=>{j(k,e);let n=t.map(e=>e?e[1]:``).join();n!==A&&(A=n,m.querySelectorAll(`.chip`).forEach((e,n)=>{e.querySelector(`b`)?.remove(),t[n]&&e.append(p5(`b`,``,t[n][1]))}))};let M=``;D.place=(e,t)=>{e+t!==M&&(M=e+t,l.textContent=e,l.append(p5(`small`,``,t)))};let N=c.getContext(`2d`);D.mini=(e,t,n)=>{let r=1.55,i=a.width/640;N.setTransform(1,0,0,1,0,0),N.fillStyle=`#2f80a0`,N.fillRect(0,0,200,200),N.translate(100,100),N.scale(r/i,r/i),N.drawImage(a,-(e.x+320)*i,-(e.z+320)*i),N.setTransform(1,0,0,1,100,100);for(let t of n){let n=(t.x-e.x)*r,i=(t.z-e.z)*r,a=Math.hypot(n,i);if(a>84){if(!t.keep)continue;n*=84/a,i*=84/a}t.icon?(N.font=`${t.s||26}px sans-serif`,N.textAlign=`center`,N.textBaseline=`middle`,N.fillText(t.icon,n,i)):(N.fillStyle=t.color,N.strokeStyle=`#fff`,N.lineWidth=3,N.beginPath(),N.arc(n,i,t.r||7,0,7),N.fill(),N.stroke())}N.rotate(Math.PI-t),N.fillStyle=`#e4573d`,N.strokeStyle=`#fff`,N.lineWidth=4,N.beginPath(),N.moveTo(0,-15),N.lineTo(11,12),N.lineTo(0,6),N.lineTo(-11,12),N.closePath(),N.stroke(),N.fill()};let P=()=>{D.modal&&(D.modal.remove(),D.modal=null,D.hud(!0),t.panel(null))};D.close=P;let ee=(t,n)=>{D.modal&&D.modal.remove(),D.hud(!1);let r=$(`section`,`panel ${n}`,``,{role:`dialog`,"aria-label":t}),i=$(`header`),a=$(`div`,`scroll`);return i.append(p5(`h2`,``,t),m5($(`button`,`x`,f5(`x`),{"aria-label":`Close`}),P)),r.append(i,a),e.append(r),D.modal=r,a};function te(e=i().lead){let n=ee(`My dogs`,`side`),r=()=>{let a=n.scrollTop;n.innerHTML=``;let o=i().pack[e],s=t.dogs[e];t.panel(`dogs`,s);let c=$(`div`,`dogs`);if(i().pack.forEach((n,i)=>{let a=m5($(`button`,i===e?`on`:``,`<i></i>`),()=>{e=i,r()});a.firstChild.style.backgroundImage=`${t.portrait(n.breed)}`,a.append(n.name),c.append(a)}),i().pack.length<5){let n=m5($(`button`,``,`<i>+</i>`),()=>{t.adopt(),e=i().pack.length-1,r()});n.append(`New dog`),c.append(n)}n.append(c);let l=t.loveLevel(o);n.append(p5(`h3`,``,`Name`));let u=$(`input`,`name`,``,{maxlength:14,autocomplete:`off`,autocapitalize:`words`,spellcheck:`false`,"aria-label":`Dog name`});u.value=o.name,u.addEventListener(`change`,()=>{o.name=u.value.trim()||x6[o.breed].label,t.dogs[e].name=o.name,t.store(),r()}),u.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&u.blur()}),n.append(u);let d=$(`p`,`love`,`♥`.repeat(l)+`<s>`+`♥`.repeat(5-l)+`</s>`,{"aria-label":`Friendship ${l} of 5`});d.style.margin=`12px 0 0`,n.append(d);let f=$(`div`,`row`);if(f.style.marginTop=`12px`,e!==i().lead&&f.append(m5(p5(`button`,`btn go`,`Play as ${o.name}`),()=>{t.setLead(e),P()})),i().pack.length>1){let n=!1,a=m5(p5(`button`,`btn warn`,`Leave at home`),()=>{n?(t.remove(e),e=Math.min(e,i().pack.length-1),r()):(n=!0,a.textContent=`Take ${o.name} out of the pack?`)});f.append(a)}n.append(f),n.append(p5(`h3`,``,`Collar`));let p=$(`div`,`row`);for(let n of b6){let i=m5($(`button`,`sw${(o.collar??x6[o.breed].collar??b6[0])===n?` on`:``}`,``,{"aria-label":`Collar colour`}),()=>{o.collar=n,s.setCollar(n),t.redress(e),t.store(),r()});i.style.background=`#${n.toString(16).padStart(6,`0`)}`,p.append(i)}n.append(p);for(let[i,a]of xx){n.append(p5(`h3`,``,a));let s=$(`div`,`grid`);for(let n of Sx.filter(e=>e.slot===i)){let a=t.unlocked(n),c=o.wear[i]===n.id,l=m5($(`button`,`card${c?` on`:``}${a?``:` locked`}`,`<i>${n.icon}</i>`),()=>{if(!a)return D.toast(`${n.how} to unlock this.`);o.wear={...o.wear,[i]:c?null:n.id},t.redress(e),t.store(),r()});l.append(a?n.name:n.how),s.append(l)}n.append(s)}n.append(p5(`h3`,``,`Breed`));let m=$(`div`,`grid`);for(let n in x6){if(x6[n].hidden)continue;let i=m5($(`button`,`card${o.breed===n?` on`:``}`,`<i></i>`),()=>{t.rebreed(e,n),r()});i.firstChild.style.backgroundImage=`${t.portrait(n)}`,i.append(x6[n].label),m.append(i)}n.append(m),n.scrollTop=a};r()}let ne=[[`map`,`Map`],[`do`,`Things to do`],[`finds`,`Treasures`]],re=`map`,ie=e=>{let n=$(`div`,`todo`,`<em>${e.icon}</em>`),r=p5(`div`,``,e.name);return r.append(p5(`small`,``,e.sub)),n.append(r),(e.done||e.tick)&&n.append($(`span`,`ok`,f5(`ok`))),e.run?n.append(m5(p5(`button`,`btn`,`Do it`),()=>{P(),e.run()})):!e.done&&e.go&&n.append(m5(p5(`button`,`btn`,`Show me`),()=>{P(),t.guide(e.go())})),n};function F(e=`map`){re=e;let n=ee(`Island book`,`mid`),r=$(`div`,`tabs`,``,{role:`tablist`});for(let[e,t]of ne)r.append(m5(p5(`button`,`btn${e===re?` on`:``}`,t),()=>F(e)));for(let[e,t]of[...r.children].entries())t.setAttribute(`role`,`tab`),t.setAttribute(`aria-selected`,ne[e][0]===re);if(n.before(r),t.panel(`book`),re===`do`){let e=$(`div`,`things`);for(let[n,r]of t.things()){let t=$(`section`);t.append(p5(`h3`,``,n));for(let e of r)t.append(ie(e));e.append(t)}n.append(e);return}if(re===`finds`){n.append(p5(`p`,`note`,`${i().finds.length} of ${r5} found. Press Dig anywhere to look for treasure. Each place hides five of its own.`));for(let e of p2){let t=n5[e.id],r=t.filter((t,n)=>i().finds.includes(e.id+n)).length;n.append(p5(`h3`,``,`${e.name}, ${r} of 5`));let a=$(`div`,`grid five`);t.forEach(([t,n],r)=>{let o=i().finds.includes(e.id+r),s=$(`div`,`card${o?``:` locked`}`,`<i>${o?t:`?`}</i>`);s.append(o?n:`Not yet`),a.append(s)}),n.append(a)}return}let o=$(`div`,`book`),s=$(`div`,`map`),c=$(`canvas`);c.width=c.height=a.width,c.getContext(`2d`).drawImage(a,0,0),s.append(c);let l=e=>`${(e+320)/640*100}%`;for(let e of p2){let n=i().places.includes(e.id),r=m5($(`button`,`pin${n?``:` no`}`,n?e.icon:`?`,{"aria-label":n?`Go to ${e.name}`:`Not found yet`}),()=>{n?(P(),t.travel(e)):(P(),t.guide({x:e.x,z:e.z,text:`Find the new place`,place:e.id}))});r.style.left=l(e.x),r.style.top=l(e.z),s.append(r)}for(let e of t.mates)if(!e.on){let n=e.d.group.position,r=m5($(`button`,`pin dog`,``,{"aria-label":`Play as ${e.name}`}),()=>{P(),t.setLead(e.i)});r.style.backgroundImage=t.portrait(e.breed),r.style.left=`calc(${l(n.x)} + ${(e.i-1.5)*20}px)`,r.style.top=`calc(${l(n.z)} + 34px)`,s.append(r)}let u=$(`div`,`you`),d=t.lead.group.position;u.style.left=l(d.x),u.style.top=l(d.z),s.append(u);let f=$(`div`);f.append(s,p5(`p`,`note`,`Tap a place to go there. Tap a dog to become that dog.`));let p=$(`div`);for(let e of t.goals())p.append(ie(e));o.append(f,p),n.append(o)}function ae(){let e=ee(`Menu`,`mid small`);t.panel(`menu`);let n=i().set,r=(e,r,i)=>{let a=m5(p5(`button`,`btn${n[r]?` on`:``}`,e),()=>{n[r]=!n[r],i(),t.store(),ae()});return a.setAttribute(`aria-pressed`,!!n[r]),a};e.append(p5(`h3`,``,`Sound`));let a=$(`div`,`row`);a.append(r(n.mute?`Sound is off`:`Turn sound off`,`mute`,()=>o8(n.mute)),r(`Music`,`music`,()=>s8(n.music))),e.append(a),e.append(p5(`h3`,``,`Time of day`));let o=$(`div`,`row`);for(let[e,n]of[[`Morning`,8],[`Midday`,12.5],[`Sunset`,18],[`Night`,21.5]])o.append(m5(p5(`button`,`btn`,e),()=>{t.setHour(n),P()}));e.append(o),e.append(p5(`h3`,``,`Weather`));let s=$(`div`,`row`);for(let[e,n]of[[`Changes by itself`,`auto`],[`Sunny`,`sun`],[`Rain`,`rain`],[`Rainbow`,`bow`]])s.append(m5(p5(`button`,`btn${t.weather===n?` on`:``}`,e),()=>{t.setWeather(n),P()}));e.append(s),e.append(p5(`h3`,``,`How to play`)),e.append($(`div`,`how`,[[`paw`,`Drag on the left side to run. Push further to go faster. You can also tap the ground.`],[`cam`,`Drag anywhere else to look around. Pinch to zoom.`],[`nose`,`Sniff to follow a golden scent trail to the nearest secret.`],[`heart`,`Care lets you feed, wash, brush and cuddle a dog. The little bars show how your dog feels.`],[`dog`,`Tap a dog to pet them. Tap a face at the bottom to become that dog, wherever it is.`],[`list`,`Things to do shows every ride, race, game and helping job.`],[`toy`,`The big ball button does whatever makes sense where you are. Anywhere else, it digs for treasure.`]].map(([e,t])=>`<div><i>${f5(e)}</i>${t}</div>`).join(``)+`<div style="color:var(--soft);display:block">Keyboard: arrows or WASD to move, Shift to run, Space to jump, E for the big button, Q to sniff, B to bark, F for the ball.</div>`)),e.append(p5(`h3`,``,`Version 10`)),/github\.io$|^localhost$/.test(location.hostname)&&e.append(m5(p5(`button`,`btn`,`Get the newest version`),()=>{t.store(),location.href=`./update.html`})),e.append(p5(`h3`,``,`Start again`));let c=!1,l=m5(p5(`button`,`btn warn`,`Start a new island`),()=>{c?t.reset():(c=!0,l.textContent=`This clears all progress. Tap again to do it.`)});e.append(l)}let I=[[`feed`,`🍖`,`Feed`],[`water`,`💧`,`Water`],[`treat`,`🦴`,`Treat`],[`pet`,`🤚`,`Cuddle`],[`wash`,`🧽`,`Wash`],[`brush`,f5(`brush`),`Brush`],[`sleep`,`😴`,`Sleep`]],L={pet:e=>`Stroke ${e} with your finger.`,wash:e=>`Rub the soap all over ${e}.`,rinse:()=>`Now rinse off all the bubbles.`,brush:e=>`Brush ${e}’s fur.`},R={pet:`🤚`,wash:`🧽`,rinse:`🚿`,brush:f5(`brush`)};function oe(n=i().lead){if(D.modal&&P(),!t.openCare(n))return;D.hud(!1);let r=t.care,a=t.dogs[n],o=$(`section`,`care`,``,{role:`dialog`,"aria-label":`Look after ${a.name}`});D.modal=o;let s=$(`div`,`rub`),c=$(`div`,`hand`),l=$(`div`,`carecard`),u=p5(`h2`,``,a.name),d=$(`div`,`bars`,a5.map(([,e,t])=>`<span><i>${e}</i><b><u></u></b></span>`).join(``));c.hidden=!0,l.append(u,d);let f=$(`div`,`pals`);i().pack.length>1&&i().pack.forEach((e,r)=>{let i=m5($(`button`,`chip${r===n?` on`:``}`,``,{"aria-label":`Look after ${e.name}`}),()=>{r!==n&&oe(r)});i.style.backgroundImage=t.portrait(e.breed),f.append(i)}),l.append(f);let p=m5($(`button`,`disc x`,f5(`x`),{"aria-label":`Finish`}),P),m=$(`div`,`carelow`),h=$(`div`,`caretip`),g=$(`div`,`tools foods`),_=$(`div`,`tools`),v={};g.hidden=!0,h.innerHTML=`<span></span><b><u></u></b>`;let y=()=>{let e=r.tool;for(let t in v)v[t].classList.toggle(`on`,t===e||t===`wash`&&e===`rinse`);h.classList.toggle(`work`,!!e),h.firstChild.textContent=e?L[e](a.name):`What would ${a.name} like?`,c.innerHTML=e?R[e]:``},b=e=>{g.hidden=e!==`feed`,e===`feed`?r.pick(null):L[e]?r.pick(e):(r.pick(null),r[e]()),y()};for(let[e,t,n]of I)_.append(v[e]=m5($(`button`,``,`<em>${t}</em>${n}`),()=>b(e)));for(let[e,t,n]of o5)g.append(m5($(`button`,``,`<em>${t}</em>${n}`),()=>{g.hidden=!0,r.feed(e)}));let x=null,S=e=>{if(!x||e.pointerId!==x.id)return;let t=e.clientX-x.x,n=e.clientY-x.y;x.x=e.clientX,x.y=e.clientY,c.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`;let i=r.rub(e.clientX,e.clientY,Math.min(.5,Math.hypot(t,n)/Math.min(innerWidth,innerHeight)));(i===`done`||i===`rinse`)&&y()};s.addEventListener(`pointerdown`,e=>{a8();try{s.setPointerCapture(e.pointerId)}catch{}r.tool||b(`pet`),x={id:e.pointerId,x:e.clientX,y:e.clientY},c.hidden=!1,S(e)}),s.addEventListener(`pointermove`,S);for(let e of[`pointerup`,`pointercancel`])s.addEventListener(e,()=>{x=null,c.hidden=!0});m.append(h,g,_),o.append(s,l,p,m,c),e.append(o),y();let C=()=>{D.modal===o&&(j(d,r.needs(n)),[...f.children].forEach((e,n)=>{let i=r.low(t.dogs[n]),a=e.querySelector(`b`);a&&(!i||a.textContent!==i[1])&&a.remove(),i&&!e.querySelector(`b`)&&e.append(p5(`b`,``,i[1]))}),h.querySelector(`u`).style.width=`${r.prog*100}%`,requestAnimationFrame(C))};C()}return D.openCare=oe,D.openDogs=te,D.openBook=F,D.openMenu=ae,D.photo=(n,r)=>{let i=$(`div`,`shot`),a=$(`figure`),o=$(`img`,``,``,{alt:r});o.src=n,a.append(o,p5(`figcaption`,``,r));let s=$(`div`,`row`),c=()=>{i.remove(),D.modal=null,D.hud(!0),t.panel(null)},l=()=>fetch(n).then(e=>e.blob()).then(e=>new File([e],`honeys-island.jpg`,{type:`image/jpeg`}));window.top===window?s.append(m5(p5(`button`,`btn go`,`Save photo`),async()=>{try{let e=await l();if(navigator.canShare?.({files:[e]}))return await navigator.share({files:[e]});$(`a`,``,``,{href:n,download:`honeys-island.jpg`}).click()}catch(e){e.name!==`AbortError`&&D.toast(`Press and hold the photo to save it.`)}})):a.append(p5(`figcaption`,``,`Press and hold the photo to save it.`)),s.append(m5(p5(`button`,`btn`,`Back to play`),c)),i.append(a,s),D.hud(!1),e.append(i),D.modal=i},D.start=(t,n)=>{let r=$(`div`,`start`,`<h1>Honey’s<br>Island</h1>`);r.append(p5(`p`,``,t?`Your pack is waiting for you.`:`A whole island to run, dig, swim and sniff through with your pack.`),m5(p5(`button`,`btn go`,t?`Keep playing`:`Play`),()=>{r.remove(),D.hud(!0),n()}),p5(`small`,`ver`,`Version 10`)),e.append(r)},D.dogDot=e=>{let t=f.querySelector(`b`);if(!e)return t&&t.remove();t||f.append(t=$(`b`)),t.textContent=e},D}var v5=`honeyIsland.v2`,y5=()=>({pack:C6.map(e=>({...e,wear:{},love:0})),lead:0,bones:[],places:[],pups:[],herded:!1,course:0,photos:0,hour:9.2,seen:{},finds:[],jobs:[],snacks:[],dash:{},n:{},set:{mute:!1,music:!0}});function b5(){let e=y5();try{let t=JSON.parse(localStorage.getItem(v5)||`null`);if(t){Object.assign(e,t,{set:{...e.set,...t.set}});for(let t of[`bones`,`places`,`pups`,`finds`,`jobs`,`snacks`])Array.isArray(e[t])||(e[t]=[]);for(let t of[`dash`,`n`,`seen`])e[t]&&typeof e[t]==`object`||(e[t]={})}}catch{}return e.pack=(Array.isArray(e.pack)?e.pack:[]).filter(e=>e&&x6[e.breed]).slice(0,5).map(e=>({wear:{},love:0,...e})),e.pack.length||(e.pack=y5().pack),e.pack[e.lead]||(e.lead=0),e}var x5=q,S5=e=>document.querySelector(e),C5=matchMedia(`(pointer: coarse)`).matches,w5=new URLSearchParams(location.search);p2[0];var T5=[{id:`biscuit`,name:`Biscuit`,breed:`pupHoney`,x:-84,z:-78},{id:`pepper`,name:`Pepper`,breed:`pupLab`,x:-172,z:-22},{id:`domino`,name:`Domino`,breed:`pupDal`,x:158,z:-124},{id:`waffles`,name:`Waffles`,breed:`pupCorgi`,x:-8,z:182},{id:`frosty`,name:`Frosty`,breed:`pupHusky`,x:46,z:-164}];if(`serviceWorker`in navigator&&/\.github\.io$|^localhost$/.test(location.hostname)){let e=navigator.serviceWorker.controller,t=!1,n=!1,r,i=()=>{n||(n=!0,location.reload())};navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e&&(t=!0,document.querySelector(`.start`)||!document.querySelector(`.hud`))&&i()}),document.addEventListener(`visibilitychange`,()=>{document.hidden||(t?i():r?.update().catch(()=>{}))}),navigator.serviceWorker.register(`./sw.js`,{updateViaCache:`none`}).then(e=>(r=e,e.update())).catch(()=>{})}(async function(){let e=await ib(),t=b5(),n=S5(`#view`),r=new i2({canvas:n,antialias:!0,powerPreference:`high-performance`});r.toneMapping=4,r.shadowMap.enabled=!0,r.shadowMap.type=1;let i=new Ei,a=new Tm(52,1,.12,1500),o=x2();i.add(o.group);let s=E2(i,o.detail);s.hour=t.hour;let c=e4(i,o,s),l=l4(i,o),u=o3(i,o),d=[],f=v4(i,o,d,(e,t)=>o.piste.some(n=>Math.hypot(n.x-e,n.z-t)<6.5)||u.boxes.some(n=>Math.hypot(n.x-e,n.z-t)<Math.max(n.hw,n.hd)+1.8)||u.circles.some(n=>Math.hypot(n.x-e,n.z-t)<n.r+1)||Math.hypot(e,t-8)<14||Math.hypot(e+105,t-88)<25||Math.abs(e-118)<14&&t>46&&t<84||T5.some(n=>Math.hypot(n.x-e,n.z-t)<3)),p=E3(o,u,d),m=r6(i),h=i6(i),g=i4(i,o,s,o.detail),_=a6(i,o,p,u.spots,t.bones),v=C3(i,o,p.ground,u.pen,wb),y=gx(o,p,c,m,h,g,(e,t)=>U.splat(e,t));o8(t.set.mute),s8(t.set.music);let b=new pc(new np(.075,20,14),new mp({color:0xcfe23a,roughness:.85,emissive:3818496}));b.castShadow=!0,b.visible=!1,i.add(b);let x={mode:`none`,pos:b.position,v:new x5,by:null,for:null},S={c:{value:new J(0xfff08a)},t:{value:0}},C=new pc(new lu(.55,.55,40,20,1,!0),new fp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:S,vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 c; uniform float t; varying vec2 u; void main(){ gl_FragColor = vec4(c, pow(1.0 - u.y, 2.2) * (0.42 + 0.12 * sin(t * 3.0 + u.y * 22.0))); }`}));C.visible=!1,i.add(C);let w=new pc(new rp(1.15,.05,8,40),new tc({color:0xffe14a}));w.visible=!1,i.add(w);let T=[0,1,2].map(()=>{let e=new eh(0xffb860,0,22,1.5);return i.add(e),e}),E=[],D=new Map,O=[],k=e=>()=>{let t=e.group.position.distanceTo(a.position);u8(e.B.voice||1,X(1.15-t/45,0,1))},A=(t,n)=>{let r=new Cb(e,t.breed,t.name,t.collar);return r.heightAt=(e,t)=>p.ground(e,t,r.group.position.y),r.headPos=new x5,r.onBark=k(r),r.happy=.6,wx(r,t.wear),i.add(r.group),D.set(r,new _x(r,n)),r},j=(e,t,n,r)=>{e.group.position.set(t,p.ground(t,n,o.heightAt(t,n)+.6),n),r!==void 0&&(e.group.rotation.y=r),e.vy=0,e.air=!1,e.speed=0,e.state=`idle`,e.deck=void 0},M=()=>{let e=0;E.forEach((n,r)=>{if(r!==t.lead){let t=D.get(n);t.slot=e,t.side=e++%2?1:-1}})};t.pack.forEach((e,t)=>{let n=A(e,t);E.push(n),j(n,t*1.2-1.2,15.5-t%2*.8,.1*(1-t))}),M();for(let e of D.values())e.with=!0;let N=E[t.lead];for(let e of T5){let n=t.pups.includes(e.id),r=A({breed:e.breed,name:e.name,collar:0xf0b429,wear:{}},5);if(r.pup=e,r.mode=n?`yard`:`lost`,n)j(r,Math.random()*10-5,18+Math.random()*5,Math.random()*6);else{let t=e.x,n=e.z;for(let r=0;r<400&&(!p.reach(t,n)||p.resolve({x:t,z:n},.6,o.heightAt(t,n),1));r++)t=e.x+Math.cos(r*2.4)*Math.sqrt(r)*.9,n=e.z+Math.sin(r*2.4)*Math.sqrt(r)*.9;j(r,t,n,1),r.state=`sit`}O.push(r)}let P=new Ei,ee=new Tm(26,1,.1,20),te=new Set,ne=new rh(0xfff0d8,3);ne.position.set(1.5,3,3),P.add(new pm(0xe8f4ff,9083504,2.2),ne),P.background=new J(0xa9d6e2);let re=t=>{if(!te.has(t)){te.add(t);let i=db(e,t);i.setShells(12),P.add(i.root),i.root.updateMatrixWorld(!0);let a=i.bone.head.getWorldPosition(new x5),o=x6[t].shape.head||1;a.y+=.02,a.z+=.05,ee.position.set(a.x+.85*o,a.y+.12,a.z+1.75*o),ee.lookAt(a);let s=r.getSize(new K),c=r.getPixelRatio(),l=r.shadowMap.autoUpdate;r.setPixelRatio(1),r.setSize(168,168,!1),r.shadowMap.autoUpdate=!1,r.render(P,ee);let u=document.createElement(`canvas`);u.width=u.height=168,u.getContext(`2d`).drawImage(n,0,0),document.documentElement.style.setProperty(`--dog-${t}`,`url(${u.toDataURL(`image/jpeg`,.86)})`),r.shadowMap.autoUpdate=l,r.setPixelRatio(c),r.setSize(s.x,s.y,!1),P.remove(i.root),i.dispose()}return`var(--dog-${t})`},ie=!1,F=null,ae=!1,I=null,L=null,R=0,oe=null,se=0,ce=null,le=null,ue=0,de=0,fe=0,pe=null,me=0,he=0,ge=0,_e=0,ve=0,ye=0,be=e=>e.ok?e.ok(t):_.left(e.place).length===0,xe=()=>{t.hour=s.hour,function(e){try{return localStorage.setItem(v5,JSON.stringify(e)),!0}catch{return!1}}(t)},Se=e=>X(1+Math.floor(e.love/30),1,5),Ce=(e,t)=>B.toast(e,t);function we(e,n){let r=t.pack[e];if(!r)return;let i=Se(r);r.love+=n;let a=E[e].group.position;E[e].happy=1,m.burst(`heart`,a.x,a.y+E[e].height,a.z,4,{speed:.35,up:.8,size:.19,life:1.2,color:[0xf0567a,0xff8fae]}),Se(r)>i&&(Ce(`${r.name} has a new friendship heart!`,{big:!0}),rx())}function Te(){t.outfits||(t.outfits=[]);for(let e of Sx)be(e)&&!t.outfits.includes(e.id)&&(t.outfits.push(e.id),t.fresh=(t.fresh||0)+1,setTimeout(()=>{Ce(`New outfit: ${e.name}`,{big:!0,sub:`Open My dogs to try it on.`}),rx()},1500));B.dogDot(t.fresh||0),xe()}let Ee=e=>E.filter(t=>t!==N&&t.group.visible&&t.group.position.distanceTo(N.group.position)<e),et=e=>{let t=N.group.position;return e.reduce((e,n)=>{let r=Math.hypot(n.x-t.x,n.z-t.z);return r<e[0]?[r,n]:e},[1e9,null])},tt=()=>O.filter(e=>e.mode===`lost`).map(e=>({x:e.group.position.x,z:e.group.position.z,pup:e}));function nt(e){L=e,B.goal(e&&{text:e.text,stop:e.stop||(()=>nt(null))}),C.visible=!!e,e&&(C.position.set(e.x,o.heightAt(e.x,e.z)+19,e.z),R=7,oe=e)}let z=(e,t)=>{let n={paw:2.4,beg:2.6,bow:1.8,spin:1.3,roll:1.8,flip:1,dead:3,howl:2.8,belly:3}[t];t===`sit`||t===`lie`?e.state=e.state===t?`idle`:t:(e.state=t===`paw`||t===`beg`?`sit`:`idle`,e.play(t,n))},rt={save:t,dogs:E,portrait:re,store:xe,unlocked:be,loveLevel:Se,get lead(){return N},panel(e,n){F=e,ae=e===`dogs`||e===`care`,I=n||null,e!==`care`&&ct.stop(),e===`dogs`&&(t.fresh=0,B.dogDot(0),n.state!==`swim`&&!(U.ride&&n===N)&&(n.state=`idle`,n.lookAt=null)),e||(a.position.distanceTo(N.group.position)>20&&(W.snap=!0),xe())},setLead(e){E[e]===N||ue>0||(E[e].group.position.distanceTo(N.group.position)>22?lt(()=>rt.swap(e,!0)):rt.swap(e,!1))},swap(e,n){U.leave(),gt();let r=N;if(t.lead=e,N=E[e],n){for(let e of D.values())e.d.pup||e.free();x.mode!==`none`&&(x.mode=`none`,b.visible=!1),W.snap=!0,W.yaw=N.group.rotation.y}D.get(r).free(),D.get(N).free(),N.act=null,N.state!==`swim`&&(N.state=`idle`),le=null,M(),B.pack(),ix();let i=N.group.position;m.burst(`star`,i.x,i.y+N.height,i.z,8,{speed:.8,up:1,size:.14,life:.8,color:0xe8f46a}),xe()},adopt(){let e=Object.keys(x6).filter(e=>!x6[e].hidden&&!t.pack.some(t=>t.breed===e)),n=[`Biscuit`,`Poppy`,`Teddy`,`Bella`,`Max`,`Luna`,`Rusty`,`Daisy`].filter(e=>!t.pack.some(t=>t.name===e)),r=e[Math.floor(Math.random()*e.length)]||`golden`,i={name:n[Math.floor(Math.random()*n.length)]||`Buddy`,breed:r,wear:{},love:0};t.pack.push(i);let a=A(i,t.pack.length-1),o=N.group.position,s=N.group.rotation.y+2.2;j(a,o.x+Math.sin(s)*1.6,o.z+Math.cos(s)*1.6,N.group.rotation.y),E.push(a),M(),B.pack(),a.play(`bark`,.8),xe()},remove(e){if(U.leave(),t.pack.length<2)return;let n=E[e];x.by===n&&(x.mode=`none`,b.visible=!1),D.delete(n),n.dispose(),E.splice(e,1),t.pack.splice(e,1),t.lead=n===N?0:E.indexOf(N),N=E[t.lead],M(),B.pack(),xe()},rebreed(e,n){U.leave();let r=t.pack[e],i=E[e],a=i.group.position.clone(),o=i.group.rotation.y;if(r.breed===n)return;let s=Object.entries(x6).some(([,e])=>e.label===r.name);r.breed=n,s&&(r.name=x6[n].label);let c=D.get(i);D.delete(i),x.by===i&&(x.mode=`none`,b.visible=!1),i.dispose();let l=A(r,c.slot);l.group.position.copy(a),l.group.rotation.y=o,E[e]=l,i===N&&(N=l),M(),B.pack(),xe(),m.burst(`star`,a.x,a.y+.6,a.z,12,{speed:1,up:1.2,size:.14,color:0xfff0a0})},redress(e){wx(E[e],t.pack[e].wear),tx()},travel(e){lt(()=>{U.leave();let t={home:[0,20],beach:[40,162],park:[-96,74],farm:[112,38],savanna:[136,-92],forest:[-136,-30],lake:[-42,-84],snow:[18,-164]}[e.id];E.forEach((e,n)=>{e===N?j(e,t[0],t[1],0):D.get(e).with&&j(e,t[0]+.9+n*.9,t[1]+n%2*1.1,0)}),it().forEach((e,n)=>j(e,t[0]-1-n*.6,t[1]-1.2,0));let n=Math.atan2(e.x-t[0],e.z-t[1]);N.group.rotation.y=W.yaw=n,W.snap=!0,gt()})},guide:nt,get weather(){return t.set.weather||`auto`},setWeather(e){ot.choose(e),xe()},setHour(e){lt(()=>{s.hour=e,xe()})},reset(){(function(){try{localStorage.removeItem(v5)}catch{}})(),rt.wiped=!0,location.reload()},jump(){if(fe=0,U.ride)return U.jump();ue>0||N.air||(le&&(le.t=0),N.state!==`swim`&&(N.state===`idle`?(N.act=null,N.air=!0,N.vy=5.9,E8()):N.state=`idle`))},bark(){fe=0,N.act?.name!==`bark`&&(N.state===`sleep`&&(N.state=`idle`),N.play(`bark`,.84),v.bark=1.2,Ee(40).forEach(e=>{Math.random()<.6&&!e.act&&setTimeout(()=>e.play(`bark`,.42),500+Math.random()*900)}))},sniff(){if(fe=0,N.state===`swim`||ue>0)return;N.state=`idle`,N.play(`sniff`,1.9),h8();let e=L;if(!e){let[t,n]=et([..._.left(),...tt()]);if(n){e=n;let r=Math.round(t/5)*5;Ce(n.pup?`You smell a lost puppy! About ${r} steps away.`:t<6?n.buried?`It is buried right here. Dig!`:`A golden bone is right here!`:`You smell ${n.buried?`something buried`:`a golden bone`}. About ${r} steps away.`)}else Ce(`You have found every secret on the island!`)}e&&(R=9,oe=e)},trick(e){fe=0,N.state===`swim`||ue>0||(z(N,e),e===`howl`&&f8(N.B.voice||1),E.forEach((t,n)=>{if(t===N)return we(n,.6);t.group.position.distanceTo(N.group.position)<9&&t.state!==`swim`&&setTimeout(()=>{D.get(t)&&(D.get(t).t=4),z(t,e),e===`howl`&&f8(t.B.voice||1)},350+n*260)}))},throwBall(){if(fe=0,ue>0)return;if(x.mode===`held`&&x.by!==N)return Ce(`${x.by.name} is bringing the ball back.`);let e=N.mouth.getWorldPosition(new x5),n=W.yaw;x.mode=`free`,x.by=null,x.age=0,x.told=!1,x.for=Ee(16).filter(e=>e.state!==`sleep`&&e.state!==`swim`&&!D.get(e).mode).sort((e,t)=>e.group.position.distanceTo(N.group.position)-t.group.position.distanceTo(N.group.position))[0]||null,x.for&&(D.get(x.for).react=0),b.visible=!0,x.pos.copy(e),x.pos.y+=.25,x.v.set(Math.sin(n)*8.5,5.8,Math.cos(n)*8.5),E8(),t.seen.ball||(t.seen.ball=1,Ce(x.for?`Race ${x.for.name} to the ball!`:`Run and fetch it!`))},act(){fe=0,ue>0||(pe?pe.run():H()?U.dig():rt.trick(N.state===`sit`?`lie`:`sit`))},photo(){B.hud(!1),F=`photo`,E.forEach(e=>{e.group.position.distanceTo(N.group.position)<12&&(e.lookAt=a.position)}),setTimeout(()=>{er(0);let e=Math.min(1600,n.width),r=Math.round(e*n.height/n.width),i=document.createElement(`canvas`);i.width=e,i.height=r,i.getContext(`2d`).drawImage(n,0,0,e,r),ox(),t.photos++,B.photo(i.toDataURL(`image/jpeg`,.9),`${N.name} at ${V()?.name||`the island`}`)},260)},get care(){return ct},openCare(e){let t=E[e];if(U.ride&&t===N&&U.dismount(),U.endGame(),t===N&&(t.state===`swim`||p.depth(t.group.position.x,t.group.position.z)>.25))return Ce(`Come out of the water first.`),!1;if(t.air&&(t.air=!1,t.group.position.y=p.ground(t.group.position.x,t.group.position.z,t.group.position.y)),t!==N&&(t.state===`swim`||p.depth(t.group.position.x,t.group.position.z)>.1)){let e=U.hobbies[1].p;j(t,e.x,e.z,0)}x.by===t&&(x.mode=`none`,x.by=null,b.visible=!1),N.lookAt=null,le=null,rt.panel(`care`,t),ct.start(t);let n=t.group.position;st=1.15;for(let e of[1.15,-1.15,.7,-.7,1.7,-1.7]){let r=t.group.rotation.y+e,i={x:n.x+Math.sin(r)*2.2,z:n.z+Math.cos(r)*2.2};if(!p.resolve(i,.4,n.y+.3,.9)&&p.sight(new x5(n.x,n.y+.4,n.z),new x5(i.x,n.y+.8,i.z))===1&&o.heightAt(i.x,i.z)<n.y+.5){st=e;break}}return!0},things:()=>[ct.list(()=>B.openCare()),...U.list()],get mates(){return E.map((e,n)=>({d:e,i:n,breed:t.pack[n].breed,name:e.name,on:e===N}))},goals(){let e=40-_.left().length,n=[],r=e=>()=>e();n.push({icon:`🧭`,name:`Explore the island`,sub:`${t.places.length} of 8 places found`,done:t.places.length>=8,go:r(()=>{let[,e]=et(p2.filter(e=>!t.places.includes(e.id)));return{x:e.x,z:e.z,place:e.id,text:`Find the new place`}})}),n.push({icon:`🐶`,name:`Bring the lost puppies home`,sub:`${t.pups.length} of 5 are home${it().length?`, ${it().length} following you`:``}`,done:t.pups.length>=5,go:r(()=>{let e=et(tt())[1];return it().length||!e?{x:0,z:20,text:`Take the puppy home`,home:!0}:{x:e.x,z:e.z,text:`Find the lost puppy`}})}),n.push({icon:`🐑`,name:`Herd the sheep`,sub:t.herded?`All 8 in the pen`:`Chase all 8 sheep into the pen`,done:t.herded,go:r(()=>({x:u.pen.gate.x,z:u.pen.gate.z+4,text:`Go to the sheep pen`}))}),n.push({icon:`🏅`,name:`Run the agility course`,sub:t.course?`Best time ${t.course.toFixed(1)} seconds`:`Eight obstacles against the clock`,go:r(()=>({x:u.course[0].x,z:u.course[0].z+3,text:`Go to the first jump`}))}),n.push({icon:`🦴`,name:`Find the golden bones`,sub:`${e} of 40 found`,done:e===40,go:r(()=>{let e=et(_.left())[1];return{x:e.x,z:e.z,text:e.buried?`Dig up the buried bone`:`Find the golden bone`}})});for(let e of p2)if(t.places.includes(e.id)){let t=_.left(e.id).length,i=Sx.find(t=>t.place===e.id);n.push({icon:e.icon,name:e.name,sub:t?`${5-t} of 5 bones. Reward: ${i.name.toLowerCase()}`:`All 5 bones found`,done:!t,go:r(()=>{let t=et(_.left(e.id))[1];return{x:t.x,z:t.z,text:`Find a bone at ${e.name}`}})})}return n}},B=_5(S5(`#ui`),rt,o),it=()=>O.filter(e=>e.mode===`follow`),V=()=>{let e=N.group.position;return p2.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0]},at=(e,t,n=4.6)=>Ce(e,{big:!0,sub:t,time:n}),H=()=>!N.air&&N.state!==`swim`&&!U.ride&&![`water`,`wood`].includes(p.surface(N.group.position.x,N.group.position.z)),U=i5({S:t,T:o,P:u,phys:p,scene:i,fx:m,sfx:wb,water:c,puddles:g,zoo:v,bones:_,dogs:E,pups:O,minds:D,love:we,say:Ce,big:at,news:Te,store:xe,setGuide:nt,ui:B,placeAt:j,get C(){return W},fade:lt,zone:V,lead:()=>N,setLead:e=>rt.setLead(e),running:()=>!!ce,care:{gain:(e,t,n)=>ct.gain(e,t,n)},regoal:()=>B.goal(L&&{text:L.text,stop:L.stop||(()=>nt(null))})}),ot=r4({S:t,T:o,scene:i,sky:s,water:c,puddles:g,fx:m,sfx:wb,phys:p,say:Ce,big:at,news:Te,love:we,lead:()=>N,count:e=>{t.n[e]=(t.n[e]||0)+1}}),st=1.15,ct=u5({S:t,scene:i,dogs:E,lead:()=>N,phys:p,fx:m,sfx:wb,cam:a,love:we,say:Ce,big:at,news:Te,store:xe});function lt(e){ue=1.1,S5(`#fade`).classList.add(`on`),setTimeout(()=>{e(),S5(`#fade`).classList.remove(`on`)},480)}function ut(){let e=N.group.position,n=(t,n)=>Math.hypot(t.x-e.x,t.z-e.z)<n,r=u.spots;if(U.ride||U.game||N.state===`swim`)return U.options(e,n);if(N.act?.name===`dig`)return pe;let i=t=>{N.group.rotation.y=Math.atan2(t.x-e.x,t.z-e.z),N.speed=0,le=null};for(let e of O)if(e.mode===`lost`&&n(e.group.position,2.2))return{icon:`🐶`,label:`Say hello`,hot:1,run(){i(e.group.position),N.play(`bow`,1.3),e.mode=`follow`,e.state=`idle`,e.play(`spin`,1.2),nx(),m.burst(`heart`,e.group.position.x,e.group.position.y+.5,e.group.position.z,9,{speed:.7,up:1,size:.2,color:0xf0567a}),Ce(`You found ${e.pup.name}!`,{big:!0,sub:`Now take the puppy home.`}),nt({x:0,z:20,text:`Take ${e.pup.name} home`,home:!0})}};let a=_.list.find(e=>!e.got&&e.buried&&n(e,1.7));return a?{icon:`🦴`,label:`Dig`,hot:1,run(){if(N.act)return;i(a);let e=0,t=setInterval(()=>{if(++e>9)return clearInterval(t);g8(),m.burst(`puff`,a.x,a.y+.15,a.z,5,{speed:1.4,up:1.7,g:5,size:.24,life:.7,a:.8,color:8017462})},220);N.state=`idle`,N.play(`dig`,2.2,()=>{N.dirt=Math.min(1,N.dirt+.35),ft(a)})}}:n(r.food,1.3)?{icon:`🍖`,label:`Eat`,hot:1,run(){if(N.act)return;i(r.food),N.state=`idle`,C8();let e=N,n=ct.needs(t.lead).food>.9;N.play(`eat`,2.4,()=>{ct.gain(e,`food`,.6),we(E.indexOf(e),n?.5:4)})}}:n(r.bowl,1.3)?{icon:`💧`,label:`Drink`,run(){if(!N.act){i(r.bowl),N.state=`idle`,w8();{let e=N;N.play(`drink`,2.2,()=>{ct.gain(e,`water`,.6),we(E.indexOf(e),1)})}}}}:n(r.bed,1.5)||n(r.kennel,1.6)?{icon:`😴`,label:s.night>.5?`Sleep`:`Nap`,run:dt}:!ce&&n(u.course[0],5)?{icon:`🏁`,label:`Start`,hot:1,run:ht}:t.herded&&v.penned>=8&&n(u.pen.gate,5)?{icon:`🐑`,label:`Let out`,run(){v.sheepOut(),Ce(`Off they go! See if you can herd them again.`)}}:n(r.campfire,4)?{icon:`🔥`,label:`Cosy up`,run(){i(r.campfire),N.state=`lie`,we(t.lead,.7);for(let e of Ee(9)){let t=D.get(e);t.pause=12,t.t=12,e.state=`lie`,we(E.indexOf(e),.7)}}}:U.options(e,n)||((x.mode===`free`||x.mode===`rest`)&&x.pos.distanceTo(e)<1.3?{icon:`🎾`,label:`Pick up`,run:()=>pt(N)}:x.mode===`held`&&x.by===N?{icon:`🎾`,label:`Throw`,run:()=>rt.throwBall()}:!N.air&&p.depth(e.x+Math.sin(N.group.rotation.y)*.5,e.z+Math.cos(N.group.rotation.y)*.5)>.02&&N.speed<.5&&(n(Z,Z.r+6)||n(m2,m2.r+4))?{icon:`💧`,label:`Drink`,run(){if(!N.act){N.state=`idle`,w8();{let e=N;N.play(`drink`,2.2,()=>ct.gain(e,`water`,.5))}}}}:null)}function dt(){let e=[N,...Ee(16)];e.forEach((e,t)=>{e.state=`sleep`;let n=D.get(e);n.t=9}),ue=3.4,setTimeout(()=>lt(()=>{s.hour=s.night>.4||s.hour>16?7.6:s.hour+3,e.forEach(e=>{e.state=`idle`,ct.gain(e,`rest`,1),we(E.indexOf(e),2)}),xe(),Ce(s.hour<9?`Good morning! Everyone slept well.`:`That was a lovely nap.`)}),2200)}function ft(e){e.got=!0,t.bones.push(e.id),nx(),m.burst(`star`,e.x,e.y+.6,e.z,18,{speed:1.5,up:2,g:2,size:.18,life:1.1,color:[0xffd24a,0xfff0a8]}),N.play(`stand`,1.1),we(t.lead,3);let n=_.left(e.place).length,r=p2.find(t=>t.id===e.place);Ce(n?`Golden bone! ${n} more at ${r.name}.`:`That was the last golden bone at ${r.name}!`),L&&Math.hypot(L.x-e.x,L.z-e.z)<3&&nt(null),oe===e&&(R=0),Te()}function pt(e){x.mode=`held`,x.by=e,e.play(`pick`,.5),x8(.5);let t=E.indexOf(e);t>=0&&!x.told&&(we(t,1.2),e!==N&&Ce(`${e.name} got the ball!`)),x.told=!0}let mt=e=>{e.mouth.getWorldPosition(x.pos),x.v.set(0,0,0),x.mode=`rest`,x.by=x.for=null,x.age=0,e.state=`sit`,D.get(e).t=3,e.play(`bark`,.42)};function ht(){ce={i:0,t:0},nt(null),ax(0),Ce(`Go! Follow the yellow ring.`,{big:!0}),B.goal({text:`0.0 seconds`,stop:gt})}function gt(){ce=null,w.visible=!1,B.goal(L&&{text:L.text,stop:L.stop||(()=>nt(null))})}function _t(e){let n=u.course[ce.i],r=N.group.position;ce.t+=e,B.goalText(`${ce.t.toFixed(1)} seconds   ${ce.i} of 8`),w.visible=!0,w.position.set(n.x,n.y+1+(n.kind===`ramp`?1.2:0),n.z),w.rotation.y=n.ry,w.scale.setScalar(1+Math.sin(de*6)*.05);let i=Math.cos(n.ry),a=Math.sin(n.ry),o=r.x-n.x,s=r.z-n.z,c=o*i-s*a,l=o*a+s*i,d=n.kind===`weave`?1.6:n.kind===`ramp`?.75:.95;if(Math.abs(c)<d&&Math.abs(l)<(n.kind===`ramp`?1:.5)&&r.y-n.y>(n.kind===`jump`?.3:n.kind===`hoop`?.12:n.kind===`ramp`?.8:-1)&&(ce.i++,ax(ce.i),m.burst(`star`,n.x,n.y+1,n.z,12,{speed:1.4,up:1.4,size:.16,color:0xffe14a}),ce.i>=u.course.length)){let e=!t.course||ce.t<t.course,n=ce.t;e&&(t.course=n),we(t.lead,8),gt(),rx(),Ce(e?`New best time!`:`You finished the course!`,{big:!0,sub:`${n.toFixed(1)} seconds`}),N.play(`spin`,1.3),Te()}ce&&Math.hypot(r.x+105,r.z-88)>40&&(gt(),Ce(`Agility run stopped.`))}let W={yaw:0,pitch:.24,dist:4.1,d:4.1,t:new x5,snap:!0,idle:9,k:1},vt={x:0,y:0},yt={},bt=new Map,xt=null,St=null,Ct=0,wt=new yh,Tt=new K;n.addEventListener(`pointerdown`,e=>{if(a8(),!ie||F)return;try{n.setPointerCapture(e.pointerId)}catch{}let t={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),far:0};bt.set(e.pointerId,t),e.pointerType!==`mouse`&&xt===null&&e.clientX<innerWidth*.42&&e.clientY>innerHeight*.36&&(xt=e.pointerId,St=[e.clientX,e.clientY],B.stick.show(...St)),Ct=0}),addEventListener(`pointermove`,e=>{let t=bt.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,t.far=Math.max(t.far,Math.hypot(t.x-t.sx,t.y-t.sy)),e.pointerId===xt){let e=t.x-St[0],n=t.y-St[1],r=Math.hypot(e,n);r>58&&(e*=58/r,n*=58/r),B.stick.move(e,n);let i=r<9?0:1/58;vt.x=e*i,vt.y=n*i,i&&(le=null);return}let i=[...bt].filter(([e])=>e!==xt).map(([,e])=>e);if(i.length>1){let e=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y);Ct&&(W.dist=X(W.dist*Ct/e,1.7,9)),Ct=e}else t.far>7&&(W.yaw-=n*.0056,W.pitch=X(W.pitch+r*.0042,-.22,1.25),W.idle=0)});let Et=e=>{let t=bt.get(e.pointerId);t&&(bt.delete(e.pointerId),Ct=0,e.pointerId===xt&&(xt=null,vt.x=vt.y=0,B.stick.hide()),e.type===`pointerup`&&t.far<9&&performance.now()-t.t<420&&!F&&en(t.sx,t.sy))};addEventListener(`pointerup`,Et),addEventListener(`pointercancel`,Et),n.addEventListener(`wheel`,e=>{e.preventDefault(),W.dist=X(W.dist*(1+Math.sign(e.deltaY)*.09),1.7,9)},{passive:!1});for(let e of[`gesturestart`,`contextmenu`,`dblclick`])document.addEventListener(e,e=>{e.target.closest?.(`img`)||e.preventDefault()},{passive:!1});addEventListener(`keydown`,e=>{if(!ie||e.target.tagName===`INPUT`)return;if(e.code===`Escape`)return B.modal?B.close():B.openMenu();if(F||(yt[e.code]=!0,(e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault(),e.repeat)||e.target.tagName===`BUTTON`&&(e.code===`Space`||e.code===`Enter`))return;a8();let n={Space:rt.jump,KeyE:rt.act,Enter:rt.act,KeyQ:rt.sniff,KeyB:rt.bark,KeyF:rt.throwBall,KeyM:B.openBook,KeyP:rt.photo,Tab:()=>rt.setLead((t.lead+1)%E.length)}[e.code];n&&(e.preventDefault(),n())}),addEventListener(`keyup`,e=>{yt[e.code]=!1}),addEventListener(`blur`,()=>{for(let e in yt)yt[e]=!1});function en(e,t){Tt.set(e/innerWidth*2-1,1-t/innerHeight*2),wt.setFromCamera(Tt,a),fe=0;let n=new x5,r=null,i=1e9;for(let e of[...E,...O]){n.copy(e.group.position),n.y+=e.height*.55;let t=wt.ray.distanceToPoint(n),o=n.distanceTo(a.position);t<e.height*.62&&o<14&&o<i&&(r=e,i=o)}if(r)return tn(r);let s=wt.ray.origin,c=wt.ray.direction;for(let e=1,t=.3;e<70;e+=t,t*=1.06){let t=s.x+c.x*e,n=s.y+c.y*e,r=s.z+c.z*e;if(n<Math.max(o.heightAt(t,r),o.waterAt(t,r))){let e=Math.hypot(t-N.group.position.x,r-N.group.position.z);le={x:t,z:r,t:14,sp:e>9?7.5:e>3?4:1.6},m.add(`ring`,t,Math.max(o.heightAt(t,r),o.waterAt(t,r))+.12,r,{size:.45,grow:.7,life:.6,color:0xe8f46a});return}}}function tn(e){if(e.act)return;let t=e.group.position;e.state!==`swim`&&e.play(Math.random()<.25?`belly`:`pet`,1.9),e.happy=1;let n=E.indexOf(e);n>=0?(we(n,de-(e.petAt||-99)>6?2.5:.2),ct.gain(e,`fun`,.06)):(m.burst(`heart`,t.x,t.y+.4,t.z,5,{speed:.4,up:.8,size:.18,color:0xf0567a}),d8(1.5,.06)),e.petAt=de,tx()}let nn=[[.8,.3,7,1024],[1,.45,9,1024],[1.25,.65,12,2048],[1.5,.85,14,2048],[2,1,16,2048]],rn=-1,an=0,G=0,on=9,sn=0,cn=!1;function ln(e){if((e=X(e,0,4))===rn)return;rn=e;let[t,n,,i]=nn[e];r.setPixelRatio(Math.min(devicePixelRatio||1,t)),l.setQuality(n),s.map!==i&&s.setShadow(i,24),un()}function un(){let e=innerWidth,t=innerHeight;r.setSize(e,t,!1),a.aspect=e/t,a.fov=e<t?64:52,a.updateProjectionMatrix(),m.mat.uniforms.h.value=t*r.getPixelRatio()/(2*Math.tan(a.fov*Math.PI/360))}addEventListener(`resize`,un);function dn(e){if(w5.has(`q`)||e>.4||(an+=e,G++,an<2.2))return;let t=an/G*1e3;if(an=G=0,!cn){if(t>23&&rn>0){if(sn&&t>sn*.93){cn=!0,ln(rn+1);return}sn=t,on=rn,ln(rn-1)}else sn=0,t<17.6&&rn+1<on&&ln(rn+1)}}let fn=new x5,pn=new x5,mn=new x5,hn=new x5,gn=0,_n=0,vn=e=>{let t=e.group.position;return Number.isFinite(t.x+t.y+t.z+e.group.rotation.y+e.speed)};function yn(){for(let e of[...E,...O])vn(e)||(e.turn=0,e.act=null,j(e,E.indexOf(e)*1.2,20,0),D.has(e)&&(D.get(e).goal=null),e===N&&(U.leave(),le=null,W.snap=!0));for(let e of[`yaw`,`pitch`,`dist`,`k`])Number.isFinite(W[e])||(W[e]={yaw:0,pitch:.24,dist:4.1,k:1}[e],W.snap=!0);Number.isFinite(a.position.x+a.position.y+a.position.z+W.t.x+W.t.y+W.t.z)||(a.position.set(N.group.position.x,N.group.position.y+2,N.group.position.z-4),W.t.copy(N.group.position),W.snap=!0),Number.isFinite(gn+_n)||(gn=_n=0)}function bn(e){yn();let t=innerWidth,n=innerHeight,r=0,i=0,s=ae&&I?I:N,c=s.group.position;if(ae&&I){let l=F===`care`,u=s.group.rotation.y+(l?st:.55+Math.sin(de*.35)*.5),d=1.15+s.height*(l?t>n?1.75:2.6:1.9);mn.set(c.x,c.y+s.height*.58,c.z),pn.set(c.x+Math.sin(u)*d,c.y+s.height*.95,c.z+Math.cos(u)*d),pn.y=Math.max(pn.y,o.heightAt(pn.x,pn.z)+.25);let f=e&&a.position.distanceTo(pn)<20?1-Math.exp(-5*e):1;a.position.lerp(pn,f),W.t.lerp(mn,f),l?i=n*(t>n?.09:.06):t>n?r=Math.min(440,t*.5)/2:i=n*.24}else{let t=U.ride?U.ride.v:N.speed;if(W.idle+=e,t>.8&&W.idle>1.3){let n=hb((U.ride?U.ride.yaw:N.group.rotation.y)-W.yaw);Math.abs(n)<2.6&&(W.yaw+=n*(1-Math.exp(-e*(.5+t*.16)))),W.pitch=mb(W.pitch,.24+(U.ride?.down||0)*.7,U.ride?1.5:.6,e)}yt.KeyJ&&(W.yaw+=e*2),yt.KeyL&&(W.yaw-=e*2),mn.set(c.x,c.y+s.height*1+.12,c.z),W.snap?W.t.copy(mn):(W.t.x=mb(W.t.x,mn.x,12,e),W.t.z=mb(W.t.z,mn.z,12,e),W.t.y=mb(W.t.y,mn.y,7,e));let n=W.dist*(.72+s.height*.5)*(1+t*.018+(U.ride?.25:0)),r=Math.cos(W.pitch);fn.set(-Math.sin(W.yaw)*r,Math.sin(W.pitch),-Math.cos(W.yaw)*r),pn.copy(W.t).addScaledVector(fn,n);let i=p.sight(W.t,pn);W.k=i<W.k?i:mb(W.k,i,2.5,e),pn.copy(W.t).addScaledVector(fn,n*W.k);let l=Math.max(o.heightAt(pn.x,pn.z),o.waterAt(pn.x,pn.z))+.38;pn.y<l&&(pn.y=l),W.snap||F===null&&W.wasPanel?a.position.copy(pn):a.position.lerp(pn,1-Math.exp(-18*e)),W.snap=!1}W.wasPanel=ae,a.lookAt(W.t);let l=e?1-Math.exp(-6*e):1;gn+=(r-gn)*l,_n+=(i-_n)*l,Math.abs(gn)+Math.abs(_n)>.5?a.setViewOffset(t,n,gn,_n,t,n):a.view?.enabled&&a.clearViewOffset()}let q={yaw:0,speed:0};function xn(e){de+=e,fe+=e,ue=Math.max(0,ue-e),s4.value+=e;let t=N.group.position,n=vt.x,r=vt.y,i=Math.hypot(n,r),l=!1;if(ie&&!F&&ue<=0){let e=(yt.KeyD||yt.ArrowRight?1:0)-(yt.KeyA||yt.ArrowLeft?1:0),t=(yt.KeyS||yt.ArrowDown?1:0)-(yt.KeyW||yt.ArrowUp?1:0);(e||t)&&(n=e,r=t,i=1,l=!0,le=null)}else i=0;if(q.speed=0,i>.1)q.yaw=W.yaw+Math.atan2(-n,-r),q.speed=l?yt.ShiftLeft||yt.ShiftRight?9.2:5:i<.45?1.2+i:d2(1.7,9.2,X((i-.45)/.5,0,1)),fe=0;else if(le&&!F){let n=le.x-t.x,r=le.z-t.z,i=Math.hypot(n,r);le.t-=e,i<.45||le.t<0||N.hit&&(le.t-=e*6)<0?le=null:(q.yaw=Math.atan2(n,r),q.speed=Math.min(le.sp,.8+i*1.8),fe=0)}N.act&&q.speed>.5&&![`dig`,`eat`,`drink`,`bark`,`pick`,`shake`].includes(N.act.name)&&(N.act=null),U.ride?U.drive(q,e):y(N,q,e,+!!ie);let u=e=>(hn.copy(e).sub(a.position),hn.dot(a.getWorldDirection(pn))>0),d=[...E,...it()],f={lead:N,others:d,ball:x,yard:null,night:s.night,take:pt,drop:mt,hobbies:U.hobbies,plans:E.map(e=>e===N?null:D.get(e).plan),place:(e,t,n)=>j(e,t,n,Math.random()*6),toy:U.toys[0].p,fx:m,surface:p.surface},h=E.concat(O);for(let n of h){let r=n.group.position,i=r.distanceTo(a.position),o=i<26;if(n.group.visible=i<130&&!(ae&&n!==I&&i<2.6),n!==N&&n.group.visible){if(n.pup&&n.mode===`lost`)n.lookAt=i<25?N.headPos:null,n.speed=0,n.cry=(n.cry??2)-e,i<45&&n.cry<0&&(n.cry=3+Math.random()*3,d8(1.3,.16*(1-i/50)),m.add(`note`,r.x,r.y+.7,r.z,{size:.3,vy:.5,life:1.6,color:0xffffff,sway:.2}));else if(n.mode===`hide`)n.speed=0,n.lookAt=null;else if(ae&&n===I)n.speed=mb(n.speed,0,6,e),n.lookAt=null;else{f.yard=n.mode===`yard`?[0,20]:null,f.first=Math.hypot(r.x,r.z-10)<32;let i=D.get(n),a=i.with||n.mode===`follow`,s=ue>0&&n.state===`sleep`?{yaw:0,speed:0}:i.want(e,f),c=r.distanceTo(t);if(a&&(c>60||c>26&&!u(r))){let e=W.yaw+Math.PI+(i.slot-1)*.4;j(n,t.x+Math.sin(e)*9,t.z+Math.cos(e)*9,W.yaw)}y(n,s,e,o?.28:0)}}if(n!==N&&i>=130&&!n.mode&&!D.get(n).with?((x.by===n||x.for===n)&&(x.mode=`none`,x.by=x.for=null,b.visible=!1),ie&&!D.get(n).mode&&D.get(n).far(e,f)):n!==N&&i>=130&&(!n.mode||n.mode===`follow`)&&j(n,t.x-Math.sin(W.yaw)*7,t.z-Math.cos(W.yaw)*7,W.yaw),n.happy=mb(n.happy,.6,.12,e),n.group.visible&&ot.soak(n,e),n.group.visible){n.update(e,o),n.m.bone.head.getWorldPosition(n.headPos),n.worn.length&&Tx(n,de);let t=nn[rn][2];n.m.setShells(i<5?t:i<10?Math.ceil(t*.7):i<22?Math.ceil(t*.4):i<50?4:2,i<9)}n.state===`sleep`&&Math.random()<e*.8&&m.add(`zzz`,n.headPos.x,n.headPos.y+.25,n.headPos.z,{size:.22,vy:.35,sway:.15,life:2,color:0xffffff,a:.85})}for(let t=0;t<d.length;t++)for(let n=t+1;n<d.length;n++){let r=d[t].group.position,i=d[n].group.position,a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o),c=.24+(d[t].size+d[n].size)*.42;if(s<c&&s>.001&&Math.abs(r.y-i.y)<.6){let l=(c-s)/s*Math.min(1,e*7),u=d[t]===N?0:d[n]===N?1:.5;r.x-=a*l*u,r.z-=o*l*u,i.x+=a*l*(1-u),i.z+=o*l*(1-u)}}if(F===`care`?fe=0:N.lookAt=F===`photo`||fe>5&&N.state!==`sleep`&&!N.act&&Math.sin(de*.3)>.2?a.position:null,fe>14&&N.state===`idle`&&!N.act&&ie&&(N.state=`sit`),fe>60&&N.state===`sit`&&(N.state=`lie`),x.mode===`free`||x.mode===`rest`){let n=x.pos,r=o.waterAt(n.x,n.z);x.age=(x.age||0)+e,x.v.y-=11*e,n.addScaledVector(x.v,e);let i=p.ground(n.x,n.z,n.y)+.075,a={x:n.x,z:n.z};if(p.resolve(a,.08,n.y-.1,.2)&&(x.v.x*=-.4,x.v.z*=-.4,n.x=a.x,n.z=a.z),i<r-.05&&n.y<r)n.y=mb(n.y,r,8,e),x.v.multiplyScalar(Math.exp(-2.5*e)),x.v.y<-2&&(_8(.4),c.ripple(n.x,n.z,.8)),x.v.y=0;else if(n.y<i){n.y=i,x.v.y<-1.2?(x8(X(-x.v.y/9,0,.8)),x.v.y*=-.58):x.v.y=0;let t=Math.exp(-1.5*e);x.v.x*=t,x.v.z*=t}b.rotation.x+=x.v.z*e*9,b.rotation.z-=x.v.x*e*9,x.mode===`rest`?x.age>3&&t.distanceTo(n)>14&&(x.mode=`none`,b.visible=!1):x.age>.7&&t.distanceTo(n)<.6&&pt(N),(x.age>40||t.distanceTo(n)>70)&&(x.mode=`none`,b.visible=!1)}else x.mode===`held`&&x.by.mouth.getWorldPosition(x.pos);v.update(e,h.filter(e=>e.group.visible&&e.mode!==`lost`).map(e=>e.group.position).sort((e,n)=>e===t?-1:+(n===t)),t,s.night,(e,t,n)=>p.resolve(e,t,n,.6)),_.update(e,t,m),ie&&ct.update(e),U.step(ie?e:0),ie&&Cn(e,t),wn(e,t)}t.herded&&v.sheepIn();let Sn=t.herded?8:0;function Cn(e,n){for(let e of _.list)if(!e.got&&!e.buried&&Math.hypot(e.x-n.x,e.z-n.z)<.95&&Math.abs(e.y+.3-n.y)<1.2){ft(e);break}if(N.speed>1.5&&B.trayOff(),ce&&_t(e),Math.hypot(n.x,n.z-14)<17)for(let e of it()){e.mode=`yard`,t.pups.push(e.pup.id),we(t.lead,8),rx();let n=e.group.position;m.burst(`heart`,n.x,n.y+.5,n.z,14,{speed:1,up:1.4,size:.2,color:[0xf0567a,0xffd24a]}),Ce(`${e.pup.name} is home!`,{big:!0,sub:t.pups.length<5?`${5-t.pups.length} more to find.`:`Every puppy is safe and sound.`}),L?.home&&nt(null),Te()}if(v.penned!==Sn&&(v.penned>Sn&&Math.hypot(n.x-118,n.z-57)<45&&(ax(v.penned),v.penned===8?(t.herded||(t.herded=!0,Te()),we(t.lead,8),rx(),Ce(`All the sheep are in the pen!`,{big:!0,sub:`What a good sheepdog.`})):Ce(`${v.penned} of 8 sheep in the pen`)),Sn=v.penned),L&&!L.keep&&Math.hypot(L.x-n.x,L.z-n.z)<(L.place?18:L.home?0:4)&&nt(null),(_e-=e)<0){_e=.5;let e=V(),n=s.hour,r=n<5||n>20?`Night`:n<11.5?`Morning`:n<14?`Midday`:n<17.5?`Afternoon`:`Evening`;B.place(e?e.name:`Wild meadow`,r),e&&!t.places.includes(e.id)&&(t.places.push(e.id),t.places.length>1&&(Ce(e.name,{big:!0,sub:`New place found! It is on your map now.`}),rx()),Te()),e?.id===`farm`&&!t.herded&&!t.seen.sheep&&(t.seen.sheep=1,setTimeout(()=>Ce(`Run behind the sheep to push them into the pen. Barking helps!`,{time:6}),5200)),e?.id===`park`&&!t.seen.park&&(t.seen.park=1,setTimeout(()=>Ce(`Go to the first red jump to start the agility course.`,{time:6}),5200))}if((me-=e)<0&&(me=.12,pe=ut(),B.action(pe||(N.state===`swim`?{icon:`🌊`,label:`Splash`}:H()?{icon:`🐾`,label:`Dig`}:N.state===`sit`?{icon:`🐾`,label:`Lie down`}:{icon:`🐾`,label:`Sit`}))),(ge-=e)<0){ge=.1;let e=[];for(let n of p2)e.push(t.places.includes(n.id)?{x:n.x,z:n.z,icon:n.icon}:{x:n.x,z:n.z,color:`#ffffff`,r:5});for(let n of U.jobs)!t.jobs.includes(n.id)&&n!==U.job&&e.push({x:n.to.x,z:n.to.z,icon:n.icon,s:19});for(let t of U.rides)t!==U.ride&&e.push({x:t.o.position.x,z:t.o.position.z,icon:t.icon,s:19});for(let t of E)t!==N&&e.push({x:t.group.position.x,z:t.group.position.z,color:`#ff8a5c`,r:6});for(let t of it())e.push({x:t.group.position.x,z:t.group.position.z,color:`#f0b429`,r:5});L?e.push({x:L.x,z:L.z,color:`#d9ea4e`,r:9,keep:1}):R>0&&oe&&e.push({x:oe.x,z:oe.z,color:`#f5b81f`,r:9,keep:1}),B.mini(n,N.group.rotation.y,e),B.needs(ct.needs(t.lead),E.map(e=>ct.low(e)))}if(ye<5&&!t.seen.tips){let n=[[1,()=>!0,C5?`Put your thumb on the left and drag to run.`:`Use W A S D or the arrow keys to run. Drag to look around.`],[1,()=>N.speed>1,`You can jump, bark, sniff and throw a ball with the round buttons.`],[9,()=>!0,`Press Sniff to follow a golden trail to something hidden.`],[14,()=>!0,`Tap the list at the top to see all the things to do.`],[12,()=>!0,`Your other dogs have their own adventures. Tap a face to become that dog.`]][ye];n[1]()&&(ve+=e)>n[0]+1.5&&(ve=0,ye++,Ce(n[2],{time:5.5}),ye===5&&(t.seen.tips=1))}(he+=e)>8&&(he=0,xe())}function wn(e,t){if(R>0&&oe){if(R-=e,(se-=e)<0){se=.035;let e=oe.x-t.x,n=oe.z-t.z,r=Math.hypot(e,n),i=Math.random()*Math.min(r,15),a=Math.sin(i*.9+de*2)*.35,s=t.x+e/r*i+n/r*a,c=t.z+n/r*i-e/r*a;m.add(`dot`,s,Math.max(o.heightAt(s,c),o.waterAt(s,c))+.28+Math.random()*.16,c,{vx:e/r*1.8,vz:n/r*1.8,vy:.1,size:.17,life:1,color:Math.random()<.5?0xffd24a:0xfff2b0})}L&&R<1&&(R=1)}let n=o.snow(t.x,t.z),r=Math.random()*6.28,i=2+Math.random()*14,l=a.position.x+Math.cos(r)*i,d=a.position.z+Math.sin(r)*i;n>.3&&Math.random()<e*(60+160*ot.rain)*n&&m.add(`dot`,l,a.position.y+3+Math.random()*3,d,{vy:-1.1,vx:.4,sway:.5,size:.065,life:4.5,color:0xffffff}),s.night>.5&&n<.2&&o.grass(l,d)>.4&&Math.random()<e*9&&m.add(`dot`,l,o.heightAt(l,d)+.4+Math.random()*1.2,d,{sway:.5,vy:.08,size:.1,life:3.5,color:0xe8ff7a}),n<.2&&s.night<.4&&o.forest(t.x,t.z)>.4&&Math.random()<e*2.5&&m.add(`puff`,l,a.position.y+2.5,d,{vy:-.45,sway:.8,size:.09,life:5,color:0xe0b04a});let f=u.spots.campfire;Math.hypot(f.x-t.x,f.z-t.z)<60&&(Math.random()<e*34&&m.add(`puff`,f.x+(Math.random()-.5)*.4,f.y+.15,f.z+(Math.random()-.5)*.4,{vy:1.3,size:.42,grow:-.7,life:.65,color:[0xffa030,0xff6a20,0xffd860][Math.floor(Math.random()*3)],a:.85}),Math.random()<e*3&&m.add(`dot`,f.x,f.y+.5,f.z,{vy:1.5,sway:.7,size:.05,life:1.8,color:0xffb050}));let p=u.spots.fountain;if(Math.hypot(p.x-t.x,p.z-t.z)<50){for(let t=0;t<2;t++)if(Math.random()<e*40){let e=Math.random()*6.28;m.add(`drop`,p.x,p.y,p.z,{vx:Math.cos(e)*1.1,vz:Math.sin(e)*1.1,vy:2.2,g:6.5,size:.075,life:1.1,color:0xe2f4fa,a:.8})}}let h=u.lamps.map(e=>[Math.hypot(e.x-t.x,e.z-t.z),e]).sort((e,t)=>e[0]-t[0]);T.forEach((e,t)=>{let n=h[t];n&&n[0]<45?(e.position.copy(n[1]),e.intensity=s.night*34):e.intensity=0}),u.glowMat.emissiveIntensity=s.night*3;for(let[t,n]of u.spin)if(n===`bob`){var g;(g=t.userData).y??(g.y=t.position.y),t.position.y=t.userData.y+Math.sin(de*1.3+t.position.x)*.05,t.rotation.z=Math.sin(de*.9+t.position.z)*.035}else t.rotation.z+=n*e;lx(e,{sea:X(1-(o.heightAt(t.x,t.z)-.5)/5,0,1)*(Math.hypot(t.x,t.z)>120?1:.2),fall:X(1-Math.hypot(c.fall.x-t.x,c.fall.z-t.z)/45,0,1),night:s.night,height:X(t.y/40,0,1),speed:X(N.speed/9,0,1),forest:o.forest(t.x,t.z),rain:ot.rain-ot.snow*.8})}let Tn=new x5,En=[];function er(e){bn(e);let t=N.group.position;Tn.copy(I&&ae?I.group.position:t),ae||Tn.addScaledVector(pn.set(-fn.x,0,-fn.z),7),Tn.y=t.y,ot.update(ie?e:0,a.position),c.fog(i.fog.density),g.U.fogD.value=i.fog.density,s.update(ie?e:0,Tn,a.position),c.update(e,a),o.lod(a.position.x,a.position.z),f.update(a.position.x,a.position.z),En.length=0;for(let e of E)En.push(e.group.position);for(let e of O)e.group.visible&&En.length<6&&En.push(e.group.position);l.update(Tn,En),S.t.value+=e,m.update(e),r.render(i,a)}Te();for(let e of t.pack)re(e.breed);B.pack(),ln(w5.has(`q`)?+w5.get(`q`):C5?2:3),un(),W.yaw=2.75,W.pitch=.1,W.dist=3.6,B.action({icon:`🐾`,label:`Sit`});let tr=Object.keys(x6).filter(e=>!x6[e].hidden);B.start(t.places.length>1||t.bones.length>0,()=>{ie=!0,W.yaw=0,W.pitch=.24,W.dist=4.1,a8(),N.play(`bark`,.84),nr(),t.seen.tips&&!t.seen.more&&setTimeout(()=>at(`Lots of new things to do!`,`Rides, races, helping jobs and treasures. Tap the list at the top.`,7),1500),t.seen.more=1});function nr(){for(let e of E)D.get(e).free()}let rr=performance.now(),ir=0,ar=e=>{requestAnimationFrame(ar);let t=Math.max(0,e-rr)/1e3,n=Math.min(.05,t);rr=e,ie||(W.yaw+=n*.05,W.idle=0,W.pitch=.1),(ir+=n)>.4&&tr.length&&(!ie||F)&&(ir=0,re(tr.shift())),xn(n),er(n),dn(t)};addEventListener(`visibilitychange`,()=>{document.hidden?rt.wiped||xe():rr=performance.now()}),addEventListener(`pagehide`,()=>{rt.wiped||xe()}),n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),xe(),setTimeout(()=>location.reload(),600)}),w5.has(`test`)?(window.G={sky2:ot,care:ct,puddles:g,fun:U,minds:D,fx:m,water:c,game:rt,S:t,C:W,joy:vt,keys:yt,dogs:E,pups:O,zoo:v,bones:_,P:u,T:o,phys:p,sky:s,ui:B,R:r,ball:x,cam:a,step:xn,draw:er,portrait:re,placeAt:j,lead:()=>N,quality:()=>rn,options:ut,start:()=>{ie=!0,nr(),document.querySelector(`.start`)?.remove(),B.hud(!0)},run:(e,t=.025)=>{for(let n=0;n<e;n+=t)xn(t),bn(t),m.update(t);er(t)}},er(0)):requestAnimationFrame(ar),S5(`#fade`).classList.remove(`on`),document.title=w5.has(`test`)?`ok`:`Honey’s Island`})().catch(e=>{console.error(e);let t=document.createElement(`div`);t.style.cssText=`position:absolute;inset:0;display:grid;place-items:center;background:#12343b;color:#fff;font:600 20px system-ui;padding:40px;text-align:center`,t.textContent=`The island could not load. Close other apps or tabs, then open it again.`,document.body.append(t)});