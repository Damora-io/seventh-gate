/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="attached",Cl="detached";const Wt="srgb",Ur="srgb-linear",Or="linear",dt="srgb";const va="300 es";function Pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ll(){const i=Zi("canvas");return i.style.display="block",i}const Ma={};function Sa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Oo(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=Oo(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Oo(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bn(...i){const e=i.join(" ");e in Ma||(Ma[e]=!0,He(...i))}function Dl(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Il={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yr=Math.PI/180,Fs=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Fl(i,e){return(i%e+e)%e}function Kr(i,e,t){return(1-t)*i+t*e}function Ns(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hs(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Hs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ul(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Hs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ia=class ia{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ia.prototype.isVector2=!0;let Ne=ia;class an{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],g=s[a+1],_=s[a+2],M=s[a+3];if(d!==M||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+d*M;m<0&&(u=-u,g=-g,_=-_,M=-M,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,d=d*p+M*o}else{l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,d=d*p+M*o;const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],g=s[a+2],_=s[a+3];return e[t]=o*_+h*d+l*g-c*u,e[t+1]=l*_+h*u+c*d-o*g,e[t+2]=c*_+h*g+o*u-l*d,e[t+3]=h*_-o*d-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),g=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*g*_,this._y=c*g*d-u*h*_,this._z=c*h*_+u*g*d,this._w=c*h*d-u*g*_;break;case"YXZ":this._x=u*h*d+c*g*_,this._y=c*g*d-u*h*_,this._z=c*h*_-u*g*d,this._w=c*h*d+u*g*_;break;case"ZXY":this._x=u*h*d-c*g*_,this._y=c*g*d+u*h*_,this._z=c*h*_+u*g*d,this._w=c*h*d-u*g*_;break;case"ZYX":this._x=u*h*d-c*g*_,this._y=c*g*d+u*h*_,this._z=c*h*_-u*g*d,this._w=c*h*d+u*g*_;break;case"YZX":this._x=u*h*d+c*g*_,this._y=c*g*d+u*h*_,this._z=c*h*_-u*g*d,this._w=c*h*d-u*g*_;break;case"XZY":this._x=u*h*d-c*g*_,this._y=c*g*d-u*h*_,this._z=c*h*_+u*g*d,this._w=c*h*d+u*g*_;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(n>o&&n>d){const g=2*Math.sqrt(1+n-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>d){const g=2*Math.sqrt(1+o-n-d);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+d-n-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ra=class ra{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ea.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ea.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zr.copy(this).projectOnVector(e),this.sub(Zr)}reflect(e){return this.sub(Zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ra.prototype.isVector3=!0;let B=ra;const Zr=new B,Ea=new an,sa=class sa{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],g=n[5],_=n[8],M=r[0],m=r[3],p=r[6],S=r[1],A=r[4],b=r[7],w=r[2],y=r[5],f=r[8];return s[0]=a*M+o*S+l*w,s[3]=a*m+o*A+l*y,s[6]=a*p+o*b+l*f,s[1]=c*M+h*S+d*w,s[4]=c*m+h*A+d*y,s[7]=c*p+h*b+d*f,s[2]=u*M+g*S+_*w,s[5]=u*m+g*A+_*y,s[8]=u*p+g*b+_*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,g=c*s-a*l,_=t*d+n*u+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=d*M,e[1]=(r*c-h*n)*M,e[2]=(o*n-r*a)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($r.makeScale(e,t)),this}rotate(e){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($r.makeRotation(-e)),this}translate(e,t){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sa.prototype.isMatrix3=!0;let We=sa;const $r=new We,ya=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ba=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ol(){const i={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=Tn(r.r),r.g=Tn(r.g),r.b=Tn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Or:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ur]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const tt=Ol();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ii;class Bl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ii===void 0&&(ii=Zi("canvas")),ii.width=e.width,ii.height=e.height;const r=ii.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Tn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kl=0;class Vs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jr(r[a].image)):s.push(Jr(r[a]))}else s=Jr(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let Gl=0;const Qr=new B;class Ct extends jn{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=Ct.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=wi(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qr).x}get height(){return this.source.getSize(Qr).y}get depth(){return this.source.getSize(Qr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=300;Ct.DEFAULT_ANISOTROPY=1;const aa=class aa{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=nt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],g=l[5],_=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,b=(g+1)/2,w=(p+1)/2,y=(h+u)/4,f=(d+M)/4,E=(_+m)/4;return A>b&&A>w?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=y/n,s=f/n):b>w?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=y/r,s=E/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=f/s,r=E/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};aa.prototype.isVector4=!0;let ut=aa;class zl extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ct({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gt extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bo extends Ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hl extends Ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Gr=class Gr{constructor(e,t,n,r,s,a,o,l,c,h,d,u,g,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,g,_,M,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,g,_,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=g,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/ri.setFromMatrixColumn(e,0).length(),s=1/ri.setFromMatrixColumn(e,1).length(),a=1/ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,g=a*d,_=o*h,M=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=g+_*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,g=l*d,_=c*h,M=c*d;t[0]=u+M*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=g*o-_,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,g=l*d,_=c*h,M=c*d;t[0]=u-M*o,t[4]=-a*d,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,g=a*d,_=o*h,M=o*d;t[0]=l*h,t[4]=_*c-g,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,g=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-u*d,t[8]=_*d+g,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*d+_,t[10]=u-M*d}else if(e.order==="XZY"){const u=a*l,g=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=a*h,t[9]=g*d-_,t[2]=_*d-g,t[6]=o*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vl,e,Wl)}lookAt(e,t,n){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Cn.crossVectors(n,Ht),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Cn.crossVectors(n,Ht)),Cn.normalize(),tr.crossVectors(Ht,Cn),r[0]=Cn.x,r[4]=tr.x,r[8]=Ht.x,r[1]=Cn.y,r[5]=tr.y,r[9]=Ht.y,r[2]=Cn.z,r[6]=tr.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],g=n[13],_=n[2],M=n[6],m=n[10],p=n[14],S=n[3],A=n[7],b=n[11],w=n[15],y=r[0],f=r[4],E=r[8],D=r[12],R=r[1],U=r[5],C=r[9],L=r[13],O=r[2],k=r[6],X=r[10],N=r[14],W=r[3],H=r[7],K=r[11],re=r[15];return s[0]=a*y+o*R+l*O+c*W,s[4]=a*f+o*U+l*k+c*H,s[8]=a*E+o*C+l*X+c*K,s[12]=a*D+o*L+l*N+c*re,s[1]=h*y+d*R+u*O+g*W,s[5]=h*f+d*U+u*k+g*H,s[9]=h*E+d*C+u*X+g*K,s[13]=h*D+d*L+u*N+g*re,s[2]=_*y+M*R+m*O+p*W,s[6]=_*f+M*U+m*k+p*H,s[10]=_*E+M*C+m*X+p*K,s[14]=_*D+M*L+m*N+p*re,s[3]=S*y+A*R+b*O+w*W,s[7]=S*f+A*U+b*k+w*H,s[11]=S*E+A*C+b*X+w*K,s[15]=S*D+A*L+b*N+w*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],g=e[14],_=e[3],M=e[7],m=e[11],p=e[15],S=l*g-c*u,A=o*g-c*d,b=o*u-l*d,w=a*g-c*h,y=a*u-l*h,f=a*d-o*h;return t*(M*S-m*A+p*b)-n*(_*S-m*w+p*y)+r*(_*A-M*w+p*f)-s*(_*b-M*y+m*f)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],g=e[11],_=e[12],M=e[13],m=e[14],p=e[15],S=t*o-n*a,A=t*l-r*a,b=t*c-s*a,w=n*l-r*o,y=n*c-s*o,f=r*c-s*l,E=h*M-d*_,D=h*m-u*_,R=h*p-g*_,U=d*m-u*M,C=d*p-g*M,L=u*p-g*m,O=S*L-A*C+b*U+w*R-y*D+f*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/O;return e[0]=(o*L-l*C+c*U)*k,e[1]=(r*C-n*L-s*U)*k,e[2]=(M*f-m*y+p*w)*k,e[3]=(u*y-d*f-g*w)*k,e[4]=(l*R-a*L-c*D)*k,e[5]=(t*L-r*R+s*D)*k,e[6]=(m*b-_*f-p*A)*k,e[7]=(h*f-u*b+g*A)*k,e[8]=(a*C-o*R+c*E)*k,e[9]=(n*R-t*C-s*E)*k,e[10]=(_*y-M*b+p*S)*k,e[11]=(d*b-h*y-g*S)*k,e[12]=(o*D-a*U-l*E)*k,e[13]=(t*U-n*D+r*E)*k,e[14]=(M*A-_*w-m*S)*k,e[15]=(h*w-d*A+u*S)*k,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,g=s*h,_=s*d,M=a*h,m=a*d,p=o*d,S=l*c,A=l*h,b=l*d,w=n.x,y=n.y,f=n.z;return r[0]=(1-(M+p))*w,r[1]=(g+b)*w,r[2]=(_-A)*w,r[3]=0,r[4]=(g-b)*y,r[5]=(1-(u+p))*y,r[6]=(m+S)*y,r[7]=0,r[8]=(_+A)*f,r[9]=(m-S)*f,r[10]=(1-(u+M))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ri.set(r[0],r[1],r[2]).length();const o=ri.set(r[4],r[5],r[6]).length(),l=ri.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Jt.copy(this);const c=1/a,h=1/o,d=1/l;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=h,Jt.elements[5]*=h,Jt.elements[6]*=h,Jt.elements[8]*=d,Jt.elements[9]*=d,Jt.elements[10]*=d,t.setFromRotationMatrix(Jt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),g=(n+r)/(n-r);let _,M;if(l)_=s/(a-s),M=a*s/(a-s);else if(o===2e3)_=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===2001)_=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),g=-(n+r)/(n-r);let _,M;if(l)_=1/(a-s),M=a/(a-s);else if(o===2e3)_=-2/(a-s),M=-(a+s)/(a-s);else if(o===2001)_=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gr.prototype.isMatrix4=!0;let rt=Gr;const ri=new B,Jt=new rt,Vl=new B(0,0,0),Wl=new B(1,1,1),Cn=new B,tr=new B,Ht=new B,Ta=new rt,Aa=new an;class mn{constructor(e=0,t=0,n=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ta.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ta,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Aa.setFromEuler(this),this.setFromQuaternion(Aa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class ko{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xl=0;const wa=new B,si=new an,_n=new rt,nr=new B,Ii=new B,ql=new B,Yl=new an,Ra=new B(1,0,0),Ca=new B(0,1,0),Pa=new B(0,0,1),La={type:"added"},Kl={type:"removed"},ai={type:"childadded",child:null},jr={type:"childremoved",child:null};let es=!0,ts=!0;class zt extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xl++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new B,t=new mn,n=new an,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new We}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=es,this.matrixWorldAutoUpdate=ts,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(Ra,e)}rotateY(e){return this.rotateOnAxis(Ca,e)}rotateZ(e){return this.rotateOnAxis(Pa,e)}translateOnAxis(e,t){return wa.copy(e).applyQuaternion(this.quaternion),this.position.add(wa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ra,e)}translateY(e){return this.translateOnAxis(Ca,e)}translateZ(e){return this.translateOnAxis(Pa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Ii,nr,this.up):_n.lookAt(nr,Ii,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),si.setFromRotationMatrix(_n),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(La),ai.child=e,this.dispatchEvent(ai),ai.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kl),jr.child=e,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(La),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,e,ql),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,Yl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),es}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),es=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ts}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ts=e}}zt.DEFAULT_UP=new B(0,1,0);class vi extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zl={type:"move"};class ns{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zl)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qt={h:0,s:0,l:0},Hn={h:0,s:0,l:0};function is(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Fl(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=is(a,s,e+1/3),this.g=is(a,s,e),this.b=is(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=Go[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return tt.workingToColorSpace(Ft.copy(this),e),Math.round(nt(Ft.r*255,0,255))*65536+Math.round(nt(Ft.g*255,0,255))*256+Math.round(nt(Ft.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Wt){tt.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,r=Ft.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qt),this.setHSL(Qt.h+e,Qt.s+t,Qt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qt),e.getHSL(Hn),Qt.s===0&&(Qt.h=Hn.h),Hn.s===0&&(Hn.h=Qt.h);const n=Kr(Qt.h,Hn.h,t),r=Kr(Qt.s,Hn.s,t),s=Kr(Qt.l,Hn.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Xe;Xe.NAMES=Go;class zo extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jt=new B,xn=new B,rs=new B,vn=new B,oi=new B,li=new B,Da=new B,ss=new B,as=new B,os=new B,ls=new ut,cs=new ut,us=new ut;class Nn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jt.subVectors(e,t),r.cross(jt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){jt.subVectors(r,t),xn.subVectors(n,t),rs.subVectors(e,t);const a=jt.dot(jt),o=jt.dot(xn),l=jt.dot(rs),c=xn.dot(xn),h=xn.dot(rs),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ls.setScalar(0),cs.setScalar(0),us.setScalar(0),ls.fromBufferAttribute(e,t),cs.fromBufferAttribute(e,n),us.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ls,s.x),a.addScaledVector(cs,s.y),a.addScaledVector(us,s.z),a}static isFrontFacing(e,t,n,r){return jt.subVectors(n,t),xn.subVectors(e,t),jt.cross(xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),jt.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Nn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;oi.subVectors(r,n),li.subVectors(s,n),ss.subVectors(e,n);const l=oi.dot(ss),c=li.dot(ss);if(l<=0&&c<=0)return t.copy(n);as.subVectors(e,r);const h=oi.dot(as),d=li.dot(as);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(oi,a);os.subVectors(e,s);const g=oi.dot(os),_=li.dot(os);if(_>=0&&g<=_)return t.copy(s);const M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(li,o);const m=h*_-g*d;if(m<=0&&d-h>=0&&g-_>=0)return Da.subVectors(s,r),o=(d-h)/(d-h+(g-_)),t.copy(r).addScaledVector(Da,o);const p=1/(m+M+u);return a=M*p,o=u*p,t.copy(n).addScaledVector(oi,a).addScaledVector(li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gn{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(s,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fi),rr.subVectors(this.max,Fi),ci.subVectors(e.a,Fi),ui.subVectors(e.b,Fi),hi.subVectors(e.c,Fi),!hs($l,ci,ui,hi,rr)))return!1;Pn.subVectors(ui,ci),Ln.subVectors(hi,ui),Vn.subVectors(ci,hi);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-Vn.z,Vn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,Vn.z,0,-Vn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-Vn.y,Vn.x,0];return hs(t,ci,ui,hi,rr)?(sr.crossVectors(Pn,Ln),t=[sr.x,sr.y,sr.z],hs(t,ci,ui,hi,rr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Mn=[new B,new B,new B,new B,new B,new B,new B,new B],en=new B,ir=new gn,ci=new B,ui=new B,hi=new B,Pn=new B,Ln=new B,Vn=new B,Fi=new B,rr=new B,sr=new B,Wn=new B,$l=[1,0,0,0,1,0,0,0,1];function hs(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Wn.fromArray(i,s);const o=r.x*Math.abs(Wn.x)+r.y*Math.abs(Wn.y)+r.z*Math.abs(Wn.z),l=e.dot(Wn),c=t.dot(Wn),h=n.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bt=new B,ar=new Ne;let Jl=0;class kt extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Hs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ul(e,this.array)}}class Ho extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vo extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ql=new gn,Ni=new B,ds=new B;class ei{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ql.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ni.subVectors(e,this.center);const t=Ni.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ni,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ni.copy(e.center).add(ds)),this.expandByPoint(Ni.copy(e.center).sub(ds))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jl=0;const qt=new rt,fs=new zt,di=new B,Vt=new gn,Ui=new gn,un=new B,or=new B,lr=new B;class on extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pl(e)?Vo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return fs.lookAt(e),fs.updateMatrix(),this.applyMatrix4(fs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(or.addVectors(this.boundingBox.min,Vt.min),lr.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(or),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(or.addVectors(Vt.min,Ui.min),lr.addVectors(Vt.max,Ui.max),Vt.expandByPoint(or),Vt.expandByPoint(lr)):(Vt.expandByPoint(Ui.min),Vt.expandByPoint(Ui.max))}Vt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(e,c),un.add(di)),r=Math.max(r,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new B,l[D]=new B;const h=new B,d=new B,u=new B,g=new Ne,_=new Ne,M=new Ne,m=new B,p=new B;function S(D,R,U){c[D]=c[R]=c[U]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,U),d.sub(h),u.sub(h),_.sub(g),M.sub(g);const C=1/(_.x*M.y-M.x*_.y);isFinite(C)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(C),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(C),o[D].add(m),o[R].add(m),o[U].add(m),l[D].add(p),l[R].add(p),l[U].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,R=A.length;D<R;++D){const U=A[D],C=U.start,L=U.count;for(let O=C,k=Math.min(e.count,C+L);O<k;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new B,w=new B,y=new B,f=new B;function E(D){y.fromBufferAttribute(r,D),f.copy(y);const R=o[D];b.copy(R),b.sub(y.multiplyScalar(y.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),w.crossVectors(f,R);const C=w.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,C)}for(let D=0,R=n.count;D<R;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,g=e.count;u<g;u+=3){const _=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let g=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let p=0;p<h;p++)u[_++]=c[g++]}return new kt(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const g=c[d];h.push(g.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ps=new B,ec=new B,tc=new We;class Fn{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ps.subVectors(n,t).cross(ec.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ps),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tc.getNormalMatrix(e),r=this.coplanarPoint(ps).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nc=0;class ti extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Sn=new B,ms=new B,cr=new B,ur=new B;class Wo{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ms.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(ms);const s=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=ur.dot(this.direction),l=-ur.dot(cr),c=ur.lengthSq(),h=Math.abs(1-a*a);let d,u,g,_;if(h>0)if(d=a*l-o,u=a*o-l,_=s*h,d>=0)if(u>=-_)if(u<=_){const M=1/h;d*=M,u*=M,g=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),g=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-s,-l),s),g=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),g=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ms).addScaledVector(cr,u),g}intersectSphere(e,t){if(e.radius<0)return null;Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),r=Sn.dot(Sn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,g=e.z-a.z,_=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=n.x-a.x,S=n.y-a.y,A=n.z-a.z,b=Math.abs(l),w=Math.abs(c),y=Math.abs(h);let f,E,D,R,U,C,L,O,k,X,N,W;if(b>=w&&b>=y?(D=l,C=d,k=_,W=p,l>=0?(f=c,E=h,R=u,U=g,L=M,O=m,X=S,N=A):(f=h,E=c,R=g,U=u,L=m,O=M,X=A,N=S)):w>=y?(D=c,C=u,k=M,W=S,c>=0?(f=h,E=l,R=g,U=d,L=m,O=_,X=A,N=p):(f=l,E=h,R=d,U=g,L=_,O=m,X=p,N=A)):(D=h,C=g,k=m,W=A,h>=0?(f=l,E=c,R=d,U=u,L=_,O=M,X=p,N=S):(f=c,E=l,R=u,U=d,L=M,O=_,X=S,N=p)),D===0)return null;const H=f/D,K=E/D,re=1/D,ge=R-H*C,Ge=U-K*C,Y=L-H*k,ee=O-K*k,fe=X-H*W,ye=N-K*W,pe=fe*ee-ye*Y,Ue=ge*ye-Ge*fe,mt=Y*Ge-ee*ge;if(r){if(pe<0||Ue<0||mt<0)return null}else if((pe<0||Ue<0||mt<0)&&(pe>0||Ue>0||mt>0))return null;const Pe=pe+Ue+mt;if(Pe===0)return null;const it=re*(pe*C+Ue*k+mt*W);return(Pe>0?it<0:it>0)?null:this.at(it/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xo extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ia=new rt,Xn=new Wo,hr=new ei,Fa=new B,dr=new B,fr=new B,pr=new B,Na=new B,Ua=new B,Oa=new B,mr=new Ne,gr=new Ne,_r=new Ne,gs=new ut,xr=new ut,Ba=new B,vr=new B;class St extends zt{constructor(e=new on,t=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(a&&l){xr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(gs.fromBufferAttribute(a[c],t),o?xr.addScaledVector(gs,d):xr.addScaledVector(gs.sub(n),d))}n.add(xr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),Xn.copy(e.ray).recast(e.near),!(hr.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(hr,Fa)===null||Xn.origin.distanceToSquared(Fa)>(e.far-e.near)**2))&&(Ia.copy(s).invert(),Xn.copy(e.ray).applyMatrix4(Ia),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){const m=u[_],p=a[m.materialIndex],S=Math.max(m.start,g.start),A=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let b=S,w=A;b<w;b+=3){const y=o.getX(b),f=o.getX(b+1),E=o.getX(b+2);r=Mr(this,p,e,n,c,h,d,y,f,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let m=_,p=M;m<p;m+=3){const S=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);r=Mr(this,a,e,n,c,h,d,S,A,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){const m=u[_],p=a[m.materialIndex],S=Math.max(m.start,g.start),A=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let b=S,w=A;b<w;b+=3){const y=b,f=b+1,E=b+2;r=Mr(this,p,e,n,c,h,d,y,f,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let m=_,p=M;m<p;m+=3){const S=m,A=m+1,b=m+2;r=Mr(this,a,e,n,c,h,d,S,A,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ic(i,e,t,n,r,s,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(vr);return c<t.near||c>t.far?null:{distance:c,point:vr.clone(),object:i}}function Mr(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,dr),i.getVertexAttribute("position",l,fr),i.getVertexAttribute("position",c,pr);const h=ic(i,e,t,n,dr,fr,pr,Ba);if(h){const d=new B;Nn.getBarycoord(Ba,dr,fr,pr,d),r&&(i.getVertexAttribute("uv",o,mr),i.getVertexAttribute("uv",l,gr),i.getVertexAttribute("uv",c,_r),h.uv=new Ne().addScaledVector(mr,d.x).addScaledVector(gr,d.y).addScaledVector(_r,d.z)),s&&(i.getVertexAttribute("uv1",o,mr),i.getVertexAttribute("uv1",l,gr),i.getVertexAttribute("uv1",c,_r),h.uv1=new Ne().addScaledVector(mr,d.x).addScaledVector(gr,d.y).addScaledVector(_r,d.z)),a&&(i.getVertexAttribute("normal",o,Na),i.getVertexAttribute("normal",l,Ua),i.getVertexAttribute("normal",c,Oa),h.normal=new B().addScaledVector(Na,d.x).addScaledVector(Ua,d.y).addScaledVector(Oa,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new B,materialIndex:0};Nn.getNormal(dr,fr,pr,u.normal),h.face=u,h.barycoord=d}return h}const Oi=new ut,ka=new ut,Ga=new ut,za=new ut,Bi=new ut,Sr=new B,_s=new ei,Ha=new rt,xs=new Wo;class Va extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xa,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sr),this.boundingBox.expandByPoint(Sr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sr),this.boundingSphere.expandByPoint(Sr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(r),e.ray.intersectsSphere(_s)!==!1&&(Ha.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Ha),!(this.boundingBox!==null&&xs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Bi.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Bi),n.x=Bi.x,n.y=Bi.y,n.z=Bi.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cl?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;ka.fromBufferAttribute(r.attributes.skinIndex,e),Ga.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Oi.copy(t),t.set(0,0,0,0)):(Oi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Oi.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=Ga.getComponent(s);if(a!==0){const o=ka.getComponent(s);za.copy(Oi).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(za,a)}}return t.isVector4&&(t.w=Oi.w),t.applyMatrix4(this.bindMatrixInverse)}}class qo extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ws extends Ct{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wa=new rt,rc=new rt;class Xs{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:rc;Wa.multiplyMatrices(o,t[s]),Wa.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Xs(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ws(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let a=t[s];a===void 0&&(He("Skeleton: No bone found with UUID:",s),a=new qo),this.bones.push(a),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=n[r];e.boneInverses.push(o.toArray())}return e}}class Xa extends kt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fi=new rt,qa=new rt,Er=[],Ya=new gn,sc=new rt,ki=new St,Gi=new ei;class ac extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sc)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fi),Ya.copy(e.boundingBox).applyMatrix4(fi),this.boundingBox.union(Ya)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fi),Gi.copy(e.boundingSphere).applyMatrix4(fi),this.boundingSphere.union(Gi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ki.geometry=this.geometry,ki.material=this.material,ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gi.copy(this.boundingSphere),Gi.applyMatrix4(n),e.ray.intersectsSphere(Gi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fi),qa.multiplyMatrices(n,fi),ki.matrixWorld=qa,ki.raycast(e,Er);for(let a=0,o=Er.length;a<o;a++){const l=Er[a];l.instanceId=s,l.object=this,t.push(l)}Er.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const qn=new ei,oc=new Ne(.5,.5),yr=new B;class $i{constructor(e=new Fn,t=new Fn,n=new Fn,r=new Fn,s=new Fn,a=new Fn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],g=s[7],_=s[8],M=s[9],m=s[10],p=s[11],S=s[12],A=s[13],b=s[14],w=s[15];if(r[0].setComponents(c-a,g-h,p-_,w-S).normalize(),r[1].setComponents(c+a,g+h,p+_,w+S).normalize(),r[2].setComponents(c+o,g+d,p+M,w+A).normalize(),r[3].setComponents(c-o,g-d,p-M,w-A).normalize(),n)r[4].setComponents(l,u,m,b).normalize(),r[5].setComponents(c-l,g-u,p-m,w-b).normalize();else if(r[4].setComponents(c-l,g-u,p-m,w-b).normalize(),t===2e3)r[5].setComponents(c+l,g+u,p+m,w+b).normalize();else if(t===2001)r[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){qn.center.set(0,0,0);const t=oc.distanceTo(e.center);return qn.radius=.7071067811865476+t,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(yr.x=r.normal.x>0?e.max.x:e.min.x,yr.y=r.normal.y>0?e.max.y:e.min.y,yr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ka=new rt;class qs{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Ka.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new $i),n[r].setFromProjectionMatrix(Ka,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new qs().copy(this)}}class Yo extends Ct{constructor(e=[],t=301,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lc extends Ct{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei extends Ct{constructor(e,t,n=1014,r,s,a,o=1003,l=1003,c,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ko extends Ei{constructor(e,t=1014,n=301,r,s,a=1003,o=1003,l,c=1026){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zo extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ni extends on{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,g=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function _(M,m,p,S,A,b,w,y,f,E,D){const R=b/f,U=w/E,C=b/2,L=w/2,O=y/2,k=f+1,X=E+1;let N=0,W=0;const H=new B;for(let K=0;K<X;K++){const re=K*U-L;for(let ge=0;ge<k;ge++){const Ge=ge*R-C;H[M]=Ge*S,H[m]=re*A,H[p]=O,c.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[p]=y>0?1:-1,h.push(H.x,H.y,H.z),d.push(ge/f),d.push(1-K/E),N+=1}}for(let K=0;K<E;K++)for(let re=0;re<f;re++){const ge=u+re+k*K,Ge=u+re+k*(K+1),Y=u+(re+1)+k*(K+1),ee=u+(re+1)+k*K;l.push(ge,Ge,ee),l.push(Ge,Y,ee),W+=6}o.addGroup(g,W,D),g+=W,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ys extends on{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new B,h=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const g=n+d/t*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ks extends on{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],u=[],g=[];let _=0;const M=[],m=n/2;let p=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(g,2));function S(){const b=new B,w=new B;let y=0;const f=(t-e)/n;for(let E=0;E<=s;E++){const D=[],R=E/s,U=R*(t-e)+e;for(let C=0;C<=r;C++){const L=C/r,O=L*l+o,k=Math.sin(O),X=Math.cos(O);w.x=U*k,w.y=-R*n+m,w.z=U*X,d.push(w.x,w.y,w.z),b.set(k,f,X).normalize(),u.push(b.x,b.y,b.z),g.push(L,1-R),D.push(_++)}M.push(D)}for(let E=0;E<r;E++)for(let D=0;D<s;D++){const R=M[D][E],U=M[D+1][E],C=M[D+1][E+1],L=M[D][E+1];(e>0||D!==0)&&(h.push(R,U,L),y+=3),(t>0||D!==s-1)&&(h.push(U,C,L),y+=3)}c.addGroup(p,y,0),p+=y}function A(b){const w=_,y=new Ne,f=new B;let E=0;const D=b===!0?e:t,R=b===!0?1:-1;for(let C=1;C<=r;C++)d.push(0,m*R,0),u.push(0,R,0),g.push(.5,.5),_++;const U=_;for(let C=0;C<=r;C++){const O=C/r*l+o,k=Math.cos(O),X=Math.sin(O);f.x=D*X,f.y=m*R,f.z=D*k,d.push(f.x,f.y,f.z),u.push(0,R,0),y.x=k*.5+.5,y.y=X*.5*R+.5,g.push(y.x,y.y),_++}for(let C=0;C<r;C++){const L=w+C,O=U+C;b===!0?h.push(O,O+1,L):h.push(O+1,O,L),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zr extends on{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,g=[],_=[],M=[],m=[];for(let p=0;p<h;p++){const S=p*u-a;for(let A=0;A<c;A++){const b=A*d-s;_.push(b,-S,0),M.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const A=S+c*p,b=S+c*(p+1),w=S+1+c*(p+1),y=S+1+c*p;g.push(A,b,y),g.push(b,w,y)}this.setIndex(g),this.setAttribute("position",new Pt(_,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.width,e.height,e.widthSegments,e.heightSegments)}}class cc extends ti{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function yi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Za(r))r.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Za(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=yi(i[t]);for(const r in n)e[r]=n[r]}return e}function Za(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uc(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $o(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Ji={clone:yi,merge:Bt};var hc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hc,this.fragmentShader=dc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yi(e.uniforms),this.uniformsGroups=uc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(r.value);break;case"m3":this.uniforms[n].value=new We().fromArray(r.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jo extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Si extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fc extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pc extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mc extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($a(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$a(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $a(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class gc{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const g=c[d],_=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const _c=new gc;class Zs{constructor(e){this.manager=e!==void 0?e:_c,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";const pi=new WeakMap;class xc extends Zs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=vs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=pi.get(a);d===void 0&&(d=[],pi.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Zi("img");function l(){h(),t&&t(this);const d=pi.get(this)||[];for(let u=0;u<d.length;u++){const g=d[u];g.onLoad&&g.onLoad(this)}pi.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),vs.remove(`image:${e}`);const u=pi.get(this)||[];for(let g=0;g<u.length;g++){const _=u[g];_.onError&&_.onError(d)}pi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vs.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class vc extends Zs{constructor(e){super(e)}load(e,t,n,r){const s=new Ct,a=new xc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class $s extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Mc extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ms=new rt,Ja=new B,Qa=new B;class Qo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ja.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ja),Qa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ms.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ms,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ms)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const br=new B,Tr=new an,hn=new B;class jo extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(br,Tr,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,Tr,hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(br,Tr,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,Tr,hn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const Dn=new B,ja=new Ne,eo=new Ne;class Kt extends jo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,ja,eo),t.subVectors(eo,ja)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sc extends Qo{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}}class Ec extends $s{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Js extends jo{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yc extends Qo{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ss extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const mi=-90,gi=1;class Qs extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kt(mi,gi,e,t);r.layers=this.layers,this.add(r);const s=new Kt(mi,gi,e,t);s.layers=this.layers,this.add(s);const a=new Kt(mi,gi,e,t);a.layers=this.layers,this.add(a);const o=new Kt(mi,gi,e,t);o.layers=this.layers,this.add(o);const l=new Kt(mi,gi,e,t);l.layers=this.layers,this.add(l);const c=new Kt(mi,gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class bc extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Tc{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ac.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ac(){this._document.hidden===!1&&this.reset()}function to(i,e,t,n){const r=wc(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wc(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function el(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Rc(i){const e=new WeakMap;function t(l,c){const h=l.array,d=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(r);let g=0;for(let _=1;_<u.length;_++){const M=u[g],m=u[_];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,M=u.length;_<M;_++){const m=u[_];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Cc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pc=`#ifdef USE_ALPHAHASH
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
#endif`,Lc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ic=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Uc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oc=`#ifdef USE_BATCHING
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
#endif`,Bc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hc=`#ifdef USE_IRIDESCENCE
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
#endif`,Vc=`#ifdef USE_BUMPMAP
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
#endif`,Wc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$c=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qc=`#define PI 3.141592653589793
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
} // validated`,jc=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,A0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,w0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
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
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ru=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,su=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,au=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ou=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,du=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fu=`float getShadowMask() {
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
}`,pu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mu=`#ifdef USE_SKINNING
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
#endif`,gu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_u=`#ifdef USE_SKINNING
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
#endif`,xu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Su=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eu=`#ifdef USE_TRANSMISSION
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
#endif`,yu=`#ifdef USE_TRANSMISSION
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
#endif`,bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ru=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cu=`uniform sampler2D t2D;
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
}`,Pu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`#include <common>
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
}`,Nu=`#if DEPTH_PACKING == 3200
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
}`,Uu=`#define DISTANCE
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
}`,Ou=`#define DISTANCE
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
}`,Bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ku=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gu=`uniform float scale;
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
}`,zu=`uniform vec3 diffuse;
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
}`,Hu=`#include <common>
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
}`,Vu=`uniform vec3 diffuse;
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
}`,Wu=`#define LAMBERT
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
}`,Xu=`#define LAMBERT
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
}`,qu=`#define MATCAP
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
}`,Yu=`#define MATCAP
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
}`,Ku=`#define NORMAL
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
}`,Zu=`#define NORMAL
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
}`,$u=`#define PHONG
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
}`,Ju=`#define PHONG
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
}`,Qu=`#define STANDARD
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
}`,ju=`#define STANDARD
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
}`,eh=`#define TOON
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
}`,th=`#define TOON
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
}`,nh=`uniform float size;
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
}`,ih=`uniform vec3 diffuse;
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
}`,rh=`#include <common>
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
}`,sh=`uniform vec3 color;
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
}`,ah=`uniform float rotation;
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
}`,oh=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Cc,alphahash_pars_fragment:Pc,alphamap_fragment:Lc,alphamap_pars_fragment:Dc,alphatest_fragment:Ic,alphatest_pars_fragment:Fc,aomap_fragment:Nc,aomap_pars_fragment:Uc,batching_pars_vertex:Oc,batching_vertex:Bc,begin_vertex:kc,beginnormal_vertex:Gc,bsdfs:zc,iridescence_fragment:Hc,bumpmap_pars_fragment:Vc,clipping_planes_fragment:Wc,clipping_planes_pars_fragment:Xc,clipping_planes_pars_vertex:qc,clipping_planes_vertex:Yc,color_fragment:Kc,color_pars_fragment:Zc,color_pars_vertex:$c,color_vertex:Jc,common:Qc,defaultnormal_vertex:jc,displacementmap_pars_vertex:e0,displacementmap_vertex:t0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:r0,colorspace_pars_fragment:s0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:h0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:x0,lights_pars_begin:v0,lights_toon_fragment:S0,lights_toon_pars_fragment:E0,lights_phong_fragment:y0,lights_phong_pars_fragment:b0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:w0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:F0,map_fragment:N0,map_pars_fragment:U0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:G0,morphinstance_vertex:z0,morphcolor_vertex:H0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:Z0,normal_vertex:$0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:eu,iridescence_pars_fragment:tu,opaque_fragment:nu,packing:iu,premultiplied_alpha_fragment:ru,project_vertex:su,dithering_fragment:au,dithering_pars_fragment:ou,roughnessmap_fragment:lu,roughnessmap_pars_fragment:cu,shadowmap_pars_fragment:uu,shadowmap_pars_vertex:hu,shadowmap_vertex:du,shadowmask_pars_fragment:fu,skinbase_vertex:pu,skinning_pars_vertex:mu,skinning_vertex:gu,skinnormal_vertex:_u,specularmap_fragment:xu,specularmap_pars_fragment:vu,tonemapping_fragment:Mu,tonemapping_pars_fragment:Su,transmission_fragment:Eu,transmission_pars_fragment:yu,uv_pars_fragment:bu,uv_pars_vertex:Tu,uv_vertex:Au,worldpos_vertex:wu,background_vert:Ru,background_frag:Cu,backgroundCube_vert:Pu,backgroundCube_frag:Lu,cube_vert:Du,cube_frag:Iu,depth_vert:Fu,depth_frag:Nu,distance_vert:Uu,distance_frag:Ou,equirect_vert:Bu,equirect_frag:ku,linedashed_vert:Gu,linedashed_frag:zu,meshbasic_vert:Hu,meshbasic_frag:Vu,meshlambert_vert:Wu,meshlambert_frag:Xu,meshmatcap_vert:qu,meshmatcap_frag:Yu,meshnormal_vert:Ku,meshnormal_frag:Zu,meshphong_vert:$u,meshphong_frag:Ju,meshphysical_vert:Qu,meshphysical_frag:ju,meshtoon_vert:eh,meshtoon_frag:th,points_vert:nh,points_frag:ih,shadow_vert:rh,shadow_frag:sh,sprite_vert:ah,sprite_frag:oh};class js extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ni(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new St(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class tl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new St(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=io(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=no(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=io(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=no(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Br(i,e,t){return new js(i,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:Ur,depthBuffer:t})}function Ri(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function no(i){return Ri(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function io(i){return Ri(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const lh=256,ro=256,ch=512;class uh{constructor(e){this._cubeMapGenerator=new tl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ns(6/s),16),lh),o=Math.min(2*a,ro),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Br(a,!1,!1),n.texture.minFilter=1006);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hh());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ns(r),ro),ch);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Br(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function hh(){return Ri("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},pn={basic:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Bt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Bt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Bt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Bt([ve.points,ve.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Bt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Bt([ve.common,ve.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Bt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Bt([ve.sprite,ve.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Bt([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Bt([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};pn.physical={uniforms:Bt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Ar={r:0,b:0,g:0},dh=new rt,nl=new We;nl.set(-1,0,0,0,1,0,0,0,1);function fh(i,e,t,n,r,s){const a=new Xe(0);let o=r===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,_=null;function M(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){const f=y.mapping;(f===301||f===302||f===303||f===304)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=e.get(y)}return y}function m(w){const y=w.background;let f=g.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(w,f));const E=w.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==E){const D=y.image;if(!(D&&(y.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new uh(i)),f.renderTarget=_.fromTexture(y,E,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=E}return f.renderTarget.texture}function p(w){let y=!1;const f=M(w);f===null?A(a,o):f&&f.isColor&&(A(f,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,y){const f=M(y);f&&f.isCubeTexture?(c===void 0&&(c=new St(new ni(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:yi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dh.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nl),c.material.toneMapped=tt.getTransfer(f.colorSpace)!==dt,(h!==f||d!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new St(new zr(2,2),new Xt({name:"BackgroundMaterial",uniforms:yi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=tt.getTransfer(f.colorSpace)!==dt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,y){w.getRGB(Ar,$o(i)),t.buffers.color.setClear(Ar.r,Ar.g,Ar.b,y,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:p,addToRenderList:S,dispose:b}}function ph(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(U,C,L,O,k){let X=!1;const N=d(U,O,L,C);s!==N&&(s=N,c(s.object)),X=g(U,O,L,k),X&&_(U,O,L,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(U,C,L,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,C,L,O){const k=O.wireframe===!0;let X=n[C.id];X===void 0&&(X={},n[C.id]=X);const N=U.isInstancedMesh===!0?U.id:0;let W=X[N];W===void 0&&(W={},X[N]=W);let H=W[L.id];H===void 0&&(H={},W[L.id]=H);let K=H[k];return K===void 0&&(K=u(l()),H[k]=K),K}function u(U){const C=[],L=[],O=[];for(let k=0;k<t;k++)C[k]=0,L[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:O,object:U,attributes:{},index:null}}function g(U,C,L,O){const k=s.attributes,X=C.attributes;let N=0;const W=L.getAttributes();for(const H in W)if(W[H].location>=0){const re=k[H];let ge=X[H];if(ge===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;N++}return s.attributesNum!==N||s.index!==O}function _(U,C,L,O){const k={},X=C.attributes;let N=0;const W=L.getAttributes();for(const H in W)if(W[H].location>=0){let re=X[H];re===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));const ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),k[H]=ge,N++}s.attributes=k,s.attributesNum=N,s.index=O}function M(){const U=s.newAttributes;for(let C=0,L=U.length;C<L;C++)U[C]=0}function m(U){p(U,0)}function p(U,C){const L=s.newAttributes,O=s.enabledAttributes,k=s.attributeDivisors;L[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),k[U]!==C&&(i.vertexAttribDivisor(U,C),k[U]=C)}function S(){const U=s.newAttributes,C=s.enabledAttributes;for(let L=0,O=C.length;L<O;L++)C[L]!==U[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function A(U,C,L,O,k,X,N){N===!0?i.vertexAttribIPointer(U,C,L,k,X):i.vertexAttribPointer(U,C,L,O,k,X)}function b(U,C,L,O){M();const k=O.attributes,X=L.getAttributes(),N=C.defaultAttributeValues;for(const W in X){const H=X[W];if(H.location>=0){let K=k[W];if(K===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){const re=K.normalized,ge=K.itemSize,Ge=e.get(K);if(Ge===void 0)continue;const Y=Ge.buffer,ee=Ge.type,fe=Ge.bytesPerElement,ye=ee===i.INT||ee===i.UNSIGNED_INT||K.gpuType===1013;if(K.isInterleavedBufferAttribute){const pe=K.data,Ue=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,mt=K.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Pe=0;Pe<H.locationSize;Pe++)p(H.location+Pe,pe.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Pe=0;Pe<H.locationSize;Pe++)m(H.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Pe=0;Pe<H.locationSize;Pe++)A(H.location+Pe,ge/H.locationSize,ee,re,Ue*fe,(mt+ge/H.locationSize*Pe)*fe,ye)}else{if(K.isInstancedBufferAttribute){for(let pe=0;pe<H.locationSize;pe++)p(H.location+pe,K.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pe=0;pe<H.locationSize;pe++)m(H.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pe=0;pe<H.locationSize;pe++)A(H.location+pe,ge/H.locationSize,ee,re,ge*fe,ge/H.locationSize*pe*fe,ye)}}else if(N!==void 0){const re=N[W];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(H.location,re);break;case 3:i.vertexAttrib3fv(H.location,re);break;case 4:i.vertexAttrib4fv(H.location,re);break;default:i.vertexAttrib1fv(H.location,re)}}}}S()}function w(){D();for(const U in n){const C=n[U];for(const L in C){const O=C[L];for(const k in O){const X=O[k];for(const N in X)h(X[N].object),delete X[N];delete O[k]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;const C=n[U.id];for(const L in C){const O=C[L];for(const k in O){const X=O[k];for(const N in X)h(X[N].object),delete X[N];delete O[k]}}delete n[U.id]}function f(U){for(const C in n){const L=n[C];for(const O in L){const k=L[O];if(k[U.id]===void 0)continue;const X=k[U.id];for(const N in X)h(X[N].object),delete X[N];delete k[U.id]}}}function E(U){for(const C in n){const L=n[C],O=U.isInstancedMesh===!0?U.id:0,k=L[O];if(k!==void 0){for(const X in k){const N=k[X];for(const W in N)h(N[W].object),delete N[W];delete k[X]}delete L[O],Object.keys(L).length===0&&delete n[C]}}}function D(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function mh(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function gh(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(f){return!(f!==1023&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const E=f===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==1009&&f!==1015&&!E&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:y}}function _h(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Fn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const g=d.length!==0||u||n!==0||r;return r=u,n=d.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,g){const _=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||_===null||_.length===0||s&&!m)s?h(null):c();else{const S=s?0:n,A=S*4;let b=p.clippingState||null;l.value=b,b=h(_,u,A,g);for(let w=0;w!==A;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,g,_){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const p=g+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,b=g;A!==M;++A,b+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const so=256,xh=3,vh=20,il=256,rl=16,Mh=3,Sh=new B,Eh=new Xe;class Qi{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Sh}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Eh));const m=new Qs(n,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(so,Ns(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?so:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Br(e,!1,!1),n=Math.log2(e)-xh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Br(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yh(),this._integrationMaterial=bh());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rl);for(let a=0;a<=n;a++){const o=Qi.lodToRoughness(a,n);if(a>n-Mh)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(il*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Th());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function yh(){return Ri("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${il}u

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
	`)}function bh(){return Ri("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rl}},`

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
	`)}function Th(){return Ri("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vh}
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
	`)}function Ah(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,g=!1){return u==null?null:g?a(u):s(u)}function s(u){if(u&&u.isTexture){const g=u.mapping;if(g===303||g===304)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new js(_.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const g=u.mapping,_=g===303||g===304,M=g===301||g===302;if(_||M){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Qi(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Qi(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===303?u.mapping=301:g===304&&(u.mapping=302),u}function l(u){let g=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&g++;return g===_}function c(u){const g=u.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(u){const g=u.target;g.removeEventListener("dispose",h);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function wh(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&bn("WebGLRenderer: "+n+" extension not supported."),r}}}function Rh(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(_){const M=_.attributes;for(const m in M)e.update(M[m],i.ARRAY_BUFFER)}function d(_){const M=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const S=M!==null?M.count:m.count-1,A=m.count>=65535?Vo:Ho,b=new A(Math.ceil(S/3)*6,1),w=b.array;if(M!==null){const f=M.array;p=M.version;for(let E=0,D=0;E<S;E+=3){const R=f[E+0],U=f[E+1],C=f[E+2];w[D++]=R,w[D++]=U,w[D++]=U,w[D++]=C,w[D++]=C,w[D++]=R}}else{p=m.version;for(let f=0,E=0;f<S;f+=3){const D=f+0,R=f+1,U=f+2;w[E++]=D,w[E++]=R,w[E++]=R,w[E++]=U,w[E++]=U,w[E++]=D}}b.version=p;const y=s.get(_);y&&e.remove(y),s.set(_,b)}function u(_){const M=s.get(_);if(M){const m=_.index;m!==null&&M.version<m.version&&d(_)}else d(_);return s.get(_)}function g(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Ch(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,s,d*a),t.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,d*a,g),t.update(u,n,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,g);let M=0;for(let m=0;m<g;m++)M+=u[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ph(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Lh(i,e,t){const n=new WeakMap,r=new ut;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let D=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;g===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let b=o.attributes.position.count*A,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const y=new Float32Array(b*w*4*d),f=new Bo(y,b,w,d);f.type=1015,f.needsUpdate=!0;const E=A*4;for(let R=0;R<d;R++){const U=m[R],C=p[R],L=S[R],O=b*w*4*R;for(let k=0;k<U.count;k++){const X=k*E;g===!0&&(r.fromBufferAttribute(U,k),y[O+X+0]=r.x,y[O+X+1]=r.y,y[O+X+2]=r.z,y[O+X+3]=0),_===!0&&(r.fromBufferAttribute(C,k),y[O+X+4]=r.x,y[O+X+5]=r.y,y[O+X+6]=r.z,y[O+X+7]=0),M===!0&&(r.fromBufferAttribute(L,k),y[O+X+8]=r.x,y[O+X+9]=r.y,y[O+X+10]=r.z,y[O+X+11]=L.itemSize===4?r.w:1)}}u={count:d,texture:f,size:new Ne(b,w)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Dh(i,e,t,n,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Ih={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Fh(i,e,t,n,r,s){const a=new Gt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new on;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));const d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new St(h,d),g=new Js(-1,1,1,-1,0,1);let _=null,M=null,m=!1,p,S=null,A=[],b=!1,w=performance.now();this.setSize=function(y,f){a.setSize(y,f),o!==null&&o.setSize(y,f),l!==null&&l.setSize(y,f);for(let E=0;E<A.length;E++){const D=A[E];D.setSize&&D.setSize(y,f)}},this.setEffects=function(y){A=y,b=A.length>0&&A[0].isRenderPass===!0;const f=a.width,E=a.height;A.length>0&&o===null&&(o=new Gt(f,E,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(f,E,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const D=r===!0&&A.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ei(f,E),s===!0&&(c.format=1027,c.type=1020)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<A.length;R++){const U=A[R];U.setSize&&U.setSize(f,E),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,f){if(m||y.toneMapping===0&&A.length===0)return!1;if(S=f,f!==null){const E=f.width,D=f.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return b===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=p,m=!0;const f=performance.now(),E=(f-w)/1e3;w=f;let D=a,R=o;for(let U=0;U<A.length;U++){const C=A[U];C.enabled!==!1&&(C.render(y,R,D,E),C.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==y.outputColorSpace||M!==y.toneMapping){_=y.outputColorSpace,M=y.toneMapping,d.defines={},tt.getTransfer(_)===dt&&(d.defines.SRGB_TRANSFER="");const U=Ih[M];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,y.setRenderTarget(S),y.render(u,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const sl=new Ct,al=new Ei(1,1),ol=new Ko(1),ll=new Bo,cl=new Hl,ul=new Yo,ao=[],oo=[],lo=new Float32Array(16),co=new Float32Array(9),uo=new Float32Array(4);function Ci(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ao[r];if(s===void 0&&(s=new Float32Array(r),ao[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hr(i,e){let t=oo[e];t===void 0&&(t=new Int32Array(e),oo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function Oh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Bh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function kh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;uo.set(n),i.uniformMatrix2fv(this.addr,!1,uo),wt(t,n)}}function Gh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;co.set(n),i.uniformMatrix3fv(this.addr,!1,co),wt(t,n)}}function zh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;lo.set(n),i.uniformMatrix4fv(this.addr,!1,lo),wt(t,n)}}function Hh(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function Wh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function Xh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function qh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function Kh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function Zh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Vr(i){return i.version===0&&(i.compareFunction=519,i.needsUpdate=!0),i}function $h(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Vr(al):s=sl,t.setTexture2D(e||s,r)}function Jh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||cl,r)}function Qh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Vr(ol):s=ul,t.setTextureCube(e||s,r)}function jh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ll,r)}function ed(i){switch(i){case 5126:return Nh;case 35664:return Uh;case 35665:return Oh;case 35666:return Bh;case 35674:return kh;case 35675:return Gh;case 35676:return zh;case 5124:case 35670:return Hh;case 35667:case 35671:return Vh;case 35668:case 35672:return Wh;case 35669:case 35673:return Xh;case 5125:return qh;case 36294:return Yh;case 36295:return Kh;case 36296:return Zh;case 35678:case 36198:case 36298:case 36306:case 35682:return $h;case 35679:case 36299:case 36307:return Jh;case 35680:case 36300:case 36308:case 36293:return Qh;case 36289:case 36303:case 36311:case 36292:return jh}}function td(i,e){i.uniform1fv(this.addr,e)}function nd(i,e){const t=Ci(e,this.size,2);i.uniform2fv(this.addr,t)}function id(i,e){const t=Ci(e,this.size,3);i.uniform3fv(this.addr,t)}function rd(i,e){const t=Ci(e,this.size,4);i.uniform4fv(this.addr,t)}function sd(i,e){const t=Ci(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ad(i,e){const t=Ci(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function od(i,e){const t=Ci(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ld(i,e){i.uniform1iv(this.addr,e)}function cd(i,e){i.uniform2iv(this.addr,e)}function ud(i,e){i.uniform3iv(this.addr,e)}function hd(i,e){i.uniform4iv(this.addr,e)}function dd(i,e){i.uniform1uiv(this.addr,e)}function fd(i,e){i.uniform2uiv(this.addr,e)}function pd(i,e){i.uniform3uiv(this.addr,e)}function md(i,e){i.uniform4uiv(this.addr,e)}function gd(i,e,t){const n=this.cache,r=e.length,s=Hr(t,r);At(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vr(al):a=sl;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function _d(i,e,t){const n=this.cache,r=e.length,s=Hr(t,r);At(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||cl,s[a])}function xd(i,e,t){const n=this.cache,r=e.length,s=Hr(t,r);At(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vr(ol):a=ul;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function vd(i,e,t){const n=this.cache,r=e.length,s=Hr(t,r);At(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ll,s[a])}function Md(i){switch(i){case 5126:return td;case 35664:return nd;case 35665:return id;case 35666:return rd;case 35674:return sd;case 35675:return ad;case 35676:return od;case 5124:case 35670:return ld;case 35667:case 35671:return cd;case 35668:case 35672:return ud;case 35669:case 35673:return hd;case 5125:return dd;case 36294:return fd;case 36295:return pd;case 36296:return md;case 35678:case 36198:case 36298:case 36306:case 35682:return gd;case 35679:case 36299:case 36307:return _d;case 35680:case 36300:case 36308:case 36293:return xd;case 36289:case 36303:case 36311:case 36292:return vd}}class Sd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ed(t.type)}}class Ed{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Md(t.type)}}class yd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Es=/(\w+)(\])?(\[|\.)?/g;function ho(i,e){i.seq.push(e),i.map[e.id]=e}function bd(i,e,t){const n=i.name,r=n.length;for(Es.lastIndex=0;;){const s=Es.exec(n),a=Es.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ho(t,c===void 0?new Sd(o,i,e):new Ed(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yd(o),ho(t,d)),t=d}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);bd(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function fo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Td=37297;let Ad=0;function wd(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const po=new We;function Rd(i){tt._getMatrix(po,tt.workingColorSpace,i);const e=`mat3( ${po.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+wd(i.getShaderSource(e),o)}else return s}function Cd(i,e){const t=Rd(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Pd={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Ld(i,e){const t=Pd[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wr=new B;function Dd(){tt.getLuminanceCoefficients(wr);const i=wr.x.toFixed(4),e=wr.y.toFixed(4),t=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Id(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qi).join(`
`)}function Fd(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nd(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qi(i){return i!==""}function go(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _o(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ud=/^[ \t]*#include +<([\w\d./]+)>/gm;function Us(i){return i.replace(Ud,Od)}function Od(i,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Us(t)}const Bd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xo(i){return i.replace(Bd,kd)}function kd(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vo(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Gd={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function zd(i){return Gd[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hd={302:"ENVMAP_MODE_REFRACTION"};function Vd(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hd[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wd={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Xd(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wd[i.combine]||"ENVMAP_BLENDING_NONE"}function qd(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=zd(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vd(t),d=Xd(t),u=Id(t),g=Fd(s),_=r.createProgram();let M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qi).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qi).join(`
`),m.length>0&&(m+=`
`)):(M=[vo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),m=[vo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?$e.tonemapping_pars_fragment:"",t.toneMapping!==0?Ld("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Cd("linearToOutputTexel",t.outputColorSpace),Dd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qi).join(`
`)),a=Us(a),a=go(a,t),a=_o(a,t),o=Us(o),o=go(o,t),o=_o(o,t),a=xo(a),o=xo(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+M+a,A=p+m+o,b=fo(r,r.VERTEX_SHADER,S),w=fo(r,r.FRAGMENT_SHADER,A);r.attachShader(_,b),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function y(R){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(_)||"",C=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(w)||"",O=U.trim(),k=C.trim(),X=L.trim();let N=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,b,w);else{const H=mo(r,b,"vertex"),K=mo(r,w,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+H+`
`+K)}else O!==""?He("WebGLProgram: Program Info Log:",O):(k===""||X==="")&&(W=!1);W&&(R.diagnostics={runnable:N,programLog:O,vertexShader:{log:k,prefix:M},fragmentShader:{log:X,prefix:m}})}r.deleteShader(b),r.deleteShader(w),f=new Ir(r,_),E=Nd(r,_)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(_,Td)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ad++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}let Yd=0;class Kd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Zd(e),t.set(e,n)),n}}class Zd{constructor(e){this.id=Yd++,this.code=e,this.usedTimes=0}}function $d(i){return i===1030||i===37490||i===36285}function Jd(i,e,t,n,r,s){const a=new ko,o=new Kd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,E,D,R,U,C){const L=R.fog,O=U.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,N=e.get(f.envMap||k,X),W=u[f.type];let H=n.precision;f.precision!==null&&(H=n.getMaxPrecision(f.precision),H!==f.precision&&He("WebGLProgram.getParameters:",f.precision,"not supported, using",H,"instead."));const K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,re=K!==void 0?K.length:0;let ge=0;O.morphAttributes.position!==void 0&&(ge=1),O.morphAttributes.normal!==void 0&&(ge=2),O.morphAttributes.color!==void 0&&(ge=3);let Ge,Y,ee,fe;if(W){const xe=pn[W];Ge=xe.vertexShader,Y=xe.fragmentShader}else{Ge=f.vertexShader,Y=f.fragmentShader;const xe=o.getVertexShaderStage(f),Ze=o.getFragmentShaderStage(f);o.update(f,xe,Ze),ee=xe.id,fe=Ze.id}const ye=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,mt=U.isBatchedMesh===!0,Pe=!!f.map,it=!!f.matcap,je=!!N,qe=je&&N.isPMREMTexture===!0,se=!!f.aoMap,we=!!f.lightMap,Be=!!f.bumpMap&&f.wireframe===!1,Le=!!f.normalMap,De=!!f.displacementMap,Je=!!f.emissiveMap,pt=!!f.metalnessMap,Ye=!!f.roughnessMap,ht=f.anisotropy>0,F=f.clearcoat>0,Et=f.diffuseRoughness>0,Ee=f.dispersion>0,Oe=f.retroreflectivity>0,ae=f.iridescence>0,ft=f.sheen>0,Ie=f.transmission>0,Ve=ht&&!!f.anisotropyMap,T=F&&!!f.clearcoatMap,x=F&&!!f.clearcoatNormalMap,G=F&&!!f.clearcoatRoughnessMap,te=Et&&!!f.diffuseRoughnessMap,j=ae&&!!f.iridescenceMap,le=ae&&!!f.iridescenceThicknessMap,ue=ft&&!!f.sheenColorMap,$=ft&&!!f.sheenRoughnessMap,J=!!f.specularMap,ce=!!f.specularColorMap,be=!!f.specularIntensityMap,P=Ie&&!!f.transmissionMap,Z=Ie&&!!f.thicknessMap,ne=!!f.gradientMap,oe=!!f.alphaMap,me=f.alphaTest>0,_e=!!f.alphaHash,ke=!!f.extensions;let ie=0;f.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ie=i.toneMapping);const Ke=qe?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ce={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:Ge,fragmentShader:Y,defines:f.defines,customVertexShaderID:ee,customFragmentShaderID:fe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:H,batching:mt,batchingColor:mt&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Pe,matcap:it,envMap:je,envMapMode:je&&N.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ke.length-1:null,envMapSize:qe?Ke[0].width:null,aoMap:se,lightMap:we,bumpMap:Be,normalMap:Le,displacementMap:De,emissiveMap:Je,normalMapObjectSpace:Le&&f.normalMapType===1,normalMapTangentSpace:Le&&f.normalMapType===0,packedNormalMap:Le&&f.normalMapType===0&&$d(f.normalMap.format),metalnessMap:pt,roughnessMap:Ye,anisotropy:ht,anisotropyMap:Ve,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:Et,diffuseRoughnessMap:te,dispersion:Ee,retroreflection:Oe,iridescence:ae,iridescenceMap:j,iridescenceThicknessMap:le,sheen:ft,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:J,specularColorMap:ce,specularIntensityMap:be,transmission:Ie,transmissionMap:P,thicknessMap:Z,gradientMap:ne,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:_e,combine:f.combine,mapUv:Pe&&g(f.map.channel),aoMapUv:se&&g(f.aoMap.channel),lightMapUv:we&&g(f.lightMap.channel),bumpMapUv:Be&&g(f.bumpMap.channel),normalMapUv:Le&&g(f.normalMap.channel),displacementMapUv:De&&g(f.displacementMap.channel),emissiveMapUv:Je&&g(f.emissiveMap.channel),metalnessMapUv:pt&&g(f.metalnessMap.channel),roughnessMapUv:Ye&&g(f.roughnessMap.channel),anisotropyMapUv:Ve&&g(f.anisotropyMap.channel),clearcoatMapUv:T&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:$&&g(f.sheenRoughnessMap.channel),specularMapUv:J&&g(f.specularMap.channel),specularColorMapUv:ce&&g(f.specularColorMap.channel),specularIntensityMapUv:be&&g(f.specularIntensityMap.channel),transmissionMapUv:P&&g(f.transmissionMap.channel),thicknessMapUv:Z&&g(f.thicknessMap.channel),alphaMapUv:oe&&g(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Le||ht),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Pe||oe),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&Le===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Pe&&f.map.isVideoTexture===!0&&tt.getTransfer(f.map.colorSpace)===dt,decodeVideoTextureEmissive:Je&&f.emissiveMap.isVideoTexture===!0&&tt.getTransfer(f.emissiveMap.colorSpace)===dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ke&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&f.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function M(f){const E=[];if(f.shaderID?E.push(f.shaderID):(E.push(f.customVertexShaderID),E.push(f.customFragmentShaderID)),f.defines!==void 0)for(const D in f.defines)E.push(D),E.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(m(E,f),p(E,f)),E.push(f.customProgramCacheKey),E.join()}function m(f,E){f.push(E.precision),f.push(E.outputColorSpace),f.push(E.envMapMode),f.push(E.envMapPMREM),f.push(E.envMapMaxLod),f.push(E.envMapSize),f.push(E.mapUv),f.push(E.alphaMapUv),f.push(E.lightMapUv),f.push(E.aoMapUv),f.push(E.bumpMapUv),f.push(E.normalMapUv),f.push(E.displacementMapUv),f.push(E.emissiveMapUv),f.push(E.metalnessMapUv),f.push(E.roughnessMapUv),f.push(E.anisotropyMapUv),f.push(E.clearcoatMapUv),f.push(E.clearcoatNormalMapUv),f.push(E.clearcoatRoughnessMapUv),f.push(E.diffuseRoughnessMapUv),f.push(E.iridescenceMapUv),f.push(E.iridescenceThicknessMapUv),f.push(E.sheenColorMapUv),f.push(E.sheenRoughnessMapUv),f.push(E.specularMapUv),f.push(E.specularColorMapUv),f.push(E.specularIntensityMapUv),f.push(E.transmissionMapUv),f.push(E.thicknessMapUv),f.push(E.combine),f.push(E.fogExp2),f.push(E.sizeAttenuation),f.push(E.morphTargetsCount),f.push(E.numSunLights),f.push(E.numDirLights),f.push(E.numPointLights),f.push(E.numSpotLights),f.push(E.numSpotLightMaps),f.push(E.numHemiLights),f.push(E.numRectAreaLights),f.push(E.numSunLightShadows),f.push(E.numDirLightShadows),f.push(E.numPointLightShadows),f.push(E.numSpotLightShadows),f.push(E.numSpotLightShadowsWithMaps),f.push(E.numLightProbeGrids),f.push(E.shadowMapType),f.push(E.toneMapping),f.push(E.numClippingPlanes),f.push(E.numClipIntersection),f.push(E.depthPacking)}function p(f,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function S(f){const E=u[f.type];let D;if(E){const R=pn[E];D=Ji.clone(R.uniforms)}else D=f.uniforms;return D}function A(f,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new qd(i,E,f,r),c.push(D),h.set(E,D)),D}function b(f){if(--f.usedTimes===0){const E=c.indexOf(f);c[E]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:y}}function Qd(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function So(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,M,m,p){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},i[e]=S):(S.id=u.id,S.object=u,S.geometry=g,S.material=_,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=p),e++,S}function l(u,g,_,M,m,p,S){S.reversedDepth===!0&&(m=-m);const A=o(u,g,_,M,m,p);_.transmission>0?n.push(A):_.transparent===!0?r.push(A):t.push(A)}function c(u,g,_,M,m,p){const S=o(u,g,_,M,m,p);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):t.unshift(S)}function h(u,g){t.length>1&&t.sort(u||jd),n.length>1&&n.sort(g||Mo),r.length>1&&r.sort(g||Mo)}function d(){for(let u=e,g=i.length;u<g;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function ef(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new So,i.set(n,[a])):r>=s.length?(a=new So,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function nf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let rf=0;function sf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function af(i){const e=new tf,t=nf(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new B,s=new rt,a=new rt;function o(c){let h=0,d=0,u=0,g=0,_=0,M=0,m=0,p=0,S=0,A=0,b=0,w=0,y=0,f=0,E=0,D=0;c.sort(sf);for(let U=0,C=c.length;U<C;U++){const L=c[U],O=L.color,k=L.intensity,X=L.distance;let N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===1030?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*k,d+=O.g*k,u+=O.b*k;else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=N;const re=H.getViewportCount();for(let ge=0;ge<re;ge++)n.sunShadowMatrix[M+ge]=H.getMatrix(ge),n.sunShadowCascade[M+ge]=H._cascadeData[ge];M+=re,_++}n.sun[g]=W,g++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=W,m++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(O).multiplyScalar(k),W.distance=X,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[S]=W;const H=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,H.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[S]=H.matrix,L.castShadow){const K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=N,f++}S++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(O).multiplyScalar(k),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=W,A++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const H=L.shadow,K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=L.shadow.matrix,y++}n.point[p]=W,p++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(k),W.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[b]=W,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==b||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==f||R.numSpotMaps!==E)&&(n.sun.length=g,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=m,R.pointLength=p,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=b,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=f,R.numSpotMaps=E,n.version=rf++)}function l(c,h){let d=0,u=0,g=0,_=0,M=0,m=0;const p=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const b=c[S];if(b.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),d++}else if(b.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),u++}else if(b.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),_++}else if(b.isRectAreaLight){const w=n.rectArea[M];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),s.copy(b.matrixWorld),s.premultiply(p),a.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){const w=n.point[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Eo(i){const e=new af(i),t=[],n=[],r=[];function s(d){h.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function of(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Eo(i),e.set(r,[o])):s>=a.length?(o=new Eo(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const lf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cf=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uf=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],hf=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],yo=new rt,zi=new B,ys=new B;function df(i,e,t){let n=new $i;const r=new Ne,s=new Ne,a=new ut,o=new pc,l=new mc,c={},h=t.maxTextureSize,d={0:1,1:0,2:2},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:lf,fragmentShader:cf}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const _=new on;_.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new St(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(y,f,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===2&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const D=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),C=i.state;C.setBlending(0),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=p!==this.type;L&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=y.length;O<k;O++){const X=y[O],N=X.shadow;if(N===void 0){He("WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const W=N.getFrameExtents();r.multiply(W),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,N.mapSize.y=s.y));const H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===3){if(X.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Gt(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),N.map.texture.name=X.name+".shadowMap",N.map.depthTexture=new Ei(r.x,r.y,1015),N.map.depthTexture.name=X.name+".shadowMapDepth",N.map.depthTexture.format=1026,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=1003,N.map.depthTexture.magFilter=1003}else X.isPointLight?(N.map=new js(r.x),N.map.depthTexture=new Ko(r.x,1014)):(N.map=new Gt(r.x,r.y),N.map.depthTexture=new Ei(r.x,r.y,1014)),N.map.depthTexture.name=X.name+".shadowMap",N.map.depthTexture.format=1026,this.type===1?(N.map.depthTexture.compareFunction=H?518:515,N.map.depthTexture.minFilter=1006,N.map.depthTexture.magFilter=1006):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=1003,N.map.depthTexture.magFilter=1003);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();X.isPointLight!==!0&&N.updateMatrices(X,E);const re=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let ge=0;ge<K;ge++){const Ge=N.getCamera(ge);if(X.isPointLight){const Y=N.camera,ee=N.matrix,fe=X.distance||Y.far;fe!==Y.far&&(Y.far=fe,Y.updateProjectionMatrix()),zi.setFromMatrixPosition(X.matrixWorld),Y.position.copy(zi),ys.copy(Y.position),ys.add(uf[ge]),Y.up.copy(hf[ge]),Y.lookAt(ys),Y.updateMatrixWorld(),ee.makeTranslation(-zi.x,-zi.y,-zi.z),yo.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),N._frustum.setFromProjectionMatrix(yo,Y.coordinateSystem,Y.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(N.map),i.clear());const Y=N.getViewport(ge);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),C.viewport(a)}n=N.getFrustum(ge),b(f,E,Ge,X,re,this.type)}N.isPointLightShadow!==!0&&this.type===3&&S(N,E),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,R,U)};function S(y,f){const E=e.update(M);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Gt(r.x,r.y,{format:1030,type:1016}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,E,u,M,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,E,g,M,null)}function A(y,f,E,D){let R=null;const U=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const C=R.uuid,L=f.uuid;let O=c[C];O===void 0&&(O={},c[C]=O);let k=O[L];k===void 0&&(k=R.clone(),O[L]=k,f.addEventListener("dispose",w)),R=k}if(R.visible=f.visible,R.wireframe=f.wireframe,D===3?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:d[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const C=i.properties.get(R);C.light=E}return R}function b(y,f,E,D,R,U){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===3)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const O=e.update(y),k=y.material;if(Array.isArray(k)){const X=O.groups;for(let N=0,W=X.length;N<W;N++){const H=X[N],K=k[H.materialIndex];if(K&&K.visible){const re=A(y,K,D,U);y.onBeforeShadow(i,y,f,E,O,re,H),i.renderBufferDirect(E,null,O,re,y,H),y.onAfterShadow(i,y,f,E,O,re,H)}}}else if(k.visible){const X=A(y,k,D,U);y.onBeforeShadow(i,y,f,E,O,X,null),i.renderBufferDirect(E,null,O,X,y,null),y.onAfterShadow(i,y,f,E,O,X,null)}}const L=y.children;for(let O=0,k=L.length;O<k;O++)b(L[O],f,E,D,R,U)}function w(y){y.target.removeEventListener("dispose",w);for(const E in c){const D=c[E],R=y.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function ff(i,e){function t(){let P=!1;const Z=new ut;let ne=null;const oe=new ut(0,0,0,0);return{setMask:function(me){ne!==me&&!P&&(i.colorMask(me,me,me,me),ne=me)},setLocked:function(me){P=me},setClear:function(me,_e,ke,ie,Ke){Ke===!0&&(me*=ie,_e*=ie,ke*=ie),Z.set(me,_e,ke,ie),oe.equals(Z)===!1&&(i.clearColor(me,_e,ke,ie),oe.copy(Z))},reset:function(){P=!1,ne=null,oe.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,ne=null,oe=null,me=null;return{setReversed:function(_e){if(Z!==_e){const ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Z=_e;const ie=me;me=null,this.setClear(ie)}},getReversed:function(){return Z},setTest:function(_e){_e?pe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(_e){ne!==_e&&!P&&(i.depthMask(_e),ne=_e)},setFunc:function(_e){if(Z&&(_e=Il[_e]),oe!==_e){switch(_e){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=_e}},setLocked:function(_e){P=_e},setClear:function(_e){me!==_e&&(me=_e,Z&&(_e=1-_e),i.clearDepth(_e))},reset:function(){P=!1,ne=null,oe=null,me=null,Z=!1}}}function r(){let P=!1,Z=null,ne=null,oe=null,me=null,_e=null,ke=null,ie=null,Ke=null;return{setTest:function(Ce){P||(Ce?pe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!P&&(i.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,xe,Ze){(ne!==Ce||oe!==xe||me!==Ze)&&(i.stencilFunc(Ce,xe,Ze),ne=Ce,oe=xe,me=Ze)},setOp:function(Ce,xe,Ze){(_e!==Ce||ke!==xe||ie!==Ze)&&(i.stencilOp(Ce,xe,Ze),_e=Ce,ke=xe,ie=Ze)},setLocked:function(Ce){P=Ce},setClear:function(Ce){Ke!==Ce&&(i.clearStencil(Ce),Ke=Ce)},reset:function(){P=!1,Z=null,ne=null,oe=null,me=null,_e=null,ke=null,ie=null,Ke=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let h={},d={},u={},g=new WeakMap,_=[],M=null,m=!1,p=null,S=null,A=null,b=null,w=null,y=null,f=null,E=new Xe(0,0,0),D=0,R=!1,U=null,C=null,L=null,O=null,k=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=W>=2);let K=null,re={};const ge=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Y=new ut().fromArray(ge),ee=new ut().fromArray(Ge);function fe(P,Z,ne,oe){const me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(P,_e),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ne;ke++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Z+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}const ye={};ye[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(3),Le(!1),De(1),pe(i.CULL_FACE),we(0);function pe(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ue(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function mt(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function Pe(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function it(P,Z){let ne=_,oe=!1;if(P){ne=g.get(Z),ne===void 0&&(ne=[],g.set(Z,ne));const me=P.textures;if(ne.length!==me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,ke=me.length;_e<ke;_e++)ne[_e]=i.COLOR_ATTACHMENT0+_e;ne.length=me.length,oe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ne)}function je(P){return M!==P?(i.useProgram(P),M=P,!0):!1}const qe={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};qe[103]=i.MIN,qe[104]=i.MAX;const se={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function we(P,Z,ne,oe,me,_e,ke,ie,Ke,Ce){if(P===0){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),P!==5){if(P!==p||Ce!==R){if((S!==100||w!==100)&&(i.blendEquation(i.FUNC_ADD),S=100,w=100),Ce)switch(P){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",P);break}else switch(P){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",P);break}A=null,b=null,y=null,f=null,E.set(0,0,0),D=0,p=P,R=Ce}return}me=me||Z,_e=_e||ne,ke=ke||oe,(Z!==S||me!==w)&&(i.blendEquationSeparate(qe[Z],qe[me]),S=Z,w=me),(ne!==A||oe!==b||_e!==y||ke!==f)&&(i.blendFuncSeparate(se[ne],se[oe],se[_e],se[ke]),A=ne,b=oe,y=_e,f=ke),(ie.equals(E)===!1||Ke!==D)&&(i.blendColor(ie.r,ie.g,ie.b,Ke),E.copy(ie),D=Ke),p=P,R=!1}function Be(P,Z){P.side===2?Ue(i.CULL_FACE):pe(i.CULL_FACE);let ne=P.side===1;Z&&(ne=!ne),Le(ne),P.blending===1&&P.transparent===!1?we(0):we(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const oe=P.stencilWrite;o.setTest(oe),oe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function De(P){P!==0?(pe(i.CULL_FACE),P!==C&&(P===1?i.cullFace(i.BACK):P===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),C=P}function Je(P){P!==L&&(N&&i.lineWidth(P),L=P)}function pt(P,Z,ne){P?(pe(i.POLYGON_OFFSET_FILL),(O!==Z||k!==ne)&&(O=Z,k=ne,a.getReversed()&&(Z=-Z,ne=-ne),i.polygonOffset(Z,ne))):Ue(i.POLYGON_OFFSET_FILL)}function Ye(P){P?pe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ht(P){P===void 0&&(P=i.TEXTURE0+X-1),K!==P&&(i.activeTexture(P),K=P)}function F(P,Z,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+X-1:ne=K);let oe=re[ne];oe===void 0&&(oe={type:void 0,texture:void 0},re[ne]=oe),(oe.type!==P||oe.texture!==Z)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(P,Z||ye[P]),oe.type=P,oe.texture=Z)}function Et(){const P=re[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function ae(){try{i.texSubImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function ft(){try{i.texSubImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function te(){try{i.texImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function le(P,Z){d[P]!==Z&&(i.pixelStorei(P,Z),d[P]=Z)}function ue(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function $(P){ee.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ee.copy(P))}function J(P,Z){let ne=c.get(Z);ne===void 0&&(ne=new WeakMap,c.set(Z,ne));let oe=ne.get(P);oe===void 0&&(oe=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,oe,oe),ne.set(P,oe))}function ce(P,Z,ne){const me=c.get(Z).get(P);l[me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ne),l[me]=ne)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,re={},u={},l={},g=new WeakMap,_=[],M=null,m=!1,p=null,S=null,A=null,b=null,w=null,y=null,f=null,E=new Xe(0,0,0),D=0,R=!1,U=null,C=null,L=null,O=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:Ue,bindFramebuffer:mt,getBoundFramebuffer:Pe,drawBuffers:it,useProgram:je,setBlending:we,setMaterial:Be,setFlipSided:Le,setCullFace:De,setLineWidth:Je,setPolygonOffset:pt,setScissorTest:Ye,activeTexture:ht,bindTexture:F,unbindTexture:Et,compressedTexImage2D:Ee,compressedTexImage3D:Oe,texImage2D:G,texImage3D:te,pixelStorei:le,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:x,texSubImage2D:ae,texSubImage3D:ft,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ve,scissor:ue,viewport:$,reset:be}}function pf(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,d=new Set;let u;const g=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return m?new OffscreenCanvas(T,x):Zi("canvas")}function S(T,x,G){let te=1;const j=Ve(T);if((j.width>G||j.height>G)&&(te=G/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const le=Math.floor(te*j.width),ue=Math.floor(te*j.height);u===void 0&&(u=p(le,ue));const $=x?p(le,ue):u;return $.width=le,$.height=ue,$.getContext("2d").drawImage(T,0,0,le,ue),He("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+ue+")."),$}else return"data"in T&&He("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function A(T){return T.type===1015&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,x,G,te,j,le=!1){if(T!==null){if(i[T]!==void 0)return i[T];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),G===i.SHORT&&ue&&($=ue.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),x===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),G===i.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),G===i.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){const J=le?Or:tt.getTransfer(j);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=J===dt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),G===i.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function f(T,x){let G;return T?x===null||x===1014||x===1020?G=i.DEPTH24_STENCIL8:x===1015?G=i.DEPTH32F_STENCIL8:x===1012&&(G=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?G=i.DEPTH_COMPONENT24:x===1015?G=i.DEPTH_COMPONENT32F:x===1012&&(G=i.DEPTH_COMPONENT16),G}function E(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function D(T){const x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function R(T){const x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function U(T){L(T.target)}function C(T){O(T.target)}function L(T){T.removeEventListener("dispose",U),R(T),X(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function O(T){T.removeEventListener("dispose",C),R(T),W(T)}function k(){for(const T of _){const x=T.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):L(x))}_.clear(),d.clear()}function X(T){const x=n.get(T);if(x.__webglInit===void 0)return;const G=T.source,te=g.get(G);if(te){const j=te[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&N(T),Object.keys(te).length===0&&g.delete(G)}n.remove(T)}function N(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const G=T.source,te=g.get(G);delete te[x.__cacheKey],a.memory.textures--}function W(T){const x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();const G=T.depthTexture;if(G&&G.renderTarget===T&&L(G),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let le=0;le<x.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(x.__webglFramebuffer[j][le]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const te=T.textures;for(let j=0,le=te.length;j<le;j++){const ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(T)}let H=0;function K(){H=0}function re(){return H}function ge(T){H=T}function Ge(){const T=H;return T>=r.maxTextures&&He("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,T}function Y(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ee(T,x){const G=n.get(T);if(T.isVideoTexture&&ft(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){const te=T.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{we(G,T,x);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function fe(T,x){const G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){we(G,T,x);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function ye(T,x){const G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){we(G,T,x);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function pe(T,x){const G=n.get(T);if(T.version>0&&G.__version!==T.version){Be(G,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}const Ue={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},mt={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Pe={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function it(T,x){let G=x.magFilter,te=x.minFilter;if(x.type===1015&&x.format!==1026&&x.format!==1027&&e.has("OES_texture_float_linear")===!1&&((G!==1003||te!==1003&&te!==1004)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=1003,te=te!==1003&&te!==1006&&x.mipmaps.length>0?1004:1003),i.texParameteri(T,i.TEXTURE_WRAP_S,Ue[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ue[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ue[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,mt[G]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,mt[te]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function je(T,x){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",U),D(x));const te=x.source;let j=g.get(te);j===void 0&&(j={},g.set(te,j));const le=Y(x);if(le!==T.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[le].usedTimes++;const ue=j[T.__cacheKey];ue!==void 0&&(j[T.__cacheKey].usedTimes--,ue.usedTimes===0&&N(x)),T.__cacheKey=le,T.__webglTexture=j[le].texture}return G}function qe(T,x,G){return Math.floor(Math.floor(T/G)/x)}function se(T,x,G,te){const le=T.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,te,x.data);else{le.sort((be,P)=>be.start-P.start);let ue=0;for(let be=1;be<le.length;be++){const P=le[ue],Z=le[be],ne=P.start+P.count,oe=qe(Z.start,x.width,4),me=qe(P.start,x.width,4);Z.start<=ne+1&&oe===me&&qe(Z.start+Z.count-1,x.width,4)===oe?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++ue,le[ue]=Z)}le.length=ue+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let be=0,P=le.length;be<P;be++){const Z=le[be],ne=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),me=ne%x.width,_e=Math.floor(ne/x.width),ke=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,me,_e,ke,ie,G,te,x.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function we(T,x,G){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);const j=je(T,x),le=x.source;t.bindTexture(te,T.__webglTexture,i.TEXTURE0+G);const ue=n.get(le);if(le.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ie=tt.getPrimaries(tt.workingColorSpace),Ke=x.colorSpace===""?null:tt.getPrimaries(x.colorSpace),Ce=x.colorSpace===""||ie===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,r.maxTextureSize);J=Ie(x,J);const ce=s.convert(x.format,x.colorSpace),be=s.convert(x.type);let P=y(x.internalFormat,ce,be,x.normalized,x.colorSpace,x.isVideoTexture);it(te,x);let Z;const ne=x.mipmaps,oe=x.isVideoTexture!==!0,me=ue.__version===void 0||j===!0,_e=le.dataReady,ke=E(x,J);if(x.isDepthTexture)P=f(x.format===1027,x.type),me&&(oe?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,be,null));else if(x.isDataTexture)if(ne.length>0){oe&&me&&t.texStorage2D(i.TEXTURE_2D,ke,P,ne[0].width,ne[0].height);for(let ie=0,Ke=ne.length;ie<Ke;ie++)Z=ne[ie],oe?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,be,Z.data):t.texImage2D(i.TEXTURE_2D,ie,P,Z.width,Z.height,0,ce,be,Z.data);x.generateMipmaps=!1}else oe?(me&&t.texStorage2D(i.TEXTURE_2D,ke,P,J.width,J.height),_e&&se(x,J,ce,be)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,be,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){oe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,P,ne[0].width,ne[0].height,J.depth);for(let ie=0,Ke=ne.length;ie<Ke;ie++)if(Z=ne[ie],x.format!==1023)if(ce!==null)if(oe){if(_e)if(x.layerUpdates.size>0){const Ce=to(Z.width,Z.height,x.format,x.type);for(const xe of x.layerUpdates){const Ze=Z.data.subarray(xe*Ce/Z.data.BYTES_PER_ELEMENT,(xe+1)*Ce/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,xe,Z.width,Z.height,1,ce,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,J.depth,ce,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,P,Z.width,Z.height,J.depth,0,Z.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,J.depth,ce,be,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,P,Z.width,Z.height,J.depth,0,ce,be,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(i.TEXTURE_2D,ke,P,ne[0].width,ne[0].height);for(let ie=0,Ke=ne.length;ie<Ke;ie++)Z=ne[ie],x.format!==1023?ce!==null?oe?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,P,Z.width,Z.height,0,Z.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,be,Z.data):t.texImage2D(i.TEXTURE_2D,ie,P,Z.width,Z.height,0,ce,be,Z.data)}else if(x.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,P,J.width,J.height,J.depth),_e)if(x.layerUpdates.size>0){const ie=to(J.width,J.height,x.format,x.type);for(const Ke of x.layerUpdates){const Ce=J.data.subarray(Ke*ie/J.data.BYTES_PER_ELEMENT,(Ke+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,J.width,J.height,1,ce,be,Ce)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,be,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ce,be,J.data);else if(x.isData3DTexture)oe?(me&&t.texStorage3D(i.TEXTURE_3D,ke,P,J.width,J.height,J.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,be,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ce,be,J.data);else if(x.isFramebufferTexture){if(me)if(oe)t.texStorage2D(i.TEXTURE_2D,ke,P,J.width,J.height);else{let ie=J.width,Ke=J.height;for(let Ce=0;Ce<ke;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,P,ie,Ke,0,ce,be,null),ie>>=1,Ke>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),d.add(x),ie.onpaint=Ze=>{const yt=Ze.changedElements;for(const Zt of d)yt.includes(Zt.image)&&(Zt.needsUpdate=!0)},ie.requestPaint();return}let Ke;try{Ke=ie.getElementImageDefaultSize(J)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ie.requestPaint();return}const Ce=Math.ceil(Ke.width),xe=Math.ceil(Ke.height);if(Ce===0||xe===0)return;(me||T.__width!==Ce||T.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ce,T.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ce,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&me){const ie=Ve(ne[0]);t.texStorage2D(i.TEXTURE_2D,ke,P,ie.width,ie.height)}for(let ie=0,Ke=ne.length;ie<Ke;ie++)Z=ne[ie],oe?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce,be,Z):t.texImage2D(i.TEXTURE_2D,ie,P,ce,be,Z);x.generateMipmaps=!1}else if(oe){if(me){const ie=Ve(J);t.texStorage2D(i.TEXTURE_2D,ke,P,ie.width,ie.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,be,J)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,be,J);A(x)&&x.mipmapsAutoUpdate===!0&&b(te),ue.__version=le.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Be(T,x,G){if(x.image.length!==6)return;const te=je(T,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);const le=n.get(j);if(j.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+G);const ue=tt.getPrimaries(tt.workingColorSpace),$=x.colorSpace===""?null:tt.getPrimaries(x.colorSpace),J=x.colorSpace===""||ue===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ce=x.isCompressedTexture||x.image[0].isCompressedTexture,be=x.image[0]&&x.image[0].isDataTexture,P=[];for(let xe=0;xe<6;xe++)!ce&&!be?P[xe]=S(x.image[xe],!0,r.maxCubemapSize):P[xe]=be?x.image[xe].image:x.image[xe],P[xe]=Ie(x,P[xe]);const Z=P[0],ne=s.convert(x.format,x.colorSpace),oe=s.convert(x.type);let me=y(x.internalFormat,ne,oe,x.normalized,x.colorSpace);const _e=x.isVideoTexture!==!0,ke=le.__version===void 0||te===!0,ie=j.dataReady;let Ke=E(x,Z);it(i.TEXTURE_CUBE_MAP,x);let Ce;if(x.isDepthTexture){if(me=f(x.format===1027,x.type),ke)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Z.width,Z.height,0,ne,oe,null)}else if(ce){_e&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,me,Z.width,Z.height);for(let xe=0;xe<6;xe++){Ce=P[xe].mipmaps;for(let Ze=0;Ze<Ce.length;Ze++){const yt=Ce[Ze];x.format!==1023?ne!==null?_e?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,yt.width,yt.height,ne,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,me,yt.width,yt.height,0,yt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,yt.width,yt.height,ne,oe,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,me,yt.width,yt.height,0,ne,oe,yt.data)}}}else{if(Ce=x.mipmaps,_e&&ke){Ce.length>0&&Ke++;const xe=Ve(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(be){_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,P[xe].width,P[xe].height,ne,oe,P[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,P[xe].width,P[xe].height,0,ne,oe,P[xe].data);for(let Ze=0;Ze<Ce.length;Ze++){const Zt=Ce[Ze].image[xe].image;_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,Zt.width,Zt.height,ne,oe,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,me,Zt.width,Zt.height,0,ne,oe,Zt.data)}}else{_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne,oe,P[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ne,oe,P[xe]);for(let Ze=0;Ze<Ce.length;Ze++){const yt=Ce[Ze];_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,ne,oe,yt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,me,ne,oe,yt.image[xe])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),le.__version=j.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Le(T,x,G,te,j,le){const ue=s.convert(G.format,G.colorSpace),$=s.convert(G.type),J=y(G.internalFormat,ue,$,G.normalized,G.colorSpace),ce=n.get(x),be=n.get(G);if(be.__renderTarget=x,!ce.__hasExternalTextures){const P=Math.max(1,x.width>>le),Z=Math.max(1,x.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,J,P,Z,x.depth,0,ue,$,null):t.texImage2D(j,le,J,P,Z,0,ue,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,be.__webglTexture,0,Oe(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,be.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(T,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const te=x.depthTexture,j=te&&te.isDepthTexture?te.type:null,le=f(x.stencilBuffer,j),ue=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(x),le,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(x),le,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,le,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,T)}else{const te=x.textures;for(let j=0;j<te.length;j++){const le=te[j],ue=s.convert(le.format,le.colorSpace),$=s.convert(le.type),J=y(le.internalFormat,ue,$,le.normalized,le.colorSpace);ae(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(x),J,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(T,x,G){const te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(x.depthTexture);j.__renderTarget=x;const le=te?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||le.width!==x.width||le.height!==x.height)&&(le.width=x.width,le.height=x.height,x.depthTexture.needsUpdate=!0),te?pe(x.depthTexture,0):ee(x.depthTexture,0);const ue=j.__webglTexture,$=Oe(x),J=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=x.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===1026)ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,ue,0);else if(x.depthTexture.format===1027)ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(T){const x=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const te=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=te}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)Je(x.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?Je(x.__webglFramebuffer[0],T,0):Je(x.__webglFramebuffer,T,0);else if(G){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),De(x.__webglDepthbuffer[te],T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),De(x.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(T,x,G){const te=n.get(T);x!==void 0&&Le(te.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&pt(T)}function ht(T){const x=T.texture,G=n.get(T),te=n.get(x);T.addEventListener("dispose",C),D(T);const j=T.textures,le=T.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[$][J]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ue)for(let $=0,J=j.length;$<J;$++){const ce=n.get(j[$]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ae(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){const J=j[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const ce=s.convert(J.format,J.colorSpace),be=s.convert(J.type),P=y(J.internalFormat,ce,be,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),Z=Oe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),De(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),it(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Le(G.__webglFramebuffer[$][J],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else Le(G.__webglFramebuffer[$],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,J=j.length;$<J;$++){const ce=j[$],be=n.get(ce);let P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,be.__webglTexture),it(P,ce),Le(G.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+$,P,0),A(ce)&&b(P)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),it($,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Le(G.__webglFramebuffer[J],T,x,i.COLOR_ATTACHMENT0,$,J);else Le(G.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,$,0);A(x)?b($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&pt(T)}function F(T){const x=T.textures;for(let G=0,te=x.length;G<te;G++){const j=x[G];if(A(j)&&j.mipmapsAutoUpdate===!0){const le=w(T),ue=n.get(j).__webglTexture;t.bindTexture(le,ue),b(le),t.unbindTexture()}}}const Et=[];function Ee(T){if(T.samples>0){if(ae(T)===!1){const x=T.textures,G=T.width,te=T.height;let j=i.COLOR_BUFFER_BIT;const le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(T),$=x.length>1;if($)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const be=n.get(x[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,j,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Et.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const be=n.get(x[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Oe(T){return Math.min(r.maxSamples,T.samples)}function ae(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ft(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Ie(T,x){const G=T.colorSpace,te=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==Ur&&G!==""&&(tt.getTransfer(G)===dt?(te!==1023||j!==1009)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),x}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=K,this.getTextureUnits=re,this.setTextureUnits=ge,this.setTexture2D=ee,this.setTexture2DArray=fe,this.setTexture3D=ye,this.setTextureCube=pe,this.rebindTextures=Ye,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ae,this.dispose=k}function mf(i,e){function t(n,r=""){let s;const a=tt.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const gf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_f=`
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

}`;class xf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xt({vertexShader:gf,fragmentShader:_f,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vf extends jn{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,g=null,_=null;const M=typeof XRWebGLBinding<"u",m=new xf,p={},S=t.getContextAttributes();let A=null,b=null;const w=[],y=[],f=new Ne;let E=null,D=null;const R=new Kt;R.viewport=new ut;const U=new Kt;U.viewport=new ut;const C=[R,U],L=new bc;let O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=w[Y];return ee===void 0&&(ee=new ns,w[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=w[Y];return ee===void 0&&(ee=new ns,w[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=w[Y];return ee===void 0&&(ee=new ns,w[Y]=ee),ee.getHandSpace()};function X(Y){const ee=y.indexOf(Y.inputSource);if(ee===-1)return;const fe=w[ee];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,c||a),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let Y=0;Y<w.length;Y++){const ee=y[Y];ee!==null&&(y[Y]=null,w[Y].disconnect(ee))}O=null,k=null,m.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(A),g=null,u=null,d=null,r=null,b=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(f.width,f.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ye=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?1027:1026,ye=S.stencil?1020:1014);const Ue={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ue),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Gt(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new Ei(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new Gt(g.framebufferWidth,g.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ge.setContext(r),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let ee=0;ee<Y.removed.length;ee++){const fe=Y.removed[ee],ye=y.indexOf(fe);ye>=0&&(y[ye]=null,w[ye].disconnect(fe))}for(let ee=0;ee<Y.added.length;ee++){const fe=Y.added[ee];let ye=y.indexOf(fe);if(ye===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=y.length){y.push(fe),ye=Ue;break}else if(y[Ue]===null){y[Ue]=fe,ye=Ue;break}if(ye===-1)break}const pe=w[ye];pe&&pe.connect(fe)}}function H(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,fe=Y.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),L.near=U.near=R.near=ee,L.far=U.far=R.far=fe,(O!==L.near||k!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,k=L.far),L.layers.mask=Y.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;const ye=Y.parent,pe=L.cameras;H(L,ye);for(let Ue=0;Ue<pe.length;Ue++)H(pe[Ue],ye);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,L,ye)};function K(Y,ee,fe){fe===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let re=null;function ge(Y,ee){if(h=ee.getViewerPose(c||a),_=ee,h!==null){const fe=h.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let ye=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,ye=!0);for(let Pe=0;Pe<fe.length;Pe++){const it=fe[Pe];let je=null;if(g!==null)je=g.getViewport(it);else{const se=d.getViewSubImage(u,it);je=se.viewport,Pe===0&&(e.setRenderTargetTextures(b,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(b))}let qe=C[Pe];qe===void 0&&(qe=new Kt,qe.layers.enable(Pe),qe.viewport=new ut,C[Pe]=qe),qe.matrix.fromArray(it.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(it.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(je.x,je.y,je.width,je.height),Pe===0&&(L.matrix.copy(qe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ye===!0&&L.cameras.push(qe)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const Pe=d.getDepthInformation(fe[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,r.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<fe.length;Pe++){const it=fe[Pe].camera;if(it){let je=p[it];je||(je=new Zo,p[it]=je);const qe=d.getCameraImage(it);je.sourceTexture=qe}}}}for(let fe=0;fe<w.length;fe++){const ye=y[fe],pe=w[fe];ye!==null&&pe!==void 0&&pe.update(ye,ee,c||a)}re&&re(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),_=null}const Ge=new el;Ge.setAnimationLoop(ge),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}}const Mf=new rt,hl=new We;hl.set(-1,0,0,0,1,0,0,0,1);function Sf(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$o(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&g(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),M(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),A=S.envMap,b=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Mf.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hl),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ef(i,e,t,n){let r={},s={};function a(S,A){const b=A.program;n.uniformBlockBinding(S,b,r[S.id])}function o(S,A){let b=r[S.id];b===void 0&&(_(S),b=l(S),r[S.id]=b,S.addEventListener("dispose",m));const w=A.program;n.updateUBOMapping(S,w);const y=e.render.frame;s[S.id]!==y&&(c(S),s[S.id]=y)}function l(S){const A=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){const A=r[S.id],b=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let y=0,f=b.length;y<f;y++){const E=b[y];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)h(E[D],y,D,w);else h(E,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,b,w){if(u(S,A,b,w)===!0){const y=S.__offset,f=S.value;if(Array.isArray(f)){let E=0;for(let D=0;D<f.length;D++){const R=f[D],U=M(R,!0);d(R,S.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function d(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function u(S,A,b,w){const y=S.value,f=A+"_"+b;if(Array.isArray(y)){w[f]===void 0&&(w[f]=[]);const E=w[f];let D=!1;for(let R=0;R<y.length;R++)g(y[R],E,R)===!0&&(D=!0);return D}return g(y,w,f)}function g(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{const w=A[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let b=0;const w=16;for(let f=0,E=A.length;f<E;f++){const D=Array.isArray(A[f])?A[f]:[A[f]];for(let R=0,U=D.length;R<U;R++){const C=D[R],L=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(A[f])||Array.isArray(C.value);let k=b;for(let N=0,W=L.length;N<W;N++){const H=L[N],K=M(H,O),re=b%w,ge=re%K.boundary,Ge=re+ge;b+=ge,Ge!==0&&w-Ge<K.storage&&(b+=w-Ge),N===0&&(k=b),b+=K.storage}const X=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new X((b-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}const y=b%w;return y>0&&(b+=w-y),S.__size=b,S.__cache={},this}function M(S,A){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):He("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){const A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function p(){for(const S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:p}}const yf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let dn=null;function bf(){return dn===null&&(dn=new Ws(yf,16,16,1030,1016),dn.name="DFG_LUT",dn.minFilter=1006,dn.magFilter=1006,dn.wrapS=1001,dn.wrapT=1001,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}class Tf{constructor(e={}){const{canvas:t=Ll(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:g=1009}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=g,m=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,y=null;const f=[],E=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,C=null,L=null,O=null,k=null;this._outputColorSpace=Wt;let X=0,N=0,W=null,H=-1,K=null;const re=new ut,ge=new ut;let Ge=null;const Y=new Xe(0);let ee=0,fe=t.width,ye=t.height,pe=1,Ue=null,mt=null;const Pe=new ut(0,0,fe,ye),it=new ut(0,0,fe,ye);let je=!1;const qe=new $i,se=new qs;let we=!1,Be=!1;const Le=new rt,De=new B,Je=new ut,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function ht(){return W===null?pe:1}let F=n;function Et(v,I){return t.getContext(v,I)}let Ee,Oe,ae,ft,Ie,Ve,T,x,G,te,j,le,ue,$,J,ce,be,P,Z,ne,oe,me,_e;try{const v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){const I="webgl2";if(F=Et(I,v),F===null)throw Et(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(v){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ct("WebGLRenderer: "+v.message),v}function ke(){Ee=new wh(F),Ee.init(),oe=new mf(F,Ee),Oe=new gh(F,Ee,e,oe),ae=new ff(F,Ee),Oe.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),L=F.createFramebuffer(),O=F.createFramebuffer(),k=F.createFramebuffer(),ft=new Ph(F),Ie=new Qd,Ve=new pf(F,Ee,ae,Ie,Oe,oe,ft),T=new Ah(R),x=new Rc(F),me=new ph(F,x),G=new Rh(F,x,ft,me),te=new Dh(F,G,x,me,ft),P=new Lh(F,Oe,Ve),J=new _h(Ie),j=new Jd(R,T,Ee,Oe,me,J),le=new Sf(R,Ie),ue=new ef,$=new of(Ee),be=new fh(R,T,ae,te,_,l),ce=new df(R,te,Oe),_e=new Ef(F,ft,Oe,ae),Z=new mh(F,Ee,ft),ne=new Ch(F,Ee,ft),ft.programs=j.programs,R.capabilities=Oe,R.extensions=Ee,R.properties=Ie,R.renderLists=ue,R.shadowMap=ce,R.state=ae,R.info=ft}M!==1009&&(D=new Fh(M,t.width,t.height,o,r,s));const ie=new vf(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const v=Ee.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ee.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(v){v===void 0||v===pe||(pe=v,this.setSize(fe,ye,!1))},this.getSize=function(v){return v.set(fe,ye)},this.setSize=function(v,I,q=!0){if(ie.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=v,ye=I,t.width=Math.floor(v*pe),t.height=Math.floor(I*pe),q===!0&&(t.style.width=v+"px",t.style.height=I+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(fe*pe,ye*pe).floor()},this.setDrawingBufferSize=function(v,I,q){fe=v,ye=I,pe=q,t.width=Math.floor(v*q),t.height=Math.floor(I*q),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===1009){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(re)},this.getViewport=function(v){return v.copy(Pe)},this.setViewport=function(v,I,q,z){v.isVector4?Pe.set(v.x,v.y,v.z,v.w):Pe.set(v,I,q,z),ae.viewport(re.copy(Pe).multiplyScalar(ht()).round())},this.getScissor=function(v){return v.copy(it)},this.setScissor=function(v,I,q,z){v.isVector4?it.set(v.x,v.y,v.z,v.w):it.set(v,I,q,z),ae.scissor(ge.copy(it).multiplyScalar(ht()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(v){ae.setScissorTest(je=v)},this.setOpaqueSort=function(v){Ue=v},this.setTransparentSort=function(v){mt=v},this.getClearColor=function(v){return v.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,q=!0){let z=0;if(v){let V=!1;if(W!==null){const he=W.texture.format;V=m.has(he)}if(V){const he=W.texture.type,Te=p.has(he),de=be.getClearColor(),Se=be.getClearAlpha(),Fe=de.r,ze=de.g,et=de.b;Te?(S[0]=Fe,S[1]=ze,S[2]=et,S[3]=Se,F.clearBufferuiv(F.COLOR,0,S)):(A[0]=Fe,A[1]=ze,A[2]=et,A[3]=Se,F.clearBufferiv(F.COLOR,0,A))}else z|=F.COLOR_BUFFER_BIT}I&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),C=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D!==null&&D.dispose(),be.dispose(),ue.dispose(),$.dispose(),Ve.dispose(),Ie.dispose(),T.dispose(),te.dispose(),G.dispose(),me.dispose(),_e.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",la),ie.removeEventListener("sessionend",ca),kn.stop()};function Ke(v){v.preventDefault(),Sa("WebGLRenderer: Context Lost."),U=!0}function Ce(){Sa("WebGLRenderer: Context Restored."),U=!1;const v=ft.autoReset,I=ce.enabled,q=ce.autoUpdate,z=ce.needsUpdate,V=ce.type;ke(),ft.autoReset=v,ce.enabled=I,ce.autoUpdate=q,ce.needsUpdate=z,ce.type=V}function xe(v){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ze(v){const I=v.target;I.removeEventListener("dispose",Ze),yt(I)}function yt(v){Zt(v),Ie.remove(v)}function Zt(v){const I=Ie.get(v).programs;I!==void 0&&(I.forEach(function(q){j.releaseProgram(q)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,q,z,V,he){I===null&&(I=pt);const Te=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=Al(v,I,q,z,V);ae.setMaterial(z,Te);let Se=q.index,Fe=1;if(z.wireframe===!0){if(Se=G.getWireframeAttribute(q),Se===void 0)return;Fe=2}const ze=q.drawRange,et=q.attributes.position;let Re=ze.start*Fe,Qe=(ze.start+ze.count)*Fe;he!==null&&(Re=Math.max(Re,he.start*Fe),Qe=Math.min(Qe,(he.start+he.count)*Fe)),Se!==null?(Re=Math.max(Re,0),Qe=Math.min(Qe,Se.count)):et!=null&&(Re=Math.max(Re,0),Qe=Math.min(Qe,et.count));const Mt=Qe-Re;if(Mt<0||Mt===1/0)return;me.setup(V,z,de,q,Se);let _t,gt=Z;if(Se!==null&&(_t=x.get(Se),gt=ne,gt.setIndex(_t)),V.isMesh)z.wireframe===!0?(ae.setLineWidth(z.wireframeLinewidth*ht()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if(V.isLine){let Lt=z.linewidth;Lt===void 0&&(Lt=1),ae.setLineWidth(Lt*ht()),V.isLineSegments?gt.setMode(F.LINES):V.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else V.isPoints?gt.setMode(F.POINTS):V.isSprite&&gt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Lt=V._multiDrawStarts,Ae=V._multiDrawCounts,Ot=V._multiDrawCount,lt=Se?x.get(Se).bytesPerElement:1,Gn=Ie.get(z).currentProgram.getUniforms();for(let Dt=0;Dt<Ot;Dt++)Gn.setValue(F,"_gl_DrawID",Dt),gt.render(Lt[Dt]/lt,Ae[Dt])}else if(V.isInstancedMesh)gt.renderInstances(Re,Mt,V.count);else if(q.isInstancedBufferGeometry){const Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,Lt);gt.renderInstances(Re,Mt,Ae)}else gt.render(Re,Mt)};function oa(v,I,q,z){C!==null&&v.isNodeMaterial&&C.setObject(z,v),we===!0&&J.setState(v,q,!1),v.transparent===!0&&v.side===2&&v.forceSinglePass===!1?(v.side=1,v.needsUpdate=!0,Di(v,I,z),v.side=0,v.needsUpdate=!0,Di(v,I,z),v.side=2):Di(v,I,z)}this.compile=function(v,I,q=null){q===null&&(q=v),C!==null&&C.renderStart(v,I,q),y=$.get(q),y.init(I),E.push(y),q.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),v!==q&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),C!==null&&C.updateLights(y.state.lightsArray),Be=this.localClippingEnabled,we=J.init(this.clippingPlanes,Be),we===!0&&J.setGlobalState(this.clippingPlanes,I),C!==null&&ce.render(y.state.shadowsArray,q,I);const z=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const he=V.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){const de=he[Te];oa(de,q,I,V),z.add(de)}else oa(he,q,I,V),z.add(he)}),y=E.pop(),C!==null&&C.renderEnd(),z},this.compileAsync=function(v,I,q=null){const z=this.compile(v,I,q);return new Promise(V=>{function he(){if(z.forEach(function(Te){const Se=Ie.get(Te).currentProgram;(Se===void 0||Se.isReady())&&z.delete(Te)}),z.size===0){V(v);return}setTimeout(he,10)}Ee.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Xr=null;function bl(v){Xr&&Xr(v)}function la(){kn.stop()}function ca(){kn.start()}const kn=new el;kn.setAnimationLoop(bl),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(v){Xr=v,ie.setAnimationLoop(v),v===null?kn.stop():kn.start()},ie.addEventListener("sessionstart",la),ie.addEventListener("sessionend",ca),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;C!==null&&C.renderStart(v,I);const q=ie.enabled===!0&&ie.isPresenting===!0,z=D!==null&&(W===null||q)&&D.begin(R,W);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(I),I=ie.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,W),y=$.get(v,E.length),y.init(I),y.state.textureUnits=Ve.getTextureUnits(),E.push(y),Le.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?se.setFromArrayCamera(I):qe.setFromProjectionMatrix(Le,2e3,I.reversedDepth),Be=this.localClippingEnabled,we=J.init(this.clippingPlanes,Be),w=ue.get(v,f.length),w.init(),f.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Te=R.xr.getDepthSensingMesh();Te!==null&&qr(Te,I,-1/0,R.sortObjects)}qr(v,I,0,R.sortObjects),w.finish(),C!==null&&C.updateLights(y.state.lightsArray),R.sortObjects===!0&&w.sort(Ue,mt),Ye=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ye&&be.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),we===!0&&J.beginShadows();const V=y.state.shadowsArray;if(ce.render(V,v,I),we===!0&&J.endShadows(),(z&&D.hasRenderPass())===!1){const Te=w.opaque,de=w.transmissive;if(y.setupLights(),I.isArrayCamera){const Se=I.cameras;if(de.length>0)for(let Fe=0,ze=Se.length;Fe<ze;Fe++){const et=Se[Fe];ha(Te,de,v,et)}Ye&&be.render(v);for(let Fe=0,ze=Se.length;Fe<ze;Fe++){const et=Se[Fe];ua(w,v,et,et.viewport)}}else de.length>0&&ha(Te,de,v,I),Ye&&be.render(v),ua(w,v,I)}W!==null&&N===0&&(Ve.updateMultisampleRenderTarget(W),Ve.updateRenderTargetMipmap(W)),z&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),me.resetDefaultState(),H=-1,K=null,E.pop(),E.length>0?(y=E[E.length-1],Ve.setTextureUnits(y.state.textureUnits),we===!0&&J.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,C!==null&&C.renderEnd()};function qr(v,I,q,z){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)y.pushLight(v),v.castShadow&&y.pushShadow(v);else if(v.isSprite){const Te=I.isArrayCamera?se:qe;if(!v.frustumCulled||v.intersectsFrustum(Te)){z&&Je.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Le);const de=te.update(v),Se=v.material;Se.visible&&w.push(v,de,Se,q,Je.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){const Te=I.isArrayCamera?se:qe;if(!v.frustumCulled||v.intersectsFrustum(Te)){const de=te.update(v),Se=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Je.copy(v.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Je.copy(de.boundingSphere.center)),Je.applyMatrix4(v.matrixWorld).applyMatrix4(Le)),Array.isArray(Se)){const Fe=de.groups;for(let ze=0,et=Fe.length;ze<et;ze++){const Re=Fe[ze],Qe=Se[Re.materialIndex];Qe&&Qe.visible&&w.push(v,de,Qe,q,Je.z,Re,I)}}else Se.visible&&w.push(v,de,Se,q,Je.z,null,I)}}}const he=v.children;for(let Te=0,de=he.length;Te<de;Te++)qr(he[Te],I,q,z)}function ua(v,I,q,z){const{opaque:V,transmissive:he,transparent:Te}=v;y.setupLightsView(q),we===!0&&J.setGlobalState(R.clippingPlanes,q),z&&ae.viewport(re.copy(z)),V.length>0&&ji(V,I,q),he.length>0&&ji(he,I,q),Te.length>0&&ji(Te,I,q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ha(v,I,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){const Re=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new Gt(1,1,{generateMipmaps:!0,type:Re?1016:1009,minFilter:1008,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const he=y.state.transmissionRenderTarget[z.id],Te=z.viewport||re;he.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),Se=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(Y),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&be.render(q);const ze=R.toneMapping;R.toneMapping=0;const et=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),we===!0&&J.setGlobalState(R.clippingPlanes,z),ji(v,q,z),Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Qe=0,Mt=I.length;Qe<Mt;Qe++){const _t=I[Qe],{object:gt,geometry:Lt,material:Ae,group:Ot}=_t;if(Ae.side===2&&gt.layers.test(z.layers)){const lt=Ae.side;Ae.side=1,Ae.needsUpdate=!0,da(gt,q,z,Lt,Ae,Ot),Ae.side=lt,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he))}R.setRenderTarget(de,Se,Fe),R.setClearColor(Y,ee),et!==void 0&&(z.viewport=et),R.toneMapping=ze}function ji(v,I,q){const z=I.isScene===!0?I.overrideMaterial:null;for(let V=0,he=v.length;V<he;V++){const Te=v[V],{object:de,geometry:Se,group:Fe}=Te;let ze=Te.material;ze.allowOverride===!0&&z!==null&&(ze=z),de.layers.test(q.layers)&&da(de,I,q,Se,ze,Fe)}}function da(v,I,q,z,V,he){C!==null&&V.isNodeMaterial&&C.setObject(v,V),v.onBeforeRender(R,I,q,z,V,he),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,I,q,z,v,he),V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=1,V.needsUpdate=!0,R.renderBufferDirect(q,I,z,V,v,he),V.side=0,V.needsUpdate=!0,R.renderBufferDirect(q,I,z,V,v,he),V.side=2):R.renderBufferDirect(q,I,z,V,v,he),v.onAfterRender(R,I,q,z,V,he)}function fa(v){let I=0;for(const q of v)q.texture!==null&&I++;return I}function Di(v,I,q){I.isScene!==!0&&(I=pt);const z=Ie.get(v),V=y.state.lights,he=y.state.shadowsArray,Te=V.state.version,de=j.getParameters(v,V.state,he,I,q,y.state.lightProbeGridArray),Se=j.getProgramCacheKey(de);let Fe=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;const ze=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=T.get(v.envMap||z.environment,ze),z.envMapRotation=z.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Fe===void 0&&(v.addEventListener("dispose",Ze),Fe=new Map,z.programs=Fe,z.programVariants=new Map);let et=Fe.get(Se);if(et!==void 0){if(z.currentProgram===et&&z.lightsStateVersion===Te)return ma(v,de),et}else de.uniforms=j.getUniforms(v),C!==null&&v.isNodeMaterial&&C.build(v,q,de),v.onBeforeCompile(de,R),et=j.acquireProgram(de,Se),Fe.set(Se,et),z.uniforms=de.uniforms;const Re=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Re.clippingPlanes=J.uniform),ma(v,de),z.needsLights=Rl(v),z.lightsStateVersion=Te,z.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=fa(y.state.lightProbeGridArray),z.currentProgram=et,z.uniformsList=null,et}function Tl(v,I,q,z,V){const he=Ie.get(v),Te=he.currentProgram.id+","+z+","+V;let de=he.programVariants.get(Te);return de===void 0?(de=Di(v,I,q),he.programVariants.set(Te,de)):(he.currentProgram=de,he.uniformsList=null,he.outputColorSpace=z,he.toneMapping=V),de}function pa(v){if(v.uniformsList===null){const I=v.currentProgram.getUniforms();v.uniformsList=Ir.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function ma(v,I){const q=Ie.get(v);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function Al(v,I,q,z,V){I.isScene!==!0&&(I=pt),Ve.resetTextureUnits();const he=I.fog,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,de=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Fe=T.get(z.envMap||Te,Se),ze=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!q.morphAttributes.position,Qe=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color;let _t=0;z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(_t=R.toneMapping);const gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Lt=gt!==void 0?gt.length:0,Ae=Ie.get(z),Ot=y.state.lights;if(we===!0&&(Be===!0||v!==K)){const xt=v===K&&z.id===H;J.setState(z,v,xt)}let lt=!1,Gn=!1;z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Ot.state.version||V.isBatchedMesh&&Ae.batching===!1||!V.isBatchedMesh&&Ae.batching===!0||V.isBatchedMesh&&Ae.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ae.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ae.instancing===!1||!V.isInstancedMesh&&Ae.instancing===!0||V.isSkinnedMesh&&Ae.skinning===!1||!V.isSkinnedMesh&&Ae.skinning===!0||V.isInstancedMesh&&Ae.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ae.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ae.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ae.instancingMorph===!1&&V.morphTexture!==null||Ae.envMap!==Fe||z.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==et||Ae.morphTargets!==Re||Ae.morphNormals!==Qe||Ae.morphColors!==Mt||Ae.morphTargetsCount!==Lt||Ae.numLightProbeGrids!==fa(y.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==_t)&&(Gn=!0):(lt=!0,Ae.__version=z.version);let Dt=Ae.currentProgram;(lt===!0||Gn===!0)&&(Dt=Gn===!0?Tl(z,I,V,de,_t):Di(z,I,V),C&&z.isNodeMaterial&&C.onUpdateProgram(z,Dt,Ae));let er=!1,Rn=!1,zn=!1;const at=Dt.getUniforms(),Rt=Ae.uniforms;if(ae.useProgram(Dt.program)&&(er=!0,Rn=!0,zn=!0),z.id!==H&&(H=z.id,Rn=!0),er||K!==v){ae.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",v.projectionMatrix),at.setValue(F,"viewMatrix",v.matrixWorldInverse);const Tt=at.map.cameraPosition;Tt!==void 0&&Tt.setValue(F,De.setFromMatrixPosition(v.matrixWorld)),Oe.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(F,"isOrthographic",v.isOrthographicCamera===!0),K!==v&&(K=v,Rn=!0,zn=!0)}if(Ae.needsLights&&(Ot.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",Ot.state.sunShadowMap,Ve),Ot.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",Ot.state.directionalShadowMap,Ve),Ot.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",Ot.state.spotShadowMap,Ve),Ot.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",Ot.state.pointShadowMap,Ve)),V.isSkinnedMesh){at.setOptional(F,V,"bindMatrix"),at.setOptional(F,V,"bindMatrixInverse");const xt=V.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),at.setValue(F,"boneTexture",xt.boneTexture,Ve))}V.isBatchedMesh&&(at.setOptional(F,V,"batchingTexture"),at.setValue(F,"batchingTexture",V._matricesTexture,Ve),at.setOptional(F,V,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",V._indirectTexture,Ve),at.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",V._colorsTexture,Ve));const $t=q.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&P.update(V,q,Dt),(Rn||Ae.receiveShadow!==V.receiveShadow)&&(Ae.receiveShadow=V.receiveShadow,at.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(Rt.envMapIntensity.value=I.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=bf()),Rn){if(at.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&wl(Rt,zn),he&&z.fog===!0&&le.refreshFogUniforms(Rt,he),le.refreshMaterialUniforms(Rt,z,pe,ye,y.state.transmissionRenderTarget[v.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const xt=b;let Tt=0;for(const cn of y.state.lightProbeGridArray)cn.texture!==null&&(xt.textures[Tt]=cn.texture,xt.min[Tt]=cn.boundingBox.min,xt.max[Tt]=cn.boundingBox.max,xt.resolution[Tt]=cn.resolution,xt.intensity[Tt]=cn.intensity,Tt++);for(const cn in xt)xt[cn].length=Tt;Rt.probesSH.value=xt.textures,Rt.probesMin.value=xt.min,Rt.probesMax.value=xt.max,Rt.probesResolution.value=xt.resolution,Rt.probesIntensity.value=xt.intensity}Ir.upload(F,pa(Ae),Rt,Ve)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ir.upload(F,pa(Ae),Rt,Ve),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(F,"center",V.center),at.setValue(F,"modelViewMatrix",V.modelViewMatrix),at.setValue(F,"normalMatrix",V.normalMatrix),at.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const xt=z.uniformsGroups;for(let Tt=0,cn=xt.length;Tt<cn;Tt++){const _a=xt[Tt];_e.update(_a,Dt),_e.bind(_a,Dt)}}return Dt}function wl(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Rl(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(v,I,q){const z=Ie.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ie.get(v.texture).__webglTexture=I,Ie.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){const q=Ie.get(v);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,q=0){W=v,X=I,N=q;let z=null,V=!1,he=!1;if(v){const de=Ie.get(v);if(de.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),re.copy(v.viewport),ge.copy(v.scissor),Ge=v.scissorTest,ae.viewport(re),ae.scissor(ge),ae.setScissorTest(Ge),H=-1;return}else if(de.__webglFramebuffer===void 0)Ve.setupRenderTarget(v);else if(de.__hasExternalTextures)Ve.rebindTextures(v,Ie.get(v.texture).__webglTexture,Ie.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const ze=v.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Ie.has(ze)&&(v.width!==ze.image.width||v.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(v)}}const Se=v.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(he=!0);const Fe=Ie.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Fe[I])?z=Fe[I][q]:z=Fe[I],V=!0):v.samples>0&&Ve.useMultisampledRTT(v)===!1?z=Ie.get(v).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[q]:z=Fe,re.copy(v.viewport),ge.copy(v.scissor),Ge=v.scissorTest}else re.copy(Pe).multiplyScalar(pe).round(),ge.copy(it).multiplyScalar(pe).round(),Ge=je;if(q!==0&&(z=L),ae.bindFramebuffer(F.FRAMEBUFFER,z)&&ae.drawBuffers(v,z),ae.viewport(re),ae.scissor(ge),ae.setScissorTest(Ge),V){const de=Ie.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,q)}else if(he){const de=I;for(let Se=0;Se<v.textures.length;Se++){const Fe=Ie.get(v.textures[Se]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Se,Fe.__webglTexture,q,de)}}else if(v!==null&&q!==0){const de=Ie.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,q)}H=-1};function ga(v){const I=Ie.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Oe.textureFormatReadable(v.format),I.__typeReadable=Oe.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,q,z,V,he,Te,de=0){if(!(v&&v.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){const Fe=ae.getBoundFramebuffer(F.READ_FRAMEBUFFER);ae.bindFramebuffer(F.READ_FRAMEBUFFER,Se);try{const ze=v.textures[de],et=ze.format,Re=ze.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Qe=ga(ze);if(Qe.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-z&&q>=0&&q<=v.height-V&&F.readPixels(I,q,z,V,oe.convert(et),oe.convert(Re),he)}finally{ae.bindFramebuffer(F.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(v,I,q,z,V,he,Te,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(I>=0&&I<=v.width-z&&q>=0&&q<=v.height-V){const Fe=ae.getBoundFramebuffer(F.READ_FRAMEBUFFER);ae.bindFramebuffer(F.READ_FRAMEBUFFER,Se);const ze=v.textures[de],et=ze.format,Re=ze.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Qe=ga(ze);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(I,q,z,V,oe.convert(et),oe.convert(Re),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(F.READ_FRAMEBUFFER,Fe);const _t=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Dl(F,_t,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Mt),F.deleteSync(_t),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,q=0){const z=Math.pow(2,-q),V=Math.floor(v.image.width*z),he=Math.floor(v.image.height*z),Te=I!==null?I.x:0,de=I!==null?I.y:0;Ve.setTexture2D(v,0),ae.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Te,de,V,he),ae.unbindTexture()},this.copyTextureToTexture=function(v,I,q=null,z=null,V=0,he=0){let Te,de,Se,Fe,ze,et,Re,Qe,Mt;const _t=v.isCompressedTexture?v.mipmaps[he]:v.image;if(q!==null)Te=q.max.x-q.min.x,de=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,ze=q.min.y,et=q.isBox3?q.min.z:0;else{const at=Math.pow(2,-V);Te=Math.floor(v.width*at),de=Math.floor(v.height*at),v.isDataArrayTexture?Se=_t.depth:v.isData3DTexture?Se=Math.floor(_t.depth*at):Se=1,Fe=0,ze=0,et=0}z!==null?(Re=z.x,Qe=z.y,Mt=z.z):(Re=0,Qe=0,Mt=0);const gt=oe.convert(I.format),Lt=oe.convert(I.type);let Ae;I.isData3DTexture?(Ve.setTexture3D(I,0),Ae=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ve.setTexture2DArray(I,0),Ae=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(I,0),Ae=F.TEXTURE_2D),ae.activeTexture(F.TEXTURE0),ae.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),ae.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ae.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const Ot=ae.getParameter(F.UNPACK_ROW_LENGTH),lt=ae.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=ae.getParameter(F.UNPACK_SKIP_PIXELS),Dt=ae.getParameter(F.UNPACK_SKIP_ROWS),er=ae.getParameter(F.UNPACK_SKIP_IMAGES);ae.pixelStorei(F.UNPACK_ROW_LENGTH,_t.width),ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t.height),ae.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),ae.pixelStorei(F.UNPACK_SKIP_ROWS,ze),ae.pixelStorei(F.UNPACK_SKIP_IMAGES,et);const Rn=v.isDataArrayTexture||v.isData3DTexture,zn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){const at=Ie.get(v),Rt=Ie.get(I),$t=Ie.get(at.__renderTarget),xt=Ie.get(Rt.__renderTarget);ae.bindFramebuffer(F.READ_FRAMEBUFFER,$t.__webglFramebuffer),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Tt=0;Tt<Se;Tt++)Rn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(v).__webglTexture,V,et+Tt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(I).__webglTexture,he,Mt+Tt)),F.blitFramebuffer(Fe,ze,Fe+Te,ze+de,Re,Qe,Re+Te,Qe+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Ie.has(v)){const at=Ie.get(v),Rt=Ie.get(I);ae.bindFramebuffer(F.READ_FRAMEBUFFER,O),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let $t=0;$t<Se;$t++)Rn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,V,et+$t):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,V),zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,he,Mt+$t):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,he),V!==0?F.blitFramebuffer(Fe,ze,Fe+Te,ze+de,Re,Qe,Re+Te,Qe+de,F.COLOR_BUFFER_BIT,F.NEAREST):zn?F.copyTexSubImage3D(Ae,he,Re,Qe,Mt+$t,Fe,ze,Te,de):F.copyTexSubImage2D(Ae,he,Re,Qe,Fe,ze,Te,de);ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zn?v.isDataTexture||v.isData3DTexture?F.texSubImage3D(Ae,he,Re,Qe,Mt,Te,de,Se,gt,Lt,_t.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,he,Re,Qe,Mt,_t.width,_t.height,Se,gt,_t.data):F.texSubImage3D(Ae,he,Re,Qe,Mt,Te,de,Se,gt,Lt,_t):v.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,Re,Qe,Te,de,gt,Lt,_t.data):v.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,Re,Qe,_t.width,_t.height,gt,_t.data):F.texSubImage2D(F.TEXTURE_2D,he,Re,Qe,Te,de,gt,Lt,_t);ae.pixelStorei(F.UNPACK_ROW_LENGTH,Ot),ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),ae.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),ae.pixelStorei(F.UNPACK_SKIP_ROWS,Dt),ae.pixelStorei(F.UNPACK_SKIP_IMAGES,er),he===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),ae.unbindTexture()},this.initRenderTarget=function(v){Ie.get(v).__webglFramebuffer===void 0&&Ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ve.setTextureCube(v,0):v.isData3DTexture?Ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ve.setTexture2DArray(v,0):Ve.setTexture2D(v,0),ae.unbindTexture()},this.resetState=function(){X=0,N=0,W=null,ae.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class Af extends zo{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ni;e.deleteAttribute("uv");const t=new Si({side:1}),n=new Si,r=new Ec(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new St(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new ac(e,n,6),o=new zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new St(e,_i(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new St(e,_i(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new St(e,_i(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new St(e,_i(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new St(e,_i(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const g=new St(e,_i(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _i(i){return new fc({color:0,emissive:16777215,emissiveIntensity:i})}const Fr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const wf=new Js(-1,1,1,-1,0,1);class Rf extends on{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}}const Cf=new Rf;class ea{constructor(e){this._mesh=new St(Cf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Pf extends Pi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ji.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ea(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class bo extends Pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Lf extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Df{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pf(Fr),this.copyPass.material.blending=0,this.timer=new Tc}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bo!==void 0&&(a instanceof bo?n=!0:a instanceof Lf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class If extends Pi{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Ff={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bi extends Pi{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(s,a,{type:1016,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Gt(s,a,{type:1016,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Gt(s,a,{type:1016,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}const o=Ff;this.highPassUniforms=Ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ne(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ji.clone(Fr.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new Xo,this._fsQuad=new ea(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ne(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=bi.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bi.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Xt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}bi.BlurDirectionX=new Ne(1,0);bi.BlurDirectionY=new Ne(0,1);const Rr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Nf extends Pi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ji.clone(Rr.uniforms),this.material=new Jo({name:Rr.name,uniforms:this.uniforms,vertexShader:Rr.vertexShader,fragmentShader:Rr.fragmentShader}),this._fsQuad=new ea(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Uf={"yjj-1":[[[91,89,86,83,80,77,73,70,68,65,64,62,61,61,62,62,64,66,69,71,75,78,82,85,88,91,93,94,95,96,96,96,95,94,93,92,91,91,90,90,90,90,90,91,92,93,94,95,96,96,96,96,95,94,92,90,87,84,81,78,75,72,69,66,64,63,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,71,70,69,67,66,64,62,60,59,57,55,54,53,53,52,52,52,52,51,51,51,51,51,51,51,51,51,51,52,52,52,52,53,53,54,55,57,59,61,63,66,69,72,74,77,79,81,84,85,87,89,91,92,93,95,96,97,97,98,98,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,64,62,61,61,62,62,64,66,69,71,75,78,82,85,88,91,93,94,95,96,96,96,95,94,93,92,91,91,90,90,90,90,90,91,92,93,94,95,96,96,96,96,95,94,92,90,87,84,81,78,75,72,69,66,64,63,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,71,70,69,67,66,64,62,60,59,57,55,54,53,53,52,52,52,52,51,51,51,51,51,51,51,51,51,51,52,52,52,52,53,53,54,55,57,59,61,63,66,69,72,74,77,79,81,84,85,87,89,91,92,93,95,96,97,97,98,98,99,99,99,99,98,97,96,95,93]],[[91,89,86,83,80,77,73,70,68,65,64,62,61,61,62,62,64,66,69,71,75,78,82,85,88,91,93,94,95,96,96,96,95,94,93,92,91,91,90,90,90,90,90,91,92,93,94,95,96,96,96,96,95,94,92,90,87,84,81,78,75,72,69,66,64,63,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,71,70,69,68,66,65,63,61,59,58,56,55,54,54,53,53,53,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,53,54,55,56,57,59,61,64,66,69,72,75,77,79,82,84,85,87,89,91,92,93,95,96,97,97,98,98,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,64,62,61,61,62,62,64,66,69,71,75,78,82,85,88,91,93,94,95,96,96,96,95,94,93,92,91,91,90,90,90,90,90,91,92,93,94,95,96,96,96,96,95,94,92,90,87,84,81,78,75,72,69,66,64,63,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,71,70,69,68,66,65,63,61,59,58,56,55,54,54,53,53,53,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,53,54,55,56,57,59,61,64,66,69,72,75,77,79,82,84,85,87,89,91,92,93,95,96,97,97,98,98,99,99,99,99,98,97,96,95,93]]],"yjj-2":[[[88,87,85,83,80,78,75,72,69,66,64,63,62,61,62,63,64,66,69,71,75,78,81,84,87,89,90,91,90,89,88,85,83,79,76,72,68,65,62,59,57,56,55,55,55,56,57,59,62,65,68,71,74,77,80,83,85,87,88,89,90,90,90,90,89,88,86,85,83,81,79,78,75,73,71,69,67,65,63,62,60,59,58,57,57,56,56,56,56,56,56,57,57,57,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,60,60,60,61,61,62,63,64,65,66,67,69,71,73,75,77,79,81,84,85,87,88,88],[88,87,85,83,80,78,75,72,69,66,64,63,62,61,62,63,64,66,69,71,75,78,81,84,87,89,90,91,90,89,88,85,83,79,76,72,68,65,62,59,57,56,55,55,55,56,57,59,62,65,68,71,74,77,80,83,85,87,88,89,90,90,90,90,89,88,86,85,83,81,79,78,75,73,71,69,67,65,63,62,60,59,58,57,57,56,56,56,56,56,56,57,57,57,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,60,60,60,61,61,62,63,64,65,66,67,69,71,73,75,77,79,81,84,85,87,88,88]],[[88,87,85,83,80,78,75,72,69,66,64,63,62,61,62,63,64,66,69,71,75,78,81,84,87,89,90,91,91,90,88,86,83,79,76,72,69,66,63,60,58,57,56,56,56,57,58,60,62,65,68,71,74,77,80,83,85,87,88,89,90,90,90,90,89,88,86,85,83,81,79,78,75,73,71,69,67,65,63,62,60,59,58,57,57,56,56,56,56,56,56,57,57,57,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,60,60,60,61,61,62,63,64,65,66,67,69,71,73,75,77,79,81,84,85,87,88,88],[88,87,85,83,80,78,75,72,69,66,64,63,62,61,62,63,64,66,69,71,75,78,81,84,87,89,90,91,91,90,88,86,83,79,76,72,69,66,63,60,58,57,56,56,56,57,58,60,62,65,68,71,74,77,80,83,85,87,88,89,90,90,90,90,89,88,86,85,83,81,79,78,75,73,71,69,67,65,63,62,60,59,58,57,57,56,56,56,56,56,56,57,57,57,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,60,60,60,61,61,62,63,64,65,66,67,69,71,73,75,77,79,81,84,85,87,88,88]]],"yjj-3":[[[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,59,60,60,61,62,62,63,64,65,65,66,66,66,66,66,65,65,64,63,63,62,61,61,60,60,60,59,59,59,59,59,58,58,57,55,53,50,47,43,38,33,28,23,18,14,11,9,10,12,15,20,25,30,36,42,47,52,57,61,64,67,69,70,70,70,69,68,66,64,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,56,56,57,57,58,59,59,60,61,62,63,64,65,65,66,67,68,69,70,71,72,74,75,77,78,80,82,84,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,59,60,60,61,62,62,63,64,65,65,66,66,66,66,66,65,65,64,63,63,62,61,61,60,60,60,59,59,59,59,59,58,58,57,55,53,50,47,43,38,33,28,23,18,14,11,9,10,12,15,20,25,30,36,42,47,52,57,61,64,67,69,70,70,70,69,68,66,64,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,56,56,57,57,58,59,59,60,61,62,63,64,65,65,66,67,68,69,70,71,72,74,75,77,78,80,82,84,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93]],[[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,59,60,60,61,62,62,63,64,65,65,66,66,66,66,66,65,65,64,63,63,62,61,61,60,60,60,59,59,59,59,59,58,58,57,55,53,51,48,44,39,34,29,24,19,15,12,11,11,13,17,21,26,32,37,43,48,53,58,62,65,68,70,70,71,70,69,68,66,65,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,56,56,57,57,58,59,59,60,61,62,63,64,65,65,66,67,68,69,70,71,72,74,75,77,78,80,82,84,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,59,60,60,61,62,62,63,64,65,65,66,66,66,66,66,65,65,64,63,63,62,61,61,60,60,60,59,59,59,59,59,58,58,57,55,53,51,48,44,39,34,29,24,19,15,12,11,11,13,17,21,26,32,37,43,48,53,58,62,65,68,70,70,71,70,69,68,66,65,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,56,56,57,57,58,59,59,60,61,62,63,64,65,65,66,67,68,69,70,71,72,74,75,77,78,80,82,84,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93]]],"yjj-4":[[[88,86,83,80,77,74,71,69,66,64,63,61,60,59,59,59,59,59,59,59,59,59,59,59,58,58,57,57,56,56,56,56,56,57,58,58,59,60,61,62,63,65,66,68,71,73,76,79,83,87,90,94,98,101,103,106,107,108,107,106,104,101,97,93,88,83,77,72,67,62,57,53,49,46,43,40,37,35,33,31,29,27,26,24,23,22,21,20,20,19,19,19,18,18,18,18,18,18,18,19,19,19,20,20,21,22,23,25,27,29,32,35,38,41,44,48,51,55,58,62,66,69,73,77,80,84,87,91,94,97,99,102,104,106,107,108,109,110,110,110,110,110,109,109,108,107,106,105,104,102,101,99,98,96,95,94,93,92,91,91,90,90,89,89,89,89,88,88,88,88,88,88,88,88,88,88,88,89,89,90,90,91,92,92,93,94,94,94,94,93,92,90],[92,89,86,83,80,77,74,71,68,65,63,62,60,60,59,59,59,59,59,59,59,59,59,59,59,58,58,59,59,60,60,62,63,64,66,67,68,69,70,71,72,72,72,72,71,69,67,63,59,55,50,44,39,33,28,23,19,15,11,8,5,3,0,-2,-4,-6,-7,-9,-10,-11,-11,-11,-11,-11,-11,-11,-10,-9,-8,-6,-4,-2,2,5,9,13,16,20,24,28,32,36,41,44,48,51,53,55,57,58,58,59,59,59,59,59,58,58,57,57,56,55,55,54,53,53,52,52,51,51,50,50,50,50,50,50,50,50,51,51,51,51,51,52,52,52,52,52,52,52,53,53,53,53,54,54,55,56,57,58,60,61,63,65,67,68,70,72,73,75,76,78,79,80,81,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,98,99,99,99,99,99,99,98,98,97,95,94]],[[88,86,83,80,77,74,71,69,66,64,63,61,60,59,59,59,59,59,59,59,59,59,59,59,59,58,58,57,57,57,57,57,57,58,58,59,60,60,61,62,63,65,66,68,71,73,76,79,83,87,90,94,98,101,103,106,107,107,107,106,104,101,97,93,88,83,78,73,68,63,59,55,51,48,45,42,39,37,35,33,31,29,28,26,25,24,23,23,22,22,21,21,21,21,21,21,21,21,21,21,22,22,22,23,24,25,26,28,30,32,35,38,41,44,48,51,55,58,62,66,69,73,77,80,84,87,91,94,97,100,103,105,107,109,111,112,113,113,113,114,113,113,113,112,111,111,109,108,107,106,104,103,101,100,99,97,96,95,95,94,93,93,93,92,92,92,92,92,91,91,91,91,91,91,91,91,91,92,92,92,93,93,94,94,94,95,95,95,94,93,92,90],[92,89,86,83,80,77,74,71,68,65,63,62,60,60,59,59,59,59,59,59,59,59,59,59,59,59,59,59,60,60,61,62,63,65,66,67,69,70,71,71,72,72,72,72,71,69,67,64,60,56,51,45,40,35,30,25,21,17,13,10,7,5,2,0,-2,-4,-6,-7,-8,-9,-9,-10,-10,-9,-9,-8,-8,-7,-6,-4,-2,0,3,6,9,13,16,20,24,29,33,37,42,45,49,52,54,56,57,58,59,59,60,60,60,60,59,59,59,58,58,57,57,56,55,55,54,54,53,53,53,52,52,52,52,52,52,53,53,53,53,54,54,54,54,54,54,54,55,55,55,55,55,55,56,56,57,58,59,60,61,63,64,66,68,69,71,72,74,75,77,78,79,80,81,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,98,99,99,99,99,99,99,98,98,97,95,94]]],"yjj-5":[[[91,89,86,83,80,77,73,70,68,65,63,62,61,61,61,61,62,63,65,67,69,71,73,75,77,78,80,80,81,80,80,79,78,77,75,74,72,71,69,67,66,64,63,62,61,60,60,60,60,60,60,61,62,63,64,65,66,67,68,69,70,71,72,72,72,71,71,69,67,65,62,59,55,51,48,44,41,38,36,33,31,28,25,22,18,14,10,5,0,-5,-10,-15,-19,-23,-26,-28,-30,-32,-33,-34,-34,-35,-35,-35,-36,-36,-36,-36,-35,-35,-35,-35,-34,-34,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-29,-29,-28,-26,-23,-19,-12,-2,10,24,38,52,64,72,79,83,85,86,86,86,86,85,85,84,83,83,83,82,82,82,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,82,82,82,82,81,80,78,76,72,68,63,57,49,39,29,17,5,-6,-15,-22,-27,-31,-33,-35,-35,-36,-36,-36,-36,-36,-36,-36,-36,-35,-35,-35,-34,-34,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-29,-28,-27,-24,-20,-14,-5,6,20,34,48,61,70,77,82,84,86,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,83,83,83,82,82,80,78,76,72,69,64,60,55,51,47,45,43,42,41,42,42,43,44,45,46,46,47,48,49,51,52,54,56,58,60,62,64,66,68,71,73,75,77,79,81,83,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,63,62,61,60,60,61,61,62,64,65,67,69,71,72,74,75,76,76,76,76,76,76,75,74,73,72,71,70,69,68,67,65,64,63,63,62,62,61,61,62,62,63,64,65,66,67,68,69,70,70,71,71,71,70,69,68,66,63,60,56,52,47,42,38,33,29,25,22,19,16,14,12,10,8,6,5,3,1,-1,-3,-4,-6,-8,-9,-10,-12,-13,-14,-14,-15,-15,-16,-16,-16,-16,-16,-16,-16,-16,-17,-17,-17,-17,-17,-18,-18,-19,-19,-20,-21,-22,-23,-25,-26,-27,-29,-30,-31,-33,-34,-34,-35,-35,-34,-33,-32,-30,-28,-25,-23,-20,-17,-15,-13,-11,-9,-8,-7,-7,-7,-7,-7,-7,-8,-8,-9,-9,-10,-10,-10,-10,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-12,-12,-12,-13,-13,-14,-15,-16,-17,-18,-19,-20,-21,-22,-23,-24,-25,-26,-26,-27,-27,-27,-27,-26,-26,-25,-24,-23,-22,-21,-20,-19,-18,-18,-17,-17,-17,-17,-17,-17,-17,-17,-17,-17,-18,-18,-19,-20,-21,-22,-23,-24,-25,-27,-28,-30,-31,-32,-33,-34,-35,-35,-35,-34,-32,-31,-29,-26,-24,-21,-18,-16,-13,-11,-10,-8,-7,-7,-7,-7,-7,-7,-8,-8,-9,-9,-9,-10,-10,-10,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-12,-12,-12,-13,-13,-14,-15,-15,-16,-17,-18,-19,-20,-20,-21,-21,-20,-18,-16,-13,-9,-4,2,8,15,21,27,32,37,41,44,46,48,50,52,53,55,56,58,59,61,63,65,67,69,71,73,75,77,79,81,83,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93]],[[91,89,86,83,80,77,73,70,68,65,63,62,61,61,61,61,62,64,65,67,70,72,74,76,78,80,81,82,82,82,81,80,79,78,77,75,73,72,70,68,67,65,64,63,62,61,60,60,60,60,61,61,62,63,64,65,67,68,69,70,71,72,72,73,73,72,72,70,68,66,63,60,56,53,49,46,43,40,37,34,32,29,26,23,20,16,11,6,1,-4,-9,-14,-18,-22,-25,-27,-29,-31,-32,-33,-33,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-33,-33,-33,-32,-31,-31,-31,-30,-30,-30,-30,-30,-29,-29,-28,-26,-23,-19,-12,-2,10,24,38,52,64,72,79,83,85,86,86,86,86,85,85,84,83,83,83,82,82,82,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,82,82,82,82,81,80,78,76,73,69,64,58,50,41,30,18,6,-5,-14,-21,-26,-30,-32,-33,-34,-35,-35,-35,-35,-35,-35,-35,-34,-34,-34,-34,-33,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-29,-29,-28,-27,-24,-20,-14,-5,6,20,34,48,61,70,77,82,84,86,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,82,82,82,82,83,83,83,83,82,81,79,76,73,69,65,61,56,52,48,46,44,43,42,42,43,44,44,45,46,47,47,48,49,51,52,54,56,58,60,62,64,66,68,71,73,75,77,79,81,83,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,63,62,61,60,60,61,61,63,64,66,67,69,71,73,74,75,76,77,77,77,77,76,75,75,74,73,72,70,69,68,67,66,65,64,63,62,62,62,62,62,62,63,64,65,66,67,68,69,70,71,71,71,71,71,70,68,66,64,61,57,53,48,44,39,35,30,27,23,20,18,16,13,11,10,8,6,4,2,0,-1,-3,-5,-6,-8,-9,-10,-12,-12,-13,-14,-14,-15,-15,-15,-15,-15,-15,-15,-15,-15,-15,-16,-16,-16,-16,-17,-17,-18,-19,-20,-21,-22,-23,-25,-26,-27,-29,-30,-31,-32,-33,-33,-33,-32,-31,-30,-28,-26,-23,-21,-18,-15,-13,-11,-9,-7,-6,-5,-5,-5,-5,-5,-5,-6,-6,-7,-7,-8,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-10,-11,-11,-12,-13,-14,-15,-16,-17,-18,-19,-20,-22,-23,-24,-24,-25,-26,-26,-26,-26,-25,-25,-24,-23,-22,-21,-20,-19,-18,-17,-17,-16,-16,-16,-15,-15,-15,-15,-16,-16,-16,-17,-17,-18,-18,-19,-20,-22,-23,-24,-26,-27,-28,-30,-31,-32,-33,-33,-33,-33,-32,-31,-29,-27,-24,-22,-19,-16,-14,-11,-9,-8,-7,-6,-5,-5,-5,-5,-5,-6,-6,-7,-7,-7,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-11,-11,-12,-13,-14,-15,-16,-17,-17,-18,-19,-19,-19,-19,-17,-15,-12,-8,-3,3,9,15,22,28,33,37,41,44,46,48,50,52,53,55,56,58,59,61,63,65,67,69,71,73,75,77,79,81,83,85,87,89,91,92,94,95,96,97,98,98,99,99,99,99,99,98,97,96,95,93]]],"yjj-6":[[[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,55,53,52,50,49,47,45,43,41,39,38,38,37,37,38,39,41,43,45,48,50,52,54,55,56,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,58,57,57,57,57,57,58,58,59,59,60,61,62,63,64,65,67,68,69,70,71,72,73,73,74,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,76,76,76,76,76,76,76,75,75,75,74,74,73,72,72,71,70,70,69,69,68,68,68,68,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,68,68,68,69,69,70,70,71,71,72,72,72,73,73,73,73,73,73,73,73,72,72,72,71,71,71,70,70,70,71,71,71,70,70,69,69,68,67,66,64,63,63,62,62,61,62,62,63,64,65,66,67,69,70,72,74,76,78,80,82,84,86,87,88,88],[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,55,53,52,50,49,47,45,43,41,39,38,38,37,37,38,39,41,43,45,48,50,52,54,55,56,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,58,57,57,57,57,57,58,58,59,59,60,61,62,63,64,65,67,68,69,70,71,72,73,73,74,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,76,76,76,76,76,76,76,75,75,75,74,74,73,72,72,71,70,70,69,69,68,68,68,68,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,68,68,68,69,69,70,70,71,71,72,72,72,73,73,73,73,73,73,73,73,72,72,72,71,71,71,70,70,70,71,71,71,70,70,69,69,68,67,66,64,63,63,62,62,61,62,62,63,64,65,66,67,69,70,72,74,76,78,80,82,84,86,87,88,88]],[[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,55,53,52,50,49,47,45,43,41,39,38,38,37,37,38,39,41,43,45,48,50,52,54,55,56,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,58,57,57,57,57,57,58,58,59,59,60,61,62,63,64,65,67,68,69,70,71,72,73,73,74,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,74,74,73,73,72,71,71,70,69,69,68,68,67,67,66,66,66,66,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,67,67,67,68,68,68,69,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,68,67,66,64,63,63,62,62,61,62,62,63,64,65,66,67,69,70,72,74,76,78,80,82,84,86,87,88,88],[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,55,53,52,50,49,47,45,43,41,39,38,38,37,37,38,39,41,43,45,48,50,52,54,55,56,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,58,57,57,57,57,57,58,58,59,59,60,61,62,63,64,65,67,68,69,70,71,72,73,73,74,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,74,74,73,73,72,71,71,70,69,69,68,68,67,67,66,66,66,66,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,67,67,67,68,68,68,69,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,68,67,66,64,63,63,62,62,61,62,62,63,64,65,66,67,69,70,72,74,76,78,80,82,84,86,87,88,88]]],"yjj-7":[[[88,87,85,83,80,77,74,71,69,66,64,62,61,61,61,61,62,63,65,67,69,71,74,77,80,83,86,89,92,95,98,101,104,107,110,113,115,118,119,121,121,122,122,121,121,121,120,120,120,120,120,120,120,120,120,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,120,120,120,120,120,119,119,119,119,119,119,118,117,115,113,110,107,103,99,95,90,87,83,80,78,76,74,72,71,69,68,67,65,64,63,62,62,61,61,61,61,62,63,63,64,65,67,68,70,71,73,75,77,80,82,84,86,87,88,88],[88,87,85,83,80,77,74,71,68,66,64,62,60,59,57,56,55,53,51,49,47,44,41,38,34,31,29,27,25,25,25,25,27,29,32,35,38,41,44,47,50,53,55,57,59,61,62,64,66,68,71,73,76,78,81,83,85,87,88,89,90,91,91,91,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,94,94,94,94,95,95,96,96,97,98,98,99,100,101,102,102,103,103,104,104,104,104,105,105,105,105,105,105,105,105,105,105,105,105,104,104,104,104,103,103,102,101,101,100,99,98,97,96,95,93,92,90,88,86,83,81,78,75,72,69,66,64,62,60,59,58,57,57,58,58,59,60,60,61,61,62,61,61,61,61,61,61,61,61,62,63,64,65,67,69,71,73,75,77,79,82,84,85,87,88,88]],[[88,87,85,83,80,77,74,71,69,66,64,62,61,61,61,61,62,63,65,67,69,71,74,77,80,83,86,89,92,95,98,101,104,107,110,113,115,118,119,121,121,122,122,121,121,121,120,120,120,120,120,120,120,120,120,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,120,120,120,120,120,119,119,119,119,119,119,118,117,115,113,110,107,103,99,95,91,87,84,81,78,76,74,73,71,70,68,67,65,64,63,62,62,61,61,61,61,62,63,63,64,65,67,68,70,71,73,75,77,80,82,84,86,87,88,88],[88,87,85,83,80,77,74,71,68,66,64,62,60,59,57,56,55,53,51,49,47,44,41,38,34,31,29,27,25,25,25,25,27,29,32,35,38,41,44,47,50,53,55,56,58,59,61,62,63,65,66,67,69,70,72,73,74,75,76,77,77,77,78,78,78,78,78,78,78,79,79,79,79,79,80,80,80,80,80,81,81,81,81,81,81,81,82,82,82,82,82,82,82,82,82,82,82,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,82,82,82,82,82,82,82,82,82,82,81,81,81,81,81,80,80,80,80,79,79,79,79,79,78,78,78,78,78,78,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,78,78,78,78,78,77,77,77,77,76,76,75,74,73,72,71,69,67,66,64,62,61,59,58,57,57,57,57,57,58,59,60,60,61,61,62,61,61,61,61,61,61,61,61,62,63,64,65,67,69,71,73,75,77,79,82,84,85,87,88,88]]],"yjj-8":[[[91,89,86,83,80,77,73,70,68,65,63,61,60,59,58,58,57,57,57,56,55,54,52,50,47,44,40,36,32,28,24,21,18,15,13,10,8,6,3,1,-2,-5,-7,-10,-12,-13,-15,-15,-15,-14,-12,-9,-5,0,6,12,19,27,34,41,48,54,61,66,71,76,80,84,87,90,93,95,97,99,100,102,103,103,104,105,105,105,105,105,105,105,104,103,101,99,96,92,88,83,77,71,64,57,50,42,35,28,21,14,8,2,-2,-6,-8,-9,-8,-6,-3,1,7,13,20,28,35,42,49,55,61,67,72,76,81,84,88,91,93,96,98,99,101,102,103,104,104,105,105,105,105,105,105,105,104,104,102,101,98,95,91,87,81,75,69,62,55,48,40,33,26,19,12,6,1,-3,-6,-8,-9,-8,-5,-2,3,9,16,23,30,37,44,51,57,63,68,73,78,82,85,89,91,94,96,98,100,101,103,104,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,106,105,103,101,98,95,91,87,81,76,70,64,57,51,45,39,32,26,20,15,9,5,1,-2,-3,-3,-2,1,5,10,15,20,25,30,35,39,43,46,50,53,56,59,62,66,69,72,76,79,82,85,88,90,92,94,95,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,63,61,60,59,59,58,58,57,57,56,55,54,53,50,47,44,40,36,32,28,24,21,18,15,12,10,8,5,3,0,-3,-5,-8,-10,-12,-14,-15,-15,-15,-14,-12,-9,-5,0,6,12,19,27,34,41,48,54,61,66,71,76,80,84,87,90,93,95,97,99,100,102,103,103,104,105,105,105,105,105,105,105,104,103,101,99,96,92,88,83,77,71,64,57,50,42,35,28,21,14,8,2,-2,-6,-8,-9,-8,-6,-3,1,7,13,20,28,35,42,49,55,61,67,72,76,81,84,88,91,93,96,98,99,101,102,103,104,104,105,105,105,105,105,105,105,104,104,102,101,98,95,91,87,81,75,69,62,55,48,40,33,26,19,12,6,1,-3,-6,-8,-9,-8,-5,-2,3,9,16,23,30,37,44,51,57,63,68,73,78,82,85,89,91,94,96,98,100,101,103,104,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,106,105,103,101,98,95,91,87,81,76,70,64,57,51,45,39,32,26,20,15,9,5,1,-2,-3,-3,-2,1,5,10,15,20,25,30,35,39,43,46,50,53,56,59,62,66,69,72,76,79,82,85,88,90,92,94,95,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93]],[[91,89,86,83,80,77,73,70,68,65,63,61,60,59,58,58,58,57,57,56,55,54,53,51,48,45,41,37,33,29,26,22,19,16,14,12,9,7,4,2,-1,-4,-6,-9,-11,-13,-14,-14,-14,-13,-11,-8,-4,1,7,13,20,27,34,41,48,55,61,66,71,76,80,84,87,90,93,95,97,99,100,102,103,103,104,105,105,105,105,105,105,105,104,103,101,99,96,92,88,83,77,71,64,57,50,43,35,28,21,15,9,3,-1,-5,-7,-8,-8,-6,-2,2,8,14,21,28,35,42,49,55,61,67,72,76,81,84,88,91,93,96,98,99,101,102,103,104,104,105,105,105,105,105,105,105,104,104,102,101,98,95,91,87,81,75,69,62,55,48,41,33,26,19,13,7,2,-3,-6,-8,-8,-7,-5,-1,4,10,16,23,30,37,44,51,57,63,68,73,78,82,85,89,91,94,96,98,100,101,103,104,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,106,105,103,101,98,95,91,87,81,76,70,64,57,51,45,39,33,27,21,15,10,5,2,-1,-2,-2,-1,2,6,10,15,21,26,31,35,39,43,46,50,53,56,59,62,66,69,72,76,79,82,85,88,90,92,94,95,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93],[91,89,86,83,80,77,73,70,68,65,63,61,60,59,59,58,58,58,57,57,56,55,53,51,48,45,41,37,33,29,25,22,19,16,13,11,9,6,4,1,-2,-4,-7,-9,-11,-13,-14,-14,-14,-13,-11,-8,-4,1,7,13,20,27,34,41,48,55,61,66,71,76,80,84,87,90,93,95,97,99,100,102,103,103,104,105,105,105,105,105,105,105,104,103,101,99,96,92,88,83,77,71,64,57,50,43,35,28,21,15,9,3,-1,-5,-7,-8,-8,-6,-2,2,8,14,21,28,35,42,49,55,61,67,72,76,81,84,88,91,93,96,98,99,101,102,103,104,104,105,105,105,105,105,105,105,104,104,102,101,98,95,91,87,81,75,69,62,55,48,41,33,26,19,13,7,2,-3,-6,-8,-8,-7,-5,-1,4,10,16,23,30,37,44,51,57,63,68,73,78,82,85,89,91,94,96,98,100,101,103,104,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,106,105,103,101,98,95,91,87,81,76,70,64,57,51,45,39,33,27,21,15,10,5,2,-1,-2,-2,-1,2,6,10,15,21,26,31,35,39,43,46,50,53,56,59,62,66,69,72,76,79,82,85,88,90,92,94,95,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93]]],"yjj-9":[[[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,58,58,57,56,55,53,51,47,44,41,37,34,32,30,28,27,27,27,27,28,29,29,30,32,33,36,38,41,44,46,49,51,52,53,53,53,52,51,51,50,49,48,47,47,46,46,46,45,45,45,45,45,45,45,45,45,45,45,45,45,44,44,44,44,44,44,44,45,45,45,45,46,46,47,48,48,49,50,51,51,52,53,54,55,55,56,57,58,58,59,60,61,61,62,62,63,63,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,66,66,65,65,65,65,64,64,63,62,62,61,60,59,58,57,56,55,54,54,53,52,51,50,49,49,48,48,47,47,46,46,46,46,46,46,46,46,47,48,48,49,50,51,52,52,52,52,51,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,56,58,60,63,65,67,70,72,75,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94],[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,58,58,57,56,55,53,51,47,44,41,37,34,32,30,28,27,27,27,27,28,29,29,30,32,33,36,38,41,44,46,49,51,52,53,53,53,52,51,51,50,49,48,47,47,46,46,46,45,45,45,45,45,45,45,46,46,47,48,49,51,52,54,56,57,59,60,61,61,61,60,59,58,56,54,52,50,48,46,44,43,41,41,41,41,43,45,48,51,54,57,59,62,63,64,65,65,65,65,65,65,65,65,65,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,63,62,62,61,60,58,57,56,54,53,52,51,50,49,48,48,48,48,48,48,48,48,48,48,48,48,47,47,47,46,46,46,46,47,47,48,49,49,50,51,52,52,52,52,51,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,56,58,60,63,65,67,70,72,75,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94]],[[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,58,58,58,57,56,54,51,49,45,42,39,36,33,31,30,29,28,28,28,29,29,30,31,32,34,36,38,41,44,47,49,51,53,54,54,54,54,53,52,51,51,50,49,48,48,47,47,46,46,46,46,46,46,46,46,46,46,46,45,45,45,45,45,45,45,45,45,46,46,46,46,47,47,48,49,49,50,51,52,53,54,54,55,56,57,58,59,60,60,61,62,63,63,64,65,65,66,66,67,67,67,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,67,67,66,65,65,64,63,62,61,60,59,58,57,56,55,54,53,52,51,51,50,49,49,48,48,47,47,47,46,46,47,47,47,48,48,49,50,51,51,52,52,52,52,52,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,56,58,60,63,65,67,70,72,75,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94],[91,89,86,83,80,77,73,70,68,65,63,62,60,60,59,59,58,58,58,57,56,54,51,49,45,42,39,36,33,31,30,29,28,28,28,29,29,30,31,32,34,36,38,41,44,47,49,51,53,54,54,54,54,53,52,51,51,50,49,48,48,47,47,47,46,46,46,46,46,46,47,47,48,49,50,52,53,55,57,58,60,61,62,62,62,62,61,60,58,57,55,53,51,49,47,45,44,43,42,43,44,46,49,51,54,57,60,62,63,64,65,65,65,65,65,65,65,65,65,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,63,62,62,61,60,58,57,56,54,53,52,51,50,49,48,48,48,48,48,48,48,48,48,48,48,48,48,48,47,47,47,47,47,47,48,48,49,50,51,51,52,52,52,52,52,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,56,58,60,63,65,67,70,72,75,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94]]],"yjj-10":[[[91,89,86,83,80,77,73,70,68,65,64,62,61,61,61,62,64,66,68,71,74,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,82,81,80,78,77,75,73,71,68,65,62,59,57,56,55,55,56,58,60,62,64,66,67,68,69,69,69,69,68,67,67,66,65,65,64,64,64,63,64,64,64,65,65,66,66,66,66,65,65,63,61,59,57,55,53,51,49,47,46,45,44,44,44,44,44,45,45,46,46,47,48,48,49,50,50,51,51,51,51,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,54,55,56,57,59,60,62,64,67,69,71,73,74,76,76,76,76,75,73,70,67,63,59,55,50,46,42,39,36,34,32,32,32,33,35,38,40,44,47,51,55,59,63,67,70,74,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94],[91,89,86,83,80,77,73,70,68,65,64,62,61,61,61,62,64,66,68,71,74,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,82,81,80,78,77,75,73,71,68,65,62,59,57,56,55,55,56,58,60,62,64,66,67,68,69,69,69,69,68,67,67,66,65,65,64,64,63,63,63,64,64,65,65,66,66,66,66,66,65,63,62,60,57,55,53,51,49,47,46,45,44,44,44,44,44,44,45,45,46,46,47,48,48,49,49,50,50,50,50,50,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,52,52,53,54,55,56,58,60,62,64,66,68,71,72,74,75,76,76,76,75,73,70,67,63,59,55,50,46,42,39,36,34,32,32,32,33,35,38,40,44,47,51,55,59,63,67,70,74,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94]],[[91,89,86,83,80,77,73,70,68,65,64,62,61,61,61,62,64,66,68,71,74,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,82,81,80,78,77,75,73,71,68,66,63,60,58,57,56,56,57,59,61,63,65,66,68,69,69,69,69,69,68,67,67,66,65,65,64,64,64,63,64,64,64,65,65,66,66,66,66,65,64,63,61,59,57,55,53,51,49,48,47,46,45,45,45,45,45,46,46,47,47,48,49,49,50,51,51,51,52,52,52,52,52,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,54,54,55,56,57,59,61,62,64,67,69,71,73,74,75,76,76,76,75,73,70,67,63,59,55,50,46,42,39,36,34,32,32,32,33,35,38,40,44,47,51,55,59,63,67,70,74,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94],[91,89,86,83,80,77,73,70,68,65,64,62,61,61,61,62,64,66,68,71,74,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,82,81,80,78,77,75,73,71,68,66,63,60,58,57,56,56,57,59,61,63,65,66,68,69,69,69,69,69,68,67,67,66,65,65,64,64,63,63,63,64,64,65,65,66,66,66,66,66,65,63,62,60,57,55,53,51,49,48,47,46,46,45,45,45,45,46,46,47,47,48,48,49,49,50,50,51,51,51,51,51,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,54,54,55,57,58,60,62,64,66,68,70,72,74,75,76,76,76,74,73,70,67,63,59,55,50,46,42,39,36,34,32,32,32,33,35,38,40,44,47,51,55,59,63,67,70,74,77,80,83,85,88,90,92,94,95,96,97,98,98,98,97,97,95,94]]],"yjj-11":[[[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,56,55,54,54,53,52,52,51,51,51,51,52,52,53,54,55,56,57,58,59,59,59,60,60,60,60,60,60,60,59,59,59,58,58,57,57,57,57,57,58,59,61,62,64,66,67,69,70,71,73,73,74,74,75,75,75,75,75,76,76,76,76,77,77,78,78,79,79,80,80,80,81,81,81,82,82,82,82,82,82,82,82,83,83,83,83,84,85,86,87,88,90,92,94,96,99,101,103,106,108,109,111,112,113,114,114,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,114,113,112,111,110,108,106,104,102,99,97,94,92,90,88,87,85,84,83,83,82,82,82,81,81,81,81,80,80,80,80,79,79,79,78,78,78,77,77,76,76,76,76,75,75,75,75,75,75,75,75,75,76,76,76,77,77,77,77,77,77,76,76,75,75,74,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,69,71,73,75,77,80,82,84,86,87,88,88],[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,56,55,54,54,53,52,52,51,51,51,51,52,52,53,54,55,56,57,58,59,59,59,60,60,60,60,60,60,60,59,59,59,58,58,57,57,57,57,57,58,59,61,62,64,66,67,69,70,71,73,73,74,74,75,75,75,75,75,76,76,76,76,77,77,78,78,79,79,80,80,80,81,81,81,82,82,82,82,82,82,82,82,83,83,83,83,84,85,86,87,88,90,92,94,96,99,101,103,106,108,109,111,112,113,114,114,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,114,113,112,111,110,108,106,104,102,99,97,94,92,90,88,87,85,84,83,83,82,82,82,81,81,81,81,80,80,80,80,79,79,79,78,78,78,77,77,76,76,76,76,75,75,75,75,75,75,75,75,75,76,76,76,77,77,77,77,77,77,76,76,75,75,74,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,69,71,73,75,77,80,82,84,86,87,88,88]],[[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,56,55,54,54,53,52,52,51,51,51,51,52,53,53,55,56,57,58,59,59,60,60,60,61,61,61,61,61,60,60,60,59,59,58,57,57,56,56,56,56,57,58,58,60,61,62,63,64,64,65,65,66,66,66,67,67,67,67,67,67,68,68,69,69,70,70,71,71,72,72,73,73,74,74,74,75,75,75,75,75,75,75,75,76,76,76,77,78,79,80,81,83,85,87,89,91,94,96,98,100,102,103,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,106,105,105,103,102,100,98,96,94,92,89,87,85,83,81,80,78,77,76,76,75,75,74,74,74,74,73,73,73,72,72,72,71,71,70,70,70,69,69,68,68,68,67,67,67,67,67,67,68,68,69,70,70,71,73,74,74,75,76,76,76,76,76,75,74,74,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,69,71,73,75,77,80,82,84,86,87,88,88],[88,87,85,83,80,77,74,71,68,66,64,62,60,59,58,57,56,56,55,54,54,53,52,52,51,51,51,51,52,53,53,55,56,57,58,59,59,60,60,60,61,61,61,61,61,60,60,60,59,59,58,57,57,56,56,56,56,57,58,58,60,61,62,63,64,64,65,65,66,66,66,67,67,67,67,67,67,68,68,69,69,70,70,71,71,72,72,73,73,74,74,74,75,75,75,75,75,75,75,75,76,76,76,77,78,79,80,81,83,85,87,89,91,94,96,98,100,102,103,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,106,105,105,103,102,100,98,96,94,92,89,87,85,83,81,80,78,77,76,76,75,75,74,74,74,74,73,73,73,72,72,72,71,71,70,70,70,69,69,68,68,68,67,67,67,67,67,67,68,68,69,70,70,71,73,74,74,75,76,76,76,76,76,75,74,74,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,69,71,73,75,77,80,82,84,86,87,88,88]]],"yjj-12":[[[90,88,86,83,80,77,74,71,68,66,63,62,60,59,58,57,56,56,55,54,54,53,53,52,52,51,52,52,52,53,54,55,56,57,58,59,60,60,60,60,60,60,59,59,59,59,59,59,59,59,60,60,61,61,62,62,63,64,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,67,67,67,67,67,68,68,68,68,68,69,69,69,70,70,71,71,72,73,74,75,75,76,77,77,77,77,77,76,76,75,75,74,73,73,73,72,72,72,72,72,72,72,72,72,72,72,72,72,73,73,73,74,74,74,74,73,73,72,70,69,67,65,63,61,59,58,56,55,55,54,54,53,53,53,54,54,54,55,56,57,59,61,63,65,67,69,71,73,74,75,75,75,75,74,74,73,72,72,71,70,69,69,68,67,67,66,65,65,64,64,63,63,62,62,61,61,61,61,61,61,61,61,61,61,61,61,61,61,61,62,62,63,63,64,65,66,67,67,68,69,69,70,70,71,71,71,71,72,72,72,72,72,73,73,74,74,75,75,76,77,77,77,77,77,77,76,76,75,74,73,72,71,70,70,69,69,68,68,68,68,68,68,67,67,67,67,67,67,67,67,66,66,67,67,67,67,68,69,69,70,71,72,73,73,73,73,73,72,71,70,68,67,65,64,64,63,64,64,65,66,67,68,70,71,72,73,74,75,75,76,76,76,76,77,77,77,78,79,80,81,83,84,86,87,89,90,91,91,91,91],[90,88,86,83,80,77,74,71,68,66,63,62,60,59,58,57,56,56,55,54,54,53,53,52,52,51,52,52,52,53,54,55,56,57,58,59,60,60,60,60,60,60,59,59,59,59,59,59,59,59,60,60,61,61,62,62,63,64,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,67,67,67,67,67,68,68,68,68,68,69,69,69,70,70,71,71,72,73,74,75,75,76,77,77,77,77,77,76,76,75,75,74,73,73,73,72,72,72,72,72,72,72,72,72,72,72,72,71,71,71,71,70,70,69,69,68,68,67,66,65,64,64,63,63,62,62,61,61,61,61,61,61,61,61,61,61,61,61,61,61,62,62,62,63,64,64,65,65,66,67,68,68,69,70,70,71,72,73,73,74,75,75,76,76,75,75,74,72,70,68,66,64,62,60,58,57,56,55,54,54,54,53,53,53,54,54,55,56,57,58,60,61,63,65,67,69,71,72,73,73,74,74,73,73,73,73,72,72,72,72,72,73,73,73,74,74,75,75,76,77,77,77,77,77,77,76,76,75,74,73,72,71,70,70,69,69,68,68,68,68,68,68,67,67,67,67,67,67,67,67,66,66,67,67,67,67,68,69,69,70,71,72,73,73,73,73,73,72,71,70,68,67,65,64,64,63,64,64,65,66,67,68,70,71,72,73,74,75,75,76,76,76,76,77,77,77,78,79,80,81,83,84,86,87,89,90,91,91,91,91]],[[90,88,86,83,80,77,74,71,68,66,63,62,60,59,58,57,56,56,55,54,54,53,53,52,52,51,52,52,53,53,54,56,57,58,59,60,60,61,61,61,61,60,60,60,60,59,59,59,59,59,59,60,60,60,61,61,62,62,62,63,63,63,63,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,65,65,65,65,65,66,66,66,66,66,67,67,67,67,68,68,69,69,70,71,72,73,74,74,75,76,76,76,76,76,75,75,74,74,73,73,72,72,72,71,71,71,71,71,71,71,71,71,71,71,72,72,72,73,73,73,73,73,73,72,71,70,68,66,64,62,60,58,56,55,54,53,52,52,52,52,52,52,52,53,54,55,56,58,60,62,64,66,69,70,72,73,74,74,74,74,74,73,72,71,71,70,69,68,67,67,66,65,65,64,64,63,62,62,61,61,61,60,60,60,60,60,59,59,59,59,59,59,60,60,60,60,61,61,62,62,63,64,65,65,66,67,68,68,69,69,70,70,70,71,71,71,71,71,72,72,72,73,73,74,74,75,76,76,76,77,76,76,75,75,74,73,72,71,70,69,69,68,67,67,67,67,66,66,66,66,66,66,66,65,65,65,65,65,65,65,65,66,66,66,67,68,68,69,70,71,71,71,71,71,70,69,68,67,66,65,64,64,63,64,64,65,66,68,69,70,72,73,74,75,75,76,76,77,77,77,77,78,78,79,80,81,82,83,85,86,88,89,90,91,91,91,91],[90,88,86,83,80,77,74,71,68,66,63,62,60,59,58,57,56,56,55,54,54,53,53,52,52,51,52,52,53,53,54,56,57,58,59,60,60,61,61,61,61,60,60,60,60,59,59,59,59,59,59,60,60,60,61,61,62,62,62,63,63,63,63,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,65,65,65,65,65,66,66,66,66,66,67,67,67,67,68,68,69,69,70,71,72,73,74,74,75,76,76,76,76,76,75,75,74,74,73,73,72,72,72,71,71,71,71,71,71,71,71,71,71,71,70,70,70,70,69,69,68,68,67,66,66,65,64,63,63,62,61,61,60,60,60,60,60,59,59,59,59,59,59,60,60,60,60,60,61,61,62,62,63,64,64,65,66,66,67,68,69,69,70,71,72,73,73,74,75,75,75,75,74,73,72,70,68,66,63,61,59,57,56,54,53,53,52,52,52,52,52,52,52,53,54,55,57,58,60,62,65,67,68,70,71,72,73,73,73,73,72,72,72,72,71,71,71,71,72,72,72,73,73,74,74,75,76,76,76,77,76,76,75,75,74,73,72,71,70,69,69,68,67,67,67,67,66,66,66,66,66,66,66,65,65,65,65,65,65,65,65,66,66,66,67,68,68,69,70,71,71,71,71,71,70,69,68,67,66,65,64,64,63,64,64,65,66,68,69,70,72,73,74,75,75,76,76,77,77,77,77,78,78,79,80,81,82,83,85,86,88,89,90,91,91,91,91]]],"yjj-form":[[[90,88,86,83,80,77,74,71,68,66,64,62,60,59,59,58,58,58,59,60,61,62,64,67,69,72,76,79,83,86,89,91,93,95,96,96,96,96,95,94,93,92,91,90,90,90,90,90,91,91,92,93,94,95,96,96,96,96,95,93,92,89,87,84,80,77,74,71,68,66,64,62,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,70,70,69,67,66,64,62,60,58,57,55,54,53,53,52,52,52,52,51,51,51,51,51,51,51,51,51,51,52,52,52,52,53,53,55,56,58,60,63,65,69,72,75,78,81,83,86,87,89,90,90,90,90,89,88,87,86,84,83,81,79,77,75,73,70,68,66,65,63,61,60,59,58,57,56,56,56,56,56,56,57,57,57,58,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,56,55,53,50,47,43,38,33,28,23,18,13,10,9,9,12,15,19,25,30,36,42,47,52,57,61,64,67,69,70,70,70,69,68,66,65,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,55,56,56,57,58,58,59,60,61,62,63,64,64,65,66,67,68,69,70,71,72,73,75,76,78,79,81,83,85,87,89,90,92,93,95,96,97,97,98,99,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,70,67,65,63,61,60,60,59,59,58,58,58,57,57,57,56,56,56,56,56,56,57,58,59,59,60,61,62,64,65,67,69,71,74,77,80,84,88,91,95,99,102,104,106,107,107,107,105,103,100,96,91,86,81,76,70,65,60,56,52,48,45,42,39,37,34,32,30,28,27,25,24,23,22,21,20,20,19,19,19,18,18,18,18,18,18,19,19,19,19,20,20,21,22,24,26,28,30,33,36,39,42,45,49,52,56,59,63,67,70,74,78,81,85,88,91,95,98,100,102,104,106,107,109,109,110,110,110,110,110,109,109,108,107,106,104,103,102,100,99,97,96,95,94,93,92,91,90,90,90,89,89,89,89,88,88,88,88,88,88,88,88,88,88,89,89,89,90,90,91,92,93,93,94,94,94,93,92,91,89,87,84,81,78,75,72,70,67,65,63,61,60,60,59,59,58,58,58,58,58,58,58,59,59,60,61,63,64,66,67,68,69,70,71,72,72,72,72,71,69,67,64,60,55,50,45,39,34,29,24,19,15,12,8,6,3,1,-2,-4,-6,-7,-9,-10,-10,-11,-11,-11,-11,-11,-11,-10,-9,-8,-7,-5,-2,1,5,8,12,16,20,23,27,32,36,40,44,47,50,53,55,56,57,58,59,59,59,59,59,58,58,57,57,56,56,55,54,53,53,52,52,51,51,50,50,50,50,50,50,50,50,50,51,51,51,51,52,52,52,52,52,52,52,53,53,53,53,54,54,55,56,57,58,60,61,63,65,66,68,70,72,73,75,76,77,79,80,81,82,84,85,86,87,88,90,91,92,93,94,95,96,97,98,98,99,99,99,99,99,99,98,98,97,95,93,91,88,86,82,79,76,73,70,68,66,66,65,66,67,68,70,72,74,76,78,79,80,80,80,80,80,79,78,76,75,73,72,70,68,67,65,64,63,62,61,60,60,60,60,60,61,61,62,63,64,66,67,68,69,70,71,71,72,72,72,71,70,68,66,63,60,57,53,50,46,43,40,37,34,32,29,27,24,20,16,12,7,2,-3,-8,-13,-17,-21,-24,-27,-29,-31,-32,-33,-34,-35,-35,-35,-35,-36,-36,-36,-36,-35,-35,-35,-35,-34,-34,-33,-32,-32,-31,-31,-30,-30,-30,-30,-30,-29,-28,-27,-25,-21,-15,-7,4,17,32,46,59,69,76,81,84,85,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,82,82,82,81,80,79,76,74,70,65,60,52,43,33,21,9,-2,-12,-20,-26,-30,-32,-34,-35,-36,-36,-36,-36,-36,-36,-36,-36,-35,-35,-35,-35,-34,-34,-33,-32,-32,-31,-31,-30,-30,-30,-30,-29,-29,-27,-25,-22,-16,-9,2,15,29,44,57,67,75,80,84,85,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,83,83,83,82,82,81,79,77,73,70,66,61,56,52,48,45,43,42,42,42,42,43,44,45,45,46,47,48,49,50,52,53,55,57,59,61,63,66,68,70,72,74,76,78,81,83,85,87,89,90,92,93,95,96,97,98,98,99,99,99,99,99,98,98,97,95,93,91,89,86,83,79,76,73,70,68,66,65,64,64,65,66,68,69,71,72,74,75,76,76,76,76,76,75,75,74,73,72,71,70,68,67,66,65,64,63,62,62,61,61,61,62,62,63,64,65,66,67,68,69,70,71,71,71,71,70,69,67,65,62,58,54,50,45,40,36,31,27,24,21,18,15,13,11,9,7,6,4,2,0,-2,-3,-5,-7,-8,-10,-11,-12,-13,-14,-15,-15,-16,-16,-16,-16,-16,-16,-16,-16,-17,-17,-17,-17,-17,-17,-18,-18,-19,-20,-21,-22,-23,-24,-25,-27,-28,-29,-31,-32,-33,-34,-35,-35,-35,-34,-33,-31,-29,-27,-24,-21,-19,-16,-14,-12,-10,-9,-8,-7,-7,-7,-7,-7,-7,-8,-8,-9,-9,-10,-10,-10,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-12,-12,-13,-13,-14,-14,-15,-16,-17,-18,-19,-20,-21,-22,-23,-24,-25,-26,-27,-27,-27,-27,-27,-26,-25,-24,-23,-22,-21,-20,-19,-19,-18,-18,-17,-17,-17,-17,-17,-17,-17,-17,-17,-18,-18,-19,-19,-20,-21,-22,-23,-25,-26,-28,-29,-30,-32,-33,-34,-35,-35,-35,-34,-33,-32,-30,-27,-25,-22,-19,-17,-14,-12,-10,-9,-8,-7,-7,-7,-7,-7,-7,-8,-8,-9,-9,-10,-10,-10,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-12,-12,-12,-13,-14,-14,-15,-16,-17,-18,-19,-19,-20,-21,-21,-20,-19,-17,-14,-11,-6,-1,6,12,18,25,30,35,39,43,45,48,49,51,53,54,55,57,59,60,62,64,66,68,70,72,74,76,78,80,82,85,86,88,90,92,93,95,96,97,97,98,98,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,69,66,63,60,57,55,52,50,48,46,44,42,40,39,38,37,37,37,37,38,40,41,44,46,48,50,52,54,55,57,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,57,57,57,57,57,57,58,58,59,59,60,61,62,63,64,66,67,68,69,70,71,72,73,73,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,76,76,76,76,76,76,76,75,75,75,74,73,73,72,72,71,70,70,69,69,68,68,68,68,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,68,68,68,69,69,70,70,71,71,72,72,72,73,73,73,73,73,73,73,73,72,72,71,71,71,71,70,70,70,71,71,71,70,70,69,69,68,66,65,64,63,62,62,62,61,62,62,63,64,65,66,68,69,71,73,75,77,79,81,83,85,86,87,88,88,87,85,83,81,78,75,72,70,68,66,66,66,66,67,69,71,74,76,79,82,85,88,91,94,97,100,103,106,109,112,115,117,119,120,121,122,122,121,121,121,120,120,120,120,120,120,120,120,120,120,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,120,120,120,120,120,120,119,119,119,119,119,118,117,116,114,111,108,105,100,96,92,88,85,82,79,77,75,74,72,71,70,68,67,65,64,62,60,57,55,52,48,45,41,37,33,30,27,25,23,22,21,21,22,24,26,28,31,34,37,40,44,47,49,52,54,56,58,59,61,63,65,67,69,71,74,76,79,81,83,85,87,88,89,90,91,91,91,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,94,94,94,94,95,95,96,96,97,98,98,99,100,101,102,102,103,103,104,104,104,104,105,105,105,105,105,105,105,105,105,105,105,105,104,104,104,104,103,103,102,101,101,100,99,98,97,96,95,93,92,90,88,86,83,81,78,75,72,69,66,64,62,60,59,58,57,57,58,58,59,60,60,61,61,62,62,61,61,61,61,61,61,61,62,63,64,65,67,69,71,73,75,77,79,82,84,85,87,87,88,87,86,84,82,79,76,73,69,66,64,61,59,58,56,54,53,51,49,46,44,40,37,33,29,25,22,19,16,14,11,9,7,4,2,-1,-3,-6,-9,-11,-13,-14,-15,-15,-15,-13,-11,-7,-3,3,9,16,23,30,37,44,51,57,63,69,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,104,103,102,100,98,95,91,86,81,75,68,61,54,47,40,32,25,18,12,6,1,-4,-7,-8,-9,-8,-5,-2,3,9,16,23,30,37,44,51,57,63,68,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,105,104,103,102,100,97,94,90,85,80,73,67,60,53,45,38,31,24,17,11,5,0,-4,-7,-9,-9,-7,-5,-1,4,10,17,24,32,39,46,52,58,64,69,74,79,83,86,89,92,94,97,99,100,102,103,104,105,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,105,104,103,101,98,95,90,86,80,75,69,63,56,50,44,38,32,26,20,14,9,4,0,-2,-3,-3,-1,1,5,10,15,21,26,31,35,39,43,47,50,53,56,59,63,66,69,73,76,79,82,85,88,90,92,94,96,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93,90,88,85,81,78,75,72,69,66,64,62,60,58,56,54,52,50,47,43,40,37,34,31,29,28,27,27,27,27,28,28,29,30,31,33,35,37,40,43,46,48,50,52,53,53,53,53,52,51,50,49,48,48,47,46,46,46,45,45,45,45,45,45,45,45,45,45,45,45,45,44,44,44,44,44,44,44,45,45,45,45,46,46,47,47,48,49,50,50,51,52,53,54,54,55,56,57,57,58,59,60,60,61,62,62,63,63,64,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,66,66,65,65,65,65,64,64,63,63,62,61,60,59,59,58,57,56,55,54,53,52,51,50,50,49,48,48,47,47,46,46,46,46,46,46,46,46,47,47,48,49,50,51,51,52,52,52,52,51,50,50,49,48,48,47,47,47,47,47,47,48,49,50,51,52,54,56,58,60,62,64,66,69,71,74,76,79,82,84,86,89,91,93,94,96,97,98,98,98,98,97,96,94,92,89,86,83,80,76,73,70,67,65,63,61,59,57,55,53,51,48,45,42,38,35,33,30,29,28,27,27,27,28,28,29,30,31,32,34,36,39,41,44,47,49,51,52,53,53,53,52,51,50,50,49,48,47,47,46,46,46,45,45,45,45,45,45,46,46,46,47,48,49,51,52,54,56,58,59,60,61,61,61,60,59,58,56,54,52,50,48,46,44,42,41,41,41,42,43,45,48,51,54,57,60,62,63,64,65,65,65,65,65,65,65,65,65,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,63,62,62,61,59,58,57,56,54,53,52,51,50,49,48,48,48,48,48,48,48,48,48,48,48,48,47,47,47,46,46,46,46,47,47,48,49,49,50,51,52,52,52,52,51,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,57,59,61,63,65,67,70,72,75,78,80,83,85,88,90,92,94,95,96,97,98,98,98,97,96,95,93,90,88,85,81,78,75,72,70,68,67,67,68,69,71,74,77,80,84,87,89,92,93,95,95,96,96,95,95,94,94,94,94,94,94,95,95,96,96,97,97,97,96,95,94,93,91,90,88,86,85,83,82,80,79,77,76,74,72,69,66,63,60,58,56,55,55,56,57,59,61,63,65,67,68,69,69,69,69,68,68,67,66,66,65,64,64,64,64,63,64,64,64,65,65,66,66,66,66,65,64,62,60,58,56,54,52,50,48,47,46,45,44,44,44,44,44,45,45,46,47,47,48,49,49,50,50,51,51,51,51,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,53,54,55,56,58,59,61,63,65,68,70,72,73,75,76,76,76,75,74,72,69,65,61,57,53,49,44,41,37,35,33,32,32,33,34,36,39,42,45,49,53,57,61,64,68,71,75,78,81,84,86,89,91,93,94,96,97,97,98,98,98,97,96,94,92,90,87,84,80,77,74,71,69,68,67,67,68,70,72,75,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,83,81,80,78,77,75,73,71,68,66,63,60,58,56,55,55,56,58,59,62,64,66,67,68,69,69,69,69,68,67,67,66,65,65,64,64,64,63,63,64,64,64,65,66,66,66,66,66,65,64,62,60,58,56,53,51,49,47,46,45,44,44,44,44,44,44,45,45,46,46,47,48,48,49,49,49,50,50,50,50,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,52,52,53,53,54,56,57,59,61,63,65,68,70,72,74,75,76,76,76,75,73,71,68,64,60,56,52,47,43,40,37,34,33,32,32,33,34,37,39,43,46,50,54,58,62,65,69,72,76,79,82,84,87,89,91,93,95,96,97,98,98,98,98,97,96,94,92,89,87,83,80,77,73,70,66,63,61,59,57,55,53,52,51,51,50,50,50,50,51,51,52,53,54,55,57,57,58,59,59,59,60,60,60,60,60,60,59,59,59,58,58,57,57,57,57,57,57,58,59,61,62,64,66,68,69,71,72,73,73,74,74,75,75,75,75,75,76,76,76,76,77,77,78,78,79,79,80,80,80,81,81,81,82,82,82,82,82,82,82,82,83,83,83,84,84,85,86,87,89,90,92,95,97,99,102,104,106,108,110,111,112,113,114,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,114,113,112,111,110,108,106,104,101,99,96,94,92,90,88,87,85,84,83,83,82,82,82,81,81,81,81,80,80,80,80,79,79,79,78,78,78,77,77,76,76,76,76,75,75,75,75,75,75,75,75,75,76,76,76,77,77,77,77,77,77,76,76,75,74,73,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,70,71,73,75,78,80,82,84,86,87,88,88,87,86,84,82,79,76,72,69,66,63,60,58,56,55,53,52,51,51,50,50,51,51,52,53,54,55,56,57,58,59,59,60,60,60,60,60,59,59,59,59,59,59,59,59,60,60,61,61,62,62,63,63,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,66,67,67,67,67,67,68,68,68,68,68,69,69,69,70,70,71,72,73,73,74,75,76,76,77,77,77,77,76,76,75,75,74,74,73,73,72,72,72,72,72,72,72,72,72,72,72,72,72,73,73,73,73,74,74,74,73,73,72,71,69,67,65,63,61,59,58,57,56,55,54,54,53,53,53,54,54,54,55,56,57,59,61,62,65,67,69,71,72,74,74,75,75,75,74,74,73,72,72,71,70,69,69,68,67,67,66,66,65,64,64,63,63,62,62,62,61,61,61,61,61,61,61,61,61,61,61,61,61,61,62,62,63,63,64,65,66,66,67,68,69,69,70,70,71,71,71,71,72,72,72,72,72,73,73,74,74,75,75,76,76,77,77,77,77,77,76,76,75,74,73,72,71,70,70,69,69,68,68,68,68,68,68,67,67,67,67,67,67,67,67,66,66,67,67,67,67,68,69,69,70,71,72,73,73,73,73,73,72,71,70,68,67,65,64,64,63,64,64,65,66,67,68,70,71,72,73,74,75,75,76,76,76,76,77,77,77,78,79,80,81,83,84,86,87,89,90,91,91,91,91],[90,88,86,83,80,77,74,71,68,66,64,62,60,59,59,58,58,58,59,60,61,62,64,67,69,72,76,79,83,86,89,91,93,95,96,96,96,96,95,94,93,92,91,90,90,90,90,90,91,91,92,93,94,95,96,96,96,96,95,93,92,89,87,84,80,77,74,71,68,66,64,62,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,70,70,69,67,66,64,62,60,58,57,55,54,53,53,52,52,52,52,51,51,51,51,51,51,51,51,51,51,52,52,52,52,53,53,55,56,58,60,63,65,69,72,75,78,81,83,86,87,89,90,90,90,90,89,88,87,86,84,83,81,79,77,75,73,70,68,66,65,63,61,60,59,58,57,56,56,56,56,56,56,57,57,57,58,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,56,55,53,50,47,43,38,33,28,23,18,13,10,9,9,12,15,19,25,30,36,42,47,52,57,61,64,67,69,70,70,70,69,68,66,65,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,55,56,56,57,58,58,59,60,61,62,63,64,64,65,66,67,68,69,70,71,72,73,75,76,78,79,81,83,85,87,89,90,92,93,95,96,97,97,98,99,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,70,67,65,63,61,60,59,59,59,58,58,58,58,58,58,58,59,60,61,62,63,65,66,68,69,70,71,71,72,72,72,71,70,68,66,62,58,53,48,43,37,32,27,22,18,14,10,7,4,2,0,-3,-5,-6,-8,-9,-10,-11,-11,-11,-11,-11,-11,-10,-10,-9,-8,-6,-4,-1,2,6,10,14,18,22,26,30,34,38,42,45,49,51,54,56,57,58,58,59,59,59,59,59,58,58,57,57,56,55,55,54,53,53,52,51,51,51,50,50,50,50,50,50,50,50,51,51,51,51,52,52,52,52,52,52,52,53,53,53,53,53,54,55,55,56,57,59,60,62,63,65,67,69,71,72,74,75,77,78,79,81,82,83,84,85,87,88,89,90,91,93,94,95,96,97,97,98,98,99,99,99,99,99,99,98,97,96,95,93,90,88,85,81,78,75,71,68,66,64,62,61,60,59,59,59,58,58,58,57,57,56,56,56,56,56,56,57,57,58,59,60,61,62,63,64,66,68,70,73,76,79,82,86,90,94,97,100,103,105,107,107,107,106,104,101,97,93,88,83,78,73,67,62,58,54,50,46,43,40,38,35,33,31,29,27,26,24,23,22,21,20,20,19,19,19,18,18,18,18,18,18,18,19,19,19,20,20,21,22,23,25,27,29,32,34,37,41,44,47,51,54,58,62,65,69,72,76,80,83,87,90,93,96,99,102,104,105,107,108,109,110,110,110,110,110,109,109,108,107,106,105,104,102,101,99,98,97,95,94,93,92,91,91,90,90,89,89,89,89,88,88,88,88,88,88,88,88,88,88,88,89,89,90,90,91,92,92,93,94,94,94,94,93,92,90,88,85,82,79,76,73,71,68,67,65,64,64,65,65,67,68,70,71,73,74,75,76,76,76,76,76,75,75,74,73,72,71,69,68,67,66,65,64,63,62,62,61,61,61,62,62,63,64,65,66,67,68,69,70,71,71,71,71,70,69,67,64,61,58,54,49,45,40,35,31,27,23,20,17,15,13,11,9,7,5,4,2,0,-2,-4,-5,-7,-8,-10,-11,-12,-13,-14,-15,-15,-16,-16,-16,-16,-16,-16,-16,-16,-17,-17,-17,-17,-17,-17,-18,-18,-19,-20,-21,-22,-23,-24,-25,-27,-28,-30,-31,-32,-33,-34,-35,-35,-35,-34,-33,-31,-29,-27,-24,-21,-18,-16,-14,-11,-10,-8,-7,-7,-7,-7,-7,-7,-7,-8,-9,-9,-9,-10,-10,-10,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-12,-12,-12,-13,-13,-14,-14,-15,-16,-17,-18,-19,-20,-21,-22,-24,-24,-25,-26,-27,-27,-27,-27,-27,-26,-25,-24,-23,-22,-21,-20,-19,-19,-18,-18,-17,-17,-17,-17,-17,-17,-17,-17,-17,-18,-18,-19,-19,-20,-21,-22,-24,-25,-26,-28,-29,-31,-32,-33,-34,-35,-35,-35,-34,-33,-31,-29,-27,-24,-22,-19,-16,-14,-12,-10,-9,-8,-7,-7,-7,-7,-7,-7,-8,-8,-9,-9,-10,-10,-10,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-11,-12,-12,-12,-13,-14,-14,-15,-16,-17,-18,-19,-20,-20,-21,-21,-20,-19,-17,-14,-10,-5,0,6,13,19,25,31,36,40,43,46,48,50,51,53,54,56,57,59,60,62,64,66,68,70,72,74,76,79,81,83,85,87,89,90,92,93,95,96,97,98,98,99,99,99,99,99,98,98,97,95,93,91,89,86,83,79,76,73,70,68,66,66,65,66,67,68,70,72,74,76,77,79,80,80,80,80,80,79,78,76,75,73,72,70,68,67,65,64,63,62,61,60,60,60,60,60,61,61,62,63,64,65,67,68,69,70,71,71,72,72,72,71,70,69,66,64,61,57,54,50,47,43,40,37,35,32,30,27,24,21,17,13,8,3,-2,-8,-12,-17,-21,-24,-27,-29,-31,-32,-33,-34,-35,-35,-35,-35,-36,-36,-36,-36,-35,-35,-35,-35,-34,-34,-33,-33,-32,-31,-31,-30,-30,-30,-30,-30,-29,-29,-27,-25,-21,-16,-8,3,16,30,44,57,68,75,81,84,85,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,82,82,82,81,80,79,77,74,71,66,60,53,44,34,23,11,-1,-11,-19,-25,-29,-32,-34,-35,-36,-36,-36,-36,-36,-36,-36,-36,-35,-35,-35,-35,-34,-34,-33,-33,-32,-31,-31,-31,-30,-30,-30,-29,-29,-28,-26,-22,-17,-10,0,13,27,42,55,66,74,80,83,85,86,86,86,86,85,84,84,83,83,82,82,82,82,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,83,83,83,83,82,81,79,77,74,70,66,62,57,53,49,46,43,42,42,42,42,43,44,45,45,46,47,48,49,50,51,53,55,57,59,61,63,65,67,70,72,74,76,78,80,82,85,86,88,90,92,93,95,96,97,97,98,98,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,69,66,63,60,57,55,52,50,48,46,44,42,40,39,38,37,37,37,37,38,40,41,44,46,48,50,52,54,55,57,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,57,57,57,57,57,57,58,58,59,59,60,61,62,63,64,66,67,68,69,70,71,72,73,73,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,76,76,76,76,76,76,76,75,75,75,74,73,73,72,72,71,70,70,69,69,68,68,68,68,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,67,68,68,68,69,69,70,70,71,71,72,72,72,73,73,73,73,73,73,73,73,72,72,71,71,71,71,70,70,70,71,71,71,70,70,69,69,68,66,65,64,63,62,62,62,61,62,62,63,64,65,66,68,69,71,73,75,77,79,81,83,85,86,87,88,88,87,85,83,81,78,74,71,67,64,61,57,54,51,48,45,42,38,35,32,29,27,25,24,24,24,25,26,28,31,34,37,40,44,47,50,52,54,57,58,60,62,64,66,68,70,73,75,78,80,82,85,86,88,89,90,91,91,91,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,93,94,94,94,94,95,95,96,97,97,98,99,100,101,101,102,103,103,104,104,104,104,105,105,105,105,105,105,105,105,105,105,105,105,104,104,104,104,103,103,102,102,101,100,99,98,97,96,95,94,92,91,89,87,84,82,79,76,73,70,67,65,62,61,59,58,58,58,58,59,60,61,61,62,63,63,63,62,62,62,62,62,63,64,66,68,71,74,77,80,84,87,91,94,97,100,102,105,108,110,112,114,116,118,119,119,120,120,120,120,120,119,119,119,119,120,120,120,120,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,120,120,120,120,120,119,119,119,119,119,119,118,117,115,113,110,107,103,99,95,90,87,83,80,78,76,74,72,71,69,68,67,65,64,63,62,62,61,61,61,61,62,62,63,64,65,67,68,70,71,73,75,77,80,82,84,85,87,87,88,87,86,84,82,79,76,73,69,67,64,62,60,58,57,55,54,52,50,47,44,41,37,33,29,26,22,19,16,13,11,9,6,4,1,-1,-4,-6,-9,-11,-13,-14,-15,-15,-15,-13,-11,-7,-3,3,9,16,23,30,37,44,51,57,63,69,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,104,103,102,100,98,95,91,86,81,75,68,61,54,47,40,32,25,18,12,6,1,-4,-7,-8,-9,-8,-5,-2,3,9,16,23,30,37,44,51,57,63,68,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,105,104,103,102,100,97,94,90,85,80,73,67,60,53,45,38,31,24,17,11,5,0,-4,-7,-9,-9,-7,-5,-1,4,10,17,24,32,39,46,52,58,64,69,74,79,83,86,89,92,94,97,99,100,102,103,104,105,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,105,104,103,101,98,95,90,86,80,75,69,63,56,50,44,38,32,26,20,14,9,4,0,-2,-3,-3,-1,1,5,10,15,21,26,31,35,39,43,47,50,53,56,59,63,66,69,73,76,79,82,85,88,90,92,94,96,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93,90,88,85,81,78,75,72,69,66,64,62,60,58,56,54,52,50,47,43,40,37,34,31,29,28,27,27,27,27,28,28,29,30,31,33,35,37,40,43,46,48,50,52,53,53,53,53,52,51,50,49,48,48,47,46,46,46,45,45,45,45,45,45,45,46,46,47,48,49,50,52,53,55,57,58,60,60,61,61,61,60,59,57,55,53,51,49,47,45,43,42,41,40,41,42,44,46,49,52,55,58,61,62,64,65,65,65,65,65,65,65,65,65,65,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,63,63,62,61,60,59,58,56,55,54,52,51,50,49,49,48,48,48,48,48,48,48,48,48,48,48,48,47,47,47,46,46,46,46,47,47,48,49,50,51,51,52,52,52,52,51,50,50,49,48,48,47,47,47,47,47,47,48,49,50,51,52,54,56,58,60,62,64,66,69,71,74,76,79,82,84,86,89,91,93,94,96,97,98,98,98,98,97,96,94,92,89,86,83,80,76,73,70,67,65,63,61,59,57,55,53,51,48,45,42,38,35,33,30,29,28,27,27,27,28,28,29,30,31,32,34,36,39,41,44,47,49,51,52,53,53,53,52,51,50,50,49,48,47,47,46,46,46,45,45,45,45,45,45,45,45,45,45,45,45,44,44,44,44,44,44,44,44,45,45,45,46,46,46,47,48,48,49,50,51,52,52,53,54,55,56,56,57,58,59,59,60,61,61,62,62,63,63,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,66,66,65,65,65,65,64,64,63,62,62,61,60,59,58,57,56,55,54,53,53,52,51,50,49,49,48,47,47,47,46,46,46,46,46,46,46,46,47,48,49,49,50,51,52,52,52,52,51,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,57,59,61,63,65,67,70,72,75,78,80,83,85,88,90,92,94,95,96,97,98,98,98,97,96,95,93,90,88,85,81,78,75,72,70,68,67,67,68,69,71,74,77,80,84,87,89,92,93,95,95,96,96,95,95,94,94,94,94,94,94,95,95,96,96,97,97,97,96,95,94,93,91,90,88,86,85,83,82,80,79,77,76,74,72,69,66,63,60,58,56,55,55,56,57,59,61,63,65,67,68,69,69,69,69,68,68,67,66,66,65,64,64,64,63,63,64,64,64,65,65,66,66,66,66,65,64,63,61,59,56,54,52,50,48,47,45,45,44,44,44,44,44,45,45,46,46,47,47,48,48,49,49,50,50,50,50,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,52,52,53,54,55,57,58,60,63,65,67,69,71,73,75,76,76,76,75,74,72,69,65,61,57,53,49,44,41,37,35,33,32,32,33,34,36,39,42,45,49,53,57,61,64,68,71,75,78,81,84,86,89,91,93,94,96,97,97,98,98,98,97,96,94,92,90,87,84,80,77,74,71,69,68,67,67,68,70,72,75,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,83,81,80,78,77,75,73,71,68,66,63,60,58,56,55,55,56,58,59,62,64,66,67,68,69,69,69,69,68,67,67,66,65,65,64,64,64,63,64,64,64,64,65,65,66,66,66,66,65,64,62,60,58,55,53,51,49,48,46,45,45,44,44,44,44,45,45,46,46,47,48,48,49,49,50,50,51,51,51,51,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,54,54,55,57,58,60,62,64,66,68,70,72,74,75,76,76,76,75,73,71,68,64,60,56,52,47,43,40,37,34,33,32,32,33,34,37,39,43,46,50,54,58,62,65,69,72,76,79,82,84,87,89,91,93,95,96,97,98,98,98,98,97,96,94,92,89,87,83,80,77,73,70,66,63,61,59,57,55,53,52,51,51,50,50,50,50,51,51,52,53,54,55,57,57,58,59,59,59,60,60,60,60,60,60,59,59,59,58,58,57,57,57,57,57,57,58,59,61,62,64,66,68,69,71,72,73,73,74,74,75,75,75,75,75,76,76,76,76,77,77,78,78,79,79,80,80,80,81,81,81,82,82,82,82,82,82,82,82,83,83,83,84,84,85,86,87,89,90,92,95,97,99,102,104,106,108,110,111,112,113,114,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,115,114,113,112,111,110,108,106,104,101,99,96,94,92,90,88,87,85,84,83,83,82,82,82,81,81,81,81,80,80,80,80,79,79,79,78,78,78,77,77,76,76,76,76,75,75,75,75,75,75,75,75,75,76,76,76,77,77,77,77,77,77,76,76,75,74,73,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,70,71,73,75,78,80,82,84,86,87,88,88,87,86,84,82,79,76,72,69,66,63,60,58,56,55,53,52,51,51,50,50,51,51,52,53,54,55,56,57,58,59,59,60,60,60,60,60,59,59,59,59,59,59,59,59,60,60,61,61,62,62,63,63,64,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,66,67,67,67,67,67,68,68,68,68,68,69,69,69,70,70,71,72,73,73,74,75,76,76,77,77,77,77,76,76,75,75,74,74,73,73,72,72,72,72,72,72,72,72,72,72,72,72,71,71,71,71,70,70,70,69,68,68,67,66,65,65,64,63,63,62,62,61,61,61,61,61,61,61,61,61,61,61,61,61,61,62,62,62,63,63,64,65,65,66,67,67,68,69,70,70,71,72,73,73,74,75,75,76,76,75,75,74,72,71,69,67,65,62,60,59,57,56,55,54,54,54,53,53,53,54,54,55,55,57,58,59,61,63,65,67,69,71,72,73,73,73,74,73,73,73,73,72,72,72,72,72,72,73,73,74,74,75,75,76,76,77,77,77,77,77,76,76,75,74,73,72,71,70,70,69,69,68,68,68,68,68,68,67,67,67,67,67,67,67,67,66,66,67,67,67,67,68,69,69,70,71,72,73,73,73,73,73,72,71,70,68,67,65,64,64,63,64,64,65,66,67,68,70,71,72,73,74,75,75,76,76,76,76,77,77,77,78,79,80,81,83,84,86,87,89,90,91,91,91,91]],[[90,88,86,83,80,77,74,71,68,66,64,62,60,59,59,58,58,58,59,60,61,62,64,67,69,72,76,79,83,86,89,91,93,95,96,96,96,96,95,94,93,92,91,90,90,90,90,90,91,91,92,93,94,95,96,96,96,96,95,93,92,89,87,84,80,77,74,71,68,66,64,62,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,71,70,69,68,66,64,63,61,59,57,56,55,54,54,53,53,53,52,52,52,52,52,52,52,52,52,52,52,52,53,53,53,54,54,55,57,58,61,63,66,69,72,75,78,81,84,86,87,89,90,90,90,90,89,88,87,86,84,83,81,79,77,75,73,70,68,66,65,63,61,60,59,58,57,56,56,56,56,56,56,57,57,57,58,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,57,55,53,51,47,44,39,34,29,24,19,15,12,11,11,13,17,21,26,32,37,43,48,53,58,62,65,68,70,71,71,70,69,68,66,65,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,55,56,56,57,58,58,59,60,61,62,63,64,64,65,66,67,68,69,70,71,72,73,75,76,78,79,81,83,85,87,89,90,92,93,95,96,97,97,98,99,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,70,67,65,63,61,60,60,59,59,59,59,58,58,58,57,57,57,57,57,57,57,58,58,59,60,61,62,63,64,65,67,69,71,74,77,80,84,88,91,95,99,102,104,106,107,107,107,105,103,100,96,92,87,82,77,72,67,62,58,54,50,47,44,41,39,36,34,32,31,29,27,26,25,24,23,22,22,22,21,21,21,21,21,21,21,21,21,21,22,22,22,23,24,25,27,29,31,33,36,39,42,45,49,52,56,59,63,67,70,74,78,81,85,88,92,95,98,101,104,106,108,110,111,112,113,113,113,114,113,113,113,112,111,110,109,108,107,105,104,102,101,100,98,97,96,95,94,94,93,93,93,92,92,92,92,91,91,91,91,91,91,91,91,91,91,92,92,92,93,93,94,94,95,95,95,95,94,93,91,89,87,84,81,78,75,72,70,67,65,63,61,60,60,59,59,59,59,58,58,58,58,59,59,60,61,62,63,65,66,67,68,69,70,71,72,72,72,72,71,69,67,64,61,56,51,46,41,35,30,25,21,17,14,10,8,5,2,0,-2,-4,-5,-7,-8,-9,-9,-10,-10,-9,-9,-9,-8,-7,-6,-4,-2,0,2,5,9,12,16,20,24,28,32,37,41,45,48,51,54,56,57,58,59,59,60,60,60,60,59,59,59,58,58,57,57,56,56,55,54,54,53,53,53,52,52,52,52,52,52,53,53,53,53,53,54,54,54,54,54,54,55,55,55,55,55,55,56,56,57,58,59,60,61,63,64,66,67,69,71,72,74,75,76,78,79,80,81,82,84,85,86,87,88,90,91,92,93,94,95,96,97,98,98,99,99,99,99,99,99,98,98,97,95,93,91,88,86,82,79,76,73,70,68,67,66,66,66,67,69,71,73,75,77,79,80,81,82,82,82,81,80,79,77,76,74,72,71,69,67,66,64,63,62,61,61,60,60,60,61,61,62,63,64,65,66,67,68,70,71,72,72,73,73,73,72,71,69,67,65,62,58,55,51,47,44,41,38,36,33,31,28,25,21,18,13,8,3,-2,-7,-12,-16,-20,-23,-26,-28,-30,-31,-32,-33,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-30,-29,-29,-28,-27,-25,-21,-15,-7,4,17,32,46,59,69,76,81,84,85,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,82,82,82,81,81,79,77,75,71,66,61,53,44,34,22,10,-1,-11,-19,-25,-29,-31,-33,-34,-34,-35,-35,-35,-35,-35,-35,-34,-34,-34,-34,-34,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-30,-29,-29,-27,-25,-22,-16,-9,2,15,29,44,57,67,75,80,84,85,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,83,83,83,83,82,81,79,77,74,71,66,62,57,53,49,46,44,43,42,42,43,43,44,45,46,46,47,48,49,50,52,53,55,57,59,61,63,66,68,70,72,74,76,78,81,83,85,87,89,90,92,93,95,96,97,98,98,99,99,99,99,99,98,98,97,95,93,91,89,86,83,79,76,73,70,68,66,65,65,65,65,67,68,70,71,73,74,75,76,77,77,77,76,76,75,74,73,72,71,70,69,68,66,65,64,63,63,62,62,62,62,62,63,63,64,65,66,67,68,69,70,71,71,71,71,70,69,68,65,63,59,55,51,46,42,37,33,29,25,22,19,17,15,13,11,9,7,5,3,1,0,-2,-4,-6,-7,-8,-10,-11,-12,-13,-13,-14,-14,-15,-15,-15,-15,-15,-15,-15,-15,-15,-15,-16,-16,-16,-17,-17,-18,-19,-19,-20,-22,-23,-24,-25,-27,-28,-29,-30,-32,-32,-33,-33,-33,-32,-31,-29,-27,-25,-22,-20,-17,-14,-12,-10,-8,-7,-6,-5,-5,-5,-5,-5,-5,-6,-6,-7,-7,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-11,-11,-12,-13,-13,-14,-15,-16,-18,-19,-20,-21,-22,-23,-24,-25,-25,-26,-26,-26,-26,-25,-24,-23,-22,-21,-20,-19,-18,-18,-17,-16,-16,-16,-16,-15,-15,-15,-16,-16,-16,-16,-17,-17,-18,-19,-20,-21,-22,-24,-25,-26,-28,-29,-30,-31,-32,-33,-33,-33,-32,-31,-30,-28,-25,-23,-20,-17,-15,-12,-10,-8,-7,-6,-5,-5,-5,-5,-5,-5,-6,-6,-7,-7,-8,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-10,-11,-12,-12,-13,-14,-15,-16,-17,-18,-19,-19,-19,-19,-18,-16,-13,-10,-5,0,7,13,19,25,31,35,39,43,46,48,50,51,53,54,55,57,59,60,62,64,66,68,70,72,74,76,78,80,82,85,86,88,90,92,93,95,96,97,97,98,98,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,69,66,63,60,57,55,52,50,48,46,44,42,40,39,38,37,37,37,37,38,40,41,44,46,48,50,52,54,55,57,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,57,57,57,57,57,57,58,58,59,59,60,61,62,63,64,66,67,68,69,70,71,72,73,73,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,74,74,73,73,72,71,71,70,69,69,68,67,67,67,66,66,66,66,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,67,67,67,68,68,68,69,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,68,67,65,64,63,62,62,62,61,62,62,63,64,65,66,68,69,71,73,75,77,79,81,83,85,86,87,88,88,87,85,83,81,78,75,72,70,68,66,66,66,66,67,69,71,74,76,79,82,85,88,91,94,97,100,103,106,109,112,115,117,119,120,121,122,122,121,121,121,120,120,120,120,120,120,120,120,120,120,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,120,120,120,120,120,120,119,119,119,119,119,118,117,116,114,112,108,105,101,96,92,88,85,82,79,77,76,74,73,71,70,68,67,65,64,62,60,57,55,52,48,45,41,37,34,31,28,25,24,22,22,22,23,24,26,28,31,34,37,41,44,47,49,52,54,56,57,59,60,61,62,63,65,66,68,69,71,72,73,74,75,76,77,77,77,78,78,78,78,78,78,78,79,79,79,79,79,80,80,80,80,80,81,81,81,81,81,81,81,82,82,82,82,82,82,82,82,82,82,82,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,82,82,82,82,82,82,82,82,82,82,81,81,81,81,81,80,80,80,80,79,79,79,79,79,78,78,78,78,78,78,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,78,78,78,78,78,77,77,77,77,76,76,75,74,73,72,71,69,67,65,64,62,61,59,58,57,57,57,57,57,58,59,60,60,61,61,62,62,61,61,61,61,61,61,61,62,63,64,65,67,69,71,73,75,77,79,82,84,85,87,87,88,87,86,84,82,79,76,73,69,67,64,62,60,58,56,55,54,52,50,47,45,41,38,34,30,27,23,20,18,15,13,10,8,5,3,0,-2,-5,-8,-10,-12,-13,-14,-14,-14,-12,-10,-6,-2,3,10,16,23,30,38,45,51,57,63,69,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,104,103,102,100,98,95,91,86,81,75,68,61,54,47,40,33,26,19,12,6,1,-3,-6,-8,-8,-7,-5,-1,4,10,16,23,30,38,45,51,57,63,69,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,105,104,103,102,100,97,94,90,85,80,74,67,60,53,46,38,31,24,17,11,5,0,-4,-6,-8,-8,-7,-4,0,5,11,18,25,32,39,46,52,59,64,70,74,79,83,86,89,92,94,97,99,100,102,103,104,105,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,105,104,103,101,98,95,91,86,80,75,69,63,56,50,44,38,32,26,20,14,9,5,1,-1,-3,-2,-1,2,6,11,16,21,26,31,35,40,43,47,50,53,56,59,63,66,69,73,76,79,82,85,88,90,92,94,96,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93,90,88,85,81,78,75,72,69,66,64,62,60,58,57,55,53,50,48,45,42,38,35,33,31,30,29,28,28,28,28,29,29,30,31,33,35,37,40,43,46,49,51,53,54,54,54,54,54,53,52,51,50,49,49,48,47,47,47,46,46,46,46,46,46,46,46,46,46,45,45,45,45,45,45,45,45,45,45,46,46,46,47,47,48,48,49,50,51,52,52,53,54,55,56,57,58,58,59,60,61,62,62,63,64,64,65,66,66,67,67,67,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,67,67,66,66,65,64,63,62,61,60,59,58,57,56,55,54,53,53,52,51,50,49,49,48,48,47,47,47,47,46,46,47,47,47,48,49,50,50,51,52,52,52,52,52,51,51,50,49,48,48,47,47,47,47,47,47,48,49,50,51,52,54,56,58,60,62,64,66,69,71,74,76,79,82,84,86,89,91,93,94,96,97,98,98,98,98,97,96,94,92,89,86,83,80,76,73,70,67,65,63,61,59,58,56,54,52,49,46,43,40,37,34,32,30,29,29,28,28,28,29,29,30,31,32,34,36,39,42,44,47,50,52,53,54,54,54,54,53,52,51,50,50,49,48,48,47,47,46,46,46,46,46,46,46,47,47,48,49,50,52,54,55,57,59,60,61,62,62,62,62,61,60,58,57,55,53,51,48,46,45,43,43,42,43,44,46,49,52,55,58,60,62,64,65,65,65,65,65,65,65,65,65,65,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,63,62,62,61,59,58,57,56,54,53,52,51,50,49,48,48,48,48,48,48,48,48,48,48,48,48,48,48,47,47,47,47,47,47,48,49,49,50,51,52,52,52,52,52,52,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,57,59,61,63,65,67,70,72,75,78,80,83,85,88,90,92,94,95,96,97,98,98,98,97,96,95,93,90,88,85,81,78,75,72,70,68,67,67,68,69,71,74,77,80,84,87,89,92,93,95,95,96,96,95,95,94,94,94,94,94,94,95,95,96,96,97,97,97,96,95,94,93,91,90,88,86,85,83,82,80,79,77,76,74,72,69,67,64,61,59,57,56,56,57,58,60,62,64,66,67,68,69,69,69,69,68,68,67,66,66,65,64,64,64,64,63,64,64,64,65,65,66,66,66,66,65,64,62,60,58,56,54,52,50,49,47,46,46,45,45,45,45,46,46,47,47,48,48,49,50,50,51,51,52,52,52,52,52,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,54,54,55,56,57,58,60,61,63,65,68,70,72,73,75,76,76,76,75,74,72,69,65,61,57,53,48,44,41,37,35,33,32,32,33,34,36,39,42,45,49,53,57,61,64,68,71,75,78,81,84,86,89,91,93,94,96,97,97,98,98,98,97,96,94,92,90,87,84,80,77,74,71,69,68,67,67,68,70,72,75,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,83,81,80,78,77,75,73,71,69,66,63,60,58,57,56,56,57,58,60,62,64,66,68,69,69,69,69,69,68,67,67,66,65,65,64,64,64,63,63,64,64,64,65,65,66,66,66,66,65,64,62,60,58,56,54,52,50,48,47,46,46,45,45,45,45,46,46,46,47,48,48,49,49,50,50,51,51,51,51,51,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,54,55,56,58,59,61,63,65,68,70,72,74,75,76,76,76,75,73,71,68,64,60,56,51,47,43,40,37,34,33,32,32,33,34,37,39,43,46,50,54,58,62,65,69,72,76,79,82,84,87,89,91,93,95,96,97,98,98,98,98,97,96,94,92,89,87,83,80,77,73,70,66,63,61,59,57,55,53,52,51,51,50,50,50,50,51,51,52,54,55,56,57,58,59,59,60,60,60,61,61,61,61,61,60,60,60,59,58,58,57,56,56,56,56,56,57,58,59,60,61,62,63,64,64,65,66,66,66,66,67,67,67,67,67,67,68,68,69,69,70,70,71,71,72,73,73,73,74,74,74,75,75,75,75,75,75,75,75,76,76,76,77,78,79,80,82,83,85,87,90,92,94,96,98,100,102,103,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,106,106,105,104,103,102,100,98,96,94,92,89,87,85,83,81,79,78,77,76,75,75,75,74,74,74,74,73,73,73,72,72,72,71,71,70,70,69,69,69,68,68,68,67,67,67,67,67,67,68,68,69,70,71,72,73,74,74,75,76,76,76,76,76,75,74,73,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,70,71,73,75,78,80,82,84,86,87,88,88,87,86,84,82,79,76,72,69,66,63,60,58,56,55,53,52,51,51,50,50,51,51,52,53,54,55,56,57,58,59,60,60,61,61,61,60,60,60,60,59,59,59,59,59,59,60,60,60,61,61,62,62,62,63,63,63,63,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,65,65,65,65,65,66,66,66,66,66,67,67,67,68,68,69,69,70,71,72,72,73,74,75,76,76,76,76,76,75,75,74,74,73,73,72,72,72,71,71,71,71,71,71,71,71,71,71,71,72,72,72,73,73,73,73,73,73,72,71,70,68,66,64,62,60,58,56,55,54,53,52,52,52,52,52,52,52,53,53,54,56,57,59,61,64,66,68,70,72,73,74,74,75,74,74,73,72,72,71,70,69,68,68,67,66,66,65,64,64,63,62,62,61,61,61,60,60,60,60,60,59,59,59,59,59,59,60,60,60,60,61,61,62,62,63,64,64,65,66,67,68,68,69,69,70,70,70,71,71,71,71,71,71,72,72,73,73,74,74,75,76,76,76,77,76,76,76,75,74,73,72,71,70,69,69,68,68,67,67,67,66,66,66,66,66,66,66,65,65,65,65,65,65,65,65,66,66,66,67,68,68,69,70,71,71,71,71,71,70,70,68,67,66,65,64,64,63,64,64,65,66,68,69,70,72,73,74,75,75,76,76,77,77,77,77,78,78,79,80,81,82,83,85,86,88,89,90,91,91,91,91],[90,88,86,83,80,77,74,71,68,66,64,62,60,59,59,58,58,58,59,60,61,62,64,67,69,72,76,79,83,86,89,91,93,95,96,96,96,96,95,94,93,92,91,90,90,90,90,90,91,91,92,93,94,95,96,96,96,96,95,93,92,89,87,84,80,77,74,71,68,66,64,62,61,61,60,60,61,62,63,64,65,66,67,68,69,70,71,71,71,71,71,71,70,69,68,66,64,63,61,59,57,56,55,54,54,53,53,53,52,52,52,52,52,52,52,52,52,52,52,52,53,53,53,54,54,55,57,58,61,63,66,69,72,75,78,81,84,86,87,89,90,90,90,90,89,88,87,86,84,83,81,79,77,75,73,70,68,66,65,63,61,60,59,58,57,56,56,56,56,56,56,57,57,57,58,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,57,55,53,51,47,44,39,34,29,24,19,15,12,11,11,13,17,21,26,32,37,43,48,53,58,62,65,68,70,71,71,70,69,68,66,65,63,61,59,58,57,56,55,55,55,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,55,56,56,57,58,58,59,60,61,62,63,64,64,65,66,67,68,69,70,71,72,73,75,76,78,79,81,83,85,87,89,90,92,93,95,96,97,97,98,99,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,70,67,65,63,61,60,59,59,59,59,58,58,58,58,59,59,59,60,61,63,64,65,67,68,69,70,71,71,72,72,72,72,70,69,66,63,59,54,49,44,39,33,28,24,19,16,12,9,6,4,1,-1,-3,-4,-6,-7,-8,-9,-9,-10,-10,-9,-9,-8,-7,-6,-5,-4,-2,1,3,7,10,14,18,22,26,30,34,39,43,47,50,53,55,57,58,59,59,60,60,60,60,60,59,59,59,58,58,57,57,56,55,55,54,54,53,53,52,52,52,52,52,52,52,53,53,53,53,54,54,54,54,54,54,54,55,55,55,55,55,56,56,57,57,58,59,60,62,63,65,66,68,70,71,73,74,76,77,78,79,81,82,83,84,85,87,88,89,90,91,93,94,95,96,97,97,98,98,99,99,99,99,99,99,98,97,96,95,93,90,88,85,81,78,75,71,68,66,64,62,61,60,59,59,59,59,58,58,58,57,57,57,57,57,57,57,58,58,59,59,60,61,62,63,65,66,68,70,73,76,79,82,86,90,94,97,100,103,105,107,107,107,106,104,101,98,94,89,84,79,74,69,64,59,55,52,48,45,42,40,37,35,33,31,30,28,27,25,24,23,23,22,22,21,21,21,21,21,21,21,21,21,21,22,22,22,23,24,25,26,28,30,32,35,37,41,44,47,51,54,58,62,65,69,72,76,80,83,87,90,94,97,100,103,105,107,109,110,112,112,113,113,114,113,113,113,112,112,111,110,108,107,106,104,103,101,100,99,98,97,96,95,94,94,93,93,92,92,92,92,92,91,91,91,91,91,91,91,91,91,92,92,92,93,93,94,94,94,95,95,95,94,93,92,90,88,85,82,79,76,73,71,68,67,65,65,64,65,66,67,69,70,72,73,75,76,76,77,77,77,76,76,75,74,73,72,71,70,69,67,66,65,64,63,62,62,62,62,62,62,63,63,64,65,66,68,69,70,70,71,71,71,71,70,69,67,65,62,59,55,50,46,41,37,32,28,25,22,19,17,14,12,11,9,7,5,3,1,-1,-2,-4,-6,-7,-9,-10,-11,-12,-13,-13,-14,-14,-15,-15,-15,-15,-15,-15,-15,-15,-15,-16,-16,-16,-16,-17,-17,-18,-19,-20,-21,-22,-23,-24,-25,-27,-28,-29,-31,-32,-32,-33,-33,-33,-32,-31,-29,-27,-25,-22,-19,-17,-14,-12,-10,-8,-7,-6,-5,-5,-5,-5,-5,-6,-6,-6,-7,-7,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-11,-11,-12,-13,-14,-14,-16,-17,-18,-19,-20,-21,-22,-23,-24,-25,-25,-26,-26,-26,-25,-25,-24,-23,-22,-21,-20,-19,-18,-17,-17,-16,-16,-16,-16,-15,-15,-15,-16,-16,-16,-16,-17,-17,-18,-19,-20,-21,-22,-24,-25,-26,-28,-29,-30,-31,-32,-33,-33,-33,-32,-31,-29,-27,-25,-23,-20,-17,-15,-12,-10,-8,-7,-6,-5,-5,-5,-5,-5,-5,-6,-6,-7,-7,-8,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-11,-11,-12,-13,-13,-14,-15,-16,-17,-18,-19,-19,-19,-19,-18,-16,-13,-9,-4,1,7,14,20,26,31,36,40,43,46,48,50,51,53,54,56,57,59,60,62,64,66,68,70,72,74,76,79,81,83,85,87,89,90,92,93,95,96,97,98,98,99,99,99,99,99,98,98,97,95,93,91,89,86,83,79,76,73,70,68,67,66,66,66,67,69,71,73,75,77,79,80,81,82,82,82,81,80,79,77,76,74,73,71,69,68,66,65,63,62,61,61,60,60,60,61,61,62,63,64,65,66,67,68,69,71,71,72,73,73,73,72,71,70,67,65,62,58,55,51,48,44,41,39,36,33,31,28,25,22,18,14,9,4,-1,-6,-11,-16,-20,-23,-26,-28,-30,-31,-32,-33,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-34,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-30,-30,-29,-28,-27,-25,-21,-16,-8,3,16,30,44,57,68,75,81,84,85,86,86,86,85,85,84,84,83,83,82,82,82,81,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,82,82,82,82,81,79,77,75,71,67,61,54,45,35,24,12,0,-10,-18,-24,-28,-31,-33,-34,-34,-35,-35,-35,-35,-35,-35,-34,-34,-34,-34,-34,-33,-33,-32,-32,-31,-31,-30,-30,-30,-30,-30,-29,-29,-28,-26,-22,-17,-10,0,13,27,42,55,66,74,80,83,85,86,86,86,86,85,84,84,83,83,82,82,82,82,81,81,81,81,81,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,80,81,81,81,81,81,81,81,81,82,82,82,83,83,83,83,82,81,80,77,75,71,67,62,58,54,50,47,44,43,42,42,43,43,44,45,46,46,47,48,49,50,51,53,55,57,59,61,63,65,67,70,72,74,76,78,80,82,85,86,88,90,92,93,95,96,97,97,98,98,99,99,99,99,98,98,97,95,94,92,89,86,83,80,76,73,69,66,63,60,57,55,52,50,48,46,44,42,40,39,38,37,37,37,37,38,40,41,44,46,48,50,52,54,55,57,57,58,58,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,58,58,58,58,57,57,57,57,57,57,58,58,59,59,60,61,62,63,64,66,67,68,69,70,71,72,73,73,74,74,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,75,74,74,73,73,72,71,71,70,69,69,68,67,67,67,66,66,66,66,65,65,65,65,65,65,65,65,65,65,65,65,65,65,66,66,66,66,67,67,67,68,68,68,69,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,68,67,65,64,63,62,62,62,61,62,62,63,64,65,66,68,69,71,73,75,77,79,81,83,85,86,87,88,88,87,85,83,81,78,74,71,67,64,61,57,54,51,48,45,42,38,35,32,29,27,25,24,24,24,25,26,28,31,34,37,41,44,47,50,52,54,56,58,59,60,62,63,64,66,67,69,70,71,73,74,75,76,76,77,77,78,78,78,78,78,78,78,79,79,79,79,79,79,80,80,80,80,80,81,81,81,81,81,81,82,82,82,82,82,82,82,82,82,82,82,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,82,82,82,82,82,82,82,82,82,82,81,81,81,81,80,80,80,80,79,79,79,79,79,78,78,78,78,78,78,78,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,79,78,78,78,78,78,77,77,77,76,76,75,75,74,73,71,70,68,66,64,63,61,60,59,58,57,57,57,58,59,60,61,61,62,63,63,63,62,62,62,62,62,63,64,66,68,71,74,77,80,84,87,91,94,97,100,102,105,108,110,112,114,116,118,119,119,120,120,120,120,120,119,119,119,119,120,120,120,120,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,121,120,120,120,120,120,119,119,119,119,119,119,118,117,115,113,110,107,103,99,95,91,87,84,81,78,76,74,73,71,70,68,67,65,64,63,62,62,61,61,61,61,62,62,63,64,65,67,68,70,71,73,75,77,80,82,84,85,87,87,88,87,86,84,82,79,76,73,69,67,64,62,60,58,57,56,54,53,50,48,45,42,38,34,30,27,23,20,17,15,12,10,7,5,2,0,-3,-6,-8,-10,-12,-14,-14,-14,-14,-12,-10,-6,-2,3,10,16,23,30,38,45,51,57,63,69,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,104,103,102,100,98,95,91,86,81,75,68,61,54,47,40,33,26,19,12,6,1,-3,-6,-8,-8,-7,-5,-1,4,10,16,23,30,38,45,51,57,63,69,73,78,82,86,89,92,94,96,98,100,101,102,103,104,104,105,105,105,105,105,105,105,104,103,102,100,97,94,90,85,80,74,67,60,53,46,38,31,24,17,11,5,0,-4,-6,-8,-8,-7,-4,0,5,11,18,25,32,39,46,52,59,64,70,74,79,83,86,89,92,94,97,99,100,102,103,104,105,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,106,105,104,103,101,98,95,91,86,80,75,69,63,56,50,44,38,32,26,20,14,9,5,1,-1,-3,-2,-1,2,6,11,16,21,26,31,35,40,43,47,50,53,56,59,63,66,69,73,76,79,82,85,88,90,92,94,96,97,98,98,99,99,99,99,99,99,99,99,98,97,96,95,93,90,88,85,81,78,75,72,69,66,64,62,60,58,57,55,53,50,48,45,42,38,35,33,31,30,29,28,28,28,28,29,29,30,31,33,35,37,40,43,46,49,51,53,54,54,54,54,54,53,52,51,50,49,49,48,47,47,47,46,46,46,46,46,46,47,47,48,49,50,51,53,54,56,58,59,61,62,62,62,62,61,60,59,57,56,54,52,49,47,46,44,43,42,42,43,45,47,50,53,56,59,61,63,64,65,65,65,65,65,65,65,65,65,65,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,63,63,62,61,60,59,58,56,55,54,52,51,50,49,49,48,48,48,48,48,48,48,48,48,48,48,48,48,47,47,47,47,47,47,48,48,49,50,50,51,52,52,52,52,52,51,51,50,49,48,48,47,47,47,47,47,47,48,49,50,51,52,54,56,58,60,62,64,66,69,71,74,76,79,82,84,86,89,91,93,94,96,97,98,98,98,98,97,96,94,92,89,86,83,80,76,73,70,67,65,63,61,59,58,56,54,52,49,46,43,40,37,34,32,30,29,29,28,28,28,29,29,30,31,32,34,36,39,42,44,47,50,52,53,54,54,54,54,53,52,51,50,50,49,48,48,47,47,46,46,46,46,46,46,46,46,46,46,46,45,45,45,45,45,45,45,45,45,46,46,46,46,47,47,48,49,50,50,51,52,53,54,55,55,56,57,58,59,60,60,61,62,63,63,64,65,65,66,66,67,67,67,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,68,67,67,66,65,65,64,63,62,61,60,59,58,57,56,55,54,53,52,51,50,50,49,48,48,47,47,47,47,46,46,47,47,47,48,48,49,50,51,51,52,52,52,52,52,51,50,49,49,48,47,47,47,47,47,47,48,48,49,50,52,53,55,57,59,61,63,65,67,70,72,75,78,80,83,85,88,90,92,94,95,96,97,98,98,98,97,96,95,93,90,88,85,81,78,75,72,70,68,67,67,68,69,71,74,77,80,84,87,89,92,93,95,95,96,96,95,95,94,94,94,94,94,94,95,95,96,96,97,97,97,96,95,94,93,91,90,88,86,85,83,82,80,79,77,76,74,72,69,67,64,61,59,57,56,56,57,58,60,62,64,66,67,68,69,69,69,69,68,68,67,66,66,65,64,64,64,63,63,64,64,64,65,65,66,66,66,66,65,64,63,61,59,56,54,52,50,49,47,46,46,45,45,45,45,45,46,46,47,47,48,49,49,50,50,50,51,51,51,51,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,52,53,53,54,55,56,57,59,61,63,65,67,69,71,73,75,76,76,76,75,74,72,69,65,61,57,53,48,44,41,37,35,33,32,32,33,34,36,39,42,45,49,53,57,61,64,68,71,75,78,81,84,86,89,91,93,94,96,97,97,98,98,98,97,96,94,92,90,87,84,80,77,74,71,69,68,67,67,68,70,72,75,78,81,85,88,90,92,94,95,96,96,96,95,95,94,94,94,94,94,94,95,96,96,97,97,97,96,96,95,94,92,91,89,87,86,84,83,81,80,78,77,75,73,71,69,66,63,60,58,57,56,56,57,58,60,62,64,66,68,69,69,69,69,69,68,67,67,66,65,65,64,64,64,63,64,64,64,64,65,65,66,66,66,66,65,63,62,60,58,56,53,51,50,48,47,46,46,45,45,45,45,46,46,47,47,48,49,49,50,50,51,51,52,52,52,52,52,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,53,54,54,55,56,57,58,60,62,64,66,68,70,72,74,75,76,76,76,75,73,71,68,64,60,56,52,47,43,40,37,34,33,32,32,33,34,37,39,43,46,50,54,58,62,65,69,72,76,79,82,84,87,89,91,93,95,96,97,98,98,98,98,97,96,94,92,89,87,83,80,77,73,70,66,63,61,59,57,55,53,52,51,51,50,50,50,50,51,51,52,54,55,56,57,58,59,59,60,60,60,61,61,61,61,61,60,60,60,59,58,58,57,56,56,56,56,56,57,58,59,60,61,62,63,64,64,65,66,66,66,66,67,67,67,67,67,67,68,68,69,69,70,70,71,71,72,73,73,73,74,74,74,75,75,75,75,75,75,75,75,76,76,76,77,78,79,80,82,83,85,87,90,92,94,96,98,100,102,103,104,105,106,106,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,107,106,106,105,104,103,102,100,98,96,94,92,89,87,85,83,81,79,78,77,76,75,75,75,74,74,74,74,73,73,73,72,72,72,71,71,70,70,69,69,69,68,68,68,67,67,67,67,67,67,68,68,69,70,71,72,73,74,74,75,76,76,76,76,76,75,74,73,72,71,70,68,67,65,64,63,62,62,62,62,62,63,64,65,66,68,70,71,73,75,78,80,82,84,86,87,88,88,87,86,84,82,79,76,72,69,66,63,60,58,56,55,53,52,51,51,50,50,51,51,52,53,54,55,56,57,58,59,60,60,61,61,61,60,60,60,60,59,59,59,59,59,59,60,60,60,61,61,62,62,62,63,63,63,63,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,65,65,65,65,65,66,66,66,66,66,67,67,67,68,68,69,69,70,71,72,72,73,74,75,76,76,76,76,76,75,75,74,74,73,73,72,72,72,71,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,65,64,63,63,62,61,61,60,60,60,60,60,59,59,59,59,59,59,60,60,60,60,60,61,61,62,62,63,63,64,65,65,66,67,68,68,69,70,71,72,73,73,74,75,75,75,75,74,73,72,70,68,66,64,61,59,57,56,55,54,53,52,52,52,52,52,52,52,53,54,55,56,58,60,62,64,66,68,70,71,72,73,73,73,73,73,72,72,72,72,71,71,71,72,72,72,73,73,74,74,75,76,76,76,77,76,76,76,75,74,73,72,71,70,69,69,68,68,67,67,67,66,66,66,66,66,66,66,65,65,65,65,65,65,65,65,66,66,66,67,68,68,69,70,71,71,71,71,71,70,70,68,67,66,65,64,64,63,64,64,65,66,68,69,70,72,73,74,75,75,76,76,77,77,77,77,78,78,79,80,81,82,83,85,86,88,89,90,91,91,91,91]]]},vt=i=>new B(i[0],i[1],i[2]),Un=Math.PI/180,Nt=(i,e,t)=>Math.min(t,Math.max(e,i)),En=(i=[0,0,0])=>new an().setFromEuler(new mn(i[0]*Un,i[1]*Un,i[2]*Un,"YXZ")),Of=i=>new B(.5*i,-.3,.8).normalize(),Bf=(i,e)=>{const t=Of(e),n=new B(0,-1,0);return n.addScaledVector(t,-n.dot(t)).normalize(),n.applyQuaternion(new an().setFromUnitVectors(t,i))},kf=(i,e,t)=>Bf(i,t).applyAxisAngle(i,t*e);function Hi(i,e,t,n){const r=(s,a)=>{const o=s.clone().normalize(),l=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new rt().makeBasis(new B().crossVectors(o,l),o,l)};return new an().setFromRotationMatrix(r(t,n).multiply(r(i,e).transpose()))}async function Gf(i,e){return i.maps={},await Promise.all(Object.entries(e).map(async([t,n])=>{const r=await new vc().loadAsync(n);r.flipY=!1,r.colorSpace="",r.anisotropy=4,t==="id"&&(r.magFilter=r.minFilter=1003,r.generateMipmaps=!1),i.maps[t]=r})),i}async function zf(i){const e=async(r,s)=>{const a=await fetch(i+r);if(!a.ok)throw new Error(r+" "+a.status);return a[s]()},[t,n]=await Promise.all([e("body.json","json"),e("body.bin","arrayBuffer")]);return Gf(Hf(t,new Uint8Array(n)),{n:i+"skin-n.webp",e:i+"skin-e.webp",id:i+"skin-id.png"})}function Hf(i,e){const t=typeof e=="string"?Uint8Array.from(atob(e),s=>s.charCodeAt(0)):e,n={uint32:Uint32Array,uint16:Uint16Array,int16:Int16Array,int8:Int8Array,uint8:Uint8Array},r={};for(const[s,[a,o,l]]of Object.entries(i.buffers))r[s]=new n[l](t.buffer,a,o);return{meta:i,buf:r}}const Cr=(i,e)=>{const t=new Float32Array(i.length);for(let n=0;n<t.length;n++)t[n]=i[n]*e;return t};function To(i,e){const t=new Si({roughness:e?.9:.5,metalness:0,side:e?2:0});return t.normalMap=i.maps.n,t.normalScale.setScalar(e?.38:1.25),t.onBeforeCompile=n=>{Object.assign(n.uniforms,i.shared),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float cut; varying float vCut; varying float vSide; varying vec2 vMap;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMap = uv; vCut = cut; vSide = position.x;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying float vCut; varying float vSide; varying vec2 vMap; uniform sampler2D tId, tEdge; uniform float uGlow[24]; uniform float uGlowR[24]; uniform vec3 uMain, uHelp, uGroove, uTrim; uniform float uPulse; vec2 lit; vec3 edge3;`).replace("#include <color_fragment>",`#include <color_fragment>
        ${e?"if (vCut < 0.0) discard;":"if (vCut > 0.10) discard;"} // skin well under the clothes is not drawn, so it can never poke through
        edge3 = texture2D(tEdge, vMap${e?", 3.6":""}).rgb;
        int gi = int(floor(texture2D(tId, vMap).r * 25.5 + 0.5)); float gv = gi < 24 ? (vSide >= 0.0 ? uGlow[gi] : uGlowR[gi]) : 0.0;
        // strongest in the belly of the muscle, fading out toward its edges, like heat
        float heat = smoothstep(0.02, ${e?"0.80":"0.55"}, edge3.g) * (0.62 + 0.38 * smoothstep(0.0, 0.5, edge3.r));
        lit = vec2(gv > 0.75 ? 1.0 : 0.0, gv > 0.25 && gv < 0.75 ? 1.0 : 0.0) * heat * ${e?"0.62":"1.0"};
        ${e?"":"diffuseColor.rgb = mix(diffuseColor.rgb, uGroove, edge3.b * 0.55);"}
        ${e?"diffuseColor.rgb = mix(uTrim, diffuseColor.rgb, smoothstep(0.030, 0.042, vCut)); diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(0.0, 0.012, abs(vCut - 0.10));":""}
        diffuseColor.rgb = mix(diffuseColor.rgb, uHelp * 0.62, lit.y * 0.88);
        diffuseColor.rgb = mix(diffuseColor.rgb, uMain * 0.62, lit.x * 0.94);
        diffuseColor.rgb *= 1.0 - (lit.x + lit.y) * edge3.b * ${e?"0.2":"0.45"};`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimE = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.0);
        totalEmissiveRadiance += uMain * lit.x * (1.0 - 0.6 * edge3.b) * (0.20 * uPulse * lit.x + 0.45 * rimE) + uHelp * lit.y * (1.0 - 0.6 * edge3.b) * (0.09 * uPulse * lit.y + 0.25 * rimE);`)},t}class Vf{constructor({meta:e,buf:t,maps:n},r,s){this.sex=r,this.groups=e.groups,this.verts=e.verts,this.joints=t.joints,this.uni={uMain:{value:new Xe},uHelp:{value:new Xe},uPulse:{value:1},uGroove:{value:new Xe},uTrim:{value:new Xe},uGlow:{value:new Float32Array(24)},uGlowR:{value:new Float32Array(24)},tId:{value:n.id},tEdge:{value:n.e}};const a=(_,M,m,p)=>{const S=new on;return S.setIndex(new kt(_,1)),S.setAttribute("position",new kt(Cr(M,2/32767),3)),S.setAttribute("normal",new kt(Cr(m,1/127),3)),S.setAttribute("uv",new kt(Cr(t.uv,1/65535),2)),S.setAttribute("cut",new kt(p,1)),S.setAttribute("skinIndex",new kt(t.joints,4)),S.setAttribute("skinWeight",new kt(t.weights,4,!0)),S},o=Cr(t[r+"_cut"],1/127),l=e[r].head.map(vt);this.rest={},this.b={};const c=e.bones.map((_,M)=>{const m=new qo;return m.name=_.n,this.rest[_.n]=l[M],this.b[_.n]=m,m});e.bones.forEach((_,M)=>{_.p>=0?(c[_.p].add(c[M]),c[M].position.copy(l[M]).sub(l[_.p])):c[M].position.copy(l[M])});const h={maps:n,shared:this.uni};this.mat=To(h,!1),this.clothMat=To(h,!0),this.mesh=new Va(a(t.index,t[r+"_pos"],t[r+"_nor"],o),this.mat),this.cloth=new Va(a(t[r+"_cidx"],t[r+"_cpos"],t[r+"_cnor"],o),this.clothMat),this.root=new vi,this.root.add(c[0],this.mesh,this.cloth),this.root.updateMatrixWorld(!0);const d=new Xs(c);for(const _ of[this.mesh,this.cloth])_.frustumCulled=!1,_.castShadow=!0,_.receiveShadow=!0,_.bind(d);const u=_=>l[e.bones.findIndex(M=>M.n===_)];this.k=u("thigh_l").y/.944,this.setLook(s);const g=this.rest;this.lim={};for(const _ of["l","r"]){const M=g["upperarm_"+_],m=g["lowerarm_"+_],p=g["hand_"+_],S=m.clone().sub(M),A=p.clone().sub(m),b=A.clone().addScaledVector(S,-A.dot(S)/S.lengthSq()).negate(),w=g["middle_01_"+_].clone().sub(p),y=g["pinky_01_"+_].clone().sub(g["index_01_"+_]),f=new B().crossVectors(w,y).normalize();f.y>0&&f.negate(),this.lim["arm_"+_]={up:S,lo:A,pole:b.normalize(),mid:w,palm:f,across:y.normalize()};const E=this.lim["arm_"+_];E.fwd=w.clone().addScaledVector(f,-w.dot(f)).normalize(),E.rad=new B().crossVectors(E.fwd,f),E.rad.dot(y)>0&&E.rad.negate(),E.fin={};const D=Object.fromEntries(e.bones.map((L,O)=>[L.n,vt(e[r].tail[O])]));for(const L of["index","middle","ring","pinky","thumb"]){const O=[1,2,3].map(k=>g[`${L}_0${k}_${_}`]).concat(D[`${L}_03_${_}`]);E.fin[L]=[0,1,2].map(k=>{const X=O[k+1].clone().sub(O[k]).normalize(),N=X.clone().addScaledVector(f,-X.dot(f)).normalize();return{d:X,flat:N,flex:Math.asin(Nt(X.dot(f),-1,1))/Un}})}const R=g["thigh_"+_],U=g["calf_"+_],C=g["foot_"+_];this.lim["leg_"+_]={up:U.clone().sub(R),lo:C.clone().sub(U),pole:new B(0,0,1),ball:g["ball_"+_].clone().sub(C)}}}setLook(e){this.mat.color.set(e.body),this.clothMat.color.set(e.cloth),this.uni.uTrim.value.set(e.trim),this.uni.uGroove.value.set(e.groove),this.uni.uMain.value.set(e.main),this.uni.uHelp.value.set(e.help)}setMuscles(e,t){const n=(r,s,a)=>r.includes(s)||r.includes(a+":"+s);this.groups.forEach((r,s)=>{for(const[a,o]of[["l",this.uni.uGlow],["r",this.uni.uGlowR]])o.value[s]=n(e,r,a)?1:n(t,r,a)?.5:0})}_fk(e,t){const n=this.b[e],r=n.parent.name;this.W[e]=t,this.P[e]=this.rest[e].clone().sub(this.rest[r]).applyQuaternion(this.W[r]).add(this.P[r])}_limb(e,t,n,r){const s=this.lim[e+"_"+t],[a,o]=e==="arm"?["upperarm_","lowerarm_","hand_"]:["thigh_","calf_","foot_"],l=this.P[a+t],c=s.up.length(),h=s.lo.length(),d=n.clone().sub(l),u=d.length(),g=Nt(u,Math.abs(c-h)*1.05+.02,(c+h)*.9985);u>(c+h)*1.004&&this.miss.push(`${e}_${t} short ${((u-c-h)*100).toFixed(1)}cm`),d.normalize();const _=r.clone().addScaledVector(d,-r.dot(d)).normalize(),M=Nt((c*c+g*g-h*h)/(2*c*g),-1,1),m=l.clone().addScaledVector(d,c*M).addScaledVector(_,c*Math.sqrt(1-M*M)),p=l.clone().addScaledVector(d,g);return this._fk(a+t,Hi(s.up,s.pole,m.clone().sub(l),_)),this._fk(o+t,Hi(s.lo,s.pole,p.clone().sub(m),_)),this.bend[e+"_"+t]=180-Math.acos(Nt((c*c+h*h-g*g)/(2*c*h),-1,1))/Un,p}pose(e,t){var c,h;t&&this._for!==t&&(this._for=t,this.pose({...t,anchor:!0}));const n=this.k,r=()=>new an;this.W={Root:r()},this.P={Root:new B},this.miss=[],this.bend={};const s=this.W,a=this.P;this.rest;const o=d=>{s.pelvis=En(e.pr),a.pelvis=d;const u=e.sp??[0,0,0],g=e.nk??[0,0,0];let _=s.pelvis;for(const[M,m]of[["spine_01",.3],["spine_02",.3],["spine_03",.4]])_=_.clone().multiply(En(u.map(p=>p*m))),this._fk(M,_);this._fk("neck_01",_.clone().multiply(En(g.map(M=>M*.5)))),this._fk("head",s.neck_01.clone().multiply(En(g.map(M=>M*.5))));for(const M of["l","r"])this._fk("clavicle_"+M,_.clone()),this._fk("upperarm_"+M,_.clone()),this._fk("thigh_"+M,s.pelvis.clone())};if(o(e.p?vt(e.p).add(new B(0,this.sex==="female"?e.fy??0:0,0)).multiplyScalar(n):new B),e.line){const d=this.lim.leg_l,u=En(e.l.r),g=.014*n-d.ball.clone().applyQuaternion(u).y,_=vt(e.l.d).normalize().multiplyScalar((d.up.length()+d.lo.length())*.997);let M=5,m=100;for(let A=0;A<22;A++){const b=(M+m)/2;e={...e,pr:[b,0,0]},o(new B);const w=a.upperarm_l.clone().add(a.upperarm_r).multiplyScalar(.5);o(new B(0,e.line*n,0).sub(w).add(a.pelvis)),this._ank=_.clone().applyQuaternion(s.pelvis).add(a.thigh_l),this._ank.y>g?m=b:M=b}const p=this._ank.z+d.ball.clone().applyQuaternion(u).z;e.anchor&&(this._toeZ=p);const S=(this._toeZ??p)-p;for(const A of Object.keys(a))A!=="Root"&&(a[A].z+=S)}if(e.sh){const d=a.upperarm_l.clone().add(a.upperarm_r).multiplyScalar(.5);o(vt(e.sh).multiplyScalar(n).sub(d).add(a.pelvis))}const l=e.l.onKnee?["r","l"]:["l","r"];for(const d of l){const u=e[d],g=d==="l"?"r":"l",_=this.lim["leg_"+d];let M=u.shin===void 0?En(u.r):null,m;if(u.a)m=vt(u.a).multiplyScalar(n);else if(u.ball)m=vt(u.ball).multiplyScalar(n).sub(_.ball.clone().applyQuaternion(M));else if(u.kn){const p=a["thigh_"+d],S=_.up.length(),A=_.lo.length(),b=u.kn[0]*n,w=u.kn[1]*n,y=u.kn[2]*n,f=p.z-Math.sqrt(Math.max(.001,S*S-(b-p.x)**2-(w-p.y)**2));m=new B(b,y,f-Math.sqrt(A*A-(y-w)**2))}else if(u.floor){const p=a["thigh_"+d],S=u.floor[0]*n,A=u.floor[1]*n+p.z,b=(_.up.length()+_.lo.length())*.997;m=new B(p.x+(u.floor[2]??-1)*Math.sqrt(Math.max(.01,b*b-(S-p.y)**2-(A-p.z)**2)),S,A)}else u.d?m=vt(u.d).normalize().multiplyScalar((_.up.length()+_.lo.length())*.997).applyQuaternion(s.pelvis).add(a["thigh_"+d]):u.h?m=vt(u.h).multiplyScalar(n).add(a["thigh_"+d]):m=a["calf_"+g].clone().add(vt(u.onKnee).multiplyScalar(n));this._limb("leg",d,m,vt(u.k??[0,0,1])),M||(M=s["calf_"+d].clone().multiply(En([u.shin,0,0]))),this._fk("foot_"+d,M),this._fk("ball_"+d,u.ball||u.toe!==void 0?En([u.toe??0,((c=u.r)==null?void 0:c[1])??0,0]):M.clone())}this._mid=a.upperarm_l.clone().add(a.upperarm_r).multiplyScalar(.5);for(const d of["l","r"]){const u=e["h"+d],g=this.lim["arm_"+d],_=s.spine_03,M=d==="l"?1:-1,m=_.clone().invert(),p=a["upperarm_"+d].clone(),S=N=>{const W=this.sex==="female"?N.hipF??N.hip:N.hip;let H,K=N.f&&vt(N.f),re=N.n&&vt(N.n),ge=vt(N.e);if(N.c)return{pos:vt(N.c).multiplyScalar(this.sex==="female"?n*.965:n),F:K,N:re,pole:ge};if(N.j)return{pos:this._mid.clone().sub(p).applyQuaternion(m).add(vt(N.j).multiply(this.sex==="female"?new B(1,.965,.965):new B(1,1,1)).multiplyScalar(n)),F:K,N:re,pole:ge};if(N.th){const Ge=s["thigh_"+d],Y=this.lim["leg_"+d].up.clone().applyQuaternion(Ge),ee=new B(0,0,1).applyQuaternion(Ge);ee.addScaledVector(Y,-ee.dot(Y)/Y.lengthSq()).normalize(),H=a["thigh_"+d].clone().addScaledVector(Y,N.th[0]).addScaledVector(ee,N.th[1]*n).add(new B(M*N.th[2]*n,0,0)),K=Y.clone().normalize().addScaledVector(ee,-.1),re=ee.negate()}else N.head?(H=vt(N.head).multiplyScalar(n).applyQuaternion(s.head).add(a.head),K.applyQuaternion(s.head),re.applyQuaternion(s.head)):W?H=vt(W).multiplyScalar(n).applyQuaternion(s.pelvis).add(a.pelvis):N.w?H=vt(this.sex==="female"?N.wF??N.w:N.w).multiplyScalar(n):H=vt(N.s).multiplyScalar(n).add(p);return N.hipRot&&(K.applyQuaternion(s.pelvis),re.applyQuaternion(s.pelvis),ge.applyQuaternion(s.pelvis)),N.loc&&ge.applyQuaternion(_),{pos:H.sub(p).applyQuaternion(m),F:K==null?void 0:K.applyQuaternion(m),N:re==null?void 0:re.applyQuaternion(m),pole:ge.applyQuaternion(m),fixed:N.s&&H}};let A,b=[[u.hand??"rest",1]];if(u.mix){const N=u.mix.map(([ee,fe])=>[S(ee),fe]),W=ee=>N.reduce((fe,[ye,pe])=>fe.addScaledVector(ye[ee],pe),new B),H=N.reduce((ee,[fe,ye])=>ee+fe.pos.length()*ye,0),K=u.mix.every(([ee])=>ee.w||ee.head||ee.hip),re=W("pos"),ge=re.clone().normalize().multiplyScalar(Nt(H,.1,(g.up.length()+g.lo.length())*1.18)),Ge=Nt(u.mix.reduce((ee,[fe,ye])=>ee+(fe.j||fe.tog?ye:0),0),0,1);A={pos:K?re:ge.lerp(re,Ge),F:W("F").normalize(),N:W("N").normalize(),pole:W("pole")},b=u.mix.map(([ee,fe])=>[ee.hand??"rest",fe]);const Y=(h=u.mix.find(([ee])=>ee.min))==null?void 0:h[0].min;if(Y){const ee=p.clone().sub(this._mid).applyQuaternion(m).x;A.pos.x=M*Math.max(M*(A.pos.x+ee),Y*n)-ee}}else A=S(u);const w=N=>N.clone().applyQuaternion(_),y=!u.mix&&u.s,f=A.F&&w(A.F),E=A.N&&w(A.N),D=w(A.pole);e.sw&&u.mix&&D.copy(w(kf(A.pos.clone().normalize(),e.sw[d==="l"?0:1],M))),u.mix&&(this.arm={...this.arm,[d]:[A.pos.clone().normalize(),A.pole.clone()]});const R=()=>y?vt(u.s).multiplyScalar(n).add(a["upperarm_"+d]):w(A.pos).add((u.mix||u.c,p)),U=R().sub(p).applyQuaternion(m),C=U.length()/(g.up.length()+g.lo.length()),L=U.clone().normalize(),O=Nt((L.y+.25)*24,-4,28)*Nt(C*1.3-.2,.2,1)+(u.lift??0),k=Nt(L.z*14,-10,14)*Nt(C,.3,1)+(u.fwd??0);this._fk("clavicle_"+d,_.clone().multiply(En([0,-M*k,M*O]))),this._fk("upperarm_"+d,s["clavicle_"+d].clone()),this._limb("arm",d,R(),D);let X=s["lowerarm_"+d].clone();if(f){X=Hi(g.mid,g.palm,f,E);const N=g.lo.clone().applyQuaternion(s["lowerarm_"+d]).normalize(),W=X.clone().multiply(s["lowerarm_"+d].clone().invert()),H=new B(W.x,W.y,W.z).dot(N);let K=2*Math.atan2(H,W.w);K>Math.PI&&(K-=2*Math.PI),K<-Math.PI&&(K+=2*Math.PI),this.twist=this.twist||{},this.twist[d]=K/Un,s["lowerarm_"+d].premultiply(new an().setFromAxisAngle(N,K*.55))}this._fk("hand_"+d,X),this._fingers(d,X,b)}for(const[d,u]of Object.entries(this.b)){if(d==="Root"){u.position.set(0,0,0);continue}const g=u.parent.name;u.quaternion.copy(s[g]).invert().multiply(s[d]),d==="pelvis"&&u.position.copy(a.pelvis)}}_fingers(e,t,n){const r=this.lim["arm_"+e],s=n.reduce((p,[,S])=>p+Math.max(0,S),0),a=p=>{let S=null;for(const[A,b]of n){const w=Math.max(0,b)/s,y=p[A];S=Array.isArray(y)?y.map((f,E)=>((S==null?void 0:S[E])??0)+(Array.isArray(f)?0:f*w)):(S??0)+y*w}return S},o=a({edge:[40,62,72],cup:[16,34,46],pray:[1,2,3],flat:[2,4,6],open:[0,2,4],claw:[8,46,78],rest:[22,46,62],grip:[62,142,188],fist:[88,198,262]}),l=a({edge:.5,cup:.9,pray:1,flat:.15,open:-.45,claw:-.25,rest:.45,grip:.8,fist:1}),c={index:-3,middle:0,ring:2,pinky:4},h=a({edge:0,cup:0,pray:0,flat:0,open:0,claw:.5,rest:1.6,grip:1,fist:1});for(const p of["index","middle","ring","pinky"]){const S=r.fin[p][0].flat.clone().lerp(r.fwd,l).normalize();for(let A=0;A<3;A++){const b=r.fin[p][A],w=(o[A]+c[p]*h)*Un,y=S.clone().multiplyScalar(Math.cos(w)).addScaledVector(r.palm,Math.sin(w)),f=S.clone().multiplyScalar(-Math.sin(w)).addScaledVector(r.palm,Math.cos(w));this._fk(`${p}_0${A+1}_${e}`,t.clone().multiply(Hi(b.d,r.palm,y,f)))}}const d={fist:[[.78,.55,.3],[.5,.52,-.69],[.02,-.1,-.99]],grip:[[.72,.62,.32],[.5,.84,-.2],[.3,.7,-.65]],edge:[[.72,.1,.69],[.86,.1,.5],[.93,.16,.31]],cup:[[.8,.16,.57],[.94,.14,.3],[.98,.16,.1]],pray:[[.82,.08,.57],[.95,.03,.3],[.99,.02,.1]],flat:[[.72,.1,.69],[.86,.04,.51],[.95,.02,.31]],open:[[.6,.06,.8],[.7,.02,.71],[.76,0,.65]],claw:[[.62,.34,.7],[.76,.4,.5],[.86,.46,.22]],rest:[[.8,.32,.51],[.93,.28,.24],[.98,.2,.04]]},u=[0,1,2].map(p=>a(Object.fromEntries(Object.entries(d).map(([S,A])=>[S,A[p]])))),g=a({fist:[0,-.96,-.28],grip:[.3,-.75,-.6],edge:[0,.75,-.66],cup:[0,.75,-.66],pray:[0,.75,-.66],flat:[0,.75,-.66],open:[0,.75,-.66],claw:[0,.7,-.7],rest:[0,.6,-.8]}),_=a({fist:1,grip:1,edge:0,cup:0,pray:0,flat:0,open:0,claw:0,rest:0}),M=p=>r.fwd.clone().multiplyScalar(p[0]).addScaledVector(r.palm,p[1]).addScaledVector(r.rad,p[2]).normalize(),m=M([0,.62,-.78]);for(let p=0;p<3;p++){const S=1+([.45,.8,1][p]-1)*_;this._fk(`thumb_0${p+1}_${e}`,t.clone().multiply(Hi(r.fin.thumb[p].d,m,M(u[p]),m.clone().lerp(M(g),S))))}}}const kr=i=>i*i*(3-2*i);function bs(i,e,t,n){const r=(a,o)=>{const l=vt(a),c=vt(o),h=l.length(),d=c.length(),u=l.angleTo(c);if(u<.05||u>2.9)return a.map((M,m)=>M+(o[m]-M)*t);const g=Math.sin(u);return l.multiplyScalar(Math.sin((1-t)*u)/g/h).add(c.multiplyScalar(Math.sin(t*u)/g/d)).multiplyScalar(h+(d-h)*t).toArray()},s=(a,o,l)=>{if((l==="sp"||l==="nk"||l==="pr")&&(a??(a=[0,0,0]),o??(o=[0,0,0])),a===void 0)return o;if(o===void 0)return a;if(typeof a=="number")return a+(o-a)*t;if(Array.isArray(a)){if(l==="s"||l==="h")return r(a,o);const c=a.map((h,d)=>s(h,o[d]));return n&&(l==="w"||l==="ball")&&(n===!0?o[2]-a[2]:Math.abs(o[2]-a[2]))>.03&&(c[1]+=(n===!0?.055:n)*Math.sin(Math.PI*t)),c}if(typeof a=="object"){const c={};for(const h of new Set([...Object.keys(a),...Object.keys(o)]))c[h]=s(a[h],o[h],h);return c}return t<.5?a:o};return s(i,e)}const Ts=new Map;function dl(i){if(!Ts.has(i)){let e=0;const t=i.map(n=>{e+=n.d;const r=e;return e+=n.hold??0,r});Ts.set(i,{at:t,total:e})}return Ts.get(i)}const fl=i=>dl(i).total;function Wf(i,e){const{at:t,total:n}=dl(i),r=i.length;let s=(e%n+n)%n,a=r-1;for(;a>=0&&t[a]>s;)a--;a<0&&(a=r-1,s+=n);const o=i[a],l=(a+1)%r,c=i[l],h=t[a]+(o.hold??0),d=s<=h?0:Nt((s-h)/c.d,0,1),u=(a-1+r)%r,g=(l+1)%r,_=i[g],M=d*d,m=M*d,p=2*m-3*M+1,S=1-p,A=o.hold?0:(m-2*M+d)*c.d,b=c.hold?0:(m-M)*c.d,w=[0,p,S,0],y=A/(o.d+c.d),f=b/(c.d+_.d);w[0]-=y,w[2]+=y,w[1]-=f,w[3]+=f;const E=[i[u],o,c,_],D=C=>E.reduce((L,O,k)=>C(O).map((X,N)=>((L==null?void 0:L[N])??0)+X*w[k]),null),R=kr(d),U={p:D(C=>C.p)};for(const C of["pr","sp","nk"])U[C]=D(L=>L[C]??[0,0,0]);for(const C of["l","r"]){const L=o[C],O=c[C],k=L.ball.map((N,W)=>N+(O.ball[W]-N)*R),X=Math.hypot(O.ball[0]-L.ball[0],O.ball[2]-L.ball[2]);X>.05&&(k[1]+=Math.min(.09,.16*X)*Math.sin(Math.PI*d)),U[C]={ball:k,r:L.r.map((N,W)=>N+(O.r[W]-N)*R),k:D(N=>N[C].k??[0,0,1]),toe:0}}for(const C of["hl","hr"]){const L=o[C],O=c[C],k=X=>X.w||X.hip||X.head;U[C]={mix:k(L)&&k(O)?[[L,1-R],[O,R]]:E.map((X,N)=>[X[C],w[N]]).filter(([,X])=>Math.abs(X)>1e-6)}}return U}function Xf(i,e,t){const n=kr(Nt(t,0,1)),r=(a,o)=>a.map((l,c)=>l+(o[c]-l)*n),s={...e};for(const a of["p","pr","sp","nk"])s[a]=r(i[a],e[a]);for(const a of["l","r"]){s[a]={...e[a]};for(const o of["ball","r","k"])s[a][o]=r(i[a][o],e[a][o]);Math.hypot(i[a].ball[0]-e[a].ball[0],i[a].ball[2]-e[a].ball[2])>.05&&(s[a].ball[1]+=.05*Math.sin(Math.PI*Nt(t,0,1)))}i.sw&&e.sw&&(s.sw=i.sw.map((a,o)=>a+Math.atan2(Math.sin(e.sw[o]-a),Math.cos(e.sw[o]-a))*n));for(const a of["hl","hr"])s[a]={mix:[...i[a].mix.map(([o,l])=>[o,l*(1-n)]),...e[a].mix.map(([o,l])=>[o,l*n])]};return s}const As=new Map,Vi=i=>{if(!(i!=null&&i.F))return i;const e={...i};for(const[t,n]of Object.entries(i.F))e[t]=Array.isArray(n)?n:{...i[t],...n};return e};function qf(i,e,t){var n,r,s,a;if(t==="female"&&(As.has(i)||As.set(i,{...i,a:Vi(i.a),b:Vi(i.b),keys:(n=i.keys)==null?void 0:n.map(Vi),cycle:(r=i.cycle)==null?void 0:r.map(Vi),seq:(s=i.seq)==null?void 0:s.map(Vi)}),i=As.get(i)),i.seq){const o=Wf(i.seq,e*fl(i.seq)),l=!i.raw&&((a=Uf[i.id])==null?void 0:a[t==="female"?1:0]);if(l){const c=l[0].length,h=(e%1+1)%1*c,d=Math.floor(h)%c,u=h-Math.floor(h);o.sw=l.map(g=>{const _=g[d],M=g[(d+1)%c];return(_+(((M-_)%360+540)%360-180)*u)*Un})}return o}if(i.cycle){const o=i.cycle.length,l=(e%1+1)%1*o,c=Math.floor(l)%o,h=l-Math.floor(l);return bs(i.cycle[c],i.cycle[(c+1)%o],i.smooth===!1?h:kr(Nt((h-.06)/.88,0,1)),i.step)}if(i.keys){const o=i.keys.length-1,l=Nt(e,0,1)*o,c=Math.min(o-1,Math.floor(l)),h=l-c,d=i.keys[c],u=i.keys[c+1],g=bs(d,u,h);if(i.walk&&l>i.walk[0]&&l<i.walk[1]){const _=(l-i.walk[0])/(i.walk[1]-i.walk[0]),M=i.keys[i.walk[0]],m=i.keys[i.walk[1]],p=6,S=A=>{const b=_*p+A,w=Math.floor(b),y=Math.min(1,(b-w)*2);return[Nt((w+kr(y)-A)/(p-A),0,1),y<1?Math.sin(Math.PI*y)*.05:0]};for(const[A,b]of[["hl",0],["hr",.5]]){const[w,y]=S(b);g[A]={...g[A],w:M[A].w.map((f,E)=>f+(m[A].w[E]-f)*w+(E===1&&_>.01&&_<.99?y:0))}}}return g}return i.b?bs(i.a,i.b,e):{...i.a,sp:(i.a.sp??[0,0,0]).map((o,l)=>o+(l===0?(e-.5)*1.6:0))}}const pl=i=>i&&[-i[0],i[1],i[2]],ml=i=>i&&[i[0],-i[1],-i[2]],Ut=i=>{if(!i)return i;const e={...i};if(i.mix)return e.mix=i.mix.map(([t,n])=>[Ut(t),n]),e;for(const t of["a","ball","h","k","w","wF","hip","hipF","head","onKnee","kn","s","c","j","d","e","f","n"])i[t]&&(e[t]=pl(i[t]));return i.r&&(e.r=ml(i.r)),i.floor&&(e.floor=[i.floor[0],i.floor[1],-(i.floor[2]??-1)]),e},rn=i=>{const e={...i};for(const[t,n]of[["l","r"],["r","l"],["hl","hr"],["hr","hl"]])i[n]&&(e[t]=Ut(i[n]));i.F&&(e.F=rn(i.F)),i.sw&&(e.sw=[i.sw[1],i.sw[0]]);for(const t of["p","sh"])i[t]&&(e[t]=pl(i[t]));for(const t of["pr","sp","nk"])i[t]&&(e[t]=ml(i[t]));return e},Yf=i=>i.map(e=>e.startsWith("l:")?"r:"+e.slice(2):e.startsWith("r:")?"l:"+e.slice(2):e);function Kf(i){const e=i.at??0;switch(i.prop){case"bar":return{bars:[[0,2.15,.02,"x",1.35,.016]]};case"couch":return{soft:[[0,.215,-.5,1.1,.43,.6]]};case"wallB":return{wall:[[0,.95,e-.03,1.5,1.9,.06]]};case"wallF":return{wall:[[0,.95,e+.03,1.5,1.9,.06]]};case"bench":return{soft:[[0,.405,e+.19,1.1,.09,.38]],bars:[[-.48,.18,e+.08,"y",.36,.02],[.48,.18,e+.08,"y",.36,.02],[-.48,.18,e+.3,"y",.36,.02],[.48,.18,e+.3,"y",.36,.02]]};case"chair":return{soft:[[0,.42,-.42,.5,.06,.44],[0,.8,-.66,.5,.42,.04]],bars:[[-.22,.195,-.23,"y",.39,.016],[.22,.195,-.23,"y",.39,.016],[-.22,.31,-.66,"y",.62,.016],[.22,.31,-.66,"y",.62,.016]]};case"dips":return{bars:[[-.29,1.28,.02,"z",.75,.018],[.29,1.28,.02,"z",.75,.018],...[-.29,.29].flatMap(t=>[-.33,.37].map(n=>[t,.635,n,"y",1.27,.018]))]}}return{}}function Zf(i,e,t,n){const r=new vi,s=Kf(i),a=(o,l,c)=>{const h=new St(new ni(o[3],o[4],o[5]),l);h.position.set(o[0],o[1],o[2]),h.receiveShadow=!0,h.castShadow=c,r.add(h)};for(const o of s.soft??[])a(o,e,!0);for(const o of s.wall??[])a(o,n??e,!1);for(const[o,l,c,h,d,u]of s.bars??[]){const g=new St(new Ks(u,u,d,18),t);h==="x"&&(g.rotation.z=Math.PI/2),h==="z"&&(g.rotation.x=Math.PI/2),g.position.set(o,l,c),g.castShadow=!0,r.add(g)}return r}function $f({both:i,HANG:e,palm:t,FIRST:n}){const r=Ee=>n.find(Oe=>Oe.id===Ee),s=(Ee,Oe,ae,ft,Ie)=>({id:Ee,main:Oe,help:ae,view:ft,...Ie}),a=(Ee,Oe,ae,ft,Ie,Ve)=>s(Ee,Oe,ae,ft,{hold:!0,a:Ie,...Ve}),o=(Ee,Oe,ae=6,ft=[.1,0,1])=>({a:[Ee,.072,Oe],r:[0,ae,0],k:ft}),l=(Ee,Oe,ae,ft=[0,0,1],Ie=0)=>({ball:[Ee,.014,Oe],r:[ae,Ie,0],toe:0,k:ft}),c=(Ee,Oe=.03)=>({d:[Oe,-1,.03],r:[Ee,0,0],toe:0,k:[0,-1,.05]}),h=(Ee,Oe)=>({a:[Ee,.055,Oe],r:[176,0,0],k:[0,-1,.1]}),d={w:[.19,.045,.262],e:[.05,-1,-.1],f:[-.12,.02,1],n:[0,-1,0],hand:"flat"},u={th:[.5,.11,.005],e:[.7,.1,-1],hand:"flat"},g=(Ee=.27,Oe=-.27,ae=[.35,0,-1],ft=[.25,0,1])=>({w:[Ee,.468,Oe],e:ae,f:ft,n:[0,-1,0],hand:"flat"}),_={w:[.21,1.27,.424],e:[.35,-1,-.2],f:[0,1,.02],n:[0,0,1],hand:"flat"},M={s:[.02,.03,.495],e:[.5,-1,0],f:[0,.1,1],n:[0,-1,0],hand:"flat"},m={w:[.29,.905,.03],e:[.3,0,-1],f:[.05,-1,.3],n:[-1,0,0],hand:"rest"},p=Ut({head:[.105,.045,-.085],e:[1,.25,-.1],loc:!0,f:[-.93,.22,-.3],n:[-.3,0,.95],hand:"cup"}),S={head:[.112,.03,-.132],e:[1,.25,-.1],loc:!0,f:[-.95,.24,-.2],n:[-.2,0,.98],hand:"cup"};r("horse-stance").a.hl;const A=(Ee={})=>({p:[0,.944,0],pr:[1,0,0],...i(o(.12,0),e),...Ee}),b=(Ee={})=>({p:[0,.479,0],pr:[83,0,0],nk:[-12,0,0],...i(h(.11,-.45),t(.2,.445,[.4,.2,-1])),...Ee}),w=r("lunge"),y={...w.b,p:[0,.6,.01],r:{...w.b.r,r:[60,0,0]}},f={p:[0,.525,-.25],pr:[0,0,0],...i(o(.125,.185,5),u)},E={p:[0,.7,-.25],pr:[0,0,0],...i(o(.125,.22,5),{...u,th:[.44,.112,.005]})},D=Ee=>({p:[0,1.014,0],pr:[1,0,0],...i(l(.12,.128,38),e),...Ee}),R={line:.545,nk:[-8,0,0],...i(c(74),t(.22,0,[.4,.1,-1]))},U=r("glute-bridge").b,C=t(.24,-.02,[.25,.1,-1],[.5,.03,.9]),L=Ee=>({p:[0,.086,0],pr:[-88,0,0],nk:[-27,0,0],...Ee}),O={sh:[0,.55,0],pr:[-87,0,0],nk:[-4,0,0],...i(o(.13,.88,4,[.05,1,.2]),C)},k=t(.31,0,[1,.1,0],[.05,.03,1]),X=r("pull-up"),N={w:[.246,1.347,-.01],e:[.12,.1,-1],f:[.8,-.6,.05],n:[-.6,-.8,0],hand:"grip"},W={h:[.02,-.64,-.4],shin:38,k:[.05,0,1]},H={sh:[0,1.825,0],pr:[7,0,0],...i(W,N)},K={sh:[0,1.65,.15],pr:[24,0,0],nk:[-8,0,0],...i(W,N)},re=(Ee,Oe)=>l(Ee,Oe,68,[0,-1,.35]),ge=Ee=>({p:[0,.53,0],pr:[90,0,0],nk:[-14,0,0],...Ee}),Ge=ge({p:[.015,.53,0],l:re(.12,-.6),r:re(-.12,-.42),hl:t(.2,.56,[.4,.2,-1]),hr:Ut(t(.2,.36,[.4,.2,-1]))}),Y=(Ee=.29,Oe=[.35,0,-1])=>({w:[Ee,.472,-.268],wF:[Ee-.03,.466,-.26],e:Oe,f:[.32,-.14,1],n:[0,-1,0],hand:"edge",lift:-14}),ee=(Ee={})=>({hl:{lift:-36},hr:{lift:-36},...Ee}),fe={a:[-.165,.46,-.275],r:[172,0,0],k:[0,-.6,1]},ye={F:ee(),p:[0,.505,.015],pr:[-15,0,0],sp:[8,0,0],nk:[4,0,0],l:o(.12,.4,2),r:{...fe,a:[-.135,.497,-.215]},hl:Y(.26),hr:Ut(Y(.33))},pe={...ye,F:ee({sp:[32,0,0],nk:[-20,0,0]}),p:[.02,.572,-.225],pr:[4,0,0],sp:[14,0,0],nk:[-10,0,0],r:{...fe,k:[-.15,.1,1]}},Ue={a:[.3,.072,.17],r:[0,16,0],k:[.55,.6,1]},mt={F:ee({sp:[24,0,0],nk:[-18,0,0]}),p:[0,.572,-.205],pr:[6,0,0],sp:[12,0,0],nk:[-12,0,0],l:Ue,r:Ut(Ue),hl:Y(.27),hr:Ut(Y(.27))},Pe={...mt,F:ee({sp:[24,-6,-2],nk:[-18,0,0]}),pr:[5,14,4],sp:[12,-11,-4],r:{a:[-.24,.086,.34],r:[6,2,-30],k:[.5,-.8,.55]}},it={a:[.052,.08,.3],r:[0,22,-26],k:[1,.25,.35]},je={F:ee({sp:[36,0,0],nk:[-22,0,0],hl:{lift:-36,wF:[.215,.466,-.245]},hr:{lift:-36,wF:[-.215,.466,-.245]}}),p:[0,.566,-.225],pr:[-4,0,0],sp:[14,0,0],nk:[-6,0,0],...i(it,Y(.27))},qe={F:ee(),p:[0,.665,.03],pr:[-46,0,0],sp:[2,0,0],nk:[22,0,0],...i(it,Y(.27))},se={F:ee(),p:[0,.59,.03],pr:[-30,0,0],sp:[8,0,0],nk:[14,0,0],...i(o(.12,.44,6,[.05,1,.6]),Y(.27))},we={...se,p:[0,.7,.055],pr:[-52,0,0],nk:[28,0,0]},Be={...se,p:[0,.655,.05],pr:[-42,0,0],nk:[22,0,0],r:{a:[-.12,.74,.44],r:[-8,-4,0],k:[0,1,.1]}},Le=L({F:{p:[0,.099,0],pr:[-88.9,0,0]},...i({h:[.01,.43,.44],shin:10,k:[0,1,-.3]},{s:[0,.505,.02],e:[1,0,.2],f:[0,1,0],n:[-1,0,0],hand:"flat"})}),De={...Le,hl:{s:[.02,.09,-.5],e:[1,.2,0],f:[0,.1,-1],n:[-1,0,0],hand:"flat"},r:{h:[-.01,.07,.865],shin:25,k:[0,1,.1]}},Je=L({fy:.016,p:[0,.086,0],pr:[-87,0,0],sp:[36,24,-6],nk:[8,0,0],l:{h:[0,.34,.2],shin:18,k:[0,.9,-1]},r:{h:[0,.17,.85],shin:32,k:[0,1,.1]},hl:S,hr:p}),pt=L({F:{p:[0,.099,0],pr:[-88.9,0,0]},...i({h:[.01,.055,.87],shin:32,k:[0,1,.1]},k)}),Ye={sh:[0,.545,0],pr:[74,0,0],nk:[-10,0,0],l:{ball:[.31,.085,-.42],r:[50,14,0],toe:36,k:[.45,.12,1]},r:l(-.09,-1.297,73,[0,-.35,1]),hl:t(.22,0,[.4,.1,-1]),hr:Ut(t(.22,0,[.4,.1,-1]))},ht=Ee=>({p:[0,.074,0],pr:[-43,0,0],sp:[10,0,0],...i({a:[.085,.33,.6],r:[-8,0,0],k:[.05,1,.1]},{w:[.031,.64,.2],e:[1,-.6,0],f:[-.08,.2,1],n:[-1,0,0],hand:"pray"}),...Ee}),F=ht(),Et=ht({sp:[10,38,0],nk:[0,8,0],hl:{w:[.35,.44,.015],e:[.7,-.1,-1],f:[.72,-.6,.3],n:[-.61,-.48,.63],hand:"pray"},hr:{w:[.312,.408,.058],e:[-.5,-.6,1],f:[.78,-.52,.22],n:[.56,.53,-.64],hand:"pray"}});return[a("split-squat-hold",["l:quads","l:glutes"],["r:quads","r:glutes","hamstrings","l:calves","l:side glutes","l:inner thighs"],[62,8],y),a("wall-sit",["quads"],["glutes","inner thighs","hamstrings","calves"],[52,8],f,{prop:"wallB",at:-.352}),a("wall-sit-high",["quads"],["glutes","inner thighs","calves"],[52,8],E,{prop:"wallB",at:-.352}),a("horse-stance-high",["quads","inner thighs"],["glutes","side glutes","lower back","abs"],[22,8],{...r("horse-stance").a,p:[0,.735,-.06],pr:[4,0,0]}),s("chair-squat",["quads","glutes"],["hamstrings","lower back","abs","inner thighs"],[48,9],{secs:3.6,prop:"chair",a:{p:[0,.94,.05],pr:[2,0,0],...i(o(.17,.06,10,[.2,0,1]),{...M,s:[.02,-.12,.485]})},b:{p:[0,.535,-.285],pr:[30,0,0],sp:[2,0,0],nk:[-16,0,0],...i(o(.17,.06,10,[.32,0,1]),M)}}),s("calf-raise",["calves"],["shins","abs"],[60,6],{secs:2.8,a:{...A(),...i(l(.12,.128,0),e)},b:D()}),a("calf-hold",["calves"],["shins","abs","glutes"],[60,6],{...D(),...i(l(.12,.128,38),_)},{prop:"wallF",at:.46}),a("calf-hold-single",["l:calves"],["l:shins","l:side glutes","l:glutes","abs"],[60,6],{p:[.05,1.012,0],pr:[1,0,-2],l:l(.09,.128,38),r:{h:[0,-.68,-.36],shin:34,k:[0,0,1]},hl:_,hr:Ut(_)},{prop:"wallF",at:.46}),s("incline-push-up",["chest","triceps"],["front shoulders","abs","serratus"],[55,10],{secs:3.2,prop:"bench",at:.21,a:{line:.884,nk:[-8,0,0],...i(c(50),{w:[.27,.486,.285],e:[.5,.1,-1],f:[0,.03,1],n:[0,-1,0],hand:"flat"})},b:{line:.655,nk:[-10,0,0],...i(c(62),{w:[.27,.486,.285],e:[.75,.7,-.8],f:[0,.03,1],n:[0,-1,0],hand:"flat"})}}),s("wall-push-up",["chest","triceps"],["front shoulders","abs","serratus"],[58,6],{secs:3.2,prop:"wallF",at:.526,a:{line:1.352,nk:[-4,0,0],...i(c(10),{w:[.25,1.3,.49],e:[.6,-1,-.2],f:[0,1,.02],n:[0,0,1],hand:"flat"})},b:{line:1.275,nk:[-6,0,0],...i(c(20),{w:[.25,1.3,.49],e:[.8,-1,-.5],f:[0,1,.02],n:[0,0,1],hand:"flat"})}}),a("push-up-hold",["chest","triceps"],["front shoulders","abs","serratus","quads"],[55,12],{line:.4,nk:[-10,0,0],...i(c(79),t(.235,0,[.22,.6,-1]))}),a("high-plank",["abs"],["front shoulders","triceps","serratus","quads","glutes"],[55,12],R),a("plank",["abs"],["obliques","front shoulders","serratus","quads","glutes"],[55,12],{line:.302,nk:[-6,0,0],...i(c(80),d)}),a("knee-plank",["abs"],["obliques","front shoulders","serratus","glutes"],[55,12],{F:{l:{kn:[.1,.068,.085]},r:{kn:[-.1,.068,.085]}},sh:[0,.302,0],pr:[77.5,0,0],nk:[-6,0,0],...i({kn:[.1,.052,.085],r:[170,0,0],k:[0,-1,.1]},d)}),a("back-plank",["glutes","hamstrings"],["lower back","triceps","rear shoulders","upper back","calves"],[58,12],{F:{pr:[-69.4,0,0]},sh:[0,.55,0],pr:[-70.3,0,0],nk:[-4,0,0],...i({d:[.02,-1,0],r:[-58,0,0],k:[0,1,.1]},C)}),a("tabletop-hold",["glutes"],["hamstrings","triceps","rear shoulders","lower back","abs"],[58,12],O),a("side-plank-knee",["l:obliques","l:side glutes"],["abs","l:side shoulders","l:serratus"],[24,14],{sh:[.4,.478,0],pr:[0,0,-72],l:{a:[-.385,.06,-.435],shin:40,k:[-1,-.5,1]},r:{a:[-.385,.165,-.425],shin:40,k:[-1,0,1]},hl:r("side-plank").a.hl,hr:r("side-plank").a.hr}),a("hollow-hold",["abs"],["hip flexors","quads","obliques"],[66,10],L({fy:.012,p:[0,.092,0],pr:[-86,0,0],sp:[27,0,0],nk:[6,0,0],...i({d:[.03,-1,.24],shin:42,k:[0,1,.1]},{s:[0,.2,-.465],e:[1,.2,0],f:[0,.32,-1],n:[-1,0,0],hand:"flat"})})),a("tuck-hold",["abs"],["hip flexors","obliques"],[62,10],L({p:[0,.078,0],pr:[-84,0,0],sp:[36,0,0],nk:[10,0,0],...i({h:[.02,.32,.3],shin:16,k:[.05,1,-.7]},{w:[.21,.42,.02],e:[1,-.4,0],f:[0,.55,.85],n:[-1,0,0],hand:"flat"})})),a("superman",["lower back","glutes"],["hamstrings","upper back","rear shoulders"],[62,12],{p:[0,.12,0],pr:[92,0,0],sp:[-30,0,0],nk:[4,0,0],...i({d:[.06,-1,-.17],shin:62,k:[0,-1,0]},{s:[.05,.06,.5],e:[1,.2,0],f:[0,.1,1],n:[0,-1,0],hand:"flat"})}),a("glute-bridge-hold",["glutes","hamstrings"],["lower back","abs","quads","side glutes"],[68,12],U),s("bird-dog",["lower back","r:glutes"],["abs","r:hamstrings","l:front shoulders","l:upper back","r:front shoulders"],[66,12],{secs:4,a:b(),b:b({hl:{w:[.19,.6,.95],e:[1,-.2,0],f:[0,.05,1],n:[-.4,-1,0],hand:"flat"},r:{a:[-.11,.535,-.872],r:[104,0,0],k:[0,-1,.1]}})}),s("dead-bug",["abs"],["hip flexors","obliques","quads"],[62,14],{secs:7,cycle:[Le,De,Le,rn(De)]}),s("negative-pull-up",["lats","biceps"],["upper back","rear shoulders","forearms","abs"],[205,4],{secs:7,slow:!0,prop:"bar",a:X.b,b:X.a}),a("dead-hang",["forearms"],["lats","upper back","abs"],[30,4],{...X.a,...i({h:[0,-.86,-.06],shin:30,k:[0,0,1]},{...X.a.hl,w:[.225,2.075,-.02]})},{prop:"bar"}),s("dip",["triceps","chest"],["front shoulders","serratus","abs"],[48,6],{secs:3.6,prop:"dips",a:H,b:K}),s("negative-dip",["triceps","chest"],["front shoulders","serratus","abs"],[48,6],{secs:7,slow:!0,prop:"dips",a:H,b:K}),a("dip-hold",["triceps"],["chest","serratus","lats","abs"],[48,6],H,{prop:"dips"}),s("bench-dip",["triceps"],["front shoulders","chest","abs"],[52,10],{secs:3.2,prop:"chair",a:{sh:[0,.985,-.13],pr:[-3,0,0],...i({a:[.1,.07,.57],r:[-30,4,0],k:[.05,1,.3]},{...g(.2,-.245,[.15,0,-1],[.05,-.1,1]),w:[.2,.488,-.245]})},b:{sh:[0,.8,-.1],pr:[-6,0,0],sp:[4,0,0],...i({a:[.1,.07,.57],r:[-30,4,0],k:[.05,1,.3]},{...g(.2,-.245,[.15,.2,-1],[.05,-.1,1]),w:[.2,.488,-.245]})}}),s("bear-crawl",["abs","quads"],["front shoulders","triceps","serratus","hip flexors"],[58,14],{secs:2.4,step:!0,moves:!0,cycle:[Ge,rn(Ge)]}),a("beast-hold",["abs","quads"],["front shoulders","triceps","serratus","hip flexors"],[58,14],ge({...i(re(.12,-.5),t(.2,.455,[.4,.2,-1]))})),s("crab-reach",["glutes","r:triceps"],["hamstrings","r:rear shoulders","l:obliques","lower back","upper back"],[50,14],{secs:4.4,moves:!0,keys:[{sh:[0,.525,0],pr:[-52,0,0],...i(o(.15,.8,6,[.1,1,.3]),C),hl:{...C,w:void 0,s:[.04,-.474,-.02]}},{sh:[.015,.54,0],pr:[-74,0,0],sp:[-7,-8,0],nk:[-5,5,0],...i(o(.15,.8,6,[.1,1,.3]),C),hl:{s:[.1,.27,.4],e:[1,-.2,-.3],f:[.15,1,.45],n:[-1,.1,0],hand:"flat"}},{sh:[.03,.55,0],pr:[-94,0,0],sp:[-14,-16,0],nk:[-10,10,0],...i(o(.15,.8,6,[.1,1,.3]),C),hl:{s:[-.04,.35,-.345],e:[1,.2,0],f:[-.1,.45,-1],n:[-1,0,.1],hand:"flat"}}]}),s("inchworm",["abs","hamstrings"],["front shoulders","triceps","chest","calves","lower back"],[72,10],{secs:9,walk:[2,4],moves:!0,keys:[{...A(),...i(l(.1,.128,0),{...m,w:[.27,.9,.06]})},{F:{hl:{w:[.21,.56,.31]},hr:{w:[-.21,.56,.31]}},p:[0,.89,-.16],pr:[66,0,0],sp:[26,0,0],nk:[8,0,0],...i(l(.1,.128,0),{...m,w:[.23,.5,.32],f:[0,-1,.3]})},{p:[0,.8,-.2],pr:[112,0,0],sp:[44,0,0],nk:[14,0,0],...i(l(.1,.128,0),t(.2,.33,[.4,.3,-1]))},{p:[0,.79,.37],pr:[118,0,0],sp:[14,0,0],nk:[6,0,0],...i(l(.1,.128,20),t(.2,.87,[.4,.3,-1]))},{p:[0,.44,.98],pr:[73.5,0,0],nk:[-8,0,0],...i(l(.1,.128,73,[0,-1,.05]),t(.21,1.415,[.4,.1,-1]))}]}),a("deep-squat-hold",["inner thighs","glutes"],["quads","lower back","shins","calves"],[36,8],{p:[0,.3,-.185],pr:[24,0,0],sp:[12,0,0],nk:[-14,0,0],...i({a:[.215,.072,0],r:[0,26,0],k:[.62,.1,1]},{w:[.03,.6,.31],e:[1,-.75,0],f:[0,1,.25],n:[-1,0,0],hand:"flat"})},{stretch:!0}),s("march",["hip flexors","quads"],["abs","glutes","calves"],[48,6],(()=>{const Ee={p:[-.025,.944,0],pr:[0,0,0],l:{a:[.1,.53,.4],r:[8,0,0],k:[0,.3,1]},r:{a:[-.1,.072,0],r:[0,-4,0],k:[0,0,1]},hl:{s:[.05,-.33,-.2],e:[.3,.1,-1],hand:"rest"},hr:{s:[.03,-.17,.3],e:[-.3,-1,-.3],hand:"rest"}},Oe={p:[0,.944,0],pr:[0,0,0],l:{a:[.1,.072,0],r:[0,4,0],k:[0,0,1]},r:{a:[-.1,.072,0],r:[0,-4,0],k:[0,0,1]},hl:{s:[.05,-.48,.06],e:[.3,.1,-1],hand:"rest"},hr:{s:[-.05,-.48,.06],e:[-.3,.1,-1],hand:"rest"}};return{secs:2.4,moves:!0,cycle:[Ee,Oe,rn(Ee),Oe]}})()),s("arm-circles",["side shoulders"],["front shoulders","rear shoulders","upper back"],[20,6],{secs:1.7,smooth:!1,cycle:[[.12,0],[.085,.085],[0,.12],[-.085,.085],[-.12,0],[-.085,-.085],[0,-.12],[.085,-.085]].map(([Ee,Oe])=>A({...i(o(.12,0),{s:[.485,Ee,Oe],e:[0,-.3,-1],f:[1,Ee*2,Oe*2],n:[0,-1,0],hand:"flat"})}))}),s("cat-cow",[],["abs","lower back","upper back"],[68,10],{secs:6.5,stretch:!0,a:{...b(),p:[0,.476,0],pr:[58,0,0],sp:[58,0,0],nk:[30,0,0]},b:{...b(),F:{p:[0,.462,0]},p:[0,.476,0],pr:[104,0,0],sp:[-42,0,0],nk:[-34,0,0]}}),s("hip-hinge",["hamstrings","glutes"],["lower back","abs"],[68,7],{secs:3.8,a:A(),b:{p:[0,.905,-.175],pr:[72,0,0],sp:[-3,0,0],nk:[-16,0,0],...i(o(.12,0),{...e,s:[.02,-.5,.02],e:[.4,0,-1]})}}),a("childs-pose",[],["lower back","lats","glutes"],[62,14],{F:{p:[0,.198,-.385],l:{a:[.046,.055,-.45],k:[.42,-.5,1]},r:{a:[-.046,.055,-.45],k:[-.42,-.5,1]}},p:[0,.216,-.385],pr:[89,0,0],sp:[6.8,0,0],nk:[10,0,0],...i({a:[.046,.055,-.42],r:[176,-6,0],k:[.42,-.5,1]},t(.19,.58,[1,.25,0]))},{stretch:!0}),s("standing-breath",[],["abs","serratus"],[22,6],{secs:10,calm:!0,a:{p:[0,.928,0],pr:[1,0,0],...i(o(.13,0),e)},b:{p:[0,.934,0],pr:[1,0,0],sp:[-4,0,0],...i(o(.13,0),{...e,s:[.17,-.475,.05]})}}),s("couch-lunge-dip",["l:quads","l:glutes"],["r:hip flexors","r:quads","l:hamstrings","abs"],[-42,9],{secs:3.4,prop:"couch",a:pe,b:ye}),s("seated-knee-sway",[],["side glutes","inner thighs","hip flexors"],[18,12],{secs:4.6,stretch:!0,prop:"couch",moves:!0,cycle:[Pe,mt,rn(Pe),mt]}),s("hip-turn-lift",["glutes","side glutes"],["hamstrings","triceps","lower back","abs"],[30,10],{secs:3,prop:"couch",a:je,b:qe}),s("dip-to-table",["glutes","triceps"],["hamstrings","hip flexors","front shoulders","abs"],[56,10],{secs:7,prop:"couch",moves:!0,cycle:[se,we,se,Be,se,we,se,rn(Be)]}),a("couch-stretch-hold",[],["r:hip flexors","r:quads"],[-42,9],ye,{prop:"couch",stretch:!0}),a("figure-four-hold",[],["l:glutes","l:side glutes"],[38,14],r("figure-four-sit").b,{prop:"couch",stretch:!0}),a("knee-drop-hold",[],["r:side glutes","r:glutes"],[-24,14],Pe,{prop:"couch",stretch:!0}),a("hip-turn-hold",["glutes","side glutes"],["hamstrings","triceps","lower back","abs"],[30,10],qe,{prop:"couch"}),s("bicycle-crunch",["abs","obliques"],["hip flexors","quads"],[58,16],{secs:3,moves:!0,cycle:[Je,{...rn(Je),hl:S,hr:p}]}),s("leg-raise",["abs","hip flexors"],["quads","obliques"],[66,10],{secs:4.4,a:{...pt,...i({h:[.01,.86,.12],shin:20,k:[0,.2,-1]},k)},b:{...pt,...i({h:[.01,.055,.87],shin:32,k:[0,1,-.2]},k)}}),s("reverse-crunch",["abs"],["hip flexors","obliques"],[66,10],{secs:3.6,a:{sh:[0,.11,-.45],pr:[-88,0,0],nk:[-25,0,0],...i({h:[.01,.43,.42],shin:14,k:[0,1,-.4]},k)},b:{sh:[0,.11,-.45],pr:[-130,0,0],sp:[42,0,0],nk:[-27,0,0],...i({h:[.01,.36,-.02],shin:14,k:[0,.2,-1]},k)}}),s("mountain-climber",["abs","hip flexors"],["obliques","quads","front shoulders","triceps","serratus"],[62,10],{secs:1.6,step:.135,moves:!0,cycle:[Ye,rn(Ye)]}),s("russian-twist",["obliques","abs"],["hip flexors","lower back"],[26,12],{secs:3.6,moves:!0,cycle:[Et,F,rn(Et),F]})]}const ot=Ut,Me=(i,e,t,n,r="flat")=>({c:i,e,f:t,n,hand:r}),$n=(i,e,t,n,r="flat")=>({j:i,e,f:t,n,hand:r}),sn=(i,e,t=[0,1,0],n=[1,0,.2])=>({...$n([.026,i,e],n,[-.07,t[1],t[2]],[-1,0,0],"pray"),min:.026}),ln=(i,e=.128,t=6,n=[.12,0,1],r=0,s=.014)=>({ball:[i,s,e],r:[r,t,0],k:n,toe:0}),Jf=ln(.15),Qf=ot(ln(.15)),Q=(i,e)=>({d:i,p:[0,.928,0],pr:[1,0,0],sp:[0,0,0],nk:[0,0,0],l:Jf,r:Qf,...e.arms?{hl:e.arms,hr:ot(e.arms)}:{},...e}),gl=Me([.1,-.485,.1],[.4,0,-1],[.05,-.95,.4],[-.75,-.2,-.4],"rest"),Bn=Me([.02,-.4,.25],[1,.1,-.4],[-.45,-.25,.85],[0,-1,-.15]),Ti=Me([.01,-.24,.25],[1,0,-.2],[-.95,0,.35],[0,-1,0]),Jn=Me([.016,.09,.27],[1,-.05,0],[-.95,.1,.25],[0,-1,-.1]),Qn=Me([.525,-.005,.05],[0,-.4,-1],[1,.05,.05],[0,-1,.05]),ta={...Qn,f:[1,.1,.1],n:[0,1,.1],hand:"open"},Ai=Me([.32,.385,.02],[.4,-.4,-1],[.66,.75,.02],[-.35,.3,.9],"open"),Wr=Me([-.04,.27,.27],[1,-.4,0],[-.35,.92,.1],[-.35,-.1,1]),In={hip:[.085,.115,-.15],hipRot:!0,e:[1,0,-.6],f:[-1,.22,0],n:[0,0,-1],hand:"flat"},Yn=Me([-.135,-.205,-.165],[.9,-1,-.35],[-.72,.72,0],[0,0,-1]),_l={hip:[.202,.105,-.02],hipF:[.18,.105,-.02],hipRot:!0,e:[.25,0,-1],f:[-.12,0,1],n:[-.25,1,0],hand:"fist"},yn=(i,e)=>Q(i,{arms:gl,hold:e}),Li=(i=1)=>[Q(1.7*i,{arms:Ti}),Q(1.2*i,{arms:Bn,p:[0,.918,0]})],st={},xl=Me([-.035,-.03,.435],[1,-.55,0],[-.62,.05,.78],[-.7,.45,-.55]);st[1]={in:[Q(1.4,{arms:Ti,p:[0,.925,0]}),Q(1.7,{arms:Jn,p:[0,.94,0],sp:[-2,0,0]}),Q(1.6,{arms:Ti,p:[0,.925,0]}),Q(1.6,{arms:gl,p:[0,.915,0]}),Q(1.8,{arms:Me([.05,-.28,.4],[.8,-.3,-.5],[-.15,-.35,.9],[-.55,-.6,-.3],"rest")}),Q(1.9,{arms:xl,p:[0,.915,0],hold:3.2,nk:[3,0,0]})],out:[Q(1.6,{arms:Jn}),...Li(.9)]};st[2]={lead:[Q(1.4,{arms:Ti}),Q(1.6,{arms:xl,hold:.8,p:[0,.915,0]})],in:[Q(1.7,{arms:Me([.015,.03,.29],[1,0,-.2],[-.35,.15,.95],[-.1,-1,-.1],"rest")}),Q(1.5,{arms:Me([.17,.03,.2],[1,-.2,-.5],[.35,-.25,.9],[0,-1,-.2],"rest")}),Q(1.5,{arms:Me([.38,.02,.13],[.3,-.6,-1],[.9,-.1,.35],[0,-1,.05])}),Q(1.6,{arms:Qn,p:[0,.94,0],sp:[-3,0,0],hold:3.2})],out:[Q(1.7,{arms:Me([.36,-.26,.14],[.4,-.1,-1],[.85,-.5,.2],[0,-.6,.2])}),Q(1.3,{arms:Bn,p:[0,.92,0]})]};const jf=Me([-.01,.61,.01],[1,.05,.1],[-.86,.1,-.42],[-.02,1,.12]);st[3]={lead:[Q(1.6,{arms:Me([.3,-.36,.15],[.4,0,-1],[.8,-.6,.2],[0,-.7,.4])}),Q(1.6,{arms:Qn,hold:.6})],in:[Q(1,{arms:{...Qn,f:[1,.05,-.05],n:[0,0,1]},sp:[-3,0,0]}),Q(1,{arms:ta,sp:[-3,0,0]}),Q(1.6,{arms:Ai,p:[0,.94,0],sp:[-5,0,0],nk:[-16,0,0]}),Q(1.9,{arms:jf,p:[0,.944,.01],sp:[-6,0,0],nk:[-46,0,0],hold:4})],out:[Q(1.4,{arms:Me([0,.5,.16],[1,-.1,.2],[-.12,.98,.1],[-.35,-.05,1]),p:[0,.944,0],nk:[-20,0,0]}),Q(1.7,{arms:Wr,nk:[-2,0,0]}),Q(1.4,{arms:Jn}),...Li(.9)]};const Wi=(i,e,t)=>ot(Me(i,[1,.1,.1],e,t));st[4]={in:[Q(1.5,{p:[0,.915,0],pr:[2,8,0],sp:[2,10,0],nk:[12,14,0],arms:Me([.24,-.42,.1],[.4,0,-1],[.45,-.9,.2],[-.3,-.3,.9],"rest")}),Q(1.9,{p:[.03,.895,0],pr:[4,34,0],sp:[6,40,0],nk:[18,8,0],hl:Me([.12,-.47,-.04],[.4,0,-1],[.1,-1,.1],[-.8,0,.5],"rest"),hr:ot(Me([-.14,-.4,.26],[.8,0,-.5],[-.3,-.7,.6],[-.4,-.2,-.9],"rest"))}),Q(1.7,{p:[0,.905,0],pr:[3,6,0],sp:[4,4,0],nk:[10,-8,0],hl:Me([.16,-.4,-.16],[1,0,-.6],[-.4,-.7,-.5],[-.3,0,-.9],"rest"),hr:ot(Me([-.03,-.24,.4],[.7,-.6,-.3],[0,-.1,1],[-.2,1,.1]))}),Q(1.7,{p:[-.03,.905,0],pr:[2,-28,0],sp:[2,-34,0],nk:[4,-14,0],hl:In,hr:ot(Me([.16,-.12,.44],[.4,-.8,-.3],[.25,.1,1],[0,1,-.1]))}),Q(1.8,{p:[-.04,.915,0],pr:[0,-48,0],sp:[-2,-58,0],nk:[-14,-16,0],hl:In,hr:Wi([.12,.3,.36],[.05,.75,.65],[-.5,.6,-.6])}),Q(1.7,{p:[-.04,.925,0],pr:[0,-50,0],sp:[-7,-58,0],nk:[-30,-10,0],hl:In,hr:Wi([.03,.545,.14],[-.8,.55,.1],[-.5,-.8,0]),hold:.8}),Q(2,{p:[-.02,.935,0],pr:[0,-20,0],sp:[-9,-18,0],nk:[-36,-8,0],hl:In,hr:Wi([.04,.575,.1],[-.62,.78,.05],[-.75,-.62,0])}),Q(1.9,{p:[.02,.94,0],pr:[0,14,0],sp:[-9,22,4],nk:[-36,-14,0],hl:In,hr:Wi([0,.605,.04],[-.45,.88,.05],[-.8,-.5,.1]),hold:.8}),Q(1.8,{p:[0,.93,0],sp:[-4,4,0],nk:[-24,-4,0],hl:In,hr:Wi([0,.4,.22],[-.65,.72,.2],[-.6,-.65,-.1])}),Q(1.6,{nk:[-4,0,0],hl:In,hr:ot({...Jn,c:[-.04,.15,.26]})}),Q(1.5,{p:[0,.922,0],nk:[3,0,0],hl:In,hr:ot(Ti)}),Q(1.4,{p:[0,.918,0],hl:Me([.17,-.44,-.08],[.8,0,-.8],[0,-1,0],[-.6,0,-.5],"rest"),hr:ot(Bn)})],out:[]};const An=ln(.17,.1,-8,[-.1,0,1]),wn=ot(ln(.84,.1,78,[1,0,.3])),vl=ot(Me([.43,.03,.26],[0,-1,-.2],[.85,.08,.5],[0,1,.1],"open")),Ml=Me([.42,-.05,-.27],[0,-1,.1],[.84,-.02,-.52],[0,1,.1],"open"),Ao=(i,e)=>Q(i,{p:[-.44,.615,-.02],pr:[6,-34,0],sp:[4,2,0],nk:[0,-42,0],l:An,r:wn,hl:Ml,hr:vl,hold:e}),wo=Q(1.5,{p:[-.42,.635,-.02],pr:[5,-40,0],sp:[4,-2,0],nk:[0,-36,0],l:An,r:wn,hl:{...Ml,c:[.39,-.07,-.25],n:[0,.7,.6],hand:"fist"},hr:{...vl,c:[-.38,.05,.27],n:[0,1,-.2],hand:"fist"}}),Ro=Q(2,{p:[-.33,.735,-.02],pr:[-5,-62,0],sp:[-4,-20,0],nk:[2,-14,0],l:An,r:wn,hl:Me([.17,-.38,-.17],[.6,.4,-1],[-.1,-1,.25],[-.9,0,-.3],"fist"),hr:ot(Me([.03,.1,.31],[.35,-1,.1],[-.1,.95,.15],[0,.1,-1],"fist"))}),Co=Q(2,{p:[-.3,.72,-.02],pr:[-12,-84,0],sp:[-8,-50,0],nk:[4,-6,0],l:An,r:wn,hl:Me([.12,-.42,-.13],[.6,.4,-1],[-.15,-1,.1],[-.9,0,-.3],"fist"),hr:ot(Me([.05,.07,.25],[.5,-1,0],[-.15,.95,.1],[0,.1,-1],"fist"))}),Po=Q(1.9,{p:[-.27,.705,-.02],pr:[-21,-88,0],sp:[-19,-56,0],nk:[10,-4,0],l:An,r:wn,hl:Me([.12,-.42,-.13],[.6,.4,-1],[-.15,-1,.1],[-.9,0,-.3],"fist"),hr:ot(Me([.05,.07,.25],[.5,-1,0],[-.15,.95,.1],[0,.1,-1],"fist")),hold:1.6}),Lo=Q(1.9,{p:[-.36,.715,-.02],pr:[5,-56,0],sp:[4,-16,0],nk:[0,-20,0],l:An,r:wn,hl:Me([.24,-.33,-.18],[.5,.2,-1],[.35,-.9,.1],[-.5,.4,.5],"rest"),hr:ot(Me([.1,.03,.33],[.3,-1,0],[.2,.5,.8],[0,.8,-.6],"rest"))}),ws=(i,e,t,n,r,s=.07,a=.4)=>({hl:$n([-.035,i,e],t,[n[0],n[1],n[2]-a],r,"open"),hr:ot($n([-.035,i-.005,e+s],t,[n[0],n[1],n[2]+.1],r,"open"))});st[5]={in:[Q(1.4,{p:[.02,.925,0],hl:$n([.12,-.3,.17],[1,-.3,-.3],[-.75,.25,.4],[-.4,-.4,-.8],"open"),hr:ot($n([.11,-.26,.36],[1,-.4,-.2],[-.45,.3,.8],[-.6,-.3,-.6],"open"))}),Q(1.3,{p:[.03,.925,0],...ws(-.13,.205,[1,-.6,0],[-.55,.65,.45],[-.5,-.3,-.8],.135,.42)}),Q(1.4,{p:[.13,.92,0],nk:[4,0,0],...ws(.1,.26,[1,-.7,0],[-.6,.78,.1],[-.3,-.2,-.95])}),Q(1.7,{p:[-.24,.775,0],pr:[6,-10,0],sp:[8,0,0],nk:[6,-10,0],l:An,r:wn,...ws(-.12,.21,[1,-.5,0],[-.75,.5,.2],[-.3,-.3,-.9],.125,.18)}),Q(2.1,{p:[-.27,.73,0],pr:[7,-24,0],sp:[4,0,0],nk:[2,-26,0],l:An,r:wn,hl:Me([.27,-.34,.06],[.4,0,-1],[.65,-.65,.2],[-.2,.3,.95],"open"),hr:ot(Me([.24,-.3,.26],[.4,-.3,-1],[.55,-.45,.7],[-.2,.7,.6],"open"))}),Ao(2.6,1.8),wo,Ro,Co,Po,Lo,Ao(2.2,1.4),{...wo,d:1.4},Ro,Co,Po,Lo,Q(1.7,{p:[-.28,.76,0],pr:[2,-22,0],nk:[0,-14,0],l:An,r:wn,arms:Me([.38,.17,.2],[.3,-.7,-.6],[.8,.5,.3],[0,.4,.9],"open")}),Q(1.6,{p:[.05,.89,0],arms:{...Wr,c:[.05,.2,.33]}})],out:[Q(1.3,{arms:Jn}),...Li(.9)]};const e1=Me([0,.215,.1],[1,-.55,0],[.12,.98,-.12],[-.12,.1,1],"open"),t1=sn(.558,.05);st[6]={in:[Q(1.6,{arms:Me([.02,-.02,.48],[.5,-1,0],[0,-.1,1],[0,-1,-.1],"rest")}),Q(1.5,{arms:Me([.06,.41,.24],[.8,-.3,0],[.05,.95,.25],[-.1,-.2,1],"open"),p:[0,.935,0],nk:[-10,0,0]}),Q(1.6,{arms:e1,hold:1.6}),Q(2,{arms:Me([-.01,.17,.36],[.9,-.6,0],[.05,.9,-.25],[0,.25,1],"claw"),p:[0,.9,-.06],pr:[22,0,0],sp:[4,0,0],nk:[-14,0,0]}),Q(2.4,{arms:Me([.03,.5,.22],[1,-.2,-.2],[.05,.42,-.9],[0,.92,.38],"claw"),p:[0,.835,-.17],pr:[60,0,0],sp:[8,0,0],nk:[-44,0,0],hold:3}),Q(1.7,{arms:sn(.49,.2,[0,1,.3]),p:[0,.875,-.12],pr:[40,0,0],sp:[4,0,0],nk:[-20,0,0]}),Q(2,{arms:t1,p:[0,.944,.01],sp:[-5,0,0],nk:[-26,0,0],hold:1.8}),Q(1.5,{arms:{...sn(.415,.05),j:[.055,.415,.05],f:[.14,1,0],n:[-1,0,.35]},sp:[-3,0,0],nk:[-4,0,0]}),Q(1.8,{arms:Ai,sp:[-4,0,0],nk:[-6,0,0]}),Q(1.7,{arms:{...Qn,n:[0,-.8,.6],hand:"open"},sp:[-3,0,0]})],out:[Q(1.7,{arms:Me([.36,-.28,.12],[.4,0,-1],[.7,-.65,.25],[-.1,-.7,.4])}),Q(1.2,{arms:Bn,p:[0,.918,0]})]};const xi=ot({head:[.08,.03,-.1],e:[1,.35,-.1],loc:!0,f:[-.97,.12,.05],n:[.05,0,1],hand:"rest"});st[7]={in:[Q(1.7,{pr:[1,-10,0],sp:[0,-16,0],nk:[0,-8,0],hl:Me([.19,-.44,-.12],[.8,0,-.8],[.1,-1,-.2],[-.4,0,-.8],"rest"),hr:ot(Me([.22,-.02,.44],[.3,-1,0],[.35,0,.94],[0,-1,0]))}),Q(1.8,{p:[0,.94,0],pr:[0,-20,0],sp:[-3,-34,0],nk:[-6,-8,0],hl:Yn,hr:ot(Me([.02,.595,.04],[1,0,0],[0,1,.05],[-.8,0,.5]))}),Q(1.7,{pr:[0,-16,0],sp:[-2,-28,0],nk:[4,4,0],hl:Yn,hr:xi,hold:.8}),Q(2,{p:[0,.9,-.08],pr:[20,6,0],sp:[22,10,0],nk:[14,8,0],hl:Yn,hr:xi}),Q(2.3,{p:[.01,.775,-.2],pr:[52,16,0],sp:[44,34,0],nk:[20,8,0],hl:Yn,hr:xi,hold:2.4}),Q(2.2,{p:[0,.9,-.07],pr:[18,0,0],sp:[20,-6,0],nk:[10,0,0],hl:Yn,hr:xi}),Q(2.2,{p:[.02,.93,.035],pr:[-3,-26,2],sp:[-20,-48,8],nk:[-18,-14,4],hl:Yn,hr:xi,hold:2.4}),Q(2,{sp:[0,0,0],hl:Yn,hr:xi}),Q(1.6,{p:[0,.935,0],nk:[-4,0,0],hl:Me([.27,-.4,.02],[.6,0,-1],[.5,-.85,.1],[-.4,-.3,.6],"open"),hr:ot(Me([.08,.54,.05],[1,0,0],[.1,1,0],[-.4,0,.9],"open"))}),Q(1.6,{arms:{...Qn,hand:"open"}})],out:[Q(1.6,{arms:Me([.34,-.3,.12],[.4,0,-1],[.65,-.7,.25],[-.1,-.7,.4])}),Q(1.2,{arms:Bn,p:[0,.918,0]})]};const Os=ln(.68,.14,36,[1,0,.9]),Bs=ot(ln(.17,.135,36,[1,0,.9])),On=(i,e,t={})=>Q(i,{p:[.255,e,-.05],pr:[3,0,0],l:Os,r:Bs,arms:Me([.17,.02,.36],[.4,-1,0],[.42,.1,.9],[0,1,-.1],"open"),...t}),Rs=(i,e)=>On(i,e,{arms:Me([.2,-.18,.34],[.6,-.8,-.4],[.35,0,.95],[-1,0,.35],"open")}),Cs=(i,e)=>On(i,e,{arms:Me([.13,-.02,.34],[.8,-.8,0],[.18,.45,.88],[-.95,.1,.25],"open")}),Ps=(i,e)=>On(i,e,{arms:Me([.07,-.1,.31],[1,-.2,-.2],[.1,.45,.9],[0,-.8,.6])}),Ls=(i,e,t,n=[.21,-.36,.22])=>On(i,e,{arms:Me(n,[1,.3,-.5],[.55,-.05,.85],[0,-1,0]),nk:[-3,0,0],hold:t});st[8]={in:[Q(1.9,{p:[.14,.85,-.03],pr:[6,0,0],l:Os,r:Bs,nk:[8,0,0],hl:$n([0,-.395,.29],[.8,0,-.6],[-.35,-.75,.55],[-.4,.4,.8],"rest"),hr:ot($n([.02,-.385,.2],[.8,0,-.6],[-.35,-.8,.3],[-.4,.4,.8],"rest"))}),On(2,.815,{hold:.7}),Cs(.9,.81),Ps(.9,.8),Ls(1.9,.745,1),Rs(1.1,.75),On(1.1,.765,{hold:.6}),Cs(.9,.76),Ps(.9,.745),Ls(1.9,.655,1.1),Rs(1.1,.665),On(1.1,.685,{hold:.6}),Cs(.9,.68),Ps(.9,.655),Ls(2.1,.505,1.8,[.27,-.39,.22]),Rs(1.3,.62),On(1.3,.79),Q(1.7,{p:[.235,.865,-.02],l:Os,r:Bs,arms:Me([.1,.27,.32],[.8,-.6,0],[.1,.85,.4],[-.2,-.3,1],"open")}),Q(1.6,{p:[.02,.91,0],arms:{...Jn,c:[.02,0,.32]}})],out:Li(.9)};const ks=ln(.8,.13,34,[1,0,.75]),Gs=ot(ln(.17,.13,30,[1,0,.8])),tn=(i,e={})=>Q(i,{p:[.31,.7,-.05],pr:[3,0,0],l:ks,r:Gs,arms:_l,...e}),Pr=i=>({p:[.57,.645,.03],pr:[6,30,-3],sp:[2,30,-4],nk:[-8,10,0],hl:_l,...i});st[9]={in:[Q(1.6,{p:[.27,.785,-.01],l:ks,r:Gs,arms:Me([-.07,-.14,.42],[.8,-.6,0],[-.1,.2,1],[-.3,.9,0],"open")}),tn(1.5,{p:[.31,.755,-.03],arms:Me([.23,.02,.42],[.3,-.9,-.3],[.45,.15,.88],[0,-.7,.7],"open")}),tn(1.4,{p:[.31,.72,-.04],arms:Me([.24,-.22,.02],[.7,0,-1],[.3,-.5,.8],[-.4,.4,0],"grip")}),tn(1.4,{hold:1.2}),tn(1.8,{nk:[8,-8,0],hr:ot(Me([-.07,-.12,.22],[.8,-.8,0],[-.05,1,.1],[0,.1,-1],"rest"))}),tn(1.7,{...Pr({p:[.39,.705,-.01],pr:[4,12,0],sp:[2,16,0],nk:[0,4,0]}),hr:ot(Me([-.13,.16,.25],[1,-.5,0],[-.3,.85,.5],[.1,-.45,-.9],"flat"))}),tn(2.2,{...Pr(),hr:ot(Me([-.11,.2,.46],[.9,-.5,0],[-.1,.1,1],[0,-1,.1],"open")),hold:.9}),tn(1.4,{...Pr(),hr:ot(Me([-.11,.22,.45],[.9,-.5,0],[.1,.75,.6],[0,-.6,.8],"claw")),hold:1.2}),tn(1.2,{...Pr(),hr:ot(Me([-.1,.17,.44],[.9,-.5,0],[-.1,.2,1],[0,-1,0],"fist"))}),tn(1.9,{nk:[4,0,0],p:[.38,.705,-.02],pr:[4,10,0],sp:[2,10,0],hr:ot(Me([0,-.1,.27],[.6,-.8,-.3],[-.1,.35,.95],[-.95,.25,-.2],"fist"))}),tn(1.6,{hold:.8}),tn(1.2,{p:[.29,.75,-.03],arms:Me([.07,-.06,.34],[.8,-.8,-.2],[0,.55,.83],[-.95,.15,.2],"rest")}),Q(1.5,{p:[.24,.8,-.02],l:ks,r:Gs,arms:Me([.12,.3,.32],[.8,-.6,0],[.1,.85,.4],[-.2,-.3,1],"open")}),Q(1.5,{arms:{...Wr,c:[0,.1,.34]}})],out:Li(.9)};const Ds=ln(.14,.128,8),Lr=ln(.14,.128,2,[.05,-.3,1],52),Kn=ot(ln(.12,1.005,2)),Do={w:[.28,.18,1.215],wF:[.255,.196,1.16],e:[.7,.3,-1],f:[.08,-.93,.36],n:[0,-.36,-.93],hand:"claw"};st[10]={in:[Q(1.4,{arms:Ti}),Q(1.4,{arms:{...Jn,c:[.005,.04,.29]}}),Q(1.4,{arms:Bn}),Q(1.4,{p:[.03,.91,0],arms:Me([.19,-.45,-.06],[.6,0,-1],[.15,-.95,.1],[-.75,-.3,.3],"rest")}),Q(1.8,{p:[-.01,.815,.435],l:Ds,r:Kn,sp:[-6,0,0],nk:[-12,0,0],arms:{...Ai,c:[.34,.33,-.05]}}),Q(1.6,{p:[-.02,.8,.495],pr:[10,0,0],l:Lr,r:Kn,sp:[-4,0,0],nk:[-10,0,0],arms:Me([.03,.44,.22],[1,-.2,0],[0,.75,.65],[0,-.6,.8],"claw")}),Q(1.6,{p:[-.02,.68,.655],pr:[44,0,0],l:Lr,r:Kn,sp:[4,0,0],nk:[-26,0,0],arms:Me([.05,.4,.3],[1,-.2,0],[0,.55,.85],[0,-.8,.55],"claw")}),Q(1.8,{p:[-.02,.505,.745],pr:[80,0,0],l:Lr,r:Kn,sp:[2,0,0],nk:[-18,0,0],arms:Do,hold:.5}),Q(1.8,{p:[-.02,.49,.77],pr:[76,0,0],l:Lr,r:Kn,sp:[-20,0,0],nk:[-40,0,0],arms:Do,hold:2.8}),Q(2,{p:[-.02,.7,.435],pr:[30,0,0],l:Ds,r:Kn,sp:[14,0,0],nk:[4,0,0],arms:Me([.02,-.16,.36],[1,-.2,-.4],[-.3,-.35,.9],[-.2,-.6,-.8],"claw")}),Q(1.8,{p:[0,.795,.435],l:Ds,r:Kn,arms:Me([.28,.16,.32],[.5,-.8,0],[.5,.6,.6],[-.1,-.4,.9],"open")}),Q(1.6,{arms:{...Wr,c:[0,.1,.34]}})],out:Li(.9)};const Zn={head:[.118,.035,.045],e:[1,.05,.25],loc:!0,f:[-.25,.35,-.9],n:[-.95,0,.25],hand:"rest"},Is={...Zn,e:[1,.15,-.35]};st[11]={in:[Q(1.6,{arms:{...ta,c:[.43,-.2,.12],f:[.85,-.45,.2],n:[.05,-.1,1]}}),Q(1.7,{arms:{...Ai,n:[-.45,.4,.8]},sp:[-7,0,0],nk:[-26,0,0],p:[0,.94,.01]}),Q(1.4,{arms:Me([.03,.47,.05],[1,0,.1],[-.2,1,0],[-.9,-.2,.3]),nk:[-8,0,0]}),Q(1.6,{arms:Zn,hold:1.2}),Q(1.7,{arms:Zn,p:[0,.925,-.03],pr:[6,0,0],sp:[18,0,0],nk:[34,0,0]}),Q(1.9,{arms:Zn,p:[0,.905,-.1],pr:[24,0,0],sp:[48,0,0],nk:[38,0,0]}),Q(2,{arms:Is,p:[0,.87,-.17],pr:[54,0,0],sp:[76,0,0],nk:[38,0,0]}),Q(1.6,{arms:Is,p:[0,.84,-.2],pr:[66,0,0],sp:[78,0,0],nk:[36,0,0],hold:3}),Q(2,{arms:Is,p:[0,.87,-.17],pr:[46,0,0],sp:[74,0,0],nk:[38,0,0]}),Q(1.9,{arms:Zn,p:[0,.905,-.08],pr:[16,0,0],sp:[46,0,0],nk:[36,0,0]}),Q(1.8,{arms:Zn,sp:[12,0,0],nk:[24,0,0]}),Q(1.4,{arms:Zn,hold:.8}),Q(1.5,{arms:{...Ai,c:[.24,.34,.06]}}),Q(1.6,{arms:{...Qn,hand:"open"}})],out:[Q(1.6,{arms:Me([.34,-.3,.12],[.4,0,-1],[.65,-.7,.25],[-.1,-.7,.4])}),Q(1.2,{arms:Bn,p:[0,.918,0]})]};const Xi=(i,e,t={})=>{const n=e*.8,r=Math.cos(n),s=Math.sin(n),a=o=>({w:[e*.275+o*.026*r,.345,.4-Math.abs(e)*.17-o*.026*s],tog:!0,e:[o,0,-.4],f:[s-o*.07*r,-.55,r+o*.07*s],n:[-o*r,0,o*s],hand:"pray"});return Q(i,{p:[e*.03,.88,-.165],pr:[84,e*14,0],sp:[26,e*34,e*8],nk:[-30,e*24,0],hl:a(1),hr:a(-1),...t})};st[12]={in:[Q(1.6,{arms:{...ta,c:[.43,-.18,.12],f:[.85,-.45,.2],n:[.05,-.1,1]}}),Q(1.7,{arms:{...Ai,n:[-.45,.4,.8]},sp:[-7,0,0],nk:[-26,0,0]}),Q(2.2,{arms:sn(.562,.03),p:[0,.944,.01],sp:[-6,0,0],nk:[-32,0,0],hold:2}),Q(2,{arms:sn(.55,.09,[0,1,.12]),p:[0,.915,-.1],pr:[42,0,0],sp:[6,0,0],nk:[-18,0,0]}),Q(1.8,{arms:sn(.44,.3,[0,.8,.6]),p:[0,.895,-.16],pr:[72,0,0],sp:[16,0,0],nk:[-20,0,0]}),Xi(2,0,{hold:1.6}),Xi(2.4,1,{hold:1.6}),Xi(2.2,0),Xi(2.4,-1,{hold:1.6}),Xi(2.2,0,{hold:.8}),Q(2,{arms:sn(.44,.3,[0,.8,.6]),p:[0,.895,-.15],pr:[66,0,0],sp:[14,0,0],nk:[-14,0,0]}),Q(2,{arms:sn(.55,.09,[0,1,.12]),p:[0,.925,-.06],pr:[26,0,0],sp:[2,0,0],nk:[-12,0,0]}),Q(1.8,{arms:sn(.545,.07),p:[0,.944,0],nk:[-8,0,0]}),Q(1.8,{arms:sn(.17,.25,[0,1,.1],[1,-.7,0])}),Q(1.6,{arms:sn(-.13,.22,[0,1,.12],[1,-.5,0]),hold:1.4})],out:[Q(1.6,{arms:Bn,p:[0,.918,0]})]};const n1=i=>[yn(1.4,.5),...st[i].lead??[],...st[i].in,...st[i].out],Sl=i=>i.map(rn),nn=(i,e,t=!1)=>e.map(n=>{const r={...n};return El.set(r,[i,t]),r}),El=new Map,Dr=i=>[...nn(i,[yn(1.2),...st[i].in,...st[i].out]),...nn(i,[yn(1.2),...Sl([...st[i].in,...st[i].out])],!0)],yl=[...nn(1,[yn(1.4,1.2),...st[1].in]),...nn(2,st[2].in),...nn(3,[...st[3].in,...st[3].out]),...Dr(4),...Dr(5),...nn(6,[yn(1.2),...st[6].in,...st[6].out]),...nn(7,[yn(1.2),...st[7].in]),...nn(7,[...Sl(st[7].in),...st[7].out],!0),...nn(8,[yn(1.2),...st[8].in,...st[8].out]),...Dr(9),...Dr(10),...nn(11,[yn(1.2),...st[11].in,...st[11].out]),...nn(12,[yn(1.2),...st[12].in,...st[12].out])];(()=>{const i=[];let e=0;for(const t of yl){const[n,r]=El.get(t),s=i.at(-1);(!s||s[1]!==n||s[2]!==r)&&i.push([e,n,r]),e+=t.d+(t.hold??0)}return i})();const Yt=(i,e,t,n)=>({id:"yjj-"+i,main:e,help:t,view:n,moves:!0,calm:!0,seq:n1(i)}),i1=[Yt(1,["front shoulders"],["side shoulders","biceps","upper back"],[28,6]),Yt(2,["side shoulders"],["front shoulders","rear shoulders","upper back"],[18,6]),Yt(3,["side shoulders","front shoulders"],["triceps","upper back","serratus"],[22,5]),Yt(4,["obliques","r:side shoulders"],["upper back","r:triceps","r:front shoulders","lower back"],[14,6]),Yt(5,["r:quads","upper back","lats"],["r:biceps","r:glutes","l:rear shoulders","obliques","l:calves","l:inner thighs"],[-12,7]),Yt(6,["lower back","hamstrings"],["front shoulders","glutes","upper back","serratus"],[52,7]),Yt(7,["obliques"],["upper back","lower back","lats","r:triceps","l:rear shoulders","neck","quads"],[-20,7]),Yt(8,["quads","inner thighs"],["glutes","side glutes","front shoulders","calves"],[18,8]),Yt(9,["l:quads","obliques"],["l:glutes","inner thighs","r:front shoulders","r:chest","r:forearms"],[16,7]),Yt(10,["r:quads","r:glutes"],["l:hip flexors","lower back","front shoulders","forearms","upper back"],[62,8]),Yt(11,["lower back"],["hamstrings","upper back","abs","neck"],[58,7]),Yt(12,["hamstrings","lower back"],["obliques","glutes","upper back","calves"],[34,8]),{id:"yjj-form",main:[],help:["side shoulders","front shoulders","upper back","obliques","quads","lower back"],view:[16,7],moves:!0,calm:!0,form:!0,seq:yl}],fn=(i,e)=>({l:i,r:Ut(i),hl:e,hr:Ut(e)}),Yi={s:[.1,-.5,.03],e:[.25,0,-1],f:[.05,-1,.12],n:[-1,0,0],hand:"rest"},Ki=(i,e,t,n=[0,.03,1])=>({w:[i,.036,e],e:t,f:n,n:[0,-1,0],hand:"flat"}),Io=[{id:"squat",name:"Squat",main:["quads","glutes"],help:["hamstrings","inner thighs","lower back","abs","calves","side glutes"],secs:3.4,view:[38,8],a:{p:[0,.945,0],pr:[2,0,0],...fn({a:[.185,.072,0],r:[0,14,0],k:[.25,0,1]},{s:[.02,-.04,.495],e:[.5,-1,0],f:[0,.1,1],n:[0,-1,0],hand:"flat"})},b:{p:[0,.475,-.235],pr:[30,0,0],sp:[4,0,0],nk:[-20,0,0],...fn({a:[.185,.072,0],r:[0,14,0],k:[.42,0,1]},{s:[.02,.03,.495],e:[.5,-1,0],f:[0,.1,1],n:[0,-1,0],hand:"flat"})}},{id:"push-up",name:"Push-up",main:["chest","triceps"],help:["front shoulders","abs","serratus","quads","glutes"],secs:3.2,view:[52,14],a:{line:.54,nk:[-10,0,0],...fn({d:[.03,-1,.03],r:[74,0,0],toe:0,k:[0,-1,.05]},Ki(.29,0,[.45,.1,-1]))},b:{line:.268,nk:[-14,0,0],...fn({d:[.03,-1,.03],r:[84,0,0],toe:0,k:[0,-1,.05]},Ki(.29,0,[.75,.9,-.75]))}},{id:"lunge",name:"Lunge",main:["l:quads","l:glutes"],help:["r:quads","r:glutes","hamstrings","l:calves","l:side glutes","l:inner thighs"],secs:3.2,view:[62,8],a:{p:[0,.832,.02],pr:[4,0,0],l:{a:[.11,.072,.42],r:[0,2,0]},r:{ball:[-.11,.014,-.5],r:[46,0,0],k:[0,0,1]},hl:Yi,hr:Ut(Yi)},b:{p:[0,.535,0],pr:[4,0,0],l:{a:[.11,.072,.42],r:[0,2,0]},r:{ball:[-.11,.014,-.5],r:[66,0,0],k:[0,-.6,1]},hl:Yi,hr:Ut(Yi)}},{id:"glute-bridge",name:"Glute bridge",main:["glutes","hamstrings"],help:["lower back","abs","quads","side glutes"],secs:3.4,view:[68,12],a:{sh:[0,.112,-.45],pr:[-88,0,0],nk:[-28,0,0],...fn({a:[.13,.072,.4],r:[0,4,0],k:[.05,1,.3]},Ki(.33,.02,[1,.1,0],[.05,.03,1]))},b:{sh:[0,.102,-.45],pr:[-122,0,0],sp:[14,0,0],nk:[22,0,0],...fn({a:[.13,.072,.4],r:[0,4,0],k:[.05,1,.3]},Ki(.33,.02,[1,.1,0],[.05,.03,1]))}},{id:"pull-up",name:"Pull-up",main:["lats","biceps"],help:["upper back","rear shoulders","forearms","abs"],secs:3.8,view:[205,4],prop:"bar",a:{sh:[0,1.508,-.03],pr:[4,0,0],...fn({h:[.02,-.8,-.2],shin:32,k:[.05,0,1]},{w:[.31,2.075,-.02],e:[.8,-.2,.2],f:[0,1,.12],n:[0,0,1],hand:"grip"})},b:{sh:[0,2,-.17],pr:[-12,0,0],sp:[-6,0,0],nk:[6,0,0],...fn({h:[.02,-.76,-.3],shin:32,k:[.05,0,1]},{w:[.31,2.075,-.02],e:[.75,-1,-.25],f:[0,1,.12],n:[0,0,1],hand:"grip"})}},{id:"side-plank",name:"Side plank",main:["l:obliques","l:side glutes"],help:["abs","l:side shoulders","l:serratus","lower back"],hold:!0,view:[30,13],a:{sh:[.4,.485,0],pr:[0,0,-76],l:{floor:[.057,0],r:[0,0,-88],k:[0,0,1]},r:{floor:[.139,0],r:[0,0,-88],k:[0,0,1]},hl:{w:[.46,.045,.26],e:[0,-1,-.45],f:[0,.03,1],n:[0,-1,0],hand:"flat"},hr:{s:[0,.51,0],e:[0,0,-1],f:[0,1,0],n:[0,0,1],hand:"flat"}}},{id:"figure-four-sit",name:"Figure four sit",main:["r:glutes","triceps"],help:["r:quads","r:hamstrings","r:side glutes","front shoulders","abs"],secs:3.4,view:[38,14],prop:"couch",a:{F:{p:[0,.468,-.055]},p:[0,.495,-.05],pr:[-6,0,0],sp:[6,0,0],r:{a:[-.13,.072,.36],r:[0,-4,0],k:[-.1,.6,1]},l:{onKnee:[.075,.075,-.075],shin:12,k:[1,.55,.65]},...(()=>{const i={w:[.27,.472,-.268],wF:[.27,.466,-.26],e:[.35,0,-1],f:[.32,-.14,1],n:[0,-1,0],hand:"edge",lift:-8};return{hl:i,hr:Ut(i)}})()},b:{p:[0,.355,-.03],pr:[-12,0,0],sp:[14,0,0],r:{a:[-.13,.072,.36],r:[0,-4,0],k:[-.1,.6,1]},l:{onKnee:[.075,.075,-.075],shin:12,k:[1,.55,.65]},...(()=>{const i={w:[.27,.472,-.268],wF:[.27,.466,-.26],e:[.35,0,-1],f:[.32,-.14,1],n:[0,-1,0],hand:"edge",lift:-8};return{hl:i,hr:Ut(i)}})()}},{id:"horse-stance",name:"Horse stance",main:["quads","inner thighs"],help:["glutes","side glutes","lower back","abs","calves"],hold:!0,view:[22,8],a:{p:[0,.565,-.1],pr:[6,0,0],...fn({a:[.44,.072,.06],r:[0,38,0],k:[1,0,.95]},{hip:[.202,.105,-.02],hipF:[.18,.105,-.02],e:[.25,.1,-1],f:[-.1,0,1],n:[0,1,0],hand:"fist"})}}],r1=[...Io,...i1,...$f({both:fn,HANG:Yi,palm:Ki,FIRST:Io})],na=new Map(r1.map(i=>[i.id,i])),s1=new Set(["couch-lunge-dip","couch-stretch-hold","knee-drop-hold","yjj-4","yjj-5","yjj-7","yjj-9","yjj-10"]),a1=(i,e)=>!!e&&e==="right"!==s1.has(i),Fo={dark:{stage:["#1b2542","#070a14"],lamp:1,env:.2,cloth:"#222a42",trim:"#e8c27a",body:"#9198ab",groove:"#1b2236",main:"#ff2a26",help:"#ffbe1a",prop:"#2b3658",bar:"#9aa3b8",sky:"#cfd8ff",ground:"#1a1d2c",rim:"#8fa8ff",shadow:.55},light:{stage:["#ffffff","#eef0f5"],lamp:.62,env:.26,cloth:"#39435f",trim:"#c79a45",body:"#b4bac8",groove:"#6b7388",main:"#f0201f",help:"#f5a800",prop:"#b9c1d3",bar:"#5b6480",sky:"#ffffff",ground:"#aab2c6",rim:"#ffffff",shadow:.22}},No=i=>[...new Set(i.map(e=>e.replace(/^[lr]:/,"")))];function u1(i){const e=na.get(i);if(!e)return null;const t=No(e.main);return{main:t,help:No(e.help).filter(n=>!t.includes(n)),stretch:!!e.stretch&&!t.length}}const h1=i=>na.has(i),zs=i=>i*i*(3-2*i),o1=i=>i<.06?0:i<.82?(i-.06)/.76:1,l1=i=>i<.05?i/.05:i>.92?(1-i)/.08:1,Uo=i=>i<.08?0:i<.5?zs((i-.08)/.42):i<.6?1:i<.94?1-zs((i-.6)/.34):0;let Nr=null;function d1(){return Nr??(Nr=c1().catch(i=>{throw Nr=null,i})),Nr}async function c1(){var qe;const i=document.createElement("canvas").getContext("webgl2");if(!i)throw new Error("no 3D on this phone");(qe=i.getExtension("WEBGL_lose_context"))==null||qe.loseContext();const e=new Tf({antialias:!1,powerPreference:"low-power"});let t;try{t=await zf("/figure/")}catch(se){throw e.dispose(),e.forceContextLoss(),se}const n=e.domElement;Object.assign(n.style,{width:"100%",height:"100%",display:"block",touchAction:"pan-y",cursor:"grab"}),e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=2,e.toneMapping=0;const r=new zo,s=new Kt(26,4/3,.05,60),a=new Qi(e);r.environment=a.fromScene(new Af,.04).texture,a.dispose();const o=new Df(e,new Gt(4,4,{type:1016,samples:4})),l=new bi(new Ne(256,256),.3,.6,.62);o.addPass(new If(r,s)),o.addPass(l),o.addPass(new Nf);const c=new Mc("#fff","#222",.22),h=new Ss("#fff1dc",1),d=new Ss("#8fa8ff",2),u=new Ss("#fff",1.9);u.position.set(.7,5,1.7),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.radius=4,u.shadow.normalBias=.022,u.shadow.bias=-4e-4,Object.assign(u.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7,near:1,far:7}),r.add(c,h,d,u,h.target,d.target);const g=new St(new Ys(2.6,48),new cc({opacity:.4}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,r.add(g);const _=new Si({roughness:.85}),M=new Si({roughness:.35,metalness:.4}),m=new Si({roughness:.9,transparent:!0,opacity:.5,depthWrite:!1}),p={};let S=null,A=null,b=null,w=0,y=0,f=2,E=null,D=null,R="",U=null,C=null,L=!1,O=0,k=null,X=null,N=0;const W={th:.6,phi:1.45,d:5,c:new B(0,.9,0)};let H=null,K=0,re=null;function ge(){const se=Fo[D.dark?"dark":"light"],we=document.createElement("canvas");we.width=we.height=256;const Be=we.getContext("2d"),Le=Be.createRadialGradient(128,122,4,128,126,127);Le.addColorStop(0,se.stage[0]),Le.addColorStop(.55,D.dark?"#10172b":"#f8f9fb"),Le.addColorStop(1,se.stage[1]),Be.fillStyle=se.stage[1],Be.fillRect(0,0,256,256),Be.fillStyle=Le,Be.fillRect(0,0,256,256),U==null||U.dispose(),U=new lc(we),U.colorSpace=Wt,r.background=U;for(const De of Object.values(p))De.setLook(se);_.color.set(se.prop),m.color.set(se.prop),M.color.set(se.bar),r.environmentIntensity=se.env,h.intensity=1.05*se.lamp,u.intensity=1.9*se.lamp,d.intensity=2.2*se.lamp,l.enabled=D.dark,c.color.set(se.sky),c.groundColor.set(se.ground),d.color.set(se.rim),g.material.opacity=se.shadow}function Ge(se,we){var Le;let Be=qf(C,se,D.sex);if(L&&(Be=rn(Be)),we&&C.seq){if(X){const De=(performance.now()-N)/1400;De<1?Be=Xf(X,Be,De):X=null}k=Be}S.pose(Be,(Le=C.a)!=null&&Le.line?C.a:void 0)}function Y(){const se=new gn,we=[],Be=Ye=>{se.expandByPoint(Ye),we.push(Ye.clone())};for(const Ye of C.seq?Array.from({length:30},(ht,F)=>F/30):C.cycle||C.keys?[0,.125,.25,.375,.5,.625,.75,.875,1]:[0,1]){Ge(Ye);for(const ht of Object.values(S.P))Be(ht);for(const ht of["l","r"])Be(new B(0,0,.09).applyQuaternion(S.W["ball_"+ht]).add(S.P["ball_"+ht]));Be(new B(0,.17*S.k,.02).applyQuaternion(S.W.head).add(S.P.head))}if(C.prop==="bar")Be(new B(0,2.2*S.k,0));else if(C.prop&&!C.prop.startsWith("wall")){const Ye=new gn().setFromObject(A);(C.prop==="couch"||C.prop==="bench")&&(Ye.min.x=Math.max(Ye.min.x,-.45),Ye.max.x=Math.min(Ye.max.x,.45)),se.union(Ye)}se.min.y=Math.min(se.min.y,C.prop==="bar"?9:0),se.expandByScalar(.06);const Le=se.getCenter(new B),De=s.clone(),Je=C.view[0]*Math.PI/180;let pt=2.4;for(let Ye=0;Ye<60;Ye++){let ht=0;for(let F=0;F<8;F++){De.position.setFromSphericalCoords(pt,1.43,F*Math.PI/4+Je).add(Le),De.lookAt(Le),De.updateMatrixWorld();for(const Et of we){const Ee=Et.clone().project(De);ht=Math.max(ht,Math.abs(Ee.x),Math.abs(Ee.y))}}if(ht<.93)break;pt*=Math.min(1.08,Math.max(1.01,ht/.93))}return{c:Le,d:pt}}function ee(se){const we=Y(),Be=(L?-C.view[0]:C.view[0])*Math.PI/180,De={th:W.th+Math.atan2(Math.sin(Be-W.th),Math.cos(Be-W.th)),phi:Math.PI/2-C.view[1]*Math.PI/180,d:we.d,c:we.c};se?(Object.assign(W,{th:De.th,phi:De.phi,d:De.d}),W.c.copy(De.c),H=null):H={a:{...W,c:W.c.clone()},b:De,t:0},K=0}function fe(){if(!b)return;const se=b.clientWidth,we=b.clientHeight;!se||!we||(e.setSize(se,we,!1),o.setPixelRatio(e.getPixelRatio()),o.setSize(se,we),s.aspect=se/we,s.updateProjectionMatrix(),C&&ee(!0),f=2)}const ye=new ResizeObserver(fe);function pe(se){var Ye;const we=D;D=se;const Be=na.get(se.id);if(!Be)return;const Le=a1(se.id,se.side),De=!we||we.sex!==se.sex,Je=De||C!==Be||L!==Le;De&&(S&&r.remove(S.root),p[Ye=se.sex]??(p[Ye]=new Vf(t,se.sex,Fo.dark)),S=p[se.sex],r.add(S.root),R="");const pt=se.dark?"dark":"light";if(R!==pt&&(R=pt,ge()),Je){X=!De&&(C!=null&&C.seq)&&Be.seq&&k?k:null,N=performance.now();const ht=C;C=Be,L=Le,O=0,n.style.opacity="1",S.setMuscles(...[C.main,C.help].map(F=>L?Yf(F):F)),A&&(r.remove(A),A.traverse(F=>{var Et;return(Et=F.geometry)==null?void 0:Et.dispose()})),A=Zf(C,_,M,m),A.scale.setScalar(S.k),L&&(A.scale.x*=-1),r.add(A),ee(!ht||se.calm)}f=2,Ue()}function Ue(){!w&&b&&!document.hidden&&(y=performance.now(),w=requestAnimationFrame(mt))}function mt(se){if(w=0,!b||!C||document.hidden||E!=null&&E.gone)return;const we=Math.min((se-y)/1e3,.05);y=se,D.playing&&!D.calm&&(O+=we,f=Math.max(f,1));let Le;if(C.seq){const De=fl(C.seq),Je=D.clock;if(Je){const pt=Math.max(1,Math.round(Je.secs/De)),Ye=pt*De/Je.secs,ht=Ye>.84&&Ye<1.18;Le=Je.at()*(ht?Ye:1)/De%1}else Le=0;X&&(f=Math.max(f,1))}else if(D.calm)Le=C.hold?.5:C.cycle||C.keys?0:1;else{const De=O/(C.secs??4)%1;Le=C.hold?.5-.5*Math.cos(O*1.4):C.cycle?De:C.slow?o1(De):(C.keys,Uo(De)),C.slow&&(n.style.opacity=String(l1(De)))}if(H){H.t=Math.min(1,H.t+we/.7);const De=zs(H.t),{a:Je,b:pt}=H;for(const Ye of["th","phi","d"])W[Ye]=Je[Ye]+(pt[Ye]-Je[Ye])*De;W.c.lerpVectors(Je.c,pt.c,De),H.t===1&&(H=null),f=2}if(Math.abs(K)>.02&&!re&&(W.th+=K*we,K*=Math.exp(-we*4.5),f=2),f>0){f-=1,Ge(Le,!0),S.uni.uPulse.value=!C.hold&&!C.cycle&&!C.seq?.75+.75*Le:1.05+.3*Math.sin(O*2.4),s.position.setFromSphericalCoords(W.d,W.phi,W.th).add(W.c),s.lookAt(W.c);const De=s.position.clone().sub(W.c).normalize(),Je=new B(De.z,0,-De.x).normalize();h.target.position.copy(W.c),d.target.position.copy(W.c),h.position.copy(W.c).addScaledVector(De,1.5).addScaledVector(Je,-2.3).add(new B(0,1.3,0)),d.position.copy(W.c).addScaledVector(De,-2).addScaledVector(Je,1.6).add(new B(0,1.6,0)),o.render(),Pe+=1}w=requestAnimationFrame(mt)}let Pe=0;n.addEventListener("pointerdown",se=>{re={x:se.clientX,y:se.clientY,at:performance.now()},K=0,H=null;try{n.setPointerCapture(se.pointerId)}catch{}}),n.addEventListener("pointermove",se=>{var Je;if(!re)return;const we=performance.now(),Be=se.clientX-re.x,Le=se.clientY-re.y,De=.0105;W.th-=Be*De,se.pointerType==="mouse"&&(W.phi=Math.min(1.62,Math.max(.35,W.phi-Le*De*.7))),K=-Be*De/Math.max(.008,(we-re.at)/1e3),K=Math.max(-7,Math.min(7,K)),re={x:se.clientX,y:se.clientY,at:we},f=2,Be&&((Je=je.onTurn)==null||Je.call(je))});const it=()=>{re&&performance.now()-re.at>90&&(K=0),re=null};n.addEventListener("pointerup",it),n.addEventListener("pointercancel",it),document.addEventListener("visibilitychange",Ue),n.addEventListener("webglcontextlost",se=>{var we;se.preventDefault(),E={gone:!0},cancelAnimationFrame(w),w=0,Nr=null,(we=je.onLost)==null||we.call(je)});const je={onTurn:null,onLost:null,set:pe,mount(se){b&&ye.unobserve(b),b=se,se.appendChild(n),ye.observe(se),fe(),Ue()},unmount(se){b===se&&(ye.unobserve(se),n.remove(),b=null,cancelAnimationFrame(w),w=0,je.onTurn=je.onLost=null)},peek:()=>{var se,we,Be,Le;return{geo:e.info.memory.geometries,tex:e.info.memory.textures,id:C==null?void 0:C.id,over:L,frames:Pe,th:W.th,hand:(we=(se=S==null?void 0:S.P)==null?void 0:se.hand_l)==null?void 0:we.toArray(),handR:(Le=(Be=S==null?void 0:S.P)==null?void 0:Be.hand_r)==null?void 0:Le.toArray(),sex:D==null?void 0:D.sex,main:C==null?void 0:C.main}}};return n.figure=je,je}export{d1 as getStage,h1 as knows,u1 as muscles};
