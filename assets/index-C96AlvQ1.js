(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kr="175",Ri={ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ql=0,Pa=1,Zl=2,Wc=1,Xc=2,Cn=3,Wn=0,Xe=1,we=2,Dn=0,Li=1,Ii=2,Ra=3,La=4,jl=5,ti=100,Kl=101,Jl=102,$l=103,Ql=104,th=200,eh=201,nh=202,ih=203,rr=204,ar=205,sh=206,oh=207,rh=208,ah=209,ch=210,lh=211,hh=212,uh=213,dh=214,cr=0,lr=1,hr=2,Ui=3,ur=4,dr=5,fr=6,pr=7,Yc=0,fh=1,ph=2,Hn=0,qc=1,Zc=2,jc=3,Jr=4,Kc=5,Jc=6,$c=7,Qc=300,Ni=301,Fi=302,mr=303,gr=304,po=306,Nn=1e3,Rn=1001,_r=1002,$e=1003,mh=1004,ws=1005,gn=1006,Mo=1007,ni=1008,xn=1009,tl=1010,el=1011,ls=1012,$r=1013,ii=1014,_n=1015,vn=1016,Qr=1017,ta=1018,hs=1020,nl=35902,il=1021,sl=1022,nn=1023,ol=1024,rl=1025,us=1026,ds=1027,ea=1028,na=1029,al=1030,ia=1031,sa=1033,to=33776,eo=33777,no=33778,io=33779,vr=35840,xr=35841,Mr=35842,wr=35843,yr=36196,Sr=37492,br=37496,Er=37808,Tr=37809,Ar=37810,Cr=37811,Pr=37812,Rr=37813,Lr=37814,Dr=37815,Ir=37816,Ur=37817,Nr=37818,Fr=37819,Or=37820,Br=37821,so=36492,zr=36494,kr=36495,cl=36283,Gr=36284,Vr=36285,Hr=36286,gh=3200,_h=3201,ll=0,vh=1,mn="",Ue="srgb",Oi="srgb-linear",co="linear",he="srgb",di=7680,Da=519,xh=512,Mh=513,wh=514,hl=515,yh=516,Sh=517,bh=518,Eh=519,Ia=35044,Ua="300 es",Ln=2e3,lo=2001;class ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Na=1234567;const is=Math.PI/180,Bi=180/Math.PI;function li(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function oa(s,t){return(s%t+t)%t}function Th(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Ah(s,t,e){return s!==t?(e-s)/(t-s):0}function ss(s,t,e){return(1-e)*s+e*t}function Ch(s,t,e,n){return ss(s,t,1-Math.exp(-e*n))}function Ph(s,t=1){return t-Math.abs(oa(s,t*2)-t)}function Rh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Lh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ih(s,t){return s+Math.random()*(t-s)}function Uh(s){return s*(.5-Math.random())}function Nh(s){s!==void 0&&(Na=s);let t=Na+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fh(s){return s*is}function Oh(s){return s*Bi}function Bh(s){return(s&s-1)===0&&s!==0}function zh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Gh(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ai(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const gt={DEG2RAD:is,RAD2DEG:Bi,generateUUID:li,clamp:Yt,euclideanModulo:oa,mapLinear:Th,inverseLerp:Ah,lerp:ss,damp:Ch,pingpong:Ph,smoothstep:Rh,smootherstep:Lh,randInt:Dh,randFloat:Ih,randFloatSpread:Uh,seededRandom:Nh,degToRad:Fh,radToDeg:Oh,isPowerOfTwo:Bh,ceilPowerOfTwo:zh,floorPowerOfTwo:kh,setQuaternionFromProperEuler:Gh,normalize:Ge,denormalize:Ai};class H{constructor(t=0,e=0){H.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,i,o,r,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=i[0],m=i[3],p=i[6],x=i[1],v=i[4],_=i[7],E=i[2],A=i[5],C=i[8];return o[0]=r*M+a*x+c*E,o[3]=r*m+a*v+c*A,o[6]=r*p+a*_+c*C,o[1]=l*M+h*x+u*E,o[4]=l*m+h*v+u*A,o[7]=l*p+h*_+u*C,o[2]=d*M+f*x+g*E,o[5]=d*m+f*v+g*A,o[8]=d*p+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(i*l-h*n)*M,t[2]=(a*n-i*r)*M,t[3]=d*M,t[4]=(h*e-i*c)*M,t[5]=(i*o-a*e)*M,t[6]=f*M,t[7]=(n*c-l*e)*M,t[8]=(r*e-n*o)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new Zt;function ul(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vh(){const s=ho("canvas");return s.style.display="block",s}const Fa={};function oo(s){s in Fa||(Fa[s]=!0,console.warn(s))}function Hh(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Wh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oa=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ba=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yh(){const s={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===he&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mn?co:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Oi]:{primaries:t,whitePoint:n,transfer:co,toXYZ:Oa,fromXYZ:Ba,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Oa,fromXYZ:Ba,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}const ie=Yh();function In(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Di(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fi;class qh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=ho("canvas")),fi.width=t.width,fi.height=t.height;const i=fi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ho("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=In(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zh=0;class ra{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(yo(i[r].image)):o.push(yo(i[r]))}else o=yo(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function yo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jh=0;class ze extends ci{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Rn,i=Rn,o=gn,r=ni,a=nn,c=xn,l=ze.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=li(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case _r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case _r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Qc;ze.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(f+1)/2,E=(p+1)/2,A=(h+d)/4,C=(u+M)/4,T=(g+m)/4;return v>_&&v>E?v<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(v),i=A/n,o=C/n):_>E?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=A/i,o=T/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=C/o,i=T/o),this.set(n,i,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-M)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kh extends ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ra(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends Kh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dl extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jh extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],g=o[r+2],M=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=M;return}if(u!==M||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*M,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const E=Math.sqrt(v),A=Math.atan2(E,p*x);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}const _=a*x;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+M*_,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(o/2),d=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-o*c,this._y=i*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,n=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(za.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(za.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=i+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const So=new b,za=new si;class hi{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ln):ln.fromBufferAttribute(o,r),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),Ss.subVectors(this.max,qi),pi.subVectors(t.a,qi),mi.subVectors(t.b,qi),gi.subVectors(t.c,qi),Fn.subVectors(mi,pi),On.subVectors(gi,mi),qn.subVectors(pi,gi);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-qn.z,qn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,qn.z,0,-qn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-qn.y,qn.x,0];return!bo(e,pi,mi,gi,Ss)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,pi,mi,gi,Ss))?!1:(bs.crossVectors(Fn,On),e=[bs.x,bs.y,bs.z],bo(e,pi,mi,gi,Ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new b,new b,new b,new b,new b,new b,new b,new b],ln=new b,ys=new hi,pi=new b,mi=new b,gi=new b,Fn=new b,On=new b,qn=new b,qi=new b,Ss=new b,bs=new b,Zn=new b;function bo(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Zn.fromArray(s,o);const a=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),c=t.dot(Zn),l=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $h=new hi,Zi=new b,Eo=new b;class Vi{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$h.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);const e=Zi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Eo)),this.expandByPoint(Zi.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new b,To=new b,Es=new b,Bn=new b,Ao=new b,Ts=new b,Co=new b;class aa{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){To.copy(t).add(e).multiplyScalar(.5),Es.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(To);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Es),a=Bn.dot(this.direction),c=-Bn.dot(Es),l=Bn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(To).addScaledVector(Es,d),f}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),i=bn.dot(bn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,i,o){Ao.subVectors(e,t),Ts.subVectors(n,t),Co.crossVectors(Ao,Ts);let r=this.direction.dot(Co),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bn.subVectors(this.origin,t);const c=a*this.direction.dot(Ts.crossVectors(Bn,Ts));if(c<0)return null;const l=a*this.direction.dot(Ao.cross(Bn));if(l<0||c+l>r)return null;const h=-a*Bn.dot(Co);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,o,r,a,c,l,h,u,d,f,g,M,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,h,u,d,f,g,M,m)}set(t,e,n,i,o,r,a,c,l,h,u,d,f,g,M,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/_i.setFromMatrixColumn(t,0).length(),o=1/_i.setFromMatrixColumn(t,1).length(),r=1/_i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,M=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-M*l,e[9]=-a*c,e[2]=M-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d+M*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=M+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d-M*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=M-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,M=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,M=a*l;e[0]=c*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,M=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qh,t,tu)}lookAt(t,e,n){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),zn.crossVectors(n,Ke),zn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),zn.crossVectors(n,Ke)),zn.normalize(),As.crossVectors(Ke,zn),i[0]=zn.x,i[4]=As.x,i[8]=Ke.x,i[1]=zn.y,i[5]=As.y,i[9]=Ke.y,i[2]=zn.z,i[6]=As.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],x=n[3],v=n[7],_=n[11],E=n[15],A=i[0],C=i[4],T=i[8],y=i[12],w=i[1],L=i[5],N=i[9],U=i[13],k=i[2],W=i[6],q=i[10],V=i[14],G=i[3],rt=i[7],dt=i[11],_t=i[15];return o[0]=r*A+a*w+c*k+l*G,o[4]=r*C+a*L+c*W+l*rt,o[8]=r*T+a*N+c*q+l*dt,o[12]=r*y+a*U+c*V+l*_t,o[1]=h*A+u*w+d*k+f*G,o[5]=h*C+u*L+d*W+f*rt,o[9]=h*T+u*N+d*q+f*dt,o[13]=h*y+u*U+d*V+f*_t,o[2]=g*A+M*w+m*k+p*G,o[6]=g*C+M*L+m*W+p*rt,o[10]=g*T+M*N+m*q+p*dt,o[14]=g*y+M*U+m*V+p*_t,o[3]=x*A+v*w+_*k+E*G,o[7]=x*C+v*L+_*W+E*rt,o[11]=x*T+v*N+_*q+E*dt,o[15]=x*y+v*U+_*V+E*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],m=t[11],p=t[15];return g*(+o*c*u-i*l*u-o*a*d+n*l*d+i*a*f-n*c*f)+M*(+e*c*f-e*l*d+o*r*d-i*r*f+i*l*h-o*c*h)+m*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],m=t[14],p=t[15],x=u*m*l-M*d*l+M*c*f-a*m*f-u*c*p+a*d*p,v=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,_=h*M*l-g*u*l+g*a*f-r*M*f-h*a*p+r*u*p,E=g*u*c-h*M*c-g*a*d+r*M*d+h*a*m-r*u*m,A=e*x+n*v+i*_+o*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=x*C,t[1]=(M*d*o-u*m*o-M*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(a*m*o-M*c*o+M*i*l-n*m*l-a*i*p+n*c*p)*C,t[3]=(u*c*o-a*d*o-u*i*l+n*d*l+a*i*f-n*c*f)*C,t[4]=v*C,t[5]=(h*m*o-g*d*o+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*p-e*c*p)*C,t[7]=(r*d*o-h*c*o+h*i*l-e*d*l-r*i*f+e*c*f)*C,t[8]=_*C,t[9]=(g*u*o-h*M*o-g*n*f+e*M*f+h*n*p-e*u*p)*C,t[10]=(r*M*o-g*a*o+g*n*l-e*M*l-r*n*p+e*a*p)*C,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*C,t[12]=E*C,t[13]=(h*M*i-g*u*i+g*n*d-e*M*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-r*M*i-g*n*c+e*M*c+r*n*m-e*a*m)*C,t[15]=(r*u*i-h*a*i+h*n*c-e*u*c-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,M=r*h,m=r*u,p=a*u,x=c*l,v=c*h,_=c*u,E=n.x,A=n.y,C=n.z;return i[0]=(1-(M+p))*E,i[1]=(f+_)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+p))*A,i[6]=(m+x)*A,i[7]=0,i[8]=(g+v)*C,i[9]=(m-x)*C,i[10]=(1-(d+M))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=_i.set(i[0],i[1],i[2]).length();const r=_i.set(i[4],i[5],i[6]).length(),a=_i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const l=1/o,h=1/r,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Ln){const c=this.elements,l=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Ln)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===lo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Ln){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*l,f=(n+i)*h;let g,M;if(a===Ln)g=(r+o)*u,M=-2*u;else if(a===lo)g=o*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=M,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _i=new b,hn=new re,Qh=new b(0,0,0),tu=new b(1,1,1),zn=new b,As=new b,Ke=new b,ka=new re,Ga=new si;class Mn{constructor(t=0,e=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ka.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ka,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ga.setFromEuler(this),this.setFromQuaternion(Ga,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class fl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let eu=0;const Va=new b,vi=new si,En=new re,Cs=new b,ji=new b,nu=new b,iu=new si,Ha=new b(1,0,0),Wa=new b(0,1,0),Xa=new b(0,0,1),Ya={type:"added"},su={type:"removed"},xi={type:"childadded",child:null},Po={type:"childremoved",child:null};class oe extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oe.DEFAULT_UP.clone();const t=new b,e=new Mn,n=new si,i=new b(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Zt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(Ha,t)}rotateY(t){return this.rotateOnAxis(Wa,t)}rotateZ(t){return this.rotateOnAxis(Xa,t)}translateOnAxis(t,e){return Va.copy(t).applyQuaternion(this.quaternion),this.position.add(Va.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ha,t)}translateY(t){return this.translateOnAxis(Wa,t)}translateZ(t){return this.translateOnAxis(Xa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ji,Cs,this.up):En.lookAt(Cs,ji,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),vi.setFromRotationMatrix(En),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ya),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ya),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}oe.DEFAULT_UP=new b(0,1,0);oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new b,Tn=new b,Ro=new b,An=new b,Mi=new b,wi=new b,qa=new b,Lo=new b,Do=new b,Io=new b,Uo=new de,No=new de,Fo=new de;class dn{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){un.subVectors(i,e),Tn.subVectors(n,e),Ro.subVectors(t,e);const r=un.dot(un),a=un.dot(Tn),c=un.dot(Ro),l=Tn.dot(Tn),h=Tn.dot(Ro),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,An.x),c.addScaledVector(r,An.y),c.addScaledVector(a,An.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return Uo.setScalar(0),No.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(t,e),No.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Uo,o.x),r.addScaledVector(No,o.y),r.addScaledVector(Fo,o.z),r}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Tn.subVectors(t,e),un.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),un.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Mi.subVectors(i,n),wi.subVectors(o,n),Lo.subVectors(t,n);const c=Mi.dot(Lo),l=wi.dot(Lo);if(c<=0&&l<=0)return e.copy(n);Do.subVectors(t,i);const h=Mi.dot(Do),u=wi.dot(Do);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Mi,r);Io.subVectors(t,o);const f=Mi.dot(Io),g=wi.dot(Io);if(g>=0&&f<=g)return e.copy(o);const M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(wi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qa.subVectors(o,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(qa,a);const p=1/(m+M+d);return r=M*p,a=d*p,e.copy(n).addScaledVector(Mi,r).addScaledVector(wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Oo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class st{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=oa(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Oo(r,o,t+1/3),this.g=Oo(r,o,t),this.b=Oo(r,o,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=pl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ie.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Yt(Oe.r*255,0,255))*65536+Math.round(Yt(Oe.g*255,0,255))*256+Math.round(Yt(Oe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,o=Oe.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-o)/u+(i<o?6:0);break;case i:c=(o-n)/u+2;break;case o:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ue){ie.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Ps);const n=ss(kn.h,Ps.h,e),i=ss(kn.s,Ps.s,e),o=ss(kn.l,Ps.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new st;st.NAMES=pl;let ou=0;class Hi extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=li(),this.name="",this.type="Material",this.blending=Li,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rr,this.blendDst=ar,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rr&&(n.blendSrc=this.blendSrc),this.blendDst!==ar&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Da&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vs extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new b,Rs=new H;let ru=0;class ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ru++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rs.fromBufferAttribute(this,e),Rs.applyMatrix3(t),this.setXY(e,Rs.x,Rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),o=Ge(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ia&&(t.usage=this.usage),t}}class ml extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gl extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let au=0;const en=new re,Bo=new oe,yi=new b,Je=new hi,Ki=new hi,De=new b;class ve extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ul(t)?gl:ml)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Zt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Je.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ki.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Je.min,Ki.min),Je.expandByPoint(De),De.addVectors(Je.max,Ki.max),Je.expandByPoint(De)):(Je.expandByPoint(Ki.min),Je.expandByPoint(Ki.max))}Je.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)De.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(De));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(yi.fromBufferAttribute(t,l),De.add(yi)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new b,c[T]=new b;const l=new b,h=new b,u=new b,d=new H,f=new H,g=new H,M=new b,m=new b;function p(T,y,w){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),d.fromBufferAttribute(o,T),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[T].add(M),a[y].add(M),a[w].add(M),c[T].add(m),c[y].add(m),c[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,y=x.length;T<y;++T){const w=x[T],L=w.start,N=w.count;for(let U=L,k=L+N;U<k;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new b,_=new b,E=new b,A=new b;function C(T){E.fromBufferAttribute(i,T),A.copy(E);const y=a[T];v.copy(y),v.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(A,y);const L=_.dot(c[T])<0?-1:1;r.setXYZW(T,v.x,v.y,v.z,L)}for(let T=0,y=x.length;T<y;++T){const w=x[T],L=w.start,N=w.count;for(let U=L,k=L+N;U<k;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new b,o=new b,r=new b,a=new b,c=new b,l=new b,h=new b,u=new b;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,M),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?f=c[M]*a.data.stride+a.offset:f=c[M]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Za=new re,jn=new aa,Ls=new Vi,ja=new b,Ds=new b,Is=new b,Us=new b,zo=new b,Ns=new b,Ka=new b,Fs=new b;class I extends oe{constructor(t=new ve,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){Ns.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(zo.fromBufferAttribute(u,t),r?Ns.addScaledVector(zo,h):Ns.addScaledVector(zo.sub(e),h))}e.add(Ns)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(o),jn.copy(t.ray).recast(t.near),!(Ls.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ls,ja)===null||jn.origin.distanceToSquared(ja)>(t.far-t.near)**2))&&(Za.copy(o).invert(),jn.copy(t.ray).applyMatrix4(Za),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,E=v;_<E;_+=3){const A=a.getX(_),C=a.getX(_+1),T=a.getX(_+2);i=Os(this,p,t,n,l,h,u,A,C,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Os(this,r,t,n,l,h,u,x,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,E=v;_<E;_+=3){const A=_,C=_+1,T=_+2;i=Os(this,p,t,n,l,h,u,A,C,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=m,v=m+1,_=m+2;i=Os(this,r,t,n,l,h,u,x,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function cu(s,t,e,n,i,o,r,a){let c;if(t.side===Xe?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===Wn,a),c===null)return null;Fs.copy(a),Fs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Fs);return l<e.near||l>e.far?null:{distance:l,point:Fs.clone(),object:s}}function Os(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,Ds),s.getVertexPosition(c,Is),s.getVertexPosition(l,Us);const h=cu(s,t,e,n,Ds,Is,Us,Ka);if(h){const u=new b;dn.getBarycoord(Ka,Ds,Is,Us,u),i&&(h.uv=dn.getInterpolatedAttribute(i,a,c,l,u,new H)),o&&(h.uv1=dn.getInterpolatedAttribute(o,a,c,l,u,new H)),r&&(h.normal=dn.getInterpolatedAttribute(r,a,c,l,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new b,materialIndex:0};dn.getNormal(Ds,Is,Us,d.normal),h.face=d,h.barycoord=u}return h}class Ut extends ve{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(M,m,p,x,v,_,E,A,C,T,y){const w=_/C,L=E/T,N=_/2,U=E/2,k=A/2,W=C+1,q=T+1;let V=0,G=0;const rt=new b;for(let dt=0;dt<q;dt++){const _t=dt*L-U;for(let ht=0;ht<W;ht++){const wt=ht*w-N;rt[M]=wt*x,rt[m]=_t*v,rt[p]=k,l.push(rt.x,rt.y,rt.z),rt[M]=0,rt[m]=0,rt[p]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(ht/C),u.push(1-dt/T),V+=1}}for(let dt=0;dt<T;dt++)for(let _t=0;_t<C;_t++){const ht=d+_t+W*dt,wt=d+_t+W*(dt+1),X=d+(_t+1)+W*(dt+1),ot=d+(_t+1)+W*dt;c.push(ht,wt,ot),c.push(wt,X,ot),G+=6}a.addGroup(f,G,y),f+=G,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=zi(s[e]);for(const i in n)t[i]=n[i]}return t}function lu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _l(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const fs={clone:zi,merge:Ve};var hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vl extends oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new b,Ja=new H,$a=new H;class Ze extends vl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Ja,$a),e.subVectors($a,Ja)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Si=-90,bi=1;class du extends oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Si,bi,t,e);i.layers=this.layers,this.add(i);const o=new Ze(Si,bi,t,e);o.layers=this.layers,this.add(o);const r=new Ze(Si,bi,t,e);r.layers=this.layers,this.add(r);const a=new Ze(Si,bi,t,e);a.layers=this.layers,this.add(a);const c=new Ze(Si,bi,t,e);c.layers=this.layers,this.add(c);const l=new Ze(Si,bi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xl extends ze{constructor(t=[],e=Ni,n,i,o,r,a,c,l,h){super(t,e,n,i,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fu extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ut(5,5,5),o=new Ae({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Dn});o.uniforms.tEquirect.value=e;const r=new I(i,o),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=gn),new du(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class At extends oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pu={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ca{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(t),this.density=e}clone(){return new ca(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ml extends oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wl extends ze{constructor(t=null,e=1,n=1,i,o,r,a,c,l=$e,h=$e,u,d){super(null,r,a,c,l,h,i,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qa extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ei=new re,tc=new re,Bs=[],ec=new hi,mu=new re,Ji=new I,$i=new Vi;class fn extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ei),ec.copy(t.boundingBox).applyMatrix4(Ei),this.boundingBox.union(ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ei),$i.copy(t.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union($i)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),t.ray.intersectsSphere($i)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Ei),tc.multiplyMatrices(n,Ei),Ji.matrixWorld=tc,Ji.raycast(t,Bs);for(let r=0,a=Bs.length;r<a;r++){const c=Bs[r];c.instanceId=o,c.object=this,e.push(c)}Bs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wl(new Float32Array(i*this.count),i,this.count,ea,_n));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Go=new b,gu=new b,_u=new Zt;class Vn{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Go.subVectors(n,e).cross(gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_u.getNormalMatrix(t),i=this.coplanarPoint(Go).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Vi,zs=new b;class la{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,o=new Vn,r=new Vn){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],M=i[10],m=i[11],p=i[12],x=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-o,d-l,m-f,_-p).normalize(),n[1].setComponents(c+o,d+l,m+f,_+p).normalize(),n[2].setComponents(c+r,d+h,m+g,_+x).normalize(),n[3].setComponents(c-r,d-h,m-g,_-x).normalize(),n[4].setComponents(c-a,d-u,m-M,_-v).normalize(),e===Ln)n[5].setComponents(c+a,d+u,m+M,_+v).normalize();else if(e===lo)n[5].setComponents(a,u,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(zs.x=i.normal.x>0?t.max.x:t.min.x,zs.y=i.normal.y>0?t.max.y:t.min.y,zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vu extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nc=new re,Wr=new aa,ks=new Vi,Gs=new b;class yl extends oe{constructor(t=new ve,e=new vu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(i),ks.radius+=o,t.ray.intersectsSphere(ks)===!1)return;nc.copy(i).invert(),Wr.copy(t.ray).applyMatrix4(nc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=d,M=f;g<M;g++){const m=l.getX(g);Gs.fromBufferAttribute(u,m),ic(Gs,m,c,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,M=f;g<M;g++)Gs.fromBufferAttribute(u,g),ic(Gs,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ic(s,t,e,n,i,o,r){const a=Wr.distanceSqToPoint(s);if(a<e){const c=new b;Wr.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class pe extends ze{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sl extends ze{constructor(t,e,n=ii,i,o,r,a=$e,c=$e,l,h=us){if(h!==us&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new H:new b);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new b,i=[],o=[],r=[],a=new b,c=new re;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new b)}o[0]=new b,r[0]=new b;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Yt(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(Yt(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ha extends wn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new H){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xu extends ha{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ua(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const Vs=new b,Vo=new ua,Ho=new ua,Wo=new ua;class oi extends wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new b){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%o]:(Vs.subVectors(i[0],i[1]).add(i[0]),l=Vs);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Vs.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),Vo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,M,m),Ho.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,M,m),Wo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ho.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Wo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Vo.calc(c),Ho.calc(c),Wo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new b().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function Mu(s,t){const e=1-s;return e*e*t}function wu(s,t){return 2*(1-s)*s*t}function yu(s,t){return s*s*t}function os(s,t,e,n){return Mu(s,t)+wu(s,e)+yu(s,n)}function Su(s,t){const e=1-s;return e*e*e*t}function bu(s,t){const e=1-s;return 3*e*e*s*t}function Eu(s,t){return 3*(1-s)*s*s*t}function Tu(s,t){return s*s*s*t}function rs(s,t,e,n,i){return Su(s,t)+bu(s,e)+Eu(s,n)+Tu(s,i)}class bl extends wn{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(rs(t,i.x,o.x,r.x,a.x),rs(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Au extends wn{constructor(t=new b,e=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new b){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(rs(t,i.x,o.x,r.x,a.x),rs(t,i.y,o.y,r.y,a.y),rs(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class El extends wn{constructor(t=new H,e=new H){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends wn{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tl extends wn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(os(t,i.x,o.x,r.x),os(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class da extends wn{constructor(t=new b,e=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new b){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(os(t,i.x,o.x,r.x),os(t,i.y,o.y,r.y),os(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Al extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new H){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(sc(a,c.x,l.x,h.x,u.x),sc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new H().fromArray(i))}return this}}var uo=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:oi,CubicBezierCurve:bl,CubicBezierCurve3:Au,EllipseCurve:ha,LineCurve:El,LineCurve3:Cu,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:da,SplineCurve:Al});class Pu extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new uo[i.type]().fromJSON(i))}return this}}class ps extends Pu{constructor(t){super(),this.type="Path",this.currentPoint=new H,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new El(this.currentPoint.clone(),new H(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Tl(this.currentPoint.clone(),new H(t,e),new H(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new bl(this.currentPoint.clone(),new H(t,e),new H(n,i),new H(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Al(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new ha(t,e,n,i,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Un extends ve{constructor(t=[new H(0,-.5),new H(.5,0),new H(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Yt(i,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new b,d=new H,f=new b,g=new b,M=new b;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,M.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),c.push(f.x,f.y,f.z),M.copy(g)}for(let x=0;x<=e;x++){const v=n+x*h*i,_=Math.sin(v),E=Math.cos(v);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*E,r.push(u.x,u.y,u.z),d.x=x/e,d.y=A/(t.length-1),a.push(d.x,d.y);const C=c[3*A+0]*_,T=c[3*A+1],y=c[3*A+0]*E;l.push(C,T,y)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const _=v+x*t.length,E=_,A=_+t.length,C=_+t.length+1,T=_+1;o.push(E,A,T),o.push(C,T,A)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.points,t.segments,t.phiStart,t.phiLength)}}class as extends Un{constructor(t=1,e=1,n=4,i=8){const o=new ps;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new as(t.radius,t.length,t.capSegments,t.radialSegments)}}class fa extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new b,h=new H;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gt extends ve{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const M=[],m=n/2;let p=0;x(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){const _=new b,E=new b;let A=0;const C=(e-t)/n;for(let T=0;T<=o;T++){const y=[],w=T/o,L=w*(e-t)+t;for(let N=0;N<=i;N++){const U=N/i,k=U*c+a,W=Math.sin(k),q=Math.cos(k);E.x=L*W,E.y=-w*n+m,E.z=L*q,u.push(E.x,E.y,E.z),_.set(W,C,q).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-w),y.push(g++)}M.push(y)}for(let T=0;T<i;T++)for(let y=0;y<o;y++){const w=M[y][T],L=M[y+1][T],N=M[y+1][T+1],U=M[y][T+1];(t>0||y!==0)&&(h.push(w,L,U),A+=3),(e>0||y!==o-1)&&(h.push(L,N,U),A+=3)}l.addGroup(p,A,0),p+=A}function v(_){const E=g,A=new H,C=new b;let T=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const L=g;for(let N=0;N<=i;N++){const k=N/i*c+a,W=Math.cos(k),q=Math.sin(k);C.x=y*q,C.y=m*w,C.z=y*W,u.push(C.x,C.y,C.z),d.push(0,w,0),A.x=W*.5+.5,A.y=q*.5*w+.5,f.push(A.x,A.y),g++}for(let N=0;N<i;N++){const U=E+N,k=L+N;_===!0?h.push(k,k+1,U):h.push(k+1,k,U),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class We extends Gt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new We(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pa extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),h(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new b,_=new b,E=new b;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],_),f(e[A+2],E),c(v,_,E,x)}function c(x,v,_,E){const A=E+1,C=[];for(let T=0;T<=A;T++){C[T]=[];const y=x.clone().lerp(_,T/A),w=v.clone().lerp(_,T/A),L=A-T;for(let N=0;N<=L;N++)N===0&&T===A?C[T][N]=y:C[T][N]=y.clone().lerp(w,N/L)}for(let T=0;T<A;T++)for(let y=0;y<2*(A-T)-1;y++){const w=Math.floor(y/2);y%2===0?(d(C[T][w+1]),d(C[T+1][w]),d(C[T][w])):(d(C[T][w+1]),d(C[T+1][w+1]),d(C[T+1][w]))}}function l(x){const v=new b;for(let _=0;_<o.length;_+=3)v.x=o[_+0],v.y=o[_+1],v.z=o[_+2],v.normalize().multiplyScalar(x),o[_+0]=v.x,o[_+1]=v.y,o[_+2]=v.z}function h(){const x=new b;for(let v=0;v<o.length;v+=3){x.x=o[v+0],x.y=o[v+1],x.z=o[v+2];const _=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;r.push(_,1-E)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const v=r[x+0],_=r[x+2],E=r[x+4],A=Math.max(v,_,E),C=Math.min(v,_,E);A>.9&&C<.1&&(v<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function f(x,v){const _=x*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const x=new b,v=new b,_=new b,E=new b,A=new H,C=new H,T=new H;for(let y=0,w=0;y<o.length;y+=9,w+=6){x.set(o[y+0],o[y+1],o[y+2]),v.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),A.set(r[w+0],r[w+1]),C.set(r[w+2],r[w+3]),T.set(r[w+4],r[w+5]),E.copy(x).add(v).add(_).divideScalar(3);const L=m(E);M(A,w+0,x,L),M(C,w+2,v,L),M(T,w+4,_,L)}}function M(x,v,_,E){E<0&&x.x===1&&(r[v]=x.x-1),_.x===0&&_.z===0&&(r[v]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.vertices,t.indices,t.radius,t.details)}}class ma extends pa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ma(t.radius,t.detail)}}class ga extends ps{constructor(t){super(t),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ps().fromJSON(i))}return this}}function Ru(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Cl(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=Nu(s,t,o,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ms(o,r,e,a,c,l,0),r}function Cl(s,t,e,n,i){let o;if(i===Yu(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=oc(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=oc(r/n|0,s[r],s[r+1],o);return o&&ki(o,o.next)&&(_s(o),o=o.next),o}function ri(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ki(e,e.next)||_e(e.prev,e,e.next)===0)){if(_s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ms(s,t,e,n,i,o,r){if(!s)return;!r&&o&&ku(s,n,i,o);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(o?Du(s,n,i,o):Lu(s)){t.push(c.i,s.i,l.i),_s(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=Iu(ri(s),t),ms(s,t,e,n,i,o,2)):r===2&&Uu(s,t,e,n,i,o):ms(ri(s),t,e,n,i,o,1);break}}}function Lu(s){const t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,o,r),u=Math.min(a,c,l),d=Math.max(i,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&es(i,a,o,c,r,l,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Du(s,t,e,n){const i=s.prev,o=s,r=s.next;if(_e(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,h=i.y,u=o.y,d=r.y,f=Math.min(a,c,l),g=Math.min(h,u,d),M=Math.max(a,c,l),m=Math.max(h,u,d),p=Xr(f,g,t,e,n),x=Xr(M,m,t,e,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=f&&v.x<=M&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&es(a,h,c,u,l,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=M&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&es(a,h,c,u,l,d,_.x,_.y)&&_e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=M&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&es(a,h,c,u,l,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=M&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&es(a,h,c,u,l,d,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Iu(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ki(n,i)&&Rl(n,e,e.next,i)&&gs(n,i)&&gs(i,n)&&(t.push(n.i,e.i,i.i),_s(e),_s(e.next),e=s=i),e=e.next}while(e!==s);return ri(e)}function Uu(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Hu(r,a)){let c=Ll(r,a);r=ri(r,r.next),c=ri(c,c.next),ms(r,t,e,n,i,o,0),ms(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Nu(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=Cl(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Vu(l))}i.sort(Fu);for(let o=0;o<i.length;o++)e=Ou(i[o],e);return e}function Fu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ou(s,t){const e=Bu(s,t);if(!e)return t;const n=Ll(e,s);return ri(n,n.next),ri(e,e.next)}function Bu(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(ki(s,e))return e;do{if(ki(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Pl(i<l?n:o,i,c,l,i<l?o:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);gs(e,s)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&zu(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function zu(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function ku(s,t,e,n){let i=s;do i.z===0&&(i.z=Xr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Gu(i)}function Gu(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function Xr(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Vu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Pl(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function es(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&Pl(s,t,e,n,i,o,r,a)}function Hu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Wu(s,t)&&(gs(s,t)&&gs(t,s)&&Xu(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||ki(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ki(s,t){return s.x===t.x&&s.y===t.y}function Rl(s,t,e,n){const i=Ws(_e(s,t,e)),o=Ws(_e(s,t,n)),r=Ws(_e(e,n,s)),a=Ws(_e(e,n,t));return!!(i!==o&&r!==a||i===0&&Hs(s,e,t)||o===0&&Hs(s,n,t)||r===0&&Hs(e,s,n)||a===0&&Hs(e,t,n))}function Hs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ws(s){return s>0?1:s<0?-1:0}function Wu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Rl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function gs(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function Xu(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ll(s,t){const e=Yr(s.i,s.x,s.y),n=Yr(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function oc(s,t,e,n){const i=Yr(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _s(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Yr(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yu(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class qu{static triangulate(t,e,n=2){return Ru(t,e,n)}}class cs{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return cs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];rc(t),ac(n,t);let r=t.length;e.forEach(rc);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,ac(n,e[c]);const a=qu.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function rc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ac(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class mo extends ve{constructor(t=new ga([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Zu;let v,_=!1,E,A,C,T;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,E=p.computeFrenetFrames(h,!1),A=new b,C=new b,T=new b),d||(m=0,f=0,g=0,M=0);const y=a.extractPoints(l);let w=y.shape;const L=y.holes;if(!cs.isClockWise(w)){w=w.reverse();for(let et=0,it=L.length;et<it;et++){const J=L[et];cs.isClockWise(J)&&(L[et]=J.reverse())}}function U(et){const J=10000000000000001e-36;let nt=et[0];for(let Y=1;Y<=et.length;Y++){const R=Y%et.length,S=et[R],F=S.x-nt.x,K=S.y-nt.y,tt=F*F+K*K,$=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(nt.x),Math.abs(nt.y)),Lt=J*$*$;if(tt<=Lt){et.splice(R,1),Y--;continue}nt=S}}U(w),L.forEach(U);const k=L.length,W=w;for(let et=0;et<k;et++){const it=L[et];w=w.concat(it)}function q(et,it,J){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(it,J)}const V=w.length;function G(et,it,J){let nt,Y,R;const S=et.x-it.x,F=et.y-it.y,K=J.x-et.x,tt=J.y-et.y,$=S*S+F*F,Lt=S*tt-F*K;if(Math.abs(Lt)>Number.EPSILON){const vt=Math.sqrt($),Ct=Math.sqrt(K*K+tt*tt),Qt=it.x-F/vt,pt=it.y+S/vt,Dt=J.x-tt/Ct,Vt=J.y+K/Ct,Ht=((Dt-Qt)*tt-(Vt-pt)*K)/(S*tt-F*K);nt=Qt+S*Ht-et.x,Y=pt+F*Ht-et.y;const Rt=nt*nt+Y*Y;if(Rt<=2)return new H(nt,Y);R=Math.sqrt(Rt/2)}else{let vt=!1;S>Number.EPSILON?K>Number.EPSILON&&(vt=!0):S<-Number.EPSILON?K<-Number.EPSILON&&(vt=!0):Math.sign(F)===Math.sign(tt)&&(vt=!0),vt?(nt=-F,Y=S,R=Math.sqrt($)):(nt=S,Y=F,R=Math.sqrt($/2))}return new H(nt/R,Y/R)}const rt=[];for(let et=0,it=W.length,J=it-1,nt=et+1;et<it;et++,J++,nt++)J===it&&(J=0),nt===it&&(nt=0),rt[et]=G(W[et],W[J],W[nt]);const dt=[];let _t,ht=rt.concat();for(let et=0,it=k;et<it;et++){const J=L[et];_t=[];for(let nt=0,Y=J.length,R=Y-1,S=nt+1;nt<Y;nt++,R++,S++)R===Y&&(R=0),S===Y&&(S=0),_t[nt]=G(J[nt],J[R],J[S]);dt.push(_t),ht=ht.concat(_t)}const wt=[],X=[];for(let et=0;et<m;et++){const it=et/m,J=f*Math.cos(it*Math.PI/2),nt=g*Math.sin(it*Math.PI/2)+M;for(let Y=0,R=W.length;Y<R;Y++){const S=q(W[Y],rt[Y],nt);mt(S.x,S.y,-J),it==0&&wt.push(S)}for(let Y=0,R=k;Y<R;Y++){const S=L[Y];_t=dt[Y];const F=[];for(let K=0,tt=S.length;K<tt;K++){const $=q(S[K],_t[K],nt);mt($.x,$.y,-J),it==0&&F.push($)}it==0&&X.push(F)}}const ot=cs.triangulateShape(wt,X),ft=ot.length,lt=g+M;for(let et=0;et<V;et++){const it=d?q(w[et],ht[et],lt):w[et];_?(C.copy(E.normals[0]).multiplyScalar(it.x),A.copy(E.binormals[0]).multiplyScalar(it.y),T.copy(v[0]).add(C).add(A),mt(T.x,T.y,T.z)):mt(it.x,it.y,0)}for(let et=1;et<=h;et++)for(let it=0;it<V;it++){const J=d?q(w[it],ht[it],lt):w[it];_?(C.copy(E.normals[et]).multiplyScalar(J.x),A.copy(E.binormals[et]).multiplyScalar(J.y),T.copy(v[et]).add(C).add(A),mt(T.x,T.y,T.z)):mt(J.x,J.y,u/h*et)}for(let et=m-1;et>=0;et--){const it=et/m,J=f*Math.cos(it*Math.PI/2),nt=g*Math.sin(it*Math.PI/2)+M;for(let Y=0,R=W.length;Y<R;Y++){const S=q(W[Y],rt[Y],nt);mt(S.x,S.y,u+J)}for(let Y=0,R=L.length;Y<R;Y++){const S=L[Y];_t=dt[Y];for(let F=0,K=S.length;F<K;F++){const tt=q(S[F],_t[F],nt);_?mt(tt.x,tt.y+v[h-1].y,v[h-1].x+J):mt(tt.x,tt.y,u+J)}}}xt(),zt();function xt(){const et=i.length/3;if(d){let it=0,J=V*it;for(let nt=0;nt<ft;nt++){const Y=ot[nt];Pt(Y[2]+J,Y[1]+J,Y[0]+J)}it=h+m*2,J=V*it;for(let nt=0;nt<ft;nt++){const Y=ot[nt];Pt(Y[0]+J,Y[1]+J,Y[2]+J)}}else{for(let it=0;it<ft;it++){const J=ot[it];Pt(J[2],J[1],J[0])}for(let it=0;it<ft;it++){const J=ot[it];Pt(J[0]+V*h,J[1]+V*h,J[2]+V*h)}}n.addGroup(et,i.length/3-et,0)}function zt(){const et=i.length/3;let it=0;ct(W,it),it+=W.length;for(let J=0,nt=L.length;J<nt;J++){const Y=L[J];ct(Y,it),it+=Y.length}n.addGroup(et,i.length/3-et,1)}function ct(et,it){let J=et.length;for(;--J>=0;){const nt=J;let Y=J-1;Y<0&&(Y=et.length-1);for(let R=0,S=h+m*2;R<S;R++){const F=V*R,K=V*(R+1),tt=it+nt+F,$=it+Y+F,Lt=it+Y+K,vt=it+nt+K;Ft(tt,$,Lt,vt)}}}function mt(et,it,J){c.push(et),c.push(it),c.push(J)}function Pt(et,it,J){D(et),D(it),D(J);const nt=i.length/3,Y=x.generateTopUV(n,i,nt-3,nt-2,nt-1);jt(Y[0]),jt(Y[1]),jt(Y[2])}function Ft(et,it,J,nt){D(et),D(it),D(nt),D(it),D(J),D(nt);const Y=i.length/3,R=x.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);jt(R[0]),jt(R[1]),jt(R[3]),jt(R[1]),jt(R[2]),jt(R[3])}function D(et){i.push(c[et*3+0]),i.push(c[et*3+1]),i.push(c[et*3+2])}function jt(et){o.push(et.x),o.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ju(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new uo[i.type]().fromJSON(i)),new mo(n,t.options)}}const Zu={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new H(o,r),new H(a,c),new H(l,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],M=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new H(r,1-c),new H(l,1-u),new H(d,1-g),new H(M,1-p)]:[new H(a,1-c),new H(h,1-u),new H(f,1-g),new H(m,1-p)]}};function ju(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class on extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const x=p*d-r;for(let v=0;v<l;v++){const _=v*u-o;g.push(_,-x,0),M.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const v=x+l*p,_=x+l*(p+1),E=x+1+l*(p+1),A=x+1+l*p;f.push(v,_,A),f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(M,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}class $t extends ve{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new b,d=new b,f=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const A=E/e;u.x=-t*Math.cos(i+A*o)*Math.sin(r+v*a),u.y=t*Math.cos(r+v*a),u.z=t*Math.sin(i+A*o)*Math.sin(r+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(A+_,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const v=h[p][x+1],_=h[p][x],E=h[p+1][x],A=h[p+1][x+1];(p!==0||r>0)&&f.push(v,_,A),(p!==n-1||c<Math.PI)&&f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(M,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Be extends ve{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new b,u=new b,d=new b;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const M=g/i*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const M=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(M,m,x),r.push(m,p,x)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ai extends ve{constructor(t=new da(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new b,c=new b,l=new H;let h=new b;const u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function M(){for(let v=0;v<e;v++)m(v);m(o===!1?e:0),x(),p()}function m(v){h=t.getPointAt(v/e,h);const _=r.normals[v],E=r.binormals[v];for(let A=0;A<=i;A++){const C=A/i*Math.PI*2,T=Math.sin(C),y=-Math.cos(C);c.x=y*_.x+T*E.x,c.y=y*_.y+T*E.y,c.z=y*_.z+T*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){const E=(i+1)*(v-1)+(_-1),A=(i+1)*v+(_-1),C=(i+1)*v+_,T=(i+1)*(v-1)+_;g.push(E,A,T),g.push(A,C,T)}}function x(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)l.x=v/e,l.y=_/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ai(new uo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ku extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yt extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class He extends yt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ju extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $u extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class go extends oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qu extends go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xo=new re,cc=new b,lc=new b;class _a{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lc),e.updateMatrixWorld(),Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class td extends _a{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Bi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ed extends go{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const hc=new re,Qi=new b,Yo=new b;class nd extends _a{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new H(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Qi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qi),Yo.copy(n.position),Yo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Yo),n.updateMatrixWorld(),i.makeTranslation(-Qi.x,-Qi.y,-Qi.z),hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc)}}class qo extends go{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class va extends vl{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends _a{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uc extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class od{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=dc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function dc(){return performance.now()}class fc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rd extends ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function pc(s,t,e,n){const i=ad(n);switch(e){case il:return s*t;case ol:return s*t;case rl:return s*t*2;case ea:return s*t/i.components*i.byteLength;case na:return s*t/i.components*i.byteLength;case al:return s*t*2/i.components*i.byteLength;case ia:return s*t*2/i.components*i.byteLength;case sl:return s*t*3/i.components*i.byteLength;case nn:return s*t*4/i.components*i.byteLength;case sa:return s*t*4/i.components*i.byteLength;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xr:case wr:return Math.max(s,16)*Math.max(t,8)/4;case vr:case Mr:return Math.max(s,8)*Math.max(t,8)/2;case yr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ar:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Rr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Or:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Br:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case so:case zr:case kr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cl:case Gr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vr:case Hr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(s){switch(s){case xn:case tl:return{byteLength:1,components:1};case ls:case el:case vn:return{byteLength:2,components:1};case Qr:case ta:return{byteLength:2,components:4};case ii:case $r:case _n:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dl(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function cd(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];s.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}var ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,cf=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_p=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Rp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ld,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:vd,begin_vertex:xd,beginnormal_vertex:Md,bsdfs:wd,iridescence_fragment:yd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:bd,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Pd,color_pars_vertex:Rd,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:Bd,colorspace_fragment:zd,colorspace_pars_fragment:kd,envmap_fragment:Gd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Hd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:Xd,fog_vertex:Yd,fog_pars_vertex:qd,fog_fragment:Zd,fog_pars_fragment:jd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Jd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Qd,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:of,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:cf,lights_fragment_begin:lf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:vf,map_particle_pars_fragment:xf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:wf,morphinstance_vertex:yf,morphcolor_vertex:Sf,morphnormal_vertex:bf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Pf,normal_pars_vertex:Rf,normal_vertex:Lf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:zf,project_vertex:kf,dithering_fragment:Gf,dithering_pars_fragment:Vf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:Yf,shadowmap_vertex:qf,shadowmask_pars_fragment:Zf,skinbase_vertex:jf,skinning_pars_vertex:Kf,skinning_vertex:Jf,skinnormal_vertex:$f,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:op,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:cp,background_vert:lp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:_p,distanceRGBA_frag:vp,equirect_vert:xp,equirect_frag:Mp,linedashed_vert:wp,linedashed_frag:yp,meshbasic_vert:Sp,meshbasic_frag:bp,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Pp,meshnormal_frag:Rp,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Ip,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:kp,sprite_vert:Gp,sprite_frag:Vp},Mt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},pn={basic:{uniforms:Ve([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ve([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new st(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ve([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ve([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ve([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new st(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ve([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ve([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ve([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ve([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ve([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ve([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ve([Mt.common,Mt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ve([Mt.lights,Mt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};pn.physical={uniforms:Ve([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Xs={r:0,b:0,g:0},Jn=new Mn,Hp=new re;function Wp(s,t,e,n,i,o,r){const a=new st(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function M(v){let _=!1;const E=g(v);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===po)?(h===void 0&&(h=new I(new Ut(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:zi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Jn.copy(_.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(Jn)),h.material.toneMapped=ie.getTransfer(E.colorSpace)!==he,(u!==E||d!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new I(new on(2,2),new Ae({name:"BackgroundMaterial",uniforms:zi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(E.colorSpace)!==he,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Xs,_l(s)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,_,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:M,addToRenderList:m,dispose:x}}function Xp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(w,L,N,U,k){let W=!1;const q=u(U,N,L);o!==q&&(o=q,l(o.object)),W=f(w,U,N,k),W&&g(w,U,N,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,_(w,L,N,U),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,N){const U=N.wireframe===!0;let k=n[w.id];k===void 0&&(k={},n[w.id]=k);let W=k[L.id];W===void 0&&(W={},k[L.id]=W);let q=W[U];return q===void 0&&(q=d(c()),W[U]=q),q}function d(w){const L=[],N=[],U=[];for(let k=0;k<e;k++)L[k]=0,N[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:U,object:w,attributes:{},index:null}}function f(w,L,N,U){const k=o.attributes,W=L.attributes;let q=0;const V=N.getAttributes();for(const G in V)if(V[G].location>=0){const dt=k[G];let _t=W[G];if(_t===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;q++}return o.attributesNum!==q||o.index!==U}function g(w,L,N,U){const k={},W=L.attributes;let q=0;const V=N.getAttributes();for(const G in V)if(V[G].location>=0){let dt=W[G];dt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor));const _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),k[G]=_t,q++}o.attributes=k,o.attributesNum=q,o.index=U}function M(){const w=o.newAttributes;for(let L=0,N=w.length;L<N;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){const N=o.newAttributes,U=o.enabledAttributes,k=o.attributeDivisors;N[w]=1,U[w]===0&&(s.enableVertexAttribArray(w),U[w]=1),k[w]!==L&&(s.vertexAttribDivisor(w,L),k[w]=L)}function x(){const w=o.newAttributes,L=o.enabledAttributes;for(let N=0,U=L.length;N<U;N++)L[N]!==w[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function v(w,L,N,U,k,W,q){q===!0?s.vertexAttribIPointer(w,L,N,k,W):s.vertexAttribPointer(w,L,N,U,k,W)}function _(w,L,N,U){M();const k=U.attributes,W=N.getAttributes(),q=L.defaultAttributeValues;for(const V in W){const G=W[V];if(G.location>=0){let rt=k[V];if(rt===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){const dt=rt.normalized,_t=rt.itemSize,ht=t.get(rt);if(ht===void 0)continue;const wt=ht.buffer,X=ht.type,ot=ht.bytesPerElement,ft=X===s.INT||X===s.UNSIGNED_INT||rt.gpuType===$r;if(rt.isInterleavedBufferAttribute){const lt=rt.data,xt=lt.stride,zt=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct,lt.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let ct=0;ct<G.locationSize;ct++)v(G.location+ct,_t/G.locationSize,X,dt,xt*ot,(zt+_t/G.locationSize*ct)*ot,ft)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let lt=0;lt<G.locationSize;lt++)v(G.location+lt,_t/G.locationSize,X,dt,_t*ot,_t/G.locationSize*lt*ot,ft)}}else if(q!==void 0){const dt=q[V];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(G.location,dt);break;case 3:s.vertexAttrib3fv(G.location,dt);break;case 4:s.vertexAttrib4fv(G.location,dt);break;default:s.vertexAttrib1fv(G.location,dt)}}}}x()}function E(){T();for(const w in n){const L=n[w];for(const N in L){const U=L[N];for(const k in U)h(U[k].object),delete U[k];delete L[N]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const N in L){const U=L[N];for(const k in U)h(U[k].object),delete U[k];delete L[N]}delete n[w.id]}function C(w){for(const L in n){const N=n[L];if(N[w.id]===void 0)continue;const U=N[w.id];for(const k in U)h(U[k].object),delete U[k];delete N[w.id]}}function T(){y(),r=!0,o!==i&&(o=i,l(o.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function Yp(s,t,e){let n;function i(l){n=l}function o(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*d[M];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qp(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==nn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const T=C===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==xn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==_n&&!T)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function Zp(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Vn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):l();else{const x=o?0:n,v=x*4;let _=p.clippingState||null;c.value=_,_=h(g,d,v,f);for(let E=0;E!==v;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const p=f+M*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==M;++v,_+=4)r.copy(u[v]).applyMatrix4(x,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function jp(s){let t=new WeakMap;function e(r,a){return a===mr?r.mapping=Ni:a===gr&&(r.mapping=Fi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===mr||a===gr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new fu(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Pi=4,mc=[.125,.215,.35,.446,.526,.582],ei=20,Zo=new va,gc=new st;let jo=null,Ko=0,Jo=0,$o=!1;const Qn=(1+Math.sqrt(5))/2,Ti=1/Qn,_c=[new b(-Qn,Ti,0),new b(Qn,Ti,0),new b(-Ti,0,Qn),new b(Ti,0,Qn),new b(0,Qn,-Ti),new b(0,Qn,Ti),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],Kp=new b;class qr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=Kp}=o;jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Ko,Jo),this._renderer.xr.enabled=$o,t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:vn,format:nn,colorSpace:Oi,depthBuffer:!1},i=vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(o)),this._blurMaterial=$p(o,t,e)}return i}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,i,o){const c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(gc),u.toneMapping=Hn,u.autoClear=!1;const g=new vs({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),M=new I(new Ut,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(gc),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[x],o.y,o.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[x],o.z)):(c.up.set(0,l[x],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[x]));const _=this._cubeSize;Ys(i,v*_,x>2?_:0,_,_),u.setRenderTarget(i),m&&u.render(M,c),u.render(t,c)}M.geometry.dispose(),M.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ni||t.mapping===Fi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new I(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ys(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Zo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=_c[(i-o-1)%_c.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ei-1),M=o/g,m=isFinite(o)?1+Math.floor(h*M):ei;m>ei&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ei}`);const p=[];let x=0;for(let C=0;C<ei;++C){const T=C/M,y=Math.exp(-T*T/2);p.push(y),C===0?x+=y:C<m&&(x+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[i],E=3*_*(i>v-Pi?i-v+Pi:0),A=4*(this._cubeSize-_);Ys(e,E,A,3*_,2*_),c.setRenderTarget(e),c.render(u,Zo)}}function Jp(s){const t=[],e=[],n=[];let i=s;const o=s-Pi+1+mc.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-Pi?c=mc[r-s+Pi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,m=2,p=1,x=new Float32Array(M*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,T=A>2?0:-1,y=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];x.set(y,M*g*A),v.set(d,m*g*A);const w=[A,A,A,A,A,A];_.set(w,p*g*A)}const E=new ve;E.setAttribute("position",new ye(x,M)),E.setAttribute("uv",new ye(v,m)),E.setAttribute("faceIndex",new ye(_,p)),t.push(E),i>Pi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vc(s,t,e){const n=new sn(s,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $p(s,t,e){const n=new Float32Array(ei),i=new b(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function xc(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Mc(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function xa(){return`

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
	`}function Qp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===mr||c===gr,h=c===Ni||c===Fi;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new qr(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new qr(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function tm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function em(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let M=0;if(f!==null){const x=f.array;M=f.version;for(let v=0,_=x.length;v<_;v+=3){const E=x[v+0],A=x[v+1],C=x[v+2];d.push(E,A,A,C,C,E)}}else if(g!==void 0){const x=g.array;M=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const E=v+0,A=v+1,C=v+2;d.push(E,A,A,C,C,E)}}else return;const m=new(ul(d)?gl:ml)(d,1);m.version=M;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function nm(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,M){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,M,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*M[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function im(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function sm(s,t,e){const n=new WeakMap,i=new de;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),M===!0&&(_=2),m===!0&&(_=3);let E=a.attributes.position.count*_,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*A*4*u),T=new dl(C,E,A,u);T.type=_n,T.needsUpdate=!0;const y=_*4;for(let L=0;L<u;L++){const N=p[L],U=x[L],k=v[L],W=E*A*4*L;for(let q=0;q<N.count;q++){const V=q*y;g===!0&&(i.fromBufferAttribute(N,q),C[W+V+0]=i.x,C[W+V+1]=i.y,C[W+V+2]=i.z,C[W+V+3]=0),M===!0&&(i.fromBufferAttribute(U,q),C[W+V+4]=i.x,C[W+V+5]=i.y,C[W+V+6]=i.z,C[W+V+7]=0),m===!0&&(i.fromBufferAttribute(k,q),C[W+V+8]=i.x,C[W+V+9]=i.y,C[W+V+10]=i.z,C[W+V+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new H(E,A)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const M=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function om(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Il=new ze,wc=new Sl(1,1),Ul=new dl,Nl=new Jh,Fl=new xl,yc=[],Sc=[],bc=new Float32Array(16),Ec=new Float32Array(9),Tc=new Float32Array(4);function Wi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=yc[i];if(o===void 0&&(o=new Float32Array(i),yc[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _o(s,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;Tc.set(n),s.uniformMatrix2fv(this.addr,!1,Tc),Le(e,n)}}function um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;Ec.set(n),s.uniformMatrix3fv(this.addr,!1,Ec),Le(e,n)}}function dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;bc.set(n),s.uniformMatrix4fv(this.addr,!1,bc),Le(e,n)}}function fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function _m(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(wc.compareFunction=hl,o=wc):o=Il,e.setTexture2D(t||o,i)}function ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nl,i)}function Sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Fl,i)}function bm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ul,i)}function Em(s){switch(s){case 5126:return rm;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return xm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return bm}}function Tm(s,t){s.uniform1fv(this.addr,t)}function Am(s,t){const e=Wi(t,this.size,2);s.uniform2fv(this.addr,e)}function Cm(s,t){const e=Wi(t,this.size,3);s.uniform3fv(this.addr,e)}function Pm(s,t){const e=Wi(t,this.size,4);s.uniform4fv(this.addr,e)}function Rm(s,t){const e=Wi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lm(s,t){const e=Wi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Dm(s,t){const e=Wi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Im(s,t){s.uniform1iv(this.addr,t)}function Um(s,t){s.uniform2iv(this.addr,t)}function Nm(s,t){s.uniform3iv(this.addr,t)}function Fm(s,t){s.uniform4iv(this.addr,t)}function Om(s,t){s.uniform1uiv(this.addr,t)}function Bm(s,t){s.uniform2uiv(this.addr,t)}function zm(s,t){s.uniform3uiv(this.addr,t)}function km(s,t){s.uniform4uiv(this.addr,t)}function Gm(s,t,e){const n=this.cache,i=t.length,o=_o(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Il,o[r])}function Vm(s,t,e){const n=this.cache,i=t.length,o=_o(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Nl,o[r])}function Hm(s,t,e){const n=this.cache,i=t.length,o=_o(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Fl,o[r])}function Wm(s,t,e){const n=this.cache,i=t.length,o=_o(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ul,o[r])}function Xm(s){switch(s){case 5126:return Tm;case 35664:return Am;case 35665:return Cm;case 35666:return Pm;case 35674:return Rm;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Im;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Wm}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xm(e.type)}}class Zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function Ac(s,t){s.seq.push(t),s.map[t.id]=t}function jm(s,t,e){const n=s.name,i=n.length;for(Qo.lastIndex=0;;){const o=Qo.exec(n),r=Qo.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Ac(e,l===void 0?new Ym(a,s,t):new qm(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Zm(a),Ac(e,u)),e=u}}}class ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);jm(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Cc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Km=37297;let Jm=0;function $m(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Pc=new Zt;function Qm(s){ie._getMatrix(Pc,ie.workingColorSpace,s);const t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case co:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+$m(s.getShaderSource(t),r)}else return i}function t0(s,t){const e=Qm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e0(s,t){let e;switch(t){case qc:e="Linear";break;case Zc:e="Reinhard";break;case jc:e="Cineon";break;case Jr:e="ACESFilmic";break;case Jc:e="AgX";break;case $c:e="Neutral";break;case Kc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qs=new b;function n0(){ie.getLuminanceCoefficients(qs);const s=qs.x.toFixed(4),t=qs.y.toFixed(4),e=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function s0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function ns(s){return s!==""}function Lc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zr(s){return s.replace(r0,c0)}const a0=new Map;function c0(s,t){let e=Jt[t];if(e===void 0){const n=a0.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zr(e)}const l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(s){return s.replace(l0,h0)}function h0(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Uc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function d0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ni:case Fi:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Fi:t="ENVMAP_MODE_REFRACTION";break}return t}function p0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case fh:t="ENVMAP_BLENDING_MIX";break;case ph:t="ENVMAP_BLENDING_ADD";break}return t}function m0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g0(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=u0(e),l=d0(e),h=f0(e),u=p0(e),d=m0(e),f=i0(e),g=s0(o),M=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),p.length>0&&(p+=`
`)):(m=[Uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),p=[Uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?e0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,t0("linearToOutputTexel",e.outputColorSpace),n0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),r=Zr(r),r=Lc(r,e),r=Dc(r,e),a=Zr(a),a=Lc(a,e),a=Dc(a,e),r=Ic(r),a=Ic(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ua?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ua?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+r,_=x+p+a,E=Cc(i,i.VERTEX_SHADER,v),A=Cc(i,i.FRAGMENT_SHADER,_);i.attachShader(M,E),i.attachShader(M,A),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function C(L){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(M).trim(),U=i.getShaderInfoLog(E).trim(),k=i.getShaderInfoLog(A).trim();let W=!0,q=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,E,A);else{const V=Rc(i,E,"vertex"),G=Rc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+V+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||k==="")&&(q=!1);q&&(L.diagnostics={runnable:W,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(E),i.deleteShader(A),T=new ro(i,M),y=o0(i,M)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(M,Km)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=A,this}let _0=0;class v0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new x0(t),e.set(t,n)),n}}class x0{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}}function M0(s,t,e,n,i,o,r){const a=new fl,c=new v0,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,L,N,U){const k=N.fog,W=U.geometry,q=y.isMeshStandardMaterial?N.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),G=V&&V.mapping===po?V.image.height:null,rt=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=dt!==void 0?dt.length:0;let ht=0;W.morphAttributes.position!==void 0&&(ht=1),W.morphAttributes.normal!==void 0&&(ht=2),W.morphAttributes.color!==void 0&&(ht=3);let wt,X,ot,ft;if(rt){const le=pn[rt];wt=le.vertexShader,X=le.fragmentShader}else wt=y.vertexShader,X=y.fragmentShader,c.update(y),ot=c.getVertexShaderID(y),ft=c.getFragmentShaderID(y);const lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,ct=U.isBatchedMesh===!0,mt=!!y.map,Pt=!!y.matcap,Ft=!!V,D=!!y.aoMap,jt=!!y.lightMap,et=!!y.bumpMap,it=!!y.normalMap,J=!!y.displacementMap,nt=!!y.emissiveMap,Y=!!y.metalnessMap,R=!!y.roughnessMap,S=y.anisotropy>0,F=y.clearcoat>0,K=y.dispersion>0,tt=y.iridescence>0,$=y.sheen>0,Lt=y.transmission>0,vt=S&&!!y.anisotropyMap,Ct=F&&!!y.clearcoatMap,Qt=F&&!!y.clearcoatNormalMap,pt=F&&!!y.clearcoatRoughnessMap,Dt=tt&&!!y.iridescenceMap,Vt=tt&&!!y.iridescenceThicknessMap,Ht=$&&!!y.sheenColorMap,Rt=$&&!!y.sheenRoughnessMap,ee=!!y.specularMap,Kt=!!y.specularColorMap,fe=!!y.specularIntensityMap,O=Lt&&!!y.transmissionMap,bt=Lt&&!!y.thicknessMap,Q=!!y.gradientMap,at=!!y.alphaMap,Tt=y.alphaTest>0,Et=!!y.alphaHash,qt=!!y.extensions;let xe=Hn;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(xe=s.toneMapping);const Ne={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:wt,fragmentShader:X,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ct,batchingColor:ct&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Oi,alphaToCoverage:!!y.alphaToCoverage,map:mt,matcap:Pt,envMap:Ft,envMapMode:Ft&&V.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:jt,bumpMap:et,normalMap:it,displacementMap:d&&J,emissiveMap:nt,normalMapObjectSpace:it&&y.normalMapType===vh,normalMapTangentSpace:it&&y.normalMapType===ll,metalnessMap:Y,roughnessMap:R,anisotropy:S,anisotropyMap:vt,clearcoat:F,clearcoatMap:Ct,clearcoatNormalMap:Qt,clearcoatRoughnessMap:pt,dispersion:K,iridescence:tt,iridescenceMap:Dt,iridescenceThicknessMap:Vt,sheen:$,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:ee,specularColorMap:Kt,specularIntensityMap:fe,transmission:Lt,transmissionMap:O,thicknessMap:bt,gradientMap:Q,opaque:y.transparent===!1&&y.blending===Li&&y.alphaToCoverage===!1,alphaMap:at,alphaTest:Tt,alphaHash:Et,combine:y.combine,mapUv:mt&&M(y.map.channel),aoMapUv:D&&M(y.aoMap.channel),lightMapUv:jt&&M(y.lightMap.channel),bumpMapUv:et&&M(y.bumpMap.channel),normalMapUv:it&&M(y.normalMap.channel),displacementMapUv:J&&M(y.displacementMap.channel),emissiveMapUv:nt&&M(y.emissiveMap.channel),metalnessMapUv:Y&&M(y.metalnessMap.channel),roughnessMapUv:R&&M(y.roughnessMap.channel),anisotropyMapUv:vt&&M(y.anisotropyMap.channel),clearcoatMapUv:Ct&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&M(y.sheenRoughnessMap.channel),specularMapUv:ee&&M(y.specularMap.channel),specularColorMapUv:Kt&&M(y.specularColorMap.channel),specularIntensityMapUv:fe&&M(y.specularIntensityMap.channel),transmissionMapUv:O&&M(y.transmissionMap.channel),thicknessMapUv:bt&&M(y.thicknessMap.channel),alphaMapUv:at&&M(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(mt||at),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:mt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:nt&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===we,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)w.push(L),w.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(w,y),v(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function v(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let L;if(w){const N=pn[w];L=fs.clone(N.uniforms)}else L=y.uniforms;return L}function E(y,w){let L;for(let N=0,U=h.length;N<U;N++){const k=h[N];if(k.cacheKey===w){L=k,++L.usedTimes;break}}return L===void 0&&(L=new g0(s,w,y,o),h.push(L)),L}function A(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:T}}function w0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Nc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,M,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=M,p.group=m),t++,p}function a(u,d,f,g,M,m){const p=r(u,d,f,g,M,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,M,m){const p=r(u,d,f,g,M,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||y0),n.length>1&&n.sort(d||Nc),i.length>1&&i.sort(d||Nc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:h,sort:l}}function S0(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Fc,s.set(n,[r])):i>=o.length?(r=new Fc,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function b0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new b,color:new st};break;case"SpotLight":e={position:new b,direction:new b,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new b,halfWidth:new b,halfHeight:new b};break}return s[t.id]=e,e}}}function E0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let T0=0;function A0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C0(s){const t=new b0,e=E0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new b);const i=new b,o=new re,r=new re;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,x=0,v=0,_=0,E=0,A=0,C=0;l.sort(A0);for(let y=0,w=l.length;y<w;y++){const L=l[y],N=L.color,U=L.intensity,k=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*U,u+=N.g*U,d+=N.b*U;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],U);C++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,G=e.get(L);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=q,f++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(N).multiplyScalar(U),q.distance=k,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[M]=q;const V=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,V.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[M]=V.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=W,_++}M++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(N).multiplyScalar(U),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const V=L.shadow,G=e.get(L);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(U),q.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==v||T.numSpotShadows!==_||T.numSpotMaps!==E||T.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,T.directionalLength=f,T.pointLength=g,T.spotLength=M,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=E,T.numLightProbes=C,n.version=T0++)}function c(l,h){let u=0,d=0,f=0,g=0,M=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),M++}}}return{setup:a,setupView:c,state:n}}function Oc(s){const t=new C0(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function P0(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Oc(s),t.set(i,[a])):o>=r.length?(a=new Oc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`;function D0(s,t,e){let n=new la;const i=new H,o=new H,r=new de,a=new Ju({depthPacking:_h}),c=new $u,l={},h=e.maxTextureSize,u={[Wn]:Xe,[Xe]:Wn,[we]:we},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:R0,fragmentShader:L0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new I(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let p=this.type;this.render=function(A,C,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Dn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==Cn&&this.type===Cn,k=p===Cn&&this.type!==Cn;for(let W=0,q=A.length;W<q;W++){const V=A[W],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const rt=G.getFrameExtents();if(i.multiply(rt),o.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/rt.x),i.x=o.x*rt.x,G.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/rt.y),i.y=o.y*rt.y,G.mapSize.y=o.y)),G.map===null||U===!0||k===!0){const _t=this.type!==Cn?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new sn(i.x,i.y,_t),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const dt=G.getViewportCount();for(let _t=0;_t<dt;_t++){const ht=G.getViewport(_t);r.set(o.x*ht.x,o.y*ht.y,o.x*ht.z,o.y*ht.w),N.viewport(r),G.updateMatrices(V,_t),n=G.getFrustum(),_(C,T,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===Cn&&x(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,w,L)};function x(A,C){const T=t.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new sn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,T,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,T,f,M,null)}function v(A,C,T,y){let w=null;const L=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)w=L;else if(w=T.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=w.uuid,U=C.uuid;let k=l[N];k===void 0&&(k={},l[N]=k);let W=k[U];W===void 0&&(W=w.clone(),k[U]=W,C.addEventListener("dispose",E)),w=W}if(w.visible=C.visible,w.wireframe=C.wireframe,y===Cn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=s.properties.get(w);N.light=T}return w}function _(A,C,T,y,w){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const U=t.update(A),k=A.material;if(Array.isArray(k)){const W=U.groups;for(let q=0,V=W.length;q<V;q++){const G=W[q],rt=k[G.materialIndex];if(rt&&rt.visible){const dt=v(A,rt,y,w);A.onBeforeShadow(s,A,C,T,U,dt,G),s.renderBufferDirect(T,null,U,dt,A,G),A.onAfterShadow(s,A,C,T,U,dt,G)}}}else if(k.visible){const W=v(A,k,y,w);A.onBeforeShadow(s,A,C,T,U,W,null),s.renderBufferDirect(T,null,U,W,A,null),A.onAfterShadow(s,A,C,T,U,W,null)}}const N=A.children;for(let U=0,k=N.length;U<k;U++)_(N[U],C,T,y,w)}function E(A){A.target.removeEventListener("dispose",E);for(const T in l){const y=l[T],w=A.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const I0={[cr]:lr,[hr]:fr,[ur]:pr,[Ui]:dr,[lr]:cr,[fr]:hr,[pr]:ur,[dr]:Ui};function U0(s,t){function e(){let O=!1;const bt=new de;let Q=null;const at=new de(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!O&&(s.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,Et,qt,xe,Ne){Ne===!0&&(Tt*=xe,Et*=xe,qt*=xe),bt.set(Tt,Et,qt,xe),at.equals(bt)===!1&&(s.clearColor(Tt,Et,qt,xe),at.copy(bt))},reset:function(){O=!1,Q=null,at.set(-1,0,0,0)}}}function n(){let O=!1,bt=!1,Q=null,at=null,Tt=null;return{setReversed:function(Et){if(bt!==Et){const qt=t.get("EXT_clip_control");Et?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),bt=Et;const xe=Tt;Tt=null,this.setClear(xe)}},getReversed:function(){return bt},setTest:function(Et){Et?lt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Et){Q!==Et&&!O&&(s.depthMask(Et),Q=Et)},setFunc:function(Et){if(bt&&(Et=I0[Et]),at!==Et){switch(Et){case cr:s.depthFunc(s.NEVER);break;case lr:s.depthFunc(s.ALWAYS);break;case hr:s.depthFunc(s.LESS);break;case Ui:s.depthFunc(s.LEQUAL);break;case ur:s.depthFunc(s.EQUAL);break;case dr:s.depthFunc(s.GEQUAL);break;case fr:s.depthFunc(s.GREATER);break;case pr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=Et}},setLocked:function(Et){O=Et},setClear:function(Et){Tt!==Et&&(bt&&(Et=1-Et),s.clearDepth(Et),Tt=Et)},reset:function(){O=!1,Q=null,at=null,Tt=null,bt=!1}}}function i(){let O=!1,bt=null,Q=null,at=null,Tt=null,Et=null,qt=null,xe=null,Ne=null;return{setTest:function(le){O||(le?lt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(le){bt!==le&&!O&&(s.stencilMask(le),bt=le)},setFunc:function(le,an,yn){(Q!==le||at!==an||Tt!==yn)&&(s.stencilFunc(le,an,yn),Q=le,at=an,Tt=yn)},setOp:function(le,an,yn){(Et!==le||qt!==an||xe!==yn)&&(s.stencilOp(le,an,yn),Et=le,qt=an,xe=yn)},setLocked:function(le){O=le},setClear:function(le){Ne!==le&&(s.clearStencil(le),Ne=le)},reset:function(){O=!1,bt=null,Q=null,at=null,Tt=null,Et=null,qt=null,xe=null,Ne=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,x=null,v=null,_=null,E=null,A=null,C=new st(0,0,0),T=0,y=!1,w=null,L=null,N=null,U=null,k=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,V=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=V>=2);let rt=null,dt={};const _t=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),wt=new de().fromArray(_t),X=new de().fromArray(ht);function ot(O,bt,Q,at){const Tt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(O,Et),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<Q;qt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(bt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return Et}const ft={};ft[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),r.setFunc(Ui),et(!1),it(Pa),lt(s.CULL_FACE),D(Dn);function lt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function xt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function zt(O,bt){return u[O]!==bt?(s.bindFramebuffer(O,bt),u[O]=bt,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=bt),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function ct(O,bt){let Q=f,at=!1;if(O){Q=d.get(bt),Q===void 0&&(Q=[],d.set(bt,Q));const Tt=O.textures;if(Q.length!==Tt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,qt=Tt.length;Et<qt;Et++)Q[Et]=s.COLOR_ATTACHMENT0+Et;Q.length=Tt.length,at=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,at=!0);at&&s.drawBuffers(Q)}function mt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Pt={[ti]:s.FUNC_ADD,[Kl]:s.FUNC_SUBTRACT,[Jl]:s.FUNC_REVERSE_SUBTRACT};Pt[$l]=s.MIN,Pt[Ql]=s.MAX;const Ft={[th]:s.ZERO,[eh]:s.ONE,[nh]:s.SRC_COLOR,[rr]:s.SRC_ALPHA,[ch]:s.SRC_ALPHA_SATURATE,[rh]:s.DST_COLOR,[sh]:s.DST_ALPHA,[ih]:s.ONE_MINUS_SRC_COLOR,[ar]:s.ONE_MINUS_SRC_ALPHA,[ah]:s.ONE_MINUS_DST_COLOR,[oh]:s.ONE_MINUS_DST_ALPHA,[lh]:s.CONSTANT_COLOR,[hh]:s.ONE_MINUS_CONSTANT_COLOR,[uh]:s.CONSTANT_ALPHA,[dh]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,bt,Q,at,Tt,Et,qt,xe,Ne,le){if(O===Dn){M===!0&&(xt(s.BLEND),M=!1);return}if(M===!1&&(lt(s.BLEND),M=!0),O!==jl){if(O!==m||le!==y){if((p!==ti||_!==ti)&&(s.blendEquation(s.FUNC_ADD),p=ti,_=ti),le)switch(O){case Li:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFunc(s.ONE,s.ONE);break;case Ra:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case La:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ra:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case La:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,v=null,E=null,A=null,C.set(0,0,0),T=0,m=O,y=le}return}Tt=Tt||bt,Et=Et||Q,qt=qt||at,(bt!==p||Tt!==_)&&(s.blendEquationSeparate(Pt[bt],Pt[Tt]),p=bt,_=Tt),(Q!==x||at!==v||Et!==E||qt!==A)&&(s.blendFuncSeparate(Ft[Q],Ft[at],Ft[Et],Ft[qt]),x=Q,v=at,E=Et,A=qt),(xe.equals(C)===!1||Ne!==T)&&(s.blendColor(xe.r,xe.g,xe.b,Ne),C.copy(xe),T=Ne),m=O,y=!1}function jt(O,bt){O.side===we?xt(s.CULL_FACE):lt(s.CULL_FACE);let Q=O.side===Xe;bt&&(Q=!Q),et(Q),O.blending===Li&&O.transparent===!1?D(Dn):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const at=O.stencilWrite;a.setTest(at),at&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){w!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),w=O)}function it(O){O!==ql?(lt(s.CULL_FACE),O!==L&&(O===Pa?s.cullFace(s.BACK):O===Zl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),L=O}function J(O){O!==N&&(q&&s.lineWidth(O),N=O)}function nt(O,bt,Q){O?(lt(s.POLYGON_OFFSET_FILL),(U!==bt||k!==Q)&&(s.polygonOffset(bt,Q),U=bt,k=Q)):xt(s.POLYGON_OFFSET_FILL)}function Y(O){O?lt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function R(O){O===void 0&&(O=s.TEXTURE0+W-1),rt!==O&&(s.activeTexture(O),rt=O)}function S(O,bt,Q){Q===void 0&&(rt===null?Q=s.TEXTURE0+W-1:Q=rt);let at=dt[Q];at===void 0&&(at={type:void 0,texture:void 0},dt[Q]=at),(at.type!==O||at.texture!==bt)&&(rt!==Q&&(s.activeTexture(Q),rt=Q),s.bindTexture(O,bt||ft[O]),at.type=O,at.texture=bt)}function F(){const O=dt[rt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){wt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),wt.copy(O))}function Rt(O){X.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function ee(O,bt){let Q=l.get(bt);Q===void 0&&(Q=new WeakMap,l.set(bt,Q));let at=Q.get(O);at===void 0&&(at=s.getUniformBlockIndex(bt,O.name),Q.set(O,at))}function Kt(O,bt){const at=l.get(bt).get(O);c.get(bt)!==at&&(s.uniformBlockBinding(bt,at,O.__bindingPointIndex),c.set(bt,at))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,dt={},u={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,x=null,v=null,_=null,E=null,A=null,C=new st(0,0,0),T=0,y=!1,w=null,L=null,N=null,U=null,k=null,wt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:lt,disable:xt,bindFramebuffer:zt,drawBuffers:ct,useProgram:mt,setBlending:D,setMaterial:jt,setFlipSided:et,setCullFace:it,setLineWidth:J,setPolygonOffset:nt,setScissorTest:Y,activeTexture:R,bindTexture:S,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:Dt,texImage3D:Vt,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Qt,texStorage3D:pt,texSubImage2D:$,texSubImage3D:Lt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ct,scissor:Ht,viewport:Rt,reset:fe}}function N0(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):ho("canvas")}function M(R,S,F){let K=1;const tt=Y(R);if((tt.width>F||tt.height>F)&&(K=F/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(K*tt.width),Lt=Math.floor(K*tt.height);u===void 0&&(u=g($,Lt));const vt=S?g($,Lt):u;return vt.width=$,vt.height=Lt,vt.getContext("2d").drawImage(R,0,0,$,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Lt+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,S,F,K,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===s.RED&&(F===s.FLOAT&&($=s.R32F),F===s.HALF_FLOAT&&($=s.R16F),F===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.R8UI),F===s.UNSIGNED_SHORT&&($=s.R16UI),F===s.UNSIGNED_INT&&($=s.R32UI),F===s.BYTE&&($=s.R8I),F===s.SHORT&&($=s.R16I),F===s.INT&&($=s.R32I)),S===s.RG&&(F===s.FLOAT&&($=s.RG32F),F===s.HALF_FLOAT&&($=s.RG16F),F===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.RG8UI),F===s.UNSIGNED_SHORT&&($=s.RG16UI),F===s.UNSIGNED_INT&&($=s.RG32UI),F===s.BYTE&&($=s.RG8I),F===s.SHORT&&($=s.RG16I),F===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.RGB8UI),F===s.UNSIGNED_SHORT&&($=s.RGB16UI),F===s.UNSIGNED_INT&&($=s.RGB32UI),F===s.BYTE&&($=s.RGB8I),F===s.SHORT&&($=s.RGB16I),F===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.RGBA8UI),F===s.UNSIGNED_SHORT&&($=s.RGBA16UI),F===s.UNSIGNED_INT&&($=s.RGBA32UI),F===s.BYTE&&($=s.RGBA8I),F===s.SHORT&&($=s.RGBA16I),F===s.INT&&($=s.RGBA32I)),S===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){const Lt=tt?co:ie.getTransfer(K);F===s.FLOAT&&($=s.RGBA32F),F===s.HALF_FLOAT&&($=s.RGBA16F),F===s.UNSIGNED_BYTE&&($=Lt===he?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,S){let F;return R?S===null||S===ii||S===hs?F=s.DEPTH24_STENCIL8:S===_n?F=s.DEPTH32F_STENCIL8:S===ls&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===hs?F=s.DEPTH_COMPONENT24:S===_n?F=s.DEPTH_COMPONENT32F:S===ls&&(F=s.DEPTH_COMPONENT16),F}function E(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==gn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&h.delete(S)}function C(R){const S=R.target;S.removeEventListener("dispose",C),w(S)}function T(R){const S=n.get(R);if(S.__webglInit===void 0)return;const F=R.source,K=d.get(F);if(K){const tt=K[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(R),Object.keys(K).length===0&&d.delete(F)}n.remove(R)}function y(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const F=R.source,K=d.get(F);delete K[S.__cacheKey],r.memory.textures--}function w(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let tt=0;tt<S.__webglFramebuffer[K].length;tt++)s.deleteFramebuffer(S.__webglFramebuffer[K][tt]);else s.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)s.deleteFramebuffer(S.__webglFramebuffer[K]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=R.textures;for(let K=0,tt=F.length;K<tt;K++){const $=n.get(F[K]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(F[K])}n.remove(R)}let L=0;function N(){L=0}function U(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function k(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function W(R,S){const F=n.get(R);if(R.isVideoTexture&&J(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,R,S);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function q(R,S){const F=n.get(R);if(R.version>0&&F.__version!==R.version){X(F,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function V(R,S){const F=n.get(R);if(R.version>0&&F.__version!==R.version){X(F,R,S);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function G(R,S){const F=n.get(R);if(R.version>0&&F.__version!==R.version){ot(F,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}const rt={[Nn]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[_r]:s.MIRRORED_REPEAT},dt={[$e]:s.NEAREST,[mh]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Mo]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},_t={[xh]:s.NEVER,[Eh]:s.ALWAYS,[Mh]:s.LESS,[hl]:s.LEQUAL,[wh]:s.EQUAL,[bh]:s.GEQUAL,[yh]:s.GREATER,[Sh]:s.NOTEQUAL};function ht(R,S){if(S.type===_n&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gn||S.magFilter===Mo||S.magFilter===ws||S.magFilter===ni||S.minFilter===gn||S.minFilter===Mo||S.minFilter===ws||S.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,rt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,rt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,rt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==ws&&S.minFilter!==ni||S.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function wt(R,S){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const K=S.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const $=k(S);if($!==R.__cacheKey){tt[$]===void 0&&(tt[$]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,F=!0),tt[$].usedTimes++;const Lt=tt[R.__cacheKey];Lt!==void 0&&(tt[R.__cacheKey].usedTimes--,Lt.usedTimes===0&&y(S)),R.__cacheKey=$,R.__webglTexture=tt[$].texture}return F}function X(R,S,F){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);const tt=wt(R,S),$=S.source;e.bindTexture(K,R.__webglTexture,s.TEXTURE0+F);const Lt=n.get($);if($.version!==Lt.__version||tt===!0){e.activeTexture(s.TEXTURE0+F);const vt=ie.getPrimaries(ie.workingColorSpace),Ct=S.colorSpace===mn?null:ie.getPrimaries(S.colorSpace),Qt=S.colorSpace===mn||vt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let pt=M(S.image,!1,i.maxTextureSize);pt=nt(S,pt);const Dt=o.convert(S.format,S.colorSpace),Vt=o.convert(S.type);let Ht=v(S.internalFormat,Dt,Vt,S.colorSpace,S.isVideoTexture);ht(K,S);let Rt;const ee=S.mipmaps,Kt=S.isVideoTexture!==!0,fe=Lt.__version===void 0||tt===!0,O=$.dataReady,bt=E(S,pt);if(S.isDepthTexture)Ht=_(S.format===ds,S.type),fe&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Ht,pt.width,pt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Dt,Vt,null));else if(S.isDataTexture)if(ee.length>0){Kt&&fe&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,ee[0].width,ee[0].height);for(let Q=0,at=ee.length;Q<at;Q++)Rt=ee[Q],Kt?O&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,Dt,Vt,Rt.data):e.texImage2D(s.TEXTURE_2D,Q,Ht,Rt.width,Rt.height,0,Dt,Vt,Rt.data);S.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,pt.width,pt.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt.width,pt.height,Dt,Vt,pt.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Dt,Vt,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Ht,ee[0].width,ee[0].height,pt.depth);for(let Q=0,at=ee.length;Q<at;Q++)if(Rt=ee[Q],S.format!==nn)if(Dt!==null)if(Kt){if(O)if(S.layerUpdates.size>0){const Tt=pc(Rt.width,Rt.height,S.format,S.type);for(const Et of S.layerUpdates){const qt=Rt.data.subarray(Et*Tt/Rt.data.BYTES_PER_ELEMENT,(Et+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Et,Rt.width,Rt.height,1,Dt,qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Rt.width,Rt.height,pt.depth,Dt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Ht,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Rt.width,Rt.height,pt.depth,Dt,Vt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Ht,Rt.width,Rt.height,pt.depth,0,Dt,Vt,Rt.data)}else{Kt&&fe&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,ee[0].width,ee[0].height);for(let Q=0,at=ee.length;Q<at;Q++)Rt=ee[Q],S.format!==nn?Dt!==null?Kt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,Dt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?O&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,Dt,Vt,Rt.data):e.texImage2D(s.TEXTURE_2D,Q,Ht,Rt.width,Rt.height,0,Dt,Vt,Rt.data)}else if(S.isDataArrayTexture)if(Kt){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Ht,pt.width,pt.height,pt.depth),O)if(S.layerUpdates.size>0){const Q=pc(pt.width,pt.height,S.format,S.type);for(const at of S.layerUpdates){const Tt=pt.data.subarray(at*Q/pt.data.BYTES_PER_ELEMENT,(at+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,pt.width,pt.height,1,Dt,Vt,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Dt,Vt,pt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,pt.width,pt.height,pt.depth,0,Dt,Vt,pt.data);else if(S.isData3DTexture)Kt?(fe&&e.texStorage3D(s.TEXTURE_3D,bt,Ht,pt.width,pt.height,pt.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Dt,Vt,pt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,pt.width,pt.height,pt.depth,0,Dt,Vt,pt.data);else if(S.isFramebufferTexture){if(fe)if(Kt)e.texStorage2D(s.TEXTURE_2D,bt,Ht,pt.width,pt.height);else{let Q=pt.width,at=pt.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ht,Q,at,0,Dt,Vt,null),Q>>=1,at>>=1}}else if(ee.length>0){if(Kt&&fe){const Q=Y(ee[0]);e.texStorage2D(s.TEXTURE_2D,bt,Ht,Q.width,Q.height)}for(let Q=0,at=ee.length;Q<at;Q++)Rt=ee[Q],Kt?O&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Dt,Vt,Rt):e.texImage2D(s.TEXTURE_2D,Q,Ht,Dt,Vt,Rt);S.generateMipmaps=!1}else if(Kt){if(fe){const Q=Y(pt);e.texStorage2D(s.TEXTURE_2D,bt,Ht,Q.width,Q.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,Vt,pt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Dt,Vt,pt);m(S)&&p(K),Lt.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ot(R,S,F){if(S.image.length!==6)return;const K=wt(R,S),tt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+F);const $=n.get(tt);if(tt.version!==$.__version||K===!0){e.activeTexture(s.TEXTURE0+F);const Lt=ie.getPrimaries(ie.workingColorSpace),vt=S.colorSpace===mn?null:ie.getPrimaries(S.colorSpace),Ct=S.colorSpace===mn||Lt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,Dt=[];for(let at=0;at<6;at++)!Qt&&!pt?Dt[at]=M(S.image[at],!0,i.maxCubemapSize):Dt[at]=pt?S.image[at].image:S.image[at],Dt[at]=nt(S,Dt[at]);const Vt=Dt[0],Ht=o.convert(S.format,S.colorSpace),Rt=o.convert(S.type),ee=v(S.internalFormat,Ht,Rt,S.colorSpace),Kt=S.isVideoTexture!==!0,fe=$.__version===void 0||K===!0,O=tt.dataReady;let bt=E(S,Vt);ht(s.TEXTURE_CUBE_MAP,S);let Q;if(Qt){Kt&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,ee,Vt.width,Vt.height);for(let at=0;at<6;at++){Q=Dt[at].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){const Et=Q[Tt];S.format!==nn?Ht!==null?Kt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,Et.width,Et.height,Ht,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,ee,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,Et.width,Et.height,Ht,Rt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,ee,Et.width,Et.height,0,Ht,Rt,Et.data)}}}else{if(Q=S.mipmaps,Kt&&fe){Q.length>0&&bt++;const at=Y(Dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,ee,at.width,at.height)}for(let at=0;at<6;at++)if(pt){Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Dt[at].width,Dt[at].height,Ht,Rt,Dt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Dt[at].width,Dt[at].height,0,Ht,Rt,Dt[at].data);for(let Tt=0;Tt<Q.length;Tt++){const qt=Q[Tt].image[at].image;Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,qt.width,qt.height,Ht,Rt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,ee,qt.width,qt.height,0,Ht,Rt,qt.data)}}else{Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ht,Rt,Dt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Ht,Rt,Dt[at]);for(let Tt=0;Tt<Q.length;Tt++){const Et=Q[Tt];Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,Ht,Rt,Et.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,ee,Ht,Rt,Et.image[at])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ft(R,S,F,K,tt,$){const Lt=o.convert(F.format,F.colorSpace),vt=o.convert(F.type),Ct=v(F.internalFormat,Lt,vt,F.colorSpace),Qt=n.get(S),pt=n.get(F);if(pt.__renderTarget=S,!Qt.__hasExternalTextures){const Dt=Math.max(1,S.width>>$),Vt=Math.max(1,S.height>>$);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,Ct,Dt,Vt,S.depth,0,Lt,vt,null):e.texImage2D(tt,$,Ct,Dt,Vt,0,Lt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),it(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,tt,pt.__webglTexture,0,et(S)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,tt,pt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(R,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const K=S.depthTexture,tt=K&&K.isDepthTexture?K.type:null,$=_(S.stencilBuffer,tt),Lt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=et(S);it(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,$,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,R)}else{const K=S.textures;for(let tt=0;tt<K.length;tt++){const $=K[tt],Lt=o.convert($.format,$.colorSpace),vt=o.convert($.type),Ct=v($.internalFormat,Lt,vt,$.colorSpace),Qt=et(S);F&&it(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,Ct,S.width,S.height):it(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,Ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const tt=K.__webglTexture,$=et(S);if(S.depthTexture.format===us)it(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(S.depthTexture.format===ds)it(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function zt(R){const S=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");xt(S.__webglFramebuffer,R)}else if(F){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=s.createRenderbuffer(),lt(S.__webglDepthbuffer[K],R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),lt(S.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(R,S,F){const K=n.get(R);S!==void 0&&ft(K.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&zt(R)}function mt(R){const S=R.texture,F=n.get(R),K=n.get(S);R.addEventListener("dispose",C);const tt=R.textures,$=R.isWebGLCubeRenderTarget===!0,Lt=tt.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,r.memory.textures++),$){F.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[vt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)F.__webglFramebuffer[vt][Ct]=s.createFramebuffer()}else F.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)F.__webglFramebuffer[vt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let vt=0,Ct=tt.length;vt<Ct;vt++){const Qt=n.get(tt[vt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&it(R)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let vt=0;vt<tt.length;vt++){const Ct=tt[vt];F.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[vt]);const Qt=o.convert(Ct.format,Ct.colorSpace),pt=o.convert(Ct.type),Dt=v(Ct.internalFormat,Qt,pt,Ct.colorSpace,R.isXRRenderTarget===!0),Vt=et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Dt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,F.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ht(s.TEXTURE_CUBE_MAP,S);for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ft(F.__webglFramebuffer[vt][Ct],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct);else ft(F.__webglFramebuffer[vt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let vt=0,Ct=tt.length;vt<Ct;vt++){const Qt=tt[vt],pt=n.get(Qt);e.bindTexture(s.TEXTURE_2D,pt.__webglTexture),ht(s.TEXTURE_2D,Qt),ft(F.__webglFramebuffer,R,Qt,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),m(Qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,K.__webglTexture),ht(vt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ft(F.__webglFramebuffer[Ct],R,S,s.COLOR_ATTACHMENT0,vt,Ct);else ft(F.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,vt,0);m(S)&&p(vt),e.unbindTexture()}R.depthBuffer&&zt(R)}function Pt(R){const S=R.textures;for(let F=0,K=S.length;F<K;F++){const tt=S[F];if(m(tt)){const $=x(R),Lt=n.get(tt).__webglTexture;e.bindTexture($,Lt),p($),e.unbindTexture()}}}const Ft=[],D=[];function jt(R){if(R.samples>0){if(it(R)===!1){const S=R.textures,F=R.width,K=R.height;let tt=s.COLOR_BUFFER_BIT;const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(R),vt=S.length>1;if(vt)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const Qt=n.get(S[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,F,K,0,0,F,K,tt,s.NEAREST),c===!0&&(Ft.length=0,D.length=0,Ft.push(s.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ft.push($),D.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const Qt=n.get(S[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function et(R){return Math.min(i.maxSamples,R.samples)}function it(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function J(R){const S=r.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function nt(R,S){const F=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Oi&&F!==mn&&(ie.getTransfer(F)===he?(K!==nn||tt!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function Y(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=ct,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=it}function F0(s,t){function e(n,i=mn){let o;const r=ie.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===Qr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return s.BYTE;if(n===el)return s.SHORT;if(n===ls)return s.UNSIGNED_SHORT;if(n===$r)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===nn)return s.RGBA;if(n===ol)return s.LUMINANCE;if(n===rl)return s.LUMINANCE_ALPHA;if(n===us)return s.DEPTH_COMPONENT;if(n===ds)return s.DEPTH_STENCIL;if(n===ea)return s.RED;if(n===na)return s.RED_INTEGER;if(n===al)return s.RG;if(n===ia)return s.RG_INTEGER;if(n===sa)return s.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===to)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===to)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vr||n===xr||n===Mr||n===wr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===vr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yr||n===Sr||n===br)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===yr||n===Sr)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===br)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Er||n===Tr||n===Ar||n===Cr||n===Pr||n===Rr||n===Lr||n===Dr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or||n===Br)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Er)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ar)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ir)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ur)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Or)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Br)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===zr||n===kr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===so)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===Gr||n===Vr||n===Hr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===so)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Gr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`;class z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:O0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k0 extends ci{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const M=new z0,m=e.getContextAttributes();let p=null,x=null;const v=[],_=[],E=new H;let A=null;const C=new Ze;C.viewport=new de;const T=new Ze;T.viewport=new de;const y=[C,T],w=new sd;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=v[X];return ot===void 0&&(ot=new ko,v[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=v[X];return ot===void 0&&(ot=new ko,v[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=v[X];return ot===void 0&&(ot=new ko,v[X]=ot),ot.getHandSpace()};function U(X){const ot=_.indexOf(X.inputSource);if(ot===-1)return;const ft=v[ot];ft!==void 0&&(ft.update(X.inputSource,X.frame,l||r),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",W);for(let X=0;X<v.length;X++){const ot=_[X];ot!==null&&(_[X]=null,v[X].disconnect(ot))}L=null,N=null,M.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,lt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?ds:us,lt=m.stencil?hs:ii);const zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new sn(d.textureWidth,d.textureHeight,{format:nn,type:xn,depthTexture:new Sl(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new sn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function W(X){for(let ot=0;ot<X.removed.length;ot++){const ft=X.removed[ot],lt=_.indexOf(ft);lt>=0&&(_[lt]=null,v[lt].disconnect(ft))}for(let ot=0;ot<X.added.length;ot++){const ft=X.added[ot];let lt=_.indexOf(ft);if(lt===-1){for(let zt=0;zt<v.length;zt++)if(zt>=_.length){_.push(ft),lt=zt;break}else if(_[zt]===null){_[zt]=ft,lt=zt;break}if(lt===-1)break}const xt=v[lt];xt&&xt.connect(ft)}}const q=new b,V=new b;function G(X,ot,ft){q.setFromMatrixPosition(ot.matrixWorld),V.setFromMatrixPosition(ft.matrixWorld);const lt=q.distanceTo(V),xt=ot.projectionMatrix.elements,zt=ft.projectionMatrix.elements,ct=xt[14]/(xt[10]-1),mt=xt[14]/(xt[10]+1),Pt=(xt[9]+1)/xt[5],Ft=(xt[9]-1)/xt[5],D=(xt[8]-1)/xt[0],jt=(zt[8]+1)/zt[0],et=ct*D,it=ct*jt,J=lt/(-D+jt),nt=J*-D;if(ot.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(nt),X.translateZ(J),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xt[10]===-1)X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Y=ct+J,R=mt+J,S=et-nt,F=it+(lt-nt),K=Pt*mt/R*Y,tt=Ft*mt/R*Y;X.projectionMatrix.makePerspective(S,F,K,tt,Y,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function rt(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ot=X.near,ft=X.far;M.texture!==null&&(M.depthNear>0&&(ot=M.depthNear),M.depthFar>0&&(ft=M.depthFar)),w.near=T.near=C.near=ot,w.far=T.far=C.far=ft,(L!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,N=w.far),C.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,w.layers.mask=C.layers.mask|T.layers.mask;const lt=X.parent,xt=w.cameras;rt(w,lt);for(let zt=0;zt<xt.length;zt++)rt(xt[zt],lt);xt.length===2?G(w,C,T):w.projectionMatrix.copy(C.projectionMatrix),dt(X,w,lt)};function dt(X,ot,ft){ft===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)};let _t=null;function ht(X,ot){if(h=ot.getViewerPose(l||r),g=ot,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let lt=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,lt=!0);for(let ct=0;ct<ft.length;ct++){const mt=ft[ct];let Pt=null;if(f!==null)Pt=f.getViewport(mt);else{const D=u.getViewSubImage(d,mt);Pt=D.viewport,ct===0&&(t.setRenderTargetTextures(x,D.colorTexture,D.depthStencilTexture),t.setRenderTarget(x))}let Ft=y[ct];Ft===void 0&&(Ft=new Ze,Ft.layers.enable(ct),Ft.viewport=new de,y[ct]=Ft),Ft.matrix.fromArray(mt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(mt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ct===0&&(w.matrix.copy(Ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),lt===!0&&w.cameras.push(Ft)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const ct=u.getDepthInformation(ft[0]);ct&&ct.isValid&&ct.texture&&M.init(t,ct,i.renderState)}}for(let ft=0;ft<v.length;ft++){const lt=_[ft],xt=v[ft];lt!==null&&xt!==void 0&&xt.update(lt,ot,l||r)}_t&&_t(X,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const wt=new Dl;wt.setAnimationLoop(ht),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}}const $n=new Mn,G0=new re;function V0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_l(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),M(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,$n.copy(_),$n.x*=-1,$n.y*=-1,$n.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler($n)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function H0(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const E=v.program;n.updateUBOMapping(x,E);const A=t.render.frame;o[x.id]!==A&&(d(x),o[x.id]=A)}function h(x){const v=u();x.__bindingPointIndex=v;const _=s.createBuffer(),E=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const v=i[x.id],_=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,C=_.length;A<C;A++){const T=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,w=T.length;y<w;y++){const L=T[y];if(f(L,A,y,E)===!0){const N=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let W=0;W<U.length;W++){const q=U[W],V=M(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,N+k,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,v,_,E){const A=x.value,C=v+"_"+_;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{const T=E[C];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return E[C]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(x){const v=x.uniforms;let _=0;const E=16;for(let C=0,T=v.length;C<T;C++){const y=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,L=y.length;w<L;w++){const N=y[w],U=Array.isArray(N.value)?N.value:[N.value];for(let k=0,W=U.length;k<W;k++){const q=U[k],V=M(q),G=_%E,rt=G%V.boundary,dt=G+rt;_+=rt,dt!==0&&E-dt<V.storage&&(_+=E-dt),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=V.storage}}}const A=_%E;return A>0&&(_+=E-A),x.__size=_,x.__cache={},this}function M(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete o[v.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},o={}}return{bind:c,update:l,dispose:p}}class W0{constructor(t={}){const{canvas:e=Vh(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,p=null;const x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=Ue;let A=0,C=0,T=null,y=-1,w=null;const L=new de,N=new de;let U=null;const k=new st(0);let W=0,q=e.width,V=e.height,G=1,rt=null,dt=null;const _t=new de(0,0,q,V),ht=new de(0,0,q,V);let wt=!1;const X=new la;let ot=!1,ft=!1;const lt=new re,xt=new re,zt=new b,ct=new de,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function Ft(){return T===null?G:1}let D=n;function jt(P,B){return e.getContext(P,B)}try{const P={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kr}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){const B="webgl2";if(D=jt(B,P),D===null)throw jt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,it,J,nt,Y,R,S,F,K,tt,$,Lt,vt,Ct,Qt,pt,Dt,Vt,Ht,Rt,ee,Kt,fe,O;function bt(){et=new tm(D),et.init(),Kt=new F0(D,et),it=new qp(D,et,t,Kt),J=new U0(D,et),it.reverseDepthBuffer&&d&&J.buffers.depth.setReversed(!0),nt=new im(D),Y=new w0,R=new N0(D,et,J,Y,it,Kt,nt),S=new jp(_),F=new Qp(_),K=new cd(D),fe=new Xp(D,K),tt=new em(D,K,nt,fe),$=new om(D,tt,K,nt),Ht=new sm(D,it,R),pt=new Zp(Y),Lt=new M0(_,S,F,et,it,fe,pt),vt=new V0(_,Y),Ct=new S0,Qt=new P0(et),Vt=new Wp(_,S,F,J,$,f,c),Dt=new D0(_,$,it),O=new H0(D,nt,it,J),Rt=new Yp(D,et,nt),ee=new nm(D,et,nt),nt.programs=Lt.programs,_.capabilities=it,_.extensions=et,_.properties=Y,_.renderLists=Ct,_.shadowMap=Dt,_.state=J,_.info=nt}bt();const Q=new k0(_,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(q,V,!1))},this.getSize=function(P){return P.set(q,V)},this.setSize=function(P,B,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=P,V=B,e.width=Math.floor(P*G),e.height=Math.floor(B*G),Z===!0&&(e.style.width=P+"px",e.style.height=B+"px"),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(q*G,V*G).floor()},this.setDrawingBufferSize=function(P,B,Z){q=P,V=B,G=Z,e.width=Math.floor(P*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,P,B)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(_t)},this.setViewport=function(P,B,Z,j){P.isVector4?_t.set(P.x,P.y,P.z,P.w):_t.set(P,B,Z,j),J.viewport(L.copy(_t).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(ht)},this.setScissor=function(P,B,Z,j){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,B,Z,j),J.scissor(N.copy(ht).multiplyScalar(G).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(P){J.setScissorTest(wt=P)},this.setOpaqueSort=function(P){rt=P},this.setTransparentSort=function(P){dt=P},this.getClearColor=function(P){return P.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(P=!0,B=!0,Z=!0){let j=0;if(P){let z=!1;if(T!==null){const ut=T.texture.format;z=ut===sa||ut===ia||ut===na}if(z){const ut=T.texture.type,St=ut===xn||ut===ii||ut===ls||ut===hs||ut===Qr||ut===ta,It=Vt.getClearColor(),Nt=Vt.getClearAlpha(),Xt=It.r,Wt=It.g,Bt=It.b;St?(g[0]=Xt,g[1]=Wt,g[2]=Bt,g[3]=Nt,D.clearBufferuiv(D.COLOR,0,g)):(M[0]=Xt,M[1]=Wt,M[2]=Bt,M[3]=Nt,D.clearBufferiv(D.COLOR,0,M))}else j|=D.COLOR_BUFFER_BIT}B&&(j|=D.DEPTH_BUFFER_BIT),Z&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Vt.dispose(),Ct.dispose(),Qt.dispose(),Y.dispose(),S.dispose(),F.dispose(),$.dispose(),fe.dispose(),O.dispose(),Lt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ya),Q.removeEventListener("sessionend",Sa),Xn.stop()};function at(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=nt.autoReset,B=Dt.enabled,Z=Dt.autoUpdate,j=Dt.needsUpdate,z=Dt.type;bt(),nt.autoReset=P,Dt.enabled=B,Dt.autoUpdate=Z,Dt.needsUpdate=j,Dt.type=z}function Et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qt(P){const B=P.target;B.removeEventListener("dispose",qt),xe(B)}function xe(P){Ne(P),Y.remove(P)}function Ne(P){const B=Y.get(P).programs;B!==void 0&&(B.forEach(function(Z){Lt.releaseProgram(Z)}),P.isShaderMaterial&&Lt.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,Z,j,z,ut){B===null&&(B=mt);const St=z.isMesh&&z.matrixWorld.determinant()<0,It=Gl(P,B,Z,j,z);J.setMaterial(j,St);let Nt=Z.index,Xt=1;if(j.wireframe===!0){if(Nt=tt.getWireframeAttribute(Z),Nt===void 0)return;Xt=2}const Wt=Z.drawRange,Bt=Z.attributes.position;let ne=Wt.start*Xt,ae=(Wt.start+Wt.count)*Xt;ut!==null&&(ne=Math.max(ne,ut.start*Xt),ae=Math.min(ae,(ut.start+ut.count)*Xt)),Nt!==null?(ne=Math.max(ne,0),ae=Math.min(ae,Nt.count)):Bt!=null&&(ne=Math.max(ne,0),ae=Math.min(ae,Bt.count));const be=ae-ne;if(be<0||be===1/0)return;fe.setup(z,j,It,Z,Nt);let Me,se=Rt;if(Nt!==null&&(Me=K.get(Nt),se=ee,se.setIndex(Me)),z.isMesh)j.wireframe===!0?(J.setLineWidth(j.wireframeLinewidth*Ft()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(z.isLine){let kt=j.linewidth;kt===void 0&&(kt=1),J.setLineWidth(kt*Ft()),z.isLineSegments?se.setMode(D.LINES):z.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else z.isPoints?se.setMode(D.POINTS):z.isSprite&&se.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))se.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const kt=z._multiDrawStarts,Ie=z._multiDrawCounts,ce=z._multiDrawCount,cn=Nt?K.get(Nt).bytesPerElement:1,ui=Y.get(j).currentProgram.getUniforms();for(let je=0;je<ce;je++)ui.setValue(D,"_gl_DrawID",je),se.render(kt[je]/cn,Ie[je])}else if(z.isInstancedMesh)se.renderInstances(ne,be,z.count);else if(Z.isInstancedBufferGeometry){const kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,kt);se.renderInstances(ne,be,Ie)}else se.render(ne,be)};function le(P,B,Z){P.transparent===!0&&P.side===we&&P.forceSinglePass===!1?(P.side=Xe,P.needsUpdate=!0,Ms(P,B,Z),P.side=Wn,P.needsUpdate=!0,Ms(P,B,Z),P.side=we):Ms(P,B,Z)}this.compile=function(P,B,Z=null){Z===null&&(Z=P),p=Qt.get(Z),p.init(B),v.push(p),Z.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),P!==Z&&P.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const j=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ut=z.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){const It=ut[St];le(It,Z,z),j.add(It)}else le(ut,Z,z),j.add(ut)}),p=v.pop(),j},this.compileAsync=function(P,B,Z=null){const j=this.compile(P,B,Z);return new Promise(z=>{function ut(){if(j.forEach(function(St){Y.get(St).currentProgram.isReady()&&j.delete(St)}),j.size===0){z(P);return}setTimeout(ut,10)}et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let an=null;function yn(P){an&&an(P)}function ya(){Xn.stop()}function Sa(){Xn.start()}const Xn=new Dl;Xn.setAnimationLoop(yn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(P){an=P,Q.setAnimationLoop(P),P===null?Xn.stop():Xn.start()},Q.addEventListener("sessionstart",ya),Q.addEventListener("sessionend",Sa),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,B,T),p=Qt.get(P,v.length),p.init(B),v.push(p),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(xt),ft=this.localClippingEnabled,ot=pt.init(this.clippingPlanes,ft),m=Ct.get(P,x.length),m.init(),x.push(m),Q.enabled===!0&&Q.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&vo(ut,B,-1/0,_.sortObjects)}vo(P,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,dt),Pt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Pt&&Vt.addToRenderList(m,P),this.info.render.frame++,ot===!0&&pt.beginShadows();const Z=p.state.shadowsArray;Dt.render(Z,P,B),ot===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ut=B.cameras;if(z.length>0)for(let St=0,It=ut.length;St<It;St++){const Nt=ut[St];Ea(j,z,P,Nt)}Pt&&Vt.render(P);for(let St=0,It=ut.length;St<It;St++){const Nt=ut[St];ba(m,P,Nt,Nt.viewport)}}else z.length>0&&Ea(j,z,P,B),Pt&&Vt.render(P),ba(m,P,B);T!==null&&C===0&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(_,P,B),fe.resetDefaultState(),y=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],ot===!0&&pt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function vo(P,B,Z,j){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){j&&ct.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xt);const St=$.update(P),It=P.material;It.visible&&m.push(P,St,It,Z,ct.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){const St=$.update(P),It=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ct.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ct.copy(St.boundingSphere.center)),ct.applyMatrix4(P.matrixWorld).applyMatrix4(xt)),Array.isArray(It)){const Nt=St.groups;for(let Xt=0,Wt=Nt.length;Xt<Wt;Xt++){const Bt=Nt[Xt],ne=It[Bt.materialIndex];ne&&ne.visible&&m.push(P,St,ne,Z,ct.z,Bt)}}else It.visible&&m.push(P,St,It,Z,ct.z,null)}}const ut=P.children;for(let St=0,It=ut.length;St<It;St++)vo(ut[St],B,Z,j)}function ba(P,B,Z,j){const z=P.opaque,ut=P.transmissive,St=P.transparent;p.setupLightsView(Z),ot===!0&&pt.setGlobalState(_.clippingPlanes,Z),j&&J.viewport(L.copy(j)),z.length>0&&xs(z,B,Z),ut.length>0&&xs(ut,B,Z),St.length>0&&xs(St,B,Z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ea(P,B,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new sn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?vn:xn,minFilter:ni,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ut=p.state.transmissionRenderTarget[j.id],St=j.viewport||L;ut.setSize(St.z*_.transmissionResolutionScale,St.w*_.transmissionResolutionScale);const It=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(k),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Pt&&Vt.render(Z);const Nt=_.toneMapping;_.toneMapping=Hn;const Xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ot===!0&&pt.setGlobalState(_.clippingPlanes,j),xs(P,Z,j),R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut),et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Bt=0,ne=B.length;Bt<ne;Bt++){const ae=B[Bt],be=ae.object,Me=ae.geometry,se=ae.material,kt=ae.group;if(se.side===we&&be.layers.test(j.layers)){const Ie=se.side;se.side=Xe,se.needsUpdate=!0,Ta(be,Z,j,Me,se,kt),se.side=Ie,se.needsUpdate=!0,Wt=!0}}Wt===!0&&(R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut))}_.setRenderTarget(It),_.setClearColor(k,W),Xt!==void 0&&(j.viewport=Xt),_.toneMapping=Nt}function xs(P,B,Z){const j=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ut=P.length;z<ut;z++){const St=P[z],It=St.object,Nt=St.geometry,Xt=St.group;let Wt=St.material;Wt.allowOverride===!0&&j!==null&&(Wt=j),It.layers.test(Z.layers)&&Ta(It,B,Z,Nt,Wt,Xt)}}function Ta(P,B,Z,j,z,ut){P.onBeforeRender(_,B,Z,j,z,ut),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(_,B,Z,j,P,ut),z.transparent===!0&&z.side===we&&z.forceSinglePass===!1?(z.side=Xe,z.needsUpdate=!0,_.renderBufferDirect(Z,B,j,z,P,ut),z.side=Wn,z.needsUpdate=!0,_.renderBufferDirect(Z,B,j,z,P,ut),z.side=we):_.renderBufferDirect(Z,B,j,z,P,ut),P.onAfterRender(_,B,Z,j,z,ut)}function Ms(P,B,Z){B.isScene!==!0&&(B=mt);const j=Y.get(P),z=p.state.lights,ut=p.state.shadowsArray,St=z.state.version,It=Lt.getParameters(P,z.state,ut,B,Z),Nt=Lt.getProgramCacheKey(It);let Xt=j.programs;j.environment=P.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(P.isMeshStandardMaterial?F:S).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",qt),Xt=new Map,j.programs=Xt);let Wt=Xt.get(Nt);if(Wt!==void 0){if(j.currentProgram===Wt&&j.lightsStateVersion===St)return Ca(P,It),Wt}else It.uniforms=Lt.getUniforms(P),P.onBeforeCompile(It,_),Wt=Lt.acquireProgram(It,Nt),Xt.set(Nt,Wt),j.uniforms=It.uniforms;const Bt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),Ca(P,It),j.needsLights=Hl(P),j.lightsStateVersion=St,j.needsLights&&(Bt.ambientLightColor.value=z.state.ambient,Bt.lightProbe.value=z.state.probe,Bt.directionalLights.value=z.state.directional,Bt.directionalLightShadows.value=z.state.directionalShadow,Bt.spotLights.value=z.state.spot,Bt.spotLightShadows.value=z.state.spotShadow,Bt.rectAreaLights.value=z.state.rectArea,Bt.ltc_1.value=z.state.rectAreaLTC1,Bt.ltc_2.value=z.state.rectAreaLTC2,Bt.pointLights.value=z.state.point,Bt.pointLightShadows.value=z.state.pointShadow,Bt.hemisphereLights.value=z.state.hemi,Bt.directionalShadowMap.value=z.state.directionalShadowMap,Bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Bt.spotShadowMap.value=z.state.spotShadowMap,Bt.spotLightMatrix.value=z.state.spotLightMatrix,Bt.spotLightMap.value=z.state.spotLightMap,Bt.pointShadowMap.value=z.state.pointShadowMap,Bt.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=Wt,j.uniformsList=null,Wt}function Aa(P){if(P.uniformsList===null){const B=P.currentProgram.getUniforms();P.uniformsList=ro.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function Ca(P,B){const Z=Y.get(P);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Gl(P,B,Z,j,z){B.isScene!==!0&&(B=mt),R.resetTextureUnits();const ut=B.fog,St=j.isMeshStandardMaterial?B.environment:null,It=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Oi,Nt=(j.isMeshStandardMaterial?F:S).get(j.envMap||St),Xt=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Bt=!!Z.morphAttributes.position,ne=!!Z.morphAttributes.normal,ae=!!Z.morphAttributes.color;let be=Hn;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(be=_.toneMapping);const Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,se=Me!==void 0?Me.length:0,kt=Y.get(j),Ie=p.state.lights;if(ot===!0&&(ft===!0||P!==w)){const ke=P===w&&j.id===y;pt.setState(j,P,ke)}let ce=!1;j.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ie.state.version||kt.outputColorSpace!==It||z.isBatchedMesh&&kt.batching===!1||!z.isBatchedMesh&&kt.batching===!0||z.isBatchedMesh&&kt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&kt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&kt.instancing===!1||!z.isInstancedMesh&&kt.instancing===!0||z.isSkinnedMesh&&kt.skinning===!1||!z.isSkinnedMesh&&kt.skinning===!0||z.isInstancedMesh&&kt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&kt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&kt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&kt.instancingMorph===!1&&z.morphTexture!==null||kt.envMap!==Nt||j.fog===!0&&kt.fog!==ut||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==pt.numPlanes||kt.numIntersection!==pt.numIntersection)||kt.vertexAlphas!==Xt||kt.vertexTangents!==Wt||kt.morphTargets!==Bt||kt.morphNormals!==ne||kt.morphColors!==ae||kt.toneMapping!==be||kt.morphTargetsCount!==se)&&(ce=!0):(ce=!0,kt.__version=j.version);let cn=kt.currentProgram;ce===!0&&(cn=Ms(j,B,z));let ui=!1,je=!1,Yi=!1;const ge=cn.getUniforms(),Qe=kt.uniforms;if(J.useProgram(cn.program)&&(ui=!0,je=!0,Yi=!0),j.id!==y&&(y=j.id,je=!0),ui||w!==P){J.buffers.depth.getReversed()?(lt.copy(P.projectionMatrix),Wh(lt),Xh(lt),ge.setValue(D,"projectionMatrix",lt)):ge.setValue(D,"projectionMatrix",P.projectionMatrix),ge.setValue(D,"viewMatrix",P.matrixWorldInverse);const Ye=ge.map.cameraPosition;Ye!==void 0&&Ye.setValue(D,zt.setFromMatrixPosition(P.matrixWorld)),it.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ge.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,je=!0,Yi=!0)}if(z.isSkinnedMesh){ge.setOptional(D,z,"bindMatrix"),ge.setOptional(D,z,"bindMatrixInverse");const ke=z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ge.setValue(D,"boneTexture",ke.boneTexture,R))}z.isBatchedMesh&&(ge.setOptional(D,z,"batchingTexture"),ge.setValue(D,"batchingTexture",z._matricesTexture,R),ge.setOptional(D,z,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",z._indirectTexture,R),ge.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",z._colorsTexture,R));const tn=Z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Ht.update(z,Z,cn),(je||kt.receiveShadow!==z.receiveShadow)&&(kt.receiveShadow=z.receiveShadow,ge.setValue(D,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Qe.envMap.value=Nt,Qe.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Qe.envMapIntensity.value=B.environmentIntensity),je&&(ge.setValue(D,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Vl(Qe,Yi),ut&&j.fog===!0&&vt.refreshFogUniforms(Qe,ut),vt.refreshMaterialUniforms(Qe,j,G,V,p.state.transmissionRenderTarget[P.id]),ro.upload(D,Aa(kt),Qe,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ro.upload(D,Aa(kt),Qe,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ge.setValue(D,"center",z.center),ge.setValue(D,"modelViewMatrix",z.modelViewMatrix),ge.setValue(D,"normalMatrix",z.normalMatrix),ge.setValue(D,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const ke=j.uniformsGroups;for(let Ye=0,xo=ke.length;Ye<xo;Ye++){const Yn=ke[Ye];O.update(Yn,cn),O.bind(Yn,cn)}}return cn}function Vl(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function Hl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,B,Z){const j=Y.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Y.get(P.texture).__webglTexture=B,Y.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,B){const Z=Y.get(P);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0};const Wl=D.createFramebuffer();this.setRenderTarget=function(P,B=0,Z=0){T=P,A=B,C=Z;let j=!0,z=null,ut=!1,St=!1;if(P){const Nt=Y.get(P);if(Nt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Nt.__webglFramebuffer===void 0)R.setupRenderTarget(P);else if(Nt.__hasExternalTextures)R.rebindTextures(P,Y.get(P.texture).__webglTexture,Y.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Bt=P.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&Y.has(Bt)&&(P.width!==Bt.image.width||P.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(P)}}const Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);const Wt=Y.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][Z]:z=Wt[B],ut=!0):P.samples>0&&R.useMultisampledRTT(P)===!1?z=Y.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[Z]:z=Wt,L.copy(P.viewport),N.copy(P.scissor),U=P.scissorTest}else L.copy(_t).multiplyScalar(G).floor(),N.copy(ht).multiplyScalar(G).floor(),U=wt;if(Z!==0&&(z=Wl),J.bindFramebuffer(D.FRAMEBUFFER,z)&&j&&J.drawBuffers(P,z),J.viewport(L),J.scissor(N),J.setScissorTest(U),ut){const Nt=Y.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,Z)}else if(St){const Nt=Y.get(P.texture),Xt=B;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,Z,Xt)}else if(P!==null&&Z!==0){const Nt=Y.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(P,B,Z,j,z,ut,St){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Y.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){J.bindFramebuffer(D.FRAMEBUFFER,It);try{const Nt=P.texture,Xt=Nt.format,Wt=Nt.type;if(!it.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-j&&Z>=0&&Z<=P.height-z&&D.readPixels(B,Z,j,z,Kt.convert(Xt),Kt.convert(Wt),ut)}finally{const Nt=T!==null?Y.get(T).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,B,Z,j,z,ut,St){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Y.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It)if(B>=0&&B<=P.width-j&&Z>=0&&Z<=P.height-z){J.bindFramebuffer(D.FRAMEBUFFER,It);const Nt=P.texture,Xt=Nt.format,Wt=Nt.type;if(!it.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),D.readPixels(B,Z,j,z,Kt.convert(Xt),Kt.convert(Wt),0);const ne=T!==null?Y.get(T).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,ne);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hh(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(Bt),D.deleteSync(ae),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,B=null,Z=0){const j=Math.pow(2,-Z),z=Math.floor(P.image.width*j),ut=Math.floor(P.image.height*j),St=B!==null?B.x:0,It=B!==null?B.y:0;R.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,St,It,z,ut),J.unbindTexture()};const Xl=D.createFramebuffer(),Yl=D.createFramebuffer();this.copyTextureToTexture=function(P,B,Z=null,j=null,z=0,ut=null){ut===null&&(z!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=z,z=0):ut=0);let St,It,Nt,Xt,Wt,Bt,ne,ae,be;const Me=P.isCompressedTexture?P.mipmaps[ut]:P.image;if(Z!==null)St=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,Xt=Z.min.x,Wt=Z.min.y,Bt=Z.isBox3?Z.min.z:0;else{const tn=Math.pow(2,-z);St=Math.floor(Me.width*tn),It=Math.floor(Me.height*tn),P.isDataArrayTexture?Nt=Me.depth:P.isData3DTexture?Nt=Math.floor(Me.depth*tn):Nt=1,Xt=0,Wt=0,Bt=0}j!==null?(ne=j.x,ae=j.y,be=j.z):(ne=0,ae=0,be=0);const se=Kt.convert(B.format),kt=Kt.convert(B.type);let Ie;B.isData3DTexture?(R.setTexture3D(B,0),Ie=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Ie=D.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const ce=D.getParameter(D.UNPACK_ROW_LENGTH),cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ui=D.getParameter(D.UNPACK_SKIP_PIXELS),je=D.getParameter(D.UNPACK_SKIP_ROWS),Yi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bt);const ge=P.isDataArrayTexture||P.isData3DTexture,Qe=B.isDataArrayTexture||B.isData3DTexture;if(P.isDepthTexture){const tn=Y.get(P),ke=Y.get(B),Ye=Y.get(tn.__renderTarget),xo=Y.get(ke.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,Ye.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let Yn=0;Yn<Nt;Yn++)ge&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(P).__webglTexture,z,Bt+Yn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(B).__webglTexture,ut,be+Yn)),D.blitFramebuffer(Xt,Wt,St,It,ne,ae,St,It,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||P.isRenderTargetTexture||Y.has(P)){const tn=Y.get(P),ke=Y.get(B);J.bindFramebuffer(D.READ_FRAMEBUFFER,Xl),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yl);for(let Ye=0;Ye<Nt;Ye++)ge?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,z,Bt+Ye):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,z),Qe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,ut,be+Ye):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,ut),z!==0?D.blitFramebuffer(Xt,Wt,St,It,ne,ae,St,It,D.COLOR_BUFFER_BIT,D.NEAREST):Qe?D.copyTexSubImage3D(Ie,ut,ne,ae,be+Ye,Xt,Wt,St,It):D.copyTexSubImage2D(Ie,ut,ne,ae,Xt,Wt,St,It);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qe?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Ie,ut,ne,ae,be,St,It,Nt,se,kt,Me.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,ut,ne,ae,be,St,It,Nt,se,Me.data):D.texSubImage3D(Ie,ut,ne,ae,be,St,It,Nt,se,kt,Me):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,ne,ae,St,It,se,kt,Me.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,ne,ae,Me.width,Me.height,se,Me.data):D.texSubImage2D(D.TEXTURE_2D,ut,ne,ae,St,It,se,kt,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yi),ut===0&&B.generateMipmaps&&D.generateMipmap(Ie),J.unbindTexture()},this.copyTextureToTexture3D=function(P,B,Z=null,j=null,z=0){return oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,B,Z,j,z)},this.initRenderTarget=function(P){Y.get(P).__webglFramebuffer===void 0&&R.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){A=0,C=0,T=null,J.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const Bc={type:"change"},Ma={type:"start"},Ol={type:"end"},Zs=new aa,zc=new Vn,X0=Math.cos(70*gt.DEG2RAD),Pe=new b,qe=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tr=1e-6;class Y0 extends rd{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new si,this._lastTargetPosition=new b,this._quat=new si().setFromUnitVectors(t.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fc,this._sphericalDelta=new fc,this._scale=1,this._panOffset=new b,this._rotateStart=new H,this._rotateEnd=new H,this._rotateDelta=new H,this._panStart=new H,this._panEnd=new H,this._panDelta=new H,this._dollyStart=new H,this._dollyEnd=new H,this._dollyDelta=new H,this._dollyDirection=new b,this._mouse=new H,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z0.bind(this),this._onPointerDown=q0.bind(this),this._onPointerUp=j0.bind(this),this._onContextMenu=ng.bind(this),this._onMouseWheel=$0.bind(this),this._onKeyDown=Q0.bind(this),this._onTouchStart=tg.bind(this),this._onTouchMove=eg.bind(this),this._onMouseDown=K0.bind(this),this._onMouseMove=J0.bind(this),this._interceptControlDown=ig.bind(this),this._interceptControlUp=sg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bc),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=qe:n>Math.PI&&(n-=qe),i<-Math.PI?i+=qe:i>Math.PI&&(i-=qe),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Pe.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new b(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Zs.origin.copy(this.object.position),Zs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zs.direction))<X0?this.object.lookAt(this.target):(zc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zs.intersectPlane(zc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>tr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tr||this._lastTargetPosition.distanceToSquared(this.target)>tr?(this.dispatchEvent(Bc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qe/60*this.autoRotateSpeed*t:qe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Pe.copy(i).sub(this.target);let o=Pe.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new H,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function q0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Z0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function j0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ol),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function K0(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ue.DOLLY;break;case Ri.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}break;case Ri.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Ma)}function J0(s){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function $0(s){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(s.preventDefault(),this.dispatchEvent(Ma),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ol))}function Q0(s){this.enabled!==!1&&this._handleKeyDown(s)}function tg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ci.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ue.TOUCH_ROTATE;break;case Ci.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ue.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Ma)}function eg(s){switch(this._trackPointer(s),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ue.NONE}}function ng(s){this.enabled!==!1&&s.preventDefault()}function ig(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bl(s=8082026){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function js(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function og(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),c=js(e,n),l=js(e+1,n),h=js(e,n+1),u=js(e+1,n+1);return c+(l-c)*r+(h-c)*a+(c-l-h+u)*r*a}function Se(s,t,e=4){let n=0,i=.5,o=1;for(let r=0;r<e;r++)n+=i*og(s*o,t*o),o*=2.02,i*=.5;return n}function Pn(s,t){const e=s-3.65,n=t-3.35,i=Math.hypot(e,n),o=Math.atan2(n,e),a=3.22+(.22*Math.sin(o*3+.5)+.1*Math.cos(o*5-.8));return i-a}function rg(s,t){return Pn(s,t)<.05}function er(s,t){const e=Pn(s,t);if(e>=.35)return 0;const n=gt.clamp((.35-e)/1.85,0,1),i=n*n*(3-2*n),o=(Se(s*1.9+3.1,t*1.9-1.7,3)-.5)*.07;return gt.lerp(-.04,-.64,i)+o*i}class ag{curve;totalLength;samples=360;lutPoints=[];lutTangents=[];lutCurvatures=[];constructor(){const t=[];for(let n=0;n<16;n++){const i=n/16*Math.PI*2,o=2.54+.14*Math.cos(2*i-.6)+.08*Math.sin(3*i+.4),r=2.4+.12*Math.sin(2*i+.5)-.07*Math.cos(3*i),a=Math.cos(i)*o,c=Math.sin(i)*r,h=.016*gt.clamp(-Pn(a,c)*1.5,0,1);t.push(new b(a,h,c))}this.curve=new oi(t,!0,"centripetal",.5),this.totalLength=this.curve.getLength();for(let n=0;n<this.samples;n++){const i=n/this.samples;this.lutPoints.push(this.curve.getPointAt(i)),this.lutTangents.push(this.curve.getTangentAt(i).normalize())}for(let n=0;n<this.samples;n++){const i=this.lutTangents[(n-1+this.samples)%this.samples],o=this.lutTangents[(n+1)%this.samples],r=2*this.totalLength/this.samples,a=i.z*o.x-i.x*o.z,c=gt.clamp(i.x*o.x+i.z*o.z,-1,1),l=Math.atan2(a,c);this.lutCurvatures.push(l/r)}}sampleAtDistance(t){const n=(t%this.totalLength+this.totalLength)%this.totalLength/this.totalLength,i=n*this.samples,o=Math.floor(i)%this.samples,r=(o+1)%this.samples,a=i-Math.floor(i),c=new b().lerpVectors(this.lutPoints[o],this.lutPoints[r],a),l=new b().lerpVectors(this.lutTangents[o],this.lutTangents[r],a).normalize(),h=gt.lerp(this.lutCurvatures[o],this.lutCurvatures[r],a),u=rg(c.x,c.z);return{position:c,tangent:l,curvature:h,u:n,onBoardwalk:u}}distanceToTrack(t,e){let n=1/0;for(let i=0;i<this.samples;i+=2){const o=this.lutPoints[i],r=t-o.x,a=e-o.z,c=r*r+a*a;c<n&&(n=c)}return Math.sqrt(n)}}function kc(s,t,e,n,i,o,r){const a=cg.subVectors(t,s),c=a.length(),l=Math.abs(e-n)+.008,h=e+n-.004,u=gt.clamp(c,l,h);c>1e-6?a.multiplyScalar(1/c):a.set(0,-1,0);const d=gt.clamp((e*e+u*u-n*n)/(2*e*u),-1,1),f=Math.sqrt(Math.max(0,1-d*d)),g=lg.copy(i).addScaledVector(a,-i.dot(a));g.lengthSq()<1e-6&&g.set(0,0,1).addScaledVector(a,-a.z),g.normalize(),o.copy(s).addScaledVector(a,e*d).addScaledVector(g,e*f),r&&r.copy(s).addScaledVector(a,u)}const cg=new b,lg=new b;class nr{constructor(t=0,e=120,n=14){this.stiffness=e,this.damping=n,this.value=t}value;velocity=0;step(t,e){const n=Math.min(e,.04),i=(t-this.value)*this.stiffness-this.velocity*this.damping;return this.velocity+=i*n,this.value+=this.velocity*n,this.value}impulse(t){this.velocity+=t}}function ts(s,t,e,n=!0){const i=zl.subVectors(e,t),o=i.length();s.position.copy(t).addScaledVector(i,.5),o>1e-6&&s.quaternion.setFromUnitVectors(jr,i.divideScalar(o)),n&&s.scale.set(1,Math.max(o,1e-4),1)}function Ks(s,t,e,n,i){const o=zl.subVectors(e,t),r=o.length();if(s.position.copy(t),r>1e-6){const a=o.multiplyScalar(1/r);if(i){const c=ug.crossVectors(i,a);if(c.lengthSq()>1e-6){c.normalize();const l=hg.crossVectors(a,c).normalize();Gc.makeBasis(l,a,c),s.quaternion.setFromRotationMatrix(Gc)}else s.quaternion.setFromUnitVectors(jr,a)}else s.quaternion.setFromUnitVectors(jr,a)}s.scale.set(1,r/Math.max(n,1e-4),1)}const zl=new b,jr=new b(0,1,0),hg=new b,ug=new b,Gc=new re;class dg{ctx=null;masterGain=null;oceanFilter=null;oceanGain=null;enabled=!1;tickAccumulator=0;plankAccumulator=0;gullTimer=6;toggle(){if(this.ctx||this.init(),this.enabled=!this.enabled,this.ctx&&this.masterGain){this.enabled&&this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.enabled?.55:0,t,.18)}return this.enabled}isEnabled(){return this.enabled}init(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=0,n.connect(e.destination),this.masterGain=n;const i=e.sampleRate*4,o=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){const h=o.getChannelData(l);let u=0,d=0,f=0,g=0,M=0,m=0,p=0;for(let x=0;x<i;x++){const v=Math.random()*2-1;u=.99886*u+v*.0555179,d=.99332*d+v*.0750759,f=.969*f+v*.153852,g=.8665*g+v*.3104856,M=.55*M+v*.5329522,m=-.7616*m-v*.016898,h[x]=(u+d+f+g+M+m+p+v*.5362)*.045,p=v*.115926}}const r=e.createBufferSource();r.buffer=o,r.loop=!0;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=420,a.Q.value=.7;const c=e.createGain();c.gain.value=.34,r.connect(a),a.connect(c),c.connect(n),r.start(),this.oceanFilter=a,this.oceanGain=c}ringBell(){if(this.ctx||this.init(),!this.ctx||!this.masterGain)return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.enabled?this.masterGain:this.ctx.destination,e=this.ctx.currentTime,n=(i,o)=>{if(!this.ctx)return;const r=[{freq:2180,amp:.24,decay:1.45},{freq:4388,amp:.12,decay:.95},{freq:6510,amp:.06,decay:.52},{freq:2212,amp:.14,decay:1.35}];for(const a of r){const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(a.freq,e+i),l.gain.setValueAtTime(1e-4,e+i),l.gain.linearRampToValueAtTime(a.amp*o,e+i+.004),l.gain.exponentialRampToValueAtTime(1e-4,e+i+a.decay),c.connect(l),l.connect(t),c.start(e+i),c.stop(e+i+a.decay+.05)}};n(0,.72),n(.14,.88)}update(t,e,n,i,o){if(!(!this.enabled||!this.ctx||!this.masterGain)){if(this.oceanFilter&&this.oceanGain){const r=.5+.5*Math.sin(e*.55)*Math.cos(e*.23);this.oceanFilter.frequency.setTargetAtTime(280+r*390,this.ctx.currentTime,.15),this.oceanGain.gain.setTargetAtTime(.24+r*.18,this.ctx.currentTime,.15)}i&&n>.3&&(this.tickAccumulator+=t*n*14,this.tickAccumulator>=1&&(this.tickAccumulator-=1,this.playFreehubClick())),o&&n>.2&&(this.plankAccumulator+=t*n*4.2,this.plankAccumulator>=1&&(this.plankAccumulator-=1,this.playPlankThump(n))),this.gullTimer-=t,this.gullTimer<=0&&(this.gullTimer=9+Math.random()*11,this.playDistantGull())}}playFreehubClick(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(3400+Math.random()*260,t),e.frequency.exponentialRampToValueAtTime(1100,t+.012),n.gain.setValueAtTime(.032,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.016),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.02)}playPlankThump(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(125+Math.random()*35,e),n.frequency.exponentialRampToValueAtTime(52,e+.045),i.gain.setValueAtTime(Math.min(.06,.025*t),e),i.gain.exponentialRampToValueAtTime(1e-4,e+.055),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+.065)}playDistantGull(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();e.type="sawtooth",n.type="bandpass",n.frequency.value=1850,n.Q.value=3.5,e.frequency.setValueAtTime(1500,t),e.frequency.linearRampToValueAtTime(2150,t+.14),e.frequency.exponentialRampToValueAtTime(1280,t+.52),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.035,t+.08),i.gain.exponentialRampToValueAtTime(1e-4,t+.56),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.6)}}function me(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return[e,n]}function Ce(s,t=1,e=1,n=!0){return s.wrapS=Nn,s.wrapT=Nn,s.repeat.set(t,e),s.anisotropy=8,s.colorSpace=n?Ue:mn,s.needsUpdate=!0,s}function rn(s,t,e,n){const i=new Uint8Array(t*e*4),o=(a,c)=>(c+e)%e*t+(a+t)%t;for(let a=0;a<e;a++)for(let c=0;c<t;c++){const l=s[o(c-1,a-1)],h=s[o(c,a-1)],u=s[o(c+1,a-1)],d=s[o(c-1,a)],f=s[o(c+1,a)],g=s[o(c-1,a+1)],M=s[o(c,a+1)],m=s[o(c+1,a+1)],p=(u+2*f+m-(l+2*d+g))*n,x=(g+2*M+m-(l+2*h+u))*n,v=1,_=1/Math.sqrt(p*p+x*x+v*v),E=(a*t+c)*4;i[E]=Math.round((-p*_*.5+.5)*255),i[E+1]=Math.round((-x*_*.5+.5)*255),i[E+2]=Math.round((v*_*.5+.5)*255),i[E+3]=255}const r=new wl(i,t,e,nn);return r.wrapS=Nn,r.wrapT=Nn,r.anisotropy=8,r.needsUpdate=!0,r}function fg(){const[e,n]=me(512,512),[i,o]=me(512,512),r=n.createImageData(512,512),a=o.createImageData(512,512),c=new Float32Array(512*512),h=512/4;for(let u=0;u<512;u++){const d=Math.floor(u/h),f=u%h/h,g=Math.min(f,1-f),M=gt.smoothstep(g,0,.045),m=d*37%10/10-.5;for(let p=0;p<512;p++){const x=p/512,v=u/512,_=Se(x*3.5+d*4.1,v*16,4),E=Math.sin((f*14+_*6.5)*Math.PI),A=Se(x*48,v*8+d*2.3,3),C=Math.max(0,Se(x*6+9.2,v*6,3)-.58)*1.4,T=.5+.35*E+.15*(A-.5),y=(.35+.55*T)*M;c[u*512+p]=y;const w=148+m*24+T*34+C*42,L=104+m*18+T*26+C*40,N=72+m*14+T*18+C*38,U=.35+.65*M,k=(u*512+p)*4;r.data[k]=gt.clamp(w*U,0,255),r.data[k+1]=gt.clamp(L*U,0,255),r.data[k+2]=gt.clamp(N*U,0,255),r.data[k+3]=255;const W=gt.clamp((.64+(1-T)*.24+(1-M)*.15)*255,90,250);a.data[k]=W,a.data[k+1]=W,a.data[k+2]=W,a.data[k+3]=255}}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),1,1,!0),normalMap:rn(c,512,512,2.6),roughnessMap:Ce(new pe(i),1,1,!1)}}function pg(){const[e,n]=me(512,512),[i,o]=me(512,512),r=n.createImageData(512,512),a=o.createImageData(512,512),c=new Float32Array(512*512),l=8,h=6;for(let u=0;u<512;u++){const d=u/512*l,f=Math.floor(d),g=d-f,M=f%2*.5;for(let m=0;m<512;m++){const p=(m/512*h+M)%h,x=Math.floor(p),v=p-x,_=m/512,E=u/512,A=(Se(_*22,E*22,3)-.5)*.09,C=Math.min(v,1-v)+A,T=Math.min(g,1-g)+A,y=Math.min(C,T),w=gt.smoothstep(y,.04,.13),L=Math.sin(f*73.1+x*191.7)*43758.5453,N=L-Math.floor(L),U=Se(_*18+N*10,E*18-N*7,4),k=Se(_*12+3.4,E*12+8.1,3),W=(1-w)*gt.smoothstep(k,.54,.78),q=Math.sqrt(Math.max(0,1-Math.pow((v-.5)*1.65,2)-Math.pow((g-.5)*1.65,2)));c[u*512+m]=w*(.45+.35*q+.2*U);const V=(N-.5)*28,G=152+V+U*26,rt=145+V*.8+U*24,dt=134+V*.5+U*22,_t=112+W*-35,ht=104+W*14,wt=88+W*-36,X=gt.lerp(_t,G,w),ot=gt.lerp(ht,rt,w),ft=gt.lerp(wt,dt,w),lt=(u*512+m)*4;r.data[lt]=gt.clamp(X,0,255),r.data[lt+1]=gt.clamp(ot,0,255),r.data[lt+2]=gt.clamp(ft,0,255),r.data[lt+3]=255;const xt=gt.lerp(.95,.52+U*.26,w)*255;a.data[lt]=xt,a.data[lt+1]=xt,a.data[lt+2]=xt,a.data[lt+3]=255}}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),7,7,!0),normalMap:rn(c,512,512,2.4),roughnessMap:Ce(new pe(i),7,7,!1)}}function mg(){const[e,n]=me(256,256),[i,o]=me(256,256),r=n.createImageData(256,256),a=o.createImageData(256,256),c=new Float32Array(256*256);for(let l=0;l<256;l++)for(let h=0;h<256;h++){const u=h/256,d=l/256,f=Se(u*26,d*26,4),g=Se(u*7+4.1,d*7-2.3,3),M=.5*f+.5*g;c[l*256+h]=M;const m=(l*256+h)*4;r.data[m]=gt.clamp(112+M*42,0,255),r.data[m+1]=gt.clamp(56+M*26,0,255),r.data[m+2]=gt.clamp(28+M*15,0,255),r.data[m+3]=255;const p=gt.clamp((.36+(1-M)*.34)*255,60,220);a.data[m]=p,a.data[m+1]=p,a.data[m+2]=p,a.data[m+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),2,2,!0),normalMap:rn(c,256,256,2.2),roughnessMap:Ce(new pe(i),2,2,!1)}}function gg(){const[e,n]=me(512,256),[i,o]=me(512,256),r=n.createImageData(512,256),a=o.createImageData(512,256),c=new Float32Array(512*256);for(let l=0;l<256;l++){const h=l/256,u=Math.abs(h-.5)*2,d=u>.44&&u<.78,f=u<=.44;for(let g=0;g<512;g++){const M=g/512,m=Se(M*40,h*20,3);let p=.4+m*.1;if(f){const v=(M*36+Math.abs(h-.5)*10)%1,_=v>.24&&v<.78?1:.15;p=(Math.abs(h-.5)<.04?.95:_)*.85+m*.15}c[l*512+g]=p;const x=(l*512+g)*4;if(d){const v=216+(m-.5)*20;r.data[x]=v,r.data[x+1]=v-12,r.data[x+2]=v-30,r.data[x+3]=255;const _=195;a.data[x]=_,a.data[x+1]=_,a.data[x+2]=_,a.data[x+3]=255}else{const v=f?(1-p)*24:0,_=30+p*16+v;r.data[x]=_+3,r.data[x+1]=_+2,r.data[x+2]=_,r.data[x+3]=255;const E=gt.clamp((.72+(1-p)*.2)*255,130,245);a.data[x]=E,a.data[x+1]=E,a.data[x+2]=E,a.data[x+3]=255}}}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),1,1,!0),normalMap:rn(c,512,256,3.2),roughnessMap:Ce(new pe(i),1,1,!1)}}function _g(){const[e,n]=me(256,256),[i,o]=me(256,256),r=n.createImageData(256,256),a=o.createImageData(256,256),c=new Float32Array(256*256),l=12,h=12;for(let u=0;u<256;u++)for(let d=0;d<256;d++){const f=d/256,g=u/256,M=f*l,m=g*h,p=Math.floor(M),x=Math.floor(m),v=M-p,_=m-x,E=(p+x)%2===0,A=Math.sin(_*Math.PI)*Math.sin(v*Math.PI*.9+.15),C=Math.sin(v*Math.PI)*Math.sin(_*Math.PI*.9+.15),T=E?Math.max(A,C*.45):Math.max(C,A*.45),y=Se(f*40,g*40,2);c[u*256+d]=T*.85+y*.15;const w=.42+.58*T,L=(u*256+d)*4;r.data[L]=gt.clamp((188+y*24)*w,0,255),r.data[L+1]=gt.clamp((138+y*18)*w,0,255),r.data[L+2]=gt.clamp((82+y*12)*w,0,255),r.data[L+3]=255;const N=gt.clamp((.72+(1-T)*.2)*255,140,245);a.data[L]=N,a.data[L+1]=N,a.data[L+2]=N,a.data[L+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),2,2,!0),normalMap:rn(c,256,256,3),roughnessMap:Ce(new pe(i),2,2,!1)}}function vg(){const[e,n]=me(512,512),[i,o]=me(512,512),r=n.createImageData(512,512),a=o.createImageData(512,512),c=new Float32Array(512*512);for(let l=0;l<512;l++)for(let h=0;h<512;h++){const u=h/512,d=l/512,f=Se(u*5,d*5,3),g=Se(u*26+f*1.4,d*7.5,4),M=Se(u*14,d*14,3),m=.5+.5*Math.sin((d*14+Math.sin(u*Math.PI*16)*.25)*Math.PI*2),p=.55*g+.28*M+.17*m;c[l*512+h]=p;const x=.945+.055*p,v=(l*512+h)*4;r.data[v]=gt.clamp(253*x,0,255),r.data[v+1]=gt.clamp(248*x,0,255),r.data[v+2]=gt.clamp(237*x,0,255),r.data[v+3]=255;const _=gt.clamp((.68+(1-g)*.18)*255,130,232);a.data[v]=_,a.data[v+1]=_,a.data[v+2]=_,a.data[v+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),2,2,!0),normalMap:rn(c,512,512,.75),roughnessMap:Ce(new pe(i),2,2,!1)}}function xg(){const[e,n]=me(256,512),[i,o]=me(256,512),r=n.createImageData(256,512),a=o.createImageData(256,512),c=new Float32Array(256*512);for(let d=0;d<512;d++){const f=1-d/512,g=Math.sin(Math.pow(f,.72)*Math.PI),M=f>.75?Math.sqrt(Math.max(0,1-Math.pow((f-.75)/.25,2))):1,m=.44*g*(.4+.6*M);for(let p=0;p<256;p++){const x=p/256,v=x-.5,_=Math.abs(v),E=f*46-_*28,A=.5+.5*Math.sin(E*Math.PI*2),C=Math.abs(f-.42)<.018&&v>.22||Math.abs(f-.68)<.014&&v<-.24?0:1,T=(Se(x*18,f*28,3)-.5)*.05,y=m-_+T,w=gt.clamp(y*18,0,1)*C,L=Math.exp(-Math.pow(v*22,2))*(1-f*.45),N=w*(.35+.45*A+.35*L);c[d*256+p]=N;const U=.88+.12*A+.08*L-(1-f)*.06,k=(d*256+p)*4;r.data[k]=gt.clamp(252*U,0,255),r.data[k+1]=gt.clamp(248*U,0,255),r.data[k+2]=gt.clamp(240*U,0,255),r.data[k+3]=255;const W=Math.round(w*255);a.data[k]=W,a.data[k+1]=W,a.data[k+2]=W,a.data[k+3]=255}}n.putImageData(r,0,0),o.putImageData(a,0,0);const l=new pe(e);l.colorSpace=Ue,l.anisotropy=8;const h=new pe(i);h.colorSpace=mn;const u=rn(c,256,512,2.4);return u.wrapS=Rn,u.wrapT=Rn,{map:l,alphaMap:h,normalMap:u}}function Mg(){const[e,n]=me(256,256),[i,o]=me(256,256),r=n.createImageData(256,256),a=o.createImageData(256,256),c=new Float32Array(256*256);for(let l=0;l<256;l++)for(let h=0;h<256;h++){const u=h/256,d=l/256,f=(u*12+Math.floor(d*20)*.5)%1,g=d*20%1,M=Math.hypot((f-.5)*1.4,(g-.5)*1.6),m=gt.smoothstep(.68,.35,M),p=Se(u*20,d*20,3),x=m*.78+p*.22;c[l*256+h]=x;const v=(l*256+h)*4;r.data[v]=gt.clamp(228+x*22,0,255),r.data[v+1]=gt.clamp(124+x*32,0,255),r.data[v+2]=gt.clamp(42+x*18,0,255),r.data[v+3]=255;const _=gt.clamp((.46+(1-m)*.32)*255,90,230);a.data[v]=_,a.data[v+1]=_,a.data[v+2]=_,a.data[v+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),2,3,!0),normalMap:rn(c,256,256,2.5),roughnessMap:Ce(new pe(i),2,3,!1)}}function wg(){const[e,n]=me(256,256),[i,o]=me(256,256),r=n.createImageData(256,256),a=o.createImageData(256,256),c=new Float32Array(256*256);for(let l=0;l<256;l++)for(let h=0;h<256;h++){const u=h/256,d=l/256,f=.5+.25*Math.sin((u+d)*140)+.25*Math.sin((u-d)*140);c[l*256+h]=f;const g=Math.floor(d*10)%2===0,M=u<.08||u>.92,m=(l*256+h)*4;M?(r.data[m]=214,r.data[m+1]=172,r.data[m+2]=88):g?(r.data[m]=204+f*18,r.data[m+1]=52+f*14,r.data[m+2]=44+f*12):(r.data[m]=242+f*10,r.data[m+1]=234+f*10,r.data[m+2]=218+f*10),r.data[m+3]=255;const p=gt.clamp((.58+(1-f)*.22)*255,110,230);a.data[m]=p,a.data[m+1]=p,a.data[m+2]=p,a.data[m+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),1,2.5,!0),normalMap:rn(c,256,256,1.5),roughnessMap:Ce(new pe(i),1,2.5,!1)}}function yg(){const[e,n]=me(256,256),[i,o]=me(256,256),r=n.createImageData(256,256),a=o.createImageData(256,256),c=new Float32Array(256*256);for(let l=0;l<256;l++)for(let h=0;h<256;h++){const u=h/256,d=l/256,f=Se(u*4,d*85,3);c[l*256+h]=f;const g=(l*256+h)*4,M=225+(f-.5)*32;r.data[g]=M,r.data[g+1]=M,r.data[g+2]=M,r.data[g+3]=255;const m=gt.clamp((.22+f*.24)*255,35,130);a.data[g]=m,a.data[g+1]=m,a.data[g+2]=m,a.data[g+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),2,2,!0),normalMap:rn(c,256,256,.9),roughnessMap:Ce(new pe(i),2,2,!1)}}function Sg(){const[e,n]=me(512,512),[i,o]=me(512,512),r=n.createImageData(512,512),a=o.createImageData(512,512),c=new Float32Array(512*512);for(let l=0;l<512;l++)for(let h=0;h<512;h++){const u=h/512,d=l/512,f=Se(u*4,d*4,3),g=.5+.5*Math.sin((u*10+d*6+f*2.2)*Math.PI*2),M=Se(u*48,d*48,3),m=g*.65+M*.35;c[l*512+h]=m;const p=(l*512+h)*4;r.data[p]=gt.clamp(212+m*28,0,255),r.data[p+1]=gt.clamp(192+m*24,0,255),r.data[p+2]=gt.clamp(152+m*18,0,255),r.data[p+3]=255;const x=gt.clamp((.78+(1-M)*.16)*255,160,245);a.data[p]=x,a.data[p+1]=x,a.data[p+2]=x,a.data[p+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{map:Ce(new pe(e),3,3,!0),normalMap:rn(c,512,512,2),roughnessMap:Ce(new pe(i),3,3,!1)}}function bg(){const e=new Float32Array(16384);for(let n=0;n<128;n++)for(let i=0;i<128;i++)e[n*128+i]=Se(i/128*16,n/128*16,3);return rn(e,128,128,.35)}function Eg(){const[t,e]=me(512,512),n=512/2,i=512/2;e.fillStyle="#f8f4ec",e.fillRect(0,0,512,512);const o=e.createRadialGradient(n,i,512*.08,n,i,512*.29);o.addColorStop(0,"#090707"),o.addColorStop(.56,"#0b0807"),o.addColorStop(.6,"#f2b144"),o.addColorStop(.82,"#c46c1c"),o.addColorStop(.95,"#3b210e"),o.addColorStop(1,"#1e120a"),e.beginPath(),e.arc(n,i,512*.29,0,Math.PI*2),e.fillStyle=o,e.fill();for(let a=0;a<84;a++){const c=a/84*Math.PI*2;e.strokeStyle=a%2===0?"rgba(255, 232, 168, 0.36)":"rgba(72, 34, 10, 0.25)",e.lineWidth=2,e.beginPath(),e.moveTo(n+Math.cos(c)*512*.16,i+Math.sin(c)*512*.16),e.lineTo(n+Math.cos(c)*512*.275,i+Math.sin(c)*512*.275),e.stroke()}e.beginPath(),e.arc(n,i,512*.165,0,Math.PI*2),e.fillStyle="#070606",e.fill(),e.beginPath(),e.arc(n-512*.068,i-512*.072,512*.052,0,Math.PI*2),e.fillStyle="rgba(255, 254, 248, 0.98)",e.fill(),e.beginPath(),e.arc(n+512*.065,i+512*.058,512*.024,0,Math.PI*2),e.fillStyle="rgba(255, 234, 195, 0.78)",e.fill();const r=new pe(t);return r.colorSpace=Ue,r.anisotropy=8,r}function ir(s,t,e,n,i){const[o,r]=me(512,256);r.fillStyle=e,r.fillRect(0,0,512,256);for(let c=0;c<650;c++){const l=Math.random()*512,h=Math.random()*256;r.fillStyle=c%2===0?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.07)",r.fillRect(l,h,3+Math.random()*14,1+Math.random()*2)}r.strokeStyle=i,r.lineWidth=8,r.strokeRect(18,18,476,220),r.lineWidth=2,r.strokeRect(28,28,456,200),r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.font='700 52px Georgia, "Times New Roman", serif',r.fillText(s,256,108),r.font="600 24px -apple-system, BlinkMacSystemFont, sans-serif",r.fillStyle=i,r.fillText(t,256,174);const a=new pe(o);return a.colorSpace=Ue,a.anisotropy=8,a}function Tg(){const[s,t]=me(512,512),e=8,n=512/e;for(let o=0;o<e;o++)t.fillStyle=o%2===0?"#235c75":"#f4ead8",t.fillRect(o*n,0,n,512);for(let o=0;o<512;o+=3)t.fillStyle="rgba(0,0,0,0.035)",t.fillRect(0,o,512,1);const i=new pe(s);return i.colorSpace=Ue,i.wrapS=Nn,i.wrapT=Nn,i.anisotropy=8,i}function Ag(){return{wood:fg(),cobble:pg(),leather:mg(),tire:gg(),wicker:_g(),featherBody:vg(),featherCard:xg(),birdScales:Mg(),scarf:wg(),brushedMetal:yg(),sand:Sg(),enamelNormal:bg(),pierSignMap:ir("PIER 8","HARBOR BOARDWALK · 8M","#1e3545","#f7eedf","#d9a455"),crateSignMap:ir("PELICAN","EXPRESS · FRESH FISH","#c89e69","#2b1c12","#7a3320"),chalkboardMap:ir("FRESH CATCH","SARDINES · 2 COINS","#1f2529","#f3efe4","#e3b366"),eyeIrisMap:Eg(),awiningStripeMap:Tg()}}const Vc={golden:{sunDir:new b(6.8,3.2,5.2).normalize(),sunColor:new st("#ffbe78"),sunIntensity:3.45,hemiSky:new st("#8bb6e6"),hemiGround:new st("#b07c52"),hemiIntensity:1.05,rimColor:new st("#ff964f"),rimIntensity:1.25,skyTop:new st("#21456e"),skyHorizon:new st("#f4a66a"),skyGlow:new st("#ffe0a3"),fogColor:new st("#d79d76"),fogDensity:.015,exposure:1.08,lampFactor:.22,waterDeep:new st("#0c4f63"),waterShallow:new st("#3db0a8")},morning:{sunDir:new b(-5.8,5.6,5).normalize(),sunColor:new st("#fff2dc"),sunIntensity:3.1,hemiSky:new st("#b8daf5"),hemiGround:new st("#9fa296"),hemiIntensity:1.25,rimColor:new st("#cde7ff"),rimIntensity:.9,skyTop:new st("#4a83b8"),skyHorizon:new st("#d8e8f2"),skyGlow:new st("#fff7e2"),fogColor:new st("#c8dce8"),fogDensity:.02,exposure:1.05,lampFactor:0,waterDeep:new st("#14627c"),waterShallow:new st("#4fc7be")},twilight:{sunDir:new b(5.5,1.8,-5.8).normalize(),sunColor:new st("#7ca3e8"),sunIntensity:1.25,hemiSky:new st("#273e6e"),hemiGround:new st("#1d2433"),hemiIntensity:.72,rimColor:new st("#5a89d6"),rimIntensity:.95,skyTop:new st("#081022"),skyHorizon:new st("#263a62"),skyGlow:new st("#536399"),fogColor:new st("#162138"),fogDensity:.019,exposure:1.12,lampFactor:1,waterDeep:new st("#061a2c"),waterShallow:new st("#134d63")}},Cg=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Pg=`
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uGlowColor;
  uniform vec3 uSunDir;
  uniform float uNightFactor;
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    // 消除硬海平线切痕：地平线上下用大气散射平滑过渡，营造电影画卷柔焦景深感
    float horizonBand = exp(-pow((dir.y - 0.02) * 5.2, 2.0));
    vec3 deepSeaMist = mix(uTopColor * 0.42, uHorizonColor * 0.68, 0.45);
    vec3 skyGrad = mix(uHorizonColor, uTopColor, pow(clamp(dir.y, 0.0, 1.0), 0.58));
    vec3 col = mix(deepSeaMist, skyGrad, smoothstep(-0.22, 0.08, dir.y));
    col = mix(col, uHorizonColor * 1.06, horizonBand * 0.42);

    // 太阳大气米氏散射光晕 + 柔和日盘
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float sunHalo = pow(sunDot, 10.0) * 0.52 + pow(sunDot, 95.0) * 0.95;
    float sunDisk = smoothstep(0.9978, 0.9993, sunDot) * (1.0 - uNightFactor * 0.55);
    col += uGlowColor * (sunHalo * (1.0 - uNightFactor * 0.5) + sunDisk * 2.2);

    // 柔和远景海面波光反照（平滑渐变过渡，完全无硬水平线切痕！）
    float seaRefl = pow(max(dot(normalize(vec3(dir.x, 0.0, dir.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 12.0);
    float belowFade = smoothstep(-0.45, -0.05, dir.y) * smoothstep(0.10, -0.06, dir.y);
    col += uGlowColor * seaRefl * belowFade * (0.24 - uNightFactor * 0.15);

    // 轻柔电影感高空卷云
    if (dir.y > 0.02) {
      vec2 cloudUV = dir.xz / (dir.y + 0.24) * 1.25 + vec2(uTime * 0.008, -uTime * 0.004);
      float c = fbm(cloudUV);
      float cloudMask = smoothstep(0.46, 0.78, c) * smoothstep(0.02, 0.22, dir.y) * smoothstep(0.92, 0.35, dir.y);
      vec3 cloudLit = mix(uHorizonColor * 1.12, uGlowColor * 1.28, pow(sunDot, 3.0));
      col = mix(col, cloudLit, cloudMask * (0.52 - uNightFactor * 0.24));
    }

    // 蓝调夜景柔和星点
    if (uNightFactor > 0.2 && dir.y > 0.08) {
      vec2 starGrid = floor(dir.xz / (dir.y + 0.15) * 140.0);
      float s = hash(starGrid);
      if (s > 0.995) {
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + s * 60.0);
        col += vec3(0.85, 0.92, 1.0) * uNightFactor * twinkle * smoothstep(0.08, 0.35, dir.y) * 1.1;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;class Rg{sunLight;rimLight;hemiLight;skyMesh;dustParticles;currentMood="golden";renderer;scene;pmrem;envRenderTarget=null;skyMaterial;dustMaterial;constructor(t,e,n=!1){this.scene=t,this.renderer=e,this.pmrem=new qr(e),this.pmrem.compileEquirectangularShader(),this.sunLight=new uc(16760440,3.45),this.sunLight.castShadow=!0;const i=n?1024:2048;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=1,this.sunLight.shadow.camera.far=26,this.sunLight.shadow.camera.left=-5.6,this.sunLight.shadow.camera.right=5.6,this.sunLight.shadow.camera.top=5.6,this.sunLight.shadow.camera.bottom=-5.6,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.018,t.add(this.sunLight),t.add(this.sunLight.target),this.rimLight=new uc(16750159,1.25),this.rimLight.position.set(-6.5,4.2,-5.5),t.add(this.rimLight),this.hemiLight=new Qu(9156326,11566162,1.05),t.add(this.hemiLight),this.skyMaterial=new Ae({vertexShader:Cg,fragmentShader:Pg,side:Xe,depthWrite:!1,uniforms:{uTopColor:{value:new st},uHorizonColor:{value:new st},uGlowColor:{value:new st},uSunDir:{value:new b(1,.4,1).normalize()},uNightFactor:{value:0},uTime:{value:0}}}),this.skyMesh=new I(new $t(75,40,24),this.skyMaterial),t.add(this.skyMesh);const o=260,r=new Float32Array(o*3),a=new Float32Array(o),c=new Float32Array(o);for(let h=0;h<o;h++)r[h*3]=(Math.random()-.5)*7.6,r[h*3+1]=.25+Math.random()*3.6,r[h*3+2]=(Math.random()-.5)*7.6,a[h]=Math.random()*Math.PI*2,c[h]=.6+Math.random()*1.4;const l=new ve;l.setAttribute("position",new ye(r,3)),l.setAttribute("aPhase",new ye(a,1)),l.setAttribute("aSize",new ye(c,1)),this.dustMaterial=new Ae({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{uTime:{value:0},uColor:{value:new st("#ffe0aa")},uOpacity:{value:.45}},vertexShader:`
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.35 + aPhase) * 0.22;
          p.y += cos(uTime * 0.28 + aPhase * 1.3) * 0.14;
          p.z += cos(uTime * 0.31 + aPhase * 0.7) * 0.22;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * (28.0 / max(-mv.z, 1.0));
          vAlpha = 0.45 + 0.55 * sin(uTime * 1.6 + aPhase * 3.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float soft = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(uColor, soft * vAlpha * uOpacity);
        }
      `}),this.dustParticles=new yl(l,this.dustMaterial),t.add(this.dustParticles),this.applyMood("golden")}applyMood(t){this.currentMood=t;const e=Vc[t];return this.sunLight.position.copy(e.sunDir).multiplyScalar(11.5),this.sunLight.color.copy(e.sunColor),this.sunLight.intensity=e.sunIntensity,this.rimLight.position.copy(e.sunDir).multiplyScalar(-9.5),this.rimLight.position.y=4.2,this.rimLight.color.copy(e.rimColor),this.rimLight.intensity=e.rimIntensity,this.hemiLight.color.copy(e.hemiSky),this.hemiLight.groundColor.copy(e.hemiGround),this.hemiLight.intensity=e.hemiIntensity,this.skyMaterial.uniforms.uTopColor.value.copy(e.skyTop),this.skyMaterial.uniforms.uHorizonColor.value.copy(e.skyHorizon),this.skyMaterial.uniforms.uGlowColor.value.copy(e.skyGlow),this.skyMaterial.uniforms.uSunDir.value.copy(e.sunDir),this.skyMaterial.uniforms.uNightFactor.value=t==="twilight"?1:0,this.scene.fog=new ca(e.fogColor.getHex(),e.fogDensity),this.renderer.toneMappingExposure=e.exposure,this.dustMaterial.uniforms.uColor.value.set(t==="twilight"?"#ffd782":t==="morning"?"#ffffff":"#ffe2ad"),this.dustMaterial.uniforms.uOpacity.value=t==="twilight"?.55:.36,this.bakePMREMEnvironment(),e}getMoodConfig(){return Vc[this.currentMood]}bakePMREMEnvironment(){const t=new Ml,e=new I(new $t(20,24,16),this.skyMaterial);t.add(e);const n=new I(new on(8,8),new vs({color:this.sunLight.color,side:we}));n.position.copy(this.sunLight.position).normalize().multiplyScalar(14),n.lookAt(0,0,0),t.add(n),this.envRenderTarget&&this.envRenderTarget.dispose(),this.envRenderTarget=this.pmrem.fromScene(t,.035),this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=this.currentMood==="twilight"?.72:1.05}update(t){this.skyMaterial.uniforms.uTime.value=t,this.dustMaterial.uniforms.uTime.value=t}}const ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Xi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Lg=new va(-1,1,1,-1,0,1);class Dg extends ve{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const Ig=new Dg;class wa{constructor(t){this._mesh=new I(Ig,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Lg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kl extends Xi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new wa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hc extends Xi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class Ug extends Xi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ng{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new H);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kl(ao),this.copyPass.material.blending=Dn,this.clock=new od}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hc!==void 0&&(r instanceof Hc?n=!0:r instanceof Ug&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Fg extends Xi{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new st}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Og={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Gi extends Xi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new H(t.x,t.y):new H(256,256),this.clearColor=new st(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(o,r,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new sn(o,r,{type:vn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new sn(o,r,{type:vn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=Og;this.highPassUniforms=fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new H(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fs.clone(ao.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,blending:Ii,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new st,this._oldClearAlpha=1,this._basic=new vs,this._fsQuad=new wa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new H(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Gi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Gi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Gi.BlurDirectionX=new H(1,0);Gi.BlurDirectionY=new H(0,1);const Js={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Bg extends Xi{constructor(){super(),this.uniforms=fs.clone(Js.uniforms),this.material=new Ku({name:Js.name,uniforms:this.uniforms,vertexShader:Js.vertexShader,fragmentShader:Js.fragmentShader}),this._fsQuad=new wa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Kc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const zg={uniforms:{tDiffuse:{value:null},uVignette:{value:.28},uSaturation:{value:1.07},uWarmth:{value:.04},uShadowTint:{value:new st("#0c2233")},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uSaturation;
    uniform float uWarmth;
    uniform vec3 uShadowTint;
    uniform float uTime;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);

      // 极细腻镜头边缘色差（仅最外缘可见一丝光学通透感）
      vec2 caOffset = centered * dist * 0.0022;
      float r = texture2D(tDiffuse, vUv + caOffset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - caOffset).b;
      vec3 col = vec3(r, g, b);

      // 暗部冷海蓝 + 高光暖金微调
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col + uShadowTint * 0.14, (1.0 - smoothstep(0.0, 0.35, luma)) * 0.45);
      col += vec3(uWarmth, uWarmth * 0.45, -uWarmth * 0.35) * smoothstep(0.45, 1.0, luma);

      // 电影饱和度微调
      vec3 gray = vec3(dot(col, vec3(0.299, 0.587, 0.114)));
      col = mix(gray, col, uSaturation);

      // 胶片柔暗角
      float vig = smoothstep(0.88, 0.26, dist);
      col *= mix(1.0 - uVignette, 1.0, vig);

      // 极轻胶片细颗粒防止色带
      float grain = (rand(vUv * 800.0 + fract(uTime)) - 0.5) * 0.012;
      col += grain;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `};class kg{composer;bloomPass;gradePass;constructor(t,e,n,i,o,r=!1){const a=new sn(i,o,{type:r?xn:vn,samples:r?2:4});this.composer=new Ng(t,a),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,r?1.5:2)),this.composer.setSize(i,o);const c=new Fg(e,n);this.composer.addPass(c),this.bloomPass=new Gi(new H(i,o),.24,.55,.92),this.composer.addPass(this.bloomPass),this.gradePass=new kl(zg),this.composer.addPass(this.gradePass);const l=new Bg;this.composer.addPass(l)}setMood(t){t==="twilight"?(this.bloomPass.strength=.44,this.bloomPass.threshold=.78,this.gradePass.uniforms.uWarmth.value=.015,this.gradePass.uniforms.uVignette.value=.34):t==="morning"?(this.bloomPass.strength=.16,this.bloomPass.threshold=.95,this.gradePass.uniforms.uWarmth.value=.01,this.gradePass.uniforms.uVignette.value=.2):(this.bloomPass.strength=.24,this.bloomPass.threshold=.9,this.gradePass.uniforms.uWarmth.value=.045,this.gradePass.uniforms.uVignette.value=.27)}resize(t,e){this.composer.setSize(t,e),this.bloomPass.setSize(t,e)}render(t){this.gradePass.uniforms.uTime.value=t,this.composer.render()}}const Te={size:8,half:4,waterLevel:-.22,baseBottom:-.76,plazaY:.045},Ot={wheelRadius:.34,tireTubeRadius:.036,wheelbase:1.14,rearAxleZ:-.57,frontAxleZ:.57,bbY:.31,bbZ:-.1,crankLength:.165,pedalLateralX:.168,saddlePos:new b(0,.87,-.27),headTubeBottom:new b(0,.65,.455),headTubeTop:new b(0,.84,.39),stemTop:new b(0,1.05,.325),chainringRadius:.098,cogRadius:.042,gearRatio:44/18},fo=24,Gg=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vWaveH;

  float waveHeight(vec2 p, float t) {
    float w = 0.0;
    w += sin(dot(p, vec2(1.9, 1.3)) + t * 1.85) * 0.018;
    w += sin(dot(p, vec2(-1.4, 2.4)) + t * 2.25) * 0.013;
    w += cos(dot(p, vec2(3.2, -2.1)) + t * 2.9) * 0.007;
    w += sin(dot(p, vec2(5.1, 4.3)) - t * 3.5) * 0.004;
    return w;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec4 wp0 = modelMatrix * vec4(pos, 1.0);
    float h = waveHeight(wp0.xz, uTime);
    pos.y += h;
    vWaveH = h;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Vg=`
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uLampPos;
  uniform float uLampStrength;
  uniform vec2 uPilings[${fo}];
  uniform int uPilingCount;

  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vWaveH;

  // 与 CPU getCoastSignedDistance 完全一致的海岸线有向距离（<0 在海里）
  float coastSD(vec2 p) {
    vec2 d = p - vec2(3.65, 3.35);
    float r = length(d);
    float angle = atan(d.y, d.x);
    float wave = 0.22 * sin(angle * 3.0 + 0.5) + 0.10 * cos(angle * 5.0 - 0.8);
    return r - (3.22 + wave);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // 解析高频水面微涟漪法线
  vec3 computeWaterNormal(vec2 p, float t) {
    float eps = 0.04;
    float h0 =
      sin(dot(p, vec2(2.4, 1.8)) + t * 2.1) * 0.020 +
      sin(dot(p, vec2(-2.2, 3.1)) + t * 2.6) * 0.014 +
      noise(p * 3.8 + vec2(t * 0.45, -t * 0.35)) * 0.022 +
      noise(p * 8.5 + vec2(-t * 0.7, t * 0.55)) * 0.010;
    float hx =
      sin(dot(p + vec2(eps, 0.0), vec2(2.4, 1.8)) + t * 2.1) * 0.020 +
      sin(dot(p + vec2(eps, 0.0), vec2(-2.2, 3.1)) + t * 2.6) * 0.014 +
      noise((p + vec2(eps, 0.0)) * 3.8 + vec2(t * 0.45, -t * 0.35)) * 0.022 +
      noise((p + vec2(eps, 0.0)) * 8.5 + vec2(-t * 0.7, t * 0.55)) * 0.010;
    float hz =
      sin(dot(p + vec2(0.0, eps), vec2(2.4, 1.8)) + t * 2.1) * 0.020 +
      sin(dot(p + vec2(0.0, eps), vec2(-2.2, 3.1)) + t * 2.6) * 0.014 +
      noise((p + vec2(0.0, eps)) * 3.8 + vec2(t * 0.45, -t * 0.35)) * 0.022 +
      noise((p + vec2(0.0, eps)) * 8.5 + vec2(-t * 0.7, t * 0.55)) * 0.010;

    vec3 n = normalize(vec3(-(hx - h0) / eps, 1.0, -(hz - h0) / eps));
    return n;
  }

  // 优雅浅海焦散网纹
  float caustics(vec2 p, float t) {
    vec2 a = p * 3.2 + vec2(t * 0.35, -t * 0.25);
    vec2 b = p * 4.4 - vec2(t * 0.28, t * 0.42);
    float c1 = abs(sin(a.x + sin(a.y * 1.4)) * cos(a.y + cos(a.x * 1.2)));
    float c2 = abs(sin(b.x - cos(b.y * 1.3)) * cos(b.y + sin(b.x * 1.5)));
    return pow(clamp(1.0 - min(c1, c2), 0.0, 1.0), 5.0);
  }

  void main() {
    vec2 p = vWorldPos.xz;
    // 严格裁切在 8m × 8m 底座与海岸线水域内
    if (abs(p.x) > 3.98 || abs(p.y) > 3.98) discard;
    float sd = coastSD(p);
    if (sd > 0.12) discard;

    float depth = clamp(-sd * 0.48, 0.0, 1.0);
    vec3 N = computeWaterNormal(p, uTime);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // 菲涅尔反射系数（Schlick 近似）
    float NdotV = max(dot(N, V), 0.0);
    float fresnel = 0.03 + 0.97 * pow(1.0 - NdotV, 4.2);

    // 比尔-朗伯深浅水色过渡 + 水下柔和焦散光斑
    vec3 waterBody = mix(uShallowColor, uDeepColor, pow(depth, 0.78));
    float caust = caustics(p, uTime) * (1.0 - depth * 0.45);
    waterBody += uSunColor * caust * 0.22;

    // 漫反射天光反射
    vec3 R = reflect(-V, N);
    float skyGrad = smoothstep(-0.1, 0.6, R.y);
    vec3 envRefl = mix(uSunColor * 0.55, uSkyColor * 1.1, skyGrad);

    vec3 col = mix(waterBody, envRefl, clamp(fresnel * 0.85, 0.08, 0.92));

    // 电影级太阳镜面碎金高光（双层 Blinn-Phong：锐利耀斑 + 柔和波光带）
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float glintSharp = pow(NdotH, 320.0) * 3.8;
    float glintBroad = pow(NdotH, 36.0) * 0.32;
    col += uSunColor * (glintSharp + glintBroad);

    // 夜景路灯暖光倒影在水波上摇曳
    if (uLampStrength > 0.05) {
      vec3 toLamp = uLampPos - vWorldPos;
      float lampDist = length(toLamp);
      vec3 LL = toLamp / max(lampDist, 0.001);
      vec3 HL = normalize(LL + V);
      float lampSpec = pow(max(dot(N, HL), 0.0), 48.0) / (1.0 + lampDist * lampDist * 0.16);
      col += vec3(1.0, 0.68, 0.30) * lampSpec * uLampStrength * 2.2;
    }

    // 海岸动态白色拍浪泡沫
    float foamNoise = noise(p * 7.5 + vec2(uTime * 0.5, -uTime * 0.4));
    float shoreWave = sin(sd * 22.0 + uTime * 2.8 + foamNoise * 3.2);
    float shoreFoam = smoothstep(-0.32, 0.04, sd) * (0.55 + 0.45 * shoreWave) * smoothstep(0.25, 0.68, foamNoise);

    // 木栈道泡水木桩周围一圈圈微泡沫
    float pilingFoam = 0.0;
    for (int i = 0; i < ${fo}; i++) {
      if (i >= uPilingCount) break;
      float d = length(p - uPilings[i]);
      float ring = smoothstep(0.32, 0.11, d) * (0.55 + 0.45 * sin(d * 30.0 - uTime * 3.4));
      pilingFoam = max(pilingFoam, ring * smoothstep(0.22, 0.65, foamNoise));
    }

    float totalFoam = clamp(shoreFoam + pilingFoam * 0.85, 0.0, 1.0);
    vec3 foamColor = mix(vec3(0.82, 0.90, 0.94), vec3(1.0, 0.96, 0.90), clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0));
    col = mix(col, foamColor, totalFoam * 0.82);

    // 浅岸处高度透明可见海底鹅卵石与海星，深处渐增浑厚感
    float alpha = mix(0.46, 0.89, pow(depth, 0.55));
    alpha = clamp(alpha + totalFoam * 0.42 + fresnel * 0.25, 0.0, 0.97);
    alpha *= smoothstep(0.11, -0.02, sd);

    gl_FragColor = vec4(col, alpha);
  }
`;class Hg{group=new At;material;sideWallMat;constructor(t){const e=[];for(let l=0;l<fo;l++)e.push(t[l]?t[l].clone():new H(99,99));this.material=new Ae({vertexShader:Gg,fragmentShader:Vg,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uSunDir:{value:new b(.6,.35,.5).normalize()},uSunColor:{value:new st("#ffbe78")},uSkyColor:{value:new st("#8bb6e6")},uShallowColor:{value:new st("#3db0a8")},uDeepColor:{value:new st("#0c4f63")},uLampPos:{value:new b(-.35,2.75,-.25)},uLampStrength:{value:.2},uPilings:{value:e},uPilingCount:{value:Math.min(t.length,fo)}}});const n=new on(Te.size-.04,Te.size-.04,120,120);n.rotateX(-Math.PI/2);const i=new I(n,this.material);i.position.y=Te.waterLevel,i.renderOrder=2,this.group.add(i),this.sideWallMat=new He({color:new st("#197a87"),roughness:.08,metalness:0,transparent:!0,opacity:.62,clearcoat:1,clearcoatRoughness:.05,side:we,depthWrite:!1});const o=Te.waterLevel-(Te.baseBottom+.14),r=Te.waterLevel-o/2,a=new I(new on(3.84,o),this.sideWallMat);a.rotation.y=Math.PI/2,a.position.set(3.99,r,2.07),a.renderOrder=3,this.group.add(a);const c=new I(new on(3.54,o),this.sideWallMat);c.position.set(2.22,r,3.99),c.renderOrder=3,this.group.add(c)}syncLighting(t,e,n,i,o,r){this.material.uniforms.uSunDir.value.copy(t),this.material.uniforms.uSunColor.value.copy(e),this.material.uniforms.uSkyColor.value.copy(n),this.material.uniforms.uShallowColor.value.copy(i),this.material.uniforms.uDeepColor.value.copy(o),this.material.uniforms.uLampStrength.value=r,this.sideWallMat.color.copy(i).lerp(o,.55)}sampleWaveHeight(t,e,n){let i=0;return i+=Math.sin(t*1.9+e*1.3+n*1.85)*.018,i+=Math.sin(-t*1.4+e*2.4+n*2.25)*.013,i+=Math.cos(t*3.2-e*2.1+n*2.9)*.007,Te.waterLevel+i}update(t){this.material.uniforms.uTime.value=t}}class Wg{group=new At;water;benchPerchPos=new b(.55,.535,-.58);lampLights=[];lampGlassMats=[];lampHaloMeshes=[];weatherVane;floatingSkiff;floatingBuoy;awningMesh;grassUniforms={uTime:{value:0}};pilingCoords=[];constructor(t,e){const n=Bl(20260416);this.buildDioramaPlinth(t),this.buildTerrainAndSeabed(t,e,n),this.buildSeawallBorder(t),this.buildTimberBoardwalk(t,e,n),this.buildCentralPlaza(t,n),this.buildFishMarketStall(t,n),this.buildNorthEastDock(t),this.buildSouthWestDunesAndGrass(t,e,n),this.buildMarineProps(t,n),this.water=new Hg(this.pilingCoords),this.group.add(this.water.group)}buildDioramaPlinth(t){const e=Te.half,n=Te.baseBottom,i=new yt({color:"#2b2019",map:t.wood.map,normalMap:t.wood.normalMap,roughness:.62,metalness:.08}),o=new yt({color:"#cfa052",roughness:.28,metalness:.88,roughnessMap:t.brushedMetal.roughnessMap}),r=new I(new Ut(Te.size+.06,.14,Te.size+.06),i);r.position.y=n+.07,r.receiveShadow=!0,this.group.add(r);const a=new Ut(Te.size+.09,.028,.025),c=new Ut(.025,.028,Te.size+.09),l=n+.145;for(const x of[-1,1]){const v=new I(a,o);v.position.set(0,l,x*(e+.03)),this.group.add(v);const _=new I(c,o);_.position.set(x*(e+.03),l,0),this.group.add(_)}const h=new yt({color:"#5a5248",map:t.cobble.map,normalMap:t.cobble.normalMap,roughness:.88}),u=-n-.14,d=n+.14+u/2,f=new I(new Ut(Te.size,u,.08),h);f.position.set(0,d,-e+.02),this.group.add(f);const g=new I(new Ut(.08,u,Te.size),h);g.position.set(-e+.02,d,0),this.group.add(g);const M=new I(new Ut(.08,u,4.18),h);M.position.set(e-.02,d,-1.91),this.group.add(M);const m=new I(new Ut(4.48,u,.08),h);m.position.set(-1.76,d,e-.02),this.group.add(m);const p=new Ut(.06,-n+.02,.06);for(const x of[-1,1])for(const v of[-1,1]){const _=new I(p,o);_.position.set(x*(e+.015),n/2,v*(e+.015)),this.group.add(_)}}buildTerrainAndSeabed(t,e,n){const o=new on(Te.size-.02,Te.size-.02,112,112);o.rotateX(-Math.PI/2);const r=o.attributes.position,a=new Float32Array(r.count*3),c=new st("#cfc6b8"),l=new st("#b6b2aa"),h=new st("#c8ae82"),u=new st("#668d84"),d=new st("#8a986c"),f=new st;for(let C=0;C<r.count;C++){const T=r.getX(C),y=r.getZ(C),w=Pn(T,y),L=e.distanceToTrack(T,y),N=Se(T*.9+5.2,y*.9-3.1,3);let U=0;if(w>=.05){if(U=0,L>.85&&T<-1.5&&y>1.5){const W=gt.smoothstep(L,.85,2.2)*.16*(.6+.4*N);U+=W}const k=1-gt.smoothstep(L,.58,.82);f.copy(c).lerp(l,k*.72),L>.95&&T<-1.2&&y>1.2&&f.lerp(d,gt.smoothstep(L,.95,1.9)*.55)}else{U=er(T,y);const k=gt.clamp((-U-.08)/.56,0,1);f.copy(h).lerp(u,k)}r.setY(C,U),a[C*3]=f.r,a[C*3+1]=f.g,a[C*3+2]=f.b}o.setAttribute("color",new ye(a,3)),o.computeVertexNormals();const g=new yt({vertexColors:!0,map:t.cobble.map,normalMap:t.cobble.normalMap,normalScale:new H(.85,.85),roughnessMap:t.cobble.roughnessMap,roughness:.86,metalness:.02}),M=new I(o,g);M.receiveShadow=!0,this.group.add(M);const m=new Ut(.11,.028,.2),p=new yt({color:"#8f8679",map:t.cobble.map,normalMap:t.cobble.normalMap,roughness:.86}),x=[],v=[],_=new oe,E=96;for(let C=0;C<E;C++){if(C%2===1)continue;const T=e.sampleAtDistance(C/E*e.totalLength);if(Pn(T.position.x,T.position.z)<.35)continue;const y=new b(-T.tangent.z,0,T.tangent.x).normalize();for(const w of[-.74,.74]){const L=T.position.x+y.x*w,N=T.position.z+y.z*w;if(Math.abs(L)>3.85||Math.abs(N)>3.85||Pn(L,N)<.16)continue;_.position.set(L,.01+(n()-.5)*.004,N),_.rotation.set(0,Math.atan2(T.tangent.x,T.tangent.z),(n()-.5)*.04),_.scale.set(.88+n()*.22,1,.85+n()*.24),_.updateMatrix(),x.push(_.matrix.clone());const U=.84+n()*.24;v.push(new st(U,U*.97,U*.92))}}const A=new fn(m,p,x.length);x.forEach((C,T)=>{A.setMatrixAt(T,C),A.setColorAt(T,v[T])}),A.receiveShadow=!0,A.castShadow=!0,this.group.add(A)}buildSeawallBorder(t){const e=new Ut(.28,.22,.22),n=new yt({color:"#a89f92",map:t.cobble.map,normalMap:t.cobble.normalMap,roughness:.82}),i=[],o=new oe;for(let a=Math.PI*.94;a<=Math.PI*1.56;a+=.068){const l=3.22+(.22*Math.sin(a*3+.5)+.1*Math.cos(a*5-.8))+.12,h=3.65+Math.cos(a)*l,u=3.35+Math.sin(a)*l;Math.abs(h)>3.92||Math.abs(u)>3.92||(o.position.set(h,-.08,u),o.rotation.set(0,-a+Math.PI/2,0),o.scale.set(1,1,1),o.updateMatrix(),i.push(o.matrix.clone()))}const r=new fn(e,n,i.length);i.forEach((a,c)=>r.setMatrixAt(c,a)),r.castShadow=!0,r.receiveShadow=!0,this.group.add(r)}buildTimberBoardwalk(t,e,n){const i=new yt({map:t.wood.map,normalMap:t.wood.normalMap,normalScale:new H(1.1,1.1),roughnessMap:t.wood.roughnessMap,roughness:.82}),o=new yt({color:"#6b503b",map:t.wood.map,normalMap:t.wood.normalMap,roughness:.9}),r=new yt({color:"#2c2b2a",roughness:.5,metalness:.82}),a=new Ut(1.52,.048,.165),c=new Gt(.011,.011,.012,6),l=[],h=[],u=[],d=[],f=new oe,g=128;for(let m=0;m<g;m++){const p=m/g*e.totalLength,x=e.sampleAtDistance(p),v=Pn(x.position.x,x.position.z);if(v>.42)continue;const _=Math.atan2(x.tangent.x,x.tangent.z),E=new b(-x.tangent.z,0,x.tangent.x).normalize();f.position.set(x.position.x,x.position.y-.022+(n()-.5)*.004,x.position.z),f.rotation.set((n()-.5)*.008,_,(n()-.5)*.012),f.scale.set(.97+n()*.06,1,.94+n()*.08),f.updateMatrix(),l.push(f.matrix.clone());const A=.86+n()*.24;h.push(new st(A,A*.97,A*.93));for(const w of[-.62,.62])f.position.set(x.position.x+E.x*w,x.position.y+.003,x.position.z+E.z*w),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),u.push(f.matrix.clone());const C=new b(x.position.x,0,x.position.z).normalize(),y=E.dot(C)>=0?E.clone():E.clone().negate();if(m%5===0&&v<.14){const w=new b(x.position.x-y.x*.68,0,x.position.z-y.z*.68),L=new b(x.position.x+y.x*.74,0,x.position.z+y.z*.74),N=.72,U=new I(new Gt(.072,.084,N,12),o);U.position.set(w.x,x.position.y-.04-N/2,w.z),U.castShadow=!0,U.receiveShadow=!0,this.group.add(U),this.pilingCoords.push(new H(w.x,w.z));const k=.6,q=k+.74,V=new I(new Gt(.076,.088,q,12),o);V.position.set(L.x,x.position.y+k-q/2,L.z),V.castShadow=!0,V.receiveShadow=!0,this.group.add(V),this.pilingCoords.push(new H(L.x,L.z));const G=new I(new Gt(.082,.084,.032,12),r);G.position.set(L.x,x.position.y+k+.014,L.z),this.group.add(G);const rt=new I(new Ut(1.52,.09,.11),o);rt.position.set(x.position.x,x.position.y-.09,x.position.z),rt.rotation.y=_,rt.castShadow=!0,this.group.add(rt),d.push(new b(L.x,x.position.y+k-.08,L.z))}}if(l.length>0){const m=new fn(a,i,l.length);l.forEach((p,x)=>{m.setMatrixAt(x,p),m.setColorAt(x,h[x])}),m.castShadow=!0,m.receiveShadow=!0,this.group.add(m)}if(u.length>0){const m=new fn(c,r,u.length);u.forEach((p,x)=>m.setMatrixAt(x,p)),this.group.add(m)}const M=new yt({color:"#c4a678",normalMap:t.wicker.normalMap,roughness:.92});for(let m=0;m<d.length-1;m++){const p=d[m],x=d[m+1];if(p.distanceTo(x)>1.8)continue;const v=new b().lerpVectors(p,x,.5);v.y-=.17;const _=new da(p,v,x),E=new I(new ai(_,16,.022,8,!1),M);E.castShadow=!0,this.group.add(E)}}buildCentralPlaza(t,e){const n=Te.plazaY,i=new yt({color:"#ded3c1",map:t.cobble.map,normalMap:t.cobble.normalMap,roughnessMap:t.cobble.roughnessMap,roughness:.8}),o=new I(new Gt(1.44,1.5,n+.02,48),i);o.position.set(0,(n-.02)/2,0),o.receiveShadow=!0,o.castShadow=!0,this.group.add(o);const r=new I(new Be(1.45,.042,10,48),new yt({color:"#c4b8a5",roughness:.78}));r.rotation.x=Math.PI/2,r.position.y=n-.01,r.receiveShadow=!0,this.group.add(r);const a=new At;a.position.set(-.35,n,-.25);const c=new yt({color:"#1f282e",roughness:.42,metalness:.82,roughnessMap:t.brushedMetal.roughnessMap}),l=new yt({color:"#d4a353",roughness:.28,metalness:.88}),h=[new H(.18,0),new H(.18,.08),new H(.13,.16),new H(.11,.42),new H(.08,.52),new H(.052,.62),new H(.044,2.38),new H(.078,2.44),new H(.055,2.5)],u=new I(new Un(h,16),c);u.castShadow=!0,u.receiveShadow=!0,a.add(u);const d=2.66,f=new yt({color:"#fff2cf",emissive:new st("#ffaa44"),emissiveIntensity:.65,roughness:.22,transparent:!0,opacity:.92});this.lampGlassMats.push(f);const g=new I(new Gt(.155,.11,.3,6),f);g.position.y=d,a.add(g);for(let ht=0;ht<6;ht++){const wt=ht/6*Math.PI*2,X=new I(new Gt(.008,.008,.33,6),c);X.position.set(Math.cos(wt)*.135,d,Math.sin(wt)*.135),X.rotation.z=-Math.cos(wt)*.14,X.rotation.x=Math.sin(wt)*.14,a.add(X)}const M=new I(new We(.21,.18,6),c);M.position.y=d+.23,M.castShadow=!0,a.add(M),this.weatherVane=new At,this.weatherVane.position.y=d+.38;const m=new I(new Gt(.007,.007,.24,8),l);this.weatherVane.add(m);const p=new I(new Gt(.005,.005,.44,6),l);p.rotation.z=Math.PI/2,p.position.y=.08,this.weatherVane.add(p);const x=new I(new We(.025,.08,4),l);x.rotation.z=-Math.PI/2,x.position.set(.24,.08,0),this.weatherVane.add(x);const v=new I(new Ut(.09,.065,.008),l);v.position.set(-.2,.08,0),this.weatherVane.add(v),a.add(this.weatherVane);const _=new I(new Gt(.012,.012,.56,8),c);_.rotation.z=Math.PI/2,_.position.set(.28,2.02,0),a.add(_);const E=new I(new Ut(.5,.24,.028),new yt({map:t.pierSignMap,roughness:.62}));E.position.set(.32,1.84,0),E.castShadow=!0,a.add(E);const A=new qo("#ffaa4b",.8,7.5,1.6);A.position.set(0,d,0),a.add(A),this.lampLights.push(A);const C=new I(new $t(.45,16,12),new vs({color:"#ffb760",transparent:!0,opacity:.14,blending:Ii,depthWrite:!1}));C.position.y=d,a.add(C),this.lampHaloMeshes.push(C),this.group.add(a);const T=new At;T.position.set(.55,n,-.45),T.rotation.y=-.35;const y=new yt({color:"#5a8fa6",map:t.wood.map,normalMap:t.wood.normalMap,roughness:.72});for(let ht=0;ht<4;ht++){const wt=new I(new Ut(.92,.026,.075),y);wt.position.set(0,.34,-.09+ht*.085),wt.castShadow=!0,wt.receiveShadow=!0,T.add(wt)}for(let ht=0;ht<3;ht++){const wt=new I(new Ut(.92,.072,.024),y);wt.position.set(0,.48+ht*.092,-.15-ht*.02),wt.rotation.x=-.2,wt.castShadow=!0,T.add(wt)}for(const ht of[-.39,.39]){const wt=new I(new Ut(.036,.35,.036),c);wt.position.set(ht,.175,.13),wt.castShadow=!0,T.add(wt);const X=new I(new Ut(.036,.72,.036),c);X.position.set(ht,.35,-.15),X.rotation.x=-.12,X.castShadow=!0,T.add(X);const ot=new I(new Ut(.04,.025,.32),c);ot.position.set(ht,.49,0),T.add(ot)}this.group.add(T),this.benchPerchPos.set(.55+Math.sin(-.35)*-.19,n+.715,-.45+Math.cos(-.35)*-.19);const w=new yt({color:"#8f623d",map:t.wood.map,normalMap:t.wood.normalMap,roughness:.78}),L=[new H(.18,0),new H(.22,.16),new H(.23,.3),new H(.215,.46),new H(.18,.6),new H(0,.6)],N=new Un(L,18),U=(ht,wt,X=1)=>{const ot=new At,ft=new I(N,w);ft.castShadow=!0,ft.receiveShadow=!0,ot.add(ft);for(const lt of[.11,.49]){const xt=new I(new Be(.214,.011,8,22),c);xt.rotation.x=Math.PI/2,xt.position.y=lt,ot.add(xt)}ot.position.set(ht,n,wt),ot.scale.setScalar(X),this.group.add(ot)};U(-.68,.42,1),U(-.26,.68,.84);const k=new I(new $t(.1,18,14),new He({color:"#4eb89a",roughness:.1,metalness:.05,clearcoat:1,transparent:!0,opacity:.82}));k.position.set(-.66,n+.69,.41),k.castShadow=!0,this.group.add(k);const W=new yt({color:"#b55e3c",roughness:.78}),q=new yt({color:"#423023",roughness:.95}),V=new yt({color:"#3f7342",roughness:.72,side:we}),G=new yt({color:"#2d5732",roughness:.78,side:we}),rt=["#e04f6b","#f2a23f","#f7efe0"],dt=new We(.048,.13,4);dt.scale(1,1,.25);const _t=[[.62,.46],[-.84,-.34],[.12,.88]];for(const[ht,wt]of _t){const X=new I(new Gt(.18,.12,.28,16),W);X.position.set(ht,n+.14,wt),X.castShadow=!0,X.receiveShadow=!0,this.group.add(X);const ot=new I(new Gt(.165,.165,.02,14),q);ot.position.set(ht,n+.265,wt),this.group.add(ot);const ft=new I(new Be(.185,.022,8,18),W);ft.rotation.x=Math.PI/2,ft.position.set(ht,n+.27,wt),this.group.add(ft);for(let xt=0;xt<32;xt++){const zt=xt/32*Math.PI*2+e()*.4,ct=xt<14?.12:xt<24?.075:.03,mt=xt<14?.31:xt<24?.38:.44,Pt=new I(dt,xt%2===0?V:G);Pt.position.set(ht+Math.cos(zt)*(ct+e()*.04),n+mt+e()*.06,wt+Math.sin(zt)*(ct+e()*.04)),Pt.rotation.set(.55+e()*.5,-zt+Math.PI/2,(e()-.5)*.35);const Ft=.78+e()*.55;Pt.scale.setScalar(Ft),Pt.castShadow=!0,this.group.add(Pt)}const lt=new yt({color:rt[Math.floor(e()*rt.length)],roughness:.6,side:we});for(let xt=0;xt<12;xt++){const zt=e()*Math.PI*2,ct=.03+e()*.16,mt=new At;mt.position.set(ht+Math.cos(zt)*ct,n+.39+e()*.14,wt+Math.sin(zt)*ct);for(let Pt=0;Pt<3;Pt++){const Ft=new I(new fa(.022,6),lt);Ft.rotation.set(-.6+e()*.5,Pt/3*Math.PI*2,0),Ft.position.set(Math.cos(Pt*2.1)*.012,0,Math.sin(Pt*2.1)*.012),mt.add(Ft)}this.group.add(mt)}}}buildFishMarketStall(t,e){const n=new At;n.position.set(-2.98,0,-2.92),n.rotation.y=Math.PI*.24;const i=new yt({color:"#b6895b",map:t.wood.map,normalMap:t.wood.normalMap,roughness:.82}),o=new yt({color:"#5a3d27",map:t.wood.map,normalMap:t.wood.normalMap,roughness:.84}),r=new I(new Ut(1.52,.78,.68),i);r.position.set(0,.39,0),r.castShadow=!0,r.receiveShadow=!0,n.add(r);const a=new I(new Ut(1.62,.06,.78),o);a.position.set(0,.8,.02),a.castShadow=!0,a.receiveShadow=!0,n.add(a);for(const M of[-.72,.72]){const m=new I(new Ut(.07,1.88,.07),o);m.position.set(M,.94,.3),m.castShadow=!0,n.add(m);const p=new I(new Ut(.07,2.15,.07),o);p.position.set(M,1.075,-.32),p.castShadow=!0,n.add(p)}const c=new on(1.82,1.18,16,10);c.rotateX(-Math.PI/2+.34),this.awningMesh=new I(c,new yt({map:t.awiningStripeMap,roughness:.85,side:we})),this.awningMesh.position.set(0,1.98,.08),this.awningMesh.castShadow=!0,n.add(this.awningMesh);const l=new He({color:"#e5f5ff",roughness:.18,transmission:.3,clearcoat:.8}),h=new yt({color:"#a8c2d6",roughness:.2,metalness:.72});for(const M of[-.36,.28]){const m=new At;m.position.set(M,.9,.04),m.rotation.x=.22;const p=new I(new Ut(.52,.14,.38),i);p.castShadow=!0,m.add(p);const x=new I(new Ut(.46,.06,.32),l);x.position.y=.05,m.add(x);for(let v=0;v<5;v++){const _=new I(new $t(.032,10,8),h);_.scale.set(.7,.55,2.8),_.position.set(-.15+v*.075,.095,(e()-.5)*.06),_.rotation.y=(e()-.5)*.35,m.add(_)}n.add(m)}const u=new I(new Ut(.54,.76,.035),new yt({map:t.chalkboardMap,roughness:.85}));u.position.set(1.06,.42,.28),u.rotation.set(-.18,-.35,0),u.castShadow=!0,n.add(u);const d=new yt({color:"#ffe8ba",emissive:new st("#ff9d3b"),emissiveIntensity:.7,roughness:.25});this.lampGlassMats.push(d);const f=new I(new Gt(.065,.052,.15,8),d);f.position.set(.65,1.72,.36),n.add(f);const g=new qo("#ff9f43",.45,4.8,1.7);g.position.set(.65,1.68,.38),n.add(g),this.lampLights.push(g),this.group.add(n)}buildNorthEastDock(t){const e=new At;e.position.set(2.96,0,-2.92);const n=new yt({color:"#252c31",roughness:.46,metalness:.82}),i=new yt({color:"#cc974b",roughness:.3,metalness:.86}),o=new I(new Gt(.24,.28,.09,16),n);o.position.y=.045,o.castShadow=!0,e.add(o);const r=new I(new Gt(.12,.15,.42,16),n);r.position.y=.27,r.castShadow=!0,e.add(r);const a=new I(new Gt(.17,.14,.09,16),n);a.position.y=.5,e.add(a);const c=new I(new Gt(.04,.04,.42,10),n);c.rotation.z=Math.PI/2,c.position.y=.36,e.add(c);const l=[];for(let p=0;p<=60;p++){const x=p/60,v=x*Math.PI*2*3.4,_=.16+x*.22;l.push(new b(-.55+Math.cos(v)*_,.025+Math.floor(x*2)*.01,.35+Math.sin(v)*_))}const h=new I(new ai(new oi(l),72,.022,7,!1),new yt({color:"#c7a97b",normalMap:t.wicker.normalMap,roughness:.92}));h.castShadow=!0,e.add(h);const u=new At;u.position.set(.32,0,.65);const d=new I(new Gt(.1,.13,.72,12),n);d.position.y=.36,d.castShadow=!0,u.add(d);const f=new yt({color:"#ffefcc",emissive:new st("#ffaa42"),emissiveIntensity:.6,roughness:.2});this.lampGlassMats.push(f);const g=new I(new Gt(.09,.09,.16,12),f);g.position.y=.78,u.add(g);const M=new I(new We(.13,.1,12),i);M.position.y=.91,u.add(M);const m=new qo("#ffaa44",.5,4.6,1.7);m.position.set(0,.8,0),u.add(m),this.lampLights.push(m),e.add(u),this.group.add(e)}buildSouthWestDunesAndGrass(t,e,n){const i=new yt({color:"#e3d5bf",normalMap:t.cobble.normalMap,normalScale:new H(.45,.45),roughness:.88}),o=new yt({color:"#c0714d",roughness:.76}),r=new I(new Ut(1.75,.56,.24),i);r.position.set(-2.95,.28,3.62),r.castShadow=!0,r.receiveShadow=!0,this.group.add(r);const a=new I(new Ut(1.82,.07,.3),o);a.position.set(-2.95,.59,3.62),a.castShadow=!0,this.group.add(a);const c=new I(new Ut(.24,.56,1.65),i);c.position.set(-3.7,.28,2.88),c.castShadow=!0,c.receiveShadow=!0,this.group.add(c);const l=new I(new Ut(.3,.07,1.72),o);l.position.set(-3.7,.59,2.88),l.castShadow=!0,this.group.add(l);const h=new on(.055,.42,1,5);h.translate(0,.21,0);const u=h.attributes.position;for(let x=0;x<u.count;x++){const _=u.getY(x)/.42;u.setX(x,u.getX(x)*(1-_*.88)),u.setZ(x,_*_*.08)}h.computeVertexNormals();const d=new yt({color:"#7da158",roughness:.78,side:we});d.onBeforeCompile=x=>{x.uniforms.uTime=this.grassUniforms.uTime,x.vertexShader=`uniform float uTime;
`+x.vertexShader,x.vertexShader=x.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float hFactor = clamp(position.y / 0.42, 0.0, 1.0);
        vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        float sway = sin(uTime * 2.1 + instOrigin.x * 1.7 + instOrigin.z * 1.4) * 0.095
                   + cos(uTime * 3.6 + instOrigin.z * 2.5) * 0.032;
        transformed.x += sway * hFactor * hFactor;
        transformed.z += sway * 0.55 * hFactor * hFactor;
        `)};const f=[],g=[],M=new oe,m=[[-3.15,2.95],[-2.55,3.25],[-3.32,2.15],[-1.78,3.45],[-3.45,.65],[-3.42,-1.25],[1.35,-3.55],[2.15,-3.45],[-1.15,-3.52]];for(const[x,v]of m)for(let _=0;_<36;_++){const E=x+(n()-.5)*.82,A=v+(n()-.5)*.82;if(Math.abs(E)>3.55||Math.abs(A)>3.5||Pn(E,A)<.25||e.distanceToTrack(E,A)<.94)continue;M.position.set(E,.01,A),M.rotation.set((n()-.5)*.2,n()*Math.PI*2,(n()-.5)*.2);const C=.65+n()*.78;M.scale.set(C,C*(.8+n()*.5),C),M.updateMatrix(),f.push(M.matrix.clone());const T=n()*.45;g.push(new st("#6f964e").lerp(new st("#bfa962"),T))}const p=new fn(h,d,f.length);f.forEach((x,v)=>{p.setMatrixAt(v,x),p.setColorAt(v,g[v])}),p.castShadow=!0,p.receiveShadow=!0,this.group.add(p)}buildMarineProps(t,e){const n=new ma(.08,1),i=new yt({color:"#8d877c",roughness:.75}),o=[],r=new oe;for(let C=0;C<42;C++){const T=.5+e()*3.2,y=.5+e()*3.2;if(Pn(T,y)>-.18)continue;const w=er(T,y)+.02;r.position.set(T,w,y),r.rotation.set(e()*3,e()*3,e()*3),r.scale.set(.6+e()*1.2,.35+e()*.45,.6+e()*1.1),r.updateMatrix(),o.push(r.matrix.clone())}const a=new fn(n,i,o.length);o.forEach((C,T)=>a.setMatrixAt(T,C)),this.group.add(a);const c=new yt({color:"#e26a3d",roughness:.65}),l=[[1.75,2.35],[2.65,1.55],[3.15,2.75]];for(const[C,T]of l){const y=new At;for(let w=0;w<5;w++){const L=w/5*Math.PI*2,N=new I(new We(.036,.14,6),c);N.rotation.z=-Math.PI/2,N.rotation.y=L,N.position.set(Math.cos(L)*.05,0,-Math.sin(L)*.05),y.add(N)}y.position.set(C,er(C,T)+.03,T),y.rotation.y=e()*Math.PI*2,this.group.add(y)}this.floatingSkiff=new At;const h=new yt({color:"#ece4d5",map:t.wood.map,roughness:.68}),u=new yt({color:"#c44637",roughness:.6}),d=new yt({color:"#9b6c43",map:t.wood.map,roughness:.78}),f=new ga;f.moveTo(0,-.62),f.quadraticCurveTo(.32,-.25,.28,.45),f.lineTo(-.28,.45),f.quadraticCurveTo(-.32,-.25,0,-.62);const g=new mo(f,{depth:.22,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:3});g.rotateX(Math.PI/2);const M=new I(g,h);M.position.y=.14,M.castShadow=!0,M.receiveShadow=!0,this.floatingSkiff.add(M);const m=new I(new Ut(.56,.045,.05),u);m.position.set(0,.14,.45),this.floatingSkiff.add(m);for(const C of[-.08,.24]){const T=new I(new Ut(.48,.028,.13),d);T.position.set(0,.16,C),T.castShadow=!0,this.floatingSkiff.add(T)}const p=new I(new Gt(.012,.014,.85,8),d);p.rotation.x=Math.PI/2,p.rotation.z=.18,p.position.set(.11,.19,.05),this.floatingSkiff.add(p),this.floatingSkiff.position.set(3.05,Te.waterLevel,2.95),this.floatingSkiff.rotation.y=-.68,this.group.add(this.floatingSkiff),this.floatingBuoy=new At;const x=new yt({color:"#cf4234",roughness:.45}),v=new yt({color:"#f3ece0",roughness:.48}),_=new I(new Gt(.14,.16,.16,14),x);_.position.y=.03;const E=new I(new Gt(.11,.14,.14,14),v);E.position.y=.18;const A=new I(new We(.11,.16,14),x);A.position.y=.33,this.floatingBuoy.add(_,E,A),this.floatingBuoy.position.set(1.68,Te.waterLevel,3.25),this.floatingBuoy.castShadow=!0,this.group.add(this.floatingBuoy)}setLampFactor(t){const e=gt.clamp(t,0,1);for(const n of this.lampLights)n.intensity=gt.lerp(.15,3.4,e);for(const n of this.lampGlassMats)n.emissiveIntensity=gt.lerp(.18,2.8,e);for(const n of this.lampHaloMeshes){const i=n.material;i.opacity=gt.lerp(.03,.24,e)}}update(t){if(this.water.update(t),this.grassUniforms.uTime.value=t,this.weatherVane&&(this.weatherVane.rotation.y=Math.sin(t*.7)*.45+Math.cos(t*1.4)*.15),this.floatingSkiff){const e=this.floatingSkiff.position.x,n=this.floatingSkiff.position.z,i=this.water.sampleWaveHeight(e,n,t),o=this.water.sampleWaveHeight(e+.3,n,t),r=this.water.sampleWaveHeight(e,n+.3,t);this.floatingSkiff.position.y=i-.03,this.floatingSkiff.rotation.z=-(o-i)*1.4,this.floatingSkiff.rotation.x=(r-i)*1.4}if(this.floatingBuoy){const e=this.floatingBuoy.position.x,n=this.floatingBuoy.position.z,i=this.water.sampleWaveHeight(e,n,t);this.floatingBuoy.position.y=i-.02,this.floatingBuoy.rotation.z=Math.sin(t*1.9+1.1)*.12,this.floatingBuoy.rotation.x=Math.cos(t*1.6)*.1}this.awningMesh&&(this.awningMesh.rotation.x=Math.sin(t*2.2)*.015)}}class Xg{root=new At;leanPivot=new At;steerPivot=new At;frontWheelPivot=new At;rearWheelPivot=new At;crankPivot=new At;leftPedalPivot=new At;rightPedalPivot=new At;rearCogPivot=new At;jockeyUpper=new At;jockeyLower=new At;leftGripAnchor=new oe;rightGripAnchor=new oe;bellHammer=new At;basketFishTails=[];chainInst;chainLut=[];chainTotalLength;chainLinkCount=74;headSpotLight;headLampBulbMat;tailLampMat;headBeamMat;wheelAngle=0;crankAngle=.4;steerAngle=0;leanAngle=0;bellTimer=0;coastPhase=0;anchors={leftPedal:new b,rightPedal:new b,leftGrip:new b,rightGrip:new b,saddle:Ot.saddlePos.clone(),crankAngle:0,steerAngle:0,leanAngle:0,speed:0,pedalCadence:0,isCoasting:!1,roadBump:0,onBoardwalk:!1,bellExcite:0};dummy=new oe;invLeanMat=new re;constructor(t){this.root.add(this.leanPivot);const e=new He({color:"#1b6d78",roughness:.22,metalness:.28,clearcoat:1,clearcoatRoughness:.07,normalMap:t.enamelNormal,normalScale:new H(.18,.18)}),n=new yt({color:"#d8a653",roughness:.25,metalness:.92,roughnessMap:t.brushedMetal.roughnessMap}),i=new yt({color:"#e8eef2",roughness:.16,metalness:.95,roughnessMap:t.brushedMetal.roughnessMap}),o=new yt({color:"#343b40",roughness:.42,metalness:.85}),r=new yt({map:t.leather.map,normalMap:t.leather.normalMap,normalScale:new H(1,1),roughnessMap:t.leather.roughnessMap,roughness:.56,metalness:.04}),a=new yt({map:t.tire.map,normalMap:t.tire.normalMap,normalScale:new H(1.15,1.15),roughnessMap:t.tire.roughnessMap,roughness:.84,metalness:.02});this.buildFrame(e,n,i,o,t),this.buildSaddle(r,i,n),this.rearWheelPivot.position.set(0,Ot.wheelRadius,Ot.rearAxleZ),this.buildWheel(this.rearWheelPivot,a,i,n,o,!0),this.leanPivot.add(this.rearWheelPivot),this.buildRearDerailleur(o,i,n),this.crankPivot.position.set(0,Ot.bbY,Ot.bbZ),this.buildCranksetAndPedals(i,n,o),this.leanPivot.add(this.crankPivot);const{inst:c,totalLength:l}=this.buildAnimatedChain(o,n);this.chainInst=c,this.chainTotalLength=l,this.leanPivot.add(this.chainInst);const{spotLight:h,bulbMat:u,beamMat:d}=this.buildSteeringAssembly(e,n,i,o,r,a,t);this.headSpotLight=h,this.headLampBulbMat=u,this.headBeamMat=d,this.tailLampMat=new yt({color:"#c92626",emissive:new st("#ff2218"),emissiveIntensity:.4,roughness:.18});const f=new I(new Gt(.019,.022,.036,12),n);f.rotation.x=Math.PI/2-.35,f.position.set(0,.5,-.895),this.leanPivot.add(f);const g=new I(new $t(.017,12,10),this.tailLampMat);g.position.set(0,.495,-.914),this.leanPivot.add(g),this.updateAnchors(0,!1,!1,0)}addTube(t,e,n,i,o=24){const r=new oi(e),a=new I(new ai(r,o,n,12,!1),i);return a.castShadow=!0,a.receiveShadow=!0,t.add(a),a}addStraightTube(t,e,n,i,o){const r=new Gt(i,i,1,14),a=new I(r,o);return ts(a,e,n,!0),a.castShadow=!0,a.receiveShadow=!0,t.add(a),a}buildFrame(t,e,n,i,o){const r=new b(0,Ot.bbY,Ot.bbZ),a=new b(0,.77,-.255),c=Ot.headTubeBottom.clone(),l=Ot.headTubeTop.clone();this.addStraightTube(this.leanPivot,c,l,.022,t);const h=new I(new Gt(.025,.025,.028,16),e);ts(h,l.clone().lerp(c,.14),l.clone().add(new b(0,.01,-.003)),!1),this.leanPivot.add(h);const u=new I(new Gt(.025,.025,.028,16),e);ts(u,c.clone().add(new b(0,-.008,.003)),c.clone().lerp(l,.14),!1),this.leanPivot.add(u);const d=new I(new Gt(.018,.018,.006,14),e);d.rotation.x=Math.PI/2-.32,d.position.copy(c).lerp(l,.5).add(new b(0,.004,.022)),this.leanPivot.add(d),this.addStraightTube(this.leanPivot,r,a,.019,t);const f=new I(new Gt(.023,.023,.028,14),e);f.position.copy(a),f.rotation.x=-.31,this.leanPivot.add(f),this.addStraightTube(this.leanPivot,a,Ot.saddlePos.clone().add(new b(0,-.055,0)),.013,n);const g=new I(new Gt(.026,.026,.074,18),t);g.rotation.z=Math.PI/2,g.position.copy(r),g.castShadow=!0,this.leanPivot.add(g),this.addTube(this.leanPivot,[l.clone().lerp(c,.18),new b(0,.72,.16),new b(0,.67,-.05),a.clone().add(new b(0,-.03,.01))],.0155,t),this.addTube(this.leanPivot,[l.clone().lerp(c,.44),new b(0,.64,.15),new b(0,.58,-.06),r.clone().lerp(a,.62)],.0125,t),this.addTube(this.leanPivot,[c.clone().lerp(l,.14),new b(0,.46,.21),r.clone()],.0195,t);const M=new b(.068,Ot.wheelRadius,Ot.rearAxleZ),m=new b(-.068,Ot.wheelRadius,Ot.rearAxleZ);for(const[w,L]of[[1,M],[-1,m]]){this.addTube(this.leanPivot,[new b(w*.025,r.y,r.z-.02),new b(w*.064,.315,-.34),L],.0105,t,16),this.addTube(this.leanPivot,[new b(w*.016,a.y-.025,a.z),new b(w*.056,.59,-.44),L],.0095,t,16);const N=new I(new Ut(.01,.044,.046),e);N.position.copy(L),this.leanPivot.add(N)}const p=Ot.wheelRadius+.028,x=new Be(p,.036,10,36,Math.PI*.96);x.scale(1,1,.55);const v=new I(x,t);v.rotation.y=Math.PI/2,v.rotation.z=Math.PI*.06,v.position.set(0,Ot.wheelRadius,Ot.rearAxleZ),v.castShadow=!0,this.leanPivot.add(v);for(const w of[-1,1]){const L=new b(w*.072,Ot.wheelRadius,Ot.rearAxleZ);this.addStraightTube(this.leanPivot,L,new b(w*.035,.45,Ot.rearAxleZ-.35),.0032,n),this.addStraightTube(this.leanPivot,L,new b(w*.035,.69,Ot.rearAxleZ-.12),.0032,n)}const _=new At,E=.745;for(const w of[-1,1])this.addStraightTube(_,new b(w*.095,E,-.34),new b(w*.095,E,-.84),.007,n),this.addStraightTube(_,new b(w*.072,Ot.wheelRadius,Ot.rearAxleZ),new b(w*.095,E,-.78),.006,n),this.addStraightTube(_,new b(w*.025,.73,-.26),new b(w*.095,E,-.35),.006,n);const A=new yt({color:"#b8834d",map:o.wood.map,normalMap:o.wood.normalMap,roughness:.72});for(let w=0;w<4;w++){const L=new I(new Ut(.034,.012,.46),A);L.position.set(-.072+w*.048,E+.008,-.59),L.castShadow=!0,_.add(L)}const C=new I(new Ut(.24,.19,.34),[new yt({map:o.crateSignMap,roughness:.72}),new yt({map:o.crateSignMap,roughness:.72}),A,A,A,A]);C.position.set(0,E+.11,-.6),C.castShadow=!0,C.receiveShadow=!0,_.add(C);const T=new yt({color:"#c4a26f",roughness:.9});for(const w of[-.5,-.7]){const L=new I(new Ut(.254,.21,.018),T);L.position.set(0,E+.105,w),_.add(L)}this.leanPivot.add(_);const y=new I(new Be(.045,.008,8,16,Math.PI),i);y.position.set(0,.65,-.45),y.rotation.x=.5,this.leanPivot.add(y)}buildSaddle(t,e,n){const i=new At;i.position.copy(Ot.saddlePos);const o=new $t(.145,22,16);o.scale(.95,.34,1.32);const r=o.attributes.position;for(let c=0;c<r.count;c++){const l=r.getX(c),h=r.getY(c),u=r.getZ(c);if(u>0){const d=gt.clamp(1-u*3.1,.28,1);r.setX(c,l*d)}h<0&&r.setY(c,h*.45)}o.computeVertexNormals();const a=new I(o,t);a.castShadow=!0,a.receiveShadow=!0,i.add(a);for(let c=-2;c<=2;c++){const l=c*.34,h=new I(new $t(.0075,8,6),n);h.position.set(Math.sin(l)*.105,.022,-Math.cos(l)*.14-.02),i.add(h)}for(const c of[-.068,.068]){const l=[];for(let u=0;u<=36;u++){const d=u/36,f=d*Math.PI*2*4.5,g=.022*(.75+.25*Math.sin(d*Math.PI));l.push(new b(c+Math.cos(f)*g,-.018-d*.068,-.09+Math.sin(f)*g))}const h=new I(new ai(new oi(l),42,.0042,6,!1),e);h.castShadow=!0,i.add(h)}for(const c of[-.026,.026])this.addStraightTube(i,new b(c,-.075,-.11),new b(c,-.045,.09),.005,e);this.leanPivot.add(i)}buildWheel(t,e,n,i,o,r){const a=Ot.wheelRadius-Ot.tireTubeRadius,c=new Be(a,Ot.tireTubeRadius,24,64);c.rotateY(Math.PI/2);const l=new I(c,e);l.castShadow=!0,l.receiveShadow=!0,t.add(l);const h=new Be(a-.024,.015,14,56);h.rotateY(Math.PI/2);const u=new I(h,n);u.castShadow=!0,t.add(u);const d=new I(new Gt(.019,.019,.115,16),n);d.rotation.z=Math.PI/2,t.add(d);const f=new Gt(.036,.036,.005,20);f.rotateZ(Math.PI/2);for(const w of[-.034,.034]){const L=new I(f,n);L.position.x=w,t.add(L)}const g=new I(new Gt(.007,.007,.165,10),o);g.rotation.z=Math.PI/2,t.add(g);for(const w of[-.082,.082]){const L=new I(new Ut(.012,.032,.012),i);L.position.x=w,t.add(L)}const M=36,m=new Gt(.0018,.0018,1,5),p=new fn(m,n,M),x=new Gt(.0032,.0026,.012,6),v=new fn(x,i,M),_=new b,E=new b,A=new oe,C=a-.034;for(let w=0;w<M;w++){const L=w%2===0?1:-1,N=Math.floor(w/2)%2===0?1:-1,U=w/M*Math.PI*2,k=U+N*.92;_.set(L*.034,Math.sin(k)*.032,Math.cos(k)*.032),E.set(L*.004,Math.sin(U)*C,Math.cos(U)*C),ts(A,_,E,!0),A.updateMatrix(),p.setMatrixAt(w,A.matrix);const W=E.clone().lerp(_,.03);ts(A,E,W,!1),A.scale.set(1,1,1),A.updateMatrix(),v.setMatrixAt(w,A.matrix)}p.castShadow=!0,t.add(p),t.add(v);const T=new I(new Gt(.004,.004,.036,8),i);T.position.set(0,-.255,0),t.add(T);const y=new I(new Ut(.008,.022,.055),new yt({color:"#f29a2e",emissive:new st("#b05208"),emissiveIntensity:.25,roughness:.18}));if(y.position.set(0,C-.042,0),t.add(y),r){this.rearCogPivot.position.set(-.056,0,0);const w=[{r:.054,x:.012,teeth:24},{r:.048,x:.006,teeth:21},{r:Ot.cogRadius,x:0,teeth:18},{r:.035,x:-.006,teeth:15},{r:.029,x:-.012,teeth:13}];for(const L of w){const N=new I(this.createGearGeometry(L.r,L.teeth,.0045,.012),n);N.rotation.y=Math.PI/2,N.position.x=L.x,this.rearCogPivot.add(N)}t.add(this.rearCogPivot)}}createGearGeometry(t,e,n,i,o=0){const r=new ga,a=Math.min(.0085,t*.14),c=t-a,l=Math.PI*2/e;for(let d=0;d<e;d++){const f=d*l,g=f+l*.22,M=f+l*.42,m=f+l*.62,p=f+l*.84,x=Math.cos(f)*c,v=Math.sin(f)*c;d===0?r.moveTo(x,v):r.lineTo(x,v),r.lineTo(Math.cos(g)*c,Math.sin(g)*c),r.lineTo(Math.cos(M)*t,Math.sin(M)*t),r.lineTo(Math.cos(m)*t,Math.sin(m)*t),r.lineTo(Math.cos(p)*c,Math.sin(p)*c)}r.closePath();const h=new ps;if(h.absarc(0,0,i,0,Math.PI*2,!0),r.holes.push(h),o>0){const d=i+.015,f=c-.016,g=Math.PI*2/o;for(let M=0;M<o;M++){const m=M*g+.18,p=(M+1)*g-.18,x=new ps;x.moveTo(Math.cos(m)*d,Math.sin(m)*d),x.absarc(0,0,f,m,p,!1),x.lineTo(Math.cos(p)*d,Math.sin(p)*d),x.absarc(0,0,d,p,m,!0),r.holes.push(x)}}const u=new mo(r,{depth:n,bevelEnabled:!0,bevelThickness:.0012,bevelSize:.001,bevelSegments:1});return u.translate(0,0,-n/2),u}buildRearDerailleur(t,e,n){const i=new At;i.position.set(-.064,Ot.wheelRadius-.025,Ot.rearAxleZ);const o=new I(new Ut(.024,.052,.036),e);o.position.set(-.006,-.025,.01),i.add(o);const r=new I(new Ut(.018,.088,.022),t);r.position.set(.006,-.068,.022),r.rotation.x=.25,i.add(r);const a=this.createGearGeometry(.019,11,.005,.005),c=new I(a,t);c.rotation.y=Math.PI/2,this.jockeyUpper.add(c),this.jockeyUpper.position.set(.008,-.044,.016),i.add(this.jockeyUpper);const l=new I(a,n);l.rotation.y=Math.PI/2,this.jockeyLower.add(l),this.jockeyLower.position.set(.008,-.094,.028),i.add(this.jockeyLower),this.leanPivot.add(i)}buildCranksetAndPedals(t,e,n){const i=new I(new Gt(.011,.011,.145,12),n);i.rotation.z=Math.PI/2,this.crankPivot.add(i);const o=this.createGearGeometry(Ot.chainringRadius,44,.0055,.018,5),r=new I(o,e);r.rotation.y=Math.PI/2,r.position.x=-.056,r.castShadow=!0,this.crankPivot.add(r);for(let l=0;l<5;l++){const h=l/5*Math.PI*2,u=new I(new Gt(.005,.005,.01,8),t);u.rotation.z=Math.PI/2,u.position.set(-.059,Math.sin(h)*.042,Math.cos(h)*.042),this.crankPivot.add(u)}const a=new I(new Be(Ot.chainringRadius+.01,.006,8,28,Math.PI*.72),t);a.rotation.y=Math.PI/2,a.rotation.z=.25,a.position.x=-.065,this.crankPivot.add(a);const c=(l,h)=>{const u=l===-1?1:-1,d=l*.088,f=new I(new Ut(.015,.026,Ot.crankLength+.02),t);f.position.set(d,0,u*(Ot.crankLength*.5)),f.castShadow=!0,this.crankPivot.add(f);const g=new I(new Gt(.016,.016,.018,12),e);g.rotation.z=Math.PI/2,g.position.set(d,0,0),this.crankPivot.add(g);const M=l*Ot.pedalLateralX,m=new I(new Gt(.007,.007,Math.abs(M-d)+.02,10),n);m.rotation.z=Math.PI/2,m.position.set((d+M)*.5,0,u*Ot.crankLength),this.crankPivot.add(m),h.position.set(M,0,u*Ot.crankLength);const p=new I(new Ut(.095,.018,.095),n);p.castShadow=!0,h.add(p);const x=new I(new Ut(.104,.022,.016),e);x.position.z=.044;const v=x.clone();v.position.z=-.044,h.add(x,v);const _=new yt({color:"#eb8d28",roughness:.25}),E=new I(new Ut(.068,.011,.005),_);E.position.z=.052;const A=E.clone();A.position.z=-.052,h.add(E,A),this.crankPivot.add(h)};c(1,this.leftPedalPivot),c(-1,this.rightPedalPivot)}buildAnimatedChain(t,e){const n=Ot.bbZ,i=Ot.bbY,o=Ot.chainringRadius-.003,r=Ot.rearAxleZ,a=Ot.wheelRadius,c=Ot.cogRadius-.002,l=r-n,h=a-i,u=Math.hypot(l,h),d=Math.atan2(h,l),f=Math.acos(gt.clamp((o-c)/u,-1,1)),g=[],M=d-f,m=d+f,p=44,x=m-Math.PI*2,v=M;for(let V=0;V<=p;V++){const G=gt.lerp(x,v,V/p);g.push({z:n+Math.cos(G)*o,y:i+Math.sin(G)*o})}const _={z:n+Math.cos(M)*o,y:i+Math.sin(M)*o},E={z:r+Math.cos(M)*c,y:a+Math.sin(M)*c};for(let V=1;V<24;V++){const G=V/24;g.push({z:gt.lerp(_.z,E.z,G),y:gt.lerp(_.y,E.y,G)})}const A=24;for(let V=0;V<=A;V++){const G=gt.lerp(M,m,V/A);g.push({z:r+Math.cos(G)*c,y:a+Math.sin(G)*c})}const C={z:r+Math.cos(m)*c,y:a+Math.sin(m)*c},T={z:n+Math.cos(m)*o,y:i+Math.sin(m)*o};for(let V=1;V<24;V++){const G=V/24;g.push({z:gt.lerp(C.z,T.z,G),y:gt.lerp(C.y,T.y,G)})}const y=[0];for(let V=1;V<g.length;V++){const G=Math.hypot(g[V].z-g[V-1].z,g[V].y-g[V-1].y);y.push(y[V-1]+G)}const w=Math.hypot(g[0].z-g[g.length-1].z,g[0].y-g[g.length-1].y),L=y[y.length-1]+w,N=240;for(let V=0;V<N;V++){const G=V/N*L;let rt=0;for(;rt<y.length-1&&y[rt+1]<G;)rt++;const dt=y[rt],_t=(rt+1)%g.length,ht=rt<y.length-1?y[rt+1]:L,wt=(G-dt)/Math.max(ht-dt,1e-6),X=gt.lerp(g[rt].z,g[_t].z,wt),ot=gt.lerp(g[rt].y,g[_t].y,wt),ft=Math.atan2(g[_t].y-g[rt].y,g[_t].z-g[rt].z);this.chainLut.push({z:X,y:ot,angle:ft})}const U=new Ut(.011,.011,.016),k=new fn(U,t,this.chainLinkCount),W=new st("#3b4045"),q=new st("#b68944");for(let V=0;V<this.chainLinkCount;V++)k.setColorAt(V,V%2===0?W:q);return k.castShadow=!0,{inst:k,totalLength:L}}buildSteeringAssembly(t,e,n,i,o,r,a){const c=Ot.headTubeBottom,l=Ot.headTubeTop,h=new b().subVectors(l,c).normalize(),u=new At;u.position.copy(c),u.quaternion.setFromUnitVectors(new b(0,1,0),h),this.leanPivot.add(u),u.add(this.steerPivot);const d=new At;d.quaternion.copy(u.quaternion).invert(),d.position.set(0,0,0),this.steerPivot.add(d);const f=nt=>nt.clone().sub(c),g=new b(0,-.015,.005),M=new I(new Ut(.115,.028,.036),e);M.position.copy(g),d.add(M);const m=f(new b(0,Ot.wheelRadius,Ot.frontAxleZ));for(const nt of[-1,1])this.addTube(d,[new b(nt*.044,-.02,.006),new b(nt*.056,-.17,.048),new b(nt*.062,m.y,m.z)],.0125,t,18);this.frontWheelPivot.position.copy(m),this.buildWheel(this.frontWheelPivot,r,n,e,i,!1),d.add(this.frontWheelPivot);const p=Ot.wheelRadius+.028,x=new Be(p,.035,10,32,Math.PI*.78);x.scale(1,1,.55);const v=new I(x,t);v.rotation.y=Math.PI/2,v.rotation.z=-Math.PI*.18,v.position.copy(m),v.castShadow=!0,d.add(v);for(const nt of[-1,1])this.addStraightTube(d,new b(nt*.066,m.y,m.z),new b(nt*.034,m.y-.14,m.z-.34),.0032,n);const _=f(l),E=f(Ot.stemTop),A=E.clone().add(new b(0,.01,.075));this.addStraightTube(d,_,E,.013,n),this.addStraightTube(d,E,A,.014,n);const C=new I(new Gt(.019,.019,.038,14),e);C.rotation.z=Math.PI/2,C.position.copy(A),d.add(C);for(const nt of[-1,1]){const Y=[A.clone(),A.clone().add(new b(nt*.14,.035,.015)),A.clone().add(new b(nt*.28,.015,-.085)),A.clone().add(new b(nt*.345,-.012,-.225))];this.addTube(d,Y,.012,n,22);const R=Y[2].clone().lerp(Y[3],.18),S=Y[3].clone();this.addStraightTube(d,R,S,.0175,o);const F=new I(new $t(.0185,10,8),e);F.position.copy(S),d.add(F);const K=Y[2].clone().lerp(Y[3],.12);this.addStraightTube(d,K,K.clone().add(new b(nt*.035,-.035,.065)),.0055,n),this.addTube(d,[K.clone().add(new b(0,-.01,.02)),A.clone().add(new b(nt*.09,-.14,.06)),new b(nt*.04,.02,.02)],.0038,i,14);const tt=R.clone().lerp(S,.52);nt===1?(this.leftGripAnchor.position.copy(tt),d.add(this.leftGripAnchor)):(this.rightGripAnchor.position.copy(tt),d.add(this.rightGripAnchor))}const T=new At;T.position.copy(A).add(new b(-.145,.055,.005));const y=new I(new $t(.028,16,12,0,Math.PI*2,0,Math.PI*.55),e);y.castShadow=!0,T.add(y);const w=new I(new Gt(.024,.024,.012,14),i);w.position.y=-.005,T.add(w);const L=new I(new Ut(.032,.006,.008),n);L.position.set(.024,.004,.014),this.bellHammer.add(L),T.add(this.bellHammer),d.add(T);const N=new b(0,.095,.21),U=new I(new Ut(.016,.075,.14),n);U.position.set(0,.055,.12),d.add(U);const k=new I(new Un([new H(.001,-.06),new H(.025,-.045),new H(.039,0),new H(.042,.045),new H(.036,.05)],18),e);k.rotation.x=Math.PI/2,k.position.copy(N),k.castShadow=!0,d.add(k);const W=new yt({color:"#fff6db",emissive:new st("#ffbd59"),emissiveIntensity:.7,roughness:.12}),q=new I(new $t(.036,16,12),W);q.scale.set(1,1,.45),q.position.copy(N).add(new b(0,0,.048)),d.add(q);const V=new ed("#ffcb77",.4,3.8,Math.PI*.24,.92,1.8);V.position.copy(N).add(new b(0,0,.06));const G=new oe;G.position.set(0,-.68,1.65),d.add(V),d.add(G),V.target=G;const rt=new Ae({transparent:!0,depthWrite:!1,blending:Ii,side:we,uniforms:{uColor:{value:new st("#ffd38a")},uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          // vUv.y = 1 在灯口, 0 在远端：纵向柔滑淡出 + 侧面菲涅尔边缘柔化
          float lenFade = pow(smoothstep(0.0, 0.92, vUv.y), 2.1) * smoothstep(1.0, 0.92, vUv.y);
          float edgeSoft = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 2.6);
          float alpha = lenFade * edgeSoft * uOpacity;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),dt=new We(.32,1.38,24,1,!0);dt.translate(0,-.69,0),dt.rotateX(-Math.PI/2+.14);const _t=new I(dt,rt);_t.position.copy(N).add(new b(0,0,.055)),d.add(_t);const ht=new At;ht.position.copy(A).add(new b(0,-.145,.175));const wt=new yt({map:a.wicker.map,normalMap:a.wicker.normalMap,normalScale:new H(1.2,1.2),roughnessMap:a.wicker.roughnessMap,roughness:.86,side:we}),X=new Gt(.18,.135,.21,4,1,!0);X.rotateY(Math.PI/4),X.scale(1.18,1,.86);const ot=new I(X,wt);ot.castShadow=!0,ot.receiveShadow=!0,ht.add(ot);const ft=new I(new Ut(.22,.018,.165),wt);ft.position.y=-.1,ht.add(ft);const lt=new Ut(.32,.028,.24),xt=new I(lt,wt);xt.position.y=.105;const zt=new I(new Ut(.32,.026,.024),wt);zt.position.set(0,.105,.11);const ct=zt.clone();ct.position.z=-.11;const mt=new I(new Ut(.024,.026,.22),wt);mt.position.set(.15,.105,0);const Pt=mt.clone();Pt.position.x=-.15,ht.add(zt,ct,mt,Pt);for(const nt of[-.085,.085]){const Y=new I(new Ut(.024,.085,.015),o);Y.position.set(nt,.13,-.11),ht.add(Y);const R=new I(new Ut(.03,.022,.02),e);R.position.set(nt,.11,-.115),ht.add(R)}const Ft=new yt({color:"#e5d3b0",roughness:.9}),D=new I(new We(.1,.17,7),Ft);D.rotation.x=Math.PI+.25,D.position.set(.02,.02,0),ht.add(D);const jt=new He({color:"#88b2cb",roughness:.16,metalness:.72,clearcoat:1}),et=new yt({color:"#e6eff5",roughness:.22,metalness:.45});for(let nt=0;nt<2;nt++){const Y=new At,R=new I(new $t(.036,12,10),jt);R.scale.set(.55,.92,2.5),Y.add(R);const S=new I(new $t(.032,10,8),et);S.scale.set(.45,.65,2.2),S.position.y=-.01,Y.add(S);const F=new At;F.position.set(0,0,-.082);const K=new I(new We(.022,.055,4),jt);K.rotation.set(-Math.PI/2-.35,0,0),K.position.set(0,.015,-.022);const tt=new I(new We(.022,.055,4),jt);tt.rotation.set(-Math.PI/2+.35,0,0),tt.position.set(0,-.015,-.022),F.add(K,tt),Y.add(F),this.basketFishTails.push(F);const $=new I(new $t(.006,8,6),i);$.position.set(.016,.01,.062);const Lt=$.clone();Lt.position.x=-.016,Y.add($,Lt),Y.position.set(nt===0?-.05:.04,.095+nt*.02,nt===0?.02:-.01),Y.rotation.set(-.92+nt*.16,nt===0?.45:-.35,nt===0?.2:-.25),ht.add(Y)}const it=new yt({color:"#4d7c3f",roughness:.8}),J=new yt({color:"#ffdf6b",roughness:.6});for(let nt=0;nt<3;nt++){const Y=new At,R=new I(new Gt(.004,.004,.15,6),it);R.position.y=.07,Y.add(R);const S=new I(new $t(.022,8,6),J);S.scale.set(1,.55,1),S.position.y=.15,Y.add(S),Y.position.set(.09+nt*.018,.05,.04-nt*.02),Y.rotation.set(.25,nt*.9,-.35-nt*.12),ht.add(Y)}return d.add(ht),{spotLight:V,bulbMat:W,beamMat:rt}}triggerBell(){this.bellTimer=1.1}setLampFactor(t){const e=gt.clamp(t,0,1);this.headSpotLight.intensity=gt.lerp(.08,4.2,e),this.headLampBulbMat.emissiveIntensity=gt.lerp(.25,3,e),this.tailLampMat.emissiveIntensity=gt.lerp(.2,2.6,e),this.headBeamMat.uniforms.uOpacity.value=gt.lerp(0,.26,e)}update(t,e,n,i,o,r,a){this.root.position.copy(n);const c=Math.atan2(i.x,i.z);this.root.rotation.y=c;const l=gt.clamp(Math.atan(Ot.wheelbase*o)*1.15,-.52,.52);this.steerAngle=gt.lerp(this.steerAngle,l,Math.min(1,t*8)),this.steerPivot.rotation.y=this.steerAngle;const h=gt.clamp(Math.atan(r*r*o/9.81)*1.85,-.26,.26);this.leanAngle=gt.lerp(this.leanAngle,h,Math.min(1,t*6));const u=a?Math.sin(this.wheelAngle*11)*.0045:Math.sin(this.wheelAngle*7)*.0022,d=Math.sin(this.crankAngle)*.022;this.leanPivot.rotation.z=-this.leanAngle+d,this.leanPivot.position.y=Math.abs(u);const f=r*t/Ot.wheelRadius;this.wheelAngle+=f,this.frontWheelPivot.rotation.x=this.wheelAngle,this.rearWheelPivot.rotation.x=this.wheelAngle,this.coastPhase+=t;const g=this.coastPhase%10.5,M=g>8.6&&g<10.1;let m=0;if(!M&&r>.05){const v=f/Ot.gearRatio;this.crankAngle+=v,m=v/Math.max(t,1e-4),this.jockeyUpper.rotation.x=-this.crankAngle*4.5,this.jockeyLower.rotation.x=this.crankAngle*4.5}this.crankPivot.rotation.x=this.crankAngle,this.leftPedalPivot.rotation.x=-this.crankAngle,this.rightPedalPivot.rotation.x=-this.crankAngle;const p=(this.crankAngle*Ot.chainringRadius%this.chainTotalLength+this.chainTotalLength)%this.chainTotalLength,x=this.chainLut.length;for(let v=0;v<this.chainLinkCount;v++){const E=(p+v/this.chainLinkCount*this.chainTotalLength)%this.chainTotalLength/this.chainTotalLength*x,A=Math.floor(E)%x,C=(A+1)%x,T=E-Math.floor(E),y=this.chainLut[A],w=this.chainLut[C],L=gt.lerp(y.z,w.z,T),N=gt.lerp(y.y,w.y,T);this.dummy.position.set(-.056,N,L),this.dummy.rotation.set(-y.angle,0,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.chainInst.setMatrixAt(v,this.dummy.matrix)}return this.chainInst.instanceMatrix.needsUpdate=!0,this.bellTimer>0?(this.bellTimer=Math.max(0,this.bellTimer-t),this.bellHammer.rotation.y=Math.sin(this.bellTimer*48)*.42*this.bellTimer):this.bellHammer.rotation.y=0,this.basketFishTails.forEach((v,_)=>{const E=Math.pow(Math.max(0,Math.sin(e*.9+_*2.1)),12);v.rotation.y=Math.sin(e*22+_*3)*(.12+E*.48)}),this.updateAnchors(r,M,a,u,m),this.anchors}updateAnchors(t,e,n,i,o=0){this.root.updateMatrixWorld(!0),this.invLeanMat.copy(this.leanPivot.matrixWorld).invert(),this.leftPedalPivot.getWorldPosition(this.anchors.leftPedal),this.anchors.leftPedal.applyMatrix4(this.invLeanMat),this.anchors.leftPedal.y+=.016,this.rightPedalPivot.getWorldPosition(this.anchors.rightPedal),this.anchors.rightPedal.applyMatrix4(this.invLeanMat),this.anchors.rightPedal.y+=.016,this.leftGripAnchor.getWorldPosition(this.anchors.leftGrip),this.anchors.leftGrip.applyMatrix4(this.invLeanMat),this.rightGripAnchor.getWorldPosition(this.anchors.rightGrip),this.anchors.rightGrip.applyMatrix4(this.invLeanMat),this.anchors.crankAngle=this.crankAngle,this.anchors.steerAngle=this.steerAngle,this.anchors.leanAngle=this.leanAngle,this.anchors.speed=t,this.anchors.pedalCadence=o,this.anchors.isCoasting=e,this.anchors.roadBump=i,this.anchors.onBoardwalk=n,this.anchors.bellExcite=this.bellTimer}}const sr=.43,$s=.42,Qs=.25,or=.24;class Yg{group=new At;torsoPivot=new At;tailPivot=new At;neck0=new At;neck1=new At;neck2=new At;headPivot=new At;jawPivot=new At;pouchMesh;crestGroup=new At;leftEyePivot=new At;rightEyePivot=new At;upperEyelids=[];lowerEyelids=[];wings;legs;scarfAnchor=new oe;scarfRibbons=[];pouchSpring=new nr(0,145,9.5);crestSpring=new nr(0,95,8);bodyBobSpring=new nr(0,160,14);blinkTimer=2.6;blinkPhase=0;happyBounce=0;tmpMid=new b;tmpEnd=new b;tmpRoot=new b;tmpTarget=new b;tmpPole=new b;tmpSide=new b;tmpWorldA=new b;invGroupMat=new re;constructor(t){const e=Bl(47472026),n=new He({color:"#fdf9f1",map:t.featherBody.map,normalMap:t.featherBody.normalMap,normalScale:new H(.32,.32),roughnessMap:t.featherBody.roughnessMap,roughness:.76,metalness:0,sheen:.82,sheenRoughness:.58,sheenColor:new st("#fff4dc")}),i=new He({color:"#fbf3e4",map:t.featherCard.map,alphaMap:t.featherCard.alphaMap,normalMap:t.featherCard.normalMap,normalScale:new H(.55,.55),alphaTest:.36,roughness:.72,sheen:.65,sheenColor:new st("#ffebd0"),side:we}),o=new He({color:"#222730",map:t.featherCard.map,alphaMap:t.featherCard.alphaMap,normalMap:t.featherCard.normalMap,normalScale:new H(.65,.65),alphaTest:.36,roughness:.44,metalness:.14,sheen:.55,sheenColor:new st("#647b96"),side:we}),r=new He({vertexColors:!0,roughness:.3,metalness:.02,clearcoat:.52,clearcoatRoughness:.24}),a=new He({color:"#f2a549",roughness:.34,clearcoat:.42}),c=new He({color:"#f38c40",emissive:new st("#c84a16"),emissiveIntensity:.18,roughness:.44,metalness:0,clearcoat:.28,clearcoatRoughness:.4,sheen:.6,sheenColor:new st("#ffc98a"),transmission:.1,thickness:.24}),l=new yt({color:"#f08a2e",map:t.birdScales.map,normalMap:t.birdScales.normalMap,normalScale:new H(.85,.85),roughnessMap:t.birdScales.roughnessMap,roughness:.52}),h=new yt({color:"#ddb05a",roughness:.22,metalness:.92,roughnessMap:t.brushedMetal.roughnessMap}),u=new yt({map:t.leather.map,normalMap:t.leather.normalMap,roughness:.55}),d=new He({map:t.scarf.map,normalMap:t.scarf.normalMap,roughnessMap:t.scarf.roughnessMap,roughness:.58,sheen:.78,sheenRoughness:.4,sheenColor:new st("#ffe0cf"),side:we});this.torsoPivot.position.set(0,.92,-.25),this.group.add(this.torsoPivot);const f=this.buildOrganicTorso(n,i,e);this.torsoPivot.add(f),this.tailPivot.position.set(0,.09,-.2),this.buildLayeredTail(i,o),this.torsoPivot.add(this.tailPivot),this.buildArticulatedNeckAndHead(n,i,r,a,c,h,u,d,t),this.pouchMesh=this.jawPivot.getObjectByName("gularPouch"),this.initScarfRibbons(d);const g=this.buildWingRig(1,n,i,o),M=this.buildWingRig(-1,n,i,o);this.wings=[g,M];const m=this.buildLegRig(1,n,l),p=this.buildLegRig(-1,n,l);this.legs=[m,p]}createCurvedFeatherGeo(t,e,n=.025){const i=new on(t,e,4,8);i.translate(0,e*.5,0);const o=i.attributes.position;for(let r=0;r<o.count;r++){const a=o.getX(r),l=o.getY(r)/e,h=a/(t*.5),u=-l*l*n-(1-h*h)*t*.09;o.setZ(r,u)}return i.computeVertexNormals(),i}buildOrganicTorso(t,e,n){const i=new At,o=32,r=28,a=[new b(0,.08,-.22),new b(0,.075,-.09),new b(0,.14,.03),new b(0,.255,.14),new b(0,.365,.16)],c=new oi(a),l=[],h=[],u=[],d=[];for(let T=0;T<=o;T++){const y=T/o,w=c.getPoint(y),L=c.getTangent(y).normalize(),N=new b(0,1,0),U=new b().crossVectors(N,L).normalize(),k=new b().crossVectors(L,U).normalize(),W=Math.sin(Math.pow(y,.68)*Math.PI),q=Math.max(.016,.205*W*(1+.12*Math.sin(y*Math.PI))),V=Math.max(.016,.185*W*(.94+.2*Math.sin(y*Math.PI*1.1)));for(let G=0;G<=r;G++){const rt=G/r,dt=rt*Math.PI*2,_t=Math.cos(dt),ht=Math.sin(dt),wt=ht<0?1.06:.96,X=w.x+U.x*_t*q+k.x*ht*V*wt,ot=w.y+U.y*_t*q+k.y*ht*V*wt,ft=w.z+U.z*_t*q+k.z*ht*V*wt;if(l.push(X,ot,ft),h.push(rt,y),T>=6&&T<=o-6&&T%3===0&&G<r&&G%2===0&&ht>-.15){const lt=new b(X,ot,ft),xt=lt.clone().sub(w).normalize(),zt=L.clone().negate().addScaledVector(xt,.04).normalize();d.push({pos:lt,normal:xt,dir:zt,scale:.62+.3*W})}}}const f=r+1;for(let T=0;T<o;T++)for(let y=0;y<r;y++){const w=T*f+y;u.push(w,w+f,w+1,w+1,w+f,w+f+1)}const g=new ve;g.setAttribute("position",new te(l,3)),g.setAttribute("uv",new te(h,2)),g.setIndex(u),g.computeVertexNormals();const M=new I(g,t);M.castShadow=!0,M.receiveShadow=!0,i.add(M);const m=this.createCurvedFeatherGeo(.058,.105,.012),p=new fn(m,e,d.length),x=new oe,v=new b,_=new b,E=new b,A=new re,C=new st;return d.forEach((T,y)=>{x.position.copy(T.pos).addScaledVector(T.normal,-.002),v.copy(T.dir).normalize(),_.crossVectors(v,T.normal).normalize(),E.crossVectors(_,v).normalize(),A.makeBasis(_,v,E),x.quaternion.setFromRotationMatrix(A);const w=T.scale*(.85+n()*.22);x.scale.set(w,w,w),x.updateMatrix(),p.setMatrixAt(y,x.matrix);const L=.96+n()*.04;C.setRGB(L,L*.985,L*.96),p.setColorAt(y,C)}),p.castShadow=!0,p.receiveShadow=!0,i.add(p),i}buildLayeredTail(t,e){const n=this.createCurvedFeatherGeo(.056,.23,.032),i=this.createCurvedFeatherGeo(.05,.17,.022);for(let o=-4;o<=4;o++){const r=new I(n,Math.abs(o)===4?e:t);r.rotation.x=-Math.PI*.56+Math.abs(o)*.025,r.rotation.z=o*.12,r.position.set(o*.011,.02-Math.abs(o)*.004,-.02),r.castShadow=!0,this.tailPivot.add(r)}for(let o=-2;o<=2;o++){const r=new I(i,t);r.rotation.x=-Math.PI*.5,r.rotation.z=o*.13,r.position.set(o*.013,.042,.01),this.tailPivot.add(r)}}buildArticulatedNeckAndHead(t,e,n,i,o,r,a,c,l){this.neck0.position.set(0,.34,.145),this.torsoPivot.add(this.neck0);const h=new I(new $t(.115,20,16),t);h.scale.set(1.02,.92,1.08),h.castShadow=!0,this.neck0.add(h);const u=new I(new Be(.098,.028,14,28),c);u.rotation.x=Math.PI/2+.22,u.position.set(0,.032,.008),u.castShadow=!0,this.neck0.add(u);const d=new I(new $t(.038,12,10),c);d.scale.set(1.15,.85,.95),d.position.set(0,.012,-.1),d.castShadow=!0,this.neck0.add(d),this.scarfAnchor.position.set(0,.012,-.118),this.neck0.add(this.scarfAnchor);const f=(ct,mt,Pt)=>{const Ft=new At,D=new I(new Gt(Pt,mt,ct,20,6),t);D.position.y=ct*.5,D.castShadow=!0,D.receiveShadow=!0,Ft.add(D);const jt=new I(new $t(Pt*1.02,16,12),t);return jt.position.y=ct,Ft.add(jt),Ft};this.neck0.add(f(.135,.092,.072)),this.neck0.rotation.x=-.26,this.neck1.position.set(0,.135,0),this.neck1.add(f(.145,.072,.062)),this.neck1.rotation.x=.5,this.neck0.add(this.neck1),this.neck2.position.set(0,.145,0),this.neck2.add(f(.12,.062,.058)),this.neck2.rotation.x=-.22,this.neck1.add(this.neck2);const g=this.createCurvedFeatherGeo(.034,.088,.028);for(let ct=0;ct<5;ct++){const mt=new I(g,e);mt.position.set((ct%2===0?1:-1)*.01,.03+ct*.022,-.054),mt.rotation.x=-Math.PI*.78,mt.rotation.z=(ct%2===0?1:-1)*.12,this.neck1.add(mt)}this.headPivot.position.set(0,.12,.015),this.neck2.add(this.headPivot);const M=new $t(.088,24,18);M.scale(.88,.94,1.18);const m=new I(M,t);m.position.set(0,.024,.018),m.castShadow=!0,m.receiveShadow=!0,this.headPivot.add(m),this.crestGroup.position.set(0,.102,-.028);const p=this.createCurvedFeatherGeo(.03,.105,.042);for(const ct of[{rx:-1.18,rz:0,s:1.12},{rx:-1.36,rz:.22,s:.88},{rx:-1.34,rz:-.22,s:.88}]){const mt=new I(p,e);mt.rotation.set(ct.rx,0,ct.rz),mt.scale.setScalar(ct.s),mt.castShadow=!0,this.crestGroup.add(mt)}this.headPivot.add(this.crestGroup);const x=new At;x.position.set(0,.024,.092),x.rotation.x=.08;const v=.345,_=28,E=20,A=[],C=[],T=[],y=new st("#f6c96b"),w=new st("#f19d42"),L=new st("#e36e38"),N=new st("#d64f2c"),U=new st;for(let ct=0;ct<=_;ct++){const mt=ct/_,Pt=mt*v,Ft=Math.pow(Math.max(0,1-Math.pow(mt,5.2)),.48),D=.044*(1-.18*mt)*Ft+.002,jt=.038*(1-.62*mt)*Ft+.002,et=mt>.82?Math.pow((mt-.82)/.18,2.2)*.036:0,it=-mt*mt*.012-et;for(let J=0;J<=E;J++){const nt=J/E*Math.PI*2,Y=Math.cos(nt),R=Math.sin(nt),S=R>.65?Math.pow((R-.65)/.35,1.6)*.008*(1-mt*.6):0,F=R>=0?Math.pow(R,.82)*jt+S:R*jt*.2;A.push(Y*D,it+F,Pt),U.copy(y).lerp(w,gt.smoothstep(mt,.08,.72)),R>.68&&U.lerp(L,(R-.68)/.32*.55),U.lerp(N,gt.smoothstep(mt,.78,1)),C.push(U.r,U.g,U.b)}}const k=E+1;for(let ct=0;ct<_;ct++)for(let mt=0;mt<E;mt++){const Pt=ct*k+mt;T.push(Pt,Pt+k,Pt+1,Pt+1,Pt+k,Pt+k+1)}const W=new ve;W.setAttribute("position",new te(A,3)),W.setAttribute("color",new te(C,3)),W.setIndex(T),W.computeVertexNormals();const q=new I(W,n);q.castShadow=!0,q.receiveShadow=!0,x.add(q),this.jawPivot.position.set(0,-.006,.002),x.add(this.jawPivot);const V=[new b(.038,0,-.005),new b(.033,-.008,.14),new b(.022,-.015,.27),new b(0,-.02,.328),new b(-.022,-.015,.27),new b(-.033,-.008,.14),new b(-.038,0,-.005)],G=new I(new ai(new oi(V),30,.0082,8,!1),i);G.castShadow=!0,this.jawPivot.add(G);const rt=new $t(1,28,22),dt=rt.attributes.position;for(let ct=0;ct<dt.count;ct++){const mt=dt.getX(ct),Pt=dt.getY(ct),D=(dt.getZ(ct)+1)*.5,jt=Math.pow(Math.sin(Math.pow(D,.78)*Math.PI),.72)*.056+.005,it=Math.pow(Math.sin(Math.pow(D,.85)*Math.PI),.65)*.128,J=Pt>0?Pt*.014:Pt*it,nt=D*.33-.032;dt.setXYZ(ct,mt*jt,J-.004,nt)}rt.computeVertexNormals();const _t=new I(rt,o);_t.name="gularPouch",_t.castShadow=!0,_t.receiveShadow=!0,this.jawPivot.add(_t),this.headPivot.add(x);const ht=new yt({map:l.eyeIrisMap,roughness:.1,metalness:.02}),wt=new He({color:"#ffffff",roughness:.02,metalness:0,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.18}),X=new yt({color:"#f2ba58",roughness:.62}),ot=new yt({color:"#f5ead6",roughness:.74});for(const ct of[1,-1]){const mt=new At;mt.position.set(ct*.055,.048,.072),mt.rotation.y=ct*.54;const Pt=new I(new Be(.0255,.0052,10,22),X);Pt.position.z=.002,mt.add(Pt);const Ft=ct===1?this.leftEyePivot:this.rightEyePivot,D=new I(new $t(.024,20,16),ht);D.rotation.y=-Math.PI/2,Ft.add(D);const jt=new I(new $t(.0252,16,12),wt);Ft.add(jt),mt.add(Ft);const et=new I(new as(.0065,.026,4,8),t);et.rotation.z=Math.PI/2+ct*.18,et.position.set(0,.029,.008),mt.add(et);const it=new I(new $t(.0262,16,10,0,Math.PI*2,0,Math.PI*.52),ot);it.rotation.x=-.88,mt.add(it),this.upperEyelids.push(it);const J=new I(new $t(.026,16,10,0,Math.PI*2,Math.PI*.48,Math.PI*.52),ot);J.rotation.x=.8,mt.add(J),this.lowerEyelids.push(J),this.headPivot.add(mt)}const ft=new At;ft.position.set(0,.092,.044),ft.rotation.x=-.56;const lt=new He({color:"#eb9d34",roughness:.06,metalness:.14,clearcoat:1,transparent:!0,opacity:.76});for(const ct of[-1,1]){const mt=new At;mt.position.set(ct*.042,0,.015),mt.rotation.y=ct*.22;const Pt=new I(new Gt(.029,.031,.022,20,1,!0),r);Pt.rotation.x=Math.PI/2,Pt.castShadow=!0,mt.add(Pt);const Ft=new I(new Be(.029,.0046,8,20),r);Ft.position.z=.011,mt.add(Ft);const D=new I(new Be(.03,.0065,8,18),a);D.position.z=-.01,mt.add(D);const jt=new I(new $t(.027,16,12),lt);jt.scale.set(1,1,.35),jt.position.z=.008,mt.add(jt),ft.add(mt)}const xt=new I(new Ut(.032,.014,.008),a);xt.position.set(0,0,.018),ft.add(xt);const zt=new I(new Be(.084,.009,8,28),a);zt.rotation.x=Math.PI/2,zt.scale.set(.95,1.15,1),zt.position.set(0,-.01,-.048),ft.add(zt),this.headPivot.add(ft)}initScarfRibbons(t){const e=[{count:14,segLen:.044,width:.072},{count:11,segLen:.04,width:.054}];for(const n of e){const i=[],o=[];for(let d=0;d<n.count;d++){const f=new b(0,1.27-d*.01,-.22-d*n.segLen);i.push(f),o.push(f.clone())}const r=n.count*2,a=new Float32Array(r*3),c=new Float32Array(r*2),l=[];for(let d=0;d<n.count;d++){const f=d/(n.count-1);if(c[d*4]=0,c[d*4+1]=f,c[d*4+2]=1,c[d*4+3]=f,d<n.count-1){const g=d*2;l.push(g,g+1,g+2,g+1,g+3,g+2)}}const h=new ve;h.setAttribute("position",new ye(a,3)),h.setAttribute("uv",new ye(c,2)),h.setIndex(l);const u=new I(h,t);u.castShadow=!0,u.frustumCulled=!1,this.group.add(u),this.scarfRibbons.push({nodes:i,prevNodes:o,segLen:n.segLen,width:n.width,mesh:u,geometry:h})}}buildWingRig(t,e,n,i){const o=new At,r=new At,a=new At,c=[],l=new I(new $t(.078,18,14),e);l.scale.set(.82,1.05,1.32),l.position.set(0,.01,-.01),l.castShadow=!0,o.add(l);const h=[new H(.062,0),new H(.066,.07),new H(.056,.17),new H(.048,Qs)],u=new I(new Un(h,18),e);u.scale.set(.76,1,1.38),u.castShadow=!0,o.add(u);const d=new I(new $t(.049,16,12),e);d.position.y=Qs,d.scale.set(.84,1.05,1.24),o.add(d);const f=this.createCurvedFeatherGeo(.076,.185,.024);for(let _=0;_<7;_++){const E=new I(f,n);E.position.set(0,.02+_*.036,-.042),E.rotation.set(-.68-_*.05,0,0),E.castShadow=!0,o.add(E)}const g=[new H(.048,0),new H(.044,.09),new H(.036,.18),new H(.028,or)],M=new I(new Un(g,16),e);M.scale.set(.74,1,1.32),M.castShadow=!0,r.add(M);const m=this.createCurvedFeatherGeo(.062,.2,.026);for(let _=0;_<7;_++){const E=new I(m,_>=5?i:n);E.position.set(0,.015+_*.032,-.034),E.rotation.set(-1.35-_*.05,0,0),E.castShadow=!0,r.add(E)}const p=new I(new $t(.032,14,10),e);p.scale.set(.95,.78,1.25),p.castShadow=!0,a.add(p);const x=this.createCurvedFeatherGeo(.02,.062,.038);for(let _=-1;_<=1;_++){const E=new I(x,n);E.position.set(t*.008,.014,_*.015),E.rotation.set(1.75,0,-t*.35),a.add(E)}const v=this.createCurvedFeatherGeo(.046,.245,.036);for(let _=0;_<5;_++){const E=new I(v,i);E.position.set(t*(.016+_*.004),-.008-_*.006,-.018-_*.01),E.rotation.set(-2.02-_*.07,t*(.18+_*.05),-t*(.28+_*.05)),E.scale.setScalar(.96-_*.08),E.castShadow=!0,a.add(E),c.push(E)}return this.group.add(o,r,a),{side:t,shoulderLocal:new b(t*.165,.265,.095),upperGroup:o,forearmGroup:r,handGroup:a,primaryQuills:c}}buildLegRig(t,e,n){const i=new At,o=new I(new $t(.076,16,12),e);o.castShadow=!0,i.add(o);const r=[new H(.074,0),new H(.07,.08),new H(.058,.18),new H(.042,.25),new H(.028,.285)],a=new I(new Un(r,16),e);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const c=new I(new Gt(.022,.028,.17,14),n);c.position.y=.345,c.castShadow=!0,i.add(c);const l=new I(new $t(.025,14,10),n);l.position.y=sr,i.add(l);const h=new At,u=new I(new Gt(.016,.022,$s,14),n);u.position.y=$s*.5,u.castShadow=!0,h.add(u);const d=new At,f=new I(new $t(.02,12,10),n);f.position.set(0,.012,0),d.add(f);const g=new yt({color:"#3b2c22",roughness:.36}),M=new He({color:"#eb7d28",roughness:.44,clearcoat:.28,side:we}),m=[-.4,0,.4],p=[.112,.128,.112],x=[];m.forEach((C,T)=>{const y=p[T],w=new I(new as(.01,y,6,8),n);w.rotation.x=Math.PI/2,w.rotation.z=-C,w.position.set(Math.sin(C)*y*.5,.008,Math.cos(C)*y*.5),w.castShadow=!0,d.add(w);const L=new b(Math.sin(C)*(y+.01),.006,Math.cos(C)*(y+.01));x.push(L);const N=new I(new We(.007,.024,6),g);N.rotation.x=Math.PI*.62,N.rotation.z=-C,N.position.copy(L).add(new b(Math.sin(C)*.008,-.002,Math.cos(C)*.008)),d.add(N)});const v=new I(new as(.0085,.048,6,8),n);v.rotation.x=Math.PI/2,v.position.set(0,.008,-.034),d.add(v);const _=new ve,E=new Float32Array([0,.007,0,x[0].x*.92,.005,x[0].z*.92,x[1].x*.92,.005,x[1].z*.92,0,.007,0,x[1].x*.92,.005,x[1].z*.92,x[2].x*.92,.005,x[2].z*.92]);_.setAttribute("position",new ye(E,3)),_.computeVertexNormals();const A=new I(_,M);return A.castShadow=!0,d.add(A),this.group.add(i,h,d),{side:t,hipLocal:new b(t*.118,.022,.005),upperGroup:i,lowerGroup:h,footGroup:d}}triggerBellReaction(){this.happyBounce=1,this.pouchSpring.impulse(-3.2),this.crestSpring.impulse(5.5)}update(t,e,n){const i=Math.min(t,.04),o=n.crankAngle,r=!n.isCoasting&&n.speed>.05,a=Math.sin(e*2.4)*.012,c=r?Math.sin(o)*.045:0,l=this.bodyBobSpring.step(n.roadBump*1.3+(r?Math.abs(Math.sin(o))*.014:0),i);this.happyBounce>0&&(this.happyBounce=Math.max(0,this.happyBounce-i*1.15));const h=Math.sin(this.happyBounce*Math.PI)*.11;this.torsoPivot.position.set(c*.16,.922+l+a*.35+h*.22,-.25),this.torsoPivot.rotation.set(.15-h*.45+a*.5,-n.steerAngle*.2+c*.38,c*.65),this.tailPivot.rotation.x=.08+Math.sin(e*3.8)*.04+h*1.6,this.tailPivot.rotation.y=-c*1.1;const u=gt.clamp(n.steerAngle*.95,-.45,.45),d=-l*2.8-a*1;this.neck0.rotation.x=-.26+d*.3-h*.22,this.neck0.rotation.y=u*.32,this.neck1.rotation.x=.5-d*.4+h*.32,this.neck1.rotation.y=u*.34,this.neck2.rotation.x=-.22+Math.sin(e*1.7)*.04,this.neck2.rotation.y=u*.34,this.headPivot.rotation.set(.04-h*.38+Math.sin(e*1.3)*.03,Math.sin(e*.75)*.1+u*.3,-n.leanAngle*.58+Math.sin(e*.9)*.04);const f=n.roadBump*16+(r?Math.cos(o*2)*.12:0)+Math.abs(n.leanAngle)*.2,g=this.pouchSpring.step(f,i);if(this.pouchMesh){const v=gt.clamp(1+g*.16,.88,1.16),_=1/Math.sqrt(v);this.pouchMesh.scale.set(_,v,1),this.pouchMesh.rotation.z=gt.clamp(n.leanAngle*.42+g*.08,-.22,.22)}const M=this.happyBounce>0?Math.max(0,Math.sin(this.happyBounce*Math.PI*3))*.22:0;this.jawPivot.rotation.x=.018+M+Math.max(0,Math.sin(e*.6)-.88)*.22;const m=this.crestSpring.step(n.speed*.08+Math.sin(e*6.5)*.06,i);this.crestGroup.rotation.x=-m*.5,this.blinkTimer-=i,this.blinkTimer<=0&&(this.blinkPhase+=i*7.5,this.blinkPhase>=Math.PI&&(this.blinkPhase=0,this.blinkTimer=2.6+Math.random()*3.4));const p=Math.sin(this.blinkPhase);for(const v of this.upperEyelids)v.rotation.x=gt.lerp(-.88,.02,p);for(const v of this.lowerEyelids)v.rotation.x=gt.lerp(.8,-.02,p);const x=Math.sin(e*1.15)*.14+u*.24;this.leftEyePivot.rotation.y=x,this.rightEyePivot.rotation.y=x,this.torsoPivot.updateMatrixWorld(!0),this.group.updateMatrixWorld(!0),this.invGroupMat.copy(this.group.matrixWorld).invert();for(const v of this.legs){this.tmpRoot.copy(v.hipLocal).applyMatrix4(this.torsoPivot.matrixWorld).applyMatrix4(this.invGroupMat);const _=v.side===1?n.leftPedal:n.rightPedal;this.tmpTarget.copy(_),this.tmpTarget.y+=.012,this.tmpTarget.z-=.042,this.tmpPole.set(v.side*.34,.26,1).normalize(),kc(this.tmpRoot,this.tmpTarget,sr,$s,this.tmpPole,this.tmpMid,this.tmpEnd),this.tmpSide.set(v.side,0,0),Ks(v.upperGroup,this.tmpRoot,this.tmpMid,sr,this.tmpSide),Ks(v.lowerGroup,this.tmpMid,this.tmpEnd,$s,this.tmpSide),v.footGroup.position.copy(this.tmpEnd);const E=r?Math.sin(o+(v.side===1?Math.PI:0))*.12:.02;v.footGroup.rotation.set(E,v.side*.06,0)}for(const v of this.wings){this.tmpRoot.copy(v.shoulderLocal).applyMatrix4(this.torsoPivot.matrixWorld).applyMatrix4(this.invGroupMat);const _=v.side===1?n.leftGrip:n.rightGrip;this.tmpTarget.copy(_),this.tmpTarget.y+=.012,this.tmpPole.set(v.side*.9,-.22,-.45).normalize(),kc(this.tmpRoot,this.tmpTarget,Qs,or,this.tmpPole,this.tmpMid,this.tmpEnd),this.tmpSide.set(-1,0,0),Ks(v.upperGroup,this.tmpRoot,this.tmpMid,Qs,this.tmpSide),Ks(v.forearmGroup,this.tmpMid,this.tmpEnd,or,this.tmpSide),v.handGroup.position.copy(this.tmpEnd),v.handGroup.rotation.set(.08+h*.25,n.steerAngle*.85,-v.side*(.12+h*.25)),v.primaryQuills.forEach((E,A)=>{const C=Math.sin(e*9+A*.85+v.side)*(.022+n.speed*.015);E.rotation.x=-2.02-A*.07+C})}this.updateScarfPhysics(i,e,n)}updateScarfPhysics(t,e,n){this.scarfAnchor.getWorldPosition(this.tmpWorldA);const i=this.tmpWorldA.clone().applyMatrix4(this.invGroupMat);this.scarfRibbons.forEach((o,r)=>{const{nodes:a,prevNodes:c,segLen:l,width:h,geometry:u}=o;a[0].copy(i),a[0].x+=r===0?.016:-.016,c[0].copy(a[0]);const d=1.9+n.speed*2.25,f=-n.leanAngle*3.5+(r===0?.36:-.32);for(let x=1;x<a.length;x++){const v=a[x],_=c[x],E=(v.x-_.x)*.91,A=(v.y-_.y)*.91,C=(v.z-_.z)*.91;_.copy(v);const T=e*(8.5+r*1.4)-x*.62,y=Math.sin(T)*(.62+x*.14),w=Math.cos(T*1.25+r*2.1)*(.45+x*.08),L=t*t;v.x+=E+(f+y)*L*6.5,v.y+=A+(-2.3+w)*L*5.2,v.z+=C+-d*L*9.5}for(let x=0;x<5;x++){a[0].copy(i),a[0].x+=r===0?.016:-.016;for(let v=1;v<a.length;v++){const _=a[v-1],E=a[v],A=E.x-_.x,C=E.y-_.y,T=E.z-_.z,y=Math.hypot(A,C,T)||1e-5,w=(y-l)/y;v===1?(E.x-=A*w,E.y-=C*w,E.z-=T*w):(_.x+=A*w*.45,_.y+=C*w*.45,_.z+=T*w*.45,E.x-=A*w*.55,E.y-=C*w*.55,E.z-=T*w*.55),E.z>-.36&&E.y<1.28&&(E.y=Math.max(E.y,1.26))}}const g=u.attributes.position,M=new b,m=new b,p=new b(0,1,0);for(let x=0;x<a.length;x++){x<a.length-1&&m.subVectors(a[x+1],a[x]).normalize(),M.crossVectors(m,p),M.lengthSq()<1e-4&&M.set(1,0,0),M.normalize();const v=Math.sin(e*5-x*.4+r)*.32,_=h*.5*(.74+.34*(x/(a.length-1))),E=M.x*Math.cos(v)*_,A=Math.sin(v)*_*.52,C=M.z*Math.cos(v)*_,T=a[x];g.setXYZ(x*2,T.x-E,T.y-A,T.z-C),g.setXYZ(x*2+1,T.x+E,T.y+A,T.z+C)}g.needsUpdate=!0,u.computeVertexNormals()})}}class qg{group=new At;flyers=[];perchGull;perchHead;perchWingL;perchWingR;perchBasePos;startleTimer=0;constructor(t){this.perchBasePos=t.clone();const e=new yt({color:"#f7f3eb",roughness:.65}),n=new yt({color:"#8e9ea8",roughness:.62}),i=new yt({color:"#24292e",roughness:.5}),o=new yt({color:"#f0b13a",roughness:.42}),r=new yt({color:"#141414",roughness:.15}),a=[{radius:2.85,altitude:3.55,speed:.46,phase:.4},{radius:2.15,altitude:4.15,speed:-.38,phase:3.1}];for(const f of a){const g=new At,M=new I(new $t(.085,12,10),e);M.scale.set(.62,.56,1.85),M.castShadow=!0,g.add(M);const m=new I(new $t(.052,10,8),e);m.position.set(0,.025,.14),g.add(m);const p=new I(new We(.015,.068,6),o);p.rotation.x=Math.PI/2,p.position.set(0,.018,.205),g.add(p);const x=new I(new Ut(.11,.012,.12),e);x.position.set(0,.01,-.17),g.add(x);const v=A=>{const C=new At;C.position.set(A*.04,.02,.02);const T=new I(new Ut(.24,.014,.11),n);T.position.set(A*.12,0,-.01),T.castShadow=!0,C.add(T);const y=new I(new Ut(.2,.011,.082),i);return y.position.set(A*.31,-.01,-.035),y.rotation.y=-A*.24,y.castShadow=!0,C.add(y),C},_=v(1),E=v(-1);g.add(_,E),this.group.add(g),this.flyers.push({root:g,leftWing:_,rightWing:E,...f})}this.perchGull=new At,this.perchGull.position.copy(this.perchBasePos);for(const f of[-.026,.026]){const g=new I(new Gt(.006,.006,.085,6),o);g.position.set(f,.042,0),this.perchGull.add(g)}const c=new I(new $t(.075,14,12),e);c.scale.set(.82,.85,1.38),c.position.set(0,.125,-.01),c.rotation.x=.22,c.castShadow=!0,this.perchGull.add(c);const l=new I(new Ut(.065,.014,.1),i);l.position.set(0,.095,-.125),l.rotation.x=-.32,this.perchGull.add(l);const h=f=>{const g=new At;g.position.set(f*.056,.145,0);const M=new I(new $t(.055,10,8),n);return M.scale.set(.32,.72,1.65),M.position.set(f*.008,-.015,-.03),M.castShadow=!0,g.add(M),g};this.perchWingL=h(1),this.perchWingR=h(-1),this.perchGull.add(this.perchWingL,this.perchWingR),this.perchHead=new At,this.perchHead.position.set(0,.195,.055);const u=new I(new $t(.05,12,10),e);u.castShadow=!0,this.perchHead.add(u);const d=new I(new We(.014,.058,6),o);d.rotation.x=Math.PI/2,d.position.set(0,-.005,.068),this.perchHead.add(d);for(const f of[-.036,.036]){const g=new I(new $t(.008,8,6),r);g.position.set(f,.012,.028),this.perchHead.add(g)}this.perchGull.add(this.perchHead),this.group.add(this.perchGull)}triggerStartle(){this.startleTimer=1.25}update(t,e,n){for(const a of this.flyers){const c=e*a.speed+a.phase,l=Math.cos(c)*a.radius,h=Math.sin(c)*a.radius,u=a.altitude+Math.sin(e*.9+a.phase)*.22;a.root.position.set(l,u,h);const d=Math.sign(a.speed),f=-Math.sin(c)*d,g=Math.cos(c)*d;a.root.rotation.set(0,Math.atan2(f,g),-d*.24);const M=(e+a.phase*2)%5,m=M<2.1?Math.sin(M*11)*.55:.14;a.leftWing.rotation.z=m,a.rightWing.rotation.z=-m}const i=n.x-this.perchBasePos.x,o=n.z-this.perchBasePos.z,r=Math.atan2(i,o);if(this.perchGull.rotation.y=r*.32,this.perchHead.rotation.y=r*.68+Math.sin(e*2.1)*.06,this.perchHead.rotation.z=Math.sin(e*1.4)*.12,this.startleTimer>0){this.startleTimer=Math.max(0,this.startleTimer-t);const a=1-this.startleTimer/1.25,c=Math.sin(Math.min(a*1.4,1)*Math.PI)*.22;this.perchGull.position.set(this.perchBasePos.x,this.perchBasePos.y+c,this.perchBasePos.z);const l=Math.sin(e*32)*.72+.45;this.perchWingL.rotation.z=l,this.perchWingR.rotation.z=-l}else this.perchGull.position.copy(this.perchBasePos),this.perchWingL.rotation.z=gt.lerp(this.perchWingL.rotation.z,0,Math.min(1,t*8)),this.perchWingR.rotation.z=gt.lerp(this.perchWingR.rotation.z,0,Math.min(1,t*8))}}class Zg{constructor(t){this.cb=t;for(const e of this.camButtons)e.addEventListener("click",()=>{const n=e.dataset.cam;this.setActiveCamera(n),this.cb.onCameraChange(n)});for(const e of this.moodButtons)e.addEventListener("click",()=>{const n=e.dataset.mood;this.setActiveMood(n),this.cb.onMoodChange(n)});this.playBtn.addEventListener("click",()=>{const e=this.cb.onTogglePlay();this.setPlaying(e)}),this.slowmoBtn.addEventListener("click",()=>{const e=this.cb.onToggleSlowMo();this.slowmoBtn.classList.toggle("active",e),this.slowmoBtn.textContent=e?"🎞️ 0.35× 慢放":"🎞️ 慢动作"}),document.getElementById("bell-btn").addEventListener("click",()=>{this.cb.onRingBell()}),this.audioBtn.addEventListener("click",()=>{const e=this.cb.onToggleAudio();this.audioBtn.classList.toggle("active",e),this.audioBtn.textContent=e?"🔊 音效开":"🔇 音效"}),this.toggleUiBtn.addEventListener("click",()=>{this.toggleUiClean()}),window.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const n=e.key.toLowerCase();if(n==="1")this.selectCamera("follow");else if(n==="2")this.selectCamera("overview");else if(n==="3")this.selectCamera("portrait");else if(n==="4")this.selectCamera("drivetrain");else if(n==="5")this.selectCamera("orbit");else if(n===" "){e.preventDefault();const i=this.cb.onTogglePlay();this.setPlaying(i)}else n==="b"?this.cb.onRingBell():n==="h"&&this.toggleUiClean()})}fpsEl=document.getElementById("fps-readout");playBtn=document.getElementById("play-btn");slowmoBtn=document.getElementById("slowmo-btn");audioBtn=document.getElementById("audio-btn");toggleUiBtn=document.getElementById("toggle-ui-btn");camButtons=Array.from(document.querySelectorAll("#camera-group .hud-btn"));moodButtons=Array.from(document.querySelectorAll("#mood-group .hud-btn"));frameCount=0;fpsAccum=0;selectCamera(t){this.setActiveCamera(t),this.cb.onCameraChange(t)}setActiveCamera(t){for(const e of this.camButtons)e.classList.toggle("active",e.dataset.cam===t)}setActiveMood(t){for(const e of this.moodButtons)e.classList.toggle("active",e.dataset.mood===t)}setPlaying(t){this.playBtn.textContent=t?"⏸ 暂停":"▶ 继续",this.playBtn.classList.toggle("active",!t)}setUiHidden(t){document.body.classList.toggle("ui-hidden",t),this.toggleUiBtn.textContent=t?"显示控制":"纯净画面"}toggleUiClean(){const t=!document.body.classList.contains("ui-hidden");this.setUiHidden(t)}hideLoader(){const t=document.getElementById("loading-overlay");t&&t.classList.add("ready")}tickFps(t){if(this.frameCount++,this.fpsAccum+=t,this.fpsAccum>=.45){const e=Math.round(this.frameCount/this.fpsAccum);this.fpsEl.textContent=`${e} FPS`,this.frameCount=0,this.fpsAccum=0}}}class jg{points;count=48;positions;velocities;ages;sizes;spawnIdx=0;spawnAccum=0;constructor(){this.positions=new Float32Array(this.count*3),this.velocities=new Float32Array(this.count*3),this.ages=new Float32Array(this.count).fill(99),this.sizes=new Float32Array(this.count);const t=new ve;t.setAttribute("position",new ye(this.positions,3)),t.setAttribute("aSize",new ye(this.sizes,1)),t.setAttribute("aAge",new ye(this.ages,1));const e=new Ae({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new st("#ead4b0")}},vertexShader:`
        attribute float aSize;
        attribute float aAge;
        varying float vLife;
        void main() {
          vLife = clamp(1.0 - aAge / 1.15, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * (1.0 + (1.0 - vLife) * 1.8) * (42.0 / max(-mv.z, 0.5));
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying float vLife;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float alpha = smoothstep(0.5, 0.08, d) * vLife * 0.28;
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `});this.points=new yl(t,e),this.points.frustumCulled=!1}update(t,e,n,i){for(this.spawnAccum+=t*i*14;this.spawnAccum>=1&&i>.25;){this.spawnAccum-=1;const o=this.spawnIdx;this.spawnIdx=(this.spawnIdx+1)%this.count,this.positions[o*3]=e.x+(Math.random()-.5)*.06,this.positions[o*3+1]=e.y+.03+Math.random()*.04,this.positions[o*3+2]=e.z+(Math.random()-.5)*.06,this.velocities[o*3]=n.x*.28+(Math.random()-.5)*.14,this.velocities[o*3+1]=.16+Math.random()*.18,this.velocities[o*3+2]=n.z*.28+(Math.random()-.5)*.14,this.ages[o]=0,this.sizes[o]=.7+Math.random()*1.1}for(let o=0;o<this.count;o++)this.ages[o]<1.2&&(this.ages[o]+=t,this.positions[o*3]+=this.velocities[o*3]*t,this.positions[o*3+1]+=this.velocities[o*3+1]*t,this.positions[o*3+2]+=this.velocities[o*3+2]*t,this.velocities[o*3+1]*=.96);this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aAge.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0}}class Kg{renderer;scene=new Ml;camera;controls;environment;post;diorama;bicycle;pelican;seagulls;dustTrail=new jg;track=new ag;audio=new dg;hud;isMobile;isPortrait=!1;cameraMode="follow";playing=!0;slowMo=!1;elapsed=0;trackDistance=2.6;baseSpeed=1.62;camTargetPos=new b;camTargetLook=new b;smoothLook=new b;rearWheelWorld=new b;backDir=new b;lastTime=performance.now();constructor(){const t=document.getElementById("app"),e=window.innerWidth,n=window.innerHeight;this.isMobile=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(navigator.userAgent)||window.matchMedia("(pointer: coarse)").matches||e<768,this.isPortrait=n>e,this.renderer=new W0({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.isMobile?1.5:2)),this.renderer.setSize(e,n),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xc,this.renderer.toneMapping=Jr,this.renderer.toneMappingExposure=1.08,t.appendChild(this.renderer.domElement),this.camera=new Ze(this.isPortrait?50:38,e/n,.08,160),this.camera.position.set(5.6,3.6,5.8),this.controls=new Y0(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!this.isMobile,this.controls.rotateSpeed=this.isMobile?.85:1,this.controls.minDistance=.75,this.controls.maxDistance=20,this.controls.maxPolarAngle=Math.PI*.495,this.controls.target.set(0,.75,0);const i=document.getElementById("touch-hint"),o=()=>i?.classList.add("fade-out");window.setTimeout(o,4200),this.renderer.domElement.addEventListener("pointerdown",o,{once:!0}),this.controls.addEventListener("start",()=>{this.cameraMode!=="orbit"&&(this.cameraMode="orbit",this.hud.setActiveCamera("orbit"))});const r=Ag();this.environment=new Rg(this.scene,this.renderer,this.isMobile),this.diorama=new Wg(r,this.track),this.scene.add(this.diorama.group),this.bicycle=new Xg(r),this.pelican=new Yg(r),this.bicycle.leanPivot.add(this.pelican.group),this.scene.add(this.bicycle.root),this.seagulls=new qg(this.diorama.benchPerchPos),this.scene.add(this.seagulls.group),this.scene.add(this.dustTrail.points),this.post=new kg(this.renderer,this.scene,this.camera,e,n,this.isMobile),this.applyMood("golden"),this.hud=new Zg({onCameraChange:a=>this.setCameraMode(a),onMoodChange:a=>this.applyMood(a),onTogglePlay:()=>(this.playing=!this.playing,this.playing),onToggleSlowMo:()=>(this.slowMo=!this.slowMo,this.slowMo),onRingBell:()=>this.triggerBell(),onToggleAudio:()=>this.audio.toggle()}),window.addEventListener("resize",()=>this.handleResize());for(let a=0;a<40;a++)this.stepSimulation(1/60,!1);this.snapCameraImmediate(),window.__PELICAN_STUDIO__={setCamera:a=>{this.setCameraMode(a),this.hud.setActiveCamera(a),this.snapCameraImmediate(),this.post.render(this.elapsed)},setMood:a=>{this.applyMood(a),this.hud.setActiveMood(a),this.post.render(this.elapsed)},setPaused:a=>{this.playing=!a,this.hud.setPlaying(this.playing)},setDistance:a=>{this.trackDistance=a;for(let c=0;c<20;c++)this.stepSimulation(1/60,!1);this.snapCameraImmediate(),this.post.render(this.elapsed)},setOrbitPose:(a,c)=>{this.cameraMode="orbit",this.hud.setActiveCamera("orbit"),this.camera.position.set(a[0],a[1],a[2]),this.controls.target.set(c[0],c[1],c[2]),this.controls.update(),this.post.render(this.elapsed)},triggerBell:()=>this.triggerBell(),setUiHidden:a=>this.hud.setUiHidden(a),stepFrames:a=>{for(let c=0;c<a;c++)this.stepSimulation(1/60,!1);this.updateCamera(1/60),this.post.render(this.elapsed)}},this.hud.hideLoader(),this.animate()}applyMood(t){const e=this.environment.applyMood(t);this.diorama.setLampFactor(e.lampFactor),this.bicycle.setLampFactor(e.lampFactor),this.diorama.water.syncLighting(e.sunDir,e.sunColor,e.hemiSky,e.waterShallow,e.waterDeep,e.lampFactor),this.post.setMood(t)}setCameraMode(t){this.cameraMode=t,t==="orbit"&&this.controls.target.copy(this.smoothLook)}triggerBell(){this.audio.ringBell(),this.bicycle.triggerBell(),this.pelican.triggerBellReaction(),this.seagulls.triggerStartle()}computeDesiredCamera(){const t=this.bicycle.root.position,e=new b(0,0,1).applyQuaternion(this.bicycle.root.quaternion).normalize(),n=new b(-1,0,0).applyQuaternion(this.bicycle.root.quaternion).normalize(),i=n.clone().negate(),o=this.isPortrait?1.32:1;if(this.cameraMode==="follow")this.camTargetPos.copy(t).addScaledVector(e,1.95*o).addScaledVector(n,2.15*o).add(new b(0,1.38*(this.isPortrait?1.15:1),0)),this.camTargetLook.copy(t).add(new b(0,this.isPortrait?.86:.96,0)).addScaledVector(e,.12);else if(this.cameraMode==="overview"){const r=Math.sin(this.elapsed*.14)*.55,a=this.isPortrait?1.48:1;this.camTargetPos.set((6.7+r)*a,5.4*(this.isPortrait?1.38:1),(7.1-r*.5)*a),this.camTargetLook.set(0,this.isPortrait?.05:.25,.1)}else if(this.cameraMode==="portrait")this.camTargetPos.copy(t).addScaledVector(e,1.38*o).addScaledVector(i,.92*o).add(new b(0,1.48,0)),this.camTargetLook.copy(t).add(new b(0,1.32,0)).addScaledVector(e,.22);else if(this.cameraMode==="drivetrain"){const r=this.isPortrait?1.36:1;this.camTargetPos.copy(t).addScaledVector(n,1.32*r).addScaledVector(e,-.18).add(new b(0,.56,0)),this.camTargetLook.copy(t).add(new b(0,.44,0)).addScaledVector(e,-.22)}}snapCameraImmediate(){this.cameraMode!=="orbit"&&(this.computeDesiredCamera(),this.camera.position.copy(this.camTargetPos),this.smoothLook.copy(this.camTargetLook),this.camera.lookAt(this.smoothLook),this.controls.target.copy(this.smoothLook))}updateCamera(t){if(this.cameraMode==="orbit"){this.controls.update();return}this.computeDesiredCamera();const e=1-Math.exp(-t*(this.cameraMode==="drivetrain"||this.cameraMode==="portrait"?10:4.2)),n=1-Math.exp(-t*9.5);this.camera.position.lerp(this.camTargetPos,e),this.smoothLook.lerp(this.camTargetLook,n);const i=this.cameraMode==="follow"?Math.sin(this.elapsed*1.4)*.012:0;this.camera.lookAt(this.smoothLook.x,this.smoothLook.y+i,this.smoothLook.z),this.controls.target.copy(this.smoothLook)}stepSimulation(t,e=!0){this.elapsed+=t;const n=this.track.sampleAtDistance(this.trackDistance),i=1-Math.min(Math.abs(n.curvature)*.28,.22),o=this.baseSpeed*i;this.trackDistance=(this.trackDistance+o*t)%this.track.totalLength;const r=this.track.sampleAtDistance(this.trackDistance),a=this.bicycle.update(t,this.elapsed,r.position,r.tangent,r.curvature,o,r.onBoardwalk);this.pelican.update(t,this.elapsed,a),this.diorama.update(this.elapsed),this.environment.update(this.elapsed),this.seagulls.update(t,this.elapsed,r.position),this.backDir.copy(r.tangent).negate(),this.rearWheelWorld.copy(r.position).addScaledVector(this.backDir,.58),this.dustTrail.update(t,this.rearWheelWorld,this.backDir,o),e&&this.audio.update(t,this.elapsed,o,a.isCoasting,a.onBoardwalk)}handleResize(){const t=window.innerWidth,e=window.innerHeight;this.isPortrait=e>t,this.camera.fov=this.isPortrait?50:38,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.post.resize(t,e)}animate=()=>{requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastTime)/1e3,.05);if(this.lastTime=t,this.hud.tickFps(e),this.playing){const n=e*(this.slowMo?.35:1);this.stepSimulation(n,!0)}this.updateCamera(e),this.post.render(this.elapsed)}}new Kg;
