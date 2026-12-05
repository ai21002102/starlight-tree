(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fu="172",J1=0,df=1,Q1=2,Fm=1,t_=2,zi=3,qi=0,yn=1,Si=2,ps=0,Lr=1,Zn=2,ff=3,pf=4,e_=5,Us=100,n_=101,i_=102,s_=103,r_=104,o_=200,a_=201,c_=202,l_=203,Sh=204,wh=205,h_=206,u_=207,d_=208,f_=209,p_=210,m_=211,g_=212,__=213,v_=214,Eh=0,bh=1,Th=2,Or=3,Ah=4,Rh=5,Ph=6,Ch=7,Om=0,x_=1,y_=2,ms=0,M_=1,S_=2,w_=3,Bm=4,E_=5,b_=6,T_=7,km=300,Br=301,kr=302,Dh=303,Lh=304,zc=306,Ih=1e3,Os=1001,Uh=1002,ci=1003,A_=1004,Ma=1005,wi=1006,xl=1007,Bs=1008,Yi=1009,zm=1010,Hm=1011,Go=1012,Ou=1013,qs=1014,Gi=1015,aa=1016,Bu=1017,ku=1018,zr=1020,Gm=35902,Vm=1021,Wm=1022,ai=1023,Xm=1024,qm=1025,Ir=1026,Hr=1027,Ym=1028,zu=1029,jm=1030,Hu=1031,Gu=1033,lc=33776,hc=33777,uc=33778,dc=33779,Nh=35840,Fh=35841,Oh=35842,Bh=35843,kh=36196,zh=37492,Hh=37496,Gh=37808,Vh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,jh=37814,$h=37815,Kh=37816,Zh=37817,Jh=37818,Qh=37819,tu=37820,eu=37821,fc=36492,nu=36494,iu=36495,$m=36283,su=36284,ru=36285,ou=36286,R_=3200,P_=3201,Km=0,C_=1,us="",In="srgb",Gr="srgb-linear",yc="linear",me="srgb",or=7680,mf=519,D_=512,L_=513,I_=514,Zm=515,U_=516,N_=517,F_=518,O_=519,au=35044,gf="300 es",Vi=2e3,Mc=2001;class io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _f=1234567;const Uo=Math.PI/180,Vo=180/Math.PI;function bi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function Vu(n,t){return(n%t+t)%t}function B_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function k_(n,t,e){return n!==t?(e-n)/(t-n):0}function No(n,t,e){return(1-e)*n+e*t}function z_(n,t,e,i){return No(n,t,1-Math.exp(-e*i))}function H_(n,t=1){return t-Math.abs(Vu(n,t*2)-t)}function G_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function V_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function W_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function X_(n,t){return n+Math.random()*(t-n)}function q_(n){return n*(.5-Math.random())}function Y_(n){n!==void 0&&(_f=n);let t=_f+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function j_(n){return n*Uo}function $_(n){return n*Vo}function K_(n){return(n&n-1)===0&&n!==0}function Z_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function J_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Q_(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:Uo,RAD2DEG:Vo,generateUUID:bi,clamp:Kt,euclideanModulo:Vu,mapLinear:B_,inverseLerp:k_,lerp:No,damp:z_,pingpong:H_,smoothstep:G_,smootherstep:V_,randInt:W_,randFloat:X_,randFloatSpread:q_,seededRandom:Y_,degToRad:j_,radToDeg:$_,isPowerOfTwo:K_,ceilPowerOfTwo:Z_,floorPowerOfTwo:J_,setQuaternionFromProperEuler:Q_,normalize:pe,denormalize:oi};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,i,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],S=s[1],y=s[4],x=s[7],P=s[2],T=s[5],R=s[8];return r[0]=o*v+a*S+c*P,r[3]=o*m+a*y+c*T,r[6]=o*p+a*x+c*R,r[1]=l*v+h*S+u*P,r[4]=l*m+h*y+u*T,r[7]=l*p+h*x+u*R,r[2]=d*v+f*S+g*P,r[5]=d*m+f*y+g*T,r[8]=d*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yl=new qt;function Jm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tv(){const n=Sc("canvas");return n.style.display="block",n}const vf={};function Rr(n){n in vf||(vf[n]=!0,console.warn(n))}function ev(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function nv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function iv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sv(){const n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?yc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:t,whitePoint:i,transfer:yc,toXYZ:xf,fromXYZ:yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:i,transfer:me,toXYZ:xf,fromXYZ:yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}const re=sv();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ar;class rv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ar===void 0&&(ar=Sc("canvas")),ar.width=t.width,ar.height=t.height;const i=ar.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ar}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ov=0;class Qm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let av=0;class Mn extends io{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,i=Os,s=Os,r=wi,o=Bs,a=ai,c=Yi,l=Mn.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=bi(),this.name="",this.source=new Qm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==km)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ih:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case Uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ih:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case Uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=km;Mn.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,i=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(f+1)/2,P=(p+1)/2,T=(h+d)/4,R=(u+v)/4,C=(g+m)/4;return y>x&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=R/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=C/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cv extends io{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Qm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ys extends cv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class t0 extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lv extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),T=Math.atan2(P,p*S);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const x=a*S;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sl=new L,Mf=new gs;class ca{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),wa.subVectors(this.max,xo),cr.subVectors(t.a,xo),lr.subVectors(t.b,xo),hr.subVectors(t.c,xo),Qi.subVectors(lr,cr),ts.subVectors(hr,lr),Es.subVectors(cr,hr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Es.z,Es.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Es.z,0,-Es.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Es.y,Es.x,0];return!wl(e,cr,lr,hr,wa)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,cr,lr,hr,wa))?!1:(Ea.crossVectors(Qi,ts),e=[Ea.x,Ea.y,Ea.z],wl(e,cr,lr,hr,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ni=[new L,new L,new L,new L,new L,new L,new L,new L],ii=new L,Sa=new ca,cr=new L,lr=new L,hr=new L,Qi=new L,ts=new L,Es=new L,xo=new L,wa=new L,Ea=new L,bs=new L;function wl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=t.dot(bs),l=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const hv=new ca,yo=new L,El=new L;class Hc{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);const e=yo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(El)),this.expandByPoint(yo.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new L,bl=new L,ba=new L,es=new L,Tl=new L,Ta=new L,Al=new L;class Wu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bl.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),es.copy(this.origin).sub(bl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ba),a=es.dot(this.direction),c=-es.dot(ba),l=es.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bl).addScaledVector(ba,d),f}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);const i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,s,r){Tl.subVectors(e,t),Ta.subVectors(i,t),Al.crossVectors(Tl,Ta);let o=this.direction.dot(Al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);const c=a*this.direction.dot(Ta.crossVectors(es,Ta));if(c<0)return null;const l=a*this.direction.dot(Tl.cross(es));if(l<0||c+l>o)return null;const h=-a*es.dot(Al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,g,v,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uv,t,dv)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ns.crossVectors(i,Pn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ns.crossVectors(i,Pn)),ns.normalize(),Aa.crossVectors(Pn,ns),s[0]=ns.x,s[4]=Aa.x,s[8]=Pn.x,s[1]=ns.y,s[5]=Aa.y,s[9]=Pn.y,s[2]=ns.z,s[6]=Aa.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],S=i[3],y=i[7],x=i[11],P=i[15],T=s[0],R=s[4],C=s[8],w=s[12],_=s[1],D=s[5],N=s[9],O=s[13],G=s[2],X=s[6],H=s[10],K=s[14],V=s[3],ht=s[7],gt=s[11],xt=s[15];return r[0]=o*T+a*_+c*G+l*V,r[4]=o*R+a*D+c*X+l*ht,r[8]=o*C+a*N+c*H+l*gt,r[12]=o*w+a*O+c*K+l*xt,r[1]=h*T+u*_+d*G+f*V,r[5]=h*R+u*D+d*X+f*ht,r[9]=h*C+u*N+d*H+f*gt,r[13]=h*w+u*O+d*K+f*xt,r[2]=g*T+v*_+m*G+p*V,r[6]=g*R+v*D+m*X+p*ht,r[10]=g*C+v*N+m*H+p*gt,r[14]=g*w+v*O+m*K+p*xt,r[3]=S*T+y*_+x*G+P*V,r[7]=S*R+y*D+x*X+P*ht,r[11]=S*C+y*N+x*H+P*gt,r[15]=S*w+y*O+x*K+P*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,P=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,T=e*S+i*y+s*x+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=S*R,t[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*R,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*R,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*R,t[4]=y*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=x*R,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*p-e*u*p)*R,t[10]=(o*v*r-g*a*r+g*i*l-e*v*l-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*R,t[12]=P*R,t[13]=(h*v*s-g*u*s+g*i*d-e*v*d-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*v*s-g*i*c+e*v*c+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,S=c*l,y=c*h,x=c*u,P=i.x,T=i.y,R=i.z;return s[0]=(1-(v+p))*P,s[1]=(f+x)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(m-S)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ur.set(s[0],s[1],s[2]).length();const o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);const l=1/r,h=1/o,u=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Vi){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(a===Vi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vi){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,f=(i+s)*h;let g,v;if(a===Vi)g=(o+r)*u,v=-2*u;else if(a===Mc)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ur=new L,si=new xe,uv=new L(0,0,0),dv=new L(1,1,1),ns=new L,Aa=new L,Pn=new L,Sf=new xe,wf=new gs;class di{constructor(t=0,e=0,i=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fv=0;const Ef=new L,dr=new gs,Oi=new xe,Ra=new L,Mo=new L,pv=new L,mv=new gs,bf=new L(1,0,0),Tf=new L(0,1,0),Af=new L(0,0,1),Rf={type:"added"},gv={type:"removed"},fr={type:"childadded",child:null},Rl={type:"childremoved",child:null};class $e extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new L,e=new di,i=new gs,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new qt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(bf,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bf,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ra.copy(t):Ra.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Mo,Ra,this.up):Oi.lookAt(Ra,Mo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Oi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gv),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,pv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,mv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}$e.DEFAULT_UP=new L(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new L,Bi=new L,Pl=new L,ki=new L,pr=new L,mr=new L,Pf=new L,Cl=new L,Dl=new L,Ll=new L,Il=new ge,Ul=new ge,Nl=new ge;class $n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Bi.subVectors(i,e),Pl.subVectors(t,e);const o=ri.dot(ri),a=ri.dot(Bi),c=ri.dot(Pl),l=Bi.dot(Bi),h=Bi.dot(Pl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Il.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Il.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),Nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Bi.subVectors(t,e),ri.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ri.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return $n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;pr.subVectors(s,i),mr.subVectors(r,i),Cl.subVectors(t,i);const c=pr.dot(Cl),l=mr.dot(Cl);if(c<=0&&l<=0)return e.copy(i);Dl.subVectors(t,s);const h=pr.dot(Dl),u=mr.dot(Dl);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(pr,o);Ll.subVectors(t,r);const f=pr.dot(Ll),g=mr.dot(Ll);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(mr,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Pf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Pf,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(pr,o).addScaledVector(mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ut{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Vu(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fl(o,r,t+1/3),this.g=Fl(o,r,t),this.b=Fl(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){const i=e0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return re.fromWorkingColorSpace(hn.copy(this),t),Math.round(Kt(hn.r*255,0,255))*65536+Math.round(Kt(hn.g*255,0,255))*256+Math.round(Kt(hn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(hn.copy(this),e);const i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=In){re.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,i=hn.g,s=hn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Pa);const i=No(is.h,Pa.h,e),s=No(is.s,Pa.s,e),r=No(is.l,Pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Ut;Ut.NAMES=e0;let _v=0;class tr extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Lr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=wh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sh&&(i.blendSrc=this.blendSrc),this.blendDst!==wh&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class li extends tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Om,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new L,Ca=new et;class oe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=au,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==au&&(t.usage=this.usage),t}}class n0 extends oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class i0 extends oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class le extends oe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let vv=0;const Wn=new xe,Ol=new $e,gr=new L,Cn=new ca,So=new ca,en=new L;class Oe extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jm(t)?i0:n0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Cn.min,So.min),Cn.expandByPoint(en),en.addVectors(Cn.max,So.max),Cn.expandByPoint(en)):(Cn.expandByPoint(So.min),Cn.expandByPoint(So.max))}Cn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(t,l),en.add(gr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new L,c[C]=new L;const l=new L,h=new L,u=new L,d=new et,f=new et,g=new et,v=new L,m=new L;function p(C,w,_){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(v),a[w].add(v),a[_].add(v),c[C].add(m),c[w].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,w=S.length;C<w;++C){const _=S[C],D=_.start,N=_.count;for(let O=D,G=D+N;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new L,x=new L,P=new L,T=new L;function R(C){P.fromBufferAttribute(s,C),T.copy(P);const w=a[C];y.copy(w),y.sub(P.multiplyScalar(P.dot(w))).normalize(),x.crossVectors(T,w);const D=x.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,w=S.length;C<w;++C){const _=S[C],D=_.start,N=_.count;for(let O=D,G=D+N;O<G;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cf=new xe,Ts=new Wu,Da=new Hc,Df=new L,La=new L,Ia=new L,Ua=new L,Bl=new L,Na=new L,Lf=new L,Fa=new L;class dt extends $e{constructor(t=new Oe,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Bl.fromBufferAttribute(u,t),o?Na.addScaledVector(Bl,h):Na.addScaledVector(Bl.sub(e),h))}e.add(Na)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Da.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Da,Df)===null||Ts.origin.distanceToSquared(Df)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,P=y;x<P;x+=3){const T=a.getX(x),R=a.getX(x+1),C=a.getX(x+2);s=Oa(this,p,t,i,l,h,u,T,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Oa(this,o,t,i,l,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,P=y;x<P;x+=3){const T=x,R=x+1,C=x+2;s=Oa(this,p,t,i,l,h,u,T,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=m,y=m+1,x=m+2;s=Oa(this,o,t,i,l,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function xv(n,t,e,i,s,r,o,a){let c;if(t.side===yn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===qi,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Fa);return l<e.near||l>e.far?null:{distance:l,point:Fa.clone(),object:n}}function Oa(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,La),n.getVertexPosition(c,Ia),n.getVertexPosition(l,Ua);const h=xv(n,t,e,i,La,Ia,Ua,Lf);if(h){const u=new L;$n.getBarycoord(Lf,La,Ia,Ua,u),s&&(h.uv=$n.getInterpolatedAttribute(s,a,c,l,u,new et)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,c,l,u,new et)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};$n.getNormal(La,Ia,Ua,d.normal),h.face=d,h.barycoord=u}return h}class Tn extends Oe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,m,p,S,y,x,P,T,R,C,w){const _=x/R,D=P/C,N=x/2,O=P/2,G=T/2,X=R+1,H=C+1;let K=0,V=0;const ht=new L;for(let gt=0;gt<H;gt++){const xt=gt*D-O;for(let zt=0;zt<X;zt++){const Zt=zt*_-N;ht[v]=Zt*S,ht[m]=xt*y,ht[p]=G,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[p]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(zt/R),u.push(1-gt/C),K+=1}}for(let gt=0;gt<C;gt++)for(let xt=0;xt<R;xt++){const zt=d+xt+X*gt,Zt=d+xt+X*(gt+1),q=d+(xt+1)+X*(gt+1),at=d+(xt+1)+X*gt;c.push(zt,Zt,at),c.push(Zt,q,at),V+=6}a.addGroup(f,V,w),f+=V,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function xn(n){const t={};for(let e=0;e<n.length;e++){const i=Vr(n[e]);for(const s in i)t[s]=i[s]}return t}function yv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function s0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Mv={clone:Vr,merge:xn};var Sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=yv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class r0 extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new L,If=new et,Uf=new et;class Un extends r0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,If,Uf),e.subVectors(Uf,If)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _r=-90,vr=1;class Ev extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(_r,vr,t,e);s.layers=this.layers,this.add(s);const r=new Un(_r,vr,t,e);r.layers=this.layers,this.add(r);const o=new Un(_r,vr,t,e);o.layers=this.layers,this.add(o);const a=new Un(_r,vr,t,e);a.layers=this.layers,this.add(a);const c=new Un(_r,vr,t,e);c.layers=this.layers,this.add(c);const l=new Un(_r,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class o0 extends Mn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Br,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bv extends Ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new o0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:ps});r.uniforms.tEquirect.value=e;const o=new dt(s,r),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=wi),new Ev(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class qu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new qu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class a0 extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new L;class wc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gc extends tr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xr;const wo=new L,yr=new L,Mr=new L,Sr=new et,Eo=new et,c0=new xe,Ba=new L,bo=new L,ka=new L,Nf=new et,kl=new et,Ff=new et;class Yu extends $e{constructor(t=new Gc){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tv(e,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new wc(i,3,0,!1)),xr.setAttribute("uv",new wc(i,2,3,!1))}this.geometry=xr,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),c0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-Mr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;za(Ba.set(-.5,-.5,0),Mr,o,yr,s,r),za(bo.set(.5,-.5,0),Mr,o,yr,s,r),za(ka.set(.5,.5,0),Mr,o,yr,s,r),Nf.set(0,0),kl.set(1,0),Ff.set(1,1);let a=t.ray.intersectTriangle(Ba,bo,ka,!1,wo);if(a===null&&(za(bo.set(-.5,.5,0),Mr,o,yr,s,r),kl.set(0,1),a=t.ray.intersectTriangle(Ba,ka,bo,!1,wo),a===null))return;const c=t.ray.origin.distanceTo(wo);c<t.near||c>t.far||e.push({distance:c,point:wo.clone(),uv:$n.getInterpolation(wo,Ba,bo,ka,Nf,kl,Ff,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function za(n,t,e,i,s,r){Sr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*Sr.x-s*Sr.y,Eo.y=s*Sr.x+r*Sr.y):Eo.copy(Sr),n.copy(t),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(c0)}const zl=new L,Av=new L,Rv=new qt;class Ds{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=zl.subVectors(i,e).cross(Av.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Rv.getNormalMatrix(t),s=this.coplanarPoint(zl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const As=new Hc,Ha=new L;class ju{constructor(t=new Ds,e=new Ds,i=new Ds,s=new Ds,r=new Ds,o=new Ds){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],y=s[14],x=s[15];if(i[0].setComponents(c-r,d-l,m-f,x-p).normalize(),i[1].setComponents(c+r,d+l,m+f,x+p).normalize(),i[2].setComponents(c+o,d+h,m+g,x+S).normalize(),i[3].setComponents(c-o,d-h,m-g,x-S).normalize(),i[4].setComponents(c-a,d-u,m-v,x-y).normalize(),e===Vi)i[5].setComponents(c+a,d+u,m+v,x+y).normalize();else if(e===Mc)i[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pv extends tr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Of=new xe,cu=new Wu,Ga=new Hc,Va=new L;class Ec extends $e{constructor(t=new Oe,e=new Pv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;Of.copy(s).invert(),cu.copy(t.ray).applyMatrix4(Of);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);Va.fromBufferAttribute(u,m),Bf(Va,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Va.fromBufferAttribute(u,g),Bf(Va,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bf(n,t,e,i,s,r,o){const a=cu.distanceSqToPoint(n);if(a<e){const c=new L;cu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Me extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}class $u extends Mn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class l0 extends Mn{constructor(t,e,i,s,r,o,a,c,l,h=Ir){if(h!==Ir&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ir&&(i=qs),i===void 0&&h===Hr&&(i=zr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ci,this.minFilter=c!==void 0?c:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new et:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new L,s=[],r=[],o=[],a=new L,c=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ku extends Ri{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cv extends Ku{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Wa=new L,Hl=new Zu,Gl=new Zu,Vl=new Zu;class Wo extends Ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Hl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Gl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Vl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Gl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Vl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Hl.calc(c),Gl.calc(c),Vl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Dv(n,t){const e=1-n;return e*e*t}function Lv(n,t){return 2*(1-n)*n*t}function Iv(n,t){return n*n*t}function Fo(n,t,e,i){return Dv(n,t)+Lv(n,e)+Iv(n,i)}function Uv(n,t){const e=1-n;return e*e*e*t}function Nv(n,t){const e=1-n;return 3*e*e*n*t}function Fv(n,t){return 3*(1-n)*n*n*t}function Ov(n,t){return n*n*n*t}function Oo(n,t,e,i,s){return Uv(n,t)+Nv(n,e)+Fv(n,i)+Ov(n,s)}class h0 extends Ri{constructor(t=new et,e=new et,i=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new et){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bv extends Ri{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y),Oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class u0 extends Ri{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kv extends Ri{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class d0 extends Ri{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(t,s.x,r.x,o.x),Fo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f0 extends Ri{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(t,s.x,r.x,o.x),Fo(t,s.y,r.y,o.y),Fo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class p0 extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(kf(a,c.x,l.x,h.x,u.x),kf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var bc=Object.freeze({__proto__:null,ArcCurve:Cv,CatmullRomCurve3:Wo,CubicBezierCurve:h0,CubicBezierCurve3:Bv,EllipseCurve:Ku,LineCurve:u0,LineCurve3:kv,QuadraticBezierCurve:d0,QuadraticBezierCurve3:f0,SplineCurve:p0});class zv extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this}}class zf extends zv{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new u0(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new d0(this.currentPoint.clone(),new et(t,e),new et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new h0(this.currentPoint.clone(),new et(t,e),new et(i,s),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new p0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Ku(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vc extends Oe{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new et,f=new L,g=new L,v=new L;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=e;S++){const y=i+S*h*s,x=Math.sin(y),P=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*P,o.push(u.x,u.y,u.z),d.x=S/e,d.y=T/(t.length-1),a.push(d.x,d.y);const R=c[3*T+0]*x,C=c[3*T+1],w=c[3*T+0]*P;l.push(R,C,w)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){const x=y+S*t.length,P=x,T=x+t.length,R=x+t.length+1,C=x+1;r.push(P,T,C),r.push(R,C,T)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.points,t.segments,t.phiStart,t.phiLength)}}class vs extends Oe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function S(){const x=new L,P=new L;let T=0;const R=(e-t)/i;for(let C=0;C<=r;C++){const w=[],_=C/r,D=_*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,G=O*c+a,X=Math.sin(G),H=Math.cos(G);P.x=D*X,P.y=-_*i+m,P.z=D*H,u.push(P.x,P.y,P.z),x.set(X,R,H).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-_),w.push(g++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const _=v[w][C],D=v[w+1][C],N=v[w+1][C+1],O=v[w][C+1];(t>0||w!==0)&&(h.push(_,D,O),T+=3),(e>0||w!==r-1)&&(h.push(D,N,O),T+=3)}l.addGroup(p,T,0),p+=T}function y(x){const P=g,T=new et,R=new L;let C=0;const w=x===!0?t:e,_=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const D=g;for(let N=0;N<=s;N++){const G=N/s*c+a,X=Math.cos(G),H=Math.sin(G);R.x=w*H,R.y=m*_,R.z=w*X,u.push(R.x,R.y,R.z),d.push(0,_,0),T.x=X*.5+.5,T.y=H*.5*_+.5,f.push(T.x,T.y),g++}for(let N=0;N<s;N++){const O=P+N,G=D+N;x===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ju extends vs{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ju(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qu extends Oe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new L,x=new L,P=new L;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],x),f(e[T+2],P),c(y,x,P,S)}function c(S,y,x,P){const T=P+1,R=[];for(let C=0;C<=T;C++){R[C]=[];const w=S.clone().lerp(x,C/T),_=y.clone().lerp(x,C/T),D=T-C;for(let N=0;N<=D;N++)N===0&&C===T?R[C][N]=w:R[C][N]=w.clone().lerp(_,N/D)}for(let C=0;C<T;C++)for(let w=0;w<2*(T-C)-1;w++){const _=Math.floor(w/2);w%2===0?(d(R[C][_+1]),d(R[C+1][_]),d(R[C][_])):(d(R[C][_+1]),d(R[C+1][_+1]),d(R[C+1][_]))}}function l(S){const y=new L;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const S=new L;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const x=m(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;o.push(x,1-P)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const y=o[S+0],x=o[S+2],P=o[S+4],T=Math.max(y,x,P),R=Math.min(y,x,P);T>.9&&R<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,y){const x=S*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const S=new L,y=new L,x=new L,P=new L,T=new et,R=new et,C=new et;for(let w=0,_=0;w<r.length;w+=9,_+=6){S.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),P.copy(S).add(y).add(x).divideScalar(3);const D=m(P);v(T,_+0,S,D),v(R,_+2,y,D),v(C,_+4,x,D)}}function v(S,y,x,P){P<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qu(t.vertices,t.indices,t.radius,t.details)}}class m0 extends zf{constructor(t){super(t),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new zf().fromJSON(s))}return this}}const Hv={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=g0(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(i&&(r=qv(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Xo(r,o,e,a,c,f,0),o}};function g0(n,t,e,i,s){let r,o;if(s===i2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Hf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Hf(r,n[r],n[r+1],o);return o&&Wc(o,o.next)&&(Yo(o),o=o.next),o}function js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wc(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Yo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Zv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Vv(n,i,s,r):Gv(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Yo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Wv(js(n),t,e),Xo(n,t,e,i,s,r,2)):o===2&&Xv(n,t,e,i,s,r):Xo(js(n),t,e,i,s,r,1);break}}}function Gv(n){const t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Pr(s,a,r,c,o,l,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vv(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ce(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=lu(f,g,t,e,i),S=lu(v,m,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Pr(a,h,c,u,l,d,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Pr(a,h,c,u,l,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Pr(a,h,c,u,l,d,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Pr(a,h,c,u,l,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wv(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Wc(s,r)&&_0(s,i,i.next,r)&&qo(s,r)&&qo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Yo(i),Yo(i.next),i=n=r),i=i.next}while(i!==n);return js(i)}function Xv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t2(o,a)){let c=v0(o,a);o=js(o,o.next),c=js(c,c.next),Xo(o,t,e,i,s,r,0),Xo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qv(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=g0(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Qv(l));for(s.sort(Yv),r=0;r<s.length;r++)e=jv(s[r],e);return e}function Yv(n,t){return n.x-t.x}function jv(n,t){const e=$v(n,t);if(!e)return t;const i=v0(e,n);return js(i,i.next),js(e,e.next)}function $v(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Pr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Kv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Kv(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function Zv(n,t,e,i){let s=n;do s.z===0&&(s.z=lu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jv(s)}function Jv(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function lu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function t2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e2(n,t)&&(qo(n,t)&&qo(t,n)&&n2(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Wc(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wc(n,t){return n.x===t.x&&n.y===t.y}function _0(n,t,e,i){const s=qa(Ce(n,t,e)),r=qa(Ce(n,t,i)),o=qa(Ce(e,i,n)),a=qa(Ce(e,i,t));return!!(s!==r&&o!==a||s===0&&Xa(n,e,t)||r===0&&Xa(n,i,t)||o===0&&Xa(e,n,i)||a===0&&Xa(e,t,i))}function Xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qa(n){return n>0?1:n<0?-1:0}function e2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qo(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function n2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function v0(n,t){const e=new hu(n.i,n.x,n.y),i=new hu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hf(n,t,e,i){const s=new hu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function i2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Bo{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Bo.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Gf(t),Vf(i,t);let o=t.length;e.forEach(Gf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vf(i,e[c]);const a=Hv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Gf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class td extends Oe{constructor(t=new m0([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:s2;let y,x=!1,P,T,R,C;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,P=p.computeFrenetFrames(h,!1),T=new L,R=new L,C=new L),d||(m=0,f=0,g=0,v=0);const w=a.extractPoints(l);let _=w.shape;const D=w.holes;if(!Bo.isClockWise(_)){_=_.reverse();for(let J=0,tt=D.length;J<tt;J++){const A=D[J];Bo.isClockWise(A)&&(D[J]=A.reverse())}}const O=Bo.triangulateShape(_,D),G=_;for(let J=0,tt=D.length;J<tt;J++){const A=D[J];_=_.concat(A)}function X(J,tt,A){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(tt,A)}const H=_.length,K=O.length;function V(J,tt,A){let pt,$,lt;const it=J.x-tt.x,ut=J.y-tt.y,nt=A.x-J.x,b=A.y-J.y,M=it*it+ut*ut,B=it*b-ut*nt;if(Math.abs(B)>Number.EPSILON){const Y=Math.sqrt(M),Z=Math.sqrt(nt*nt+b*b),j=tt.x-ut/Y,wt=tt.y+it/Y,ft=A.x-b/Z,St=A.y+nt/Z,Jt=((ft-j)*b-(St-wt)*nt)/(it*b-ut*nt);pt=j+it*Jt-J.x,$=wt+ut*Jt-J.y;const ot=pt*pt+$*$;if(ot<=2)return new et(pt,$);lt=Math.sqrt(ot/2)}else{let Y=!1;it>Number.EPSILON?nt>Number.EPSILON&&(Y=!0):it<-Number.EPSILON?nt<-Number.EPSILON&&(Y=!0):Math.sign(ut)===Math.sign(b)&&(Y=!0),Y?(pt=-ut,$=it,lt=Math.sqrt(M)):(pt=it,$=ut,lt=Math.sqrt(M/2))}return new et(pt/lt,$/lt)}const ht=[];for(let J=0,tt=G.length,A=tt-1,pt=J+1;J<tt;J++,A++,pt++)A===tt&&(A=0),pt===tt&&(pt=0),ht[J]=V(G[J],G[A],G[pt]);const gt=[];let xt,zt=ht.concat();for(let J=0,tt=D.length;J<tt;J++){const A=D[J];xt=[];for(let pt=0,$=A.length,lt=$-1,it=pt+1;pt<$;pt++,lt++,it++)lt===$&&(lt=0),it===$&&(it=0),xt[pt]=V(A[pt],A[lt],A[it]);gt.push(xt),zt=zt.concat(xt)}for(let J=0;J<m;J++){const tt=J/m,A=f*Math.cos(tt*Math.PI/2),pt=g*Math.sin(tt*Math.PI/2)+v;for(let $=0,lt=G.length;$<lt;$++){const it=X(G[$],ht[$],pt);st(it.x,it.y,-A)}for(let $=0,lt=D.length;$<lt;$++){const it=D[$];xt=gt[$];for(let ut=0,nt=it.length;ut<nt;ut++){const b=X(it[ut],xt[ut],pt);st(b.x,b.y,-A)}}}const Zt=g+v;for(let J=0;J<H;J++){const tt=d?X(_[J],zt[J],Zt):_[J];x?(R.copy(P.normals[0]).multiplyScalar(tt.x),T.copy(P.binormals[0]).multiplyScalar(tt.y),C.copy(y[0]).add(R).add(T),st(C.x,C.y,C.z)):st(tt.x,tt.y,0)}for(let J=1;J<=h;J++)for(let tt=0;tt<H;tt++){const A=d?X(_[tt],zt[tt],Zt):_[tt];x?(R.copy(P.normals[J]).multiplyScalar(A.x),T.copy(P.binormals[J]).multiplyScalar(A.y),C.copy(y[J]).add(R).add(T),st(C.x,C.y,C.z)):st(A.x,A.y,u/h*J)}for(let J=m-1;J>=0;J--){const tt=J/m,A=f*Math.cos(tt*Math.PI/2),pt=g*Math.sin(tt*Math.PI/2)+v;for(let $=0,lt=G.length;$<lt;$++){const it=X(G[$],ht[$],pt);st(it.x,it.y,u+A)}for(let $=0,lt=D.length;$<lt;$++){const it=D[$];xt=gt[$];for(let ut=0,nt=it.length;ut<nt;ut++){const b=X(it[ut],xt[ut],pt);x?st(b.x,b.y+y[h-1].y,y[h-1].x+A):st(b.x,b.y,u+A)}}}q(),at();function q(){const J=s.length/3;if(d){let tt=0,A=H*tt;for(let pt=0;pt<K;pt++){const $=O[pt];Pt($[2]+A,$[1]+A,$[0]+A)}tt=h+m*2,A=H*tt;for(let pt=0;pt<K;pt++){const $=O[pt];Pt($[0]+A,$[1]+A,$[2]+A)}}else{for(let tt=0;tt<K;tt++){const A=O[tt];Pt(A[2],A[1],A[0])}for(let tt=0;tt<K;tt++){const A=O[tt];Pt(A[0]+H*h,A[1]+H*h,A[2]+H*h)}}i.addGroup(J,s.length/3-J,0)}function at(){const J=s.length/3;let tt=0;ct(G,tt),tt+=G.length;for(let A=0,pt=D.length;A<pt;A++){const $=D[A];ct($,tt),tt+=$.length}i.addGroup(J,s.length/3-J,1)}function ct(J,tt){let A=J.length;for(;--A>=0;){const pt=A;let $=A-1;$<0&&($=J.length-1);for(let lt=0,it=h+m*2;lt<it;lt++){const ut=H*lt,nt=H*(lt+1),b=tt+pt+ut,M=tt+$+ut,B=tt+$+nt,Y=tt+pt+nt;Lt(b,M,B,Y)}}}function st(J,tt,A){c.push(J),c.push(tt),c.push(A)}function Pt(J,tt,A){Ft(J),Ft(tt),Ft(A);const pt=s.length/3,$=S.generateTopUV(i,s,pt-3,pt-2,pt-1);Yt($[0]),Yt($[1]),Yt($[2])}function Lt(J,tt,A,pt){Ft(J),Ft(tt),Ft(pt),Ft(tt),Ft(A),Ft(pt);const $=s.length/3,lt=S.generateSideWallUV(i,s,$-6,$-3,$-2,$-1);Yt(lt[0]),Yt(lt[1]),Yt(lt[3]),Yt(lt[1]),Yt(lt[2]),Yt(lt[3])}function Ft(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Yt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return r2(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new td(i,t.options)}}const s2={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new et(r,o),new et(a,c),new et(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new et(o,1-c),new et(l,1-u),new et(d,1-g),new et(v,1-p)]:[new et(a,1-c),new et(h,1-u),new et(f,1-g),new et(m,1-p)]}};function r2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class jo extends Qu{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jo(t.radius,t.detail)}}class Wr extends Oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*d-o;for(let y=0;y<l;y++){const x=y*u-r;g.push(x,-S,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,x=S+l*(p+1),P=S+1+l*(p+1),T=S+1+l*p;f.push(y,x,T),f.push(x,P,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.width,t.height,t.widthSegments,t.heightSegments)}}class ed extends Oe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new L,g=new et;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const S=p+m,y=S,x=S+i+1,P=S+i+2,T=S+1;a.push(y,x,T),a.push(x,P,T)}}this.setIndex(a),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ed(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ye extends Oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const S=[],y=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+x,1-y),S.push(l++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){const y=h[p][S+1],x=h[p][S],P=h[p+1][S],T=h[p+1][S+1];(p!==0||o>0)&&f.push(y,x,T),(p!==i-1||c<Math.PI)&&f.push(x,P,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pn extends Oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(v,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $o extends Oe{constructor(t=new f0(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new et;let h=new L;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),p()}function m(y){h=t.getPointAt(y/e,h);const x=o.normals[y],P=o.binormals[y];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,C=Math.sin(R),w=-Math.cos(R);c.x=w*x.x+C*P.x,c.y=w*x.y+C*P.y,c.z=w*x.z+C*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const P=(s+1)*(y-1)+(x-1),T=(s+1)*y+(x-1),R=(s+1)*y+x,C=(s+1)*(y-1)+x;g.push(P,T,C),g.push(T,R,C)}}function S(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)l.x=y/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $o(new bc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $s extends tr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Km,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uu extends $s{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class o2 extends tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class a2 extends tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class nd extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class c2 extends nd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wl=new xe,Wf=new L,Xf=new L;class x0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ju,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qf=new xe,To=new L,Xl=new L;class l2 extends x0{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),To.setFromMatrixPosition(t.matrixWorld),i.position.copy(To),Xl.copy(i.position),Xl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xl),i.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),qf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf)}}class y0 extends nd{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new l2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class M0 extends r0{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class h2 extends x0{constructor(){super(new M0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class S0 extends nd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new h2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class u2 extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class d2{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yf(){return performance.now()}const jf=new xe;class f2{constructor(t,e,i=0,s=1/0){this.ray=new Wu(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Xu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(t,e=!0,i=[]){return du(t,this,i,e),i.sort($f),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)du(t[s],this,i,e);return i.sort($f),i}}function $f(n,t){return n.distance-t.distance}function du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)du(r[o],t,e,!0)}}function Kf(n,t,e,i){const s=p2(i);switch(e){case Vm:return n*t;case Xm:return n*t;case qm:return n*t*2;case Ym:return n*t/s.components*s.byteLength;case zu:return n*t/s.components*s.byteLength;case jm:return n*t*2/s.components*s.byteLength;case Hu:return n*t*2/s.components*s.byteLength;case Wm:return n*t*3/s.components*s.byteLength;case ai:return n*t*4/s.components*s.byteLength;case Gu:return n*t*4/s.components*s.byteLength;case lc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uc:case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fh:case Bh:return Math.max(n,16)*Math.max(t,8)/4;case Nh:case Oh:return Math.max(n,8)*Math.max(t,8)/2;case kh:case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fc:case nu:case iu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $m:case su:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ru:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p2(n){switch(n){case Yi:case zm:return{byteLength:1,components:1};case Go:case Hm:case aa:return{byteLength:2,components:1};case Bu:case ku:return{byteLength:2,components:4};case qs:case Ou:case Gi:return{byteLength:4,components:1};case Gm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function w0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function m2(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var g2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_2=`#ifdef USE_ALPHAHASH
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
#endif`,v2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S2=`#ifdef USE_AOMAP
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
#endif`,w2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E2=`#ifdef USE_BATCHING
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
#endif`,b2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P2=`#ifdef USE_IRIDESCENCE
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
#endif`,C2=`#ifdef USE_BUMPMAP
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k2=`#define PI 3.141592653589793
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
} // validated`,z2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H2=`vec3 transformedNormal = objectNormal;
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
#endif`,G2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j2=`#ifdef USE_ENVMAP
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
#endif`,$2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,px=`struct PhysicalMaterial {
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,Tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Fy=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,By=`#define PHONG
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
}`,ky=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,jy=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:g2,alphahash_pars_fragment:_2,alphamap_fragment:v2,alphamap_pars_fragment:x2,alphatest_fragment:y2,alphatest_pars_fragment:M2,aomap_fragment:S2,aomap_pars_fragment:w2,batching_pars_vertex:E2,batching_vertex:b2,begin_vertex:T2,beginnormal_vertex:A2,bsdfs:R2,iridescence_fragment:P2,bumpmap_pars_fragment:C2,clipping_planes_fragment:D2,clipping_planes_pars_fragment:L2,clipping_planes_pars_vertex:I2,clipping_planes_vertex:U2,color_fragment:N2,color_pars_fragment:F2,color_pars_vertex:O2,color_vertex:B2,common:k2,cube_uv_reflection_fragment:z2,defaultnormal_vertex:H2,displacementmap_pars_vertex:G2,displacementmap_vertex:V2,emissivemap_fragment:W2,emissivemap_pars_fragment:X2,colorspace_fragment:q2,colorspace_pars_fragment:Y2,envmap_fragment:j2,envmap_common_pars_fragment:$2,envmap_pars_fragment:K2,envmap_pars_vertex:Z2,envmap_physical_pars_fragment:cx,envmap_vertex:J2,fog_vertex:Q2,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ox,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:fx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:_x,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:xx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:Mx,map_fragment:Sx,map_pars_fragment:wx,map_particle_fragment:Ex,map_particle_pars_fragment:bx,metalnessmap_fragment:Tx,metalnessmap_pars_fragment:Ax,morphinstance_vertex:Rx,morphcolor_vertex:Px,morphnormal_vertex:Cx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Lx,normal_fragment_begin:Ix,normal_fragment_maps:Ux,normal_pars_fragment:Nx,normal_pars_vertex:Fx,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:jx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:Jx,shadowmap_vertex:Qx,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:cy,transmission_fragment:ly,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:_y,backgroundCube_frag:vy,cube_vert:xy,cube_frag:yy,depth_vert:My,depth_frag:Sy,distanceRGBA_vert:wy,distanceRGBA_frag:Ey,equirect_vert:by,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Py,meshbasic_frag:Cy,meshlambert_vert:Dy,meshlambert_frag:Ly,meshmatcap_vert:Iy,meshmatcap_frag:Uy,meshnormal_vert:Ny,meshnormal_frag:Fy,meshphong_vert:Oy,meshphong_frag:By,meshphysical_vert:ky,meshphysical_frag:zy,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:Yy,sprite_frag:jy},mt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},yi={basic:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:xn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:xn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:xn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:xn([mt.points,mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:xn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:xn([mt.common,mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:xn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:xn([mt.sprite,mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:xn([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:xn([mt.lights,mt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};yi.physical={uniforms:xn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ya={r:0,b:0,g:0},Rs=new di,$y=new xe;function Ky(n,t,e,i,s,r,o){const a=new Ut(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const P=g(y);P===null?p(a,c):P&&P.isColor&&(p(P,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===zc)?(h===void 0&&(h=new dt(new Tn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Vr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(x.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(Rs)),h.material.toneMapped=re.getTransfer(P.colorSpace)!==me,(u!==P||d!==P.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new dt(new Wr(2,2),new Jn({name:"BackgroundMaterial",uniforms:Vr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=re.getTransfer(P.colorSpace)!==me,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Ya,s0(n)),i.buffers.color.setClear(Ya.r,Ya.g,Ya.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:S}}function Zy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(_,D,N,O,G){let X=!1;const H=u(O,N,D);r!==H&&(r=H,l(r.object)),X=f(_,O,N,G),X&&g(_,O,N,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(_,D,N,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,D,N){const O=N.wireframe===!0;let G=i[_.id];G===void 0&&(G={},i[_.id]=G);let X=G[D.id];X===void 0&&(X={},G[D.id]=X);let H=X[O];return H===void 0&&(H=d(c()),X[O]=H),H}function d(_){const D=[],N=[],O=[];for(let G=0;G<e;G++)D[G]=0,N[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,D,N,O){const G=r.attributes,X=D.attributes;let H=0;const K=N.getAttributes();for(const V in K)if(K[V].location>=0){const gt=G[V];let xt=X[V];if(xt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(xt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(xt=_.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(_,D,N,O){const G={},X=D.attributes;let H=0;const K=N.getAttributes();for(const V in K)if(K[V].location>=0){let gt=X[V];gt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor));const xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),G[V]=xt,H++}r.attributes=G,r.attributesNum=H,r.index=O}function v(){const _=r.newAttributes;for(let D=0,N=_.length;D<N;D++)_[D]=0}function m(_){p(_,0)}function p(_,D){const N=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;N[_]=1,O[_]===0&&(n.enableVertexAttribArray(_),O[_]=1),G[_]!==D&&(n.vertexAttribDivisor(_,D),G[_]=D)}function S(){const _=r.newAttributes,D=r.enabledAttributes;for(let N=0,O=D.length;N<O;N++)D[N]!==_[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function y(_,D,N,O,G,X,H){H===!0?n.vertexAttribIPointer(_,D,N,G,X):n.vertexAttribPointer(_,D,N,O,G,X)}function x(_,D,N,O){v();const G=O.attributes,X=N.getAttributes(),H=D.defaultAttributeValues;for(const K in X){const V=X[K];if(V.location>=0){let ht=G[K];if(ht===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor)),ht!==void 0){const gt=ht.normalized,xt=ht.itemSize,zt=t.get(ht);if(zt===void 0)continue;const Zt=zt.buffer,q=zt.type,at=zt.bytesPerElement,ct=q===n.INT||q===n.UNSIGNED_INT||ht.gpuType===Ou;if(ht.isInterleavedBufferAttribute){const st=ht.data,Pt=st.stride,Lt=ht.offset;if(st.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft,st.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)m(V.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Ft=0;Ft<V.locationSize;Ft++)y(V.location+Ft,xt/V.locationSize,q,gt,Pt*at,(Lt+xt/V.locationSize*Ft)*at,ct)}else{if(ht.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)p(V.location+st,ht.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let st=0;st<V.locationSize;st++)m(V.location+st);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let st=0;st<V.locationSize;st++)y(V.location+st,xt/V.locationSize,q,gt,xt*at,xt/V.locationSize*st*at,ct)}}else if(H!==void 0){const gt=H[K];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(V.location,gt);break;case 3:n.vertexAttrib3fv(V.location,gt);break;case 4:n.vertexAttrib4fv(V.location,gt);break;default:n.vertexAttrib1fv(V.location,gt)}}}}S()}function P(){C();for(const _ in i){const D=i[_];for(const N in D){const O=D[N];for(const G in O)h(O[G].object),delete O[G];delete D[N]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;const D=i[_.id];for(const N in D){const O=D[N];for(const G in O)h(O[G].object),delete O[G];delete D[N]}delete i[_.id]}function R(_){for(const D in i){const N=i[D];if(N[_.id]===void 0)continue;const O=N[_.id];for(const G in O)h(O[G].object),delete O[G];delete N[_.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Jy(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ai&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===aa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Yi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gi&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:T}}function tM(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ds,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const S=r?0:i,y=S*4;let x=p.clippingState||null;c.value=x,x=h(g,d,y,f);for(let P=0;P!==y;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function eM(n){let t=new WeakMap;function e(o,a){return a===Dh?o.mapping=Br:a===Lh&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Dh||a===Lh)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new bv(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Cr=4,Zf=[.125,.215,.35,.446,.526,.582],Ns=20,ql=new M0,Jf=new Ut;let Yl=null,jl=0,$l=0,Kl=!1;const Ls=(1+Math.sqrt(5))/2,wr=1/Ls,Qf=[new L(-Ls,wr,0),new L(Ls,wr,0),new L(-wr,0,Ls),new L(wr,0,Ls),new L(0,Ls,-wr),new L(0,Ls,wr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class fu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Yl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yl,jl,$l),this._renderer.xr.enabled=Kl,t.scissorTest=!1,ja(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:aa,format:ai,colorSpace:Gr,depthBuffer:!1},s=tp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nM(r)),this._blurMaterial=iM(r,t,e)}return s}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,i,s){const a=new Un(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jf),h.toneMapping=ms,h.autoClear=!1;const f=new li({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new dt(new Tn,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Jf),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;ja(s,S*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Br||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ep());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ja(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ql)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qf[(s-r-1)%Qf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new dt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);const p=[];let S=0;for(let R=0;R<Ns;++R){const C=R/v,w=Math.exp(-C*C/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[s],P=3*x*(s>y-Cr?s-y+Cr:0),T=4*(this._cubeSize-x);ja(e,P,T,3*x,2*x),c.setRenderTarget(e),c.render(u,ql)}}function nM(n){const t=[],e=[],i=[];let s=n;const r=n-Cr+1+Zf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Cr?c=Zf[o-n+Cr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,C=T>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];S.set(w,v*g*T),y.set(d,m*g*T);const _=[T,T,T,T,T,T];x.set(_,p*g*T)}const P=new Oe;P.setAttribute("position",new oe(S,v)),P.setAttribute("uv",new oe(y,m)),P.setAttribute("faceIndex",new oe(x,p)),t.push(P),s>Cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tp(n,t,e){const i=new Ys(n,t,e);return i.texture.mapping=zc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ja(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function iM(n,t,e){const i=new Float32Array(Ns),s=new L(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:id(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function ep(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function np(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function sM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Dh||c===Lh,h=c===Br||c===kr;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fu(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new fu(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function rM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function oM(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let y=0,x=S.length;y<x;y+=3){const P=S[y+0],T=S[y+1],R=S[y+2];d.push(P,T,T,R,R,P)}}else if(g!==void 0){const S=g.array;v=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){const P=y+0,T=y+1,R=y+2;d.push(P,T,T,R,R,P)}}else return;const m=new(Jm(d)?i0:n0)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function aM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function lM(n,t,e){const i=new WeakMap,s=new ge;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let _=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let P=a.attributes.position.count*x,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*T*4*u),C=new t0(R,P,T,u);C.type=Gi,C.needsUpdate=!0;const w=x*4;for(let D=0;D<u;D++){const N=p[D],O=S[D],G=y[D],X=P*T*4*D;for(let H=0;H<N.count;H++){const K=H*w;g===!0&&(s.fromBufferAttribute(N,H),R[X+K+0]=s.x,R[X+K+1]=s.y,R[X+K+2]=s.z,R[X+K+3]=0),v===!0&&(s.fromBufferAttribute(O,H),R[X+K+4]=s.x,R[X+K+5]=s.y,R[X+K+6]=s.z,R[X+K+7]=0),m===!0&&(s.fromBufferAttribute(G,H),R[X+K+8]=s.x,R[X+K+9]=s.y,R[X+K+10]=s.z,R[X+K+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new et(P,T)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function hM(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const E0=new Mn,ip=new l0(1,1),b0=new t0,T0=new lv,A0=new o0,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),cp=new Float32Array(4);function so(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xc(n,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function fM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function pM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function mM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;cp.set(i),n.uniformMatrix2fv(this.addr,!1,cp),Qe(e,i)}}function gM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),Qe(e,i)}}function _M(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),Qe(e,i)}}function vM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function yM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function MM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function SM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function EM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function bM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function TM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ip.compareFunction=Zm,r=ip):r=E0,e.setTexture2D(t||r,s)}function AM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||T0,s)}function RM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||A0,s)}function PM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||b0,s)}function CM(n){switch(n){case 5126:return uM;case 35664:return dM;case 35665:return fM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return _M;case 5124:case 35670:return vM;case 35667:case 35671:return xM;case 35668:case 35672:return yM;case 35669:case 35673:return MM;case 5125:return SM;case 36294:return wM;case 36295:return EM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return PM}}function DM(n,t){n.uniform1fv(this.addr,t)}function LM(n,t){const e=so(t,this.size,2);n.uniform2fv(this.addr,e)}function IM(n,t){const e=so(t,this.size,3);n.uniform3fv(this.addr,e)}function UM(n,t){const e=so(t,this.size,4);n.uniform4fv(this.addr,e)}function NM(n,t){const e=so(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function FM(n,t){const e=so(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function OM(n,t){const e=so(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function BM(n,t){n.uniform1iv(this.addr,t)}function kM(n,t){n.uniform2iv(this.addr,t)}function zM(n,t){n.uniform3iv(this.addr,t)}function HM(n,t){n.uniform4iv(this.addr,t)}function GM(n,t){n.uniform1uiv(this.addr,t)}function VM(n,t){n.uniform2uiv(this.addr,t)}function WM(n,t){n.uniform3uiv(this.addr,t)}function XM(n,t){n.uniform4uiv(this.addr,t)}function qM(n,t,e){const i=this.cache,s=t.length,r=Xc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||E0,r[o])}function YM(n,t,e){const i=this.cache,s=t.length,r=Xc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||T0,r[o])}function jM(n,t,e){const i=this.cache,s=t.length,r=Xc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||A0,r[o])}function $M(n,t,e){const i=this.cache,s=t.length,r=Xc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||b0,r[o])}function KM(n){switch(n){case 5126:return DM;case 35664:return LM;case 35665:return IM;case 35666:return UM;case 35674:return NM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return BM;case 35667:case 35671:return kM;case 35668:case 35672:return zM;case 35669:case 35673:return HM;case 5125:return GM;case 36294:return VM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return $M}}class ZM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=CM(e.type)}}class JM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=KM(e.type)}}class QM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Zl=/(\w+)(\])?(\[|\.)?/g;function lp(n,t){n.seq.push(t),n.map[t.id]=t}function t3(n,t,e){const i=n.name,s=i.length;for(Zl.lastIndex=0;;){const r=Zl.exec(i),o=Zl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lp(e,l===void 0?new ZM(a,n,t):new JM(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new QM(a),lp(e,u)),e=u}}}class pc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function hp(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const e3=37297;let n3=0;function i3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const up=new qt;function s3(n){re._getMatrix(up,re.workingColorSpace,n);const t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case yc:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+i3(n.getShaderSource(t),o)}else return s}function r3(n,t){const e=s3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o3(n,t){let e;switch(t){case M_:e="Linear";break;case S_:e="Reinhard";break;case w_:e="Cineon";break;case Bm:e="ACESFilmic";break;case b_:e="AgX";break;case T_:e="Neutral";break;case E_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $a=new L;function a3(){re.getLuminanceCoefficients($a);const n=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function l3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Do(n){return n!==""}function fp(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u3=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(u3,f3)}const d3=new Map;function f3(n,t){let e=$t[t];if(e===void 0){const i=d3.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pu(e)}const p3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(p3,m3)}function m3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function g3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===t_?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function _3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case kr:t="ENVMAP_TYPE_CUBE";break;case zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function x3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Om:t="ENVMAP_BLENDING_MULTIPLY";break;case x_:t="ENVMAP_BLENDING_MIX";break;case y_:t="ENVMAP_BLENDING_ADD";break}return t}function y3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M3(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=g3(e),l=_3(e),h=v3(e),u=x3(e),d=y3(e),f=c3(e),g=l3(r),v=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Do).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Do).join(`
`),p.length>0&&(p+=`
`)):(m=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),p=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?$t.tonemapping_pars_fragment:"",e.toneMapping!==ms?o3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,r3("linearToOutputTexel",e.outputColorSpace),a3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),o=pu(o),o=fp(o,e),o=pp(o,e),a=pu(a),a=fp(a,e),a=pp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+o,x=S+p+a,P=hp(s,s.VERTEX_SHADER,y),T=hp(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(D){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(T).trim();let X=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,T);else{const K=dp(s,P,"vertex"),V=dp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+K+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(H=!1);H&&(D.diagnostics={runnable:X,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(T),C=new pc(s,v),w=h3(s,v)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,e3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let S3=0;class w3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new E3(t),e.set(t,i)),i}}class E3{constructor(t){this.id=S3++,this.code=t,this.usedTimes=0}}function b3(n,t,e,i,s,r,o){const a=new Xu,c=new w3,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,D,N,O){const G=N.fog,X=O.geometry,H=w.isMeshStandardMaterial?N.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),V=K&&K.mapping===zc?K.image.height:null,ht=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=gt!==void 0?gt.length:0;let zt=0;X.morphAttributes.position!==void 0&&(zt=1),X.morphAttributes.normal!==void 0&&(zt=2),X.morphAttributes.color!==void 0&&(zt=3);let Zt,q,at,ct;if(ht){const de=yi[ht];Zt=de.vertexShader,q=de.fragmentShader}else Zt=w.vertexShader,q=w.fragmentShader,c.update(w),at=c.getVertexShaderID(w),ct=c.getFragmentShaderID(w);const st=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,Yt=!!w.map,J=!!w.matcap,tt=!!K,A=!!w.aoMap,pt=!!w.lightMap,$=!!w.bumpMap,lt=!!w.normalMap,it=!!w.displacementMap,ut=!!w.emissiveMap,nt=!!w.metalnessMap,b=!!w.roughnessMap,M=w.anisotropy>0,B=w.clearcoat>0,Y=w.dispersion>0,Z=w.iridescence>0,j=w.sheen>0,wt=w.transmission>0,ft=M&&!!w.anisotropyMap,St=B&&!!w.clearcoatMap,Jt=B&&!!w.clearcoatNormalMap,ot=B&&!!w.clearcoatRoughnessMap,Tt=Z&&!!w.iridescenceMap,Ht=Z&&!!w.iridescenceThicknessMap,Gt=j&&!!w.sheenColorMap,At=j&&!!w.sheenRoughnessMap,te=!!w.specularMap,jt=!!w.specularColorMap,ye=!!w.specularIntensityMap,I=wt&&!!w.transmissionMap,_t=wt&&!!w.thicknessMap,W=!!w.gradientMap,Q=!!w.alphaMap,Mt=w.alphaTest>0,yt=!!w.alphaHash,Xt=!!w.extensions;let Ue=ms;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ue=n.toneMapping);const cn={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:q,defines:w.defines,customVertexShaderID:at,customFragmentShaderID:ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Gr,alphaToCoverage:!!w.alphaToCoverage,map:Yt,matcap:J,envMap:tt,envMapMode:tt&&K.mapping,envMapCubeUVHeight:V,aoMap:A,lightMap:pt,bumpMap:$,normalMap:lt,displacementMap:d&&it,emissiveMap:ut,normalMapObjectSpace:lt&&w.normalMapType===C_,normalMapTangentSpace:lt&&w.normalMapType===Km,metalnessMap:nt,roughnessMap:b,anisotropy:M,anisotropyMap:ft,clearcoat:B,clearcoatMap:St,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ot,dispersion:Y,iridescence:Z,iridescenceMap:Tt,iridescenceThicknessMap:Ht,sheen:j,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:te,specularColorMap:jt,specularIntensityMap:ye,transmission:wt,transmissionMap:I,thicknessMap:_t,gradientMap:W,opaque:w.transparent===!1&&w.blending===Lr&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:Mt,alphaHash:yt,combine:w.combine,mapUv:Yt&&v(w.map.channel),aoMapUv:A&&v(w.aoMap.channel),lightMapUv:pt&&v(w.lightMap.channel),bumpMapUv:$&&v(w.bumpMap.channel),normalMapUv:lt&&v(w.normalMap.channel),displacementMapUv:it&&v(w.displacementMap.channel),emissiveMapUv:ut&&v(w.emissiveMap.channel),metalnessMapUv:nt&&v(w.metalnessMap.channel),roughnessMapUv:b&&v(w.roughnessMap.channel),anisotropyMapUv:ft&&v(w.anisotropyMap.channel),clearcoatMapUv:St&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(w.sheenRoughnessMap.channel),specularMapUv:te&&v(w.specularMap.channel),specularColorMapUv:jt&&v(w.specularColorMap.channel),specularIntensityMapUv:ye&&v(w.specularIntensityMap.channel),transmissionMapUv:I&&v(w.transmissionMap.channel),thicknessMapUv:_t&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(lt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Yt||Q),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:zt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&re.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:ut&&w.emissiveMap.isVideoTexture===!0&&re.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Si,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)_.push(D),_.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(_,w),y(_,w),_.push(n.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const _=g[w.type];let D;if(_){const N=yi[_];D=Mv.clone(N.uniforms)}else D=w.uniforms;return D}function P(w,_){let D;for(let N=0,O=h.length;N<O;N++){const G=h[N];if(G.cacheKey===_){D=G,++D.usedTimes;break}}return D===void 0&&(D=new M3(n,_,w,r),h.push(D)),D}function T(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:C}}function T3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function A3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _p(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||A3),i.length>1&&i.sort(d||_p),s.length>1&&s.sort(d||_p)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function R3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new vp,n.set(i,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function P3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function C3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let D3=0;function L3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I3(n){const t=new P3,e=C3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new xe,o=new xe;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,y=0,x=0,P=0,T=0,R=0;l.sort(L3);for(let w=0,_=l.length;w<_;w++){const D=l[w],N=D.color,O=D.intensity,G=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],O);R++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,V=e.get(D);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=D.shadow.matrix,S++}i.directional[f]=H,f++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(N).multiplyScalar(O),H.distance=G,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[v]=H;const K=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,K.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[v]=K.matrix,D.castShadow){const V=e.get(D);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=X,x++}v++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(N).multiplyScalar(O),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=H,m++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const K=D.shadow,V=e.get(D);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=H,g++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(O),H.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=R,i.version=D3++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function xp(n){const t=new I3(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function U3(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new xp(n),t.set(s,[a])):r>=o.length?(a=new xp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const N3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F3=`uniform sampler2D shadow_pass;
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
}`;function O3(n,t,e){let i=new ju;const s=new et,r=new et,o=new ge,a=new o2({depthPacking:P_}),c=new a2,l={},h=e.maxTextureSize,u={[qi]:yn,[yn]:qi,[Si]:Si},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:N3,fragmentShader:F3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fm;let p=this.type;this.render=function(T,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=n.getRenderTarget(),_=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ps),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==zi&&this.type===zi,G=p===zi&&this.type!==zi;for(let X=0,H=T.length;X<H;X++){const K=T[X],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ht=V.getFrameExtents();if(s.multiply(ht),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,V.mapSize.y=r.y)),V.map===null||O===!0||G===!0){const xt=this.type!==zi?{minFilter:ci,magFilter:ci}:{};V.map!==null&&V.map.dispose(),V.map=new Ys(s.x,s.y,xt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const gt=V.getViewportCount();for(let xt=0;xt<gt;xt++){const zt=V.getViewport(xt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),N.viewport(o),V.updateMatrices(K,xt),i=V.getFrustum(),x(R,C,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===zi&&S(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,_,D)};function S(T,R){const C=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ys(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,C,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,C,f,v,null)}function y(T,R,C,w){let _=null;const D=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)_=D;else if(_=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=_.uuid,O=R.uuid;let G=l[N];G===void 0&&(G={},l[N]=G);let X=G[O];X===void 0&&(X=_.clone(),G[O]=X,R.addEventListener("dispose",P)),_=X}if(_.visible=R.visible,_.wireframe=R.wireframe,w===zi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=n.properties.get(_);N.light=C}return _}function x(T,R,C,w,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===zi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const O=t.update(T),G=T.material;if(Array.isArray(G)){const X=O.groups;for(let H=0,K=X.length;H<K;H++){const V=X[H],ht=G[V.materialIndex];if(ht&&ht.visible){const gt=y(T,ht,w,_);T.onBeforeShadow(n,T,R,C,O,gt,V),n.renderBufferDirect(C,null,O,gt,T,V),T.onAfterShadow(n,T,R,C,O,gt,V)}}}else if(G.visible){const X=y(T,G,w,_);T.onBeforeShadow(n,T,R,C,O,X,null),n.renderBufferDirect(C,null,O,X,T,null),T.onAfterShadow(n,T,R,C,O,X,null)}}const N=T.children;for(let O=0,G=N.length;O<G;O++)x(N[O],R,C,w,_)}function P(T){T.target.removeEventListener("dispose",P);for(const C in l){const w=l[C],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const B3={[Eh]:bh,[Th]:Ph,[Ah]:Ch,[Or]:Rh,[bh]:Eh,[Ph]:Th,[Ch]:Ah,[Rh]:Or};function k3(n,t){function e(){let I=!1;const _t=new ge;let W=null;const Q=new ge(0,0,0,0);return{setMask:function(Mt){W!==Mt&&!I&&(n.colorMask(Mt,Mt,Mt,Mt),W=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,yt,Xt,Ue,cn){cn===!0&&(Mt*=Ue,yt*=Ue,Xt*=Ue),_t.set(Mt,yt,Xt,Ue),Q.equals(_t)===!1&&(n.clearColor(Mt,yt,Xt,Ue),Q.copy(_t))},reset:function(){I=!1,W=null,Q.set(-1,0,0,0)}}}function i(){let I=!1,_t=!1,W=null,Q=null,Mt=null;return{setReversed:function(yt){if(_t!==yt){const Xt=t.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Ue=Mt;Mt=null,this.setClear(Ue)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?st(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(yt){W!==yt&&!I&&(n.depthMask(yt),W=yt)},setFunc:function(yt){if(_t&&(yt=B3[yt]),Q!==yt){switch(yt){case Eh:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case Th:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case Ah:n.depthFunc(n.EQUAL);break;case Rh:n.depthFunc(n.GEQUAL);break;case Ph:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=yt}},setLocked:function(yt){I=yt},setClear:function(yt){Mt!==yt&&(_t&&(yt=1-yt),n.clearDepth(yt),Mt=yt)},reset:function(){I=!1,W=null,Q=null,Mt=null,_t=!1}}}function s(){let I=!1,_t=null,W=null,Q=null,Mt=null,yt=null,Xt=null,Ue=null,cn=null;return{setTest:function(de){I||(de?st(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(de){_t!==de&&!I&&(n.stencilMask(de),_t=de)},setFunc:function(de,ei,Ui){(W!==de||Q!==ei||Mt!==Ui)&&(n.stencilFunc(de,ei,Ui),W=de,Q=ei,Mt=Ui)},setOp:function(de,ei,Ui){(yt!==de||Xt!==ei||Ue!==Ui)&&(n.stencilOp(de,ei,Ui),yt=de,Xt=ei,Ue=Ui)},setLocked:function(de){I=de},setClear:function(de){cn!==de&&(n.clearStencil(de),cn=de)},reset:function(){I=!1,_t=null,W=null,Q=null,Mt=null,yt=null,Xt=null,Ue=null,cn=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,y=null,x=null,P=null,T=null,R=new Ut(0,0,0),C=0,w=!1,_=null,D=null,N=null,O=null,G=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=K>=2);let ht=null,gt={};const xt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),Zt=new ge().fromArray(xt),q=new ge().fromArray(zt);function at(I,_t,W,Q){const Mt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(I,yt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<W;Xt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(_t+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return yt}const ct={};ct[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Or),$(!1),lt(df),st(n.CULL_FACE),A(ps);function st(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Pt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Lt(I,_t){return u[I]!==_t?(n.bindFramebuffer(I,_t),u[I]=_t,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ft(I,_t){let W=f,Q=!1;if(I){W=d.get(_t),W===void 0&&(W=[],d.set(_t,W));const Mt=I.textures;if(W.length!==Mt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Xt=Mt.length;yt<Xt;yt++)W[yt]=n.COLOR_ATTACHMENT0+yt;W.length=Mt.length,Q=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Q=!0);Q&&n.drawBuffers(W)}function Yt(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const J={[Us]:n.FUNC_ADD,[n_]:n.FUNC_SUBTRACT,[i_]:n.FUNC_REVERSE_SUBTRACT};J[s_]=n.MIN,J[r_]=n.MAX;const tt={[o_]:n.ZERO,[a_]:n.ONE,[c_]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[p_]:n.SRC_ALPHA_SATURATE,[d_]:n.DST_COLOR,[h_]:n.DST_ALPHA,[l_]:n.ONE_MINUS_SRC_COLOR,[wh]:n.ONE_MINUS_SRC_ALPHA,[f_]:n.ONE_MINUS_DST_COLOR,[u_]:n.ONE_MINUS_DST_ALPHA,[m_]:n.CONSTANT_COLOR,[g_]:n.ONE_MINUS_CONSTANT_COLOR,[__]:n.CONSTANT_ALPHA,[v_]:n.ONE_MINUS_CONSTANT_ALPHA};function A(I,_t,W,Q,Mt,yt,Xt,Ue,cn,de){if(I===ps){v===!0&&(Pt(n.BLEND),v=!1);return}if(v===!1&&(st(n.BLEND),v=!0),I!==e_){if(I!==m||de!==w){if((p!==Us||x!==Us)&&(n.blendEquation(n.FUNC_ADD),p=Us,x=Us),de)switch(I){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.ONE,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,y=null,P=null,T=null,R.set(0,0,0),C=0,m=I,w=de}return}Mt=Mt||_t,yt=yt||W,Xt=Xt||Q,(_t!==p||Mt!==x)&&(n.blendEquationSeparate(J[_t],J[Mt]),p=_t,x=Mt),(W!==S||Q!==y||yt!==P||Xt!==T)&&(n.blendFuncSeparate(tt[W],tt[Q],tt[yt],tt[Xt]),S=W,y=Q,P=yt,T=Xt),(Ue.equals(R)===!1||cn!==C)&&(n.blendColor(Ue.r,Ue.g,Ue.b,cn),R.copy(Ue),C=cn),m=I,w=!1}function pt(I,_t){I.side===Si?Pt(n.CULL_FACE):st(n.CULL_FACE);let W=I.side===yn;_t&&(W=!W),$(W),I.blending===Lr&&I.transparent===!1?A(ps):A(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Q=I.stencilWrite;a.setTest(Q),Q&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(I){_!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),_=I)}function lt(I){I!==J1?(st(n.CULL_FACE),I!==D&&(I===df?n.cullFace(n.BACK):I===Q1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),D=I}function it(I){I!==N&&(H&&n.lineWidth(I),N=I)}function ut(I,_t,W){I?(st(n.POLYGON_OFFSET_FILL),(O!==_t||G!==W)&&(n.polygonOffset(_t,W),O=_t,G=W)):Pt(n.POLYGON_OFFSET_FILL)}function nt(I){I?st(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function b(I){I===void 0&&(I=n.TEXTURE0+X-1),ht!==I&&(n.activeTexture(I),ht=I)}function M(I,_t,W){W===void 0&&(ht===null?W=n.TEXTURE0+X-1:W=ht);let Q=gt[W];Q===void 0&&(Q={type:void 0,texture:void 0},gt[W]=Q),(Q.type!==I||Q.texture!==_t)&&(ht!==W&&(n.activeTexture(W),ht=W),n.bindTexture(I,_t||ct[I]),Q.type=I,Q.texture=_t)}function B(){const I=gt[ht];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(I){Zt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Zt.copy(I))}function At(I){q.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function te(I,_t){let W=l.get(_t);W===void 0&&(W=new WeakMap,l.set(_t,W));let Q=W.get(I);Q===void 0&&(Q=n.getUniformBlockIndex(_t,I.name),W.set(I,Q))}function jt(I,_t){const Q=l.get(_t).get(I);c.get(_t)!==Q&&(n.uniformBlockBinding(_t,Q,I.__bindingPointIndex),c.set(_t,Q))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,gt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,y=null,x=null,P=null,T=null,R=new Ut(0,0,0),C=0,w=!1,_=null,D=null,N=null,O=null,G=null,Zt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Pt,bindFramebuffer:Lt,drawBuffers:Ft,useProgram:Yt,setBlending:A,setMaterial:pt,setFlipSided:$,setCullFace:lt,setLineWidth:it,setPolygonOffset:ut,setScissorTest:nt,activeTexture:b,bindTexture:M,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:Tt,texImage3D:Ht,updateUBOMapping:te,uniformBlockBinding:jt,texStorage2D:Jt,texStorage3D:ot,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:ft,compressedTexSubImage3D:St,scissor:Gt,viewport:At,reset:ye}}function z3(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return f?new OffscreenCanvas(b,M):Sc("canvas")}function v(b,M,B){let Y=1;const Z=nt(b);if((Z.width>B||Z.height>B)&&(Y=B/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const j=Math.floor(Y*Z.width),wt=Math.floor(Y*Z.height);u===void 0&&(u=g(j,wt));const ft=M?g(j,wt):u;return ft.width=j,ft.height=wt,ft.getContext("2d").drawImage(b,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+wt+")."),ft}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(b,M,B,Y,Z=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j=M;if(M===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),M===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),M===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),M===n.RGBA){const wt=Z?yc:re.getTransfer(Y);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=wt===me?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(b,M){let B;return b?M===null||M===qs||M===zr?B=n.DEPTH24_STENCIL8:M===Gi?B=n.DEPTH32F_STENCIL8:M===Go&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qs||M===zr?B=n.DEPTH_COMPONENT24:M===Gi?B=n.DEPTH_COMPONENT32F:M===Go&&(B=n.DEPTH_COMPONENT16),B}function P(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==ci&&b.minFilter!==wi?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function T(b){const M=b.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function R(b){const M=b.target;M.removeEventListener("dispose",R),_(M)}function C(b){const M=i.get(b);if(M.__webglInit===void 0)return;const B=b.source,Y=d.get(B);if(Y){const Z=Y[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(b),Object.keys(Y).length===0&&d.delete(B)}i.remove(b)}function w(b){const M=i.get(b);n.deleteTexture(M.__webglTexture);const B=b.source,Y=d.get(B);delete Y[M.__cacheKey],o.memory.textures--}function _(b){const M=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let Z=0;Z<M.__webglFramebuffer[Y].length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Y][Z]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=b.textures;for(let Y=0,Z=B.length;Y<Z;Y++){const j=i.get(B[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(B[Y])}i.remove(b)}let D=0;function N(){D=0}function O(){const b=D;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),D+=1,b}function G(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function X(b,M){const B=i.get(b);if(b.isVideoTexture&&it(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){const Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,b,M);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function H(b,M){const B=i.get(b);if(b.version>0&&B.__version!==b.version){q(B,b,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function K(b,M){const B=i.get(b);if(b.version>0&&B.__version!==b.version){q(B,b,M);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function V(b,M){const B=i.get(b);if(b.version>0&&B.__version!==b.version){at(B,b,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}const ht={[Ih]:n.REPEAT,[Os]:n.CLAMP_TO_EDGE,[Uh]:n.MIRRORED_REPEAT},gt={[ci]:n.NEAREST,[A_]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[Bs]:n.LINEAR_MIPMAP_LINEAR},xt={[D_]:n.NEVER,[O_]:n.ALWAYS,[L_]:n.LESS,[Zm]:n.LEQUAL,[I_]:n.EQUAL,[F_]:n.GEQUAL,[U_]:n.GREATER,[N_]:n.NOTEQUAL};function zt(b,M){if(M.type===Gi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===wi||M.magFilter===xl||M.magFilter===Ma||M.magFilter===Bs||M.minFilter===wi||M.minFilter===xl||M.minFilter===Ma||M.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ht[M.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ht[M.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ht[M.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,gt[M.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ci||M.minFilter!==Ma&&M.minFilter!==Bs||M.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Zt(b,M){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",T));const Y=M.source;let Z=d.get(Y);Z===void 0&&(Z={},d.set(Y,Z));const j=G(M);if(j!==b.__cacheKey){Z[j]===void 0&&(Z[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[j].usedTimes++;const wt=Z[b.__cacheKey];wt!==void 0&&(Z[b.__cacheKey].usedTimes--,wt.usedTimes===0&&w(M)),b.__cacheKey=j,b.__webglTexture=Z[j].texture}return B}function q(b,M,B){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);const Z=Zt(b,M),j=M.source;e.bindTexture(Y,b.__webglTexture,n.TEXTURE0+B);const wt=i.get(j);if(j.version!==wt.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);const ft=re.getPrimaries(re.workingColorSpace),St=M.colorSpace===us?null:re.getPrimaries(M.colorSpace),Jt=M.colorSpace===us||ft===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ot=v(M.image,!1,s.maxTextureSize);ot=ut(M,ot);const Tt=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type);let Gt=y(M.internalFormat,Tt,Ht,M.colorSpace,M.isVideoTexture);zt(Y,M);let At;const te=M.mipmaps,jt=M.isVideoTexture!==!0,ye=wt.__version===void 0||Z===!0,I=j.dataReady,_t=P(M,ot);if(M.isDepthTexture)Gt=x(M.format===Hr,M.type),ye&&(jt?e.texStorage2D(n.TEXTURE_2D,1,Gt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Gt,ot.width,ot.height,0,Tt,Ht,null));else if(M.isDataTexture)if(te.length>0){jt&&ye&&e.texStorage2D(n.TEXTURE_2D,_t,Gt,te[0].width,te[0].height);for(let W=0,Q=te.length;W<Q;W++)At=te[W],jt?I&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,At.width,At.height,Tt,Ht,At.data):e.texImage2D(n.TEXTURE_2D,W,Gt,At.width,At.height,0,Tt,Ht,At.data);M.generateMipmaps=!1}else jt?(ye&&e.texStorage2D(n.TEXTURE_2D,_t,Gt,ot.width,ot.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Tt,Ht,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,ot.width,ot.height,0,Tt,Ht,ot.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){jt&&ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Gt,te[0].width,te[0].height,ot.depth);for(let W=0,Q=te.length;W<Q;W++)if(At=te[W],M.format!==ai)if(Tt!==null)if(jt){if(I)if(M.layerUpdates.size>0){const Mt=Kf(At.width,At.height,M.format,M.type);for(const yt of M.layerUpdates){const Xt=At.data.subarray(yt*Mt/At.data.BYTES_PER_ELEMENT,(yt+1)*Mt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,yt,At.width,At.height,1,Tt,Xt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,At.width,At.height,ot.depth,Tt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Gt,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,At.width,At.height,ot.depth,Tt,Ht,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Gt,At.width,At.height,ot.depth,0,Tt,Ht,At.data)}else{jt&&ye&&e.texStorage2D(n.TEXTURE_2D,_t,Gt,te[0].width,te[0].height);for(let W=0,Q=te.length;W<Q;W++)At=te[W],M.format!==ai?Tt!==null?jt?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?I&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,At.width,At.height,Tt,Ht,At.data):e.texImage2D(n.TEXTURE_2D,W,Gt,At.width,At.height,0,Tt,Ht,At.data)}else if(M.isDataArrayTexture)if(jt){if(ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Gt,ot.width,ot.height,ot.depth),I)if(M.layerUpdates.size>0){const W=Kf(ot.width,ot.height,M.format,M.type);for(const Q of M.layerUpdates){const Mt=ot.data.subarray(Q*W/ot.data.BYTES_PER_ELEMENT,(Q+1)*W/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,Tt,Ht,Mt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Ht,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,ot.width,ot.height,ot.depth,0,Tt,Ht,ot.data);else if(M.isData3DTexture)jt?(ye&&e.texStorage3D(n.TEXTURE_3D,_t,Gt,ot.width,ot.height,ot.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Ht,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,ot.width,ot.height,ot.depth,0,Tt,Ht,ot.data);else if(M.isFramebufferTexture){if(ye)if(jt)e.texStorage2D(n.TEXTURE_2D,_t,Gt,ot.width,ot.height);else{let W=ot.width,Q=ot.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Gt,W,Q,0,Tt,Ht,null),W>>=1,Q>>=1}}else if(te.length>0){if(jt&&ye){const W=nt(te[0]);e.texStorage2D(n.TEXTURE_2D,_t,Gt,W.width,W.height)}for(let W=0,Q=te.length;W<Q;W++)At=te[W],jt?I&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Tt,Ht,At):e.texImage2D(n.TEXTURE_2D,W,Gt,Tt,Ht,At);M.generateMipmaps=!1}else if(jt){if(ye){const W=nt(ot);e.texStorage2D(n.TEXTURE_2D,_t,Gt,W.width,W.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Ht,ot)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Tt,Ht,ot);m(M)&&p(Y),wt.__version=j.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function at(b,M,B){if(M.image.length!==6)return;const Y=Zt(b,M),Z=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+B);const j=i.get(Z);if(Z.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+B);const wt=re.getPrimaries(re.workingColorSpace),ft=M.colorSpace===us?null:re.getPrimaries(M.colorSpace),St=M.colorSpace===us||wt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,ot=M.image[0]&&M.image[0].isDataTexture,Tt=[];for(let Q=0;Q<6;Q++)!Jt&&!ot?Tt[Q]=v(M.image[Q],!0,s.maxCubemapSize):Tt[Q]=ot?M.image[Q].image:M.image[Q],Tt[Q]=ut(M,Tt[Q]);const Ht=Tt[0],Gt=r.convert(M.format,M.colorSpace),At=r.convert(M.type),te=y(M.internalFormat,Gt,At,M.colorSpace),jt=M.isVideoTexture!==!0,ye=j.__version===void 0||Y===!0,I=Z.dataReady;let _t=P(M,Ht);zt(n.TEXTURE_CUBE_MAP,M);let W;if(Jt){jt&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,te,Ht.width,Ht.height);for(let Q=0;Q<6;Q++){W=Tt[Q].mipmaps;for(let Mt=0;Mt<W.length;Mt++){const yt=W[Mt];M.format!==ai?Gt!==null?jt?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,te,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,yt.width,yt.height,Gt,At,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,te,yt.width,yt.height,0,Gt,At,yt.data)}}}else{if(W=M.mipmaps,jt&&ye){W.length>0&&_t++;const Q=nt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){jt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Tt[Q].width,Tt[Q].height,Gt,At,Tt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,Tt[Q].width,Tt[Q].height,0,Gt,At,Tt[Q].data);for(let Mt=0;Mt<W.length;Mt++){const Xt=W[Mt].image[Q].image;jt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Xt.width,Xt.height,Gt,At,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,te,Xt.width,Xt.height,0,Gt,At,Xt.data)}}else{jt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Gt,At,Tt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,Gt,At,Tt[Q]);for(let Mt=0;Mt<W.length;Mt++){const yt=W[Mt];jt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Gt,At,yt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,te,Gt,At,yt.image[Q])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),j.__version=Z.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ct(b,M,B,Y,Z,j){const wt=r.convert(B.format,B.colorSpace),ft=r.convert(B.type),St=y(B.internalFormat,wt,ft,B.colorSpace),Jt=i.get(M),ot=i.get(B);if(ot.__renderTarget=M,!Jt.__hasExternalTextures){const Tt=Math.max(1,M.width>>j),Ht=Math.max(1,M.height>>j);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,j,St,Tt,Ht,M.depth,0,wt,ft,null):e.texImage2D(Z,j,St,Tt,Ht,0,wt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),lt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,ot.__webglTexture,0,$(M)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,ot.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(b,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,b),M.depthBuffer){const Y=M.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,j=x(M.stencilBuffer,Z),wt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=$(M);lt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,j,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,b)}else{const Y=M.textures;for(let Z=0;Z<Y.length;Z++){const j=Y[Z],wt=r.convert(j.format,j.colorSpace),ft=r.convert(j.type),St=y(j.internalFormat,wt,ft,j.colorSpace),Jt=$(M);B&&lt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,St,M.width,M.height):lt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,St,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,St,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const Z=Y.__webglTexture,j=$(M);if(M.depthTexture.format===Ir)lt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(M.depthTexture.format===Hr)lt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Lt(b){const M=i.get(b),B=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const Y=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=Y}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Pt(M.__webglFramebuffer,b)}else if(B){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),st(M.__webglDepthbuffer[Y],b,!1);else{const Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),st(M.__webglDepthbuffer,b,!1);else{const Y=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(b,M,B){const Y=i.get(b);M!==void 0&&ct(Y.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Lt(b)}function Yt(b){const M=b.texture,B=i.get(b),Y=i.get(M);b.addEventListener("dispose",R);const Z=b.textures,j=b.isWebGLCubeRenderTarget===!0,wt=Z.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,o.memory.textures++),j){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let St=0;St<M.mipmaps.length;St++)B.__webglFramebuffer[ft][St]=n.createFramebuffer()}else B.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)B.__webglFramebuffer[ft]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ft=0,St=Z.length;ft<St;ft++){const Jt=i.get(Z[ft]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&lt(b)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<Z.length;ft++){const St=Z[ft];B.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const Jt=r.convert(St.format,St.colorSpace),ot=r.convert(St.type),Tt=y(St.internalFormat,Jt,ot,St.colorSpace,b.isXRRenderTarget===!0),Ht=$(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Tt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),st(B.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),zt(n.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let St=0;St<M.mipmaps.length;St++)ct(B.__webglFramebuffer[ft][St],b,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,St);else ct(B.__webglFramebuffer[ft],b,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ft=0,St=Z.length;ft<St;ft++){const Jt=Z[ft],ot=i.get(Jt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),zt(n.TEXTURE_2D,Jt),ct(B.__webglFramebuffer,b,Jt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(Jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ft=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),zt(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let St=0;St<M.mipmaps.length;St++)ct(B.__webglFramebuffer[St],b,M,n.COLOR_ATTACHMENT0,ft,St);else ct(B.__webglFramebuffer,b,M,n.COLOR_ATTACHMENT0,ft,0);m(M)&&p(ft),e.unbindTexture()}b.depthBuffer&&Lt(b)}function J(b){const M=b.textures;for(let B=0,Y=M.length;B<Y;B++){const Z=M[B];if(m(Z)){const j=S(b),wt=i.get(Z).__webglTexture;e.bindTexture(j,wt),p(j),e.unbindTexture()}}}const tt=[],A=[];function pt(b){if(b.samples>0){if(lt(b)===!1){const M=b.textures,B=b.width,Y=b.height;let Z=n.COLOR_BUFFER_BIT;const j=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(b),ft=M.length>1;if(ft)for(let St=0;St<M.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<M.length;St++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);const Jt=i.get(M[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,B,Y,0,0,B,Y,Z,n.NEAREST),c===!0&&(tt.length=0,A.length=0,tt.push(n.COLOR_ATTACHMENT0+St),b.depthBuffer&&b.resolveDepthBuffer===!1&&(tt.push(j),A.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let St=0;St<M.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);const Jt=i.get(M[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const M=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function $(b){return Math.min(s.maxSamples,b.samples)}function lt(b){const M=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function it(b){const M=o.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function ut(b,M){const B=b.colorSpace,Y=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==Gr&&B!==us&&(re.getTransfer(B)===me?(Y!==ai||Z!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function nt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Ft,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=lt}function H3(n,t){function e(i,s=us){let r;const o=re.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zm)return n.BYTE;if(i===Hm)return n.SHORT;if(i===Go)return n.UNSIGNED_SHORT;if(i===Ou)return n.INT;if(i===qs)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===aa)return n.HALF_FLOAT;if(i===Vm)return n.ALPHA;if(i===Wm)return n.RGB;if(i===ai)return n.RGBA;if(i===Xm)return n.LUMINANCE;if(i===qm)return n.LUMINANCE_ALPHA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===Ym)return n.RED;if(i===zu)return n.RED_INTEGER;if(i===jm)return n.RG;if(i===Hu)return n.RG_INTEGER;if(i===Gu)return n.RGBA_INTEGER;if(i===lc||i===hc||i===uc||i===dc)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nh||i===Fh||i===Oh||i===Bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===zh||i===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===zh)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===$h||i===Kh||i===Zh||i===Jh||i===Qh||i===tu||i===eu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$h)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===nu||i===iu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fc)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$m||i===su||i===ru||i===ou)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const G3={type:"move"};class Jl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const V3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W3=`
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

}`;class X3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Jn({vertexShader:V3,fragmentShader:W3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q3 extends io{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new X3,m=e.getContextAttributes();let p=null,S=null;const y=[],x=[],P=new et;let T=null;const R=new Un;R.viewport=new ge;const C=new Un;C.viewport=new ge;const w=[R,C],_=new u2;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=y[q];return at===void 0&&(at=new Jl,y[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=y[q];return at===void 0&&(at=new Jl,y[q]=at),at.getGripSpace()},this.getHand=function(q){let at=y[q];return at===void 0&&(at=new Jl,y[q]=at),at.getHandSpace()};function O(q){const at=x.indexOf(q.inputSource);if(at===-1)return;const ct=y[at];ct!==void 0&&(ct.update(q.inputSource,q.frame,l||o),ct.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let q=0;q<y.length;q++){const at=x[q];at!==null&&(x[q]=null,y[q].disconnect(at))}D=null,N=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ct=null,st=null,Pt=null;m.depth&&(Pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?Hr:Ir,st=m.stencil?zr:qs);const Lt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ys(d.textureWidth,d.textureHeight,{format:ai,type:Yi,depthTexture:new l0(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ys(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(q){for(let at=0;at<q.removed.length;at++){const ct=q.removed[at],st=x.indexOf(ct);st>=0&&(x[st]=null,y[st].disconnect(ct))}for(let at=0;at<q.added.length;at++){const ct=q.added[at];let st=x.indexOf(ct);if(st===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=x.length){x.push(ct),st=Lt;break}else if(x[Lt]===null){x[Lt]=ct,st=Lt;break}if(st===-1)break}const Pt=y[st];Pt&&Pt.connect(ct)}}const H=new L,K=new L;function V(q,at,ct){H.setFromMatrixPosition(at.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);const st=H.distanceTo(K),Pt=at.projectionMatrix.elements,Lt=ct.projectionMatrix.elements,Ft=Pt[14]/(Pt[10]-1),Yt=Pt[14]/(Pt[10]+1),J=(Pt[9]+1)/Pt[5],tt=(Pt[9]-1)/Pt[5],A=(Pt[8]-1)/Pt[0],pt=(Lt[8]+1)/Lt[0],$=Ft*A,lt=Ft*pt,it=st/(-A+pt),ut=it*-A;if(at.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ut),q.translateZ(it),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const nt=Ft+it,b=Yt+it,M=$-ut,B=lt+(st-ut),Y=J*Yt/b*nt,Z=tt*Yt/b*nt;q.projectionMatrix.makePerspective(M,B,Y,Z,nt,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ht(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,ct=q.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),_.near=C.near=R.near=at,_.far=C.far=R.far=ct,(D!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),D=_.near,N=_.far),R.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,_.layers.mask=R.layers.mask|C.layers.mask;const st=q.parent,Pt=_.cameras;ht(_,st);for(let Lt=0;Lt<Pt.length;Lt++)ht(Pt[Lt],st);Pt.length===2?V(_,R,C):_.projectionMatrix.copy(R.projectionMatrix),gt(q,_,st)};function gt(q,at,ct){ct===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(ct.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let xt=null;function zt(q,at){if(h=at.getViewerPose(l||o),g=at,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let st=!1;ct.length!==_.cameras.length&&(_.cameras.length=0,st=!0);for(let Lt=0;Lt<ct.length;Lt++){const Ft=ct[Lt];let Yt=null;if(f!==null)Yt=f.getViewport(Ft);else{const tt=u.getViewSubImage(d,Ft);Yt=tt.viewport,Lt===0&&(t.setRenderTargetTextures(S,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(S))}let J=w[Lt];J===void 0&&(J=new Un,J.layers.enable(Lt),J.viewport=new ge,w[Lt]=J),J.matrix.fromArray(Ft.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ft.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Lt===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),st===!0&&_.cameras.push(J)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Lt=u.getDepthInformation(ct[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,s.renderState)}}for(let ct=0;ct<y.length;ct++){const st=x[ct],Pt=y[ct];st!==null&&Pt!==void 0&&Pt.update(st,at,l||o)}xt&&xt(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}const Zt=new w0;Zt.setAnimationLoop(zt),this.setAnimationLoop=function(q){xt=q},this.dispose=function(){}}}const Ps=new di,Y3=new xe;function j3(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,s0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,Ps.copy(x),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Y3.makeRotationFromEuler(Ps)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $3(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const x=y.program;i.uniformBlockBinding(S,x)}function l(S,y){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));const P=y.program;i.updateUBOMapping(S,P);const T=t.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){const y=u();S.__bindingPointIndex=y;const x=n.createBuffer(),P=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=s[S.id],x=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,R=x.length;T<R;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,_=C.length;w<_;w++){const D=C[w];if(f(D,T,w,P)===!0){const N=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let X=0;X<O.length;X++){const H=O[X],K=v(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,N+G,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,y,x,P){const T=S.value,R=y+"_"+x;if(P[R]===void 0)return typeof T=="number"||typeof T=="boolean"?P[R]=T:P[R]=T.clone(),!0;{const C=P[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return P[R]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(S){const y=S.uniforms;let x=0;const P=16;for(let R=0,C=y.length;R<C;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,D=w.length;_<D;_++){const N=w[_],O=Array.isArray(N.value)?N.value:[N.value];for(let G=0,X=O.length;G<X;G++){const H=O[G],K=v(H),V=x%P,ht=V%K.boundary,gt=V+ht;x+=ht,gt!==0&&P-gt<K.storage&&(x+=P-gt),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=K.storage}}}const T=x%P;return T>0&&(x+=P-T),S.__size=x,S.__cache={},this}function v(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class K3{constructor(t={}){const{canvas:e=tv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=ms,this.toneMappingExposure=1;const x=this;let P=!1,T=0,R=0,C=null,w=-1,_=null;const D=new ge,N=new ge;let O=null;const G=new Ut(0);let X=0,H=e.width,K=e.height,V=1,ht=null,gt=null;const xt=new ge(0,0,H,K),zt=new ge(0,0,H,K);let Zt=!1;const q=new ju;let at=!1,ct=!1;this.transmissionResolutionScale=1;const st=new xe,Pt=new xe,Lt=new L,Ft=new ge,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function tt(){return C===null?V:1}let A=i;function pt(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fu}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),A===null){const U="webgl2";if(A=pt(U,E),A===null)throw pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $,lt,it,ut,nt,b,M,B,Y,Z,j,wt,ft,St,Jt,ot,Tt,Ht,Gt,At,te,jt,ye,I;function _t(){$=new rM(A),$.init(),jt=new H3(A,$),lt=new Qy(A,$,t,jt),it=new k3(A,$),lt.reverseDepthBuffer&&d&&it.buffers.depth.setReversed(!0),ut=new cM(A),nt=new T3,b=new z3(A,$,it,nt,lt,jt,ut),M=new eM(x),B=new sM(x),Y=new m2(A),ye=new Zy(A,Y),Z=new oM(A,Y,ut,ye),j=new hM(A,Z,Y,ut),Gt=new lM(A,lt,b),ot=new tM(nt),wt=new b3(x,M,B,$,lt,ye,ot),ft=new j3(x,nt),St=new R3,Jt=new U3($),Ht=new Ky(x,M,B,it,j,f,c),Tt=new O3(x,j,lt),I=new $3(A,ut,lt,it),At=new Jy(A,$,ut),te=new aM(A,$,ut),ut.programs=wt.programs,x.capabilities=lt,x.extensions=$,x.properties=nt,x.renderLists=St,x.shadowMap=Tt,x.state=it,x.info=ut}_t();const W=new q3(x,A);this.xr=W,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=$.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,K,!1))},this.getSize=function(E){return E.set(H,K)},this.setSize=function(E,U,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,K=U,e.width=Math.floor(E*V),e.height=Math.floor(U*V),k===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(H*V,K*V).floor()},this.setDrawingBufferSize=function(E,U,k){H=E,K=U,V=k,e.width=Math.floor(E*k),e.height=Math.floor(U*k),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,U,k,z){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,U,k,z),it.viewport(D.copy(xt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,U,k,z){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,U,k,z),it.scissor(N.copy(zt).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){it.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(E=!0,U=!0,k=!0){let z=0;if(E){let F=!1;if(C!==null){const rt=C.texture.format;F=rt===Gu||rt===Hu||rt===zu}if(F){const rt=C.texture.type,vt=rt===Yi||rt===qs||rt===Go||rt===zr||rt===Bu||rt===ku,Et=Ht.getClearColor(),Rt=Ht.getClearAlpha(),Vt=Et.r,Wt=Et.g,Ot=Et.b;vt?(g[0]=Vt,g[1]=Wt,g[2]=Ot,g[3]=Rt,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Vt,v[1]=Wt,v[2]=Ot,v[3]=Rt,A.clearBufferiv(A.COLOR,0,v))}else z|=A.COLOR_BUFFER_BIT}U&&(z|=A.DEPTH_BUFFER_BIT),k&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ht.dispose(),St.dispose(),Jt.dispose(),nt.dispose(),M.dispose(),B.dispose(),j.dispose(),ye.dispose(),I.dispose(),wt.dispose(),W.dispose(),W.removeEventListener("sessionstart",rf),W.removeEventListener("sessionend",of),Ss.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=ut.autoReset,U=Tt.enabled,k=Tt.autoUpdate,z=Tt.needsUpdate,F=Tt.type;_t(),ut.autoReset=E,Tt.enabled=U,Tt.autoUpdate=k,Tt.needsUpdate=z,Tt.type=F}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const U=E.target;U.removeEventListener("dispose",Xt),Ue(U)}function Ue(E){cn(E),nt.remove(E)}function cn(E){const U=nt.get(E).programs;U!==void 0&&(U.forEach(function(k){wt.releaseProgram(k)}),E.isShaderMaterial&&wt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,k,z,F,rt){U===null&&(U=Yt);const vt=F.isMesh&&F.matrixWorld.determinant()<0,Et=q1(E,U,k,z,F);it.setMaterial(z,vt);let Rt=k.index,Vt=1;if(z.wireframe===!0){if(Rt=Z.getWireframeAttribute(k),Rt===void 0)return;Vt=2}const Wt=k.drawRange,Ot=k.attributes.position;let ne=Wt.start*Vt,he=(Wt.start+Wt.count)*Vt;rt!==null&&(ne=Math.max(ne,rt.start*Vt),he=Math.min(he,(rt.start+rt.count)*Vt)),Rt!==null?(ne=Math.max(ne,0),he=Math.min(he,Rt.count)):Ot!=null&&(ne=Math.max(ne,0),he=Math.min(he,Ot.count));const Ge=he-ne;if(Ge<0||Ge===1/0)return;ye.setup(F,z,Et,k,Rt);let Ne,se=At;if(Rt!==null&&(Ne=Y.get(Rt),se=te,se.setIndex(Ne)),F.isMesh)z.wireframe===!0?(it.setLineWidth(z.wireframeLinewidth*tt()),se.setMode(A.LINES)):se.setMode(A.TRIANGLES);else if(F.isLine){let Bt=z.linewidth;Bt===void 0&&(Bt=1),it.setLineWidth(Bt*tt()),F.isLineSegments?se.setMode(A.LINES):F.isLineLoop?se.setMode(A.LINE_LOOP):se.setMode(A.LINE_STRIP)}else F.isPoints?se.setMode(A.POINTS):F.isSprite&&se.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)se.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if($.get("WEBGL_multi_draw"))se.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Bt=F._multiDrawStarts,on=F._multiDrawCounts,ue=F._multiDrawCount,ni=Rt?Y.get(Rt).bytesPerElement:1,rr=nt.get(z).currentProgram.getUniforms();for(let Rn=0;Rn<ue;Rn++)rr.setValue(A,"_gl_DrawID",Rn),se.render(Bt[Rn]/ni,on[Rn])}else if(F.isInstancedMesh)se.renderInstances(ne,Ge,F.count);else if(k.isInstancedBufferGeometry){const Bt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,on=Math.min(k.instanceCount,Bt);se.renderInstances(ne,Ge,on)}else se.render(ne,Ge)};function de(E,U,k){E.transparent===!0&&E.side===Si&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,ya(E,U,k),E.side=qi,E.needsUpdate=!0,ya(E,U,k),E.side=Si):ya(E,U,k)}this.compile=function(E,U,k=null){k===null&&(k=E),p=Jt.get(k),p.init(U),y.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==k&&E.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const z=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let vt=0;vt<rt.length;vt++){const Et=rt[vt];de(Et,k,F),z.add(Et)}else de(rt,k,F),z.add(rt)}),y.pop(),p=null,z},this.compileAsync=function(E,U,k=null){const z=this.compile(E,U,k);return new Promise(F=>{function rt(){if(z.forEach(function(vt){nt.get(vt).currentProgram.isReady()&&z.delete(vt)}),z.size===0){F(E);return}setTimeout(rt,10)}$.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ei=null;function Ui(E){ei&&ei(E)}function rf(){Ss.stop()}function of(){Ss.start()}const Ss=new w0;Ss.setAnimationLoop(Ui),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(E){ei=E,W.setAnimationLoop(E),E===null?Ss.stop():Ss.start()},W.addEventListener("sessionstart",rf),W.addEventListener("sessionend",of),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,U,C),p=Jt.get(E,y.length),p.init(U),y.push(p),Pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Pt),ct=this.localClippingEnabled,at=ot.init(this.clippingPlanes,ct),m=St.get(E,S.length),m.init(),S.push(m),W.enabled===!0&&W.isPresenting===!0){const rt=x.xr.getDepthSensingMesh();rt!==null&&_l(rt,U,-1/0,x.sortObjects)}_l(E,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ht,gt),J=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,J&&Ht.addToRenderList(m,E),this.info.render.frame++,at===!0&&ot.beginShadows();const k=p.state.shadowsArray;Tt.render(k,E,U),at===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){const rt=U.cameras;if(F.length>0)for(let vt=0,Et=rt.length;vt<Et;vt++){const Rt=rt[vt];cf(z,F,E,Rt)}J&&Ht.render(E);for(let vt=0,Et=rt.length;vt<Et;vt++){const Rt=rt[vt];af(m,E,Rt,Rt.viewport)}}else F.length>0&&cf(z,F,E,U),J&&Ht.render(E),af(m,E,U);C!==null&&R===0&&(b.updateMultisampleRenderTarget(C),b.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,U),ye.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],at===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function _l(E,U,k,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){z&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const vt=j.update(E),Et=E.material;Et.visible&&m.push(E,vt,Et,k,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const vt=j.update(E),Et=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(Et)){const Rt=vt.groups;for(let Vt=0,Wt=Rt.length;Vt<Wt;Vt++){const Ot=Rt[Vt],ne=Et[Ot.materialIndex];ne&&ne.visible&&m.push(E,vt,ne,k,Ft.z,Ot)}}else Et.visible&&m.push(E,vt,Et,k,Ft.z,null)}}const rt=E.children;for(let vt=0,Et=rt.length;vt<Et;vt++)_l(rt[vt],U,k,z)}function af(E,U,k,z){const F=E.opaque,rt=E.transmissive,vt=E.transparent;p.setupLightsView(k),at===!0&&ot.setGlobalState(x.clippingPlanes,k),z&&it.viewport(D.copy(z)),F.length>0&&xa(F,U,k),rt.length>0&&xa(rt,U,k),vt.length>0&&xa(vt,U,k),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function cf(E,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Ys(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?aa:Yi,minFilter:Bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const rt=p.state.transmissionRenderTarget[z.id],vt=z.viewport||D;rt.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);const Et=x.getRenderTarget();x.setRenderTarget(rt),x.getClearColor(G),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),J&&Ht.render(k);const Rt=x.toneMapping;x.toneMapping=ms;const Vt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),at===!0&&ot.setGlobalState(x.clippingPlanes,z),xa(E,k,z),b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt),$.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ot=0,ne=U.length;Ot<ne;Ot++){const he=U[Ot],Ge=he.object,Ne=he.geometry,se=he.material,Bt=he.group;if(se.side===Si&&Ge.layers.test(z.layers)){const on=se.side;se.side=yn,se.needsUpdate=!0,lf(Ge,k,z,Ne,se,Bt),se.side=on,se.needsUpdate=!0,Wt=!0}}Wt===!0&&(b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt))}x.setRenderTarget(Et),x.setClearColor(G,X),Vt!==void 0&&(z.viewport=Vt),x.toneMapping=Rt}function xa(E,U,k){const z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,rt=E.length;F<rt;F++){const vt=E[F],Et=vt.object,Rt=vt.geometry,Vt=z===null?vt.material:z,Wt=vt.group;Et.layers.test(k.layers)&&lf(Et,U,k,Rt,Vt,Wt)}}function lf(E,U,k,z,F,rt){E.onBeforeRender(x,U,k,z,F,rt),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,U,k,z,E,rt),F.transparent===!0&&F.side===Si&&F.forceSinglePass===!1?(F.side=yn,F.needsUpdate=!0,x.renderBufferDirect(k,U,z,F,E,rt),F.side=qi,F.needsUpdate=!0,x.renderBufferDirect(k,U,z,F,E,rt),F.side=Si):x.renderBufferDirect(k,U,z,F,E,rt),E.onAfterRender(x,U,k,z,F,rt)}function ya(E,U,k){U.isScene!==!0&&(U=Yt);const z=nt.get(E),F=p.state.lights,rt=p.state.shadowsArray,vt=F.state.version,Et=wt.getParameters(E,F.state,rt,U,k),Rt=wt.getProgramCacheKey(Et);let Vt=z.programs;z.environment=E.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(E.isMeshStandardMaterial?B:M).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Xt),Vt=new Map,z.programs=Vt);let Wt=Vt.get(Rt);if(Wt!==void 0){if(z.currentProgram===Wt&&z.lightsStateVersion===vt)return uf(E,Et),Wt}else Et.uniforms=wt.getUniforms(E),E.onBeforeCompile(Et,x),Wt=wt.acquireProgram(Et,Rt),Vt.set(Rt,Wt),z.uniforms=Et.uniforms;const Ot=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=ot.uniform),uf(E,Et),z.needsLights=j1(E),z.lightsStateVersion=vt,z.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Wt,z.uniformsList=null,Wt}function hf(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=pc.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function uf(E,U){const k=nt.get(E);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function q1(E,U,k,z,F){U.isScene!==!0&&(U=Yt),b.resetTextureUnits();const rt=U.fog,vt=z.isMeshStandardMaterial?U.environment:null,Et=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gr,Rt=(z.isMeshStandardMaterial?B:M).get(z.envMap||vt),Vt=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Wt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ot=!!k.morphAttributes.position,ne=!!k.morphAttributes.normal,he=!!k.morphAttributes.color;let Ge=ms;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ge=x.toneMapping);const Ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=Ne!==void 0?Ne.length:0,Bt=nt.get(z),on=p.state.lights;if(at===!0&&(ct===!0||E!==_)){const _n=E===_&&z.id===w;ot.setState(z,E,_n)}let ue=!1;z.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==on.state.version||Bt.outputColorSpace!==Et||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==Rt||z.fog===!0&&Bt.fog!==rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Vt||Bt.vertexTangents!==Wt||Bt.morphTargets!==Ot||Bt.morphNormals!==ne||Bt.morphColors!==he||Bt.toneMapping!==Ge||Bt.morphTargetsCount!==se)&&(ue=!0):(ue=!0,Bt.__version=z.version);let ni=Bt.currentProgram;ue===!0&&(ni=ya(z,U,F));let rr=!1,Rn=!1,vo=!1;const we=ni.getUniforms(),Gn=Bt.uniforms;if(it.useProgram(ni.program)&&(rr=!0,Rn=!0,vo=!0),z.id!==w&&(w=z.id,Rn=!0),rr||_!==E){it.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),nv(st),iv(st),we.setValue(A,"projectionMatrix",st)):we.setValue(A,"projectionMatrix",E.projectionMatrix),we.setValue(A,"viewMatrix",E.matrixWorldInverse);const Sn=we.map.cameraPosition;Sn!==void 0&&Sn.setValue(A,Lt.setFromMatrixPosition(E.matrixWorld)),lt.logarithmicDepthBuffer&&we.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&we.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Rn=!0,vo=!0)}if(F.isSkinnedMesh){we.setOptional(A,F,"bindMatrix"),we.setOptional(A,F,"bindMatrixInverse");const _n=F.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),we.setValue(A,"boneTexture",_n.boneTexture,b))}F.isBatchedMesh&&(we.setOptional(A,F,"batchingTexture"),we.setValue(A,"batchingTexture",F._matricesTexture,b),we.setOptional(A,F,"batchingIdTexture"),we.setValue(A,"batchingIdTexture",F._indirectTexture,b),we.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&we.setValue(A,"batchingColorTexture",F._colorsTexture,b));const Vn=k.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&Gt.update(F,k,ni),(Rn||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,we.setValue(A,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Gn.envMap.value=Rt,Gn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Gn.envMapIntensity.value=U.environmentIntensity),Rn&&(we.setValue(A,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&Y1(Gn,vo),rt&&z.fog===!0&&ft.refreshFogUniforms(Gn,rt),ft.refreshMaterialUniforms(Gn,z,V,K,p.state.transmissionRenderTarget[E.id]),pc.upload(A,hf(Bt),Gn,b)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(pc.upload(A,hf(Bt),Gn,b),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&we.setValue(A,"center",F.center),we.setValue(A,"modelViewMatrix",F.modelViewMatrix),we.setValue(A,"normalMatrix",F.normalMatrix),we.setValue(A,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const _n=z.uniformsGroups;for(let Sn=0,vl=_n.length;Sn<vl;Sn++){const ws=_n[Sn];I.update(ws,ni),I.bind(ws,ni)}}return ni}function Y1(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function j1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,k){nt.get(E.texture).__webglTexture=U,nt.get(E.depthTexture).__webglTexture=k;const z=nt.get(E);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const k=nt.get(E);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const $1=A.createFramebuffer();this.setRenderTarget=function(E,U=0,k=0){C=E,T=U,R=k;let z=!0,F=null,rt=!1,vt=!1;if(E){const Rt=nt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(Rt.__webglFramebuffer===void 0)b.setupRenderTarget(E);else if(Rt.__hasExternalTextures)b.rebindTextures(E,nt.get(E.texture).__webglTexture,nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ot=E.depthTexture;if(Rt.__boundDepthTexture!==Ot){if(Ot!==null&&nt.has(Ot)&&(E.width!==Ot.image.width||E.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(E)}}const Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);const Wt=nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?F=Wt[U][k]:F=Wt[U],rt=!0):E.samples>0&&b.useMultisampledRTT(E)===!1?F=nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[k]:F=Wt,D.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else D.copy(xt).multiplyScalar(V).floor(),N.copy(zt).multiplyScalar(V).floor(),O=Zt;if(k!==0&&(F=$1),it.bindFramebuffer(A.FRAMEBUFFER,F)&&z&&it.drawBuffers(E,F),it.viewport(D),it.scissor(N),it.setScissorTest(O),rt){const Rt=nt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,Rt.__webglTexture,k)}else if(vt){const Rt=nt.get(E.texture),Vt=U;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rt.__webglTexture,k,Vt)}else if(E!==null&&k!==0){const Rt=nt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Rt.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(E,U,k,z,F,rt,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){it.bindFramebuffer(A.FRAMEBUFFER,Et);try{const Rt=E.texture,Vt=Rt.format,Wt=Rt.type;if(!lt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&k>=0&&k<=E.height-F&&A.readPixels(U,k,z,F,jt.convert(Vt),jt.convert(Wt),rt)}finally{const Rt=C!==null?nt.get(C).__webglFramebuffer:null;it.bindFramebuffer(A.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,U,k,z,F,rt,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){const Rt=E.texture,Vt=Rt.format,Wt=Rt.type;if(!lt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-z&&k>=0&&k<=E.height-F){it.bindFramebuffer(A.FRAMEBUFFER,Et);const Ot=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ot),A.bufferData(A.PIXEL_PACK_BUFFER,rt.byteLength,A.STREAM_READ),A.readPixels(U,k,z,F,jt.convert(Vt),jt.convert(Wt),0);const ne=C!==null?nt.get(C).__webglFramebuffer:null;it.bindFramebuffer(A.FRAMEBUFFER,ne);const he=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await ev(A,he,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ot),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,rt),A.deleteBuffer(Ot),A.deleteSync(he),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,k=0){E.isTexture!==!0&&(Rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const z=Math.pow(2,-k),F=Math.floor(E.image.width*z),rt=Math.floor(E.image.height*z),vt=U!==null?U.x:0,Et=U!==null?U.y:0;b.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,vt,Et,F,rt),it.unbindTexture()};const K1=A.createFramebuffer(),Z1=A.createFramebuffer();this.copyTextureToTexture=function(E,U,k=null,z=null,F=0,rt=null){E.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1],U=arguments[2],rt=arguments[3]||0,k=null),rt===null&&(F!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let vt,Et,Rt,Vt,Wt,Ot,ne,he,Ge;const Ne=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(k!==null)vt=k.max.x-k.min.x,Et=k.max.y-k.min.y,Rt=k.isBox3?k.max.z-k.min.z:1,Vt=k.min.x,Wt=k.min.y,Ot=k.isBox3?k.min.z:0;else{const Vn=Math.pow(2,-F);vt=Math.floor(Ne.width*Vn),Et=Math.floor(Ne.height*Vn),E.isDataArrayTexture?Rt=Ne.depth:E.isData3DTexture?Rt=Math.floor(Ne.depth*Vn):Rt=1,Vt=0,Wt=0,Ot=0}z!==null?(ne=z.x,he=z.y,Ge=z.z):(ne=0,he=0,Ge=0);const se=jt.convert(U.format),Bt=jt.convert(U.type);let on;U.isData3DTexture?(b.setTexture3D(U,0),on=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(b.setTexture2DArray(U,0),on=A.TEXTURE_2D_ARRAY):(b.setTexture2D(U,0),on=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);const ue=A.getParameter(A.UNPACK_ROW_LENGTH),ni=A.getParameter(A.UNPACK_IMAGE_HEIGHT),rr=A.getParameter(A.UNPACK_SKIP_PIXELS),Rn=A.getParameter(A.UNPACK_SKIP_ROWS),vo=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ne.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ne.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ot);const we=E.isDataArrayTexture||E.isData3DTexture,Gn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const Vn=nt.get(E),_n=nt.get(U),Sn=nt.get(Vn.__renderTarget),vl=nt.get(_n.__renderTarget);it.bindFramebuffer(A.READ_FRAMEBUFFER,Sn.__webglFramebuffer),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let ws=0;ws<Rt;ws++)we&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,nt.get(E).__webglTexture,F,Ot+ws),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,nt.get(U).__webglTexture,rt,Ge+ws)),A.blitFramebuffer(Vt,Wt,vt,Et,ne,he,vt,Et,A.DEPTH_BUFFER_BIT,A.NEAREST);it.bindFramebuffer(A.READ_FRAMEBUFFER,null),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||nt.has(E)){const Vn=nt.get(E),_n=nt.get(U);it.bindFramebuffer(A.READ_FRAMEBUFFER,K1),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,Z1);for(let Sn=0;Sn<Rt;Sn++)we?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vn.__webglTexture,F,Ot+Sn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Vn.__webglTexture,F),Gn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_n.__webglTexture,rt,Ge+Sn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_n.__webglTexture,rt),F!==0?A.blitFramebuffer(Vt,Wt,vt,Et,ne,he,vt,Et,A.COLOR_BUFFER_BIT,A.NEAREST):Gn?A.copyTexSubImage3D(on,rt,ne,he,Ge+Sn,Vt,Wt,vt,Et):A.copyTexSubImage2D(on,rt,ne,he,Vt,Wt,vt,Et);it.bindFramebuffer(A.READ_FRAMEBUFFER,null),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Gn?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(on,rt,ne,he,Ge,vt,Et,Rt,se,Bt,Ne.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(on,rt,ne,he,Ge,vt,Et,Rt,se,Ne.data):A.texSubImage3D(on,rt,ne,he,Ge,vt,Et,Rt,se,Bt,Ne):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,rt,ne,he,vt,Et,se,Bt,Ne.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,rt,ne,he,Ne.width,Ne.height,se,Ne.data):A.texSubImage2D(A.TEXTURE_2D,rt,ne,he,vt,Et,se,Bt,Ne);A.pixelStorei(A.UNPACK_ROW_LENGTH,ue),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ni),A.pixelStorei(A.UNPACK_SKIP_PIXELS,rr),A.pixelStorei(A.UNPACK_SKIP_ROWS,Rn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,vo),rt===0&&U.generateMipmaps&&A.generateMipmap(on),it.unbindTexture()},this.copyTextureToTexture3D=function(E,U,k=null,z=null,F=0){return E.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,E=arguments[2],U=arguments[3],F=arguments[4]||0),Rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,k,z,F)},this.initRenderTarget=function(E){nt.get(E).__webglFramebuffer===void 0&&b.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?b.setTextureCube(E,0):E.isData3DTexture?b.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?b.setTexture2DArray(E,0):b.setTexture2D(E,0),it.unbindTexture()},this.resetState=function(){T=0,R=0,C=null,it.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}class Z3 extends a0{constructor(){super();const t=new Tn;t.deleteAttribute("uv");const e=new $s({side:yn}),i=new $s,s=new y0(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new dt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new dt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new dt(t,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new dt(t,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new dt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new dt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new dt(t,Er(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new dt(t,Er(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new dt(t,Er(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new dt(t,Er(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new dt(t,Er(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new dt(t,Er(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Er(n){const t=new li;return t.color.setScalar(n),t}const Ql=[{id:"gold",name:"暖金",hex:"#f6c844",emissive:"#8f5d00",glow:"#ffe484",metalness:.86,roughness:.16},{id:"champagne",name:"香檳",hex:"#f4ddb2",emissive:"#785d30",glow:"#fff0cf",metalness:.78,roughness:.16},{id:"red",name:"聖誕紅",hex:"#e53848",emissive:"#6b0a14",glow:"#ff707d",metalness:.54,roughness:.18},{id:"burgundy",name:"酒紅",hex:"#9e1f45",emissive:"#4d081e",glow:"#e85884",metalness:.62,roughness:.18},{id:"rose",name:"莓粉",hex:"#f071a7",emissive:"#6e1740",glow:"#ffa4cf",metalness:.58,roughness:.18},{id:"violet",name:"星紫",hex:"#9b72f2",emissive:"#3b1c7d",glow:"#cfb5ff",metalness:.62,roughness:.18},{id:"pearl",name:"銀白",hex:"#edf3ff",emissive:"#3e5275",glow:"#ffffff",metalness:.65,roughness:.15},{id:"ice",name:"冰藍",hex:"#55ccf4",emissive:"#0c4e6b",glow:"#9ee8ff",metalness:.62,roughness:.18},{id:"aurora",name:"極光青",hex:"#3de0d0",emissive:"#0b5954",glow:"#98fff4",metalness:.6,roughness:.18},{id:"emerald",name:"翡翠",hex:"#2bc47d",emissive:"#084a2a",glow:"#7ff2bc",metalness:.6,roughness:.2},{id:"coral",name:"暖橘",hex:"#ff8a5b",emissive:"#782c0e",glow:"#ffbe9e",metalness:.58,roughness:.18},{id:"indigo",name:"夜藍",hex:"#4c7ef3",emissive:"#142c75",glow:"#96b7ff",metalness:.68,roughness:.17}];function J3(n){const t=(n%1+1)%1,e=new Ut().setHSL(t,.84,.6),i=new Ut().setHSL(t,.85,.22),s=new Ut().setHSL(t,.92,.78),r=`#${e.getHexString()}`;return{id:`custom_${Math.round(t*360)}`,name:`調色 ${Math.round(t*360)}°`,hex:r,emissive:`#${i.getHexString()}`,glow:`#${s.getHexString()}`,metalness:.64,roughness:.17,hue:t}}const Ko=[{id:"pine",name:"經典松綠",swatch:"#2db37a",primary:"#1f9e6b",secondary:"#76e8b5",accent:"#ffd875",coreGlow:"#176e4b"},{id:"frost",name:"霜雪銀藍",swatch:"#7ec8f7",primary:"#3f95d9",secondary:"#d6f2ff",accent:"#a9e4ff",coreGlow:"#1e4f7a"},{id:"champagne",name:"暖金香檳",swatch:"#eab962",primary:"#c98b34",secondary:"#ffe8a8",accent:"#fff5d6",coreGlow:"#784c14"}],R0=[{id:"bauble",name:"球飾"},{id:"star",name:"星星"},{id:"bow",name:"蝴蝶結"},{id:"snowflake",name:"雪花"},{id:"bell",name:"聖誕鈴"},{id:"gift",name:"小禮物"}],dn=[{id:"classic",label:"🎄 經典",types:R0}],la=[...R0],sn={baseY:-2.45,height:5.15,baseRadius:1.92,topY:2.7,particleCount:16500},ke={pinchStartRatio:.34,pinchReleaseRatio:.48,pinchStartConfirmFrames:2,releaseConfirmFrames:1,hoverSwitchHysteresisPx:6,saltGapThreshold:.33,saltReleaseThreshold:.45,saltMinRubEnergy:.24,minOrnamentScale:.55,maxOrnamentScale:2,trackingCancelMs:2600,introPullThreshold:.14,introPullTriggerRatio:.35,introFormDurationSec:1.55},_i={uiPlaneZ:2.4,swatchColsNx:[.058,.146],swatchRowsNy:[.24,.335,.43,.525,.62,.715],trayColsNx:[.818,.922],trayRowsNy:[.31,.5,.69]};let Q3=1;function tS(n=.27,t=.115,e=.11,i=5){const s=[],r=i*2,o=[0,0,e],a=[0,0,-e],c=[];for(let h=0;h<r;h++){const u=h*Math.PI/i+Math.PI/2,d=h%2===0?n:t;c.push([Math.cos(u)*d,Math.sin(u)*d,0])}for(let h=0;h<r;h++){const u=c[h],d=c[(h+1)%r];s.push(...o,...u,...d),s.push(...a,...d,...u)}const l=new Oe;return l.setAttribute("position",new le(s,3)),l.computeVertexNormals(),l}function eS(n,t){const e=new Me;for(const a of[-1,1]){const c=new Wo([new L(0,0,0),new L(a*.13,.115,.035),new L(a*.24,.055,.01),new L(a*.21,-.075,-.02),new L(a*.09,-.045,-.01),new L(0,0,0)],!1),l=new $o(c,28,.044,12,!1);l.scale(1,1,.52);const h=new dt(l,n);h.userData.tintable=!0,e.add(h);const u=new Wo([new L(a*.025,-.02,.005),new L(a*.075,-.13,.022),new L(a*.125,-.245,.005)]),d=new $o(u,16,.032,10,!1);d.scale(1,1,.36);const f=new dt(d,n);f.userData.tintable=!0,e.add(f)}const i=new Ye(.068,20,16);i.scale(1.15,.92,.78);const s=new dt(i,t);s.userData.tintable=!0,e.add(s);const r=new pn(.036,.008,10,20),o=new dt(r,Xi());return o.position.set(0,.095,-.01),e.add(o),e}let th=null;function Xi(){return th||(th=new $s({color:"#f5d26b",metalness:.92,roughness:.2,emissive:"#4d3600",emissiveIntensity:.35})),th}function nS(n){const t=new Me,e=new Ye(.215,32,28),i=new dt(e,n);i.userData.tintable=!0,t.add(i);const s=new pn(.214,.009,10,42);s.rotateX(Math.PI/2);const r=new dt(s,Xi());t.add(r);const o=new vs(.048,.062,.065,16),a=new dt(o,Xi());a.position.y=.215,t.add(a);const c=new pn(.036,.009,10,20),l=new dt(c,Xi());return l.position.y=.268,t.add(l),t}function iS(n){const t=new Me,e=tS(.285,.122,.105,5),i=new dt(e,n);i.userData.tintable=!0,t.add(i);const s=new jo(.068,1),r=new $s({color:"#ffffff",emissive:n.color.clone(),emissiveIntensity:.75,metalness:.3,roughness:.1}),o=new dt(s,r);return o.userData.gemCore=!0,t.add(o),t}function sS(n){const t=new Me,e=new Tn(.036,.5,.036),i=new Tn(.026,.135,.028),s=new jo(.038,0);for(let o=0;o<3;o++){const a=new dt(e,n);a.rotation.z=o*Math.PI/3,a.userData.tintable=!0,t.add(a)}for(let o=0;o<6;o++){const a=o*Math.PI/3,c=new Me;c.rotation.z=a;for(const h of[-1,1]){const u=new dt(i,n);u.position.set(h*.048,.155,0),u.rotation.z=-h*.72,u.userData.tintable=!0,c.add(u)}const l=new dt(s,n);l.position.set(0,.255,0),l.scale.set(.8,1.15,.7),l.userData.tintable=!0,c.add(l),t.add(c)}const r=new dt(new jo(.082,0),new $s({color:"#ffffff",emissive:n.color.clone(),emissiveIntensity:.8,metalness:.45,roughness:.1}));return r.scale.set(1,1,.65),r.userData.gemCore=!0,t.add(r),t}function rS(n){const t=new Me,e=[new et(.001,.22),new et(.065,.21),new et(.115,.15),new et(.145,.04),new et(.185,-.09),new et(.23,-.175),new et(.215,-.195),new et(.17,-.165)],i=new Vc(e,32);i.computeVertexNormals();const s=new dt(i,n);s.userData.tintable=!0,t.add(s);const r=new pn(.218,.012,10,36);r.rotateX(Math.PI/2);const o=new dt(r,Xi());o.position.y=-.17,t.add(o);const a=new dt(new Ye(.056,18,14),Xi());a.position.y=-.205,t.add(a);const c=new dt(new pn(.044,.011,10,20),Xi());return c.position.y=.245,t.add(c),t.rotation.z=-.16,t}function oS(n){const t=new Me,e=new Tn(.32,.3,.32),i=new dt(e,n);i.position.y=-.03,i.userData.tintable=!0,t.add(i);const s=new Tn(.345,.075,.345),r=new dt(s,n);r.position.y=.12,r.userData.tintable=!0,t.add(r);const o=Xi(),a=new dt(new Tn(.358,.345,.058),o);a.position.y=-.008,t.add(a);const c=new dt(new Tn(.058,.345,.358),o);c.position.y=-.008,t.add(c);for(const l of[-1,1]){const h=new dt(new pn(.062,.016,10,20),o);h.position.set(l*.055,.2,0),h.rotation.y=l*.4,h.rotation.z=l*.35,t.add(h)}return t.rotation.y=.42,t.rotation.x=.12,t}const Zo=(n,t={})=>new $s({color:n,roughness:.55,metalness:.05,...t}),er=n=>{const t=new dt(new pn(.034,.008,10,20),Xi());return t.position.y=n,t},Tc={};function sd(n,t){Tc[n]=t}function aS(n,t=!1){return t?new uu({color:new Ut(n.hex),emissive:new Ut(n.glow||n.hex),emissiveIntensity:.65,metalness:.25,roughness:.25,transparent:!0,opacity:.48,depthWrite:!1}):new uu({color:new Ut(n.hex),emissive:new Ut(n.emissive),emissiveIntensity:.42,metalness:n.metalness,roughness:n.roughness,clearcoat:1,clearcoatRoughness:.1,reflectivity:1})}let Ka=null;function P0(){if(Ka)return Ka;const n=128,t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d"),i=e.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.28,"rgba(255, 255, 255, 0.55)"),i.addColorStop(.65,"rgba(255, 255, 255, 0.12)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=i,e.fillRect(0,0,n,n),Ka=new $u(t),Ka}function Ao(n,t,e={}){const{isPreview:i=!1,includeHitProxy:s=!0,scale:r=1}=e,o=new Me,a=aS(t,i);let c;n==="bauble"?c=nS(a):n==="star"?c=iS(a):n==="snowflake"?c=sS(a):n==="bell"?c=rS(a):n==="gift"?c=oS(a):Tc[n]?c=Tc[n].make(a,{isPreview:i,includeHitProxy:s,colorDef:t,options:e}):c=eS(a,a),o.add(c);const l=new Gc({map:P0(),color:new Ut(t.glow||t.hex),transparent:!0,opacity:i?.55:.34,blending:Zn,depthWrite:!1}),h=new Yu(l);h.scale.set(.78,.78,1),h.userData.isHalo=!0,o.add(h);const u=new pn(.32,.015,10,36),d=new li({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),f=new dt(u,d);if(f.userData.isHoverRing=!0,o.add(f),s&&!i){const g=new Ye(.21,12,10),v=new li({colorWrite:!1,depthWrite:!1,transparent:!0,opacity:0}),m=new dt(g,v);m.userData.isHitProxy=!0,m.userData.ornamentRoot=o,o.add(m)}if(i){const g=new pn(.34,.018,12,40),v=new li({color:new Ut(t.glow||t.hex),transparent:!0,opacity:.85,blending:Zn,depthWrite:!1}),m=new dt(g,v);m.userData.isPreviewRing=!0,o.add(m)}return o.scale.setScalar(r),o.userData={uid:i?`preview_${n}`:`orn_${Q3++}`,type:n,colorDef:{...t},primaryMat:a,haloSprite:h,hoverRing:f,isPreview:i,baseScale:r,popProgress:1},o}function yp(n,t){if(!n||!n.userData)return;n.userData.colorDef={...t};const e=n.userData.primaryMat;e&&(e.color.set(t.hex),n.userData.isPreview?e.emissive.set(t.glow||t.hex):(e.emissive.set(t.emissive),e.metalness=t.metalness,e.roughness=t.roughness)),n.userData.haloSprite&&n.userData.haloSprite.material.color.set(t.glow||t.hex),Tc[n.userData.type]?.onColor?.(e,t,n),n.traverse(i=>{i.userData?.gemCore&&i.material&&i.material.emissive.set(t.hex),i.userData?.isPreviewRing&&i.material&&i.material.color.set(t.glow||t.hex)})}function rs(n,t,e="#ffffff"){if(!n?.userData?.hoverRing)return;const i=n.userData.hoverRing;i.material.color.set(e),i.material.opacity=t?.85:0}const hi=n=>(n.userData.tintable=!0,n),Jo=()=>Zo("#fbfbff",{roughness:.4});function cS(n){const t=new Me,e=[];for(let r=0;r<=10;r++)e.push(new L(.07,-.26+r*.036,0));for(let r=1;r<=12;r++){const o=r/12*Math.PI;e.push(new L(.07*Math.cos(o),.1+.07*Math.sin(o),0))}e.push(new L(-.07,.06,0));const i=new Wo(e),s=11;for(let r=0;r<s;r++){const o=[];for(let l=0;l<=6;l++)o.push(i.getPoint((r+l/6)/s));const a=new $o(new Wo(o),8,.036,12,!1),c=new dt(a,r%2?Jo():n);r%2===0&&hi(c),t.add(c)}for(const r of[0,1]){const o=new dt(new Ye(.036,12,10),r?Jo():n);o.position.copy(i.getPoint(r)),r||hi(o),t.add(o)}return t.add(er(.21)),t.rotation.z=-.18,t}function lS(n){const t=new Me,e=hi(new dt(new vs(.095,.095,.25,20),n));e.position.y=0,t.add(e);const i=hi(new dt(new Ye(.1,18,14),n));i.position.set(0,-.135,0),t.add(i);const s=hi(new dt(new Ye(.1,18,14),n));s.scale.set(1.75,.92,1),s.position.set(.085,-.15,0),t.add(s);const r=new dt(new vs(.115,.115,.09,20),Jo());return r.position.y=.155,t.add(r),t.add(er(.235)),t.rotation.z=.12,t}function hS(n){const t=new Me,e=.38,i=(a,c,l,h,u=0)=>{const d=hi(new dt(new Ye(1,18,14),n));d.scale.set(a,c,.1*e*2.2),d.position.set(l,h,0),d.rotation.z=u,t.add(d)};i(.1,.1,0,.15),i(.1,.13,0,-.03),i(.045,.1,-.13,0,1),i(.045,.1,.13,0,-1),i(.05,.11,-.065,-.2,.25),i(.05,.11,.065,-.2,-.25);const s=Jo(),r=(a,c,l=.016)=>{const h=new dt(new Ye(l,10,8),s);h.position.set(a,c,.075),t.add(h)};r(-.035,.17),r(.035,.17),r(0,.02,.018),r(0,-.045,.018);const o=new dt(new pn(.035,.007,8,16,Math.PI),s);return o.position.set(0,.135,.078),o.rotation.z=Math.PI,t.add(o),t.add(er(.285)),t}function uS(n){const t=new Me;t.add(hi(new dt(new pn(.17,.062,16,40),n)));for(let i=0;i<12;i++){const s=i/12*Math.PI*2,r=hi(new dt(new Ye(.05,12,10),n));r.position.set(Math.cos(s)*.17,Math.sin(s)*.17,i%2?.035:-.02),t.add(r)}const e=Zo("#d81f3a",{roughness:.3,metalness:.2});for(const i of[.5,1.2,2.3,3.4,4.3,5.4]){const s=new dt(new Ye(.026,12,10),e);s.position.set(Math.cos(i)*.17,Math.sin(i)*.17,.068),t.add(s)}return t.add(er(.27)),t}function dS(n){const t=new Me,e=new m0;e.moveTo(0,-.2),e.bezierCurveTo(-.32,.02,-.2,.26,0,.1),e.bezierCurveTo(.2,.26,.32,.02,0,-.2);const i=new td(e,{depth:.07,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:24});return i.translate(0,0,-.035),t.add(hi(new dt(i,n))),t.add(er(.215)),t}function fS(n){const t=new Me,e=Jo(),i=new dt(new Ye(.15,22,18),e);i.position.y=-.1,t.add(i);const s=new dt(new Ye(.105,22,18),e);s.position.y=.105,t.add(s);const r=hi(new dt(new pn(.085,.028,12,28),n));r.rotation.x=Math.PI/2,r.position.y=.02,t.add(r);const o=hi(new dt(new Tn(.045,.11,.025),n));o.position.set(.06,-.035,.085),o.rotation.z=-.2,t.add(o);const a=Zo("#1b1b22",{roughness:.4}),c=new dt(new vs(.105,.105,.016,20),a);c.position.y=.19,t.add(c);const l=new dt(new vs(.068,.068,.1,20),a);l.position.y=.245,t.add(l);for(const u of[-.035,.035]){const d=new dt(new Ye(.014,10,8),a);d.position.set(u,.13,.095),t.add(d)}const h=new dt(new Ju(.018,.075,10),Zo("#ff8a2a"));h.rotation.x=Math.PI/2,h.position.set(0,.105,.135),t.add(h);for(const u of[-.05,-.11]){const d=new dt(new Ye(.015,10,8),a);d.position.set(0,u,.145-Math.abs(u+.1)*.25),t.add(d)}return t.add(er(.32)),t}const pS=[["candycane","拐杖糖",cS],["stocking","聖誕襪",lS],["gingerbread","薑餅人",hS],["wreath","花圈",uS],["heart","愛心",dS],["snowman","雪人",fS]],rd=[];for(const[n,t,e]of pS)sd(n,{make:i=>e(i)}),rd.push({id:n,name:t});dn.push({id:"classic2",label:"🎁 經典二",types:rd});la.push(...rd);const mS=Object.assign({});for(const n of Object.values(mS)){for(const t of n.sets||[])dn.push(t),la.push(...t.types);if(n.title){document.title=n.title;const t=document.querySelector(".brand-title");t&&(t.textContent=n.title)}}const gS=[],_S=[],C0=Object.values([])[0]||{},eh=[...C0.BAKED_PHOTOS||[],...gS],vS=[...C0.BAKED_BACKDROPS||[],..._S],D0=6;let mc=0;async function L0(n){const t=await createImageBitmap(n,{imageOrientation:"from-image"}),e=Math.min(t.width,t.height),i=document.createElement("canvas");i.width=i.height=512,i.getContext("2d").drawImage(t,(t.width-e)/2,(t.height-e)/2,e,e,0,0,512,512),t.close?.();const s=new $u(i);return s.colorSpace=In,s.anisotropy=4,s}function I0(n,t,e){const i=new Me,s=new dt(new Tn(.37,.44,.022),n);s.userData.tintable=!0,i.add(s);const r=new dt(new Wr(.32,.32),new li({map:t,transparent:e,opacity:e?.75:1}));r.position.set(0,.035,.0125),i.add(r);const o=new dt(new Wr(.32,.32),Zo("#2a2f3a"));return o.position.set(0,.035,-.0125),o.rotation.y=Math.PI,i.add(o),i.add(er(.255)),i.rotation.z=(mc%2?1:-1)*.05,i}async function xS(n){if(!eh.length)return;const t=[];for(let e=0;e<eh.length;e++){let i;try{const o=await(await fetch(`./${eh[e]}`)).blob();i=await L0(o)}catch{continue}const s={id:`baked-photo-${e+1}`,name:`相簿 ${e+1}`};sd(s.id,{make:(o,a)=>I0(o,i,a.isPreview)});let r=dn.filter(o=>o.id.startsWith("album-")).pop();if(!r||r.types.length>=D0){const o=dn.filter(a=>a.id.startsWith("album-")).length+1;r={id:`album-${o}`,label:`📷 相簿${o>1?" "+o:""}`,types:[]},dn.push(r)}r.types.push(s),la.push(s),t.push(s)}t.length&&n.addOrnamentTypes(t)}function yS(n,t){const e=document.getElementById("photo-btn"),i=document.getElementById("photo-input");!e||!i||(e.addEventListener("click",s=>{s.stopPropagation(),i.click()}),i.addEventListener("change",async()=>{const s=[...i.files].filter(a=>a.type.startsWith("image/"));if(i.value="",!s.length)return;const r=[];for(const a of s){let c;try{c=await L0(a)}catch{continue}mc++;const l={id:`photo-${mc}`,name:`照片 ${mc}`};sd(l.id,{make:(u,d)=>I0(u,c,d.isPreview)});let h=dn.filter(u=>u.id.startsWith("photos-")).pop();if(!h||h.types.length>=D0){const u=dn.filter(d=>d.id.startsWith("photos-")).length+1;h={id:`photos-${u}`,label:`📷 照片${u>1?" "+u:""}`,types:[]},dn.push(h)}h.types.push(l),la.push(l),r.push(l)}if(!r.length){t?.("這幾個檔案瀏覽器打不開，換 JPG 或 PNG 試試");return}n.addOrnamentTypes(r);const o=dn.findIndex(a=>a.types.includes(r[r.length-1]));n.setTraySet(o),t?.(`放上 ${r.length} 張照片了，在「📷 照片」那一盤。照片只留在這個分頁裡，不會上傳`)}))}const od=[{id:"starry",name:"✨ 星空",fog:"#070d1d"},{id:"snow",name:"❄️ 雪夜",fog:"#0b1730"},{id:"hearth",name:"🔥 壁爐邊",fog:"#1a0d08"},{id:"aurora",name:"🌌 極光",fog:"#06141a"},...vS.map(n=>({id:`baked-${n.id}`,name:`🖼 ${n.name}`,fog:"#0a0c12",image:n.src}))];let cs,fs,ls,Mp=[],Ac=0,Qo="starry",mu=null,Is=null;function U0(){if(cs)return;cs=document.createElement("div"),cs.id="backdrop",cs.innerHTML='<div class="bd-image"></div><div class="bd-blob bd-a"></div><div class="bd-blob bd-b"></div><div class="bd-blob bd-c"></div><canvas id="backdrop-fx"></canvas><div class="bd-shade"></div>',document.body.prepend(cs),fs=cs.querySelector("#backdrop-fx"),ls=fs.getContext("2d");const n=()=>{fs.width=window.innerWidth,fs.height=window.innerHeight};n(),window.addEventListener("resize",n)}function MS(){Mp=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.4,v:.018+Math.random()*.05,sway:Math.random()*Math.PI*2,a:.15+Math.random()*.3}));let n=performance.now();const t=e=>{const i=Math.min(.05,(e-n)/1e3);n=e;const s=fs.width,r=fs.height;ls.clearRect(0,0,s,r);for(const o of Mp)o.y+=o.v*i,o.sway+=i*.8,o.y>1.02&&(o.y=-.02,o.x=Math.random()),ls.globalAlpha=o.a,ls.fillStyle="#eaf4ff",ls.beginPath(),ls.arc((o.x+Math.sin(o.sway)*.012)*s,o.y*r,o.r,0,Math.PI*2),ls.fill();Ac=requestAnimationFrame(t)};Ac=requestAnimationFrame(t)}function SS(){cancelAnimationFrame(Ac),Ac=0,ls?.clearRect(0,0,fs.width,fs.height)}function Sp(n,{imageUrl:t}={}){U0();const e=od.find(r=>r.id===n),i=n==="custom"&&(t||Is);if(!e&&!i)return!1;t&&(Is&&Is!==t&&URL.revokeObjectURL(Is),Is=t),SS();const s=i?Is:e.image?`./${e.image}`:null;return cs.dataset.kind=s?"image":n,cs.querySelector(".bd-image").style.backgroundImage=s?`url("${s}")`:"",n==="snow"&&MS(),mu?.fog&&mu.fog.color.set(s?"#0a0c12":e.fog),Qo=n,document.dispatchEvent(new CustomEvent("backdrop-change",{detail:{id:n}})),!0}const wS=()=>Qo,ES=()=>{if(Qo==="custom")return Is;const n=od.find(t=>t.id===Qo);return n?.image?`./${n.image}`:null};function bS(n,t){mu=n,U0();const e=document.getElementById("backdrop-btn"),i=document.getElementById("backdrop-panel"),s=document.getElementById("backdrop-input");if(!e||!i)return;const r=()=>i.querySelectorAll("[data-bd]").forEach(o=>o.classList.toggle("is-active",o.dataset.bd===Qo));for(const o of od){const a=document.createElement("button");a.type="button",a.className="theme-pill",a.dataset.bd=o.id,a.textContent=o.name,a.addEventListener("click",c=>{c.stopPropagation(),Sp(o.id),r()}),i.insertBefore(a,i.querySelector("#backdrop-own"))}i.querySelector("#backdrop-own")?.addEventListener("click",o=>{o.stopPropagation(),s.click()}),s?.addEventListener("change",()=>{const o=[...s.files].find(a=>a.type.startsWith("image/"));s.value="",o&&(Sp("custom",{imageUrl:URL.createObjectURL(o)}),r(),t?.("背景換成你的圖了。圖只留在這個分頁裡，不會上傳；做成影片賀卡時會錄進去"))}),e.addEventListener("click",o=>{o.stopPropagation(),i.classList.toggle("is-open"),r()}),document.addEventListener("pointerdown",o=>{o.target.closest("#backdrop-panel, #backdrop-btn")||i.classList.remove("is-open")}),document.addEventListener("backdrop-change",r),r()}const gu=new Set,Qt=1080,fe=1350,TS=30,gc="'Songti TC', 'Noto Serif TC', 'Noto Serif CJK TC', 'Source Han Serif TC', 'PMingLiU', serif",AS=["video/mp4;codecs=avc1.42E01E","video/mp4","video/webm;codecs=vp9","video/webm"],N0=()=>window.MediaRecorder&&AS.find(n=>MediaRecorder.isTypeSupported(n))||null,nh=n=>Math.max(0,Math.min(1,n)),RS=n=>new Promise(t=>{const e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=n});function br(n,t,e,i,s,r){const o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,s),o.addColorStop(.45,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=r,n.fillStyle=o,n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fill(),n.globalAlpha=1}function wp(n,t){const e=n.createLinearGradient(0,0,0,fe);t.forEach(([i,s])=>e.addColorStop(i,s)),n.fillStyle=e,n.fillRect(0,0,Qt,fe)}function Za(n,t,e,i=Qt*.5,s=fe*.42){n.save(),n.translate(Qt/2,t),n.scale(i/s,1);const r=n.createRadialGradient(0,0,0,0,0,s*1.7);e.forEach(([o,a])=>r.addColorStop(o,a)),n.fillStyle=r,n.fillRect(-Qt*2,-fe*2,Qt*4,fe*4),n.restore()}const ih=[[0,"rgba(3,6,12,0.62)"],[.6,"rgba(3,6,12,0.34)"],[1,"rgba(3,6,12,0.12)"]];function PS(n,t){const e=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:1.4+Math.random()*4,v:.018+Math.random()*.05,sway:Math.random()*6.28,a:.15+Math.random()*.3})),i=fe*.36;return(s,r,o)=>{if(t){const a=Math.max(Qt/t.width,fe/t.height),c=t.width*a,l=t.height*a;s.drawImage(t,(Qt-c)/2,(fe-l)/2,c,l),Za(s,i,[[0,"rgba(4,7,14,0.5)"],[.55,"rgba(4,7,14,0.72)"],[1,"rgba(2,3,8,0.9)"]],Qt*.6,fe*.5);return}if(n==="snow"){wp(s,[[0,"#060d1c"],[.55,"#0a172e"],[1,"#10223f"]]),s.fillStyle="#eaf4ff";for(const a of e)a.y+=a.v*o,a.sway+=o*.8,a.y>1.02&&(a.y=-.02,a.x=Math.random()),s.globalAlpha=a.a,s.beginPath(),s.arc((a.x+Math.sin(a.sway)*.012)*Qt,a.y*fe,a.r,0,Math.PI*2),s.fill();s.globalAlpha=1,Za(s,i,ih)}else if(n==="hearth"){const a=s.createRadialGradient(Qt/2,fe*.95,0,Qt/2,fe*.95,fe);a.addColorStop(0,"#2e170b"),a.addColorStop(.45,"#170c08"),a.addColorStop(1,"#0a0605"),s.fillStyle=a,s.fillRect(0,0,Qt,fe);const c=.2+.06*Math.sin(r/540),l=.2+.06*Math.sin(r/730+2);br(s,Qt*.26,fe*1,Qt*.42,"#ff8a2a",c),br(s,Qt*.78,fe*1.04,Qt*.38,"#ffb347",l),br(s,Qt*.71,fe*.2,Qt*.16,"#ffd9a0",.06),Za(s,i,ih)}else if(n==="aurora"){wp(s,[[0,"#030b12"],[.55,"#06181d"],[1,"#081a16"]]);const a=Math.sin(r/5200)*Qt*.05;s.save(),s.scale(1,.5),br(s,Qt*.3+a,fe*.18,Qt*.55,"#2dffb3",.2),br(s,Qt*.75-a,fe*.42,Qt*.5,"#7a5cff",.2),br(s,Qt*.5+a*.6,fe*.58,Qt*.42,"#3fd0ff",.12),s.restore(),Za(s,i,ih)}else{const a=s.createRadialGradient(Qt/2,fe*.45,0,Qt/2,fe*.45,fe*.8);a.addColorStop(0,"#0a1426"),a.addColorStop(.52,"#050a16"),a.addColorStop(1,"#02040a"),s.fillStyle=a,s.fillRect(0,0,Qt,fe)}}}const Ep="，。、！？；：」』）》…～,.!?;:)";function bp(n,t,e,i){const s=[];{const r=t.match(/[A-Za-z0-9'’\-]+|\s+|./gu)||[];let o=[],a=0;for(const c of r){const l=[...c].map(u=>({ch:u,w:n.measureText(u).width+i})),h=l.reduce((u,d)=>u+d.w,0);if(a+h>e&&o.length&&c.trim()&&!Ep.includes(c)&&(s.push(o),o=[],a=0),!(!o.length&&!c.trim()))for(const u of l)a+u.w>e&&o.length&&!Ep.includes(u.ch)&&(s.push(o),o=[],a=0),o.push(u),a+=u.w}s.push(o)}return s}function sh(n,t,e,i){const s=[];for(const r of t.split(`
`)){let o=bp(n,r,e,i);if(o.length>1){let a=e*.45,c=e;for(let l=0;l<9;l++){const h=(a+c)/2,u=bp(n,r,h,i);u.length<=o.length?(o=u,c=h):a=h}}s.push(...o)}return s}function CS(n,t){const e=t.to?`給 ${t.to}`:"給你的一棵樹",i=t.from?`— ${t.from}`:"",s=120,r=Qt-s*2,o=fe*.665,a=fe-64;let c=null;for(const h of[42,38,34,31,28,25,22]){const u=[],d=(P,T,R,C,w,_)=>{const D=P.reduce((O,G)=>O+G.w,0)-w;let N=_==="right"?s+r-D:s+(r-D)/2;for(const O of P)O.ch.trim()&&u.push({ch:O.ch,x:N,y:T,font:R,color:C}),N+=O.w};let f=o;const g=Math.round(h*1.28),v=`${g}px ${gc}`,m=g*.18;n.font=v;for(const P of sh(n,e,r,m))f+=g*.6,d(P,f,v,"#ffe3a0",m,"center"),f+=g*.6;const p=f+h*.45;f=p+h*.75;const S=`${h}px ${gc}`,y=h*.08,x=h*1.85;if(n.font=S,t.msg)for(const P of sh(n,t.msg,r,y))f+=x/2,d(P,f,S,"#fdf6e3",y,"center"),f+=x/2;if(i){const P=Math.round(h*.8),T=`${P}px ${gc}`,R=P*.14;n.font=T,f+=h*.5+P*.6,d(sh(n,i,r,R)[0],f,T,"rgba(253,246,227,0.9)",R,"right"),f+=P*.6}if(c={glyphs:u,ruleY:p,height:f-o},f<=a)break}const l=Math.max(0,(a-o-c.height)*.4);return c.glyphs.forEach(h=>{h.y+=l}),c.ruleY+=l,c}function DS(n,t,{stage:e,onProgress:i}={}){const s=N0();if(!s)return{promise:Promise.reject(new Error("unsupported")),cancel(){}};const r=n.tree,o=n.renderer?.domElement||document.querySelector("#canvas-container canvas"),a=document.createElement("canvas");a.width=Qt,a.height=fe;const c=a.getContext("2d");e?.replaceChildren(a);const l=window.innerWidth,h=window.innerHeight,u=Math.min(h,l/.8),d=u*.8,f=(l-d)/2,g=(h-u)/2,v=u/h,m=Qt/d,p=r.group,S={x:p.position.x,y:p.position.y,s:p.scale.x,rot:p.rotation.y,hideUI:n.hideUI,ui:n.uiGroup.visible},y=[...n.placedOrnaments];n.hideUI=!0,n.uiGroup.visible=!1,p.position.x=0,p.position.y=1.15*v,p.scale.setScalar(.68*v),p.rotation.y=S.rot-.5,y.forEach(tt=>{tt.visible=!1});const x=()=>{gu.delete(J),y.forEach(tt=>{tt.visible=!0}),p.position.x=S.x,p.position.y=S.y,p.scale.setScalar(S.s),p.rotation.y=S.rot,n.hideUI=S.hideUI,n.uiGroup.visible=S.ui,n.layoutUI?.()};let P,T;const R=new Promise((tt,A)=>{P=tt,T=A});let C=null,w=!1,_=!1,D=0,N=0,O=null,G=null;const X=[],H=y.length,K=H?Math.min(140,4500/H):0,V=500,ht=950,gt=2800;let xt=0,zt=0,Zt=0,q=0;const at=[];let ct=null,st=null,Pt=null,Lt=-1,Ft=!1;const Yt=(tt,A,pt,$)=>{for(let lt=0;lt<pt;lt++){const it=Math.random()*Math.PI*2,ut=Math.random()*$;at.push({x:tt,y:A,vx:Math.cos(it)*ut,vy:Math.sin(it)*ut-14,life:1,decay:.7+Math.random()*1.3,r:1+Math.random()*3,warm:Math.random()<.7})}};function J(){if(_||w)return;const tt=performance.now(),A=tt-D,pt=Math.min(.05,(tt-N)/1e3);for(N=tt,p.rotation.y+=pt*.16;q<H&&A>=V+q*K;){const ut=y[q++];ut.visible=!0,ut.userData.popProgress=0}O(c,A,pt);const $=o.width/l;c.drawImage(o,f*$,g*$,d*$,u*$,0,0,Qt,fe);const lt=G.glyphs;if(A>=xt&&lt.length){const ut=A-xt;if(!ct){const nt=n.worldToScreen(p.localToWorld(r.getTopPosition()));st={x:(nt.x-f)*m,y:(nt.y-g)*m},ct={...st},Pt={x:(st.x+lt[0].x)/2+Qt*.22,y:(st.y+lt[0].y)/2-fe*.06}}if(ut<ht){const nt=ut/ht,b=nt*nt*(3-2*nt),M=1-b;ct.x=M*M*st.x+2*M*b*Pt.x+b*b*lt[0].x,ct.y=M*M*st.y+2*M*b*Pt.y+b*b*lt[0].y,Yt(ct.x,ct.y,3,44)}else if(Lt<lt.length-1||!Ft){const nt=Math.min(lt.length-1,Math.floor((ut-ht)/zt));for(;Lt<nt;)Lt++,lt[Lt].on=A,Yt(lt[Lt].x+14,lt[Lt].y,5,78);const b=lt[Math.min(lt.length-1,Lt+1)];ct.x+=(b.x-ct.x)*Math.min(1,pt*22),ct.y+=(b.y-ct.y)*Math.min(1,pt*22),Yt(ct.x,ct.y,2,34),Lt>=lt.length-1&&!Ft&&(Ft=!0,Yt(ct.x,ct.y,26,150))}}const it=nh((A-xt-ht)/1200);if(it>0){const ut=c.createLinearGradient(Qt/2-70,0,Qt/2+70,0);ut.addColorStop(0,"rgba(255,227,160,0)"),ut.addColorStop(.5,"rgba(255,227,160,0.9)"),ut.addColorStop(1,"rgba(255,227,160,0)"),c.globalAlpha=it,c.fillStyle=ut,c.fillRect(Qt/2-70,G.ruleY,140,2),c.globalAlpha=1}c.textBaseline="middle",c.textAlign="left",c.shadowColor="rgba(0,0,0,0.85)",c.shadowBlur=18,c.shadowOffsetY=3;for(const ut of lt)ut.on!==void 0&&(c.globalAlpha=nh((A-ut.on)/500),c.font=ut.font,c.fillStyle=ut.color,c.fillText(ut.ch,ut.x,ut.y));c.shadowColor="transparent",c.shadowBlur=0,c.shadowOffsetY=0,c.globalAlpha=1,c.globalCompositeOperation="lighter";for(let ut=at.length-1;ut>=0;ut--){const nt=at[ut];if(nt.life-=nt.decay*pt,nt.life<=0){at.splice(ut,1);continue}nt.x+=nt.vx*pt,nt.y+=nt.vy*pt,nt.vy+=38*pt,c.globalAlpha=nt.life*.9,c.fillStyle=nt.warm?"#ffdf8a":"#ffffff",c.beginPath(),c.arc(nt.x,nt.y,nt.r*(.5+nt.life*.7),0,Math.PI*2),c.fill()}if(ct&&!Ft){const ut=c.createRadialGradient(ct.x,ct.y,0,ct.x,ct.y,38);ut.addColorStop(0,"rgba(255,250,225,0.95)"),ut.addColorStop(.35,"rgba(255,220,130,0.5)"),ut.addColorStop(1,"rgba(255,220,130,0)"),c.globalAlpha=1,c.fillStyle=ut,c.beginPath(),c.arc(ct.x,ct.y,38,0,Math.PI*2),c.fill()}c.globalCompositeOperation="source-over",c.globalAlpha=1,i?.(nh(A/Zt)),A>=Zt&&(_=!0,C.stop())}return(async()=>{try{const tt=ES(),A=tt?await RS(tt):null;try{await document.fonts?.load(`40px ${gc}`,t.msg||"給")}catch{}if(w)return;O=PS(wS(),A),G=CS(c,t);const pt=G.glyphs.length;zt=pt?Math.max(24,Math.min(70,3600/pt)):0,xt=V+H*K+700,Zt=xt+(pt?ht+pt*zt:0)+gt,C=new MediaRecorder(a.captureStream(TS),{mimeType:s,videoBitsPerSecond:5e6}),C.ondataavailable=$=>{$.data.size&&X.push($.data)},C.onerror=$=>{x(),T($.error||new Error("recorder"))},C.onstop=()=>{if(x(),w){T(new Error("cancelled"));return}const $=s.split(";")[0];P({blob:new Blob(X,{type:$}),mime:$,ext:$==="video/mp4"?"mp4":"webm",seconds:Zt/1e3})},D=N=performance.now(),gu.add(J),C.start()}catch(tt){x(),T(tt)}})(),{promise:R,cancel(){_||w||(w=!0,C&&C.state!=="inactive"?C.stop():(x(),T(new Error("cancelled"))))}}}const rh={to:24,from:24,msg:140};function LS(n){const t=document.getElementById("card-btn"),e=document.getElementById("card-modal");if(!t||!e)return;if(!N0()){t.hidden=!0;return}const i=c=>document.getElementById(c),s=()=>e.classList.remove("is-open");t.addEventListener("click",c=>{if(c.stopPropagation(),n.phase!=="DECORATING"){n._showHint("先把樹拉出來、掛點東西，再做成賀卡",2200);return}e.classList.add("is-open")}),i("card-close").addEventListener("click",c=>{c.stopPropagation(),s()}),e.addEventListener("pointerdown",c=>{c.target===e&&s()});const r=i("video-rec");let o=null;const a=()=>{r.classList.remove("is-open"),document.body.classList.remove("card-viewing"),i("video-rec-stage").replaceChildren(),o&&(URL.revokeObjectURL(o),o=null)};i("card-video").addEventListener("click",c=>{c.stopPropagation();const l={to:i("card-to").value.trim().slice(0,rh.to),from:i("card-from").value.trim().slice(0,rh.from),msg:i("card-msg").value.trim().slice(0,rh.msg)};s();const h=i("video-rec-status"),u=i("video-rec-save"),d=i("video-rec-share"),f=i("video-rec-done"),g=i("video-rec-cancel");u.hidden=d.hidden=f.hidden=!0,g.hidden=!1,h.textContent="正在錄… 0%（請留在這個分頁，切走會停住）",document.body.classList.add("card-viewing"),r.classList.add("is-open");const v=DS(n,l,{stage:i("video-rec-stage"),onProgress:m=>{h.textContent=`正在錄… ${Math.round(m*100)}%（請留在這個分頁，切走會停住）`}});g.onclick=m=>{m.stopPropagation(),v.cancel()},v.promise.then(({blob:m,ext:p,seconds:S})=>{o=URL.createObjectURL(m);const y=document.createElement("video");y.src=o,y.controls=!0,y.loop=!0,y.muted=!0,y.playsInline=!0,y.autoplay=!0,i("video-rec-stage").replaceChildren(y);const x=`聖誕賀卡.${p}`,P=(m.size/1048576).toFixed(1);h.textContent=`錄好了：${Math.round(S)} 秒、${P} MB、${p.toUpperCase()}。沒有聲音。檔案只在你的裝置裡，沒有上傳。不滿意就關閉、改字再錄一次。`,u.href=o,u.download=x,u.hidden=!1,g.hidden=!0,f.hidden=!1;const T=new File([m],x,{type:m.type});navigator.canShare?.({files:[T]})&&(d.hidden=!1,d.onclick=R=>{R.stopPropagation(),navigator.share({files:[T],title:"給你的聖誕樹"}).catch(()=>{})})}).catch(m=>{a(),m?.message!=="cancelled"&&n._showHint("這個瀏覽器沒錄成功，換 Chrome 或 Safari 試試",3200),e.classList.add("is-open")})}),i("video-rec-done").addEventListener("click",c=>{c.stopPropagation(),a(),e.classList.add("is-open")})}const IS=`
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aAlpha;
  attribute float aPhase;
  attribute float aSettled;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vColor = aColor;

    // Crisp glittering sequin flash (like real micro-glitter catching light at sharp angles)
    float wave = 0.5 + 0.5 * sin(uTime * (2.6 + 2.4 * fract(aPhase)) + aPhase * 6.2831);
    float glint = pow(wave, 4.5);
    vSparkle = glint;
    vAlpha = aAlpha * mix(0.62, 1.35, glint);

    vec3 pos = position;
    // Tiny breathing shimmer even after landing on branches
    pos.y += sin(uTime * 1.8 + aPhase * 5.0) * 0.005 * aSettled;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float pulse = 1.0 + 0.42 * glint;
    gl_PointSize = clamp(aSize * pulse * uPixelRatio * (88.0 / max(1.0, -mvPosition.z)), 1.5 * uPixelRatio, 10.5 * uPixelRatio);
  }
`,US=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Tiny diamond cross-star glint on bright flashes + crisp sequin core
    float core = smoothstep(0.32, 0.04, d);
    float crossX = exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 6.0);
    float crossY = exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 6.0);
    float starGlint = (crossX + crossY) * vSparkle * 0.75;
    float halo = exp(-d * d * 18.0) * 0.38;

    float glow = core * 0.95 + halo + starGlint;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.45 + starGlint * 0.85, 0.0, 1.0));
    gl_FragColor = vec4(col * (0.85 + 0.45 * vSparkle), clamp(glow * vAlpha, 0.0, 1.0));
  }
`;class NS{constructor(t,e=4500){this.treeGroup=t,this.maxParticles=e,this.cursor=0,this.settledCount=0,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.phases=new Float32Array(e),this.settledFlags=new Float32Array(e),this.meta=[];for(let r=0;r<e;r++)this.meta.push({active:!1,kind:"air",age:0,flightDur:.4,life:1.2,startX:0,startY:0,startZ:0,targetX:0,targetY:0,targetZ:0,vx:0,vy:0,vz:0,swirlPhase:0,swirlAmp:0,settled:!1});const i=new Oe;i.setAttribute("position",new oe(this.positions,3)),i.setAttribute("aColor",new oe(this.colors,3)),i.setAttribute("aSize",new oe(this.sizes,1)),i.setAttribute("aAlpha",new oe(this.alphas,1)),i.setAttribute("aPhase",new oe(this.phases,1)),i.setAttribute("aSettled",new oe(this.settledFlags,1)),this.uniforms={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}};const s=new Jn({uniforms:this.uniforms,vertexShader:IS,fragmentShader:US,transparent:!0,depthWrite:!1,blending:Zn});this.points=new Ec(i,s),this.points.frustumCulled=!1,this.points.renderOrder=15,this.treeGroup.add(this.points),this._tmpColor=new Ut,this._tmpHSL={h:0,s:0,l:0}}_pickGlitterColor(t){if(this._tmpColor.set(t.glow||t.hex),this._tmpColor.getHSL(this._tmpHSL),Math.random()<.16)this._tmpColor.setHSL(this._tmpHSL.h,Math.max(.1,this._tmpHSL.s*.35),Math.min(.96,this._tmpHSL.l+.25));else{const i=(Math.random()-.5)*.055,s=(Math.random()-.5)*.16;this._tmpColor.setHSL((this._tmpHSL.h+i+1)%1,Math.min(1,this._tmpHSL.s*(.9+Math.random()*.25)),Ae.clamp(this._tmpHSL.l+s,.45,.92))}return this._tmpColor}_allocIndex(){const t=this.cursor;return this.cursor=(this.cursor+1)%this.maxParticles,this.meta[t].settled&&(this.settledCount=Math.max(0,this.settledCount-1),this.meta[t].settled=!1),t}sprinkleOnTree(t,e,i,s,r=14){const o=this.treeGroup.worldToLocal(t.clone()),a=this.treeGroup.worldToLocal(e.clone()),c=this.treeGroup.quaternion.clone().invert(),l=i.clone().applyQuaternion(c).normalize(),h=Math.abs(l.y)>.9?new L(1,0,0):new L(0,1,0),u=new L().crossVectors(h,l).normalize(),d=new L().crossVectors(l,u).normalize();for(let f=0;f<r;f++){const g=this._allocIndex(),v=g*3,m=this.meta[g],p=Math.random()<.72,S=Math.pow(Math.random(),.65)*.58,y=Math.random()*Math.PI*2,x=.14,P=o.x+(Math.random()-.5)*x,T=o.y+(Math.random()-.5)*x+.08,R=o.z+(Math.random()-.5)*x;if(m.active=!0,m.age=0,m.settled=!1,m.swirlPhase=Math.random()*Math.PI*2,m.swirlAmp=.04+Math.random()*.08,p){m.kind="cling",m.flightDur=.24+Math.random()*.34,m.startX=P,m.startY=T,m.startZ=R;const w=a.x+u.x*Math.cos(y)*S+d.x*Math.sin(y)*S+l.x*(.015+Math.random()*.075),_=a.y+u.y*Math.cos(y)*S+d.y*Math.sin(y)*S-Math.random()*.14,D=a.z+u.z*Math.cos(y)*S+d.z*Math.sin(y)*S+l.z*(.015+Math.random()*.075);m.targetX=w,m.targetY=_,m.targetZ=D}else m.kind="air",m.life=.85+Math.random()*.75,m.vx=(Math.random()-.5)*.65,m.vy=-.35-Math.random()*.65,m.vz=(Math.random()-.5)*.65;this.positions[v]=P,this.positions[v+1]=T,this.positions[v+2]=R;const C=this._pickGlitterColor(s);this.colors[v]=C.r,this.colors[v+1]=C.g,this.colors[v+2]=C.b,this.sizes[g]=p?.26+Math.random()*.34:.22+Math.random()*.26,this.alphas[g]=.95,this.phases[g]=Math.random()*6.2831,this.settledFlags[g]=0}this._markDirty()}sprinkleInAir(t,e,i=6){const s=this.treeGroup.worldToLocal(t.clone());for(let r=0;r<i;r++){const o=this._allocIndex(),a=o*3,c=this.meta[o];c.active=!0,c.kind="air",c.age=0,c.settled=!1,c.life=.75+Math.random()*.65,c.vx=(Math.random()-.5)*.65,c.vy=-.35-Math.random()*.6,c.vz=(Math.random()-.5)*.5,c.swirlPhase=Math.random()*Math.PI*2,c.swirlAmp=.25+Math.random()*.3,this.positions[a]=s.x+(Math.random()-.5)*.14,this.positions[a+1]=s.y+(Math.random()-.5)*.14,this.positions[a+2]=s.z+(Math.random()-.5)*.14;const l=this._pickGlitterColor(e);this.colors[a]=l.r,this.colors[a+1]=l.g,this.colors[a+2]=l.b,this.sizes[o]=.24+Math.random()*.28,this.alphas[o]=.92,this.phases[o]=Math.random()*6.2831,this.settledFlags[o]=0}this._markDirty()}clear(){for(let t=0;t<this.maxParticles;t++)this.meta[t].active=!1,this.meta[t].settled=!1,this.alphas[t]=0,this.sizes[t]=0,this.settledFlags[t]=0;this.settledCount=0,this.cursor=0,this._markDirty()}_markDirty(){const t=this.points.geometry;t.attributes.position.needsUpdate=!0,t.attributes.aColor.needsUpdate=!0,t.attributes.aSize.needsUpdate=!0,t.attributes.aAlpha.needsUpdate=!0,t.attributes.aPhase.needsUpdate=!0,t.attributes.aSettled.needsUpdate=!0}update(t,e){this.uniforms.uTime.value=e;let i=!1;for(let s=0;s<this.maxParticles;s++){const r=this.meta[s];if(!r.active||r.settled)continue;i=!0,r.age+=t;const o=s*3;if(r.kind==="cling"){const a=Math.min(1,r.age/r.flightDur),c=1-Math.pow(1-a,3),l=Math.sin(a*Math.PI)*r.swirlAmp;this.positions[o]=Ae.lerp(r.startX,r.targetX,c)+Math.cos(e*8+r.swirlPhase)*l,this.positions[o+1]=Ae.lerp(r.startY,r.targetY,c)+Math.sin(a*Math.PI)*.08,this.positions[o+2]=Ae.lerp(r.startZ,r.targetZ,c)+Math.sin(e*8+r.swirlPhase)*l,a>=1&&(this.positions[o]=r.targetX,this.positions[o+1]=r.targetY,this.positions[o+2]=r.targetZ,r.settled=!0,this.settledFlags[s]=1,this.alphas[s]=.92,this.settledCount++)}else{if(r.age>=r.life){r.active=!1,this.alphas[s]=0,this.sizes[s]=0;continue}const a=r.age/r.life;r.vx*=Math.pow(.95,t*60),r.vz*=Math.pow(.95,t*60),this.positions[o]+=(r.vx+Math.sin(e*5+r.swirlPhase)*r.swirlAmp)*t,this.positions[o+1]+=r.vy*t,this.positions[o+2]+=(r.vz+Math.cos(e*5+r.swirlPhase)*r.swirlAmp)*t,this.alphas[s]=Math.pow(1-a,1.4)*.92}}if(i){const s=this.points.geometry;s.attributes.position.needsUpdate=!0,s.attributes.aAlpha.needsUpdate=!0,s.attributes.aSize.needsUpdate=!0,s.attributes.aSettled.needsUpdate=!0}}onResize(){this.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}}var Xr=typeof self<"u"?self:{};function F0(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=Xr,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Cs(){throw Error("Invalid UTF8")}function Tp(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let Ja,oh;const FS=typeof TextDecoder<"u";let OS;const BS=typeof TextEncoder<"u";function O0(n){if(BS)n=(OS||=new TextEncoder).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function B0(n){Xr.setTimeout((()=>{throw n}),0)}var _u,kS=F0(610401301,!1),Ap=F0(748402147,!0);function Rp(){var n=Xr.navigator;return n&&(n=n.userAgent)?n:""}const Pp=Xr.navigator;function qc(n){return qc[" "](n),n}_u=Pp&&Pp.userAgentData||null,qc[" "]=function(){};const k0={};let Lo=null;function zS(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(l){for(;c<r.length;){const h=r.charAt(c++),u=Lo[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}z0();let c=0;for(;;){const l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function z0(){if(!Lo){Lo={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));k0[e]=i;for(let s=0;s<i.length;s++){const r=i[s];Lo[r]===void 0&&(Lo[r]=s)}}}}var HS=typeof Uint8Array<"u",H0=!(!(kS&&_u&&_u.brands.length>0)&&(Rp().indexOf("Trident")!=-1||Rp().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Cp=/[-_.]/g,GS={"-":"+",_:"/",".":"="};function VS(n){return GS[n]||""}function G0(n){if(!H0)return zS(n);n=Cp.test(n)?n.replace(Cp,VS):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function ad(n){return HS&&n!=null&&n instanceof Uint8Array}var qr={};function Ks(){return WS||=new Ti(null,qr)}function cd(n){V0(qr);var t=n.g;return(t=t==null||ad(t)?t:typeof t=="string"?G0(t):null)==null?t:n.g=t}var Ti=class{h(){return new Uint8Array(cd(this)||0)}constructor(n,t){if(V0(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let WS,XS;function V0(n){if(n!==qr)throw Error("illegal external caller")}function W0(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function vu(n){return W0(n=Error(n),"warning"),n}function Yr(n,t){if(n!=null){var e=XS??={},i=e[n]||0;i>=t||(e[n]=i+1,W0(n=Error(),"incident"),B0(n))}}function ro(){return typeof BigInt=="function"}var oo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Pi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var qS=Pi("jas",void 0,!0),Dp=Pi(void 0,"0di"),Ro=Pi(void 0,"1oa"),Nn=Pi(void 0,Symbol()),YS=Pi(void 0,"0ub"),jS=Pi(void 0,"0ubs"),xu=Pi(void 0,"0ubsb"),$S=Pi(void 0,"0actk"),jr=Pi("m_m","Pa",!0),Lp=Pi();const X0={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},q0=Object.defineProperties,Ct=oo?qS:"Ga";var nr;const Ip=[];function ha(n,t){oo||Ct in n||q0(n,X0),n[Ct]|=t}function tn(n,t){oo||Ct in n||q0(n,X0),n[Ct]=t}function ua(n){return ha(n,34),n}function ta(n){return ha(n,8192),n}tn(Ip,7),nr=Object.freeze(Ip);var $r={};function On(n,t){return t===void 0?n.h!==Zs&&!!(2&(0|n.v[Ct])):!!(2&t)&&n.h!==Zs}const Zs={};function ld(n,t){if(n!=null){if(typeof n=="string")n=n?new Ti(n,qr):Ks();else if(n.constructor!==Ti)if(ad(n))n=n.length?new Ti(new Uint8Array(n),qr):Ks();else{if(!t)throw Error();n=void 0}}return n}class Up{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var KS=Object.freeze({});function Y0(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var j0={};function ao(n){return 128&n?j0:void 0}function Yc(n){return n.Na=!0,n}var ZS=Yc((n=>typeof n=="number")),Np=Yc((n=>typeof n=="string")),JS=Yc((n=>typeof n=="boolean")),jc=typeof Xr.BigInt=="function"&&typeof Xr.BigInt(0)=="bigint";function Fn(n){var t=n;if(Np(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(ZS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return jc?BigInt(n):n=JS(n)?n?"1":"0":Np(n)?n.trim()||"0":String(n)}var yu=Yc((n=>jc?n>=tw&&n<=nw:n[0]==="-"?Fp(n,QS):Fp(n,ew)));const QS=Number.MIN_SAFE_INTEGER.toString(),tw=jc?BigInt(Number.MIN_SAFE_INTEGER):void 0,ew=Number.MAX_SAFE_INTEGER.toString(),nw=jc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Fp(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const iw=typeof Uint8Array.prototype.slice=="function";let sw,Pe=0,We=0;function Op(n){const t=n>>>0;Pe=t,We=(n-t)/4294967296>>>0}function Kr(n){if(n<0){Op(-n);const[t,e]=dd(Pe,We);Pe=t>>>0,We=e>>>0}else Op(n)}function hd(n){const t=sw||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),We=0,Pe=t.getUint32(0,!0)}function $0(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:ea(n,t)}function rw(n,t){return Fn(ro()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):ea(n,t))}function K0(n,t){return ro()?Fn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Fn(ud(n,t))}function ea(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else ro()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+Bp(e)+Bp(n));return e}function Bp(n){return n=String(n),"0000000".slice(n.length)+n}function ud(n,t){if(2147483648&t)if(ro())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=dd(n,t);n="-"+ea(e,i)}else n=ea(n,t);return n}function $c(n){if(n.length<16)Kr(Number(n));else if(ro())n=BigInt(n),Pe=Number(n&BigInt(4294967295))>>>0,We=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");We=Pe=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));We*=1e6,Pe=1e6*Pe+r,Pe>=4294967296&&(We+=Math.trunc(Pe/4294967296),We>>>=0,Pe>>>=0)}if(t){const[i,s]=dd(Pe,We);Pe=i,We=s}}}function dd(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function ui(n){return Array.prototype.slice.call(n)}const da=typeof BigInt=="function"?BigInt.asIntN:void 0,ow=typeof BigInt=="function"?BigInt.asUintN:void 0,Js=Number.isSafeInteger,Kc=Number.isFinite,Zr=Math.trunc,aw=Fn(0);function Io(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function Ei(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function na(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function Z0(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const cw=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function fa(n){switch(typeof n){case"bigint":return!0;case"number":return Kc(n);case"string":return cw.test(n);default:return!1}}function co(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Kc(n)?0|n:void 0}function J0(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Kc(n)?n>>>0:void 0}function Q0(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:($c(n),ud(Pe,We))}function fd(n){if(n=Zr(n),!Js(n)){Kr(n);var t=Pe,e=We;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=$0(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function tg(n){var t=Zr(Number(n));return Js(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Q0(n))}function eg(n){var t=Zr(Number(n));return Js(t)?Fn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),ro()?Fn(da(64,BigInt(n))):Fn(Q0(n)))}function ng(n){return Js(n)?n=Fn(fd(n)):(n=Zr(n),Js(n)?n=String(n):(Kr(n),n=ud(Pe,We)),n=Fn(n)),n}function Rc(n){const t=typeof n;return n==null?n:t==="bigint"?Fn(da(64,n)):fa(n)?t==="string"?eg(n):ng(n):void 0}function ig(n){if(typeof n!="string")throw Error();return n}function pa(n){if(n!=null&&typeof n!="string")throw Error();return n}function an(n){return n==null||typeof n=="string"?n:void 0}function pd(n,t,e,i){return n!=null&&n[jr]===$r?n:Array.isArray(n)?((i=(e=0|n[Ct])|32&i|2&i)!==e&&tn(n,i),new t(n)):(e?2&i?((n=t[Dp])||(ua((n=new t).v),n=t[Dp]=n),t=n):t=new t:t=void 0,t)}function lw(n,t,e){if(t)t:{if(!fa(t=n))throw vu("int64");switch(typeof t){case"string":t=eg(t);break t;case"bigint":t=Fn(da(64,t));break t;default:t=ng(t)}}else t=Rc(n);return(n=t)==null?e?aw:void 0:n}const hw={};let uw=(function(){try{return qc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class ah{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const dw=uw?(Object.setPrototypeOf(ah.prototype,Map.prototype),Object.defineProperties(ah.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ah):class extends Map{constructor(){super()}};function kp(n){return n}function ch(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var ji=class extends dw{constructor(n,t,e=kp,i=kp){super(),this.J=0|n[Ct],this.K=t,this.S=e,this.fa=this.K?fw:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return ta(Array.from(super.entries(),n))}clear(){ch(this),super.clear()}delete(n){return ch(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Up(n,pw,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Up(n,ji.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return ch(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function fw(n,t,e,i,s,r){return n=pd(n,i,e,r),s&&(n=gd(n)),n}function pw(n){return[n,this.get(n)]}let mw;function zp(){return mw||=new ji(ua([]),void 0,void 0,void 0,hw)}function Zc(n){return Nn?n[Nn]:void 0}function Pc(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}ji.prototype.toJSON=void 0;var Mu=class{};const gw={Ka:!0};function _w(n,t){t<100||Yr(jS,1)}function Jc(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=Nn;!s&&oo&&o&&(r=n[o])&&Pc(r,_w),o=[];var a=n.length;let c;r=4294967295;let l=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(c=a&&n[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!h||128&t||s||(l=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=n[d];if(f!=null&&(f=e(f,i))!=null)if(h&&d>=r){const g=d-u;(t??={})[g]=f}else o[d]=f}if(c)for(let f in c){if((a=c[f])==null||(a=e(a,i))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??={})[f]=a}return t&&(l?o.push(t):o[r]=t),s&&Nn&&(n=Zc(n))&&n instanceof Mu&&(o[Nn]=(function(f){const g=new Mu;return Pc(f,((v,m,p)=>{g[m]=ui(p)})),g.da=f.da,g})(n)),o}function vw(n){return n[0]=ia(n[0]),n[1]=ia(n[1]),n}function ia(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return yu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ct];return n.length===0&&1&t?void 0:Jc(n,t,ia)}if(n!=null&&n[jr]===$r)return sg(n);if(n instanceof Ti){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(H0){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),z0(),e=k0[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let l=0,h=0;for(;l<t.length-2;l+=3){var r=t[l],o=t[l+1],a=t[l+2],c=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=c+r+o+a}switch(c=0,a=s,t.length-l){case 2:a=e[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[h]=e[t>>2]+e[(3&t)<<4|c>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof ji?n=n.size!==0?n.V(vw):void 0:void 0}return n}let xw,yw;function sg(n){return Jc(n=n.v,0|n[Ct],ia)}function Hs(n,t){return rg(n,t[0],t[1])}function rg(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ct],Ap&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Ap)throw Error("carr");Yr($S,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&tn(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const c=e[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(e[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return tn(n,64|s|i),n}function Mw(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ct];return n.length===0&&1&e?void 0:Hp(n,e,t)}if(n!=null&&n[jr]===$r)return Gp(n);if(n instanceof ji){if(2&(t=n.J))return n;if(!n.size)return;if(e=ua(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[jr]===$r?Gp(s):Array.isArray(s)?Hp(s,0|s[Ct],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Ti?n:void 0}function Hp(n,t,e){return 2&t||(!e||4096&t||16&t?n=lo(n,t,!1,e&&!(16&t)):(ha(n,34),4&t&&Object.freeze(n))),n}function md(n,t,e){return n=new n.constructor(t),e&&(n.h=Zs),n.m=Zs,n}function Gp(n){const t=n.v,e=0|t[Ct];return On(n,e)?n:_d(n,t,e)?md(n,t):lo(t,e)}function lo(n,t,e,i){return i??=!!(34&t),n=Jc(n,t,Mw,i),i=32,e&&(i|=2),tn(n,t=16769217&t|i),n}function gd(n){const t=n.v,e=0|t[Ct];return On(n,e)?_d(n,t,e)?md(n,t,!0):new n.constructor(lo(t,e,!1)):n}function ho(n){if(n.h!==Zs)return!1;var t=n.v;return ha(t=lo(t,0|t[Ct]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function uo(n){if(!ho(n)&&On(n,0|n.v[Ct]))throw Error()}function ir(n,t){t===void 0&&(t=0|n[Ct]),32&t&&!(4096&t)&&tn(n,4096|t)}function _d(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(tn(t,2|e),n.h=Zs,!0)}const og=Fn(0),os={};function De(n,t,e,i,s){if((t=$i(n.v,t,e,s))!==null||i&&n.m!==Zs)return t}function $i(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function _e(n,t,e,i){uo(n),Ke(n=n.v,0|n[Ct],t,e,i)}function Ke(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??=0|n[Ct])>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function ks(){return KS===void 0?2:4}function zs(n,t,e,i,s){let r=n.v,o=0|r[Ct];i=On(n,o)?1:i,s=!!s||i===3,i===2&&ho(n)&&(r=n.v,o=0|r[Ct]);let a=(n=vd(r,t))===nr?7:0|n[Ct],c=xd(a,o);var l=!(4&c);if(l){4&c&&(n=ui(n),a=0,c=Vs(c,o),o=Ke(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const d=e(n[h]);d!=null&&(n[u++]=d)}u<h&&(n.length=u),e=-513&(4|c),c=e&=-1025,c&=-4097}return c!==a&&(tn(n,c),2&c&&Object.freeze(n)),ag(n,c,r,o,t,i,l,s)}function ag(n,t,e,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Gs(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&tn(n,t),Object.freeze(n)):(r===2&&Gs(t)&&(n=ui(n),c=0,t=Vs(t,i),i=Ke(e,i,s,n)),Gs(t)||(a||(t|=16),t!==c&&tn(n,t))),2&t||!(4096&t||16&t)||ir(e,i),n}function vd(n,t,e){return n=$i(n,t,e),Array.isArray(n)?n:nr}function xd(n,t){return 2&t&&(n|=2),1|n}function Gs(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function cg(n){return ld(n,!0)}function lg(n){n=ui(n);for(let t=0;t<n.length;t++){const e=n[t]=ui(n[t]);Array.isArray(e[1])&&(e[1]=ua(e[1]))}return ta(n)}function hs(n,t,e,i){uo(n),Ke(n=n.v,0|n[Ct],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function fo(n,t,e){if(2&t)throw Error();const i=ao(t);let s=vd(n,e,i),r=s===nr?7:0|s[Ct],o=xd(r,t);return(2&o||Gs(o)||16&o)&&(o===r||Gs(o)||tn(s,o),s=ui(s),r=0,o=Vs(o,t),Ke(n,t,e,s,i)),o&=-13,o!==r&&tn(s,o),s}function lh(n,t){var e=t1;return Md(yd(n=n.v),n,void 0,e)===t?t:-1}function yd(n){if(oo)return n[Ro]??(n[Ro]=new Map);if(Ro in n)return n[Ro];const t=new Map;return Object.defineProperty(n,Ro,{value:t}),t}function hg(n,t,e,i,s){const r=yd(n),o=Md(r,n,t,e,s);return o!==i&&(o&&(t=Ke(n,t,o,void 0,s)),r.set(e,i)),t}function Md(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];$i(t,a,s)!=null&&(r!==0&&(e=Ke(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Sd(n,t,e){let i=0|n[Ct];const s=ao(i),r=$i(n,e,s);let o;if(r!=null&&r[jr]===$r){if(!On(r))return ho(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[Ct];2&a&&(o=lo(o,a))}return o=Hs(o,t),o!==r&&Ke(n,i,e,o,s),o}function ug(n,t,e,i,s){let r=!1;if((i=$i(n,i,s,(o=>{const a=pd(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!On(i)&&ir(n,t),i}function ae(n,t,e,i){let s=n.v,r=0|s[Ct];if((t=ug(s,r,t,e,i))==null)return t;if(r=0|s[Ct],!On(n,r)){const o=gd(t);o!==t&&(ho(n)&&(s=n.v,r=0|s[Ct]),r=Ke(s,r,e,t=o,i),ir(s,r))}return t}function dg(n,t,e,i,s,r,o,a){var c=On(n,e);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&ho(n)&&(e=0|(t=n.v)[Ct]);var l=(n=vd(t,s))===nr?7:0|n[Ct],h=xd(l,e);if(a=!(4&h)){var u=n,d=e;const f=!!(2&h);f&&(d|=2);let g=!f,v=!0,m=0,p=0;for(;m<u.length;m++){const S=pd(u[m],i,!1,d);if(S instanceof i){if(!f){const y=On(S);g&&=!y,v&&=y}u[p++]=S}}p<m&&(u.length=p),h|=4,h=v?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==l&&(tn(n,h),2&h&&Object.freeze(n)),c&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Gs(h)&&(n=ui(n),h=Vs(h,e),e=Ke(t,e,s,n)),i=n,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=gd(u))&&(i[l]=h);c|=8,tn(n,h=c=i.length?4096|c:-4097&c)}return ag(n,h,t,e,s,r,a,o)}function Ki(n,t,e){const i=n.v;return dg(n,i,0|i[Ct],t,e,ks(),!1,!0)}function fg(n){return n==null&&(n=void 0),n}function kt(n,t,e,i,s){return _e(n,e,i=fg(i),s),i&&!On(i)&&ir(n.v),n}function ko(n,t,e,i){t:{var s=i=fg(i);uo(n);const r=n.v;let o=0|r[Ct];if(s==null){const a=yd(r);if(Md(a,r,o,e)!==t)break t;a.set(e,0)}else o=hg(r,o,e,t);Ke(r,o,t,s)}i&&!On(i)&&ir(n.v)}function Vs(n,t){return-273&(2&t?2|n:-3&n)}function wd(n,t,e,i){var s=i;uo(n),n=dg(n,i=n.v,0|i[Ct],e,t,2,!0),s=s??new e,n.push(s),t=e=n===nr?7:0|n[Ct],(s=On(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&tn(n,e),s||ir(i)}function Kn(n,t,e){return co(De(n,t,void 0,e))}function ze(n,t){return De(n,t,void 0,void 0,Ei)??0}function Zi(n,t,e){if(e!=null){if(typeof e!="number"||!Kc(e))throw vu("int32");e|=0}_e(n,t,e)}function Nt(n,t,e){_e(n,t,Io(e))}function Bn(n,t,e){hs(n,t,pa(e),"")}function Cc(n,t,e){{uo(n);const o=n.v;let a=0|o[Ct];if(e==null)Ke(o,a,t);else{var i=n=e===nr?7:0|e[Ct],s=Gs(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=ui(e),i=0,n=Vs(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const c=e[s],l=ig(c);Object.is(c,l)||(r&&(e=ui(e),i=0,n=Vs(n,a),r=!1),e[s]=l)}n!==i&&(r&&(e=ui(e),n=Vs(n,a)),tn(e,n)),Ke(o,a,t,e)}}}function Qc(n,t,e){uo(n),zs(n,t,an,2,!0).push(ig(e))}var Tr=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function Ed(n,t){if(typeof n=="string")return new Tr(G0(n),t);if(Array.isArray(n))return new Tr(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new Tr(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new Tr(n,!1);if(n.constructor===Ti)return t=cd(n)||new Uint8Array(0),new Tr(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new Tr(n,!1);throw Error()}function bd(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Ws(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function Td(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Ws(n,e),!!(127&t)}throw Error()}function xs(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Ws(n,e),s}function Ai(n){return xs(n)>>>0}function Dc(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Ws(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function Sw(n){return xs(n)}function Ws(n,t){if(n.g=t,t>n.l)throw Error()}function pg(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function mg(n,t){if(t==0)return Ks();var e=pg(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):iw?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Ks():new Ti(e,qr)}var Vp=[];function gg(n,t,e,i){if(Lc.length){const s=Lc.pop();return s.o(i),s.g.init(n,t,e,i),s}return new ww(n,t,e,i)}function _g(n){n.g.clear(),n.l=-1,n.h=-1,Lc.length<100&&Lc.push(n)}function vg(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Ai(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function _c(n){switch(n.h){case 0:n.h!=0?_c(n):Td(n.g);break;case 1:Ws(n=n.g,n.g+8);break;case 2:if(n.h!=2)_c(n);else{var t=Ai(n.g);Ws(n=n.g,n.g+t)}break;case 5:Ws(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!vg(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}_c(n)}break;default:throw Error()}}function ma(n,t,e){const i=n.g.l;var s=Ai(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function Ad(n){var t=Ai(n.g),e=pg(n=n.g,t);if(n=n.h,FS){var i,s=n;(i=oh)||(i=oh=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(Ja===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ja=!0}catch{Ja=!1}}throw!Ja&&(oh=void 0),a}}else{t=(r=e)+t,e=[];let a,c=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Cs():(a=n[r++],o<194||(192&a)!=128?(r--,Cs()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Cs():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Cs()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Cs():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Cs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Cs(),e.length>=8192&&(c=Tp(c,e),e.length=0)}r=Tp(c,e)}return r}function xg(n){const t=Ai(n.g);return mg(n.g,t)}function tl(n,t,e){var i=Ai(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var ww=class{constructor(n,t,e,i){if(Vp.length){const s=Vp.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=Ed(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Lc=[];function Wp(n){return n?/^\d+$/.test(n)?($c(n),new Su(Pe,We)):null:Ew||=new Su(0,0)}var Su=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let Ew;function Xp(n){return n?/^-?\d+$/.test(n)?($c(n),new wu(Pe,We)):null:bw||=new wu(0,0)}var wu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let bw;function Nr(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function po(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function el(n,t){if(t>=0)po(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function Rd(n){var t=Pe;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Jr(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Qn(n,t,e){po(n.g,8*t+e)}function Pd(n,t){return Qn(n,t,2),t=n.g.end(),Jr(n,t),t.push(n.h),t}function Cd(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function nl(n,t,e){Qn(n,t,2),po(n.g,e.length),Jr(n,n.g.end()),Jr(n,e)}function Ic(n,t,e,i){e!=null&&(t=Pd(n,t),i(e,n),Cd(n,t))}function Ci(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var Dd=Ci(),yg=Ci(),Ld=Ci(),Id=Ci(),Ud=Ci(),Mg=Ci(),Tw=Ci(),il=Ci(),Sg=Ci(),wg=Ci();function Di(n,t,e){var i=n.v;Nn&&Nn in i&&(i=i[Nn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var Dt=class{constructor(n,t){this.v=rg(n,t,void 0,2048)}toJSON(){return sg(this)}j(){var n=aE,t=this.v,e=n.g,i=Nn;if(oo&&i&&t[i]?.[e]!=null&&Yr(YS,3),t=n.g,Lp&&Nn&&Lp===void 0&&(i=(e=this.v)[Nn])&&(i=i.da))try{i(e,t,gw)}catch(s){B0(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Ct];return _d(this,n,t)?md(this,n,!0):new this.constructor(lo(n,t,!1))}};Dt.prototype[jr]=$r,Dt.prototype.toString=function(){return this.v.toString()};var mo=class{constructor(n,t,e){this.g=n,this.h=t,n=Dd,this.l=!!n&&e===n||!1}};function sl(n,t){return new mo(n,t,Dd)}function Eg(n,t,e,i,s){Ic(n,e,Rg(t,i),s)}const Aw=sl((function(n,t,e,i,s){return n.h===2&&(ma(n,Sd(t,i,e),s),!0)}),Eg),Rw=sl((function(n,t,e,i,s){return n.h===2&&(ma(n,Sd(t,i,e),s),!0)}),Eg);var rl=Symbol(),ol=Symbol(),Eu=Symbol(),qp=Symbol(),Yp=Symbol();let bg,Tg;function sr(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return xw||=[0,void 0,!0];case"number":return u>0?void 0:u===0?yw||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,bg??=r,Tg??=i[o+1],r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof mo?u=r:(u=Aw,o--),u?.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){const d=a[c];l?e(s,c,u,l,d):t(s,c,u,d)}}return i[n]=s}function Ag(n){return Array.isArray(n)?n[0]instanceof mo?n:[Rw,n]:[n,void 0]}function Rg(n,t){return n instanceof Dt?n.v:Array.isArray(n)?Hs(n,t):void 0}function Nd(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function Fd(n,t,e,i,s){const r=e.g;let o,a;n[t]=(c,l,h)=>r(c,l,h,a||=sr(ol,Nd,Fd,i).T,o||=Od(i),s)}function Od(n){let t=n[Eu];if(t!=null)return t;const e=sr(ol,Nd,Fd,n);return t=e.ma?(i,s)=>bg(i,s,e):(i,s)=>{for(;vg(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=Cw(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,_c(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=mg(a.g,c);o=void 0,a=i,c&&((o=a[Nn]??(a[Nn]=new Mu))[r]??(o[r]=[])).push(c)}}return(i=Zc(i))&&(i.da=e.qa[Yp]),!0},n[Eu]=t,n[Yp]=Pw.bind(n),t}function Pw(n,t,e,i){var s=this[ol];const r=this[Eu],o=Hs(void 0,s.T),a=Zc(n);if(a){var c=!1,l=s.ba;if(l){if(s=(h,u,d)=>{if(d.length!==0)if(l[u])for(const f of d){h=gg(f);try{c=!0,r(o,h)}finally{_g(h)}}else i?.(n,u,d)},t==null)Pc(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(c){let h=0|n[Ct];if(2&h&&2048&h&&!e?.Ka)throw Error();const u=ao(h),d=(f,g)=>{if($i(n,f,u)!=null){if(e?.Qa===1)return;throw Error()}g!=null&&(h=Ke(n,h,f,g,u)),delete a[f]};t==null?Y0(o,0|o[Ct],((f,g)=>{d(f,g)})):d(t,$i(o,t,u))}}}}function Cw(n){const t=(n=Ag(n))[0].g;if(n=n[1]){const e=Od(n),i=sr(ol,Nd,Fd,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function al(n,t,e){n[t]=e.h}function cl(n,t,e,i){let s,r;const o=e.h;n[t]=(a,c,l)=>o(a,c,l,r||=sr(rl,al,cl,i).T,s||=Pg(i))}function Pg(n){let t=n[qp];if(!t){const e=sr(rl,al,cl,n);t=(i,s)=>Cg(i,s,e),n[qp]=t}return t}function Cg(n,t,e){Y0(n,0|n[Ct],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var l=(c=Ag(c))[0].h;if(c=c[1]){const h=Pg(c),u=sr(rl,al,cl,c).T;c=o.ma?Tg(u,h):(d,f,g)=>l(d,f,g,u,h)}else c=l;return o[a]=c}})(e,i);r?r(t,s,i):i<500||Yr(xu,3)}})),(n=Zc(n))&&Pc(n,((i,s,r)=>{for(Jr(t,t.g.end()),i=0;i<r.length;i++)Jr(t,cd(r[i])||new Uint8Array(0))}))}const Dw=Fn(0);function go(n,t){if(Array.isArray(t)){var e=0|t[Ct];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&tn(t,n),2&n&&Object.freeze(t),t}}function mn(n,t,e){return new mo(n,t,e)}function _o(n,t,e){return new mo(n,t,e)}function gn(n,t,e){Ke(n,0|n[Ct],t,e,ao(0|n[Ct]))}var Lw=sl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=ui(n=ma(n,Hs([void 0,void 0],i),s)),s=ao(i=0|t[Ct]),2&i)throw Error();let r=$i(t,e,s);if(r instanceof ji)(2&r.J)!=0?(r=r.V(),r.push(n),Ke(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Ct];8192&o||tn(r,o|=8192),2&o&&(r=lg(r),Ke(t,i,e,r,s)),r.push(n)}else Ke(t,i,e,ta([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof ji)t.forEach(((r,o)=>{Ic(n,e,Hs([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&Ic(n,e,Hs(o,i),s)}ta(t)}}));function Dg(n,t,e){(t=Ei(t))!=null&&(Qn(n,e,5),n=n.g,hd(t),Rd(n))}function Lg(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(da(64,i));if(fa(i)){if(s==="string")return tg(i);if(s==="number")return fd(i)}})(t),t!=null&&(typeof t=="string"&&Xp(t),t!=null))switch(Qn(n,e,0),typeof t){case"number":n=n.g,Kr(t),Nr(n,Pe,We);break;case"bigint":e=BigInt.asUintN(64,t),e=new wu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Nr(n.g,e.h,e.g);break;default:e=Xp(t),Nr(n.g,e.h,e.g)}}function Ig(n,t,e){(t=co(t))!=null&&t!=null&&(Qn(n,e,0),el(n.g,t))}function Ug(n,t,e){(t=Z0(t))!=null&&(Qn(n,e,0),n.g.g.push(t?1:0))}function Ng(n,t,e){(t=an(t))!=null&&nl(n,e,O0(t))}function Fg(n,t,e,i,s){Ic(n,e,Rg(t,i),s)}function Og(n,t,e){(t=t==null||typeof t=="string"||t instanceof Ti?t:void 0)!=null&&nl(n,e,Ed(t,!0).buffer)}function Bg(n,t,e){(t=J0(t))!=null&&t!=null&&(Qn(n,e,0),po(n.g,t))}function kg(n,t,e){return(n.h===5||n.h===2)&&(t=fo(t,0|t[Ct],e),n.h==2?tl(n,Dc,t):t.push(Dc(n.g)),!0)}var Xe=mn((function(n,t,e){return n.h===5&&(gn(t,e,Dc(n.g)),!0)}),Dg,il),Iw=_o(kg,(function(n,t,e){if((t=go(Ei,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Qn(i,s,5),i=i.g,hd(r),Rd(i))}}),il),Bd=_o(kg,(function(n,t,e){if((t=go(Ei,t))!=null&&t.length){Qn(n,e,2),po(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,hd(t[i]),Rd(e)}}),il),Uw=mn((function(n,t,e){return n.h===5&&(gn(t,e,(n=Dc(n.g))===0?void 0:n),!0)}),Dg,il),ys=mn((function(n,t,e){return n.h!==0?n=!1:(gn(t,e,bd(n.g,K0)),n=!0),n}),Lg,Mg),hh=mn((function(n,t,e){return n.h!==0?t=!1:(gn(t,e,(n=bd(n.g,K0))===Dw?void 0:n),t=!0),t}),Lg,Mg),Nw=mn((function(n,t,e){return n.h!==0?n=!1:(gn(t,e,bd(n.g,rw)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(ow(64,i));if(fa(i)){if(s==="string")return s=Zr(Number(i)),Js(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||($c(i),i=ea(Pe,We))),i;if(s==="number")return(i=Zr(i))>=0&&Js(i)||(Kr(i),i=$0(Pe,We)),i}})(t),t!=null&&(typeof t=="string"&&Wp(t),t!=null))switch(Qn(n,e,0),typeof t){case"number":n=n.g,Kr(t),Nr(n,Pe,We);break;case"bigint":e=BigInt.asUintN(64,t),e=new Su(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Nr(n.g,e.h,e.g);break;default:e=Wp(t),Nr(n.g,e.h,e.g)}}),Tw),je=mn((function(n,t,e){return n.h===0&&(gn(t,e,xs(n.g)),!0)}),Ig,Id),ga=_o((function(n,t,e){return(n.h===0||n.h===2)&&(t=fo(t,0|t[Ct],e),n.h==2?tl(n,xs,t):t.push(xs(n.g)),!0)}),(function(n,t,e){if((t=go(co,t))!=null&&t.length){e=Pd(n,e);for(let i=0;i<t.length;i++)el(n.g,t[i]);Cd(n,e)}}),Id),Dr=mn((function(n,t,e){return n.h===0&&(gn(t,e,(n=xs(n.g))===0?void 0:n),!0)}),Ig,Id),Le=mn((function(n,t,e){return n.h===0&&(gn(t,e,Td(n.g)),!0)}),Ug,yg),Xs=mn((function(n,t,e){return n.h===0&&(gn(t,e,(n=Td(n.g))===!1?void 0:n),!0)}),Ug,yg),un=_o((function(n,t,e){return n.h===2&&(n=Ad(n),fo(t,0|t[Ct],e).push(n),!0)}),(function(n,t,e){if((t=go(an,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&nl(i,s,O0(r))}}),Ld),ds=mn((function(n,t,e){return n.h===2&&(gn(t,e,(n=Ad(n))===""?void 0:n),!0)}),Ng,Ld),ve=mn((function(n,t,e){return n.h===2&&(gn(t,e,Ad(n)),!0)}),Ng,Ld),rn=(function(n,t,e=Dd){return new mo(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Hs(void 0,i),fo(t,0|t[Ct],e).push(i),ma(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Fg(n,t[r],e,i,s);1&(n=0|t[Ct])||tn(t,1|n)}})),be=sl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Ct];return hg(t,o,r,e,ao(o)),ma(n,t=Sd(t,i,e),s),!0}),Fg),zg=mn((function(n,t,e){return n.h===2&&(gn(t,e,xg(n)),!0)}),Og,Sg),Fw=_o((function(n,t,e){return(n.h===0||n.h===2)&&(t=fo(t,0|t[Ct],e),n.h==2?tl(n,Ai,t):t.push(Ai(n.g)),!0)}),(function(n,t,e){if((t=go(J0,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Qn(i,s,0),po(i.g,r))}}),Ud),Ow=mn((function(n,t,e){return n.h===0&&(gn(t,e,(n=Ai(n.g))===0?void 0:n),!0)}),Bg,Ud),fn=mn((function(n,t,e){return n.h===0&&(gn(t,e,xs(n.g)),!0)}),(function(n,t,e){(t=co(t))!=null&&(t=parseInt(t,10),Qn(n,e,0),el(n.g,t))}),wg);class Bw{constructor(t,e){var i=zn;this.g=t,this.h=e,this.m=ae,this.j=kt,this.defaultValue=void 0,this.l=i.Oa!=null?j0:void 0}register(){qc(this)}}function Li(n,t){return new Bw(n,t)}function Ms(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=gg(e,void 0,void 0,r);try{const o=new n,a=o.v;Od(t)(a,e);var s=o}finally{_g(e)}}return s}}function ll(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Cg(this.v,t,sr(rl,al,cl,n)),Jr(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var jp=class extends Dt{constructor(n){super(n)}},$p=[0,ds,mn((function(n,t,e){return n.h===2&&(gn(t,e,(n=xg(n))===Ks()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Dt){const i=t.Ra;return void(i?(t=i(t),t!=null&&nl(n,e,Ed(t,!0).buffer)):Yr(xu,3))}if(Array.isArray(t))return void Yr(xu,3)}Og(n,t,e)}),Sg)];let uh,Kp=globalThis.trustedTypes;function Zp(n){var t;return uh===void 0&&(uh=(function(){let e=null;if(!Kp)return e;try{const i=s=>s;e=Kp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=uh)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Qa(n,...t){if(t.length===0)return Zp(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return Zp(e)}var Hg=[0,je,fn,Le,-1,ga,fn,-1,Le],kw=class extends Dt{constructor(n){super(n)}},Gg=[0,Le,ve,Le,fn,-1,_o((function(n,t,e){return(n.h===0||n.h===2)&&(t=fo(t,0|t[Ct],e),n.h==2?tl(n,Sw,t):t.push(xs(n.g)),!0)}),(function(n,t,e){if((t=go(co,t))!=null&&t.length){e=Pd(n,e);for(let i=0;i<t.length;i++)el(n.g,t[i]);Cd(n,e)}}),wg),ve,-1,[0,Le,-1],fn,Le,-1],Vg=[0,3,Le,-1,2,[0,[2],je,be,[0,mn((function(n,t,e){return n.h===0&&(gn(t,e,Ai(n.g)),!0)}),Bg,Ud)]],[0,fn,Le,fn,Le,fn,Le,ve,-1],[0,[3,4],ve,-1,be,[0,je],be,[0,fn]],[0]],Wg=[0,ve,-2],Jp=class extends Dt{constructor(n){super(n)}},Xg=[0],qg=[0,je,Le,1,Le,-4],zn=class extends Dt{constructor(n){super(n,2)}},Ze={};Ze[336783863]=[0,ve,Le,-1,je,[0,[1,2,3,4,5,6,7,8,9],be,Xg,be,Gg,be,Wg,be,qg,be,Hg,be,[0,ve,-2],be,[0,ve,fn],be,Vg,be,[0,fn,-1,Le]],[0,ve],Le,[0,[1,3],[2,4],be,[0,ga],-1,be,[0,un],-1,rn,[0,ve,-1]],ve];var Qp=[0,hh,-1,Xs,-3,hh,ga,ds,Dr,hh,-1,Xs,Dr,Xs,-2,ds];function Re(n,t){Qc(n,3,t)}function ee(n,t){Qc(n,4,t)}var An=class extends Dt{constructor(n){super(n,500)}o(n){return kt(this,0,7,n)}},zo=[-1,{}],tm=[0,ve,1,zo],em=[0,ve,un,zo];function ti(n,t){wd(n,1,An,t)}function Ie(n,t){Qc(n,10,t)}function ce(n,t){Qc(n,15,t)}var Hn=class extends Dt{constructor(n){super(n,500)}o(n){return kt(this,0,1001,n)}},Yg=[-500,rn,[-500,ds,-1,un,-3,[-2,Ze,Le],rn,$p,Dr,-1,tm,em,rn,[0,ds,Xs],ds,Qp,Dr,un,987,un],4,rn,[-500,ve,-1,[-1,{}],998,ve],rn,[-500,ve,un,-1,[-2,{},Le],997,un,-1],Dr,rn,[-500,ve,un,zo,998,un],un,Dr,tm,em,rn,[0,ds,-1,zo],un,-2,Qp,ds,-1,Xs,[0,Xs,Ow],978,zo,rn,$p];Hn.prototype.g=ll(Yg);var zw=Ms(Hn,Yg),Hw=class extends Dt{constructor(n){super(n)}},jg=class extends Dt{constructor(n){super(n)}g(){return Ki(this,Hw,1)}},$g=[0,rn,[0,je,Xe,ve,-1]],hl=Ms(jg,$g),Gw=class extends Dt{constructor(n){super(n)}},Vw=class extends Dt{constructor(n){super(n)}},dh=class extends Dt{constructor(n){super(n)}l(){return ae(this,Gw,2)}g(){return Ki(this,Vw,5)}},Kg=Ms(class extends Dt{constructor(n){super(n)}},[0,un,ga,Bd,[0,fn,[0,je,-3],[0,Xe,-3],[0,je,-1,[0,rn,[0,je,-2]]],rn,[0,Xe,-1,ve,Xe]],ve,-1,ys,rn,[0,je,Xe],un,ys]),Zg=class extends Dt{constructor(n){super(n)}},Fr=Ms(class extends Dt{constructor(n){super(n)}},[0,rn,[0,Xe,-4]]),Jg=class extends Dt{constructor(n){super(n)}},_a=Ms(class extends Dt{constructor(n){super(n)}},[0,rn,[0,Xe,-4]]),Ww=class extends Dt{constructor(n){super(n)}},Xw=[0,je,-1,Bd,fn],Qg=class extends Dt{constructor(n){super(n)}};Qg.prototype.g=ll([0,Xe,-4,ys]);var qw=class extends Dt{constructor(n){super(n)}},Yw=Ms(class extends Dt{constructor(n){super(n)}},[0,rn,[0,1,je,ve,$g],ys]),nm=class extends Dt{constructor(n){super(n)}},jw=class extends Dt{constructor(n){super(n)}na(){const n=De(this,1,void 0,void 0,cg);return n??Ks()}},$w=class extends Dt{constructor(n){super(n)}},t1=[1,2],Kw=Ms(class extends Dt{constructor(n){super(n)}},[0,rn,[0,t1,be,[0,Bd],be,[0,zg],je,ve],ys]),kd=class extends Dt{constructor(n){super(n)}},e1=[0,ve,je,Xe,un,-1],im=class extends Dt{constructor(n){super(n)}},Zw=[0,Le,-1],sm=class extends Dt{constructor(n){super(n)}},vc=[1,2,3,4,5,6],Uc=class extends Dt{constructor(n){super(n)}g(){return De(this,1,void 0,void 0,cg)!=null}l(){return an(De(this,2))!=null}},Be=class extends Dt{constructor(n){super(n)}g(){return Z0(De(this,2))??!1}},n1=[0,zg,ve,[0,je,ys,-1],[0,Nw,ys]],qe=[0,n1,Le,[0,vc,be,qg,be,Gg,be,Hg,be,Xg,be,Wg,be,Vg],fn],ul=class extends Dt{constructor(n){super(n)}},zd=[0,qe,Xe,-1,je],Jw=Li(502141897,ul);Ze[502141897]=zd;var Qw=Ms(class extends Dt{constructor(n){super(n)}},[0,[0,fn,-1,Iw,Fw],Xw]),i1=class extends Dt{constructor(n){super(n)}},s1=class extends Dt{constructor(n){super(n)}},bu=[0,qe,Xe,[0,qe],Le],tE=Li(508968150,s1);Ze[508968150]=[0,qe,zd,bu,Xe,[0,[0,n1]]],Ze[508968149]=bu;var Ar=class extends Dt{constructor(n){super(n)}l(){return ae(this,kd,2)}g(){_e(this,2)}},r1=[0,qe,e1];Ze[478825465]=r1;var eE=class extends Dt{constructor(n){super(n)}},o1=class extends Dt{constructor(n){super(n)}},Hd=class extends Dt{constructor(n){super(n)}},Gd=class extends Dt{constructor(n){super(n)}},a1=class extends Dt{constructor(n){super(n)}},rm=[0,qe,[0,qe],r1,-1],c1=[0,qe,Xe,je],Vd=[0,qe,Xe],l1=[0,qe,c1,Vd,Xe],nE=Li(479097054,a1);Ze[479097054]=[0,qe,l1,rm],Ze[463370452]=rm,Ze[464864288]=c1;var iE=Li(462713202,Gd);Ze[462713202]=l1,Ze[474472470]=Vd;var sE=class extends Dt{constructor(n){super(n)}},h1=class extends Dt{constructor(n){super(n)}},u1=class extends Dt{constructor(n){super(n)}},d1=class extends Dt{constructor(n){super(n)}},Wd=[0,qe,Xe,-1,je],Tu=[0,qe,Xe,Le];d1.prototype.g=ll([0,qe,Vd,[0,qe],zd,bu,Wd,Tu]);var f1=class extends Dt{constructor(n){super(n)}},rE=Li(456383383,f1);Ze[456383383]=[0,qe,e1];var p1=class extends Dt{constructor(n){super(n)}},oE=Li(476348187,p1);Ze[476348187]=[0,qe,Zw];var m1=class extends Dt{constructor(n){super(n)}},om=class extends Dt{constructor(n){super(n)}},g1=[0,fn,-1],aE=Li(458105876,class extends Dt{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Ct];return n=On(this,e),t=(function(i,s,r,o){var a=om;!o&&ho(i)&&(r=0|(s=i.v)[Ct]);var c=$i(s,2);if(i=!1,c==null){if(o)return zp();c=[]}else if(c.constructor===ji){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Ct])):c=[];if(o){if(!c.length)return zp();i||(i=!0,ua(c))}else i&&(i=!1,ta(c),c=lg(c));return!i&&32&r&&ha(c,32),r=Ke(s,r,2,o=new ji(c,a,lw,void 0)),i||ir(s,r),o})(this,t,e,n),!n&&om&&(t.ra=!0),t}});Ze[458105876]=[0,g1,Lw,[!0,ys,[0,ve,-1,un]],[0,ga,Le,fn]];var Xd=class extends Dt{constructor(n){super(n)}},_1=Li(458105758,Xd);Ze[458105758]=[0,qe,ve,g1];var fh=class extends Dt{constructor(n){super(n)}},am=[0,Uw,-1,Xs],cE=class extends Dt{constructor(n){super(n)}},v1=class extends Dt{constructor(n){super(n)}},Au=[1,2];v1.prototype.g=ll([0,Au,be,am,be,[0,rn,am]]);var x1=class extends Dt{constructor(n){super(n)}},lE=Li(443442058,x1);Ze[443442058]=[0,qe,ve,je,Xe,un,-1,Le,Xe],Ze[514774813]=Wd;var y1=class extends Dt{constructor(n){super(n)}},hE=Li(516587230,y1);function Ru(n,t){return t=t?t.clone():new kd,n.displayNamesLocale!==void 0?_e(t,1,pa(n.displayNamesLocale)):n.displayNamesLocale===void 0&&_e(t,1),n.maxResults!==void 0?Zi(t,2,n.maxResults):"maxResults"in n&&_e(t,2),n.scoreThreshold!==void 0?Nt(t,3,n.scoreThreshold):"scoreThreshold"in n&&_e(t,3),n.categoryAllowlist!==void 0?Cc(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&_e(t,4),n.categoryDenylist!==void 0?Cc(t,5,n.categoryDenylist):"categoryDenylist"in n&&_e(t,5),t}function M1(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function qd(n,t=-1,e=""){return{categories:n.map((i=>({index:Kn(i,1)??0??-1,score:ze(i,2)??0,categoryName:an(De(i,3))??""??"",displayName:an(De(i,4))??""??""}))),headIndex:t,headName:e}}function uE(n){const t={classifications:Ki(n,qw,1).map((e=>qd(ae(e,jg,4)?.g()??[],Kn(e,2)??0,an(De(e,3))??"")))};return(function(e){return e==null?e:typeof e=="bigint"?(yu(e)?e=Number(e):(e=da(64,e),e=yu(e)?Number(e):String(e)),e):fa(e)?typeof e=="number"?fd(e):tg(e):void 0})(De(n,2,void 0,void 0,Rc))!=null&&(t.timestampMs=M1(De(n,2,void 0,void 0,Rc)??og)),t}function S1(n){var t=zs(n,3,Ei,ks()),e=zs(n,2,co,ks()),i=zs(n,1,an,ks()),s=zs(n,9,an,ks());const r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:e[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=ae(n,dh,4)?.l())&&(r.boundingBox={originX:Kn(t,1,os)??0,originY:Kn(t,2,os)??0,width:Kn(t,3,os)??0,height:Kn(t,4,os)??0,angle:0}),ae(n,dh,4)?.g().length)for(const o of ae(n,dh,4).g())r.keypoints.push({x:De(o,1,void 0,os,Ei)??0,y:De(o,2,void 0,os,Ei)??0,score:De(o,4,void 0,os,Ei)??0,label:an(De(o,3,void 0,os))??""});return r}function dl(n){const t=[];for(const e of Ki(n,Jg,1))t.push({x:ze(e,1)??0,y:ze(e,2)??0,z:ze(e,3)??0,visibility:ze(e,4)??0});return t}function Ho(n){const t=[];for(const e of Ki(n,Zg,1))t.push({x:ze(e,1)??0,y:ze(e,2)??0,z:ze(e,3)??0,visibility:ze(e,4)??0});return t}function cm(n){return Array.from(n,(t=>t>127?t-256:t))}function lm(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let tc;Ze[516587230]=[0,qe,Wd,Tu,Xe],Ze[518928384]=Tu;const dE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function w1(n){if(n)return!0;if(tc===void 0)try{await WebAssembly.instantiate(dE),tc=!0}catch{tc=!1}return tc}async function ec(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await w1(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var Fs=class{};function E1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function hm(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function b1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function It(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function um(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=b1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function dm(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function vi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function as(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}Fs.forVisionTasks=function(n,t=!1){return ec("vision",n??Qa``,t)},Fs.forTextTasks=function(n,t=!1){return ec("text",n??Qa``,t)},Fs.forGenAiTasks=function(n,t=!1){return ec("genai",n??Qa``,t)},Fs.forAudioTasks=function(n,t=!1){return ec("audio",n??Qa``,t)},Fs.isSimdSupported=function(n=!1){return w1(n)};async function fE(n,t,e,i){return n=await(async(s,r,o,a,c)=>{if(r&&await hm(r),!self.ModuleFactory||o&&(await hm(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function ph(n,t){const e=ae(n.baseOptions,Uc,1)||new Uc;typeof t=="string"?(_e(e,2,pa(t)),_e(e,1)):t instanceof Uint8Array&&(_e(e,1,ld(t,!1)),_e(e,2)),kt(n.baseOptions,0,1,e)}function fm(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function bt(n,t){n.C=Math.max(n.C,t)}function fl(n,t){n.B=new An,Bn(n.B,2,"PassThroughCalculator"),Re(n.B,"free_memory"),ee(n.B,"free_memory_unused_out"),Ie(t,"free_memory"),ti(t,n.B)}function Qr(n,t){Re(n.B,t),ee(n.B,t+"_unused_out")}function pl(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var Pu=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){const e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ae(this.baseOptions,Uc,1)?.g()||ae(this.baseOptions,Uc,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ae(i.baseOptions,sm,3);if(!r){var o=r=new sm,a=new Jp;ko(o,4,vc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new kw,ko(s,2,vc,o)):(s=r,o=new Jp,ko(s,4,vc,o))),kt(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),ph(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)ph(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){const s=[];for(var r=0;;){const{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const o of s)i.set(o,r),r+=o.length;return i})(e.modelAssetBuffer).then((i=>{ph(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=zw(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,fm(this)}finishProcessing(){this.g.finishProcessing(),fm(this)}close(){this.B=void 0,this.g.closeGraph()}};function _s(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Pu.prototype.close=Pu.prototype.close;class pE{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function pm(n,t,e){const i=n.g;if(e=_s(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function mm(n,t){const e=n.g,i=_s(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=_s(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=_s(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new pE(e,i,s,r)}function Yd(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function mE(n,t,e,i){return Yd(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=mm(n,!0)),e=n.u):(n.A||(n.A=mm(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function T1(n,t,e){return Yd(n,t),n=_s(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function A1(n,t,e){Yd(n,t),n.B||(n.B=_s(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function gE(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var R1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=_s(n.createProgram(),"Failed to create WebGL program"),this.X=pm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=pm(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Hi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Cu(n){var t=Hi(n,1);if(!t){if(t=Hi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=to(n);var e=jd(n);if(A1(e,i,P1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function P1(n){let t=Hi(n,2);if(!t){const e=to(n);t=D1(n);const i=Cu(n),s=C1(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Du(n)}return t}function to(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=_s(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function C1(n){if(n=to(n),!nc)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))nc=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");nc=n.R16F}return nc}function jd(n){return n.l||(n.l=new R1),n.l}function D1(n){const t=to(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Hi(n,2);return e||(e=T1(jd(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Du(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var nc,nn=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--gm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Hi(this,0)}ka(){return!!Hi(this,1)}R(){return!!Hi(this,2)}ja(){return(t=Hi(n=this,0))||(t=Cu(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Cu(this)}N(){return P1(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=to(this),s=jd(this);i.activeTexture(i.TEXTURE1),e=T1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=C1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),A1(s,i,e),mE(s,i,!1,(()=>{D1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Du(this)})),gE(s),Du(this)}}n.push(e)}return new nn(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&to(this).deleteTexture(Hi(this,2)),gm=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.N,nn.prototype.getAsFloat32Array=nn.prototype.ia,nn.prototype.getAsUint8Array=nn.prototype.ja,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasFloat32Array=nn.prototype.ka,nn.prototype.hasUint8Array=nn.prototype.Fa;var gm=250;function fi(...n){return n.map((([t,e])=>({start:t,end:e})))}const _E=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((_m=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:E1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),It(this,i||"input_audio",(r=>{It(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){vi(this,"__graph_config__",(t=>{n(t)})),It(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),It(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){It(this,t,(i=>{const[s,r]=um(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){It(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){It(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){It(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){It(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){It(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){It(this,t,(i=>{It(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){It(this,t,(i=>{dm(this,Object.keys(n),(s=>{dm(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){It(this,e,(s=>{It(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){It(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){It(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){It(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){It(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){It(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){It(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){It(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)It(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){It(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){It(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){It(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){It(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){It(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){It(this,t,(e=>{It(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){It(this,e,(i=>{It(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){It(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){It(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){It(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){It(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){It(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){It(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)It(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){vi(this,n,t),It(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){as(this,n,t),It(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){vi(this,n,t),It(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){as(this,n,t),It(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){vi(this,n,t),It(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){as(this,n,t),It(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){vi(this,n,t),It(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){as(this,n,t),It(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){vi(this,n,t),It(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){as(this,n,t),It(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){vi(this,n,t),It(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){as(this,n,t),It(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){vi(this,n,t),It(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){as(this,n,t),It(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),vi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),It(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends _m{get ga(){return this.i}pa(n,t,e){It(this,t,(i=>{const[s,r]=um(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){vi(this,n,t),It(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){as(this,n,t),It(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var _m,pi=class extends _E{};async function ie(n,t,e){return(async function(i,s,r,o){return fE(i,s,r,o)})(n,e.canvas??(E1()?void 0:document.createElement("canvas")),t,e)}function L1(n,t,e,i){if(n.U){const r=new Qg;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Nt(r,1,(s.left+s.right)/2),Nt(r,2,(s.top+s.bottom)/2),Nt(r,4,s.right-s.left),Nt(r,3,s.bottom-s.top)}else Nt(r,1,.5),Nt(r,2,.5),Nt(r,4,1),Nt(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Nt(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){const[o,a]=b1(t);e=ze(r,3)*a/o,s=ze(r,4)*o/a,Nt(r,4,e),Nt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function mi(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");L1(n,t,e,n.C+1)}function Ii(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");L1(n,t,e,i)}function eo(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new nn([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var kn=class extends Pu{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new R1}l(n,t=!0){if("runningMode"in n&&_e(this.baseOptions,2,na(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};kn.prototype.close=kn.prototype.close;var Xn=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},kt(n=this.h=new ul,0,1,t=new Be),Nt(this.h,2,.5),Nt(this.h,3,.3)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Nt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Nt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},mi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ii(this,n,e,t),this.j}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect_in"),ce(n,"detections");const t=new zn;Di(t,Jw,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect_in"),ee(e,"DETECTIONS:detections"),e.o(t),ti(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Kg(r),this.j.detections.push(S1(i));bt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Xn.prototype.detectForVideo=Xn.prototype.G,Xn.prototype.detect=Xn.prototype.F,Xn.prototype.setOptions=Xn.prototype.o,Xn.createFromModelPath=async function(n,t){return ie(Xn,n,{baseOptions:{modelAssetPath:t}})},Xn.createFromModelBuffer=function(n,t){return ie(Xn,n,{baseOptions:{modelAssetBuffer:t}})},Xn.createFromOptions=function(n,t){return ie(Xn,n,t)};var $d=fi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Kd=fi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Zd=fi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),I1=fi([474,475],[475,476],[476,477],[477,474]),Jd=fi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Qd=fi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),U1=fi([469,470],[470,471],[471,472],[472,469]),tf=fi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),N1=[...$d,...Kd,...Zd,...Jd,...Qd,...tf],F1=fi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function vm(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Fe=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,kt(n=this.h=new s1,0,1,t=new Be),this.A=new i1,kt(this.h,0,3,this.A),this.u=new ul,kt(this.h,0,2,this.u),Zi(this.u,4,1),Nt(this.u,2,.5),Nt(this.A,2,.5),Nt(this.h,4,.5)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return"numFaces"in n&&Zi(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Nt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Nt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return vm(this),mi(this,n,t),this.j}G(n,t,e){return vm(this),Ii(this,n,e,t),this.j}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect"),ce(n,"face_landmarks");const t=new zn;Di(t,tE,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect"),ee(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),ti(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=_a(r),this.j.faceLandmarks.push(dl(i));bt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{bt(this,i)})),this.outputFaceBlendshapes&&(ce(n,"blendshapes"),ee(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=hl(r),this.j.faceBlendshapes.push(qd(i.g()??[]));bt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{bt(this,i)}))),this.outputFacialTransformationMatrixes&&(ce(n,"face_geometry"),ee(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=ae(i=Qw(r),Ww,2))&&this.j.facialTransformationMatrixes.push({rows:Kn(i,1)??0??0,columns:Kn(i,2)??0??0,data:zs(i,3,Ei,ks()).slice()??[]});bt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{bt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Fe.prototype.detectForVideo=Fe.prototype.G,Fe.prototype.detect=Fe.prototype.F,Fe.prototype.setOptions=Fe.prototype.o,Fe.createFromModelPath=function(n,t){return ie(Fe,n,{baseOptions:{modelAssetPath:t}})},Fe.createFromModelBuffer=function(n,t){return ie(Fe,n,{baseOptions:{modelAssetBuffer:t}})},Fe.createFromOptions=function(n,t){return ie(Fe,n,t)},Fe.FACE_LANDMARKS_LIPS=$d,Fe.FACE_LANDMARKS_LEFT_EYE=Kd,Fe.FACE_LANDMARKS_LEFT_EYEBROW=Zd,Fe.FACE_LANDMARKS_LEFT_IRIS=I1,Fe.FACE_LANDMARKS_RIGHT_EYE=Jd,Fe.FACE_LANDMARKS_RIGHT_EYEBROW=Qd,Fe.FACE_LANDMARKS_RIGHT_IRIS=U1,Fe.FACE_LANDMARKS_FACE_OVAL=tf,Fe.FACE_LANDMARKS_CONTOURS=N1,Fe.FACE_LANDMARKS_TESSELATION=F1;var ef=fi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function xm(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function ym(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function Mm(n,t=!0){const e=[];for(const s of n){var i=hl(s);n=[];for(const r of i.g())i=t&&Kn(r,1)!=null?Kn(r,1)??0:-1,n.push({score:ze(r,2)??0,index:i,categoryName:an(De(r,3))??""??"",displayName:an(De(r,4))??""??""});e.push(n)}return e}var En=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],kt(n=this.j=new a1,0,1,t=new Be),this.u=new Gd,kt(this.j,0,2,this.u),this.D=new Hd,kt(this.u,0,3,this.D),this.A=new o1,kt(this.u,0,2,this.A),this.h=new eE,kt(this.j,0,3,this.h),Nt(this.A,2,.5),Nt(this.u,4,.5),Nt(this.D,2,.5)}get baseOptions(){return ae(this.j,Be,1)}set baseOptions(n){kt(this.j,0,1,n)}o(n){if(Zi(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Nt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Nt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Ar,e=t,i=Ru(n.cannedGesturesClassifierOptions,ae(this.h,Ar,3)?.l());kt(e,0,2,i),kt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&ae(this.h,Ar,3)?.g();return n.customGesturesClassifierOptions?(kt(e=t=new Ar,0,2,i=Ru(n.customGesturesClassifierOptions,ae(this.h,Ar,4)?.l())),kt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&ae(this.h,Ar,4)?.g(),this.l(n)}Ha(n,t){return xm(this),mi(this,n,t),ym(this)}Ia(n,t,e){return xm(this),Ii(this,n,e,t),ym(this)}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect"),ce(n,"hand_gestures"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");const t=new zn;Di(t,nE,this.j);const e=new An;Bn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect"),ee(e,"HAND_GESTURES:hand_gestures"),ee(e,"LANDMARKS:hand_landmarks"),ee(e,"WORLD_LANDMARKS:world_hand_landmarks"),ee(e,"HANDEDNESS:handedness"),e.o(t),ti(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=_a(r);const o=[];for(const a of Ki(i,Jg,1))o.push({x:ze(a,1)??0,y:ze(a,2)??0,z:ze(a,3)??0,visibility:ze(a,4)??0});this.landmarks.push(o)}bt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Fr(r);const o=[];for(const a of Ki(i,Zg,1))o.push({x:ze(a,1)??0,y:ze(a,2)??0,z:ze(a,3)??0,visibility:ze(a,4)??0});this.worldLandmarks.push(o)}bt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Mm(i,!1)),bt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Mm(i)),bt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function Sm(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}En.prototype.recognizeForVideo=En.prototype.Ia,En.prototype.recognize=En.prototype.Ha,En.prototype.setOptions=En.prototype.o,En.createFromModelPath=function(n,t){return ie(En,n,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(n,t){return ie(En,n,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(n,t){return ie(En,n,t)},En.HAND_CONNECTIONS=ef;var bn=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],kt(n=this.h=new Gd,0,1,t=new Be),this.u=new Hd,kt(this.h,0,3,this.u),this.j=new o1,kt(this.h,0,2,this.j),Zi(this.j,3,1),Nt(this.j,2,.5),Nt(this.u,2,.5),Nt(this.h,4,.5)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return"numHands"in n&&Zi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Nt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Nt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],mi(this,n,t),Sm(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ii(this,n,e,t),Sm(this)}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");const t=new zn;Di(t,iE,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect"),ee(e,"LANDMARKS:hand_landmarks"),ee(e,"WORLD_LANDMARKS:world_hand_landmarks"),ee(e,"HANDEDNESS:handedness"),e.o(t),ti(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=_a(r),this.landmarks.push(dl(i));bt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Fr(r),this.worldLandmarks.push(Ho(i));bt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const c of i){i=hl(c);const l=[];for(const h of i.g())l.push({score:ze(h,2)??0,index:Kn(h,1)??0??-1,categoryName:an(De(h,3))??""??"",displayName:an(De(h,4))??""??""});a.push(l)}o.call(r,...a),bt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};bn.prototype.detectForVideo=bn.prototype.G,bn.prototype.detect=bn.prototype.F,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(n,t){return ie(bn,n,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(n,t){return ie(bn,n,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(n,t){return ie(bn,n,t)},bn.HAND_CONNECTIONS=ef;var O1=fi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function wm(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Em(n){try{if(!n.D)return n.h;n.D(n.h)}finally{pl(n)}}function ic(n,t){n=_a(n),t.push(dl(n))}var Ee=class extends kn{constructor(n,t){super(new pi(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,kt(n=this.j=new d1,0,1,t=new Be),this.I=new Hd,kt(this.j,0,2,this.I),this.W=new sE,kt(this.j,0,3,this.W),this.u=new ul,kt(this.j,0,4,this.u),this.O=new i1,kt(this.j,0,5,this.O),this.A=new h1,kt(this.j,0,6,this.A),this.M=new u1,kt(this.j,0,7,this.M),Nt(this.u,2,.5),Nt(this.u,3,.3),Nt(this.O,2,.5),Nt(this.A,2,.5),Nt(this.A,3,.3),Nt(this.M,2,.5),Nt(this.I,2,.5)}get baseOptions(){return ae(this.j,Be,1)}set baseOptions(n){kt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Nt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Nt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Nt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Nt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Nt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Nt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Nt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,wm(this),mi(this,n,i),Em(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,wm(this),Ii(this,n,s,t),Em(this)}m(){var n=new Hn;Ie(n,"input_frames_image"),ce(n,"pose_landmarks"),ce(n,"pose_world_landmarks"),ce(n,"face_landmarks"),ce(n,"left_hand_landmarks"),ce(n,"left_hand_world_landmarks"),ce(n,"right_hand_landmarks"),ce(n,"right_hand_world_landmarks");const t=new zn,e=new jp;Bn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))_e(s,2,Jc(r,0,ia));else{if(!(typeof r=="string"||r instanceof Ti||ad(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");hs(s,2,ld(r,!1),Ks())}})(e,this.j.g());const i=new An;Bn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),wd(i,8,jp,e),Re(i,"IMAGE:input_frames_image"),ee(i,"POSE_LANDMARKS:pose_landmarks"),ee(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ee(i,"FACE_LANDMARKS:face_landmarks"),ee(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ee(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ee(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ee(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),ti(n,i),fl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{ic(s,this.h.poseLandmarks),bt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{bt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Fr(s),o.push(Ho(s)),bt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{bt(this,s)})),this.outputPoseSegmentationMasks&&(ee(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Qr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[eo(this,s,!0,!this.D)],bt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],bt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{ic(s,this.h.faceLandmarks),bt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{bt(this,s)})),this.outputFaceBlendshapes&&(ce(n,"extra_blendshapes"),ee(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=hl(s),o.push(qd(s.g()??[]))),bt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{bt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{ic(s,this.h.leftHandLandmarks),bt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{bt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Fr(s),o.push(Ho(s)),bt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{bt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{ic(s,this.h.rightHandLandmarks),bt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{bt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Fr(s),o.push(Ho(s)),bt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{bt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(n,t){return ie(Ee,n,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(n,t){return ie(Ee,n,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(n,t){return ie(Ee,n,t)},Ee.HAND_CONNECTIONS=ef,Ee.POSE_CONNECTIONS=O1,Ee.FACE_LANDMARKS_LIPS=$d,Ee.FACE_LANDMARKS_LEFT_EYE=Kd,Ee.FACE_LANDMARKS_LEFT_EYEBROW=Zd,Ee.FACE_LANDMARKS_LEFT_IRIS=I1,Ee.FACE_LANDMARKS_RIGHT_EYE=Jd,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=Qd,Ee.FACE_LANDMARKS_RIGHT_IRIS=U1,Ee.FACE_LANDMARKS_FACE_OVAL=tf,Ee.FACE_LANDMARKS_CONTOURS=N1,Ee.FACE_LANDMARKS_TESSELATION=F1;var qn=class extends kn{constructor(n,t){super(new pi(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},kt(n=this.h=new f1,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return kt(this.h,0,2,Ru(n,ae(this.h,kd,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},mi(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Ii(this,n,e,t),this.j}m(){var n=new Hn;Ie(n,"input_image"),Ie(n,"norm_rect"),ce(n,"classifications");const t=new zn;Di(t,rE,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Re(e,"IMAGE:input_image"),Re(e,"NORM_RECT:norm_rect"),ee(e,"CLASSIFICATIONS:classifications"),e.o(t),ti(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=uE(Yw(i)),bt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};qn.prototype.classifyForVideo=qn.prototype.ta,qn.prototype.classify=qn.prototype.sa,qn.prototype.setOptions=qn.prototype.o,qn.createFromModelPath=function(n,t){return ie(qn,n,{baseOptions:{modelAssetPath:t}})},qn.createFromModelBuffer=function(n,t){return ie(qn,n,{baseOptions:{modelAssetBuffer:t}})},qn.createFromOptions=function(n,t){return ie(qn,n,t)};var Dn=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect",!0),this.h=new p1,this.embeddings={embeddings:[]},kt(n=this.h,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){var t=this.h,e=ae(this.h,im,2);return e=e?e.clone():new im,n.l2Normalize!==void 0?_e(e,1,na(n.l2Normalize)):"l2Normalize"in n&&_e(e,1),n.quantize!==void 0?_e(e,2,na(n.quantize)):"quantize"in n&&_e(e,2),kt(t,0,2,e),this.l(n)}za(n,t){return mi(this,n,t),this.embeddings}Aa(n,t,e){return Ii(this,n,e,t),this.embeddings}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect"),ce(n,"embeddings_out");const t=new zn;Di(t,oE,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect"),ee(e,"EMBEDDINGS:embeddings_out"),e.o(t),ti(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Kw(i),this.embeddings=(function(r){return{embeddings:Ki(r,$w,1).map((o=>{const a={headIndex:Kn(o,3)??0??-1,headName:an(De(o,4))??""??""};var c=o.v;return ug(c,0|c[Ct],nm,lh(o,1))!==void 0?(o=zs(o=ae(o,nm,lh(o,1),void 0),1,Ei,ks()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=ae(o,jw,lh(o,2),void 0)?.na()?.h()??c),a})),timestampMs:M1(De(r,2,void 0,void 0,Rc)??og)}})(i),bt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Dn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=lm(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=lm(cm(n.quantizedEmbedding),cm(t.quantizedEmbedding))}return n},Dn.prototype.embedForVideo=Dn.prototype.Aa,Dn.prototype.embed=Dn.prototype.za,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(n,t){return ie(Dn,n,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(n,t){return ie(Dn,n,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(n,t){return ie(Dn,n,t)};var Lu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function vE(n){const t=(function(e){return Ki(e,An,1)})(n.ca()).filter((e=>(an(De(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ae(t[0],zn,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=an(De(e,1))??""}))}function bm(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function Tm(n){try{const t=new Lu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{pl(n)}}Lu.prototype.close=Lu.prototype.close;var wn=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Xd,this.A=new m1,kt(this.h,0,3,this.A),kt(n=this.h,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?_e(this.h,2,pa(n.displayNamesLocale)):"displayNamesLocale"in n&&_e(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){vE(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,bm(this),mi(this,n,i),Tm(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,bm(this),Ii(this,n,s,t),Tm(this)}Da(){return this.u}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect");const t=new zn;Di(t,_1,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect"),e.o(t),ti(n,e),fl(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),ee(e,"CONFIDENCE_MASKS:confidence_masks"),Qr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>eo(this,r,!0,!this.j))),bt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],bt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),ee(e,"CATEGORY_MASK:category_mask"),Qr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=eo(this,i,!1,!this.j),bt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,bt(this,i)}))),ce(n,"quality_scores"),ee(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,bt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};wn.prototype.getLabels=wn.prototype.Da,wn.prototype.segmentForVideo=wn.prototype.La,wn.prototype.segment=wn.prototype.segment,wn.prototype.setOptions=wn.prototype.o,wn.createFromModelPath=function(n,t){return ie(wn,n,{baseOptions:{modelAssetPath:t}})},wn.createFromModelBuffer=function(n,t){return ie(wn,n,{baseOptions:{modelAssetBuffer:t}})},wn.createFromOptions=function(n,t){return ie(wn,n,t)};var Iu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Iu.prototype.close=Iu.prototype.close;var xi=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Xd,this.u=new m1,kt(this.h,0,3,this.u),kt(n=this.h,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new v1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new fh;hs(r,3,na(!0),!1),hs(r,1,Io(t.keypoint.x),0),hs(r,2,Io(t.keypoint.y),0),ko(i,1,Au,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new cE;for(r of t.scribble)hs(t=new fh,3,na(!0),!1),hs(t,1,Io(r.x),0),hs(t,2,Io(r.y),0),wd(a,1,fh,t);ko(i,2,Au,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),mi(this,n,s);t:{try{const a=new Iu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{pl(this)}o=void 0}return o}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"roi_in"),Ie(n,"norm_rect_in");const t=new zn;Di(t,_1,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Re(e,"IMAGE:image_in"),Re(e,"ROI:roi_in"),Re(e,"NORM_RECT:norm_rect_in"),e.o(t),ti(n,e),fl(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),ee(e,"CONFIDENCE_MASKS:confidence_masks"),Qr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>eo(this,r,!0,!this.j))),bt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],bt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),ee(e,"CATEGORY_MASK:category_mask"),Qr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=eo(this,i,!1,!this.j),bt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,bt(this,i)}))),ce(n,"quality_scores"),ee(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,bt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};xi.prototype.segment=xi.prototype.segment,xi.prototype.setOptions=xi.prototype.o,xi.createFromModelPath=function(n,t){return ie(xi,n,{baseOptions:{modelAssetPath:t}})},xi.createFromModelBuffer=function(n,t){return ie(xi,n,{baseOptions:{modelAssetBuffer:t}})},xi.createFromOptions=function(n,t){return ie(xi,n,t)};var Yn=class extends kn{constructor(n,t){super(new pi(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},kt(n=this.h=new x1,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?_e(this.h,2,pa(n.displayNamesLocale)):"displayNamesLocale"in n&&_e(this.h,2),n.maxResults!==void 0?Zi(this.h,3,n.maxResults):"maxResults"in n&&_e(this.h,3),n.scoreThreshold!==void 0?Nt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&_e(this.h,4),n.categoryAllowlist!==void 0?Cc(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&_e(this.h,5),n.categoryDenylist!==void 0?Cc(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&_e(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},mi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ii(this,n,e,t),this.j}m(){var n=new Hn;Ie(n,"input_frame_gpu"),Ie(n,"norm_rect"),ce(n,"detections");const t=new zn;Di(t,lE,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Re(e,"IMAGE:input_frame_gpu"),Re(e,"NORM_RECT:norm_rect"),ee(e,"DETECTIONS:detections"),e.o(t),ti(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Kg(r),this.j.detections.push(S1(i));bt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{bt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Yn.prototype.detectForVideo=Yn.prototype.G,Yn.prototype.detect=Yn.prototype.F,Yn.prototype.setOptions=Yn.prototype.o,Yn.createFromModelPath=async function(n,t){return ie(Yn,n,{baseOptions:{modelAssetPath:t}})},Yn.createFromModelBuffer=function(n,t){return ie(Yn,n,{baseOptions:{modelAssetBuffer:t}})},Yn.createFromOptions=function(n,t){return ie(Yn,n,t)};var Uu=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function Am(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Rm(n){try{const t=new Uu(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{pl(n)}}Uu.prototype.close=Uu.prototype.close;var Ln=class extends kn{constructor(n,t){super(new pi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,kt(n=this.h=new y1,0,1,t=new Be),this.A=new u1,kt(this.h,0,3,this.A),this.j=new h1,kt(this.h,0,2,this.j),Zi(this.j,4,1),Nt(this.j,2,.5),Nt(this.A,2,.5),Nt(this.h,4,.5)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(n){kt(this.h,0,1,n)}o(n){return"numPoses"in n&&Zi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Nt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Nt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,Am(this),mi(this,n,i),Rm(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,Am(this),Ii(this,n,s,t),Rm(this)}m(){var n=new Hn;Ie(n,"image_in"),Ie(n,"norm_rect"),ce(n,"normalized_landmarks"),ce(n,"world_landmarks"),ce(n,"segmentation_masks");const t=new zn;Di(t,hE,this.h);const e=new An;Bn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Re(e,"IMAGE:image_in"),Re(e,"NORM_RECT:norm_rect"),ee(e,"NORM_LANDMARKS:normalized_landmarks"),ee(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),ti(n,e),fl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=_a(r),this.landmarks.push(dl(i));bt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],bt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Fr(r),this.worldLandmarks.push(Ho(i));bt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],bt(this,i)})),this.outputSegmentationMasks&&(ee(e,"SEGMENTATION_MASK:segmentation_masks"),Qr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>eo(this,r,!0,!this.u))),bt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],bt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ln.prototype.detectForVideo=Ln.prototype.G,Ln.prototype.detect=Ln.prototype.F,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(n,t){return ie(Ln,n,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(n,t){return ie(Ln,n,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(n,t){return ie(Ln,n,t)},Ln.POSE_CONNECTIONS=O1;const B1={minCutoff:1.1,beta:5.5,dCutoff:1.2};function Nc(n,t){return 1/(1+1/(2*Math.PI*n)/t)}const Fc=.1,Oc=1/1e3;class xE{constructor(t=B1){this.params=t,this.x=0,this.dx=0,this.lastT=-1,this.initialised=!1}filter(t,e){if(!this.initialised)return this.x=t,this.dx=0,this.lastT=e,this.initialised=!0,t;let i=e-this.lastT;this.lastT=e,i>Oc||(i=Oc),i>Fc&&(i=Fc);const{minCutoff:s,beta:r,dCutoff:o}=this.params,a=(t-this.x)/i;this.dx+=Nc(o,i)*(a-this.dx);const c=s+r*Math.abs(this.dx);return this.x+=Nc(c,i)*(t-this.x),this.x}get value(){return this.x}get derivative(){return this.dx}get ready(){return this.initialised}reset(){this.initialised=!1,this.dx=0}snap(t,e){this.x=t,this.dx=0,this.lastT=e,this.initialised=!0}}class sc{constructor(t=B1){this.params=t,this.x=0,this.y=0,this.dx=0,this.dy=0,this.lastT=-1,this.initialised=!1}filter(t,e,i){if(!this.initialised)return this.snap(t,e,i),{x:t,y:e};let s=i-this.lastT;this.lastT=i,s>Oc||(s=Oc),s>Fc&&(s=Fc);const{minCutoff:r,beta:o,dCutoff:a}=this.params,c=Nc(a,s);this.dx+=c*((t-this.x)/s-this.dx),this.dy+=c*((e-this.y)/s-this.dy);const l=Math.hypot(this.dx,this.dy),h=Nc(r+o*l,s);return this.x+=h*(t-this.x),this.y+=h*(e-this.y),{x:this.x,y:this.y}}get value(){return{x:this.x,y:this.y}}get ready(){return this.initialised}reset(){this.initialised=!1,this.dx=0,this.dy=0}snap(t,e,i){this.x=t,this.y=e,this.dx=0,this.dy=0,this.lastT=i,this.initialised=!0}}const yE=[[0,1,2,3,4],[0,5,6,7,8],[0,9,10,11,12],[0,13,14,15,16],[0,17,18,19,20]],mh={straight:.45,curled:3.1},gh={straight:.35,curled:1.5},Nu=n=>n<0?0:n>1?1:n,Te=(n,t,e)=>{const i=Nu((e-n)/(t-n));return i*i*(3-2*i)},sa=(n,t)=>({x:n.x-t.x,y:n.y-t.y,z:n.z-t.z}),k1=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,Bc=n=>Math.sqrt(k1(n,n)),ME=(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),rc=(n,t)=>Bc(sa(n,t));function Po(n,t,e){const i=sa(t,n),s=sa(e,t),r=Bc(i),o=Bc(s);return r<1e-9||o<1e-9?0:Math.acos(Math.max(-1,Math.min(1,k1(i,s)/(r*o))))}const _h=(n,t)=>{const e=Math.hypot(n,t)||1;return{x:n/e,y:t/e}},vh=(n,t)=>Math.acos(Math.max(-1,Math.min(1,n.x*t.x+n.y*t.y)));function SE(n){if(n.world&&n.world.length===21)return n.world;const t=n.aspect??16/9;return n.landmarks.map(e=>({x:e.x*t,y:e.y,z:e.z*t*.6}))}function wE(n){const t=SE(n),e=n.landmarks,i=n.aspect??16/9,s=Math.max(rc(t[0],t[9]),1e-6),r=[0,0,0,0,0];for(let w=0;w<5;w++){const _=yE[w];if(w===0){const D=Po(t[_[1]],t[_[2]],t[_[3]])+Po(t[_[2]],t[_[3]],t[_[4]]);r[0]=Nu((D-gh.straight)/(gh.curled-gh.straight))}else{const D=.5*Po(t[_[0]],t[_[1]],t[_[2]])+Po(t[_[1]],t[_[2]],t[_[3]])+Po(t[_[2]],t[_[3]],t[_[4]]);r[w]=Nu((D-mh.straight)/(mh.curled-mh.straight))}}const o=Math.min(rc(t[4],t[5]),rc(t[4],t[9])*1.15)/s,a=Te(.32,.62,o)*(1-.5*Te(.6,1,r[0])),c=[8,12,16,20].map(w=>rc(t[4],t[w])/s),l=(w,_)=>_h((e[_].x-e[w].x)*i,e[_].y-e[w].y),h=l(5,8),u=l(9,12),d=l(13,16),f=l(17,20),g=[vh(h,u),vh(u,d),vh(d,f)],v=ME(sa(t[5],t[0]),sa(t[17],t[0])),m=Bc(v)||1,p=(n.handedness==="Right"?1:-1)*(v.z/m),S=_h((e[9].x-e[0].x)*i,e[9].y-e[0].y),y=Math.atan2(S.x,-S.y),x=h,P=_h((e[4].x-e[2].x)*i,e[4].y-e[2].y),T={x:(e[0].x+e[5].x+e[9].x+e[13].x+e[17].x)/5,y:(e[0].y+e[5].y+e[9].y+e[13].y+e[17].y)/5},R=Math.hypot((e[9].x-e[0].x)*i,e[9].y-e[0].y),C=1-(r[1]+r[2]+r[3]+r[4])/4;return{curl:r,thumbOut:a,tipGap:c,spread:g,facing:p,roll:y,pointDir:x,thumbDir:P,center:T,size:R,openness:C}}const EE={swipeDist:.2,swipeMs:380,swipeAxis:1.8,pushRatio:1.28,pushMs:450,pushDrift:.09,circleTurns:.85,circleRadius:.035,circleMs:1500,waveReversals:3,waveAmp:.035,waveMs:1300,twistDeg:55,twistMs:600,tapMs:350,doubleTapMs:550,throwSpeed:1.1,holdMs:800,clapSpeed:.9,clapDist:.2,zoomIn:1.45,zoomOut:.7,steerDeg:35,cooldownMs:650};function oc(n,t,e){for(let i=n.length-1;i>=0;i--)if(t-n[i].t>=e)return n[i];return n[0]}const xh=(n,t,e)=>n.filter(i=>t-i.t<=e),bE=[{id:"throw",names:["throw"],detect:({h:n,now:t,cfg:e})=>{if(n.length<3)return null;const i=n[n.length-1];if(i.open<.6||!xh(n,t,300).some(h=>h.pose==="fist"||h.pose==="claw"))return null;const r=oc(n,t,120),o=(i.t-r.t)/1e3;if(o<=0)return null;const a=(i.x-r.x)/o,c=(i.y-r.y)/o;return Math.hypot(a,c)<e.throwSpeed?null:{name:"throw",reset:!0,data:{vx:+a.toFixed(2),vy:+c.toFixed(2)}}}},{id:"swipe",names:["swipe-left","swipe-right","swipe-up","swipe-down"],detect:({h:n,now:t,cfg:e,busy:i})=>{const s=n[n.length-1],r=oc(n,t,e.swipeMs);if(t-r.t<e.swipeMs*.4||i||s.pose==="fist")return null;const o=s.x-r.x,a=s.y-r.y,c=Math.abs(o),l=Math.abs(a);return Math.max(c,l)<e.swipeDist?null:c>l*e.swipeAxis?{name:o<0?"swipe-left":"swipe-right",reset:!0,data:{dist:c}}:l>c*e.swipeAxis?{name:a<0?"swipe-up":"swipe-down",reset:!0,data:{dist:l}}:null}},{id:"push",names:["push","pull"],detect:({h:n,now:t,cfg:e})=>{const i=n[n.length-1],s=oc(n,t,e.pushMs);if(t-s.t<e.pushMs*.4||s.size<=0||Math.hypot(i.x-s.x,i.y-s.y)>e.pushDrift)return null;const r=i.size/s.size;return r>e.pushRatio?{name:"push",reset:!0,data:{ratio:r}}:r<1/e.pushRatio?{name:"pull",reset:!0,data:{ratio:r}}:null}},{id:"circle",names:["circle-cw","circle-ccw"],detect:({h:n,now:t,cfg:e})=>{const i=xh(n,t,e.circleMs);if(i.length<10)return null;let s=0,r=0;for(const c of i)s+=c.x,r+=c.y;s/=i.length,r/=i.length;let o=0;for(const c of i)o+=Math.hypot(c.x-s,c.y-r);if(o/=i.length,o<e.circleRadius)return null;let a=0;for(let c=1;c<i.length;c++){let l=Math.atan2(i[c].y-r,i[c].x-s)-Math.atan2(i[c-1].y-r,i[c-1].x-s);l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),a+=l}return Math.abs(a)<e.circleTurns*2*Math.PI?null:{name:a>0?"circle-cw":"circle-ccw",reset:!0,data:{radius:o}}}},{id:"wave",names:["wave","shake"],detect:({h:n,now:t,cfg:e})=>{const i=xh(n,t,e.waveMs);if(i.length<8)return null;const s=a=>{let c=0,l=0,h=a(i[0]),u=h;for(const d of i){const f=a(d);f>h&&(h=f),f<u&&(u=f),l!==-1&&h-f>e.waveAmp?(l===1&&c++,l=-1,h=u=f):l!==1&&f-u>e.waveAmp&&(l===-1&&c++,l=1,h=u=f)}return c},r=s(a=>a.x),o=s(a=>a.y);return r>=e.waveReversals&&r>o?{name:"wave",reset:!0,data:{reversals:r}}:o>=e.waveReversals&&o>r?{name:"shake",reset:!0,data:{reversals:o}}:null}},{id:"twist",names:["twist-cw","twist-ccw"],detect:({h:n,now:t,cfg:e})=>{const i=n[n.length-1],s=oc(n,t,e.twistMs);if(t-s.t<e.twistMs*.4)return null;let r=i.roll-s.roll;return r>Math.PI&&(r-=2*Math.PI),r<-Math.PI&&(r+=2*Math.PI),Math.abs(r)<e.twistDeg*Math.PI/180||Math.hypot(i.x-s.x,i.y-s.y)>.12?null:{name:r>0?"twist-cw":"twist-ccw",reset:!0,data:{degrees:Math.round(r*180/Math.PI)}}}},{id:"tap",names:["tap","double-tap"],cooldownMs:0,detect:({h:n,now:t,cfg:e,mem:i})=>{const s=n[n.length-1],r=i.closed===1;if(!r&&s.pinch>.75)return i.closed=1,i.closedAt=t,null;if(r&&s.pinch<.4){if(i.closed=0,t-i.closedAt>e.tapMs)return null;const o=t-(i.lastTap??-1e9)<e.doubleTapMs;return i.lastTap=o?-1e9:t,{name:o?"double-tap":"tap"}}return null}}],Mi=n=>n*Math.PI/180,yh=(n,t=0)=>1-Te(.2,.42,n.tipGap[t]),Pm=(n,t)=>Math.min(...t.map(e=>1-Te(Mi(12),Mi(26),n.spread[e]))),Cm=n=>Te(Mi(22),Mi(42),Math.acos(Math.max(-1,Math.min(1,n.thumbDir.x*n.pointDir.x+n.thumbDir.y*n.pointDir.y)))),TE=[{id:"open",name:"Open palm",emoji:"✋",hint:"All five fingers out, palm to the camera",fingers:["ext","ext","ext","ext","ext"],extra:n=>1-.5*Te(.1,-.35,n.facing)},{id:"back",name:"Back of hand",emoji:"🤚",hint:"Open hand, turn the back of it to the camera",fingers:["any","ext","ext","ext","ext"],extra:n=>Te(.1,-.35,n.facing),experimental:!0},{id:"chop",name:"Karate chop",emoji:"🔪",hint:"Flat hand, fingers together, turned edge-on like a blade",fingers:["any","ext","ext","ext","ext"],extra:n=>(1-Te(.2,.5,Math.abs(n.facing)))*Pm(n,[0,1,2]),experimental:!0},{id:"fist",name:"Fist",emoji:"✊",hint:"Close all fingers tight",fingers:["any","curl","curl","curl","curl"],extra:n=>1-.6*Te(.55,.9,n.thumbOut)},{id:"claw",name:"Claw",emoji:"🦅",hint:"Fingers half bent like grabbing a ball",fingers:["any","half","half","half","half"],extra:n=>Te(.28,.45,n.tipGap[0])},{id:"point",name:"Point",emoji:"☝️",hint:"Index finger out, the rest curled",fingers:["any","ext","curl","curl","curl"],extra:n=>1-.45*n.thumbOut*Cm(n)},{id:"middle",name:"Middle finger",emoji:"🖕",hint:"Only the middle finger up",fingers:["any","curl","ext","curl","curl"]},{id:"victory",name:"Peace / V",emoji:"✌️",hint:"Index and middle up in a V",fingers:["any","ext","ext","curl","curl"],extra:n=>Te(Mi(9),Mi(17),n.spread[0])},{id:"two",name:"Two together",emoji:"🫸",hint:"Index and middle up, pressed together",fingers:["any","ext","ext","curl","curl"],extra:n=>1-Te(Mi(7),Mi(14),n.spread[0]),experimental:!0},{id:"three",name:"Three",emoji:"3️⃣",hint:"Index, middle and ring up, thumb holds the pinky",fingers:["notext","ext","ext","ext","curl"]},{id:"four",name:"Four",emoji:"4️⃣",hint:"Four fingers up, thumb tucked into the palm",fingers:["curl","ext","ext","ext","ext"]},{id:"thumbs-up",name:"Thumbs up",emoji:"👍",hint:"Fist with the thumb pointing up",fingers:["ext","curl","curl","curl","curl"],extra:n=>Te(.35,.75,-n.thumbDir.y)},{id:"thumbs-down",name:"Thumbs down",emoji:"👎",hint:"Fist with the thumb pointing down",fingers:["ext","curl","curl","curl","curl"],extra:n=>Te(.35,.75,n.thumbDir.y)},{id:"rock",name:"Rock on",emoji:"🤘",hint:"Index and pinky up, middle and ring down",fingers:["any","ext","curl","curl","ext"]},{id:"shaka",name:"Call me / shaka",emoji:"🤙",hint:"Thumb and pinky out, the rest curled",fingers:["ext","curl","curl","curl","ext"]},{id:"gun",name:"Finger gun / L",emoji:"👉",hint:"Thumb up and index out in an L",fingers:["ext","ext","curl","curl","curl"],extra:Cm},{id:"pinch",name:"Pinch",emoji:"🤏",hint:"Touch thumb and index tips",fingers:["any","notcurl","any","any","any"],extra:n=>yh(n,0)},{id:"ok",name:"OK sign",emoji:"👌",hint:"Thumb and index make a ring, other fingers up",fingers:["any","any","ext","ext","ext"],extra:n=>yh(n,0)},{id:"pinch-middle",name:"Middle pinch",emoji:"🫰",hint:"Touch thumb and middle tips (snap-ready)",fingers:["any","any","notcurl","any","any"],extra:n=>yh(n,1)*Te(.25,.5,n.tipGap[0])},{id:"spock",name:"Vulcan salute",emoji:"🖖",hint:"Four fingers up, split between middle and ring",fingers:["any","ext","ext","ext","ext"],extra:n=>Te(Mi(14),Mi(24),n.spread[1])*Pm(n,[0,2]),experimental:!0}];function AE(n,t,e,i){if(n==="any")return 1;const s=i?e:1-Te(.3,.62,t),r=i?1-e:Te(.5,.74,t);switch(n){case"ext":return s;case"curl":return r;case"notcurl":return 1-r;case"notext":return 1-s;case"half":return i?1:Te(.15,.32,t)*(1-Te(.62,.8,t))}}function RE(n,t){let e=0,i=0,s=1;const r=a=>{const c=Math.max(1e-4,a);e+=Math.log(c),i++,c<s&&(s=c)};for(let a=0;a<5;a++){const c=n.fingers[a];c!=="any"&&r(AE(c,t.curl[a],t.thumbOut,a===0))}n.extra&&r(n.extra(t));const o=i?Math.sqrt(Math.exp(e/i)*s):0;return Math.min(1,o*(.93+.01*i))}const PE={enter:.62,exit:.42,margin:.08,debounceMs:70,experimental:!0},CE={smoothing:{minCutoff:2.2,beta:8}},DE=1600,Dm=250;class LE{constructor(t={}){this.frame={t:0,hands:[],twoHand:{present:!1,distance:0,angle:0,zoom:1},events:[]},this.tracks=[],this.nextId=0,this.listeners=new Map,this.two={prevD:-1,clapSpeed:0,clapCool:0,grip:"",d0:0,a0:0,zoomFired:"",steerFired:"",lastT:0,busyUntil:0},this.config={pose:{...PE,...t.pose},motion:{...EE,...t.motion},smoothing:{...CE.smoothing,...t.smoothing}},this.poses=[...TE],this.motions=[...bE]}registerPose(t){this.poses=[...this.poses.filter(e=>e.id!==t.id),t]}registerMotion(t){this.motions=[...this.motions.filter(e=>e.id!==t.id),t]}on(t,e){let i=this.listeners.get(t);return i||this.listeners.set(t,i=new Set),i.add(e),()=>i.delete(e)}get catalog(){return{poses:this.activePoses().map(t=>({id:t.id,name:t.name,emoji:t.emoji,hint:t.hint,experimental:!!t.experimental})),motions:this.motions.flatMap(t=>t.names),twoHand:["clap","zoom-in","zoom-out","steer-left","steer-right"]}}reset(){this.tracks=[],this.two.prevD=-1,this.two.grip=""}activePoses(){return this.config.pose.experimental?this.poses:this.poses.filter(t=>!t.experimental)}update(t,e){const i=[],s=h=>i.push(h),r=this.assign(t,e);for(const h of this.tracks)e-h.lastSeen>Dm&&(h.pose&&s({kind:"pose",name:h.pose,phase:"end",hand:h.id,t:e}),h.pose=null);this.tracks=this.tracks.filter(h=>e-h.lastSeen<=Dm);const o=r.map(([h])=>h).filter(h=>Math.hypot(h.vel.x,h.vel.y)>.5);o.length>=2&&o[0].vel.x*o[1].vel.x+o[0].vel.y*o[1].vel.y<0&&(this.two.busyUntil=e+300);const a=e<this.two.busyUntil,c=[];for(const[h,u]of r)c.push(this.updateHand(h,u,e,s,a));c.sort((h,u)=>h.id-u.id);const l=this.updateTwo(c,e,s);this.frame={t:e,hands:c,twoHand:l,events:i};for(const h of i)this.dispatch(h);return this.frame}assign(t,e){const i=[],s=new Set(this.tracks),r=o=>{const a=o.landmarks;return{x:(a[0].x+a[9].x)/2,y:(a[0].y+a[9].y)/2}};for(const o of t){if(o.landmarks.length!==21||o.id===void 0)continue;let a=this.tracks.find(c=>c.id===o.id);a||(a=this.newTrack(o,o.id),this.tracks.push(a)),s.delete(a),i.push([a,o])}for(const o of t){if(o.landmarks.length!==21||o.id!==void 0)continue;const a=r(o);let c=null,l=.35;for(const h of s){const u=h.result;if(!u)continue;const d=Math.hypot(u.features.center.x-a.x,u.features.center.y-a.y)+(h.handedness===o.handedness?0:.1);d<l&&(l=d,c=h)}c||(c=this.newTrack(o),this.tracks.push(c)),s.delete(c),i.push([c,o])}for(const[o]of i)o.lastSeen=e;return i}newTrack(t,e){const i=this.config.smoothing,s=()=>Array.from({length:63},()=>new xE({minCutoff:i.minCutoff,beta:i.beta,dCutoff:1}));return{id:e??this.nextId++,handedness:t.handedness,lastSeen:0,filters:s(),wfilters:s(),pose:null,poseSince:0,cand:null,candSince:0,held:!1,hist:[],mem:{},cooldown:{},vel:{x:0,y:0},result:null}}updateHand(t,e,i,s,r=!1){const o=i/1e3,a=(P,T,R)=>P.map((C,w)=>({x:T[w*3].filter(C.x*R,o)/R,y:T[w*3+1].filter(C.y*R,o)/R,z:T[w*3+2].filter(C.z*R,o)/R})),c={...e,landmarks:a(e.landmarks,t.filters,1),world:e.world&&e.world.length===21?a(e.world,t.wfilters,10):void 0};t.handedness=e.handedness;const l=wE(c),h={};let u=null,d=0;for(const P of this.activePoses()){const T=RE(P,l);h[P.id]=T,T>d&&(d=T,u=P.id)}const f=this.config.pose,g=t.pose,v=g?h[g]??0:0;let m=g;if(g&&v<f.exit&&(m=null),u&&d>=f.enter&&u!==g&&(!g||d>v+f.margin)&&(m=u),m!==g){t.cand!==m&&(t.cand=m,t.candSince=i);const P=m===null?f.debounceMs*1.6:f.debounceMs;i-t.candSince>=P&&(g&&s({kind:"pose",name:g,phase:"end",hand:t.id,t:i,data:{heldMs:Math.round(i-t.poseSince)}}),t.pose=m,t.poseSince=i,t.held=!1,m&&s({kind:"pose",name:m,phase:"start",hand:t.id,t:i,data:{score:+d.toFixed(2)}}))}else t.cand=g;t.pose&&!t.held&&i-t.poseSince>=this.config.motion.holdMs&&(t.held=!0,s({kind:"motion",name:"hold",hand:t.id,t:i,data:{pose:t.pose}}));const p=1-Te(.2,.42,l.tipGap[0]),S=t.hist[t.hist.length-1],y={t:i,x:l.center.x,y:l.center.y,size:l.size,roll:l.roll,pose:t.pose,pinch:p,open:l.openness};if(S&&i>S.t){const P=(i-S.t)/1e3,T=1-Math.exp(-P/.06);t.vel.x+=T*((y.x-S.x)/P-t.vel.x),t.vel.y+=T*((y.y-S.y)/P-t.vel.y)}for(t.hist.push(y);t.hist.length&&i-t.hist[0].t>DE;)t.hist.shift();for(const P of this.motions){const T=t.mem[P.id]??={},R=P.detect({h:t.hist,now:i,cfg:this.config.motion,mem:T,busy:r});if(!R)continue;const C=P.cooldownMs??this.config.motion.cooldownMs;i<(t.cooldown[P.id]??0)||(t.cooldown[P.id]=i+C,s({kind:"motion",name:R.name,hand:t.id,t:i,data:R.data}),R.reset&&(t.hist=[y]))}const x={id:t.id,handedness:t.handedness,features:l,pose:t.pose,confidence:t.pose?h[t.pose]??0:0,scores:h,heldMs:t.pose?i-t.poseSince:0,velocity:{...t.vel},pinch:p,landmarks:c.landmarks};return t.result=x,x}updateTwo(t,e,i){const s=this.two,r=this.config.motion,o=s.lastT?Math.min(.1,(e-s.lastT)/1e3):0;if(s.lastT=e,s.clapCool=Math.max(0,s.clapCool-o),t.length<2)return s.prevD=-1,s.clapSpeed=0,s.grip="",{present:!1,distance:0,angle:0,zoom:1};const[a,c]=[...t].sort((p,S)=>p.features.center.x-S.features.center.x),l=a.features.center,h=c.features.center,u=Math.hypot(h.x-l.x,h.y-l.y),d=Math.atan2(h.y-l.y,h.x-l.x);s.prevD>=0&&o>0&&(s.clapSpeed=Math.max((s.prevD-u)/o,s.clapSpeed-o*6)),s.prevD=u;const f=p=>p.features.openness>.55;s.clapCool<=0&&f(a)&&f(c)&&u<r.clapDist&&s.clapSpeed>r.clapSpeed&&(s.clapCool=1,s.clapSpeed=0,i({kind:"two-hand",name:"clap",t:e}));const g=p=>p.pinch>.7?"pinch":p.pose==="fist"?"fist":"",v=g(a)&&g(a)===g(c)?g(a):"";v!==s.grip&&(s.grip=v,s.d0=u,s.a0=d,s.zoomFired="",s.steerFired="");let m=1;if(v){m=s.d0>.001?u/s.d0:1,m>r.zoomIn&&s.zoomFired!=="in"&&(s.zoomFired="in",i({kind:"two-hand",name:"zoom-in",t:e,data:{zoom:+m.toFixed(2)}})),m<r.zoomOut&&s.zoomFired!=="out"&&(s.zoomFired="out",i({kind:"two-hand",name:"zoom-out",t:e,data:{zoom:+m.toFixed(2)}}));let p=d-s.a0;p>Math.PI&&(p-=2*Math.PI),p<-Math.PI&&(p+=2*Math.PI);const S=r.steerDeg*Math.PI/180;p>S&&s.steerFired!=="r"&&(s.steerFired="r",i({kind:"two-hand",name:"steer-right",t:e,data:{degrees:Math.round(p*180/Math.PI)}})),p<-S&&s.steerFired!=="l"&&(s.steerFired="l",i({kind:"two-hand",name:"steer-left",t:e,data:{degrees:Math.round(p*180/Math.PI)}})),Math.abs(p)<S*.4&&(s.steerFired="")}return{present:!0,distance:u,angle:d,zoom:m}}dispatch(t){for(const e of[t.name,t.kind,"*"])this.listeners.get(e)?.forEach(i=>i(t))}}const ac={minCutoff:1.35,beta:8.5,dCutoff:1.4};function Mh(n,t,e){return Math.hypot((n.x-t.x)*e,n.y-t.y)}const jn={xMin:.13,xMax:.87,yMin:.1,yMax:.82};function cc(n,t){const e=1-n;return{x:kc((e-jn.xMin)/(jn.xMax-jn.xMin),0,1),y:kc((t-jn.yMin)/(jn.yMax-jn.yMin),0,1)}}const IE=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],UE="https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",NE="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";function Lm(n){let t=n;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function FE(n){return n==="Left"||n==="Right"?n:"Right"}class OE{constructor({videoEl:t,canvasEl:e,onFrame:i,onStatusChange:s,getDecorateHand:r}){this.videoEl=t,this.canvasEl=e,this.ctx=e.getContext("2d"),this.onFrame=i,this.onStatusChange=s,this.getDecorateHand=r||(()=>"Right"),this.recognizer=null,this.fallbackLandmarker=null,this.stream=null,this.running=!1,this.lastVideoTime=-1,this.engine=new LE({pose:{enter:.58,exit:.4,debounceMs:55,experimental:!0},smoothing:{minCutoff:2,beta:7.5}}),this.engine.registerPose({id:"salt-sprinkle",name:"Salt sprinkle",emoji:"🤌",hint:"Cluster thumb, index, and middle fingertips together and rub/shake like sprinkling salt",fingers:["any","notcurl","notcurl","any","any"],extra:o=>{const a=1-Te(.22,.44,o.tipGap[0]),c=1-Te(.24,.46,o.tipGap[1]),l=1-.55*Te(.72,.96,(o.curl[3]+o.curl[4])*.5);return Math.min(a,c)*l}}),this.handStates=new Map}async _ensureModel(){if(this.recognizer||this.fallbackLandmarker)return;let t;try{t=await Fs.forVisionTasks("./wasm")}catch{t=await Fs.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm")}const e={runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.52,minHandPresenceConfidence:.48,minTrackingConfidence:.48};for(const i of["GPU","CPU"])try{this.recognizer=await En.createFromOptions(t,{...e,baseOptions:{modelAssetPath:UE,delegate:i}});return}catch{}for(const i of["GPU","CPU"])try{this.fallbackLandmarker=await bn.createFromOptions(t,{...e,baseOptions:{modelAssetPath:NE,delegate:i}});return}catch{}throw new Error("Unable to initialize MediaPipe hand model")}async start(){if(this.running)return!0;if(this.onStatusChange?.("loading","正在啟動手勢引擎（open-source-hands + MediaPipe）…"),!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return this.onStatusChange?.("no-camera","未偵測到攝影機，已啟用滑鼠模式"),!1;try{const[t]=await Promise.all([navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}},audio:!1}),this._ensureModel()]);return this.stream=t,this.videoEl.srcObject=t,await this.videoEl.play(),this.canvasEl.width=this.videoEl.videoWidth||320,this.canvasEl.height=this.videoEl.videoHeight||240,this.running=!0,this.lastVideoTime=-1,this.handStates.clear(),this.engine.reset(),this.onStatusChange?.("ready",this._buildReadyStatusText()),!0}catch(t){const e=t?.name||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?this.onStatusChange?.("denied","鏡頭權限未開啟，目前為滑鼠模式"):e==="NotFoundError"||e==="DevicesNotFoundError"?this.onStatusChange?.("no-camera","找不到攝影機，目前為滑鼠模式"):this.onStatusChange?.("error","鏡頭啟動失敗，已切換滑鼠模式"),this.stop(!0),!1}}_buildReadyStatusText(){return this.getDecorateHand()==="Right"?"右手 🤏 裝飾 · 🤌 撮鹽灑粉 · 左手 ✊ 旋樹 / 🤏 雙手縮放":"左手 🤏 裝飾 · 🤌 撮鹽灑粉 · 右手 ✊ 旋樹 / 🤏 雙手縮放"}refreshStatusLabel(){this.running&&this.onStatusChange?.("ready",this._buildReadyStatusText())}stop(t=!1){if(this.running=!1,this.stream){for(const e of this.stream.getTracks())e.stop();this.stream=null}this.videoEl&&(this.videoEl.srcObject=null),this.ctx&&this.canvasEl&&this.ctx.clearRect(0,0,this.canvasEl.width,this.canvasEl.height),this.handStates.clear(),this.engine.reset(),t||this.onStatusChange?.("stopped","已切換至滑鼠模式")}_getOrCreateHandState(t){let e=this.handStates.get(t);return e||(e={id:t,indexFilter:new sc(ac),pinchFilter:new sc(ac),palmFilter:new sc(ac),sprinkleFilter:new sc(ac),isPinching:!1,isGrabbing:!1,isSaltSprinkling:!1,pinchStartFrames:0,releaseFrames:0,indexHistory:[],prevRoll:null,prevTwist:null,prevPalmX:null,prevGap0:null,prevGap1:null,rubEnergy:0,smoothWristDelta:0,lastSeenMs:0},this.handStates.set(t,e)),e}_processOneHand(t,e,i,s,r,o,a,c){const l=this._getOrCreateHandState(t),h=c-l.lastSeenMs>260;l.lastSeenMs=c;const u=c/1e3,d=r.features,f=i[4],g=i[5],v=i[8],m=i[9],p=i[12],S=i[17],y=i[0],x=Math.max(.055,Mh(y,m,a)),P=Mh(f,v,a)/x,T=Mh(f,p,a)/x,R=cc(v.x,v.y),C=cc(f.x*.58+v.x*.42,f.y*.58+v.y*.42),w=cc((y.x+g.x+m.x+S.x)*.25,(y.y+g.y+m.y+S.y)*.25),_=cc((f.x+v.x+p.x)/3,(f.y+v.y+p.y)/3);let D,N,O,G;if(h||!l.indexFilter.ready)l.indexFilter.snap(R.x,R.y,u),l.pinchFilter.snap(C.x,C.y,u),l.palmFilter.snap(w.x,w.y,u),l.sprinkleFilter.snap(_.x,_.y,u),D=R,N=C,O=w,G=_,l.indexHistory=[{t:c,x:N.x,y:N.y}];else for(D=l.indexFilter.filter(R.x,R.y,u),N=l.pinchFilter.filter(C.x,C.y,u),O=l.palmFilter.filter(w.x,w.y,u),G=l.sprinkleFilter.filter(_.x,_.y,u),l.indexHistory.push({t:c,x:N.x,y:N.y});l.indexHistory.length>1&&c-l.indexHistory[0].t>140;)l.indexHistory.shift();let X=N;for(let Z=l.indexHistory.length-1;Z>=0;Z--)if(c-l.indexHistory[Z].t>=85){X=l.indexHistory[Z];break}const H=o?.categoryName||"None",K=o?.score||0,V=r.scores?.fist??0,ht=r.scores?.open??0,gt=H==="Closed_Fist"&&K>=.44,xt=H==="Closed_Fist"&&K>=.3,zt=H==="Open_Palm"&&K>=.45||ht>.72,Zt=l.isGrabbing;l.isGrabbing?(zt||!xt&&V<.42)&&(l.isGrabbing=!1):(gt||V>.68&&!zt)&&(l.isGrabbing=!0);const q=!Zt&&l.isGrabbing,at=Zt&&!l.isGrabbing,ct=D.x<.22||D.x>.76,st=r.scores?.["salt-sprinkle"]??0,Pt=!ct&&P<ke.saltGapThreshold&&T<ke.saltGapThreshold&&!l.isGrabbing&&(d.curl[3]<.85||d.curl[4]<.85||st>.6),Lt=!ct&&P<ke.saltReleaseThreshold&&T<ke.saltReleaseThreshold&&!l.isGrabbing;if(!h&&l.prevGap0!==null){const Z=Math.abs(P-l.prevGap0)+Math.abs(T-l.prevGap1),j=Math.hypot(r.velocity.x,r.velocity.y),wt=Z*8.5+j*.9;l.rubEnergy=l.rubEnergy*.72+Math.min(2.2,wt)*.28}else l.rubEnergy=0;l.prevGap0=P,l.prevGap1=T,l.isSaltSprinkling?Lt||(l.isSaltSprinkling=!1):Pt&&!l.isPinching&&(l.rubEnergy>ke.saltMinRubEnergy||st>.72)&&(l.isSaltSprinkling=!0);const Ft=!ct&&(H==="Victory"&&K>=.45||(r.scores?.victory??0)>.76),Yt=l.isSaltSprinkling||Ft,J=kc(.75+l.rubEnergy*1.15,.75,2.4),tt=kc(1-(P-ke.pinchStartRatio)/(.62-ke.pinchStartRatio),0,1);let A=!1,pt=!1;l.isPinching?(l.pinchStartFrames=0,P>ke.pinchReleaseRatio?(l.releaseFrames+=1,l.releaseFrames>=ke.releaseConfirmFrames&&(l.isPinching=!1,l.releaseFrames=0,pt=!0)):l.releaseFrames=0):P<ke.pinchStartRatio&&!l.isSaltSprinkling?(l.pinchStartFrames+=1,l.pinchStartFrames>=ke.pinchStartConfirmFrames&&(l.isPinching=!0,l.pinchStartFrames=0,l.releaseFrames=0,A=!0)):l.pinchStartFrames=0;const $=s&&s.length>=18?s:i,lt=$===s,it=lt?$[5].x-$[17].x:(1-S.x-(1-g.x))*a,ut=$[17].y-$[5].y,nt=lt?$[17].z-$[5].z:(S.z-g.z)*1.4,b=lt?.045:.12,M=Math.atan2(ut,it),B=Math.atan2(nt,it);let Y=0;if(l.isGrabbing&&!q&&!h&&l.prevRoll!==null){const Z=Math.min(1,Math.hypot(it,ut)/Math.max(.01,b)),j=Math.min(1,Math.hypot(it,nt)/Math.max(.01,b));let wt=Lm(M-l.prevRoll),ft=Lm(B-l.prevTwist);const St=O.x-l.prevPalmX;Math.abs(wt)>.45&&(wt=0),Math.abs(ft)>.45&&(ft=0);const Jt=wt*Z*1.45+ft*j*1.4+St*3.5;l.smoothWristDelta=l.smoothWristDelta*.4+Jt*.6,Y=l.smoothWristDelta}else l.smoothWristDelta=0;return l.prevRoll=M,l.prevTwist=B,l.prevPalmX=O.x,{id:t,physicalHand:e,gestureName:H,gestureScore:K,kitPose:r.pose,landmarks:i,indexPos:{...D},preSqueezeIndexPos:{x:X.x,y:X.y},pinchPos:{...N},palmPos:{...O},sprinklePos:{...G},isPinching:l.isPinching,pinchJustStarted:A,pinchJustEnded:pt,pinchRatio:P,pinchStrength:tt,isSprinkling:Yt,isSaltSprinkling:l.isSaltSprinkling,sprinkleIntensity:J,isGrabbing:l.isGrabbing,grabJustStarted:q,grabJustEnded:at,wristDelta:Y}}tick(t){if(!this.running||!this.recognizer&&!this.fallbackLandmarker||!this.videoEl||this.videoEl.readyState<2)return;const e=this.videoEl.currentTime;if(e===this.lastVideoTime)return;this.lastVideoTime=e;let i;try{i=this.recognizer?this.recognizer.recognizeForVideo(this.videoEl,t):this.fallbackLandmarker.detectForVideo(this.videoEl,t)}catch{return}const s=i?.landmarks||[],r=i?.worldLandmarks||[],o=i?.handedness||[],a=i?.gestures||[],c=this.videoEl.videoWidth||640,l=this.videoEl.videoHeight||480,h=c/l,u=[],d=[],f=new Set;for(let p=0;p<s.length;p++){const S=o[p]?.[0]?.categoryName,y=FE(S);let x=y;f.has(x)&&(x=`${y}_${p}`),f.add(x);const P=y==="Right"?0:1;u.push({id:P,handedness:y,landmarks:s[p],world:r[p],aspect:h}),d.push({id:x,numericId:P,physicalHand:y,landmarks:s[p],worldLandmarks:r[p],gestureCat:a[p]?.[0]||null})}const g=this.engine.update(u,t),v=g.events.some(p=>p.kind==="two-hand"&&p.name==="clap"),m=[];for(const p of d){const S=g.hands.find(y=>y.id===p.numericId);S&&m.push(this._processOneHand(p.id,p.physicalHand,p.landmarks,p.worldLandmarks,S,p.gestureCat,h,t))}for(const[p,S]of this.handStates.entries())t-S.lastSeenMs>1200&&this.handStates.delete(p);this._drawPreview(m),this.onFrame?.({detected:m.length>0,hands:m,twoHand:{present:g.twoHand.present,distance:g.twoHand.distance,clapFired:v},nowMs:t})}_drawPreview(t){const e=this.ctx,i=this.canvasEl.width,s=this.canvasEl.height;if(!e||!i||!s)return;e.save(),e.clearRect(0,0,i,s),e.translate(i,0),e.scale(-1,1),e.drawImage(this.videoEl,0,0,i,s),e.restore(),e.save(),e.strokeStyle="rgba(160, 214, 255, 0.28)",e.lineWidth=1,e.setLineDash([4,4]),e.strokeRect(jn.xMin*i,jn.yMin*s,(jn.xMax-jn.xMin)*i,(jn.yMax-jn.yMin)*s),e.restore();const r=this.getDecorateHand();for(const o of t){const a=o.landmarks,c=o.physicalHand===r;e.save(),e.lineWidth=2,c?e.strokeStyle=o.isSprinkling?"rgba(255, 168, 224, 0.96)":o.isPinching?"rgba(255, 214, 102, 0.95)":"rgba(130, 224, 255, 0.82)":e.strokeStyle=o.isGrabbing?"rgba(107, 242, 198, 0.96)":o.isPinching?"rgba(255, 214, 102, 0.9)":"rgba(154, 228, 206, 0.55)";for(const[m,p]of IE){const S=a[m],y=a[p];e.beginPath(),e.moveTo((1-S.x)*i,S.y*s),e.lineTo((1-y.x)*i,y.y*s),e.stroke()}const l=1-(a[0].x+a[5].x+a[9].x+a[17].x)*.25,h=(a[0].y+a[5].y+a[9].y+a[17].y)*.25;if(c){const m=a[4],p=a[8],S=a[12],y=o.isSaltSprinkling?[m,p,S]:[m,p];for(const x of y)e.beginPath(),e.arc((1-x.x)*i,x.y*s,4.5,0,Math.PI*2),e.fillStyle=o.isSprinkling?"#ffa8e0":o.isPinching?"#ffd54f":"#7ae7ff",e.fill()}else if(o.isGrabbing){const m=l*i,p=h*s;e.beginPath(),e.arc(m,p,16,0,Math.PI*1.65),e.lineWidth=3,e.strokeStyle="#6bf2c6",e.stroke()}const u=Math.max(42,Math.min(i-42,l*i)),d=Math.max(16,h*s-28),f=o.physicalHand==="Right"?"右手":"左手",g=c?o.isSaltSprinkling?`${f} 撮鹽灑粉 ✨`:o.isSprinkling?`${f} 灑粉 ✨`:`${f} 裝飾`:o.isGrabbing?`${f} 旋樹中`:o.isPinching?`${f} 縮放 🤏`:`${f} 握拳旋樹`;e.font="600 11px -apple-system, BlinkMacSystemFont, sans-serif";const v=e.measureText(g).width;e.fillStyle="rgba(6, 12, 26, 0.78)",e.beginPath(),e.roundRect(u-v/2-6,d-9,v+12,18,9),e.fill(),e.fillStyle=c?o.isSprinkling?"#ffb8e8":o.isPinching?"#ffe07d":"#a8e6ff":o.isGrabbing?"#7bf5cc":o.isPinching?"#ffe07d":"#c7e8dd",e.textAlign="center",e.textBaseline="middle",e.fillText(g,u,d),e.restore()}}}function kc(n,t,e){return n<t?t:n>e?e:n}class BE{constructor({scene:t,camera:e,tree:i,vfx:s,fairyDust:r,dom:o}){this.scene=t,this.camera=e,this.tree=i,this.vfx=s,this.fairyDust=r,this.dom=o,this.raycaster=new f2,this.phase="INTRO_SCATTERED",this.introPullStartNy=.5,this.introPullProgress=0,this.visualPullLift=0,this.introReleaseLift=0,this.introFormElapsed=0,this.introSource=null,this.introHandId=null,this.introFrozen=!1,this.introFrozenSince=0,this.decorateHand="Right",this.rotateHandId=null,this.lastHandTickMs=0,this.mouseRotating=!1,this.mouseRotateLastNx=.5,this.rotatePointerState={visible:!1,x:.5,y:.5,angle:0},this.selectedColor=Ql.find(a=>a.id==="pearl")||Ql[0],this.selectedTheme=Ko[0],this.uiGroup=new Me,this.uiGroup.visible=!1,this.scene.add(this.uiGroup),this.uiRevealProgress=0,this.swatchItems=[],this.trayItems=[],this.placedOrnaments=[],this.returningOrnaments=[],this.previewMeshes={},this.activePreviewMesh=null,this.hoveredSwatch=null,this.lastHoveredSwatch=null,this.lastHoveredSwatchAt=0,this.hoveredTray=null,this.hoveredPlaced=null,this.lockedHover=null,this.recentHover=null,this.activeDrag=null,this.twoHandScaleActive=!1,this.twoHandScaleStartDist=.2,this.twoHandScaleStartValue=1,this.fairyDustMode=!1,this.lastDustEmitMs=0,this.spectrumDragging=!1,this.pointerState={visible:!1,x:.5,y:.5,isPinching:!1,isSprinkling:!1,pinchStrength:0,lockedTarget:!1,source:"mouse",frozen:!1},this._buildSwatches3D(),this._buildTray3D(),this._buildPreviews3D(),this._buildDOMLabels(),this.layoutUI(),this._syncHUD()}_buildSwatches3D(){this.swatchGroup=new Me,this.uiGroup.add(this.swatchGroup);const t=new Ye(.095,24,20),e=new pn(.132,.013,12,32);Ql.forEach((i,s)=>{const r=new Me,o=new uu({color:new Ut(i.hex),emissive:new Ut(i.emissive),emissiveIntensity:.52,metalness:i.metalness*.85,roughness:i.roughness,clearcoat:1,clearcoatRoughness:.08}),a=new dt(t,o);r.add(a);const c=new Gc({map:P0(),color:new Ut(i.glow||i.hex),transparent:!0,opacity:.32,blending:Zn,depthWrite:!1}),l=new Yu(c);l.scale.set(.46,.46,1),r.add(l);const h=new li({color:new Ut(i.glow||"#ffffff"),transparent:!0,opacity:0,depthWrite:!1}),u=new dt(e,h);r.add(u),this.swatchGroup.add(r),this.swatchItems.push({index:s,colorDef:i,group:r,orb:a,halo:l,ring:u,basePos:new L,screenPos:{x:0,y:0},currentScale:1,labelEl:null})})}setTraySet(t){return this.activeDrag?!1:(this.traySetIndex=(t%dn.length+dn.length)%dn.length,this.trayGroup&&this.uiGroup.remove(this.trayGroup),this.trayItems=[],this.hoveredTray=null,this.lockedHover=null,this._buildTray3D(),this._buildDOMLabels(),this.layoutUI(),this._paintTraySetName(),!0)}_paintTraySetName(){const t=document.getElementById("trayset-name"),e=this.traySetIndex||0;t&&(t.textContent=`${dn[e].label}　${e+1}/${dn.length}`)}_hitTestDomButton(t,e){const i=t*window.innerWidth,s=e*window.innerHeight,r=8,o=document.querySelectorAll(".top-actions button, #backdrop-panel.is-open button, #card-modal.is-open button, #video-rec.is-open button");for(const a of o){if(a.disabled||a.hidden)continue;const c=a.getBoundingClientRect();if(c.width>0&&i>=c.left-r&&i<=c.right+r&&s>=c.top-r&&s<=c.bottom+r)return a}return null}_handleDomButtons(t,e,i){const s=this.activeDrag?null:this._hitTestDomButton(t,e);if(this._hoverBtn&&this._hoverBtn!==s&&this._hoverBtn.classList.remove("hand-hover"),this._hoverBtn=s,clearTimeout(this._hoverBtnTimer),!s||(s.classList.add("hand-hover"),this._hoverBtnTimer=setTimeout(()=>s.classList.remove("hand-hover"),500),!i))return!1;const r=performance.now();return r-(this._domPressAt||0)<600?!0:(this._domPressAt=r,s.id==="photo-btn"||s.id==="backdrop-own"?(this._showHint("選檔案要用滑鼠或手指點一下（瀏覽器的規定，手勢打不開）",3200),!0):(s.click(),!0))}_hitTestTrayArrows(t,e){const i=t*window.innerWidth,s=e*window.innerHeight;for(const[r,o]of[["trayset-next",1],["trayset-prev",-1]]){const a=document.getElementById(r)?.getBoundingClientRect();if(a&&a.width>0&&i>=a.left-16&&i<=a.right+16&&s>=a.top-16&&s<=a.bottom+16)return o}return 0}stepTraySet(t){const e=performance.now();return e-(this._traySetAt||0)<450||!this.setTraySet((this.traySetIndex||0)+t)?!1:(this._traySetAt=e,this._showHint(`裝飾盤：${dn[this.traySetIndex].label}`,1200),!0)}_buildTray3D(){this.trayGroup=new Me,this.uiGroup.add(this.trayGroup);const t=new pn(.185,.009,10,32);t.rotateX(Math.PI/2.6),dn[this.traySetIndex||0].types.forEach((e,i)=>{const s=new Me,r=Ao(e.id,this.selectedColor,{isPreview:!1,includeHitProxy:!1,scale:.66});s.add(r);const o=new li({color:"#a7d8ff",transparent:!0,opacity:.28,blending:Zn,depthWrite:!1}),a=new dt(t,o);a.position.y=-.195,s.add(a),this.trayGroup.add(s),this.trayItems.push({index:i,typeDef:e,group:s,ornament:r,pedestal:a,basePos:new L,screenPos:{x:0,y:0},currentScale:1,labelEl:null})})}_buildPreviews3D(){for(const t of la){const e=Ao(t.id,this.selectedColor,{isPreview:!0,includeHitProxy:!1,scale:1.04});e.visible=!1,this.scene.add(e),this.previewMeshes[t.id]=e}}addOrnamentTypes(t){for(const e of t){if(this.previewMeshes[e.id])continue;const i=Ao(e.id,this.selectedColor,{isPreview:!0,includeHitProxy:!1,scale:1.04});i.visible=!1,this.scene.add(i),this.previewMeshes[e.id]=i}}_buildDOMLabels(){this.dom.swatchLabels.innerHTML="";for(const t of this.swatchItems){const e=document.createElement("div");e.className="floating-item-label palette-tip-label",e.dataset.colorId=t.colorDef.id,e.textContent=t.colorDef.name,this.dom.swatchLabels.appendChild(e),t.labelEl=e}this.dom.trayLabels.innerHTML="";for(const t of this.trayItems){const e=document.createElement("div");e.className="floating-item-label tray-label",e.dataset.typeId=t.typeDef.id,e.textContent=t.typeDef.name,this.dom.trayLabels.appendChild(e),t.labelEl=e}this._refreshSwatchStyles()}screenToPlane(t,e,i=_i.uiPlaneZ){const s=this.camera.position.z-i,r=Math.tan(Ae.degToRad(this.camera.fov*.5))*s,o=r*this.camera.aspect;return new L((t*2-1)*o,this.camera.position.y-(e*2-1)*r,i)}worldToScreen(t){const e=t.clone().project(this.camera),i=(e.x+1)*.5,s=(1-e.y)*.5;return{nx:i,ny:s,x:i*window.innerWidth,y:s*window.innerHeight}}layoutUI(){const t=window.innerWidth/Math.max(1,window.innerHeight),e=t<1.15?[.056,.148]:t<1.45?[.058,.146]:_i.swatchColsNx,i=t<1.15?[.808,.922]:t<1.45?[.818,.922]:_i.trayColsNx;if(this.swatchItems.forEach((s,r)=>{const o=r%2,a=Math.floor(r/2),c=e[o]??.08,l=_i.swatchRowsNy[a]??.5,h=this.screenToPlane(c,l,_i.uiPlaneZ);s.basePos.copy(h),s.group.position.copy(h);const u=this.worldToScreen(h);s.screenPos=u,s.labelEl&&(s.labelEl.style.left=`${u.x}px`,s.labelEl.style.top=`${u.y+25}px`)}),this.trayItems.forEach((s,r)=>{const o=r%2,a=Math.floor(r/2),c=i[o]??.9,l=_i.trayRowsNy[a]??.5,h=this.screenToPlane(c,l,_i.uiPlaneZ);s.basePos.copy(h),s.group.position.copy(h);const u=this.worldToScreen(h);s.screenPos=u,s.labelEl&&(s.labelEl.style.left=`${u.x}px`,s.labelEl.style.top=`${u.y+44}px`)}),this.swatchItems.length&&this.dom.leftDock){const s=this.swatchItems[0].screenPos,r=this.swatchItems[1]?.screenPos||s,o=this.swatchItems[this.swatchItems.length-1].screenPos,a=Math.max(12,s.x-36),c=r.x+36,l=Math.max(142,c-a),h=Math.max(72,s.y-78),u=o.y-s.y+186;this.dom.leftDock.style.left=`${a}px`,this.dom.leftDock.style.top=`${h}px`,this.dom.leftDock.style.width=`${l}px`,this.dom.leftDock.style.height=`${u}px`,this.dom.paletteSpectrumDock&&(this.dom.paletteSpectrumDock.style.left=`${a+l+10}px`,this.dom.paletteSpectrumDock.style.top=`${h+8}px`,this.dom.paletteSpectrumDock.style.height=`${Math.max(180,u-16)}px`)}if(this.trayItems.length&&this.dom.rightDock){const s=this.trayItems[0].screenPos,r=this.trayItems[1]?.screenPos||s,o=this.trayItems[this.trayItems.length-1].screenPos,a=Math.max(18,s.x-48),c=Math.min(window.innerWidth-18,r.x+48),l=Math.max(184,c-a),h=Math.max(72,s.y-102),u=o.y-s.y+228;this.dom.rightDock.style.left=`${a}px`,this.dom.rightDock.style.top=`${h}px`,this.dom.rightDock.style.width=`${l}px`,this.dom.rightDock.style.height=`${u}px`;const d=document.getElementById("trayset-nav");d&&(d.style.left=`${a}px`,d.style.width=`${l}px`,d.style.top=`${Math.max(58,h-54)}px`),this.dom.fairyDustDock&&(this.dom.fairyDustDock.style.left=`${a}px`,this.dom.fairyDustDock.style.top=`${o.y+66}px`,this.dom.fairyDustDock.style.width=`${l}px`)}}_refreshSwatchStyles(){for(const t of this.swatchItems){const e=t.colorDef.id===this.selectedColor.id;t.ring.material.opacity=e?.96:0,t.halo.material.opacity=e?.72:.28,t.orb.material.emissiveIntensity=e?.95:.42,t.labelEl&&t.labelEl.classList.toggle("is-selected",e)}for(const t of this.trayItems)yp(t.ornament,this.selectedColor);this.dom.selectedColorDot&&this.dom.selectedColorName&&(this.dom.selectedColorDot.style.background=this.selectedColor.hex,this.dom.selectedColorDot.style.boxShadow=`0 0 12px ${this.selectedColor.glow||this.selectedColor.hex}`,this.dom.selectedColorName.textContent=this.selectedColor.name),this.dom.paletteColorDot&&this.dom.paletteColorName&&(this.dom.paletteColorDot.style.background=this.selectedColor.hex,this.dom.paletteColorDot.style.boxShadow=`0 0 12px ${this.selectedColor.glow||this.selectedColor.hex}`,this.dom.paletteColorName.textContent=this.selectedColor.name),this.dom.spectrumThumb&&(typeof this.selectedColor.hue=="number"?(this.dom.spectrumThumb.style.top=`${(this.selectedColor.hue*100).toFixed(1)}%`,this.dom.spectrumThumb.style.background=this.selectedColor.hex,this.dom.spectrumThumb.classList.add("is-active")):this.dom.spectrumThumb.classList.remove("is-active"))}selectCustomHue(t,e=!1){const i=J3(t);this.selectedColor=i,this._refreshSwatchStyles(),e||this._showHint(`已調出「${i.name}」— 下一個裝飾與亮粉將使用此色`,1600)}_hitTestSpectrumBar(t,e){if(!this.dom.hueSpectrumBar)return null;const i=this.dom.hueSpectrumBar.getBoundingClientRect();if(i.width<=0)return null;const s=t*window.innerWidth,r=e*window.innerHeight;return s>=i.left-24&&s<=i.right+24&&r>=i.top-12&&r<=i.bottom+12?Ae.clamp((r-i.top)/i.height,0,1):null}_spectrumHueAtY(t){if(!this.dom.hueSpectrumBar)return null;const e=this.dom.hueSpectrumBar.getBoundingClientRect();return e.height<=0?null:Ae.clamp((t*window.innerHeight-e.top)/e.height,0,1)}_triggerClapCelebration(){const t=["#ffe484","#ff94c8","#8ae8ff","#7ff2bc"];for(let e=0;e<4;e++){const i=sn.baseY+.6+e*1.25;setTimeout(()=>{this.vfx.emitRingPulse(new L(0,i,.25),t[e%t.length],1.7-e*.22,24)},e*110)}this._showHint("👏 拍手點亮星光波浪！",1800)}_showScaleBadge(t,e){if(!this.dom.scaleBadge)return;const i=new L;t.getWorldPosition(i);const s=this.worldToScreen(i);this.dom.scaleBadge.textContent=`${e.toFixed(2)}×`,this.dom.scaleBadge.style.left=`${s.x}px`,this.dom.scaleBadge.style.top=`${Math.max(52,s.y-46)}px`,this.dom.scaleBadge.classList.add("is-visible"),clearTimeout(this._scaleBadgeTimer),this._scaleBadgeTimer=setTimeout(()=>{this.dom.scaleBadge?.classList.remove("is-visible")},900)}applyOrnamentScale(t,e){if(!t)return;const i=Ae.clamp(e,ke.minOrnamentScale,ke.maxOrnamentScale);t.userData.baseScale=i,t.scale.setScalar(i),this.activeDrag?.mesh===t&&this.activePreviewMesh&&(this.activePreviewMesh.userData.baseScale=i),this._showScaleBadge(t,i)}handleMouseWheel(t){if(this.phase!=="DECORATING")return;const e=this.activeDrag?.mesh||this.hoveredPlaced;if(!e)return;const i=t<0?1.1:.91,s=e.userData.baseScale||1;this.applyOrnamentScale(e,s*i)}selectOrnamentColor(t){this.selectedColor=t,this._refreshSwatchStyles();const e=this.swatchItems.find(i=>i.colorDef.id===t.id);e&&this.vfx.emitRingPulse(e.group.position,t.glow||t.hex,.95,16),this._showHint(`已選擇「${t.name}」— 下一個裝飾將使用此顏色`,1800)}selectTreeTheme(t){this.selectedTheme=t,this.tree.setTheme(t),this._syncThemeButtons(),this._showHint(`樹體已切換為「${t.name}」（已掛裝飾維持原色）`,2e3)}_syncThemeButtons(){if(!this.dom.themeBar)return;this.dom.themeBar.querySelectorAll("[data-theme-id]").forEach(e=>{e.classList.toggle("is-active",e.dataset.themeId===this.selectedTheme.id)})}getDecorateHand(){return this.decorateHand}toggleDecorateHand(){this.decorateHand=this.decorateHand==="Right"?"Left":"Right",this.rotateHandId&&(this.rotateHandId=null,this.tree.endRotation(),this.rotatePointerState.visible=!1,this._updateRotateCursorDOM());const t=this.decorateHand==="Right"?"已切換：右手 🤏 裝飾 · 左手 ✊ 握拳轉腕旋樹":"已切換：左手 🤏 裝飾 · 右手 ✊ 握拳轉腕旋樹";return this._showHint(t,2400),this.decorateHand}setFairyDustMode(t){this.fairyDustMode=!!t,this.dom.fairyDustBtn&&this.dom.fairyDustBtn.classList.toggle("is-active",this.fairyDustMode),this.fairyDustMode?this._showHint(`✨ 仙子粉模式已開啟（目前顏色：${this.selectedColor.name}）— 揮手或拖曳即可灑粉！`,2400):this._showHint("已切回掛裝飾模式（比 ✌️ 仍可隨時直接灑粉）",1800)}toggleFairyDustMode(){return this.setFairyDustMode(!this.fairyDustMode),this.fairyDustMode}_emitFairyDustAt(t,e,i,s=1){if(!this.fairyDust)return;const r=Math.max(16,30/Math.max(.7,s));if(i-this.lastDustEmitMs<r)return;this.lastDustEmitMs=i;const o=this.screenToPlane(t,e,_i.uiPlaneZ-.35),a=new et(t*2-1,-(e*2-1));this.raycaster.setFromCamera(a,this.camera);const c=this.raycaster.intersectObjects(this.tree.getSurfaceColliders(),!1);if(c.length>0){const l=c[0],h=l.face?l.face.normal.clone().transformDirection(l.object.matrixWorld).normalize():new L(l.point.x,.2,l.point.z).normalize(),u=Math.round(Ae.clamp(12*s,8,26));this.fairyDust.sprinkleOnTree(o,l.point,h,this.selectedColor,u)}else{const l=Math.round(Ae.clamp(5*s,4,12));this.fairyDust.sprinkleInAir(o,this.selectedColor,l)}}clearOrnaments(){this.activeDrag&&(this._hidePreview(),this.activeDrag.mode==="new"&&this.activeDrag.mesh.parent?.remove(this.activeDrag.mesh),this.activeDrag=null);for(const t of this.placedOrnaments)t.parent?.remove(t);this.placedOrnaments=[];for(const t of this.returningOrnaments)t.mesh.parent?.remove(t.mesh);this.returningOrnaments=[],this.fairyDust?.clear(),this._showHint("已清除所有裝飾與仙子粉",1500)}exportOrnaments(){return this.placedOrnaments.map(t=>({type:t.userData.type,colorDef:{...t.userData.colorDef},p:t.position.toArray(),q:t.quaternion.toArray(),s:t.userData.baseScale||1,top:!!t.userData.isTreeTop}))}importOrnaments(t,e=140){let i=0;for(const s of t){const r=Ao(s.type,s.colorDef,{isPreview:!1,includeHitProxy:!0,scale:1});r.userData.baseScale=s.s,r.userData.isTreeTop=s.top,r.position.fromArray(s.p),r.quaternion.fromArray(s.q),r.scale.setScalar(1e-4),r.visible=!1,this.tree.ornamentContainer.add(r);const o=()=>{r.parent&&(r.visible=!0,r.userData.popProgress=0,this.placedOrnaments.push(r))};e>0?setTimeout(o,i*e):o(),i++}return i}autoBloom(){return this.phase!=="INTRO_SCATTERED"?!1:(this.phase="INTRO_FORMING",this.introFormElapsed=0,this.introReleaseLift=1,this.tree.setReleaseBoost(1),this.introSource=null,this.introHandId=null,this._syncHUD(),!0)}replayIntro(){this.clearOrnaments(),this.phase="INTRO_SCATTERED",this.introPullProgress=0,this.visualPullLift=0,this.introReleaseLift=0,this.introFormElapsed=0,this.introHandId=null,this.rotateHandId=null,this.uiRevealProgress=0,this.uiGroup.visible=!1,this.tree.resetRotation(),this.tree.setPullLift(0),this.tree.setReleaseBoost(0),this.tree.setFormProgress(0),this.rotatePointerState.visible=!1,this._updateRotateCursorDOM(),this._syncHUD()}handleHandFrame(t){const e=t.nowMs??performance.now(),i=this.lastHandTickMs?Math.min(.08,Math.max(.008,(e-this.lastHandTickMs)/1e3)):.033;this.lastHandTickMs=e;let s;Array.isArray(t.hands)?s=t.hands.map(_=>({..._,physicalHand:_.physicalHand||(_.id==="Left"||_.id==="Right"?_.id:this.decorateHand)})):t.detected?s=[{id:t.id||this.decorateHand,physicalHand:t.physicalHand||this.decorateHand,indexPos:t.indexPos,pinchPos:t.pinchPos,palmPos:t.palmPos||t.pinchPos||t.indexPos,isPinching:!!t.isPinching,pinchJustStarted:!!t.pinchJustStarted,pinchJustEnded:!!t.pinchJustEnded,pinchRatio:t.pinchRatio??1,isGrabbing:!!t.isGrabbing,grabJustStarted:!!t.grabJustStarted,grabJustEnded:!!t.grabJustEnded,wristDelta:t.wristDelta||0}]:s=[];const r=this.decorateHand==="Right"?"Left":"Right",o=this.phase==="INTRO_SCATTERED"||this.phase==="INTRO_PULLING";this.phase==="DECORATING"&&t.twoHand?.clapFired&&!this.activeDrag&&this._triggerClapCelebration();let a=null;const c=this.phase==="DECORATING"?s.find(_=>_.physicalHand===r):null;if(this.phase==="DECORATING"){if(c&&c.isGrabbing){if(a=c,this.rotateHandId!==c.id){this.rotateHandId=c.id;const _=r==="Left"?"左手":"右手";this._showHint(`${_}已握拳抓樹 — 轉動手腕旋轉聖誕樹`,1600)}Math.abs(a.wristDelta)>5e-4?this.tree.applyRotationDelta(a.wristDelta,i):this.tree.isRotating=!0,this.rotatePointerState={visible:!0,x:a.palmPos.x,y:a.palmPos.y,angle:this.tree.group.rotation.y}}else this.rotateHandId?(this.rotateHandId=null,this.tree.endRotation()):this.tree.isRotating&&!this.mouseRotating&&this.tree.endRotation(),this.rotatePointerState.visible=!1;this._updateRotateCursorDOM()}else this.rotateHandId&&(this.rotateHandId=null,this.tree.endRotation()),this.rotatePointerState.visible=!1,this._updateRotateCursorDOM();let l=null;if(o?this.phase==="INTRO_PULLING"&&this.introSource==="hand"&&this.introHandId?l=s.find(_=>_.id===this.introHandId)||s[0]||null:l=s.find(_=>_.isPinching)||s.find(_=>_.physicalHand===this.decorateHand)||s[0]||null:this.phase==="DECORATING"&&(l=s.find(_=>_.physicalHand===this.decorateHand)||null),!l){if(this.activeDrag&&this.activeDrag.source==="hand"){this.activeDrag.frozen||(this.activeDrag.frozen=!0,this.activeDrag.frozenSince=e,rs(this.activeDrag.mesh,!0,"#ffcb6b"),this._showHint("暫時追蹤不到手，已凍結裝飾位置…",2500)),this.pointerState.frozen=!0,this._updateCursorDOM();return}if(this.phase==="INTRO_PULLING"&&this.introSource==="hand"){this.introFrozen||(this.introFrozen=!0,this.introFrozenSince=e),this.pointerState.frozen=!0,this._updateCursorDOM();return}this.pointerState.visible=!1,this.pointerState.frozen=!1,this._clearHoverStates(),this._updateCursorDOM();return}const{id:h,indexPos:u,preSqueezeIndexPos:d,pinchPos:f,sprinklePos:g,isPinching:v,pinchJustStarted:m,pinchJustEnded:p,pinchStrength:S=0,isSprinkling:y,sprinkleIntensity:x=1}=l;if(this.activeDrag&&this.activeDrag.source==="hand"&&this.activeDrag.frozen&&(this.activeDrag.frozen=!1,this.activeDrag.resumeGraceUntil=e+170,rs(this.activeDrag.mesh,!1),this._showHint("已恢復手部追蹤，繼續拖曳",1100)),this.phase==="INTRO_PULLING"&&this.introFrozen&&(this.introFrozen=!1),this.phase==="DECORATING"&&this.activeDrag&&this.activeDrag.source==="hand"&&c&&c.isPinching&&!c.isGrabbing){const _=Math.max(.04,Math.hypot(f.x-c.pinchPos.x,f.y-c.pinchPos.y));if(!this.twoHandScaleActive)this.twoHandScaleActive=!0,this.twoHandScaleStartDist=_,this.twoHandScaleStartValue=this.activeDrag.mesh.userData.baseScale||1,this._showHint("雙手捏拉縮放裝飾中…",1300);else{const O=_/Math.max(.05,this.twoHandScaleStartDist);this.applyOrnamentScale(this.activeDrag.mesh,this.twoHandScaleStartValue*O)}const D=(f.x+c.pinchPos.x)*.5,N=(f.y+c.pinchPos.y)*.5;this._updateDragPosition(D,N,!1),this.pointerState={visible:!0,x:D,y:N,isPinching:!0,isSprinkling:!1,source:"hand",frozen:!1},this._updateCursorDOM();return}else this.twoHandScaleActive&&(this.twoHandScaleActive=!1);const P=g||u,T=P.x<.21||P.x>.76,R=this.phase==="DECORATING"&&!this.activeDrag&&!T&&(y||this.fairyDustMode&&!v),C=R?P:f||u,w=this.phase==="DECORATING"&&!this.activeDrag&&!R&&(this.hoveredTray?.typeDef?.name||this.hoveredSwatch?.colorDef?.name)||"";if(this.pointerState={visible:!0,x:C.x,y:C.y,isPinching:v,isSprinkling:R,pinchStrength:S,lockedTarget:!!w,targetLabel:w,source:"hand",frozen:!1},this._updateCursorDOM(),R){this._emitFairyDustAt(C.x,C.y,e,x),this._clearHoverStates();return}if(!this._handleDomButtons(C.x,C.y,m)){if(v||(this.spectrumDragging=!1),this.phase==="DECORATING"&&v&&!this.activeDrag){let _=this._hitTestSpectrumBar(f.x,f.y);if(_===null&&this.spectrumDragging&&(_=this._spectrumHueAtY(f.y)),_!==null){this.spectrumDragging=!0,this.selectCustomHue(_,!m);return}}if(m&&this.phase==="DECORATING"&&!this.activeDrag){const _=this._hitTestTrayArrows(f.x,f.y);if(_){this.stepTraySet(_);return}}if(m){let _=f;d&&Math.hypot((f.x-d.x)*window.innerWidth,(f.y-d.y)*window.innerHeight)<=55&&(_=d),this._onPinchStart(f.x,f.y,"hand",e,_,h)}else if(v)this._onPinchMove(f.x,f.y,"hand",e);else if(p){if(this.activeDrag&&e<this.activeDrag.resumeGraceUntil)return;this._onPinchEnd(f.x,f.y,"hand",e)}else this.activeDrag&&this.activeDrag.source==="hand"&&e>=this.activeDrag.resumeGraceUntil?this._onPinchEnd(f.x,f.y,"hand",e):this.phase==="INTRO_PULLING"&&this.introSource==="hand"?this._onPinchEnd(f.x,f.y,"hand",e):this._onPointerHover(f.x,f.y,"hand",e)}}handleMouseMove(t,e,i,s){if(this.mouseRotating&&i){const r=t-this.mouseRotateLastNx;this.mouseRotateLastNx=t,this.tree.applyRotationDelta(r*5.2,.016),this.rotatePointerState={visible:!0,x:t,y:e,angle:this.tree.group.rotation.y},this._updateRotateCursorDOM();return}if(this.fairyDustMode&&i&&this.phase==="DECORATING"&&!this.activeDrag){this.pointerState={visible:!0,x:t,y:e,isPinching:!1,isSprinkling:!0,source:"mouse",frozen:!1},this._updateCursorDOM(),this._emitFairyDustAt(t,e,s);return}this.pointerState={visible:!0,x:t,y:e,isPinching:i,isSprinkling:!1,source:"mouse",frozen:!1},this._updateCursorDOM(),i?this._onPinchMove(t,e,"mouse",s):this._onPointerHover(t,e,"mouse",s)}handleMouseDown(t,e,i,s=!1){if(s&&this.phase==="DECORATING"){this.mouseRotating=!0,this.mouseRotateLastNx=t,this.tree.isRotating=!0;return}this.pointerState={visible:!0,x:t,y:e,isPinching:!0,isSprinkling:!1,source:"mouse",frozen:!1},this._updateCursorDOM();const r=this._onPinchStart(t,e,"mouse",i,{x:t,y:e},null);if(!r&&this.fairyDustMode&&this.phase==="DECORATING"&&!this.activeDrag){this.pointerState.isSprinkling=!0,this.pointerState.isPinching=!1,this._updateCursorDOM(),this._emitFairyDustAt(t,e,i);return}!r&&this.phase==="DECORATING"&&!this.activeDrag&&(this.mouseRotating=!0,this.mouseRotateLastNx=t,this.tree.isRotating=!0)}handleMouseUp(t,e,i){if(this.mouseRotating){this.mouseRotating=!1,this.tree.endRotation(),this.rotatePointerState.visible=!1,this._updateRotateCursorDOM();return}this.pointerState.isPinching=!1,this.pointerState.isSprinkling=!1,this._updateCursorDOM(),this._onPinchEnd(t,e,"mouse",i)}_hitTestTreeThemeButton(t,e){if(!this.dom.themeBar)return null;const i=t*window.innerWidth,s=e*window.innerHeight,r=this.dom.themeBar.querySelectorAll("[data-theme-id]");for(const o of r){const a=o.getBoundingClientRect();if(i>=a.left-12&&i<=a.right+12&&s>=a.top-16&&s<=a.bottom+18)return Ko.find(c=>c.id===o.dataset.themeId)||null}return null}_hitTestSwatch(t,e,i=30,s=null){const r=t*window.innerWidth,o=e*window.innerHeight;let a=null,c=i;for(const l of this.swatchItems){const h=Math.hypot(r-l.screenPos.x,o-l.screenPos.y);h<c&&(c=h,a=l)}if(s&&a&&a!==s){const l=Math.hypot(r-s.screenPos.x,o-s.screenPos.y);if(l<=i+4&&c>l-ke.hoverSwitchHysteresisPx)return s}return a}_hitTestFairyDustButton(t,e){if(!this.dom.fairyDustBtn)return!1;const i=this.dom.fairyDustBtn.getBoundingClientRect(),s=t*window.innerWidth,r=e*window.innerHeight;return s>=i.left-10&&s<=i.right+10&&r>=i.top-10&&r<=i.bottom+10}_hitTestTray(t,e,i=43,s=null){const r=t*window.innerWidth,o=e*window.innerHeight;let a=null,c=i;for(const l of this.trayItems){const h=Math.hypot(r-l.screenPos.x,o-l.screenPos.y);h<c&&(c=h,a=l)}if(s&&a&&a!==s){const l=Math.hypot(r-s.screenPos.x,o-s.screenPos.y);if(l<=i+4&&c>l-ke.hoverSwitchHysteresisPx)return s}return a}_hitTestPlacedOrnament(t,e){if(this.placedOrnaments.length===0)return null;const i=new et(t*2-1,-(e*2-1));this.raycaster.setFromCamera(i,this.camera);const s=[];for(const d of this.placedOrnaments)d.traverse(f=>{f.userData?.isHitProxy&&s.push(f)});const r=this.raycaster.intersectObjects(s,!1);if(r.length>0)return r[0].object.userData.ornamentRoot;const o=t*window.innerWidth,a=e*window.innerHeight;let c=null,l=24,h=-1/0;const u=new L;for(const d of this.placedOrnaments){d.getWorldPosition(u);const f=this.worldToScreen(u),g=Math.hypot(o-f.x,a-f.y);g<l&&u.z>h-.5&&(l=g,h=u.z,c=d)}return c}_raycastTreeSurface(t,e,i){const s=new et(t*2-1,-(e*2-1));this.raycaster.setFromCamera(s,this.camera);const r=this.tree.getTopPosition(),o=this.worldToScreen(r),a=t*window.innerWidth,c=e*window.innerHeight;if(Math.hypot(a-o.x,c-o.y)<=(i==="star"?54:30))return{position:r.clone(),quaternion:new gs,normal:new L(0,.35,1).normalize(),isTreeTop:!0};const u=this.raycaster.intersectObjects(this.tree.getSurfaceColliders(),!1);if(u.length===0)return null;const d=u[0];if((d.object.name==="treeTopCollider"||d.point.y>=sn.topY-.32)&&(i==="star"||d.object.name==="treeTopCollider"))return{position:r.clone(),quaternion:new gs,normal:new L(0,.35,1).normalize(),isTreeTop:!0};const g=d.face?d.face.normal.clone().transformDirection(d.object.matrixWorld).normalize():new L(d.point.x,.2,d.point.z).normalize(),v=i==="bauble"?.12:.1,m=d.point.clone().addScaledVector(g,v),p=Math.atan2(g.x,g.z),S=i==="bauble"?0:-.14,y=new di(S,p,0,"YXZ"),x=new gs().setFromEuler(y);return{position:m,quaternion:x,normal:g,isTreeTop:!1}}_clearHoverStates(){this.hoveredPlaced&&(rs(this.hoveredPlaced,!1),this.hoveredPlaced=null),this.hoveredSwatch=null,this.hoveredTray=null,this.lockedHover=null}_onPointerHover(t,e,i,s){if(this.phase==="INTRO_SCATTERED"){const u=Math.hypot(t-.5,e-.52)<.26;this.dom.introOrbHint&&this.dom.introOrbHint.classList.toggle("is-hovering",u);return}if(this.phase!=="DECORATING"||this.activeDrag)return;const r=31,o=44,a=this._hitTestSwatch(t,e,r,this.hoveredSwatch),c=a?null:this._hitTestTray(t,e,o,this.hoveredTray),l=a||c?null:this._hitTestPlacedOrnament(t,e);this.hoveredSwatch=a,this.hoveredTray=c,this.hoveredPlaced&&this.hoveredPlaced!==l&&rs(this.hoveredPlaced,!1),this.hoveredPlaced=l,l&&rs(l,!0,"#ffffff")}_onPinchStart(t,e,i,s,r,o=null){if(this.phase==="INTRO_SCATTERED")return Math.hypot(t-.5,e-.52)<.36?(this.phase="INTRO_PULLING",this.introSource=i,this.introHandId=o,this.introPullStartNy=e,this.introPullProgress=0,this.introFrozen=!1,this._syncHUD(),!0):!1;if(this.phase!=="DECORATING")return!1;if(this.activeDrag)return!0;const a=r?r.x:t,c=r?r.y:e,l=this._hitTestSpectrumBar(a,c)??this._hitTestSpectrumBar(t,e);if(l!==null)return this.selectCustomHue(l,!1),!0;const h=this._hitTestSwatch(a,c,32)||this._hitTestSwatch(t,e,30);if(h)return this.selectOrnamentColor(h.colorDef),!0;if(i==="hand"&&this.dom.themeBar){const f=this._hitTestTreeThemeButton(a,c)||this._hitTestTreeThemeButton(t,e);if(f)return this.selectTreeTheme(f),!0}if(i==="hand"&&(this._hitTestFairyDustButton(a,c)||this._hitTestFairyDustButton(t,e)))return this.toggleFairyDustMode(),!0;const u=this._hitTestTray(a,c,44)||this._hitTestTray(t,e,40);if(u){this.fairyDustMode&&this.setFairyDustMode(!1);const f=this.screenToPlane(t,e,_i.uiPlaneZ),g=Ao(u.typeDef.id,this.selectedColor,{isPreview:!1,includeHitProxy:!0,scale:1});return g.position.copy(u.group.position),this.scene.add(g),this._clearHoverStates(),this.activeDrag={mode:"new",source:i,handId:o,type:u.typeDef.id,colorDef:{...this.selectedColor},mesh:g,trayIndex:u.index,originalLocalPos:null,originalLocalQuat:null,originalIsTreeTop:!1,validPlacement:null,frozen:!1,frozenSince:0,resumeGraceUntil:0,lastTrailPos:f.clone()},this._updateDragPosition(t,e,!0),!0}const d=this.fairyDustMode?null:this._hitTestPlacedOrnament(t,e)||(r?this._hitTestPlacedOrnament(r.x,r.y):null);if(d){const f=Math.max(0,this.trayItems.findIndex(m=>m.typeDef.id===d.userData.type));this._clearHoverStates(),rs(d,!1);const g=d.position.clone(),v=d.quaternion.clone();return this.scene.attach(d),this.activeDrag={mode:"reposition",source:i,handId:o,type:d.userData.type,colorDef:{...d.userData.colorDef},mesh:d,trayIndex:f,originalLocalPos:g,originalLocalQuat:v,originalIsTreeTop:!!d.userData.isTreeTop,validPlacement:null,frozen:!1,frozenSince:0,resumeGraceUntil:0,lastTrailPos:d.position.clone()},this._showHint(`已拿起「${d.userData.colorDef.name}」裝飾，移至新位置鬆手即可擺放`,1800),this._updateDragPosition(t,e,!1),!0}return!1}_onPinchMove(t,e,i,s){if(this.phase==="INTRO_PULLING"){if(this.introSource&&this.introSource!==i)return;const o=Math.max(0,this.introPullStartNy-e)/ke.introPullThreshold,a=o<=1?o:1+Math.tanh((o-1)*.65)*.38;if(this.introPullProgress=a,a>.06){const c=this.screenToPlane(t,e,.5);this.vfx.emitDragTrail(c,"#ffe494",.7+Math.min(1.2,a))}this._updateIntroProgressDOM();return}!this.activeDrag||this.activeDrag.source!==i||this.activeDrag.frozen||this._updateDragPosition(t,e,!1)}_updateDragPosition(t,e,i){const s=this.activeDrag;if(!s)return;const r=this._raycastTreeSurface(t,e,s.type);s.validPlacement=r;const o=this.previewMeshes[s.type];r?(yp(o,s.colorDef),o.position.copy(r.position),o.quaternion.copy(r.quaternion),o.visible=!0,this.activePreviewMesh=o):this._hidePreview();const a=r?r.position.z+.58:_i.uiPlaneZ,c=this.screenToPlane(t,e,a);i?s.mesh.position.copy(c):s.mesh.position.lerp(c,.42);const l=s.mesh.position.distanceTo(s.lastTrailPos);l>.04&&(this.vfx.emitDragTrail(s.mesh.position,s.colorDef.glow||s.colorDef.hex,Math.min(2.2,l*8)),s.lastTrailPos.copy(s.mesh.position))}_onPinchEnd(t,e,i,s){if(this.phase==="INTRO_PULLING"){if(this.introSource&&this.introSource!==i)return;this.introPullProgress>=ke.introPullTriggerRatio?(this.phase="INTRO_FORMING",this.introFormElapsed=0,this.introReleaseLift=Math.max(this.visualPullLift,this.introPullProgress),this.tree.setReleaseBoost(Math.min(1.25,.45+this.introReleaseLift*.65)),this.introSource=null,this.introHandId=null,this.vfx.emitRingPulse(new L(0,.35+this.introReleaseLift*.6,.4),"#ffe492",1.45,24),this._syncHUD()):(this.phase="INTRO_SCATTERED",this.introSource=null,this.introHandId=null,this._showHint("再向上拉高一點並放開，就能聚合聖誕樹",2200),this._syncHUD());return}if(!this.activeDrag||this.activeDrag.source!==i)return;const r=this.activeDrag;this.activeDrag=null,this._hidePreview(),rs(r.mesh,!1),r.validPlacement?(r.mesh.position.copy(r.validPlacement.position),r.mesh.quaternion.copy(r.validPlacement.quaternion),this.tree.ornamentContainer.attach(r.mesh),r.mesh.userData.isTreeTop=r.validPlacement.isTreeTop,r.mesh.userData.popProgress=0,r.mode==="new"&&this.placedOrnaments.push(r.mesh),this.vfx.emitPlacementBurst(r.validPlacement.position,r.validPlacement.normal,r.colorDef.glow||r.colorDef.hex),r.validPlacement.isTreeTop&&this._showHint("已掛上樹頂！",1400)):this._returnOrnamentToTray(r)}_returnOrnamentToTray(t){if(t.mode==="reposition"){const i=this.placedOrnaments.indexOf(t.mesh);i!==-1&&this.placedOrnaments.splice(i,1)}t.mesh.parent!==this.scene&&this.scene.attach(t.mesh);const e=this.trayItems[t.trayIndex]||this.trayItems[0];this.returningOrnaments.push({mesh:t.mesh,startPos:t.mesh.position.clone(),targetPos:e.group.position.clone(),progress:0,removeOnFinish:!0}),this._showHint("在樹外鬆手，裝飾已回到盤中",1400)}_cancelFrozenDragSafely(){if(!this.activeDrag)return;const t=this.activeDrag;this.activeDrag=null,this._hidePreview(),rs(t.mesh,!1),t.mode==="reposition"&&t.originalLocalPos?(this.tree.ornamentContainer.attach(t.mesh),this.returningOrnaments.push({mesh:t.mesh,startPos:t.mesh.position.clone(),targetPos:t.originalLocalPos.clone(),targetQuat:t.originalLocalQuat?.clone(),progress:0,removeOnFinish:!1}),this._showHint("長時間未偵測到手部，裝飾已還原至原位",2e3)):this._returnOrnamentToTray(t)}_hidePreview(){this.activePreviewMesh&&(this.activePreviewMesh.visible=!1,this.activePreviewMesh=null)}update(t,e,i){if(this.phase==="INTRO_SCATTERED")(this.visualPullLift>.001||this.introPullProgress>.001)&&(this.introPullProgress=Math.max(0,this.introPullProgress-t*3.2),this.visualPullLift+=(this.introPullProgress-this.visualPullLift)*Math.min(1,t*10),this.tree.setPullLift(this.visualPullLift),this._updateIntroProgressDOM());else if(this.phase==="INTRO_PULLING")this.introFrozen?i-this.introFrozenSince>ke.trackingCancelMs&&(this.introFrozen=!1,this.phase="INTRO_SCATTERED",this.introSource=null,this.introHandId=null,this._syncHUD()):(this.visualPullLift+=(this.introPullProgress-this.visualPullLift)*Math.min(1,t*15),this.tree.setPullLift(this.visualPullLift));else if(this.phase==="INTRO_FORMING"){this.introFormElapsed+=t;const s=Ae.clamp(this.introFormElapsed/ke.introFormDurationSec,0,1);this.tree.setFormProgress(s),this.visualPullLift=this.introReleaseLift*Math.pow(1-s,1.35),this.tree.setPullLift(this.visualPullLift),s>=1&&(this.phase="DECORATING",this.tree.setPullLift(0),this.tree.setReleaseBoost(0),this.uiGroup.visible=!this.hideUI,this.uiRevealProgress=0,this.vfx.emitRingPulse(this.tree.getTopPosition(),"#ffe492",1.55,26),this.layoutUI(),this._syncHUD(),this._showHint(this.pointerState?.source==="mouse"?"聖誕樹已喚醒！從右邊拖裝飾上樹；按住空白處左右拖可以旋轉樹":"聖誕樹已喚醒！一手選色掛裝飾，另一手握拳轉手腕可旋轉樹體",4200))}if(this.phase==="DECORATING"&&this.uiRevealProgress<1){this.uiRevealProgress=Math.min(1,this.uiRevealProgress+t*2.1);const s=1-Math.pow(1-this.uiRevealProgress,3);for(const r of this.swatchItems)r.group.position.x=r.basePos.x-(1-s)*1.1;for(const r of this.trayItems)r.group.position.x=r.basePos.x+(1-s)*1.1}if(this.activeDrag?.frozen&&i-this.activeDrag.frozenSince>ke.trackingCancelMs&&this._cancelFrozenDragSafely(),this.uiGroup.visible){for(const s of this.swatchItems){const r=s.colorDef.id===this.selectedColor.id,o=this.hoveredSwatch===s||this.lockedHover?.item===s,a=r?1.2:o?1.18:1;s.currentScale+=(a-s.currentScale)*Math.min(1,t*14),s.group.scale.setScalar(s.currentScale),s.ring.rotation.z=e*(r?.9:.4),s.ring.material.opacity=r?.96:o?.68:0,s.orb.rotation.y=e*.55+s.index*.6,s.labelEl&&s.labelEl.classList.toggle("is-hovered",o)}for(const s of this.trayItems){const r=this.hoveredTray===s||this.lockedHover?.item===s,o=r?1.22:1;s.currentScale+=(o-s.currentScale)*Math.min(1,t*14),s.group.scale.setScalar(s.currentScale),s.typeDef.id==="bauble"||s.typeDef.id==="gift"?s.ornament.rotation.y=e*.72+s.index*.6:s.ornament.rotation.y=Math.sin(e*1.05+s.index)*.36,s.ornament.position.y=Math.sin(e*2.1+s.index*1.5)*.028,s.pedestal.material.opacity=r?.9:.26,s.labelEl&&s.labelEl.classList.toggle("is-selected",r)}}if(this.activePreviewMesh&&this.activePreviewMesh.visible){const r=(this.activeDrag?.mesh?.userData?.baseScale||1)*(1+.07*Math.sin(e*7));this.activePreviewMesh.scale.setScalar(r),this.activePreviewMesh.traverse(o=>{o.userData?.isPreviewRing&&(o.rotation.z=e*1.8,o.scale.setScalar(.92+.14*Math.sin(e*6)))})}if(this.activeDrag&&!this.activeDrag.frozen){this.activeDrag.mesh.rotation.y+=t*1.4;const s=this.activeDrag.mesh.userData.baseScale||1,r=this.twoHandScaleActive?s:s*1.08,o=this.activeDrag.mesh.scale.x;this.activeDrag.mesh.scale.setScalar(o+(r-o)*Math.min(1,t*12))}for(const s of this.placedOrnaments)if(this.activeDrag?.mesh!==s){if(s.userData.popProgress<1){s.userData.popProgress=Math.min(1,s.userData.popProgress+t*4.2);const r=s.userData.popProgress,o=1+Math.sin(r*Math.PI)*.24*(1-r*.4);s.scale.setScalar(s.userData.baseScale*o)}else{const r=this.hoveredPlaced===s?1.14:1,o=s.scale.x;s.scale.setScalar(o+(s.userData.baseScale*r-o)*Math.min(1,t*12))}s.userData.isTreeTop&&(s.rotation.y=Math.sin(e*.8)*.22)}for(let s=this.returningOrnaments.length-1;s>=0;s--){const r=this.returningOrnaments[s];r.progress=Math.min(1,r.progress+t*2.9);const o=1-Math.pow(1-r.progress,3);r.mesh.position.lerpVectors(r.startPos,r.targetPos,o),r.removeOnFinish?r.mesh.scale.setScalar(Math.max(.05,1-o*.88)):r.targetQuat&&(r.mesh.quaternion.slerp(r.targetQuat,o),r.mesh.scale.setScalar(1)),r.progress>=1&&(r.removeOnFinish?r.mesh.parent?.remove(r.mesh):(r.mesh.position.copy(r.targetPos),r.targetQuat&&r.mesh.quaternion.copy(r.targetQuat)),this.returningOrnaments.splice(s,1))}}_syncHUD(){const t=this.phase==="INTRO_SCATTERED"||this.phase==="INTRO_PULLING",e=this.phase==="DECORATING";this.dom.introOverlay?.classList.toggle("is-hidden",!t),this.dom.introOverlay?.classList.toggle("is-pulling",this.phase==="INTRO_PULLING"),this.dom.decoratingUI?.classList.toggle("is-visible",e),this.dom.dockBackdrops?.classList.toggle("is-visible",e),this._syncThemeButtons(),this._updateIntroProgressDOM()}_updateIntroProgressDOM(){if(!this.dom.introProgressFill)return;const t=Math.round(Ae.clamp(this.introPullProgress/ke.introPullTriggerRatio,0,1)*100);this.dom.introProgressFill.style.height=`${t}%`,this.dom.introLabel&&(this.phase==="INTRO_PULLING"?this.dom.introLabel.textContent=t>=100?"放開雙指，喚醒星光聖誕樹！":"繼續向上拉高星光…":this.dom.introLabel.textContent="用拇指與食指捏住星光向上拉（滑鼠亦可向上拖曳）")}_updateRotateCursorDOM(){const t=this.dom.rotateCursor;if(!t)return;t.classList.toggle("is-visible",this.rotatePointerState.visible),t.style.left=`${this.rotatePointerState.x*window.innerWidth}px`,t.style.top=`${this.rotatePointerState.y*window.innerHeight}px`;const e=Ae.radToDeg(this.rotatePointerState.angle);t.style.setProperty("--rot-deg",`${e.toFixed(1)}deg`)}_updateCursorDOM(){const t=this.dom.handCursor;if(!t)return;const e=this.pointerState.visible&&(this.pointerState.source==="hand"||this.pointerState.isPinching||this.pointerState.isSprinkling);if(t.classList.toggle("is-visible",e),t.classList.toggle("is-pinching",this.pointerState.isPinching),t.classList.toggle("is-sprinkling",!!this.pointerState.isSprinkling),t.classList.toggle("is-locked-target",!!this.pointerState.lockedTarget),t.classList.toggle("is-frozen",this.pointerState.frozen),t.style.left=`${this.pointerState.x*window.innerWidth}px`,t.style.top=`${this.pointerState.y*window.innerHeight}px`,t.style.setProperty("--cursor-color",this.selectedColor.glow||this.selectedColor.hex),t.style.setProperty("--pinch-scale",`${(1-(this.pointerState.pinchStrength||0)*.34).toFixed(3)}`),this.dom.cursorTargetTag){const i=this.pointerState.targetLabel||"";this.dom.cursorTargetTag.textContent=i,this.dom.cursorTargetTag.classList.toggle("is-visible",!!i&&e)}}_showHint(t,e=2e3){this.dom.toast&&(this.dom.toast.textContent=t,this.dom.toast.classList.add("is-visible"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.dom.toast.classList.remove("is-visible")},e))}getStateSnapshot(){return{phase:this.phase,decorateHand:this.decorateHand,fairyDustMode:this.fairyDustMode,settledFairyDust:this.fairyDust?.settledCount||0,selectedColor:this.selectedColor.id,selectedTheme:this.selectedTheme.id,treeRotationY:this.tree.group.rotation.y,activeDrag:this.activeDrag?{mode:this.activeDrag.mode,type:this.activeDrag.type,color:this.activeDrag.colorDef.id,uid:this.activeDrag.mesh.userData.uid,frozen:this.activeDrag.frozen,hasPreview:!!this.activeDrag.validPlacement}:null,placedOrnaments:this.placedOrnaments.map(t=>{const e=new L;return t.getWorldPosition(e),{uid:t.userData.uid,type:t.userData.type,color:t.userData.colorDef.id,scale:Number((t.userData.baseScale||1).toFixed(2)),isTreeTop:!!t.userData.isTreeTop,position:{x:Number(e.x.toFixed(3)),y:Number(e.y.toFixed(3)),z:Number(e.z.toFixed(3))},screen:this.worldToScreen(e)}}),swatches:this.swatchItems.map(t=>({id:t.colorDef.id,name:t.colorDef.name,screen:t.screenPos})),tray:this.trayItems.map(t=>({id:t.typeDef.id,name:t.typeDef.name,screen:t.screenPos})),treeTopScreen:this.worldToScreen(this.tree.getTopPosition())}}}const kE=`
  attribute vec3 aScatterPos;
  attribute vec3 aTreePos;
  attribute float aPhase;
  attribute float aSize;
  attribute float aRole;
  attribute float aDelay;

  uniform float uTime;
  uniform float uFormProgress;
  uniform float uPullLift;
  uniform float uReleaseBoost;
  uniform float uPixelRatio;

  varying float vRole;
  varying float vTwinkle;
  varying float vAlpha;

  void main() {
    vRole = aRole;

    // Gentle living nebula swirl while scattered
    float orbitAngle = uTime * (0.3 + 0.14 * sin(aPhase)) + aPhase;
    float breathe = 1.0 + 0.08 * sin(uTime * 1.4 + aPhase * 2.0);
    vec3 scatter = aScatterPos * breathe;

    // Subtle swirl around Y in scattered starlight state
    float cs = cos(orbitAngle * 0.25);
    float sn = sin(orbitAngle * 0.25);
    scatter = vec3(
      scatter.x * cs - scatter.z * sn,
      scatter.y + 0.08 * sin(uTime * 1.1 + aPhase),
      scatter.x * sn + scatter.z * cs
    );

    // Pull-up energy stretch during intro pinch-and-pull (continuous elastic stretch, never clamps dead)
    if (uPullLift > 0.001) {
      float liftNoise = 0.72 + 0.56 * fract(sin(aPhase * 43.17) * 43758.5453);
      float spiralTwist = uPullLift * 2.1 * (0.5 + 0.5 * liftNoise);
      float tc = cos(spiralTwist);
      float ts = sin(spiralTwist);
      vec2 xz = vec2(scatter.x * tc - scatter.z * ts, scatter.x * ts + scatter.z * tc);
      float squeeze = mix(1.0, 0.66, min(1.0, uPullLift));
      scatter.x = xz.x * squeeze;
      scatter.z = xz.y * squeeze;
      scatter.y = scatter.y * (1.0 + uPullLift * 1.45) + uPullLift * 1.25 * liftNoise;
    }

    // Zero-stall continuous convergence: EVERY particle starts blooming on frame 0 upon release
    // Lower particles lead slightly while upper particles glide right behind in one fluid ribbon
    float p = clamp(uFormProgress, 0.0, 1.0);
    float exponent = 0.62 + aDelay * 0.52;
    float localT = pow(p, exponent);
    // Smooth quintic-out finish so arrival into the tree silhouette feels weightless
    float inv = 1.0 - localT;
    float eased = 1.0 - inv * inv * inv;

    vec3 pos = mix(scatter, aTreePos, eased);

    // Fluid upward release carry-through + helical swirl mid-flight (zero dip or pause on release)
    float midFlight = sin(eased * 3.14159265);
    if (midFlight > 0.001) {
      float swirl = midFlight * (1.35 + aDelay * 1.15);
      float sc = cos(swirl);
      float ss = sin(swirl);
      pos.xz = vec2(pos.x * sc - pos.z * ss, pos.x * ss + pos.z * sc);
      pos.y += midFlight * (0.28 + 0.36 * uReleaseBoost);
    }

    // Gentle in-place shimmer once assembled
    float treeShimmer = 0.01 * sin(uTime * 1.6 + aPhase * 3.1);
    pos.y += treeShimmer * eased;

    // Slow twinkling brightness (crisp pinpoint shimmer)
    float slowWave = 0.5 + 0.5 * sin(uTime * (1.1 + 0.9 * fract(aPhase)) + aPhase * 6.2831);
    float sparkle = pow(slowWave, 2.8);
    vTwinkle = mix(0.42, 1.35, sparkle);

    // Extra brilliance while pulling upward
    vTwinkle += uPullLift * 0.3;

    // Subtle reveal wave as tree finishes assembling
    vAlpha = mix(0.92, 1.0, eased);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Fine, crisp pinpoint starlight sizing
    float sizePulse = 1.0 + 0.16 * sparkle + uPullLift * 0.1;
    float basePointSize = aSize * sizePulse * uPixelRatio;
    gl_PointSize = clamp(basePointSize * (76.0 / max(1.0, -mvPosition.z)), 1.5 * uPixelRatio, 8.5 * uPixelRatio);
  }
`,zE=`
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorAccent;
  uniform float uFormProgress;

  varying float vRole;
  varying float vTwinkle;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Razor-crisp pinpoint star core with a tight, delicate micro-halo
    float core = smoothstep(0.32, 0.04, dist);
    float microHalo = exp(-dist * dist * 22.0) * 0.42;
    float intensity = (core * 0.95 + microHalo) * vTwinkle;

    vec3 treeColor = uColorPrimary;
    if (vRole > 1.5) {
      treeColor = uColorAccent;
    } else if (vRole > 0.5) {
      treeColor = uColorSecondary;
    }

    // In scattered starlight intro, tint everything into warm celestial gold/ivory starlight
    vec3 introStarColor = mix(vec3(1.0, 0.9, 0.64), vec3(0.84, 0.92, 1.0), clamp(vRole * 0.4, 0.0, 1.0));
    vec3 finalColor = mix(introStarColor, treeColor, smoothstep(0.12, 0.85, uFormProgress));

    // Crisp bright center highlight
    finalColor = mix(finalColor, vec3(1.0, 0.99, 0.95), core * 0.58);

    float alpha = clamp((core * 0.92 + microHalo * 0.65) * vAlpha * min(1.15, vTwinkle), 0.0, 1.0);
    gl_FragColor = vec4(finalColor * (0.78 + 0.28 * vTwinkle), alpha * 0.88);
  }
`;function Co(n){const t=Ae.clamp(n,0,1),e=Math.pow(1-t,.92)*sn.baseRadius,r=(1-t*7%1)*.16*(1-t*.65);return Math.max(.06,e*(.9+r))}class HE{constructor(t=Ko[0]){this.group=new Me,this.ornamentContainer=new Me,this.group.add(this.ornamentContainer),this.currentTheme=t,this.rotationVelocity=0,this.isRotating=!1,this.targetPrimary=new Ut(t.primary),this.targetSecondary=new Ut(t.secondary),this.targetAccent=new Ut(t.accent),this._buildParticles(),this._buildColliderSurface(),this._buildIntroHaloAndGround()}_buildParticles(){const t=sn.particleCount,e=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t),r=new Float32Array(t),o=new Float32Array(t),a=new Float32Array(t);let c=20261225;const l=()=>(c=(c*1664525+1013904223)%4294967296,c/4294967296);for(let d=0;d<t;d++){const f=d*3,g=l(),v=l(),m=g*Math.PI*2,p=Math.acos(2*v-1),S=.25+Math.pow(l(),.65)*1.08;e[f]=S*Math.sin(p)*Math.cos(m),e[f+1]=S*Math.cos(p)*.85-.15,e[f+2]=S*Math.sin(p)*Math.sin(m);const y=l();let x,P,T,R,C,w;if(y<.76){const _=1-Math.sqrt(l()),D=Co(_),N=l()*Math.PI*2,O=1+.09*Math.sin(N*10+_*15),G=l()<.78,X=G?.82+.18*Math.pow(l(),.55):.25+.57*l(),H=D*X*O,K=-.09*X*(1-_);x=Math.cos(N)*H,P=sn.baseY+_*sn.height+K,T=Math.sin(N)*H,R=X>.91?1:0,C=G?.34+l()*.34:.24+l()*.24,w=_*.85+l()*.15}else if(y<.9){const _=l(),N=_*Math.PI*2*5.5+(l()-.5)*.18,O=Co(_)*(1.015+(l()-.5)*.045);x=Math.cos(N)*O,P=sn.baseY+_*sn.height+(l()-.5)*.05,T=Math.sin(N)*O,R=2,C=.42+l()*.42,w=_*.9}else if(y<.96)if(l()<.35){const D=l()*.14,N=l()*Math.PI*2,O=.12+l()*.18;x=Math.cos(N)*O,P=sn.baseY-.36+D*2.2,T=Math.sin(N)*O,R=2,C=.3+l()*.25,w=.08*l()}else{const D=l()*Math.PI*2,N=.45+Math.pow(l(),.72)*2.25;x=Math.cos(D)*N,P=sn.baseY-.34+(l()-.5)*.04,T=Math.sin(D)*N,R=1,C=.24+l()*.26,w=.15*l()}else{const _=.2+l()*.8,D=Co(_)*(1.03+l()*.16),N=l()*Math.PI*2;x=Math.cos(N)*D,P=sn.baseY+_*sn.height+(l()-.5)*.1,T=Math.sin(N)*D,R=2,C=.3+l()*.32,w=.75+l()*.25}i[f]=x,i[f+1]=P,i[f+2]=T,s[d]=l()*Math.PI*2,r[d]=C,o[d]=R,a[d]=w}const h=new Oe;h.setAttribute("position",new oe(i,3)),h.setAttribute("aScatterPos",new oe(e,3)),h.setAttribute("aTreePos",new oe(i,3)),h.setAttribute("aPhase",new oe(s,1)),h.setAttribute("aSize",new oe(r,1)),h.setAttribute("aRole",new oe(o,1)),h.setAttribute("aDelay",new oe(a,1)),this.uniforms={uTime:{value:0},uFormProgress:{value:0},uPullLift:{value:0},uReleaseBoost:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uColorPrimary:{value:this.targetPrimary.clone()},uColorSecondary:{value:this.targetSecondary.clone()},uColorAccent:{value:this.targetAccent.clone()}};const u=new Jn({uniforms:this.uniforms,vertexShader:kE,fragmentShader:zE,transparent:!0,depthWrite:!1,blending:Zn});this.points=new Ec(h,u),this.points.frustumCulled=!1,this.group.add(this.points)}_buildColliderSurface(){const t=[];for(let o=0;o<=42;o++){const a=o/42,c=a>.96?Math.max(.18,Co(a)):Co(a)*.98,l=sn.baseY+a*sn.height;t.push(new et(c,l))}t.push(new et(.001,sn.topY+.08));const i=new Vc(t,36);i.computeVertexNormals();const s=new li({colorWrite:!1,depthWrite:!1,transparent:!0,opacity:0,side:qi});this.surfaceCollider=new dt(i,s),this.surfaceCollider.name="treeSurfaceCollider",this.group.add(this.surfaceCollider);const r=new Ye(.46,16,12);this.topCapCollider=new dt(r,s),this.topCapCollider.position.set(0,sn.topY+.08,0),this.topCapCollider.name="treeTopCollider",this.group.add(this.topCapCollider)}_buildIntroHaloAndGround(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),i=e.createRadialGradient(128,128,0,128,128,128);i.addColorStop(0,"rgba(255, 224, 150, 0.35)"),i.addColorStop(.45,"rgba(100, 180, 160, 0.12)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,256,256);const s=new $u(t),r=new Gc({map:s,transparent:!0,blending:Zn,depthWrite:!1,opacity:.72});this.ambientGlow=new Yu(r),this.ambientGlow.scale.set(5.2,5.2,1),this.ambientGlow.position.set(0,-.1,0),this.group.add(this.ambientGlow);const o=new ed(2.02,2.09,64);o.rotateX(-Math.PI/2);const a=new li({color:"#6bf2c6",transparent:!0,opacity:0,side:Si,blending:Zn,depthWrite:!1});this.rotationRing=new dt(o,a),this.rotationRing.position.set(0,sn.baseY-.34,0),this.group.add(this.rotationRing)}getSurfaceColliders(){return[this.surfaceCollider,this.topCapCollider]}getTopPosition(){return new L(0,sn.topY+.2,.08)}setFormProgress(t){this.uniforms.uFormProgress.value=Ae.clamp(t,0,1)}setPullLift(t){this.uniforms.uPullLift.value=Ae.clamp(t,0,1.45)}setReleaseBoost(t){this.uniforms.uReleaseBoost.value=Ae.clamp(t,0,1.5)}resetRotation(){this.group.rotation.y=0,this.rotationVelocity=0,this.isRotating=!1}applyRotationDelta(t,e=.016){this.group.rotation.y+=t,this.isRotating=!0;const i=t/Math.max(.008,e);this.rotationVelocity=Ae.lerp(this.rotationVelocity,Ae.clamp(i,-5.5,5.5),.45)}endRotation(){this.isRotating=!1}setTheme(t){this.currentTheme=t,this.targetPrimary.set(t.primary),this.targetSecondary.set(t.secondary),this.targetAccent.set(t.accent)}update(t,e){this.uniforms.uTime.value=e;const i=Math.min(1,t*4.5);if(this.uniforms.uColorPrimary.value.lerp(this.targetPrimary,i),this.uniforms.uColorSecondary.value.lerp(this.targetSecondary,i),this.uniforms.uColorAccent.value.lerp(this.targetAccent,i),!this.isRotating&&Math.abs(this.rotationVelocity)>.001&&(this.group.rotation.y+=this.rotationVelocity*t,this.rotationVelocity*=Math.pow(.84,t*60),Math.abs(this.rotationVelocity)<.008&&(this.rotationVelocity=0)),this.rotationRing){const a=this.isRotating?.55:Math.min(.35,Math.abs(this.rotationVelocity)*.2);this.rotationRing.material.opacity+=(a-this.rotationRing.material.opacity)*Math.min(1,t*10)}const s=this.uniforms.uFormProgress.value,r=this.uniforms.uPullLift.value,o=Ae.lerp(3.2+r*1.8,5.4,s);this.ambientGlow.scale.set(o,o*1.15,1),this.ambientGlow.position.y=Ae.lerp(-.1+r*1.1,.1,s),this.ambientGlow.material.opacity=.16+.05*Math.sin(e*1.2)+r*.14}onResize(){this.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}}const Im=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;

  uniform float uPixelRatio;

  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * uPixelRatio * (118.0 / max(1.0, -mvPosition.z)), 1.5 * uPixelRatio, 10.0 * uPixelRatio);
  }
`,Um=`
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.32, 0.04, d);
    float halo = exp(-d * d * 20.0) * 0.45;
    float glow = core + halo;
    vec3 col = mix(vColor, vec3(1.0), core * 0.55);
    gl_FragColor = vec4(col * (0.85 + 0.3 * core), clamp(glow * vAlpha, 0.0, 1.0));
  }
`;class GE{constructor(t){this.scene=t,this.maxParticles=900,this.particles=[],this.cursor=0,this._initDynamicParticles(),this._initAmbientSnow()}_initDynamicParticles(){const t=this.maxParticles;this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.sizes=new Float32Array(t),this.alphas=new Float32Array(t);for(let s=0;s<t;s++)this.particles.push({active:!1,age:0,life:1,vx:0,vy:0,vz:0,drag:.94,gravity:0,baseSize:.5});const e=new Oe;e.setAttribute("position",new oe(this.positions,3)),e.setAttribute("aColor",new oe(this.colors,3)),e.setAttribute("aSize",new oe(this.sizes,1)),e.setAttribute("aAlpha",new oe(this.alphas,1)),this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}};const i=new Jn({uniforms:this.uniforms,vertexShader:Im,fragmentShader:Um,transparent:!0,depthWrite:!1,blending:Zn});this.points=new Ec(e,i),this.points.frustumCulled=!1,this.points.renderOrder=20,this.scene.add(this.points)}_initAmbientSnow(){const e=new Float32Array(780),i=new Float32Array(260*3),s=new Float32Array(260),r=new Float32Array(260);this.snowSpeeds=new Float32Array(260),this.snowPhases=new Float32Array(260);for(let c=0;c<260;c++){const l=c*3;e[l]=(Math.random()-.5)*18,e[l+1]=(Math.random()-.5)*11,e[l+2]=-6+Math.random()*8,i[l]=.85,i[l+1]=.92,i[l+2]=1,s[c]=.22+Math.random()*.32,r[c]=.16+Math.random()*.34,this.snowSpeeds[c]=.14+Math.random()*.24,this.snowPhases[c]=Math.random()*Math.PI*2}const o=new Oe;o.setAttribute("position",new oe(e,3)),o.setAttribute("aColor",new oe(i,3)),o.setAttribute("aSize",new oe(s,1)),o.setAttribute("aAlpha",new oe(r,1));const a=new Jn({uniforms:this.uniforms,vertexShader:Im,fragmentShader:Um,transparent:!0,depthWrite:!1,blending:Zn});this.snowPoints=new Ec(o,a),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_spawn(t,e,i,s,r,o,a,c,l,h=.94,u=0){const d=this.cursor;this.cursor=(this.cursor+1)%this.maxParticles;const f=this.particles[d];f.active=!0,f.age=0,f.life=l,f.vx=s,f.vy=r,f.vz=o,f.drag=h,f.gravity=u,f.baseSize=c;const g=d*3;this.positions[g]=t,this.positions[g+1]=e,this.positions[g+2]=i;const v=new Ut(a);this.colors[g]=v.r,this.colors[g+1]=v.g,this.colors[g+2]=v.b,this.sizes[d]=c,this.alphas[d]=1}emitDragTrail(t,e,i=1){const s=Math.max(1,Math.round(2*i));for(let r=0;r<s;r++)this._spawn(t.x+(Math.random()-.5)*.045,t.y+(Math.random()-.5)*.045,t.z+(Math.random()-.5)*.045,(Math.random()-.5)*.22,(Math.random()-.5)*.22+.08,(Math.random()-.5)*.16,e,.38+Math.random()*.34,.3+Math.random()*.16,.92,-.08)}emitPlacementBurst(t,e,i){const s=(e?e.clone():new L(0,0,1)).normalize(),r=Math.abs(s.y)>.9?new L(1,0,0):new L(0,1,0),o=new L().crossVectors(r,s).normalize(),a=new L().crossVectors(s,o).normalize(),c=26;for(let l=0;l<c;l++){const h=l/c*Math.PI*2+(Math.random()-.5)*.14,u=1.15+Math.random()*.55,d=o.clone().multiplyScalar(Math.cos(h)).addScaledVector(a,Math.sin(h)).addScaledVector(s,.25+Math.random()*.22).normalize();this._spawn(t.x+d.x*.08,t.y+d.y*.08,t.z+d.z*.08,d.x*u,d.y*u,d.z*u,i,.52+Math.random()*.42,.55+Math.random()*.28,.91,-.45)}for(let l=0;l<16;l++){const h=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1),d=.4+Math.random()*.85;this._spawn(t.x,t.y,t.z,Math.sin(u)*Math.cos(h)*d,Math.cos(u)*d+.25,Math.sin(u)*Math.sin(h)*d,i,.34+Math.random()*.36,.65+Math.random()*.35,.94,-.35)}}emitRingPulse(t,e,i=1,s=18){for(let r=0;r<s;r++){const o=r/s*Math.PI*2,a=Math.cos(o)*i,c=Math.sin(o)*i;this._spawn(t.x,t.y,t.z,a,c,(Math.random()-.5)*.2,e,.44+Math.random()*.26,.42+Math.random()*.18,.9,0)}}update(t,e){let i=!1;for(let o=0;o<this.maxParticles;o++){const a=this.particles[o];if(!a.active)continue;if(i=!0,a.age+=t,a.age>=a.life){a.active=!1,this.alphas[o]=0,this.sizes[o]=0;continue}const c=a.age/a.life,l=Math.pow(a.drag,t*60);a.vx*=l,a.vy=a.vy*l+a.gravity*t,a.vz*=l;const h=o*3;this.positions[h]+=a.vx*t,this.positions[h+1]+=a.vy*t,this.positions[h+2]+=a.vz*t,this.alphas[o]=Math.pow(1-c,1.5),this.sizes[o]=a.baseSize*(1-c*.48)}i&&(this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aColor.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0,this.points.geometry.attributes.aAlpha.needsUpdate=!0);const s=this.snowPoints.geometry.attributes.position.array,r=this.snowSpeeds.length;for(let o=0;o<r;o++){const a=o*3;s[a]+=Math.sin(e*.45+this.snowPhases[o])*t*.12,s[a+1]-=this.snowSpeeds[o]*t,s[a+1]<-5.5&&(s[a+1]=5.5,s[a]=(Math.random()-.5)*18)}this.snowPoints.geometry.attributes.position.needsUpdate=!0}onResize(){this.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}}const VE=document.getElementById("canvas-container"),gi=new a0;gi.fog=new qu("#070d1d",.042);const no=new Un(45,window.innerWidth/window.innerHeight,.1,60);no.position.set(0,.1,9.2);no.lookAt(0,.1,0);const Ji=new K3({antialias:!0,alpha:!0,powerPreference:"high-performance"});Ji.setSize(window.innerWidth,window.innerHeight);Ji.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ji.toneMapping=Bm;Ji.toneMappingExposure=1.18;VE.appendChild(Ji.domElement);const z1=new fu(Ji),WE=z1.fromScene(new Z3,.04).texture;gi.environment=WE;z1.dispose();const XE=new c2("#c8e4ff","#1b2038",.85);gi.add(XE);const H1=new S0("#fff2d6",2.2);H1.position.set(4.5,6,7);gi.add(H1);const G1=new S0("#7cc7ff",1.25);G1.position.set(-5,3.5,-4.5);gi.add(G1);const V1=new y0("#ffd479",2.4,10,1.5);V1.position.set(0,.4,2.2);gi.add(V1);const va=new HE(Ko[0]);gi.add(va.group);const nf=new GE(gi),sf=new NS(va.group),He={introOverlay:document.getElementById("intro-overlay"),introOrbHint:document.getElementById("intro-orb-hint"),introLabel:document.getElementById("intro-label"),introProgressFill:document.getElementById("intro-progress-fill"),decoratingUI:document.getElementById("decorating-ui"),dockBackdrops:document.getElementById("dock-backdrops"),leftDock:document.getElementById("left-dock"),rightDock:document.getElementById("right-dock"),swatchLabels:document.getElementById("swatch-labels"),trayLabels:document.getElementById("tray-labels"),paletteSpectrumDock:document.getElementById("palette-spectrum-dock"),hueSpectrumBar:document.getElementById("hue-spectrum-bar"),spectrumThumb:document.getElementById("spectrum-thumb"),paletteColorDot:document.getElementById("palette-color-dot"),paletteColorName:document.getElementById("palette-color-name"),fairyDustDock:document.getElementById("fairy-dust-dock"),fairyDustBtn:document.getElementById("fairy-dust-btn"),scaleBadge:document.getElementById("scale-badge"),themeBar:document.getElementById("tree-theme-bar"),selectedColorDot:document.getElementById("selected-color-dot"),selectedColorName:document.getElementById("selected-color-name"),handCursor:document.getElementById("hand-cursor"),cursorTargetTag:document.getElementById("cursor-target-tag"),rotateCursor:document.getElementById("rotate-cursor"),toast:document.getElementById("toast"),statusDot:document.getElementById("status-dot"),statusText:document.getElementById("status-text"),cameraBtn:document.getElementById("camera-btn"),handednessBtn:document.getElementById("handedness-btn"),cameraPip:document.getElementById("camera-pip"),webcamVideo:document.getElementById("webcam-video"),handCanvas:document.getElementById("hand-canvas"),clearBtn:document.getElementById("clear-btn"),replayBtn:document.getElementById("replay-btn")};Ko.forEach(n=>{const t=document.createElement("button");t.className="theme-pill",t.type="button",t.dataset.themeId=n.id,t.innerHTML=`<span class="theme-dot" style="background:${n.swatch}"></span><span>${n.name}</span>`,t.addEventListener("click",e=>{e.stopPropagation(),Se.selectTreeTheme(n)}),He.themeBar.appendChild(t)});const Se=new BE({scene:gi,camera:no,tree:va,vfx:nf,fairyDust:sf,dom:He});He.fairyDustBtn.addEventListener("click",n=>{n.stopPropagation(),Se.toggleFairyDustMode()});let ra=!1;function W1(n,t){const e=He.hueSpectrumBar.getBoundingClientRect();if(!e.height)return;const i=Ae.clamp((n.clientY-e.top)/e.height,0,1);Se.selectCustomHue(i,t)}He.hueSpectrumBar.addEventListener("pointerdown",n=>{n.stopPropagation(),ra=!0,He.hueSpectrumBar.setPointerCapture?.(n.pointerId),W1(n,!1)});He.hueSpectrumBar.addEventListener("pointermove",n=>{ra&&(n.stopPropagation(),W1(n,!0))});He.hueSpectrumBar.addEventListener("pointerup",n=>{ra&&(n.stopPropagation(),ra=!1)});He.hueSpectrumBar.addEventListener("pointercancel",()=>{ra=!1});let xc=!1;const oa=new OE({videoEl:He.webcamVideo,canvasEl:He.handCanvas,getDecorateHand:()=>Se.getDecorateHand(),onFrame:n=>{Se.handleHandFrame(n)},onStatusChange:(n,t)=>{He.statusText.textContent=t,He.statusDot.dataset.state=n,xc=n==="ready",He.cameraPip.classList.toggle("is-visible",xc),He.cameraBtn.textContent=n==="loading"?"啟動中…":xc?"關閉手勢鏡頭":"開啟手勢鏡頭",He.cameraBtn.disabled=n==="loading"}});He.cameraBtn.addEventListener("click",async n=>{n.stopPropagation(),xc?oa.stop():await oa.start()});He.handednessBtn.addEventListener("click",n=>{n.stopPropagation();const t=Se.toggleDecorateHand();He.handednessBtn.textContent=t==="Right"?"右手裝飾 ⇄ 左手":"左手裝飾 ⇄ 右手",oa.refreshStatusLabel()});for(const[n,t]of[["trayset-prev",-1],["trayset-next",1]])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),Se.stepTraySet(t)});Se._paintTraySetName();yS(Se,n=>Se._showHint(n,2600));bS(gi,n=>Se._showHint(n,3200));LS(Se);xS(Se);He.clearBtn.addEventListener("click",n=>{n.stopPropagation(),Se.clearOrnaments()});He.replayBtn.addEventListener("click",n=>{n.stopPropagation(),Se.replayIntro()});let Qs=!1;function ml(n){return!!n.target.closest("button, .top-bar, #camera-pip, #tree-theme-bar, #fairy-dust-dock, #palette-spectrum-dock, #trayset-nav, #backdrop-panel, #card-modal, #video-rec")}window.addEventListener("wheel",n=>{ml(n)||(n.preventDefault(),Se.handleMouseWheel(n.deltaY))},{passive:!1});function gl(n){return{nx:Ae.clamp(n.clientX/window.innerWidth,0,1),ny:Ae.clamp(n.clientY/window.innerHeight,0,1)}}window.addEventListener("contextmenu",n=>{ml(n)||n.preventDefault()});window.addEventListener("pointerdown",n=>{if(n.button!==0&&n.button!==2||ml(n))return;Qs=!0;const{nx:t,ny:e}=gl(n);Se.handleMouseDown(t,e,performance.now(),n.button===2)});window.addEventListener("pointermove",n=>{if(!Qs&&ml(n))return;const{nx:t,ny:e}=gl(n);Se.handleMouseMove(t,e,Qs,performance.now())});window.addEventListener("pointerup",n=>{if(!Qs)return;Qs=!1;const{nx:t,ny:e}=gl(n);Se.handleMouseUp(t,e,performance.now())});window.addEventListener("pointercancel",n=>{if(!Qs)return;Qs=!1;const{nx:t,ny:e}=gl(n);Se.handleMouseUp(t,e,performance.now())});window.addEventListener("resize",()=>{no.aspect=window.innerWidth/window.innerHeight,no.updateProjectionMatrix(),Ji.setSize(window.innerWidth,window.innerHeight),Ji.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),va.onResize(),nf.onResize(),sf.onResize(),Se.layoutUI()});const Nm=new d2;function X1(n){requestAnimationFrame(X1);const t=Math.min(Nm.getDelta(),.05),e=Nm.elapsedTime;oa.tick(n),va.update(t,e),nf.update(t,e),sf.update(t,e),Se.update(t,e,n),Ji.render(gi,no);for(const i of gu)i(n)}requestAnimationFrame(X1);setTimeout(()=>{navigator.mediaDevices?.getUserMedia&&oa.start()},400);window.__TREE_APP__={interaction:Se,getState:()=>Se.getStateSnapshot(),simulateHandFrame:n=>Se.handleHandFrame({nowMs:performance.now(),...n})};
