var Ad=Object.defineProperty;var Cd=(n,e,t)=>e in n?Ad(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var qe=(n,e,t)=>Cd(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const f of l.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&i(f)}).observe(document,{childList:!0,subtree:!0});function t(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(s){if(s.ep)return;s.ep=!0;const l=t(s);fetch(s.href,l)}})();/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function oc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const St={},ts=[],qn=()=>{},Mf=()=>!1,ko=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),zo=n=>n.startsWith("onUpdate:"),Ft=Object.assign,ac=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Rd=Object.prototype.hasOwnProperty,ht=(n,e)=>Rd.call(n,e),Qe=Array.isArray,Li=n=>Rr(n)==="[object Map]",Mo=n=>Rr(n)==="[object Set]",Xc=n=>Rr(n)==="[object Date]",tt=n=>typeof n=="function",Dt=n=>typeof n=="string",Zn=n=>typeof n=="symbol",bt=n=>n!==null&&typeof n=="object",Sf=n=>(bt(n)||tt(n))&&tt(n.then)&&tt(n.catch),Ef=Object.prototype.toString,Rr=n=>Ef.call(n),Pd=n=>Rr(n).slice(8,-1),wf=n=>Rr(n)==="[object Object]",lc=n=>Dt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,lr=oc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Vo=n=>{const e=Object.create(null);return(t=>e[t]||(e[t]=n(t)))},Id=/-\w/g,Bn=Vo(n=>n.replace(Id,e=>e.slice(1).toUpperCase())),Dd=/\B([A-Z])/g,cs=Vo(n=>n.replace(Dd,"-$1").toLowerCase()),Tf=Vo(n=>n.charAt(0).toUpperCase()+n.slice(1)),ra=Vo(n=>n?`on${Tf(n)}`:""),Kn=(n,e)=>!Object.is(n,e),oa=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Af=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Ld=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let $c;const Ho=()=>$c||($c=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Go(n){if(Qe(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Dt(i)?Fd(i):Go(i);if(s)for(const l in s)e[l]=s[l]}return e}else if(Dt(n)||bt(n))return n}const Nd=/;(?![^(]*\))/g,Ud=/:([^]+)/,Od=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Fd(n){const e={};return n.replace(Od,t=>t.startsWith("/*")?"":t).split(Nd).forEach(t=>{if(t){const i=t.split(Ud);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function yr(n){let e="";if(Dt(n))e=n;else if(Qe(n))for(let t=0;t<n.length;t++){const i=yr(n[t]);i&&(e+=i+" ")}else if(bt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Bd="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",kd=oc(Bd);function Cf(n){return!!n||n===""}function zd(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Wo(n[s],e[s],t);return i}function Kc(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),s=new Uint8Array(i.length);for(const l of n){let f=-1;for(let o=0;o<i.length;o++)if(!s[o]&&Wo(l,i[o],t)){f=o;break}if(f<0)return!1;s[f]=1}return!0}function Vd(n,e,t){let i=Li(n),s=Li(e);if(i||s||(i=Mo(n),s=Mo(e),i||s))return i&&s?Kc(n,e,t):!1;const l=Object.keys(n).length,f=Object.keys(e).length;if(l!==f)return!1;for(const o in n){const a=n.hasOwnProperty(o),c=e.hasOwnProperty(o);if(a&&!c||!a&&c||!Wo(n[o],e[o],t))return!1}return String(n)===String(e)}function Yc(n,e,t,i){t||(t=[new Map,new Map]);const[s,l]=t;if(s.has(n)||l.has(e))return s.get(n)===e&&l.get(e)===n;s.set(n,e),l.set(e,n);const f=i(n,e,t);return s.delete(n),l.delete(e),f}function Wo(n,e,t){if(n===e)return!0;let i=Xc(n),s=Xc(e);return i||s?i&&s?n.getTime()===e.getTime():!1:(i=Zn(n),s=Zn(e),i||s?n===e:(i=Qe(n),s=Qe(e),i||s?i&&s?Yc(n,e,t,zd):!1:(i=bt(n),s=bt(e),i||s?!i||!s?!1:Yc(n,e,t,Vd):String(n)===String(e))))}const Rf=n=>!!(n&&n.__v_isRef===!0),at=n=>Dt(n)?n:n==null?"":Qe(n)||bt(n)&&(n.toString===Ef||!tt(n.toString))?Rf(n)?at(n.value):JSON.stringify(n,Pf,2):String(n),Pf=(n,e)=>Rf(e)?Pf(n,e.value):Li(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],l)=>(t[aa(i,l)+" =>"]=s,t),{})}:Mo(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>aa(t))}:Zn(e)?aa(e):bt(e)&&!Qe(e)&&!wf(e)?String(e):e,aa=(n,e="")=>{var t;return Zn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let jt;class Hd{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&jt&&(jt.active?(this.parent=jt,this.index=(jt.scopes||(jt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const s=this.scopes.slice();for(e=0,t=s.length;e<t;e++)s[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=jt;try{return jt=this,e()}finally{jt=t}}}on(){++this._on===1&&(this.prevScope=jt,jt=this)}off(){if(this._on>0&&--this._on===0){if(jt===this)jt=this.prevScope;else{let e=jt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(t=0,i=s.length;t<i;t++)s[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Gd(){return jt}let wt;const la=new WeakSet;class If{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,jt&&(jt.active?jt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,la.has(this)&&(la.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Lf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,qc(this),Nf(this);const e=wt,t=kn;wt=this,kn=!0;try{return this.fn()}finally{Uf(this),wt=e,kn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)fc(e);this.deps=this.depsTail=void 0,qc(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?la.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){il(this)&&this.run()}get dirty(){return il(this)}}let Df=0,cr,ur;function Lf(n,e=!1){if(n.flags|=8,e){n.next=ur,ur=n;return}n.next=cr,cr=n}function cc(){Df++}function uc(){if(--Df>0)return;if(ur){let e=ur;for(ur=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;cr;){let e=cr;for(cr=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Nf(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Uf(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),fc(i),Wd(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function il(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Of(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Of(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===xr)||(n.globalVersion=xr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!il(n))))return;n.flags|=2;const e=n.dep,t=wt,i=kn;wt=n,kn=!0;try{Nf(n);const s=n.fn(n._value);(e.version===0||Kn(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{wt=t,kn=i,Uf(n),n.flags&=-3}}function fc(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let l=t.computed.deps;l;l=l.nextDep)fc(l,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Wd(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let kn=!0;const Ff=[];function Qn(){Ff.push(kn),kn=!1}function ei(){const n=Ff.pop();kn=n===void 0?!0:n}function qc(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=wt;wt=void 0;try{e()}finally{wt=t}}}let xr=0;class jd{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class hc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!wt||!kn||wt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==wt)t=this.activeLink=new jd(wt,this),wt.deps?(t.prevDep=wt.depsTail,wt.depsTail.nextDep=t,wt.depsTail=t):wt.deps=wt.depsTail=t,Bf(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=wt.depsTail,t.nextDep=void 0,wt.depsTail.nextDep=t,wt.depsTail=t,wt.deps===t&&(wt.deps=i)}return t}trigger(e){this.version++,xr++,this.notify(e)}notify(e){cc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{uc()}}}function Bf(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Bf(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const sl=new WeakMap,ss=Symbol(""),rl=Symbol(""),br=Symbol("");function Jt(n,e,t){if(kn&&wt){let i=sl.get(n);i||sl.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new hc),s.map=i,s.key=t),s.track()}}function mi(n,e,t,i,s,l){const f=sl.get(n);if(!f){xr++;return}const o=a=>{a&&a.trigger()};if(cc(),e==="clear")f.forEach(o);else{const a=Qe(n),c=a&&lc(t);if(a&&t==="length"){const p=Number(i);f.forEach((r,h)=>{(h==="length"||h===br||!Zn(h)&&h>=p)&&o(r)})}else switch((t!==void 0||f.has(void 0))&&o(f.get(t)),c&&o(f.get(br)),e){case"add":a?c&&o(f.get("length")):(o(f.get(ss)),Li(n)&&o(f.get(rl)));break;case"delete":a||(o(f.get(ss)),Li(n)&&o(f.get(rl)));break;case"set":Li(n)&&o(f.get(ss));break}}uc()}function fs(n){const e=mt(n);return e===n||(Jt(e,"iterate",br),Tn(n))?e:ti(n)?Ni(n)?e.map(t=>Bi(An(t))):e.map(Bi):e.map(An)}function jo(n){return Jt(n=mt(n),"iterate",br),n}function Wn(n,e){return ti(n)?Bi(Ni(n)?An(e):e):An(e)}const Xd={__proto__:null,[Symbol.iterator](){return ca(this,Symbol.iterator,n=>Wn(this,n))},concat(...n){return fs(this).concat(...n.map(e=>Qe(e)?fs(e):e))},entries(){return ca(this,"entries",n=>(n[1]=Wn(this,n[1]),n))},every(n,e){return oi(this,"every",n,e,void 0,arguments)},filter(n,e){return oi(this,"filter",n,e,t=>t.map(i=>Wn(this,i)),arguments)},find(n,e){return oi(this,"find",n,e,t=>Wn(this,t),arguments)},findIndex(n,e){return oi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return oi(this,"findLast",n,e,t=>Wn(this,t),arguments)},findLastIndex(n,e){return oi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return oi(this,"forEach",n,e,void 0,arguments)},includes(...n){return ua(this,"includes",n)},indexOf(...n){return ua(this,"indexOf",n)},join(n){return fs(this).join(n)},lastIndexOf(...n){return ua(this,"lastIndexOf",n)},map(n,e){return oi(this,"map",n,e,void 0,arguments)},pop(){return Xs(this,"pop")},push(...n){return Xs(this,"push",n)},reduce(n,...e){return Zc(this,"reduce",n,e)},reduceRight(n,...e){return Zc(this,"reduceRight",n,e)},shift(){return Xs(this,"shift")},some(n,e){return oi(this,"some",n,e,void 0,arguments)},splice(...n){return Xs(this,"splice",n)},toReversed(){return fs(this).toReversed()},toSorted(n){return fs(this).toSorted(n)},toSpliced(...n){return fs(this).toSpliced(...n)},unshift(...n){return Xs(this,"unshift",n)},values(){return ca(this,"values",n=>Wn(this,n))}};function ca(n,e,t){const i=jo(n),s=i[e],l=s.call(i);if(i!==n&&!Tn(n)){if(l[Symbol.toStringTag]==="Array Iterator"){const f=Object.create(Object.getPrototypeOf(l));return f.next=()=>Jc(l.next(),t),s!==kf[e]&&Object.defineProperties(f,{return:{get(){const o=l.return;return typeof o=="function"?o.bind(l):o}},throw:{get(){const o=l.throw;return typeof o=="function"?o.bind(l):o}}}),f}l._next=l.next,l.next=()=>Jc(l._next(),t)}return l}function Jc(n,e){return n.done||(n.value=e(n.value)),n}const kf=Array.prototype;function oi(n,e,t,i,s,l){const f=jo(n),o=f!==n&&!Tn(n),a=f[e];if(a!==kf[e]){const r=a.apply(n,l);return o?An(r):r}let c=t;f!==n&&(o?c=function(r,h){return t.call(this,Wn(n,r),h,n)}:t.length>2&&(c=function(r,h){return t.call(this,r,h,n)}));const p=a.call(f,c,i);return o&&s?s(p):p}function Zc(n,e,t,i){const s=jo(n),l=s!==n&&!Tn(n);let f=t,o=!1;s!==n&&(l?(o=i.length===0,f=function(c,p,r){return o&&(o=!1,c=Wn(n,c)),t.call(this,c,Wn(n,p),r,n)}):t.length>3&&(f=function(c,p,r){return t.call(this,c,p,r,n)}));const a=s[e](f,...i);return o?Wn(n,a):a}function ua(n,e,t){const i=mt(n);Jt(i,"iterate",br);const s=i[e](...t);return(s===-1||s===!1)&&gc(t[0])?(t[0]=mt(t[0]),i[e](...t)):s}function Xs(n,e,t=[]){Qn(),cc();const i=mt(n)[e].apply(n,t);return uc(),ei(),i}const $d=oc("__proto__,__v_isRef,__isVue"),zf=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Zn));function Kd(n){Zn(n)||(n=String(n));const e=mt(this);return Jt(e,"has",n),e.hasOwnProperty(n)}class Vf{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,l=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return l;if(t==="__v_raw")return i===(s?l?sp:jf:l?Wf:Gf).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const f=Qe(e);if(!s){let a;if(f&&(a=Xd[t]))return a;if(t==="hasOwnProperty")return Kd}const o=Reflect.get(e,t,Qt(e)?e:i);if((Zn(t)?zf.has(t):$d(t))||(s||Jt(e,"get",t),l))return o;if(Qt(o)){const a=f&&lc(t)?o:o.value;return s&&bt(a)?al(a):a}return bt(o)?s?al(o):pc(o):o}}class Hf extends Vf{constructor(e=!1){super(!1,e)}set(e,t,i,s){let l=e[t];const f=Qe(e)&&lc(t);if(!this._isShallow){const c=ti(l);if(!Tn(i)&&!ti(i)&&(l=mt(l),i=mt(i)),!f&&Qt(l)&&!Qt(i))return c||(l.value=i),!0}const o=f?Number(t)<e.length:ht(e,t),a=Reflect.set(e,t,i,Qt(e)?e:s);return e===mt(s)&&a&&(o?Kn(i,l)&&mi(e,"set",t,i):mi(e,"add",t,i)),a}deleteProperty(e,t){const i=ht(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&mi(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!Zn(t)||!zf.has(t))&&Jt(e,"has",t),i}ownKeys(e){return Jt(e,"iterate",Qe(e)?"length":ss),Reflect.ownKeys(e)}}class Yd extends Vf{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const qd=new Hf,Jd=new Yd,Zd=new Hf(!0);const ol=n=>n,Fr=n=>Reflect.getPrototypeOf(n);function Qd(n,e,t){return function(...i){const s=this.__v_raw,l=mt(s),f=Li(l),o=n==="entries"||n===Symbol.iterator&&f,a=n==="keys"&&f,c=s[n](...i),p=t?ol:e?Bi:An;return!e&&Jt(l,"iterate",a?rl:ss),Ft(Object.create(c),{next(){const{value:r,done:h}=c.next();return h?{value:r,done:h}:{value:o?[p(r[0]),p(r[1])]:p(r),done:h}}})}}function Br(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function ep(n,e){const t={get(s){const l=this.__v_raw,f=mt(l),o=mt(s);n||(Kn(s,o)&&Jt(f,"get",s),Jt(f,"get",o));const{has:a}=Fr(f),c=e?ol:n?Bi:An;if(a.call(f,s))return c(l.get(s));if(a.call(f,o))return c(l.get(o));l!==f&&l.get(s)},get size(){const s=this.__v_raw;return!n&&Jt(mt(s),"iterate",ss),s.size},has(s){const l=this.__v_raw,f=mt(l),o=mt(s);return n||(Kn(s,o)&&Jt(f,"has",s),Jt(f,"has",o)),s===o?l.has(s):l.has(s)||l.has(o)},forEach(s,l){const f=this,o=f.__v_raw,a=mt(o),c=e?ol:n?Bi:An;return!n&&Jt(a,"iterate",ss),o.forEach((p,r)=>s.call(l,c(p),c(r),f))}};return Ft(t,n?{add:Br("add"),set:Br("set"),delete:Br("delete"),clear:Br("clear")}:{add(s){const l=mt(this),f=Fr(l),o=mt(s),a=!e&&!Tn(s)&&!ti(s)?o:s;return f.has.call(l,a)||Kn(s,a)&&f.has.call(l,s)||Kn(o,a)&&f.has.call(l,o)||(l.add(a),mi(l,"add",a,a)),this},set(s,l){!e&&!Tn(l)&&!ti(l)&&(l=mt(l));const f=mt(this),{has:o,get:a}=Fr(f);let c=o.call(f,s);c||(s=mt(s),c=o.call(f,s));const p=a.call(f,s);return f.set(s,l),c?Kn(l,p)&&mi(f,"set",s,l):mi(f,"add",s,l),this},delete(s){const l=mt(this),{has:f,get:o}=Fr(l);let a=f.call(l,s);a||(s=mt(s),a=f.call(l,s)),o&&o.call(l,s);const c=l.delete(s);return a&&mi(l,"delete",s,void 0),c},clear(){const s=mt(this),l=s.size!==0,f=s.clear();return l&&mi(s,"clear",void 0,void 0),f}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=Qd(s,n,e)}),t}function dc(n,e){const t=ep(n,e);return(i,s,l)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?e:s==="__v_raw"?i:Reflect.get(ht(t,s)&&s in i?t:i,s,l)}const tp={get:dc(!1,!1)},np={get:dc(!1,!0)},ip={get:dc(!0,!1)};const Gf=new WeakMap,Wf=new WeakMap,jf=new WeakMap,sp=new WeakMap;function rp(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function pc(n){return ti(n)?n:mc(n,!1,qd,tp,Gf)}function op(n){return mc(n,!1,Zd,np,Wf)}function al(n){return mc(n,!0,Jd,ip,jf)}function mc(n,e,t,i,s){if(!bt(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const l=s.get(n);if(l)return l;const f=rp(Pd(n));if(f===0)return n;const o=new Proxy(n,f===2?i:t);return s.set(n,o),o}function Ni(n){return ti(n)?Ni(n.__v_raw):!!(n&&n.__v_isReactive)}function ti(n){return!!(n&&n.__v_isReadonly)}function Tn(n){return!!(n&&n.__v_isShallow)}function gc(n){return n?!!n.__v_raw:!1}function mt(n){const e=n&&n.__v_raw;return e?mt(e):n}function ap(n){return!ht(n,"__v_skip")&&Object.isExtensible(n)&&Af(n,"__v_skip",!0),n}const An=n=>bt(n)?pc(n):n,Bi=n=>bt(n)?al(n):n;function Qt(n){return n?n.__v_isRef===!0:!1}function qt(n){return Xf(n,!1)}function lp(n){return Xf(n,!0)}function Xf(n,e){return Qt(n)?n:new cp(n,e)}class cp{constructor(e,t){this.dep=new hc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:mt(e),this._value=t?e:An(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Tn(e)||ti(e);e=i?e:mt(e),Kn(e,t)&&(this._rawValue=e,this._value=i?e:An(e),this.dep.trigger())}}function en(n){return Qt(n)?n.value:n}const up={get:(n,e,t)=>e==="__v_raw"?n:en(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return Qt(s)&&!Qt(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function $f(n){return Ni(n)?n:new Proxy(n,up)}class fp{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new hc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&wt!==this)return Lf(this,!0),!0}get value(){const e=this.dep.track();return Of(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function hp(n,e,t=!1){let i,s;return tt(n)?i=n:(i=n.get,s=n.set),new fp(i,s,t)}const kr={},So=new WeakMap;let qi;function dp(n,e=!1,t=qi){if(t){let i=So.get(t);i||So.set(t,i=[]),i.push(n)}}function pp(n,e,t=St){const{immediate:i,deep:s,once:l,scheduler:f,augmentJob:o,call:a}=t,c=x=>s?x:Tn(x)||s===!1||s===0?gi(x,1):gi(x);let p,r,h,u,d=!1,v=!1;if(Qt(n)?(r=()=>n.value,d=Tn(n)):Ni(n)?(r=()=>c(n),d=!0):Qe(n)?(v=!0,d=n.some(x=>Ni(x)||Tn(x)),r=()=>n.map(x=>{if(Qt(x))return x.value;if(Ni(x))return c(x);if(tt(x))return a?a(x,2):x()})):tt(n)?e?r=a?()=>a(n,2):n:r=()=>{if(h){Qn();try{h()}finally{ei()}}const x=qi;qi=p;try{return a?a(n,3,[u]):n(u)}finally{qi=x}}:r=qn,e&&s){const x=r,w=s===!0?1/0:s;r=()=>gi(x(),w)}const m=Gd(),g=()=>{p.stop(),m&&m.active&&ac(m.effects,p)};if(l&&e){const x=e;e=(...w)=>{try{return x(...w)}finally{g()}}}let y=v?new Array(n.length).fill(kr):kr;const _=x=>{if(!(!(p.flags&1)||!p.dirty&&!x))if(e){const w=p.run();if(x||s||d||(v?w.some((M,T)=>Kn(M,y[T])):Kn(w,y))){const M=qi;Qn();try{h&&h(),qi=p;const T=[w,y===kr?void 0:v&&y[0]===kr?[]:y,u];y=w,a?a(e,3,T):e(...T)}finally{qi=M,ei()}}}else p.run()};return o&&o(_),p=new If(r),p.scheduler=f?()=>f(_,!1):_,u=x=>dp(x,!1,p),h=p.onStop=()=>{const x=So.get(p);if(x){if(a)a(x,4);else for(const w of x)w();So.delete(p)}},e?i?_(!0):y=p.run():f?f(_.bind(null,!0),!0):p.run(),g.pause=p.pause.bind(p),g.resume=p.resume.bind(p),g.stop=g,g}function gi(n,e=1/0,t){if(e<=0||!bt(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,Qt(n))gi(n.value,e,t);else if(Qe(n))for(let i=0;i<n.length;i++)gi(n[i],e,t);else if(Mo(n)||Li(n))n.forEach(i=>{gi(i,e,t)});else if(wf(n)){for(const i in n)gi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&gi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Pr(n,e,t,i){try{return i?n(...i):n()}catch(s){Xo(s,e,t)}}function Vn(n,e,t,i){if(tt(n)){const s=Pr(n,e,t,i);return s&&Sf(s)&&s.catch(l=>{Xo(l,e,t,void 0,!0)}),s}if(Qe(n)){const s=[];for(let l=0;l<n.length;l++)s.push(Vn(n[l],e,t,i));return s}}function Xo(n,e,t,i=!0,s=!1){const l=e?e.vnode:null,{errorHandler:f,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||St;if(e){let a=e.parent;const c=e.proxy,p=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const r=a.ec;if(r&&!a.isUnmounted&&(!s||a.scope.active)){for(let h=0;h<r.length;h++)if(r[h](n,c,p)===!1)return}a=a.parent}if(f){Qn(),Pr(f,null,10,[n,c,p]),ei();return}}mp(n,t,l,i,o)}function mp(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const an=[];let Ln=-1;const jn=[];let Ri=null,Cs=0;const Kf=Promise.resolve();let Eo=null;function Yf(n){const e=Eo||Kf;return n?e.then(this?n.bind(this):n):e}function gp(n){let e=Ln+1,t=an.length;for(;e<t;){const i=e+t>>>1,s=an[i],l=Mr(s);l<n||l===n&&s.flags&2?e=i+1:t=i}return e}function vc(n){if(!(n.flags&1)){const e=Mr(n),t=an[an.length-1];!t||!(n.flags&2)&&e>=Mr(t)?an.push(n):an.splice(gp(e),0,n),n.flags|=1,qf()}}function qf(){Eo||(Eo=Kf.then(Qf))}function vp(n){if(!Qe(n))Ri&&n.id===-1?Ri.splice(Cs+1,0,n):n.flags&1||(jn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)jn.push(n[e]);qf()}function Jf(n,e,t,i=Ln+1){for(;i<an.length;i++){const s=an[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||e!==void 0&&!(s.id>=e))continue;an.splice(i,1),i=n?i-1:Ln,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Zf(n,e,t=0){if(jn.length){let i=jn,s=0;if(e){i=[];for(let f=0;f<jn.length;f++){const o=jn[f];(o.i!==void 0?!o.i||o.i.uid<t:e.has(o))?jn[s++]=o:i.push(o)}}const l=[...new Set(i)].sort((f,o)=>Mr(f)-Mr(o));if(jn.length=s,Ri){for(let f=0;f<l.length;f++)Ri.push(l[f]);return}for(Ri=l,Cs=0;Cs<Ri.length;Cs++){const f=Ri[Cs];f.flags&4&&(f.flags&=-2),f.flags&8||f(),f.flags&=-2}Ri=null,Cs=0}}let fa=!1;function _p(n,e){if(fa){n();return}const t=e===void 0?void 0:new Set(jn);n(),fa=!0;try{Jf(void 0,e),Zf(void 0,t,e)}finally{fa=!1}}const Mr=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Qf(n){try{for(Ln=0;Ln<an.length;Ln++){const e=an[Ln];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Pr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ln<an.length;Ln++){const e=an[Ln];e&&(e.flags&=-2)}Ln=-1,an.length=0,Zf(),Eo=null,(an.length||jn.length)&&Qf()}}let En=null,eh=null;function wo(n){const e=En;return En=n,eh=n&&n.type.__scopeId||null,e}function yp(n,e=En,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&cu(-1);const l=wo(e),f=rs.length;let o;try{o=n(...s)}finally{for(let a=rs.length;a>f;a--)wh();wo(l),i._d&&cu(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function xp(n,e){if(En===null)return n;const t=qo(En),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[l,f,o,a=St]=e[s];l&&(tt(l)&&(l={mounted:l,updated:l}),l.deep&&gi(f),i.push({dir:l,instance:t,value:f,oldValue:void 0,arg:o,modifiers:a}))}return n}function Hi(n,e,t,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const o=e&&e._mount;o&&(o._latest=n,n._mount=o)}else if(i==="mounted"){const o=n._latest;n._mount=n._latest=void 0,o&&(s=o,o._mount=void 0)}const l=s.dirs,f=e&&e.dirs;for(let o=0;o<l.length;o++){let a=l[o];f?a.oldValue=f[o].value:i==="mounted"&&a.oldValue!==void 0&&(a=Ft({},a,{oldValue:void 0}));let c=a.dir[i];c&&(Qn(),Vn(c,t,8,[n.el,a,s,e]),ei())}}function bp(n,e){if(ln){let t=ln.provides;const i=ln.parent&&ln.parent.provides;i===t&&(t=ln.provides=Object.create(i)),t[n]=e}}function uo(n,e,t=!1){const i=xm();if(i||Ps){let s=Ps?Ps._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&tt(e)?e.call(i&&i.proxy):e}}const Mp=Symbol.for("v-scx"),Sp=()=>uo(Mp);function ha(n,e,t){return th(n,e,t)}function th(n,e,t=St){const{immediate:i,deep:s,flush:l,once:f}=t,o=Ft({},t),a=e&&i||!e&&l!=="post";let c;if(Tr){if(l==="sync"){const u=Sp();c=u.__watcherHandles||(u.__watcherHandles=[])}else if(!a){const u=()=>{};return u.stop=qn,u.resume=qn,u.pause=qn,u}}const p=ln;o.call=(u,d,v)=>Vn(u,p,d,v);let r=!1;l==="post"?o.scheduler=u=>{u.i=p,sn(u,p&&p.suspense)}:l!=="sync"&&(r=!0,o.scheduler=(u,d)=>{d?u():vc(u)}),o.augmentJob=u=>{e&&(u.flags|=4),r&&(u.flags|=2,p&&(u.id=p.uid,u.i=p))};const h=pp(n,e,o);return Tr&&(c?c.push(h):a&&h()),h}function Ep(n,e,t){const i=this.proxy,s=Dt(n)?n.includes(".")?nh(i,n):()=>i[n]:n.bind(i,i);let l;tt(e)?l=e:(l=e.handler,t=e);const f=Ir(this),o=th(s,l.bind(i),t);return f(),o}function nh(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const wp=Symbol("_vte"),$o=n=>n.__isTeleport,da=Symbol("_leaveCb");function Tp(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Hn){e=t;break}}return e}function ih(n){if(!_c(n))return $o(n.type)&&n.children?Tp(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&tt(t.default))return t.default()}}function fr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;fr($o(t.type)&&ih(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&fr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===Zt&&Qe(n.children)){const t=hh(n.children,!1);t&&fr(t,e)}}function ll(n){if(n.component)return ll(n.component.subTree);if(n.type===Zt){const e=Qe(n.children)&&hh(n.children,!1);return e?ll(e):void 0}if(n.type!==Hn)return n}function sh(n,e){return tt(n)?Ft({name:n.name},e,{setup:n}):n}function rh(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Qc(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const To=new WeakMap;function hr(n,e,t,i,s=!1){if(Qe(n)){n.forEach((v,m)=>hr(v,e&&(Qe(e)?e[m]:e),t,i,s));return}if(dr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&hr(n,e,t,i.component.subTree);return}const l=i.shapeFlag&4?qo(i.component):i.el,f=s?null:l,{i:o,r:a}=n,c=e&&e.r,p=o.refs===St?o.refs={}:o.refs,r=o.setupState,h=mt(r),u=r===St?Mf:v=>Qc(p,v)?!1:ht(h,v),d=(v,m)=>!(m&&Qc(p,m));if(c!=null&&c!==a){if(eu(e),Dt(c))p[c]=null,u(c)&&(r[c]=null);else if(Qt(c)){const v=e;d(c,v.k)&&(c.value=null),v.k&&(p[v.k]=null)}}if(tt(a))Pr(a,o,12,[f,p]);else{const v=Dt(a),m=Qt(a);if(v||m){const g=()=>{if(n.f){const y=v?u(a)?r[a]:p[a]:d()||!n.k?a.value:p[n.k];if(s)Qe(y)&&ac(y,l);else if(Qe(y))y.includes(l)||y.push(l);else if(v)p[a]=[l],u(a)&&(r[a]=p[a]);else{const _=[l];d(a,n.k)&&(a.value=_),n.k&&(p[n.k]=_)}}else v?(p[a]=f,u(a)&&(r[a]=f)):m&&(d(a,n.k)&&(a.value=f),n.k&&(p[n.k]=f))};if(f){const y=()=>{g(),To.delete(n)};y.id=-1,To.set(n,y),sn(y,t)}else eu(n),g()}}}function eu(n){const e=To.get(n);e&&(e.flags|=8,To.delete(n))}Ho().requestIdleCallback;Ho().cancelIdleCallback;const dr=n=>!!n.type.__asyncLoader,_c=n=>n.type.__isKeepAlive;function Ap(n,e){oh(n,"a",e)}function Cp(n,e){oh(n,"da",e)}function oh(n,e,t=ln){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(Sr(e,i,t),t){let s=t.parent;for(;s&&s.parent;)_c(s.parent.vnode)&&Rp(i,e,t,s),s=s.parent}}function Rp(n,e,t,i){const s=Sr(e,n,i,!0),l=Sr("um",()=>ac(i[e],s),t);l.flags=16}function Sr(n,e,t=ln,i=!1){if(t){const s=t[n]||(t[n]=[]),l=e.__weh||(e.__weh=(...f)=>{Qn();const o=Ir(t),a=Vn(e,t,n,f);return o(),ei(),a});return i?s.unshift(l):s.push(l),l}}const xi=n=>(e,t=ln)=>{(!Tr||n==="sp")&&Sr(n,(...i)=>e(...i),t)},Pp=xi("bm"),ah=xi("m"),Ip=xi("bu"),Dp=xi("u"),yc=xi("bum"),Lp=xi("um"),Np=xi("sp"),Up=xi("rtg"),Op=xi("rtc");function Fp(n,e=ln){Sr("ec",n,e)}const Bp=Symbol.for("v-ndc");function pa(n,e,t,i){let s;const l=t,f=Qe(n);if(f||Dt(n)){const o=f&&Ni(n);let a=!1,c=!1;o&&(a=!Tn(n),c=ti(n),n=jo(n)),s=new Array(n.length);for(let p=0,r=n.length;p<r;p++)s[p]=e(a?c?Bi(An(n[p])):An(n[p]):n[p],p,void 0,l)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let o=0;o<n;o++)s[o]=e(o+1,o,void 0,l)}else if(bt(n))if(n[Symbol.iterator])s=Array.from(n,(o,a)=>e(o,a,void 0,l));else{const o=Object.keys(n);s=new Array(o.length);for(let a=0,c=o.length;a<c;a++){const p=o[a];s[a]=e(n[p],p,a,l)}}else s=[];return s}const cl=n=>n?Rh(n)?qo(n):cl(n.parent):null,pr=Ft(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>cl(n.parent),$root:n=>cl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>ch(n),$forceUpdate:n=>n.f||(n.f=()=>{vc(n.update)}),$nextTick:n=>n.n||(n.n=Yf.bind(n.proxy)),$watch:n=>Ep.bind(n)}),ma=(n,e)=>n!==St&&!n.__isScriptSetup&&ht(n,e),kp={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:l,accessCache:f,type:o,appContext:a}=n;if(e[0]!=="$"){const h=f[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return l[e]}else{if(ma(i,e))return f[e]=1,i[e];if(s!==St&&ht(s,e))return f[e]=2,s[e];if(ht(l,e))return f[e]=3,l[e];if(t!==St&&ht(t,e))return f[e]=4,t[e];ul&&(f[e]=0)}}const c=pr[e];let p,r;if(c)return e==="$attrs"&&Jt(n.attrs,"get",""),c(n);if((p=o.__cssModules)&&(p=p[e]))return p;if(t!==St&&ht(t,e))return f[e]=4,t[e];if(r=a.config.globalProperties,ht(r,e))return r[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:l}=n;return ma(s,e)?(s[e]=t,!0):i!==St&&ht(i,e)?(i[e]=t,!0):ht(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(l[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:l,type:f}},o){let a;return!!(t[o]||n!==St&&o[0]!=="$"&&ht(n,o)||ma(e,o)||ht(l,o)||ht(i,o)||ht(pr,o)||ht(s.config.globalProperties,o)||(a=f.__cssModules)&&a[o])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:ht(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function tu(n){return Qe(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let ul=!0;function zp(n){const e=ch(n),t=n.proxy,i=n.ctx;ul=!1,e.beforeCreate&&nu(e.beforeCreate,n,"bc");const{data:s,computed:l,methods:f,watch:o,provide:a,inject:c,created:p,beforeMount:r,mounted:h,beforeUpdate:u,updated:d,activated:v,deactivated:m,beforeDestroy:g,beforeUnmount:y,destroyed:_,unmounted:x,render:w,renderTracked:M,renderTriggered:T,errorCaptured:U,serverPrefetch:P,expose:b,inheritAttrs:S,components:I,directives:z,filters:V}=e;if(c&&Vp(c,i,null),f)for(const k in f){const B=f[k];tt(B)&&(i[k]=B.bind(t))}if(s){const k=s.call(t,t);bt(k)&&(n.data=pc(k))}if(ul=!0,l)for(const k in l){const B=l[k],Z=tt(B)?B.bind(t,t):tt(B.get)?B.get.bind(t,t):qn,le=!tt(B)&&tt(B.set)?B.set.bind(t):qn,fe=nn({get:Z,set:le});Object.defineProperty(i,k,{enumerable:!0,configurable:!0,get:()=>fe.value,set:re=>fe.value=re})}if(o)for(const k in o)lh(o[k],i,t,k);if(a){const k=tt(a)?a.call(t):a;Reflect.ownKeys(k).forEach(B=>{bp(B,k[B])})}p&&nu(p,n,"c");function L(k,B){Qe(B)?B.forEach(Z=>k(Z.bind(t))):B&&k(B.bind(t))}if(L(Pp,r),L(ah,h),L(Ip,u),L(Dp,d),L(Ap,v),L(Cp,m),L(Fp,U),L(Op,M),L(Up,T),L(yc,y),L(Lp,x),L(Np,P),Qe(b))if(b.length){const k=n.exposed||(n.exposed={});b.forEach(B=>{Object.defineProperty(k,B,{get:()=>t[B],set:Z=>t[B]=Z,enumerable:!0})})}else n.exposed||(n.exposed={});w&&n.render===qn&&(n.render=w),S!=null&&(n.inheritAttrs=S),I&&(n.components=I),z&&(n.directives=z),P&&rh(n)}function Vp(n,e,t=qn){Qe(n)&&(n=fl(n));for(const i in n){const s=n[i];let l;bt(s)?"default"in s?l=uo(s.from||i,s.default,!0):l=uo(s.from||i):l=uo(s),Qt(l)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>l.value,set:f=>l.value=f}):e[i]=l}}function nu(n,e,t){Vn(Qe(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function lh(n,e,t,i){let s=i.includes(".")?nh(t,i):()=>t[i];if(Dt(n)){const l=e[n];tt(l)&&ha(s,l)}else if(tt(n))ha(s,n.bind(t));else if(bt(n))if(Qe(n))n.forEach(l=>lh(l,e,t,i));else{const l=tt(n.handler)?n.handler.bind(t):e[n.handler];tt(l)&&ha(s,l,n)}}function ch(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:l,config:{optionMergeStrategies:f}}=n.appContext,o=l.get(e);let a;return o?a=o:!s.length&&!t&&!i?a=e:(a={},s.length&&s.forEach(c=>Ao(a,c,f,!0)),Ao(a,e,f)),bt(e)&&l.set(e,a),a}function Ao(n,e,t,i=!1){const{mixins:s,extends:l}=e;l&&Ao(n,l,t,!0),s&&s.forEach(f=>Ao(n,f,t,!0));for(const f in e)if(!(i&&f==="expose")){const o=Hp[f]||t&&t[f];n[f]=o?o(n[f],e[f]):e[f]}return n}const Hp={data:iu,props:su,emits:su,methods:sr,computed:sr,beforeCreate:tn,created:tn,beforeMount:tn,mounted:tn,beforeUpdate:tn,updated:tn,beforeDestroy:tn,beforeUnmount:tn,destroyed:tn,unmounted:tn,activated:tn,deactivated:tn,errorCaptured:tn,serverPrefetch:tn,components:sr,directives:sr,watch:Wp,provide:iu,inject:Gp};function iu(n,e){return e?n?function(){return Ft(tt(n)?n.call(this,this):n,tt(e)?e.call(this,this):e)}:e:n}function Gp(n,e){return sr(fl(n),fl(e))}function fl(n){if(Qe(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function tn(n,e){return n?[...new Set([].concat(n,e))]:e}function sr(n,e){return n?Ft(Object.create(null),n,e):e}function su(n,e){return n?Qe(n)&&Qe(e)?[...new Set([...n,...e])]:Ft(Object.create(null),tu(n),tu(e??{})):e}function Wp(n,e){if(!n)return e;if(!e)return n;const t=Ft(Object.create(null),n);for(const i in e)t[i]=tn(n[i],e[i]);return t}function uh(){return{app:null,config:{isNativeTag:Mf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let jp=0;function Xp(n,e){return function(i,s=null){tt(i)||(i=Ft({},i)),s!=null&&!bt(s)&&(s=null);const l=uh(),f=new WeakSet,o=[];let a=!1;const c=l.app={_uid:jp++,_component:i,_props:s,_container:null,_context:l,_instance:null,version:Tm,get config(){return l.config},set config(p){},use(p,...r){return f.has(p)||(p&&tt(p.install)?(f.add(p),p.install(c,...r)):tt(p)&&(f.add(p),p(c,...r))),c},mixin(p){return l.mixins.includes(p)||l.mixins.push(p),c},component(p,r){return r?(l.components[p]=r,c):l.components[p]},directive(p,r){return r?(l.directives[p]=r,c):l.directives[p]},mount(p,r,h){if(!a){const u=c._ceVNode||zn(i,s);return u.appContext=l,h===!0?h="svg":h===!1&&(h=void 0),n(u,p,h),a=!0,c._container=p,p.__vue_app__=c,qo(u.component)}},onUnmount(p){o.push(p)},unmount(){a&&(Vn(o,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(p,r){return l.provides[p]=r,c},runWithContext(p){const r=Ps;Ps=c;try{return p()}finally{Ps=r}}};return c}}let Ps=null;const $p=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${Bn(e)}Modifiers`]||n[`${cs(e)}Modifiers`];function Kp(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||St;let s=t;const l=e.startsWith("update:"),f=l&&$p(i,e.slice(7));f&&(f.trim&&(s=t.map(p=>Dt(p)?p.trim():p)),f.number&&(s=s.map(Ld)));let o,a=i[o=ra(e)]||i[o=ra(Bn(e))];!a&&l&&(a=i[o=ra(cs(e))]),a&&Vn(a,n,6,s);const c=i[o+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[o])return;n.emitted[o]=!0,Vn(c,n,6,s)}}const Yp=new WeakMap;function fh(n,e,t=!1){const i=t?Yp:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const l=n.emits;let f={},o=!1;if(!tt(n)){const a=c=>{const p=fh(c,e,!0);p&&(o=!0,Ft(f,p))};!t&&e.mixins.length&&e.mixins.forEach(a),n.extends&&a(n.extends),n.mixins&&n.mixins.forEach(a)}return!l&&!o?(bt(n)&&i.set(n,null),null):(Qe(l)?l.forEach(a=>f[a]=null):Ft(f,l),bt(n)&&i.set(n,f),f)}function Ko(n,e){return!n||!ko(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),ht(n,e[0].toLowerCase()+e.slice(1))||ht(n,cs(e))||ht(n,e))}function ru(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[l],slots:f,attrs:o,emit:a,render:c,renderCache:p,props:r,data:h,setupState:u,ctx:d,inheritAttrs:v}=n,m=wo(n);let g,y;try{if(t.shapeFlag&4){const x=s||i,w=x;g=Xn(c.call(w,x,p,r,u,h,d)),y=o}else{const x=e;g=Xn(x.length>1?x(r,{attrs:o,slots:f,emit:a}):x(r,null)),y=e.props?o:qp(o)}}catch(x){rs.length=0,Xo(x,n,1),g=zn(Hn)}let _=g;if(y&&v!==!1){const x=Object.keys(y),{shapeFlag:w}=_;x.length&&w&7&&(l&&x.some(zo)&&(y=Jp(y,l)),_=Us(_,y,!1,!0))}if(t.dirs&&(_=Us(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(t.dirs):t.dirs),t.transition){const x=$o(_.type)&&ih(_)||_;fr(x,t.transition)}return g=_,wo(m),g}function hh(n,e=!0){let t;for(let i=0;i<n.length;i++){const s=n[i];if(Mc(s)){if(s.type!==Hn||s.children==="v-if"){if(t)return;t=s}}else return}return t}const qp=n=>{let e;for(const t in n)(t==="class"||t==="style"||ko(t))&&((e||(e={}))[t]=n[t]);return e},Jp=(n,e)=>{const t={};for(const i in n)(!zo(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Zp(n,e,t){const{props:i,children:s,component:l}=n,{props:f,children:o,patchFlag:a}=e,c=l.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&a>=0){if(a&1024)return!0;if(a&16)return i?ou(i,f,c):!!f;if(a&8){const p=e.dynamicProps;for(let r=0;r<p.length;r++){const h=p[r];if(dh(f,i,h)&&!Ko(c,h))return!0}}}else return(s||o)&&(!o||!o.$stable)?!0:i===f?!1:i?f?ou(i,f,c):!0:!!f;return!1}function ou(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const l=i[s];if(!ht(n,l)||dh(e,n,l)&&!Ko(t,l))return!0}return!1}function dh(n,e,t){const i=n[t],s=e[t];return t==="style"&&bt(i)&&bt(s)?!Wo(i,s):i!==s}function Qp({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const ph={},mh=()=>Object.create(ph),gh=n=>Object.getPrototypeOf(n)===ph;function em(n,e,t,i=!1){const s={},l=mh();n.propsDefaults=Object.create(null),vh(n,e,s,l);for(const f in n.propsOptions[0])f in s||(s[f]=void 0);t?n.props=i?s:op(s):n.type.props?n.props=s:n.props=l,n.attrs=l}function tm(n,e,t,i){const{props:s,attrs:l,vnode:{patchFlag:f}}=n,o=mt(s),[a]=n.propsOptions;let c=!1;if((i||f>0)&&!(f&16)){if(f&8){const p=n.vnode.dynamicProps;for(let r=0;r<p.length;r++){let h=p[r];if(Ko(n.emitsOptions,h))continue;const u=e[h];if(a)if(ht(l,h))u!==l[h]&&(l[h]=u,c=!0);else{const d=Bn(h);s[d]=hl(a,o,d,u,n,!1)}else u!==l[h]&&(l[h]=u,c=!0)}}}else{vh(n,e,s,l)&&(c=!0);let p;for(const r in o)(!e||!ht(e,r)&&((p=cs(r))===r||!ht(e,p)))&&(a?t&&(t[r]!==void 0||t[p]!==void 0)&&(s[r]=hl(a,o,r,void 0,n,!0)):delete s[r]);if(l!==o)for(const r in l)(!e||!ht(e,r))&&(delete l[r],c=!0)}c&&mi(n.attrs,"set","")}function vh(n,e,t,i){const[s,l]=n.propsOptions;let f=!1,o;if(e)for(let a in e){if(lr(a))continue;const c=e[a];let p;s&&ht(s,p=Bn(a))?!l||!l.includes(p)?t[p]=c:(o||(o={}))[p]=c:Ko(n.emitsOptions,a)||(!(a in i)||c!==i[a])&&(i[a]=c,f=!0)}if(l){const a=mt(t),c=o||St;for(let p=0;p<l.length;p++){const r=l[p];t[r]=hl(s,a,r,c[r],n,!ht(c,r))}}return f}function hl(n,e,t,i,s,l){const f=n[t];if(f!=null){const o=ht(f,"default");if(o&&i===void 0){const a=f.default;if(f.type!==Function&&!f.skipFactory&&tt(a)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const p=Ir(s);i=c[t]=a.call(null,e),p()}}else i=a;s.ce&&s.ce._setProp(t,i)}f[0]&&(l&&!o?i=!1:f[1]&&(i===""||i===cs(t))&&(i=!0))}return i}const nm=new WeakMap;function _h(n,e,t=!1){const i=t?nm:e.propsCache,s=i.get(n);if(s)return s;const l=n.props,f={},o=[];let a=!1;if(!tt(n)){const p=r=>{a=!0;const[h,u]=_h(r,e,!0);Ft(f,h),u&&o.push(...u)};!t&&e.mixins.length&&e.mixins.forEach(p),n.extends&&p(n.extends),n.mixins&&n.mixins.forEach(p)}if(!l&&!a)return bt(n)&&i.set(n,ts),ts;if(Qe(l))for(let p=0;p<l.length;p++){const r=Bn(l[p]);au(r)&&(f[r]=St)}else if(l)for(const p in l){const r=Bn(p);if(au(r)){const h=l[p],u=f[r]=Qe(h)||tt(h)?{type:h}:Ft({},h),d=u.type;let v=!1,m=!0;if(Qe(d))for(let g=0;g<d.length;++g){const y=d[g],_=tt(y)&&y.name;if(_==="Boolean"){v=!0;break}else _==="String"&&(m=!1)}else v=tt(d)&&d.name==="Boolean";u[0]=v,u[1]=m,(v||ht(u,"default"))&&o.push(r)}}const c=[f,o];return bt(n)&&i.set(n,c),c}function au(n){return n[0]!=="$"&&!lr(n)}const xc=n=>n==="_"||n==="_ctx"||n==="$stable",bc=n=>Qe(n)?n.map(Xn):[Xn(n)],im=(n,e,t)=>{if(e._n)return e;const i=yp((...s)=>bc(e(...s)),t);return i._c=!1,i},yh=(n,e,t)=>{const i=n._ctx;for(const s in n){if(xc(s))continue;const l=n[s];if(tt(l))e[s]=im(s,l,i);else if(l!=null){const f=bc(l);e[s]=()=>f}}},xh=(n,e)=>{const t=bc(e);n.slots.default=()=>t},bh=(n,e,t)=>{for(const i in e)(t||!xc(i))&&(n[i]=e[i])},sm=(n,e,t)=>{const i=n.slots=mh();if(n.vnode.shapeFlag&32){const s=e._;s?(bh(i,e,t),t&&Af(i,"_",s,!0)):yh(e,i)}else e&&xh(n,e)},rm=(n,e,t)=>{const{vnode:i,slots:s}=n;let l=!0,f=St;if(i.shapeFlag&32){const o=e._;o?t&&o===1?l=!1:bh(s,e,t):(l=!e.$stable,yh(e,s)),f=e}else e&&(xh(n,e),f={default:1});if(l)for(const o in s)!xc(o)&&f[o]==null&&delete s[o]},sn=fm;function om(n){return am(n)}function am(n,e){const t=Ho();t.__VUE__=!0;const{insert:i,remove:s,patchProp:l,createElement:f,createText:o,createComment:a,setText:c,setElementText:p,parentNode:r,nextSibling:h,setScopeId:u=qn,insertStaticContent:d}=n,v=(N,D,E,$=null,X=null,K=null,J=void 0,ee=null,q=!!D.dynamicChildren)=>{if(N===D)return;N&&!$s(N,D)&&($=j(N),re(N,X,K,!0),N=null),D.patchFlag===-2&&(q=!1,D.dynamicChildren=null),D.dynamicChildren&&N&&N.dynamicChildren&&N.dynamicChildren.hasOnce&&(D.dynamicChildren===ts&&(D.dynamicChildren=[]),D.dynamicChildren.hasOnce=!0);const{type:R,ref:C,shapeFlag:W}=D;switch(R){case Yo:m(N,D,E,$);break;case Hn:g(N,D,E,$);break;case fo:N==null&&y(D,E,$,J);break;case Zt:I(N,D,E,$,X,K,J,ee,q);break;default:W&1?w(N,D,E,$,X,K,J,ee,q):W&6?z(N,D,E,$,X,K,J,ee,q):(W&64||W&128)&&R.process(N,D,E,$,X,K,J,ee,q,ce)}C!=null&&X?hr(C,N&&N.ref,K,D||N,!D):C==null&&N&&N.ref!=null&&hr(N.ref,null,K,N,!0)},m=(N,D,E,$)=>{if(N==null)i(D.el=o(D.children),E,$);else{const X=D.el=N.el;D.children!==N.children&&c(X,D.children)}},g=(N,D,E,$)=>{N==null?i(D.el=a(D.children||""),E,$):D.el=N.el},y=(N,D,E,$)=>{[N.el,N.anchor]=d(N.children,D,E,$,N.el,N.anchor)},_=({el:N,anchor:D},E,$)=>{let X;for(;N&&N!==D;)X=h(N),i(N,E,$),N=X;i(D,E,$)},x=({el:N,anchor:D})=>{let E;for(;N&&N!==D;)E=h(N),s(N),N=E;s(D)},w=(N,D,E,$,X,K,J,ee,q)=>{if(D.type==="svg"?J="svg":D.type==="math"&&(J="mathml"),N==null)M(D,E,$,X,K,J,ee,q);else{const R=N.el&&N.el._isVueCE?N.el:null;try{R&&R._beginPatch(),P(N,D,X,K,J,ee,q)}finally{R&&R._endPatch()}}},M=(N,D,E,$,X,K,J,ee)=>{let q,R;const{props:C,shapeFlag:W,transition:te,dirs:he}=N;if(q=N.el=f(N.type,K,C&&C.is,C),W&8?p(q,N.children):W&16&&U(N.children,q,null,$,X,ga(N,K),J,ee),he&&Hi(N,null,$,"created"),T(q,N,N.scopeId,J,$),C){for(const Le in C)Le!=="value"&&!lr(Le)&&l(q,Le,null,C[Le],K,$);"value"in C&&l(q,"value",null,C.value,K),(R=C.onVnodeBeforeMount)&&Gn(R,$,N)}he&&Hi(N,null,$,"beforeMount");const ge=lm(X,te);ge?te.beforeEnter(q):te&&!te.persisted&&(q[um]=!0),i(q,D,E),((R=C&&C.onVnodeMounted)||ge||he)&&sn(()=>{try{R&&Gn(R,$,N),ge&&te.enter(q),he&&Hi(N,null,$,"mounted")}finally{}},X)},T=(N,D,E,$,X)=>{if(E&&u(N,E),$)for(let K=0;K<$.length;K++)u(N,$[K]);if(X){let K=X.subTree;if(D===K||Eh(K.type)&&(K.ssContent===D||K.ssFallback===D)){const J=X.vnode;T(N,J,J.scopeId,J.slotScopeIds,X.parent)}}},U=(N,D,E,$,X,K,J,ee,q=0)=>{for(let R=q;R<N.length;R++){const C=N[R]=ee?pi(N[R]):Xn(N[R]);v(null,C,D,E,$,X,K,J,ee)}},P=(N,D,E,$,X,K,J)=>{const ee=D.el=N.el;let{patchFlag:q,dynamicChildren:R,dirs:C}=D;q|=N.patchFlag&16;const W=N.props||St,te=D.props||St;let he;if(E&&Gi(E,!1),(he=te.onVnodeBeforeUpdate)&&Gn(he,E,D,N),C&&Hi(D,N,E,"beforeUpdate"),E&&Gi(E,!0),R&&(!N.dynamicChildren||N.dynamicChildren.length!==R.length)&&(q=0,J=!1,R=null),(W.innerHTML&&te.innerHTML==null||W.textContent&&te.textContent==null)&&p(ee,""),R?b(N.dynamicChildren,R,ee,E,$,ga(D,X),K):J||B(N,D,ee,null,E,$,ga(D,X),K,!1),q>0){if(q&16)S(ee,W,te,E,X);else if(q&2&&W.class!==te.class&&l(ee,"class",null,te.class,X),q&4&&l(ee,"style",W.style,te.style,X),q&8){const ge=D.dynamicProps;for(let Le=0;Le<ge.length;Le++){const Te=ge[Le],pe=W[Te],Ee=te[Te];(Ee!==pe||Te==="value")&&l(ee,Te,pe,Ee,X,E)}}q&1&&N.children!==D.children&&p(ee,D.children)}else!J&&R==null&&S(ee,W,te,E,X);((he=te.onVnodeUpdated)||C)&&sn(()=>{he&&Gn(he,E,D,N),C&&Hi(D,N,E,"updated")},$)},b=(N,D,E,$,X,K,J)=>{for(let ee=0;ee<D.length;ee++){const q=N[ee],R=D[ee],C=q.el||mr(q),W=C&&(q.type===Zt||!$s(q,R)||q.shapeFlag&198)?r(C):E;v(q,R,W,null,$,X,K,J,!0)}},S=(N,D,E,$,X)=>{if(D!==E){if(D!==St)for(const K in D)!lr(K)&&!(K in E)&&l(N,K,D[K],null,X,$);for(const K in E){if(lr(K))continue;const J=E[K],ee=D[K];J!==ee&&K!=="value"&&l(N,K,ee,J,X,$)}"value"in E&&l(N,"value",D.value,E.value,X)}},I=(N,D,E,$,X,K,J,ee,q)=>{const R=D.el=N?N.el:o(""),C=D.anchor=N?N.anchor:o("");let{patchFlag:W,dynamicChildren:te,slotScopeIds:he}=D;he&&(ee=ee?ee.concat(he):he),N==null?(i(R,E,$),i(C,E,$),U(D.children||[],E,C,X,K,J,ee,q)):W>0&&W&64&&te&&N.dynamicChildren&&N.dynamicChildren.length===te.length?(b(N.dynamicChildren,te,E,X,K,J,ee),(D.key!=null||X&&D===X.subTree)&&Mh(N,D,!0)):B(N,D,E,C,X,K,J,ee,q)},z=(N,D,E,$,X,K,J,ee,q)=>{D.slotScopeIds=ee,N==null?D.shapeFlag&512?X.ctx.activate(D,E,$,J,q):V(D,E,$,X,K,J,q):A(N,D,q)},V=(N,D,E,$,X,K,J)=>{const ee=N.component=ym(N,$,X);if(_c(N)&&(ee.ctx.renderer=ce),bm(ee,!1,J),ee.asyncDep){if(X&&X.registerDep(ee,L,J,K),!N.el){const q=ee.subTree=zn(Hn);g(null,q,D,E),N.placeholder=q.el}}else L(ee,N,D,E,X,K,J)},A=(N,D,E)=>{const $=D.component=N.component;if(Zp(N,D,E))if($.asyncDep&&!$.asyncResolved){D.el=N.el,D.placeholder=N.placeholder,k($,D,E);return}else $.next=D,$.update();else D.el=N.el,D.placeholder=N.placeholder,$.vnode=D},L=(N,D,E,$,X,K,J)=>{const ee=()=>{if(N.isMounted){let{next:W,bu:te,u:he,parent:ge,vnode:Le}=N;{const Re=Sh(N);if(Re){W&&(W.el=Le.el,k(N,W,J)),Re.asyncDep.then(()=>{const Ce=()=>{N.job.flags&8||(X&&X.pendingBranch?sn(Ce,X):R())};Ce.flags=48,sn(Ce,X)});return}}let Te=W,pe;Gi(N,!1),W?(W.el=Le.el,k(N,W,J)):W=Le,te&&oa(te),(pe=W.props&&W.props.onVnodeBeforeUpdate)&&Gn(pe,ge,W,Le),Gi(N,!0);const Ee=ru(N),be=N.subTree;N.subTree=Ee,v(be,Ee,r(be.el||mr(be)),j(be),N,X,K),W.el=Ee.el,Te===null&&Qp(N,Ee.el),he&&sn(he,X),(pe=W.props&&W.props.onVnodeUpdated)&&sn(()=>Gn(pe,ge,W,Le),X)}else{let W;const{el:te,props:he}=D,{bm:ge,m:Le,parent:Te,root:pe,type:Ee}=N,be=dr(D);Gi(N,!1),ge&&oa(ge),!be&&(W=he&&he.onVnodeBeforeMount)&&Gn(W,Te,D),Gi(N,!0);{pe.ce&&pe.ce._hasShadowRoot()&&pe.ce._injectChildStyle(Ee,N.parent?N.parent.type:void 0);const Re=N.subTree=ru(N);v(null,Re,E,$,N,X,K),D.el=Re.el}if(Le&&sn(Le,X),!be&&(W=he&&he.onVnodeMounted)){const Re=D;sn(()=>Gn(W,Te,Re),X)}(D.shapeFlag&256||Te&&dr(Te.vnode)&&Te.vnode.shapeFlag&256)&&N.a&&sn(N.a,X),N.isMounted=!0,D=E=$=null}};N.scope.on();const q=N.effect=new If(ee);N.scope.off();const R=N.update=q.run.bind(q),C=N.job=q.runIfDirty.bind(q);C.i=N,C.id=N.uid,q.scheduler=()=>vc(C),Gi(N,!0),R()},k=(N,D,E)=>{D.component=N;const $=N.vnode.props;N.vnode=D,N.next=null,tm(N,D.props,$,E),rm(N,D.children,E),Qn(),Jf(N),ei()},B=(N,D,E,$,X,K,J,ee,q=!1)=>{const R=N&&N.children,C=N?N.shapeFlag:0,W=D.children,{patchFlag:te,shapeFlag:he}=D;if(te>0){if(te&128){le(R,W,E,$,X,K,J,ee,q);return}else if(te&256){Z(R,W,E,$,X,K,J,ee,q);return}}he&8?(C&16&&O(R,X,K),W!==R&&p(E,W)):C&16?he&16?le(R,W,E,$,X,K,J,ee,q):O(R,X,K,!0):(C&8&&p(E,""),he&16&&U(W,E,$,X,K,J,ee,q))},Z=(N,D,E,$,X,K,J,ee,q)=>{N=N||ts,D=D||ts;const R=N.length,C=D.length,W=Math.min(R,C);let te;for(te=0;te<W;te++){const he=D[te]=q?pi(D[te]):Xn(D[te]);v(N[te],he,E,null,X,K,J,ee,q)}R>C?O(N,X,K,!0,!1,W):U(D,E,$,X,K,J,ee,q,W)},le=(N,D,E,$,X,K,J,ee,q)=>{let R=0;const C=D.length;let W=N.length-1,te=C-1;for(;R<=W&&R<=te;){const he=N[R],ge=D[R]=q?pi(D[R]):Xn(D[R]);if($s(he,ge))v(he,ge,E,null,X,K,J,ee,q);else break;R++}for(;R<=W&&R<=te;){const he=N[W],ge=D[te]=q?pi(D[te]):Xn(D[te]);if($s(he,ge))v(he,ge,E,null,X,K,J,ee,q);else break;W--,te--}if(R>W){if(R<=te){const he=te+1,ge=he<C?D[he].el:$;for(;R<=te;)v(null,D[R]=q?pi(D[R]):Xn(D[R]),E,ge,X,K,J,ee,q),R++}}else if(R>te)for(;R<=W;)re(N[R],X,K,!0),R++;else{const he=R,ge=R,Le=new Map;for(R=ge;R<=te;R++){const Ie=D[R]=q?pi(D[R]):Xn(D[R]);Ie.key!=null&&Le.set(Ie.key,R)}let Te,pe=0;const Ee=te-ge+1;let be=!1,Re=0;const Ce=new Array(Ee);for(R=0;R<Ee;R++)Ce[R]=0;for(R=he;R<=W;R++){const Ie=N[R];if(pe>=Ee){re(Ie,X,K,!0);continue}let Ye;if(Ie.key!=null)Ye=Le.get(Ie.key);else for(Te=ge;Te<=te;Te++)if(Ce[Te-ge]===0&&$s(Ie,D[Te])){Ye=Te;break}Ye===void 0?re(Ie,X,K,!0):(Ce[Ye-ge]=R+1,Ye>=Re?Re=Ye:be=!0,v(Ie,D[Ye],E,null,X,K,J,ee,q),pe++)}const ke=be?cm(Ce):ts;for(Te=ke.length-1,R=Ee-1;R>=0;R--){const Ie=ge+R,Ye=D[Ie],$e=D[Ie+1],rt=Ie+1<C?$e.el||mr($e):$;Ce[R]===0?v(null,Ye,E,rt,X,K,J,ee,q):be&&(Te<0||R!==ke[Te]?fe(Ye,E,rt,2):Te--)}}},fe=(N,D,E,$,X=null)=>{const{el:K,type:J,transition:ee,children:q,shapeFlag:R}=N;if(R&6){fe(N.component.subTree,D,E,$);return}if(R&128){N.suspense.move(D,E,$);return}if(R&64){J.move(N,D,E,ce);return}if(J===Zt){i(K,D,E);for(let W=0;W<q.length;W++)fe(q[W],D,E,$);i(N.anchor,D,E);return}if(J===fo){_(N,D,E);return}if($!==2&&R&1&&ee)if($===0)ee.persisted&&!K[da]?i(K,D,E):(ee.beforeEnter(K),i(K,D,E),sn(()=>ee.enter(K),X));else{const{leave:W,delayLeave:te,afterLeave:he}=ee,ge=()=>{N.ctx.isUnmounted?s(K):i(K,D,E)},Le=()=>{const Te=K._isLeaving||!!K[da];K._isLeaving&&K[da](!0),ee.persisted&&!Te?ge():W(K,()=>{ge(),he&&he()})};te?te(K,ge,Le):Le()}else i(K,D,E)},re=(N,D,E,$=!1,X=!1)=>{const{type:K,props:J,ref:ee,children:q,dynamicChildren:R,shapeFlag:C,patchFlag:W,dirs:te,cacheIndex:he,memo:ge}=N;if((W===-2||R&&R.hasOnce)&&(X=!1),ee!=null&&(Qn(),hr(ee,null,E,N,!0),ei()),he!=null&&(!N.ctx||N.ctx===D)&&(D.renderCache[he]=void 0),C&256&&D.ctx.deactivate(N))return;const Le=C&1&&te,Te=!dr(N);let pe;if(Te&&(pe=J&&J.onVnodeBeforeUnmount)&&Gn(pe,D,N),C&6)ue(N.component,E,$);else{if(C&128){N.suspense.unmount(E,$);return}Le&&Hi(N,null,D,"beforeUnmount"),C&64?N.type.remove(N,D,E,ce,$):R&&!R.hasOnce&&(K!==Zt||W>0&&W&64)?O(R,D,E,!1,!0):(K===Zt&&W&384||!X&&C&16)&&O(q,D,E),$&&de(N)}const Ee=ge!=null&&he==null;(Te&&(pe=J&&J.onVnodeUnmounted)||Le||Ee)&&sn(()=>{pe&&Gn(pe,D,N),Le&&Hi(N,null,D,"unmounted"),Ee&&(N.el=null)},E)},de=N=>{const{type:D,el:E,anchor:$,transition:X}=N,K=D===Zt;if(K&&!X){ne(E,$);return}if(D===fo){x(N),X&&!X.persisted&&X.afterLeave&&X.afterLeave();return}const J=K?ll(N):N,ee=()=>{K?r(E)&&ne(E,$):s(E),X&&!X.persisted&&X.afterLeave&&X.afterLeave()};if(J&&J.shapeFlag&1&&X&&!X.persisted){const{leave:q,delayLeave:R}=X,C=J.el,W=()=>q(C,ee);R?R(C,ee,W):W()}else ee()},ne=(N,D)=>{let E;for(;N!==D;)E=h(N),s(N),N=E;s(D)},ue=(N,D,E)=>{const{bum:$,scope:X,job:K,subTree:J,um:ee,m:q,a:R}=N;lu(q),lu(R),$&&oa($),X.stop(),K?(K.flags|=8,re(J,N,D,E)):J&&(J.transition=N.vnode.transition,re(J,N,D,E)),ee&&sn(ee,D);const C=()=>{N.isUnmounted=!0};C.flags=16,sn(C,D)},O=(N,D,E,$=!1,X=!1,K=0)=>{for(let J=K;J<N.length;J++)re(N[J],D,E,$,X)},j=N=>{if(N.shapeFlag&6)return j(N.component.subTree);if(N.shapeFlag&128)return N.suspense.next();const D=h(N.anchor||N.el),E=D&&D[wp];return E?h(E):D},ie=(N,D,E)=>{const $=N&&D._vnode?void 0:N&&N.component?N.component.uid:_m();_p(()=>{N==null?D._vnode&&re(D._vnode,null,null,!0):v(D._vnode||null,N,D,null,null,null,E),D._vnode=N},$)},ce={p:v,um:re,m:fe,r:de,mt:V,mc:U,pc:B,pbc:b,n:j,o:n};return{render:ie,hydrate:void 0,createApp:Xp(ie)}}function ga({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Gi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function lm(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Mh(n,e,t=!1){const i=n.children,s=e.children;if(Qe(i)&&Qe(s))for(let l=0;l<i.length;l++){const f=i[l];let o=s[l];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=s[l]=pi(s[l]),o.el=f.el),!t&&o.patchFlag!==-2&&Mh(f,o)),o.type===Yo&&(o.patchFlag===-1&&(o=s[l]=pi(o)),o.el=f.el),o.type===Hn&&!o.el&&(o.el=f.el)}}function cm(n){const e=n.slice(),t=[0];let i,s,l,f,o;const a=n.length;for(i=0;i<a;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(l=0,f=t.length-1;l<f;)o=l+f>>1,n[t[o]]<c?l=o+1:f=o;c<n[t[l]]&&(l>0&&(e[i]=t[l-1]),t[l]=i)}}for(l=t.length,f=t[l-1];l-- >0;)t[l]=f,f=e[f];return t}function Sh(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Sh(e)}function lu(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function mr(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return mr(e.subTree);const t=n.suspense;return t&&t.activeBranch?mr(t.activeBranch):null}const Eh=n=>n.__isSuspense,um=Symbol("_deferredEnter");function fm(n,e){e&&e.pendingBranch?Qe(n)?e.effects.push(...n):e.effects.push(n):vp(n)}const Zt=Symbol.for("v-fgt"),Yo=Symbol.for("v-txt"),Hn=Symbol.for("v-cmt"),fo=Symbol.for("v-stc"),rs=[];let xn=null;function ut(n=!1){rs.push(xn=n?null:[])}function wh(){rs.pop(),xn=rs[rs.length-1]||null}let Er=1;function cu(n,e=!1){Er+=n,n<0&&xn&&e&&(xn.hasOnce=!0)}function Th(n){return n.dynamicChildren=Er>0?xn||ts:null,wh(),Er>0&&xn&&xn.push(n),n}function ft(n,e,t,i,s,l){return Th(De(n,e,t,i,s,l,!0))}function hm(n,e,t,i,s){return Th(zn(n,e,t,i,s,!0))}function Mc(n){return n?n.__v_isVNode===!0:!1}function $s(n,e){return n.type===e.type&&n.key===e.key}const Ah=({key:n})=>n??null,ho=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Dt(n)||Qt(n)||tt(n)?{i:En,r:n,k:e,f:!!t}:n:null);function De(n,e=null,t=null,i=0,s=null,l=n===Zt?0:1,f=!1,o=!1){const a={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Ah(e),ref:e&&ho(e),scopeId:eh,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:l,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:En};return o?(Co(a,t),l&128&&n.normalize(a)):t&&(a.shapeFlag|=Dt(t)?8:16),Er>0&&!f&&xn&&(a.patchFlag>0||l&6)&&a.patchFlag!==32&&xn.push(a),a}const zn=dm;function dm(n,e=null,t=null,i=0,s=null,l=!1){if((!n||n===Bp)&&(n=Hn),Mc(n)){const o=Us(n,e,!0);return t&&Co(o,t),Er>0&&!l&&xn&&(o.shapeFlag&6?xn[xn.indexOf(n)]=o:xn.push(o)),o.patchFlag=-2,o}if(wm(n)&&(n=n.__vccOpts),e){e=pm(e);let{class:o,style:a}=e;o&&!Dt(o)&&(e.class=yr(o)),bt(a)&&(gc(a)&&!Qe(a)&&(a=Ft({},a)),e.style=Go(a))}const f=Dt(n)?1:Eh(n)?128:$o(n)?64:bt(n)?4:tt(n)?2:0;return De(n,e,t,i,s,f,l,!0)}function pm(n){return n?gc(n)?Ft({},n):gh(n)?Ft({},n[Ih]||n):n:null}function Us(n,e,t=!1,i=!1){const{props:s,ref:l,patchFlag:f,children:o,transition:a}=n,c=e?gm(s||{},e):s,p={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Ah(c),ref:e&&e.ref?t&&l?Qe(l)?l.concat(ho(e)):[l,ho(e)]:ho(e):l,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:o,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==Zt?f===-1?16:f|16:f,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:a,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Us(n.ssContent),ssFallback:n.ssFallback&&Us(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return a&&i&&fr(p,a.clone(p)),p}function Dn(n=" ",e=0){return zn(Yo,null,n,e)}function mm(n,e){const t=zn(fo,null,n);return t.staticCount=e,t}function $t(n="",e=!1){return e?(ut(),hm(Hn,null,n)):zn(Hn,null,n)}function Xn(n){return n==null||typeof n=="boolean"?zn(Hn):Qe(n)?zn(Zt,null,n.slice()):Mc(n)?pi(n):zn(Yo,null,String(n))}function pi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Us(n)}function Co(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Qe(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Co(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!gh(e)?e._ctx=En:s===3&&En&&(En.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(tt(e)){if(i&65){Co(n,{default:e});return}e={default:e,_ctx:En},t=32}else e=String(e),i&64?(t=16,e=[Dn(e)]):t=8;n.children=e,n.shapeFlag|=t}function gm(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=yr([e.class,i.class]));else if(s==="style")e.style=Go([e.style,i.style]);else if(ko(s)){const l=e[s],f=i[s];f&&l!==f&&!(Qe(l)&&l.includes(f))?e[s]=l?[].concat(l,f):f:f==null&&l==null&&!zo(s)&&(e[s]=f)}else s!==""&&(e[s]=i[s])}return e}function Gn(n,e,t,i=null){Vn(n,e,7,[t,i])}const vm=uh();let Ch=0;function _m(){return Ch}function ym(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||vm,l={uid:Ch++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Hd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:_h(i,s),emitsOptions:fh(i,s),emit:null,emitted:null,propsDefaults:St,inheritAttrs:i.inheritAttrs,ctx:St,data:St,props:St,attrs:St,slots:St,refs:St,setupState:St,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return l.ctx={_:l},l.root=e?e.root:l,l.emit=Kp.bind(null,l),n.ce&&n.ce(l),l}let ln=null;const xm=()=>ln||En;let Ro,wr;{const n=Ho(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),l=>{s.length>1?s.forEach(f=>f(l)):s[0](l)}};Ro=e("__VUE_INSTANCE_SETTERS__",t=>ln=t),wr=e("__VUE_SSR_SETTERS__",t=>Tr=t)}const Ir=n=>{const e=ln;return Ro(n),n.scope.on(),()=>{n.scope.off(),Ro(e)}},uu=()=>{ln&&ln.scope.off(),Ro(null)};function Rh(n){return n.vnode.shapeFlag&4}let Tr=!1;function bm(n,e=!1,t=!1){e&&wr(e);const{props:i,children:s}=n.vnode,l=Rh(n);em(n,i,l,e),sm(n,s,t||e);const f=l?Mm(n,e):void 0;return e&&wr(!1),f}function Mm(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,kp);const{setup:i}=t;if(i){Qn();const s=n.setupContext=i.length>1?Em(n):null,l=Ir(n),f=Pr(i,n,0,[n.props,s]),o=Sf(f);if(ei(),l(),(o||n.sp)&&!dr(n)&&rh(n),o){if(f.then(uu,uu),e)return f.then(a=>{wr(!0);try{fu(n,a,e)}finally{wr(!1)}}).catch(a=>{Xo(a,n,0,void 0,!0),n.ssrRender=(c,p)=>p("<!---->")});n.asyncDep=f}else fu(n,f)}else Ph(n)}function fu(n,e,t){tt(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:bt(e)&&(n.setupState=$f(e)),Ph(n)}function Ph(n,e,t){const i=n.type;n.render||(n.render=i.render||qn);{const s=Ir(n);Qn();try{zp(n)}finally{ei(),s()}}}const Ih=Symbol(),Sm={get(n,e){return Jt(n,"get",""),e===Ih?n:n[e]}};function Em(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Sm),slots:n.slots,emit:n.emit,expose:e}}function qo(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy($f(ap(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in pr)return pr[t](n)},has(e,t){return t in e||t in pr}})):n.proxy}function wm(n){return tt(n)&&"__vccOpts"in n}const nn=(n,e)=>hp(n,e,Tr),Tm="3.5.45";/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let dl;const hu=typeof window<"u"&&window.trustedTypes;if(hu)try{dl=hu.createPolicy("vue",{createHTML:n=>n})}catch{}const Dh=dl?n=>dl.createHTML(n):n=>n,Am="http://www.w3.org/2000/svg",Cm="http://www.w3.org/1998/Math/MathML",di=typeof document<"u"?document:null,du=di&&di.createElement("template"),Rm={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?di.createElementNS(Am,n):e==="mathml"?di.createElementNS(Cm,n):t?di.createElement(n,{is:t}):di.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>di.createTextNode(n),createComment:n=>di.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>di.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,l){const f=t?t.previousSibling:e.lastChild;if(s&&(s===l||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===l||!(s=s.nextSibling)););else{du.innerHTML=Dh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const o=du.content;if(i==="svg"||i==="mathml"){const a=o.firstChild;for(;a.firstChild;)o.appendChild(a.firstChild);o.removeChild(a)}e.insertBefore(o,t)}return[f?f.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Pm=Symbol("_vtc");function Im(n,e,t){const i=n[Pm];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Po=Symbol("_vod"),Lh=Symbol("_vsh"),Dm={name:"show",beforeMount(n,{value:e},{transition:t}){n[Po]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):Ks(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),Ks(n,!0),i.enter(n)):i.leave(n,()=>{Ks(n,!1)}):Ks(n,e))},beforeUnmount(n,{value:e}){Ks(n,e)}};function Ks(n,e){n.style.display=e?n[Po]:"none",n[Lh]=!e}const Lm=Symbol(""),Nm=/(?:^|;)\s*display\s*:/;function Um(n,e,t){const i=n.style,s=Dt(t);let l=!1;if(t&&!s){if(e)if(Dt(e))for(const f of e.split(";")){const o=f.slice(0,f.indexOf(":")).trim();t[o]==null&&rr(i,o,"")}else for(const f in e)t[f]==null&&rr(i,f,"");for(const f in t){f==="display"&&(l=!0);const o=t[f];o!=null?Fm(n,f,!Dt(e)&&e?e[f]:void 0,o)||rr(i,f,o):rr(i,f,"")}}else if(s){if(e!==t){const f=i[Lm];f&&(t+=";"+f),i.cssText=t,l=Nm.test(t)}}else e&&n.removeAttribute("style");Po in n&&((!s||e!==t)&&(n[Po]=l?i.display:""),n[Lh]&&(i.display="none"))}const zr=/\s*!important$/;function rr(n,e,t){if(Qe(t))t.forEach(i=>rr(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))zr.test(t)?n.setProperty(e,t.replace(zr,""),"important"):n.setProperty(e,t);else{const i=Om(n,e);zr.test(t)?n.setProperty(cs(i),t.replace(zr,""),"important"):n[i]=t}}const pu=["Webkit","Moz","ms"],va={};function Om(n,e){const t=va[e];if(t)return t;let i=Bn(e);if(i!=="filter"&&i in n)return va[e]=i;i=Tf(i);for(let s=0;s<pu.length;s++){const l=pu[s]+i;if(l in n)return va[e]=l}return e}function Fm(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Dt(i)&&t===i}const mu="http://www.w3.org/1999/xlink";function gu(n,e,t,i,s,l=kd(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(mu,e.slice(6,e.length)):n.setAttributeNS(mu,e,t):t==null||l&&!Cf(t)?n.removeAttribute(e):n.setAttribute(e,l?"":Zn(t)?String(t):t)}function vu(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Dh(t):t);return}const l=n.tagName;if(e==="value"&&l!=="PROGRESS"&&!l.includes("-")){const o=l==="OPTION"?n.getAttribute("value")||"":n.value,a=t==null?n.type==="checkbox"?"on":"":String(t);(o!==a||!("_value"in n))&&(n.value=a),t==null&&n.removeAttribute(e),n._value=t;return}let f=!1;if(t===""||t==null){const o=typeof n[e];o==="boolean"?t=Cf(t):t==null&&o==="string"?(t="",f=!0):o==="number"&&(t=0,f=!0)}try{n[e]=t}catch{}f&&n.removeAttribute(s||e)}function Bm(n,e,t,i){n.addEventListener(e,t,i)}function km(n,e,t,i){n.removeEventListener(e,t,i)}const _u=Symbol("_vei");function zm(n,e,t,i,s=null){const l=n[_u]||(n[_u]={}),f=l[e];if(i&&f)f.value=i;else{const[o,a]=Gm(e);if(i){const c=l[e]=Xm(i,s);Bm(n,o,c,a)}else f&&(km(n,o,f,a),l[e]=void 0)}}const Vm=/(Once|Passive|Capture)$/,Hm=/^on:?(?:Once|Passive|Capture)$/;function Gm(n){let e,t;for(;(t=n.match(Vm))&&!Hm.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):cs(n.slice(2)),e]}let _a=0;const Wm=Promise.resolve(),jm=()=>_a||(Wm.then(()=>_a=0),_a=Date.now());function Xm(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const s=t.value;if(Qe(s)){const l=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{l.call(i),i._stopped=!0};const f=s.slice(),o=[i];for(let a=0;a<f.length&&!i._stopped;a++){const c=f[a];c&&Vn(c,e,5,o)}}else Vn(s,e,5,[i])};return t.value=n,t.attached=jm(),t}const yu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,$m=(n,e,t,i,s,l)=>{const f=s==="svg";e==="class"?Im(n,i,f):e==="style"?Um(n,t,i):ko(e)?zo(e)||zm(n,e,t,i,l):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Km(n,e,i,f))?(vu(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&gu(n,e,i,f,l,e!=="value")):n._isVueCE&&(Ym(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Dt(i)))?vu(n,Bn(e),i,l,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),gu(n,e,i,f))};function Km(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&yu(e)&&tt(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return yu(e)&&Dt(t)?!1:e in n}function Ym(n,e){const t=n._def.props;if(!t)return!1;const i=Bn(e);return Array.isArray(t)?t.some(s=>Bn(s)===i):Object.keys(t).some(s=>Bn(s)===i)}const qm=Ft({patchProp:$m},Rm);let xu;function Jm(){return xu||(xu=om(qm))}const Zm=((...n)=>{const e=Jm().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=eg(i);if(!s)return;const l=e._component;!tt(l)&&!l.render&&!l.template&&(l.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const f=t(s,!1,Qm(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),f},e});function Qm(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function eg(n){return Dt(n)?document.querySelector(n):n}const Ui=[{name:"Dirty Sink",surface:"Stainless steel",description:"Soapy bends around the drain.",color:7900308,accent:10345962,grip:.74,width:3.6,rx:11,rz:7.8,bend:1.3,hill:.28,ramps:[{crest:14,height:.68},{crest:86,height:.56}]},{name:"Charcuterie Board",surface:"End-grain wood",description:"Fast sweepers between the cheese and crackers.",color:10249016,accent:16104310,grip:1.02,width:3.8,rx:12.4,rz:7.3,bend:2,hill:.4,ramps:[{crest:24,height:.73},{crest:145,height:.64}]},{name:"Electric Grill",surface:"Ribbed cast iron",description:"Tight corners and greasy rollers.",color:4931905,accent:16742730,grip:.86,width:3.25,rx:10.2,rz:7.5,bend:2.7,hill:.55,ramps:[{crest:12,height:.62},{crest:137,height:.77}]}],Rt=160,po=2,pl=7,ml=5,on=(n,e,t)=>Math.max(e,Math.min(t,n)),Io=n=>(n%Rt+Rt)%Rt,Mi=n=>Math.atan2(Math.sin(n),Math.cos(n));function tg(n){return Array.from({length:Rt},(e,t)=>{const i=t/Rt*Math.PI*2;let s=0;for(const l of n.ramps){const f=t-l.crest;s+=l.height*Math.max(0,1+f/(f<0?pl:-ml))}return{x:n.rx*Math.sin(i)+n.bend*Math.sin(i*2),z:n.rz*Math.cos(i)+n.bend*.37*Math.sin(i*3),y:s+.24+n.hill*(.5+.5*Math.sin(i*3-.7))}})}const Sc=Ui.map(tg);function Ot(n,e){const t=Sc[n],i=Io(e),s=Math.floor(i),l=i-s,f=t[s],o=t[(s+1)%Rt],a=Math.atan2(o.z-f.z,o.x-f.x);return{x:f.x+(o.x-f.x)*l,z:f.z+(o.z-f.z)*l,y:f.y+(o.y-f.y)*l,heading:a}}function or(n,e,t){const i=Sc[n];let s=1/0,l=0,f=0;for(let o=0;o<Rt;o++){const a=i[o],c=i[(o+1)%Rt],p=c.x-a.x,r=c.z-a.z,h=on(((e-a.x)*p+(t-a.z)*r)/(p*p+r*r),0,1),u=e-a.x-p*h,d=t-a.z-r*h,v=u*u+d*d;v>=s||(s=v,l=o+h,f=(d*p-u*r)/Math.hypot(p,r))}return{distance:Math.sqrt(s),index:Io(l),offset:f}}const Pi=[{name:"Classic mustard",color:16760086,wins:0},{name:"Ketchup",color:12854297,wins:0},{name:"Pickle relish",color:6521131,wins:1},{name:"Crispy onions",color:14260816,wins:2},{name:"Chili crunch",color:7740688,wins:4},{name:"Jalapeños",color:4293160,wins:6}],Di=()=>({throttle:0,steer:0,brake:!1,boost:!1,ready:!1,rematch:!1,rear:!1,course:0,topping:0});function ng(n){if(!n||typeof n!="object")return Di();const e=n,t=i=>typeof i=="number"&&Number.isFinite(i)?on(i,-1,1):0;return{throttle:t(e.throttle),steer:t(e.steer),brake:e.brake===!0,boost:e.boost===!0,ready:e.ready===!0,rematch:e.rematch===!0,rear:e.rear===!0,topping:Number.isInteger(e.topping)?on(e.topping,0,Pi.length-1):0,course:Number.isInteger(e.course)?on(e.course,0,Ui.length-1):0}}const Ut=1/60,ig=36,sg=150,rg=1.44,og=.46,ag=.24,Ys=1.25,Vr=9.81,gr=58;function hs(n,e){const t=Ot(n,-4),i=e===0?-.83:.83;return{x:t.x-Math.sin(t.heading)*i,z:t.z+Math.cos(t.heading)*i,heading:t.heading,vx:0,vz:0,yaw:0,steer:0,wheel:0,boostTicks:0,boostCooldown:0,boostHeld:!1,hop:0,hopVelocity:0,topping:e,airborne:!1,airY:t.y,airVY:0,takeoffFrame:0,landingFrame:0,fallTicks:0,safeIndex:Rt-4,fallFrame:0,recoveryFrame:0,impactFrame:0,boostFrame:0,progress:-4,lastIndex:Rt-4,rear:!1,ready:!1,finish:null}}class gl{constructor(e=!1){qe(this,"state",{course:0,phase:"lobby",frame:0,courseTime:0,cars:[hs(0,0),hs(0,1)],winner:null,resultFrame:0});this.solo=e}snapshot(){return{...this.state,cars:this.state.cars.map(e=>({...e}))}}restore(e){this.state={...e,cars:e.cars.map(t=>({...t}))}}step(e){const t=this.state;t.frame++;const i=e[0]??Di(),s=this.solo?{...Di(),ready:!0,rear:!0,topping:1}:e[1]??Di();if(t.phase==="lobby"){t.course!==i.course&&(t.course=i.course,t.cars=[hs(t.course,0),hs(t.course,1)]);for(const[l,f]of[i,s].entries()){const o=t.cars[l];o.ready=f.ready,o.rear=f.rear,o.topping=f.topping}t.cars.every(l=>l.ready)&&(t.phase="countdown");return}if(t.phase==="countdown"){++t.courseTime>=180&&(t.phase="race",t.courseTime=0);return}if(t.phase==="finished"){(i.rematch||s.rematch&&!this.solo)&&(t.phase="lobby",t.courseTime=0,t.winner=null,t.cars=[hs(t.course,0),hs(t.course,1)]);return}t.courseTime++,this.drive(t.cars[0],i),this.drive(t.cars[1],this.solo?this.bot(t.cars[1]):s),this.collide(t.cars[0],t.cars[1]);for(const[l,f]of t.cars.entries()){if(f.fallTicks||f.recoveryFrame===t.frame)continue;const o=or(t.course,f.x,f.z),a=(o.index-f.lastIndex+Rt*1.5)%Rt-Rt/2;o.distance<=Ui[t.course].width/2&&Math.abs(a)<10&&(f.lastIndex=o.index,f.safeIndex=o.index,f.progress+=a),f.progress>=Rt*po&&(f.finish=t.courseTime,(t.winner===null||f.progress>t.cars[t.winner].progress)&&(t.winner=l))}t.winner!==null&&(t.phase="finished",t.resultFrame=t.frame)}bot(e){const t=Math.hypot(e.vx,e.vz),i=Ot(this.state.course,e.lastIndex+5+t*.62),s=Math.atan2(i.z-e.z,i.x-e.x),l=Mi(s-e.heading),f=Ot(this.state.course,e.lastIndex+15),o=Math.abs(Mi(f.heading-i.heading)),a=on(9.3-o*5.8,3.7,9.3);return{...Di(),steer:on(l*2.3-e.yaw*.11,-1,1),throttle:t>a?.12:.84,brake:t>a+.7}}drive(e,t){if(e.boostCooldown>0&&e.boostCooldown--,e.boostTicks>0&&e.boostTicks--,e.fallTicks){e.boostHeld=t.boost,this.dragBack(e);return}t.boost&&!e.airborne&&!e.boostHeld&&e.boostCooldown===0&&!t.brake&&(e.boostFrame=this.state.frame,e.boostTicks=ig,e.boostCooldown=sg),e.boostHeld=t.boost,(e.hop>0||e.hopVelocity>0)&&(e.hopVelocity-=Vr*2.8*Ut,e.hop=Math.max(0,e.hop+e.hopVelocity*Ut),e.hop===0&&(e.hopVelocity=0));const i=e.boostTicks>0&&!t.brake,s=i?1:t.throttle,l=this.state.course,{index:f,distance:o}=or(l,e.x,e.z),a=Ui[l];if(e.airborne){e.x+=e.vx*Ut,e.z+=e.vz*Ut,e.heading=Mi(e.heading+e.yaw*Ut),e.airVY-=Vr*Ut,e.airY+=e.airVY*Ut;const P=or(l,e.x,e.z),b=Ot(l,P.index).y;e.airY<=b&&(e.airborne=!1,e.airY=b,P.distance>a.width/2+.62?this.startRecovery(e):(e.landingFrame=this.state.frame,e.hopVelocity=Math.max(e.hopVelocity,on(-e.airVY*.66,0,2.8))),e.airVY=0);return}const c=o>a.width/2,p=Math.cos(e.heading),r=Math.sin(e.heading),h=e.vx*p+e.vz*r,u=-e.vx*r+e.vz*p;e.steer+=(t.steer*(.65-.24*on(Math.abs(h)/14,0,1))-e.steer)*.24;let d=-h*(c?2.1:.115)-h*Math.abs(h)*.012,v=-u*.24;i&&(d+=6.4);let m=0;const g=t.brake?.17:s*(i?.145:.11);for(const P of[1,-1]){const b=P===1?e.steer:0,S=Math.cos(b),I=Math.sin(b),z=P*rg/2;for(const V of[-1,1]){const A=V*og,L=h-e.yaw*A,k=u+e.yaw*z,B=L*S+k*I,Z=-L*I+k*S,le=Ys*Vr*(.25-P*g/2)*a.grip*(c?.55:1.98);let re=P===-1===e.rear?s*(i?13.5:8.6)*on(1-Math.abs(B)/(i?31:23),0,1):0;t.brake&&(re=-on(B*8,-le,le));let de=-Z*6.8;const ne=Math.hypot(re,de);ne>le&&(re*=le/ne,de*=le/ne);const ue=re*S-de*I,O=re*I+de*S;d+=ue,v+=O,m+=z*O-A*ue}}const y=Ot(l,f-1),_=Ot(l,f+1),x=Math.hypot(_.x-y.x,_.z-y.z),w=-Vr*(_.y-y.y)/x,M=Mi(_.heading-e.heading);d+=Ys*w*Math.cos(M),v+=Ys*w*Math.sin(M),e.vx+=(d*p-v*r)/Ys*Ut,e.vz+=(d*r+v*p)/Ys*Ut,e.yaw+=m/.42*Ut,e.heading=Mi(e.heading+e.yaw*Ut),e.x+=e.vx*Ut,e.z+=e.vz*Ut,e.wheel=(e.wheel+h/ag*Ut)%(2*Math.PI);const T=or(l,e.x,e.z),U=(T.index-e.lastIndex+Rt*1.5)%Rt-Rt/2;if(T.distance>a.width/2+.62||Math.abs(U)>=10){this.startRecovery(e);return}for(const P of a.ramps){if(c||f>=P.crest||T.index<P.crest||T.index-f>3)continue;const b=Ot(l,P.crest),S=Ot(l,P.crest-3),I=(b.y-S.y)/Math.hypot(b.x-S.x,b.z-S.z),z=e.vx*Math.cos(b.heading)+e.vz*Math.sin(b.heading);if(!(z<3)){e.airborne=!0,e.airY=b.y,e.airVY=z*I,e.takeoffFrame=this.state.frame;break}}}startRecovery(e){e.fallTicks=gr,e.fallFrame=this.state.frame,e.boostTicks=0,e.airborne=!1}dragBack(e){const t=Ot(this.state.course,e.safeIndex),i=--e.fallTicks,s=gr-i;if(s<=9){e.x+=e.vx*Ut*.38,e.z+=e.vz*Ut*.38,e.vx*=.81,e.vz*=.81,e.heading=Mi(e.heading+(e.yaw+1.25)*Ut);return}const l=.42+.58*Math.sin(s*.48)**2,f=on(l/(Math.max(1,i)*.62),0,1);e.x+=(t.x-e.x)*f,e.z+=(t.z-e.z)*f;const o=Math.sin(s*.33)*.53*i/gr;e.heading=Mi(e.heading+Mi(t.heading+o-e.heading)*Math.max(.08,f)),e.vx=0,e.vz=0,e.yaw=0,e.hop=0,e.hopVelocity=0,e.steer=0,i===0&&(e.x=t.x,e.z=t.z,e.heading=t.heading,e.recoveryFrame=this.state.frame)}collide(e,t){if(e.fallTicks||t.fallTicks||e.recoveryFrame===this.state.frame||t.recoveryFrame===this.state.frame)return;if(e.airborne||t.airborne){const s=l=>l.airborne?l.airY:Ot(this.state.course,l.lastIndex).y;if(Math.abs(s(e)-s(t))>.58)return}const i=.51;for(const s of[-.49,.49])for(const l of[-.49,.49]){const f=t.x+Math.cos(t.heading)*l-e.x-Math.cos(e.heading)*s,o=t.z+Math.sin(t.heading)*l-e.z-Math.sin(e.heading)*s,a=Math.hypot(f,o);if(a>=i*2)continue;const c=a>1e-6?f/a:1,p=a>1e-6?o/a:0,r=(i*2-a)*.5;e.x-=c*r,e.z-=p*r,t.x+=c*r,t.z+=p*r;const h=(e.vx-t.vx)*c+(e.vz-t.vz)*p;if(h<=0)continue;const u=h*.62;if(u>.29){e.impactFrame=t.impactFrame=this.state.frame;const d=on(2.35+u*.85,2.6,5.45);e.hopVelocity=Math.max(e.hopVelocity,d),t.hopVelocity=Math.max(t.hopVelocity,d)}e.vx-=c*u,e.vz-=p*u,t.vx+=c*u,t.vz+=p*u,e.yaw-=s*u*(Math.cos(e.heading)*p-Math.sin(e.heading)*c),t.yaw+=l*u*(Math.cos(t.heading)*p-Math.sin(t.heading)*c)}}}const bu=[["boost","boostFrame"],["impact","impactFrame"],["fall","fallFrame"],["recovery","recoveryFrame"],["takeoff","takeoffFrame"],["landing","landingFrame"]];class lg{constructor(){qe(this,"context");qe(this,"bus");qe(this,"noise");qe(this,"motor");qe(this,"motorGain");qe(this,"grit");qe(this,"gritFilter");qe(this,"heard",bu.map(()=>0));qe(this,"countdown",0);qe(this,"lastFrame",0);qe(this,"lastPhase","lobby");qe(this,"lap",0);const e=this.context=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-16,this.bus=e.createGain(),this.bus.gain.value=.55,this.bus.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);const i=this.noise.getChannelData(0);for(let l=0;l<i.length;l++)i[l]=Math.random()*2-1;this.motor=e.createOscillator(),this.motor.type="triangle",this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motor.connect(this.motorGain).connect(this.bus),this.motor.start();const s=e.createBufferSource();s.buffer=this.noise,s.loop=!0,this.grit=e.createGain(),this.grit.gain.value=0,this.gritFilter=e.createBiquadFilter(),this.gritFilter.type="bandpass",s.connect(this.gritFilter).connect(this.grit).connect(this.bus),s.start()}resume(){this.context.resume().catch(()=>{})}mute(e){this.bus.gain.setTargetAtTime(e?0:.55,this.context.currentTime,.035)}reset(){this.heard.fill(0),this.lastFrame=0,this.lastPhase="lobby",this.countdown=0,this.lap=0}update(e,t,i){if(this.context.state!=="running")return;const s=this.context.currentTime,l=e.cars[i],f=e.phase==="race"&&l.fallTicks>0,o=e.phase==="race"&&!f,a=o?Math.hypot(l.vx,l.vz):0,c=Math.abs(-l.vx*Math.sin(l.heading)+l.vz*Math.cos(l.heading));if(this.motor.frequency.setTargetAtTime(69+a*14+(l.boostTicks?44:0),s,.045),this.motorGain.gain.setTargetAtTime(o?.019+Math.min(a*.008,.11):0,s,.09),this.gritFilter.frequency.setTargetAtTime(f?560+Math.abs(Math.sin(l.fallTicks*.48))*640:360+a*52+c*80,s,.07),this.grit.gain.setTargetAtTime(f?.043+Math.abs(Math.sin(l.fallTicks*.48))*.11:o?Math.min(a*.005+c*.032,.22):0,s,.055),!!t){if(t.frame<this.lastFrame&&this.reset(),t.phase==="countdown"){const p=Math.max(1,Math.ceil((180-t.courseTime)/60));p!==this.countdown&&(this.tone(440,440,.14,.25,"square"),this.countdown=p)}else t.phase==="race"&&this.lastPhase==="countdown"&&this.tone(880,880,.3,.23,"square"),this.countdown=0;if(t.phase==="race"){const p=Math.max(0,Math.floor(t.cars[i].progress/Rt));p>this.lap&&(this.tone(430,630,.16,.13,"triangle"),this.tone(620,940,.17,.11,"triangle",.11),this.lap=p)}else t.phase==="lobby"&&(this.lap=0);this.lastPhase=t.phase,this.lastFrame=t.frame;for(const[p,[r,h]]of bu.entries()){const u=Math.max(...t.cars.map(v=>v[h]));if(u<=this.heard[p]||(this.heard[p]=u,t.frame-u>45))continue;const d=t.cars[i][h]===u?1:.48;this.play(r,on(d,0,1),t.course)}}}tone(e,t,i,s,l,f=0){const o=this.context,a=o.currentTime+f,c=o.createOscillator(),p=o.createGain();c.type=l,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(t,a+i),p.gain.setValueAtTime(Math.max(.001,s),a),p.gain.exponentialRampToValueAtTime(.001,a+i),c.connect(p).connect(this.bus),c.start(a),c.stop(a+i)}burst(e,t,i,s=0){const l=this.context,f=l.currentTime+s,o=l.createBufferSource(),a=l.createBiquadFilter(),c=l.createGain();o.buffer=this.noise,a.type="bandpass",a.frequency.value=e,a.Q.value=.8,c.gain.setValueAtTime(i,f),c.gain.exponentialRampToValueAtTime(.001,f+t),o.connect(a).connect(c).connect(this.bus),o.start(f,Math.random()*.2,t)}play(e,t,i){const s=[1250,490,1680][i];switch(e){case"boost":this.tone(78,365,.48,.22*t,"sawtooth"),this.tone(430,780,.19,.11*t,"triangle",.1),this.burst(930,.29,.27*t);break;case"impact":this.tone(162,51,.23,.32*t,"triangle"),this.burst(s,.16,.58*t),this.tone(710,230,.14,.12*t,"square",.045),this.tone(260,430,.1,.09*t,"sine",.14);break;case"fall":this.burst(s,.17,.38*t),this.tone(175,76,.16,.2*t,"triangle"),this.burst(s*.65,.17,.21*t,.2);break;case"takeoff":this.tone(210,510,.18,.13*t,"triangle"),this.burst(1600,.12,.13*t);break;case"landing":this.tone(110,47,.19,.22*t,"triangle"),this.burst(s,.14,.32*t);break;case"recovery":this.burst(660,.13,.31*t),this.tone(150,310,.17,.27*t,"triangle"),this.tone(480,750,.16,.16*t,"square",.08);break}}dispose(){this.context.close().catch(()=>{})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ec="169",cg=0,Mu=1,ug=2,Nh=1,Uh=2,hi=3,ki=0,cn=1,Yn=2,Oi=0,Is=1,Su=2,Eu=3,wu=4,fg=5,Qi=100,hg=101,dg=102,pg=103,mg=104,gg=200,vg=201,_g=202,yg=203,vl=204,_l=205,xg=206,bg=207,Mg=208,Sg=209,Eg=210,wg=211,Tg=212,Ag=213,Cg=214,yl=0,xl=1,bl=2,Os=3,Ml=4,Sl=5,El=6,wl=7,Oh=0,Rg=1,Pg=2,Fi=0,Ig=1,Dg=2,Lg=3,Fh=4,Ng=5,Ug=6,Og=7,Bh=300,Fs=301,Bs=302,Tl=303,Al=304,Jo=306,Do=1e3,ns=1001,Cl=1002,wn=1003,Fg=1004,Hr=1005,Un=1006,ya=1007,is=1008,yi=1009,kh=1010,zh=1011,Ar=1012,wc=1013,as=1014,vi=1015,Dr=1016,Tc=1017,Ac=1018,ks=1020,Vh=35902,Hh=1021,Gh=1022,Fn=1023,Wh=1024,jh=1025,Ds=1026,zs=1027,Xh=1028,Cc=1029,$h=1030,Rc=1031,Pc=1033,mo=33776,go=33777,vo=33778,_o=33779,Rl=35840,Pl=35841,Il=35842,Dl=35843,Ll=36196,Nl=37492,Ul=37496,Ol=37808,Fl=37809,Bl=37810,kl=37811,zl=37812,Vl=37813,Hl=37814,Gl=37815,Wl=37816,jl=37817,Xl=37818,$l=37819,Kl=37820,Yl=37821,yo=36492,ql=36494,Jl=36495,Kh=36283,Zl=36284,Ql=36285,ec=36286,Bg=3200,Yh=3201,qh=0,kg=1,Ii="",Nn="srgb",Vi="srgb-linear",Ic="display-p3",Zo="display-p3-linear",Lo="linear",Ct="srgb",No="rec709",Uo="p3",ds=7680,Tu=519,zg=512,Vg=513,Hg=514,Jh=515,Gg=516,Wg=517,jg=518,Xg=519,Au=35044,Cu="300 es",_i=2e3,Oo=2001;class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const l=s.indexOf(t);l!==-1&&s.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let l=0,f=s.length;l<f;l++)s[l].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xa=Math.PI/180,tc=180/Math.PI;function Lr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function $g(n,e){return(n%e+e)%e}function ba(n,e,t){return(1-t)*n+t*e}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),l=this.x-e.x,f=this.y-e.y;return this.x=l*i-f*s+e.x,this.y=l*s+f*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,i,s,l,f,o,a,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,l,f,o,a,c)}set(e,t,i,s,l,f,o,a,c){const p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=l,p[5]=a,p[6]=i,p[7]=f,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,l=this.elements,f=i[0],o=i[3],a=i[6],c=i[1],p=i[4],r=i[7],h=i[2],u=i[5],d=i[8],v=s[0],m=s[3],g=s[6],y=s[1],_=s[4],x=s[7],w=s[2],M=s[5],T=s[8];return l[0]=f*v+o*y+a*w,l[3]=f*m+o*_+a*M,l[6]=f*g+o*x+a*T,l[1]=c*v+p*y+r*w,l[4]=c*m+p*_+r*M,l[7]=c*g+p*x+r*T,l[2]=h*v+u*y+d*w,l[5]=h*m+u*_+d*M,l[8]=h*g+u*x+d*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],l=e[3],f=e[4],o=e[5],a=e[6],c=e[7],p=e[8];return t*f*p-t*o*c-i*l*p+i*o*a+s*l*c-s*f*a}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],l=e[3],f=e[4],o=e[5],a=e[6],c=e[7],p=e[8],r=p*f-o*c,h=o*a-p*l,u=c*l-f*a,d=t*r+i*h+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/d;return e[0]=r*v,e[1]=(s*c-p*i)*v,e[2]=(o*i-s*f)*v,e[3]=h*v,e[4]=(p*t-s*a)*v,e[5]=(s*l-o*t)*v,e[6]=u*v,e[7]=(i*a-c*t)*v,e[8]=(f*t-i*l)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,l,f,o){const a=Math.cos(l),c=Math.sin(l);return this.set(i*a,i*c,-i*(a*f+c*o)+f+e,-s*c,s*a,-s*(-c*f+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new st;function Zh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kg(){const n=Fo("canvas");return n.style.display="block",n}const Ru={};function xo(n){n in Ru||(Ru[n]=!0,console.warn(n))}function Yg(n,e,t){return new Promise(function(i,s){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:i()}}setTimeout(l,t)})}function qg(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Jg(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pu=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Iu=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Js={[Vi]:{transfer:Lo,primaries:No,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Nn]:{transfer:Ct,primaries:No,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Zo]:{transfer:Lo,primaries:Uo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Iu),fromReference:n=>n.applyMatrix3(Pu)},[Ic]:{transfer:Ct,primaries:Uo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Iu),fromReference:n=>n.applyMatrix3(Pu).convertLinearToSRGB()}},Zg=new Set([Vi,Zo]),gt={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Zg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Js[e].toReference,s=Js[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Js[n].primaries},getTransfer:function(n){return n===Ii?Lo:Js[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Js[e].luminanceCoefficients)}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ps;class Qg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=Fo("canvas")),ps.width=e.width,ps.height=e.height;const i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),l=s.data;for(let f=0;f<l.length;f++)l[f]=Ls(l[f]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e0=0;class Qh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let l;if(Array.isArray(s)){l=[];for(let f=0,o=s.length;f<o;f++)s[f].isDataTexture?l.push(Ea(s[f].image)):l.push(Ea(s[f]))}else l=Ea(s);i.url=l}return t||(e.images[this.uuid]=i),i}}function Ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let t0=0;class un extends Gs{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,i=ns,s=ns,l=Un,f=is,o=Fn,a=yi,c=un.DEFAULT_ANISOTROPY,p=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Lr(),this.name="",this.source=new Qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=l,this.minFilter=f,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Do:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Do:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Bh;un.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,i=0,s=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,l=this.w,f=e.elements;return this.x=f[0]*t+f[4]*i+f[8]*s+f[12]*l,this.y=f[1]*t+f[5]*i+f[9]*s+f[13]*l,this.z=f[2]*t+f[6]*i+f[10]*s+f[14]*l,this.w=f[3]*t+f[7]*i+f[11]*s+f[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,l;const a=e.elements,c=a[0],p=a[4],r=a[8],h=a[1],u=a[5],d=a[9],v=a[2],m=a[6],g=a[10];if(Math.abs(p-h)<.01&&Math.abs(r-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(p+h)<.1&&Math.abs(r+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,x=(u+1)/2,w=(g+1)/2,M=(p+h)/4,T=(r+v)/4,U=(d+m)/4;return _>x&&_>w?_<.01?(i=0,s=.707106781,l=.707106781):(i=Math.sqrt(_),s=M/i,l=T/i):x>w?x<.01?(i=.707106781,s=0,l=.707106781):(s=Math.sqrt(x),i=M/s,l=U/s):w<.01?(i=.707106781,s=.707106781,l=0):(l=Math.sqrt(w),i=T/l,s=U/l),this.set(i,s,l,t),this}let y=Math.sqrt((m-d)*(m-d)+(r-v)*(r-v)+(h-p)*(h-p));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(r-v)/y,this.z=(h-p)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n0 extends Gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const l=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);l.flipY=!1,l.generateMipmaps=i.generateMipmaps,l.internalFormat=i.internalFormat,this.textures=[];const f=i.count;for(let o=0;o<f;o++)this.textures[o]=l.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,l=this.textures.length;s<l;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Qh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends n0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ed extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i0 extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,l,f,o){let a=i[s+0],c=i[s+1],p=i[s+2],r=i[s+3];const h=l[f+0],u=l[f+1],d=l[f+2],v=l[f+3];if(o===0){e[t+0]=a,e[t+1]=c,e[t+2]=p,e[t+3]=r;return}if(o===1){e[t+0]=h,e[t+1]=u,e[t+2]=d,e[t+3]=v;return}if(r!==v||a!==h||c!==u||p!==d){let m=1-o;const g=a*h+c*u+p*d+r*v,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const w=Math.sqrt(_),M=Math.atan2(w,g*y);m=Math.sin(m*M)/w,o=Math.sin(o*M)/w}const x=o*y;if(a=a*m+h*x,c=c*m+u*x,p=p*m+d*x,r=r*m+v*x,m===1-o){const w=1/Math.sqrt(a*a+c*c+p*p+r*r);a*=w,c*=w,p*=w,r*=w}}e[t]=a,e[t+1]=c,e[t+2]=p,e[t+3]=r}static multiplyQuaternionsFlat(e,t,i,s,l,f){const o=i[s],a=i[s+1],c=i[s+2],p=i[s+3],r=l[f],h=l[f+1],u=l[f+2],d=l[f+3];return e[t]=o*d+p*r+a*u-c*h,e[t+1]=a*d+p*h+c*r-o*u,e[t+2]=c*d+p*u+o*h-a*r,e[t+3]=p*d-o*r-a*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,l=e._z,f=e._order,o=Math.cos,a=Math.sin,c=o(i/2),p=o(s/2),r=o(l/2),h=a(i/2),u=a(s/2),d=a(l/2);switch(f){case"XYZ":this._x=h*p*r+c*u*d,this._y=c*u*r-h*p*d,this._z=c*p*d+h*u*r,this._w=c*p*r-h*u*d;break;case"YXZ":this._x=h*p*r+c*u*d,this._y=c*u*r-h*p*d,this._z=c*p*d-h*u*r,this._w=c*p*r+h*u*d;break;case"ZXY":this._x=h*p*r-c*u*d,this._y=c*u*r+h*p*d,this._z=c*p*d+h*u*r,this._w=c*p*r-h*u*d;break;case"ZYX":this._x=h*p*r-c*u*d,this._y=c*u*r+h*p*d,this._z=c*p*d-h*u*r,this._w=c*p*r+h*u*d;break;case"YZX":this._x=h*p*r+c*u*d,this._y=c*u*r+h*p*d,this._z=c*p*d-h*u*r,this._w=c*p*r-h*u*d;break;case"XZY":this._x=h*p*r-c*u*d,this._y=c*u*r-h*p*d,this._z=c*p*d+h*u*r,this._w=c*p*r+h*u*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],l=t[8],f=t[1],o=t[5],a=t[9],c=t[2],p=t[6],r=t[10],h=i+o+r;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(p-a)*u,this._y=(l-c)*u,this._z=(f-s)*u}else if(i>o&&i>r){const u=2*Math.sqrt(1+i-o-r);this._w=(p-a)/u,this._x=.25*u,this._y=(s+f)/u,this._z=(l+c)/u}else if(o>r){const u=2*Math.sqrt(1+o-i-r);this._w=(l-c)/u,this._x=(s+f)/u,this._y=.25*u,this._z=(a+p)/u}else{const u=2*Math.sqrt(1+r-i-o);this._w=(f-s)/u,this._x=(l+c)/u,this._y=(a+p)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,l=e._z,f=e._w,o=t._x,a=t._y,c=t._z,p=t._w;return this._x=i*p+f*o+s*c-l*a,this._y=s*p+f*a+l*o-i*c,this._z=l*p+f*c+i*a-s*o,this._w=f*p-i*o-s*a-l*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,l=this._z,f=this._w;let o=f*e._w+i*e._x+s*e._y+l*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=f,this._x=i,this._y=s,this._z=l,this;const a=1-o*o;if(a<=Number.EPSILON){const u=1-t;return this._w=u*f+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*l+t*this._z,this.normalize(),this}const c=Math.sqrt(a),p=Math.atan2(c,o),r=Math.sin((1-t)*p)/c,h=Math.sin(t*p)/c;return this._w=f*r+this._w*h,this._x=i*r+this._x*h,this._y=s*r+this._y*h,this._z=l*r+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),l=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,i=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,l=e.elements;return this.x=l[0]*t+l[3]*i+l[6]*s,this.y=l[1]*t+l[4]*i+l[7]*s,this.z=l[2]*t+l[5]*i+l[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,l=e.elements,f=1/(l[3]*t+l[7]*i+l[11]*s+l[15]);return this.x=(l[0]*t+l[4]*i+l[8]*s+l[12])*f,this.y=(l[1]*t+l[5]*i+l[9]*s+l[13])*f,this.z=(l[2]*t+l[6]*i+l[10]*s+l[14])*f,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,l=e.x,f=e.y,o=e.z,a=e.w,c=2*(f*s-o*i),p=2*(o*t-l*s),r=2*(l*i-f*t);return this.x=t+a*c+f*r-o*p,this.y=i+a*p+o*c-l*r,this.z=s+a*r+l*p-f*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,l=e.elements;return this.x=l[0]*t+l[4]*i+l[8]*s,this.y=l[1]*t+l[5]*i+l[9]*s,this.z=l[2]*t+l[6]*i+l[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,l=e.z,f=t.x,o=t.y,a=t.z;return this.x=s*a-l*o,this.y=l*f-i*a,this.z=i*o-s*f,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new Q,Du=new Nr;class Ur{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const l=i.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let f=0,o=l.count;f<o;f++)e.isMesh===!0?e.getVertexPosition(f,Rn):Rn.fromBufferAttribute(l,f),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const s=e.children;for(let l=0,f=s.length;l<f;l++)this.expandByObject(s[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Wr.subVectors(this.max,Zs),ms.subVectors(e.a,Zs),gs.subVectors(e.b,Zs),vs.subVectors(e.c,Zs),Si.subVectors(gs,ms),Ei.subVectors(vs,gs),Wi.subVectors(ms,vs);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Ta(t,ms,gs,vs,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Ta(t,ms,gs,vs,Wr))?!1:(jr.crossVectors(Si,Ei),t=[jr.x,jr.y,jr.z],Ta(t,ms,gs,vs,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ai=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Rn=new Q,Gr=new Ur,ms=new Q,gs=new Q,vs=new Q,Si=new Q,Ei=new Q,Wi=new Q,Zs=new Q,Wr=new Q,jr=new Q,ji=new Q;function Ta(n,e,t,i,s){for(let l=0,f=n.length-3;l<=f;l+=3){ji.fromArray(n,l);const o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),a=e.dot(ji),c=t.dot(ji),p=i.dot(ji);if(Math.max(-Math.max(a,c,p),Math.min(a,c,p))>o)return!1}return!0}const s0=new Ur,Qs=new Q,Aa=new Q;class Dc{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):s0.setFromPoints(e).getCenter(i);let s=0;for(let l=0,f=e.length;l<f;l++)s=Math.max(s,i.distanceToSquared(e[l]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Aa)),this.expandByPoint(Qs.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new Q,Ca=new Q,Xr=new Q,wi=new Q,Ra=new Q,$r=new Q,Pa=new Q;class r0{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ca.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(Ca);const l=e.distanceTo(t)*.5,f=-this.direction.dot(Xr),o=wi.dot(this.direction),a=-wi.dot(Xr),c=wi.lengthSq(),p=Math.abs(1-f*f);let r,h,u,d;if(p>0)if(r=f*a-o,h=f*o-a,d=l*p,r>=0)if(h>=-d)if(h<=d){const v=1/p;r*=v,h*=v,u=r*(r+f*h+2*o)+h*(f*r+h+2*a)+c}else h=l,r=Math.max(0,-(f*h+o)),u=-r*r+h*(h+2*a)+c;else h=-l,r=Math.max(0,-(f*h+o)),u=-r*r+h*(h+2*a)+c;else h<=-d?(r=Math.max(0,-(-f*l+o)),h=r>0?-l:Math.min(Math.max(-l,-a),l),u=-r*r+h*(h+2*a)+c):h<=d?(r=0,h=Math.min(Math.max(-l,-a),l),u=h*(h+2*a)+c):(r=Math.max(0,-(f*l+o)),h=r>0?l:Math.min(Math.max(-l,-a),l),u=-r*r+h*(h+2*a)+c);else h=f>0?-l:l,r=Math.max(0,-(f*h+o)),u=-r*r+h*(h+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,r),s&&s.copy(Ca).addScaledVector(Xr,h),u}intersectSphere(e,t){li.subVectors(e.center,this.origin);const i=li.dot(this.direction),s=li.dot(li)-i*i,l=e.radius*e.radius;if(s>l)return null;const f=Math.sqrt(l-s),o=i-f,a=i+f;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,l,f,o,a;const c=1/this.direction.x,p=1/this.direction.y,r=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),p>=0?(l=(e.min.y-h.y)*p,f=(e.max.y-h.y)*p):(l=(e.max.y-h.y)*p,f=(e.min.y-h.y)*p),i>f||l>s||((l>i||isNaN(i))&&(i=l),(f<s||isNaN(s))&&(s=f),r>=0?(o=(e.min.z-h.z)*r,a=(e.max.z-h.z)*r):(o=(e.max.z-h.z)*r,a=(e.min.z-h.z)*r),i>a||o>s)||((o>i||i!==i)&&(i=o),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,s,l){Ra.subVectors(t,e),$r.subVectors(i,e),Pa.crossVectors(Ra,$r);let f=this.direction.dot(Pa),o;if(f>0){if(s)return null;o=1}else if(f<0)o=-1,f=-f;else return null;wi.subVectors(this.origin,e);const a=o*this.direction.dot($r.crossVectors(wi,$r));if(a<0)return null;const c=o*this.direction.dot(Ra.cross(wi));if(c<0||a+c>f)return null;const p=-o*wi.dot(Pa);return p<0?null:this.at(p/f,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,s,l,f,o,a,c,p,r,h,u,d,v,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,l,f,o,a,c,p,r,h,u,d,v,m)}set(e,t,i,s,l,f,o,a,c,p,r,h,u,d,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=l,g[5]=f,g[9]=o,g[13]=a,g[2]=c,g[6]=p,g[10]=r,g[14]=h,g[3]=u,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),l=1/_s.setFromMatrixColumn(e,1).length(),f=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*l,t[5]=i[5]*l,t[6]=i[6]*l,t[7]=0,t[8]=i[8]*f,t[9]=i[9]*f,t[10]=i[10]*f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,l=e.z,f=Math.cos(i),o=Math.sin(i),a=Math.cos(s),c=Math.sin(s),p=Math.cos(l),r=Math.sin(l);if(e.order==="XYZ"){const h=f*p,u=f*r,d=o*p,v=o*r;t[0]=a*p,t[4]=-a*r,t[8]=c,t[1]=u+d*c,t[5]=h-v*c,t[9]=-o*a,t[2]=v-h*c,t[6]=d+u*c,t[10]=f*a}else if(e.order==="YXZ"){const h=a*p,u=a*r,d=c*p,v=c*r;t[0]=h+v*o,t[4]=d*o-u,t[8]=f*c,t[1]=f*r,t[5]=f*p,t[9]=-o,t[2]=u*o-d,t[6]=v+h*o,t[10]=f*a}else if(e.order==="ZXY"){const h=a*p,u=a*r,d=c*p,v=c*r;t[0]=h-v*o,t[4]=-f*r,t[8]=d+u*o,t[1]=u+d*o,t[5]=f*p,t[9]=v-h*o,t[2]=-f*c,t[6]=o,t[10]=f*a}else if(e.order==="ZYX"){const h=f*p,u=f*r,d=o*p,v=o*r;t[0]=a*p,t[4]=d*c-u,t[8]=h*c+v,t[1]=a*r,t[5]=v*c+h,t[9]=u*c-d,t[2]=-c,t[6]=o*a,t[10]=f*a}else if(e.order==="YZX"){const h=f*a,u=f*c,d=o*a,v=o*c;t[0]=a*p,t[4]=v-h*r,t[8]=d*r+u,t[1]=r,t[5]=f*p,t[9]=-o*p,t[2]=-c*p,t[6]=u*r+d,t[10]=h-v*r}else if(e.order==="XZY"){const h=f*a,u=f*c,d=o*a,v=o*c;t[0]=a*p,t[4]=-r,t[8]=c*p,t[1]=h*r+v,t[5]=f*p,t[9]=u*r-d,t[2]=d*r-u,t[6]=o*p,t[10]=v*r+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o0,e,a0)}lookAt(e,t,i){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ti.crossVectors(i,mn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ti.crossVectors(i,mn)),Ti.normalize(),Kr.crossVectors(mn,Ti),s[0]=Ti.x,s[4]=Kr.x,s[8]=mn.x,s[1]=Ti.y,s[5]=Kr.y,s[9]=mn.y,s[2]=Ti.z,s[6]=Kr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,l=this.elements,f=i[0],o=i[4],a=i[8],c=i[12],p=i[1],r=i[5],h=i[9],u=i[13],d=i[2],v=i[6],m=i[10],g=i[14],y=i[3],_=i[7],x=i[11],w=i[15],M=s[0],T=s[4],U=s[8],P=s[12],b=s[1],S=s[5],I=s[9],z=s[13],V=s[2],A=s[6],L=s[10],k=s[14],B=s[3],Z=s[7],le=s[11],fe=s[15];return l[0]=f*M+o*b+a*V+c*B,l[4]=f*T+o*S+a*A+c*Z,l[8]=f*U+o*I+a*L+c*le,l[12]=f*P+o*z+a*k+c*fe,l[1]=p*M+r*b+h*V+u*B,l[5]=p*T+r*S+h*A+u*Z,l[9]=p*U+r*I+h*L+u*le,l[13]=p*P+r*z+h*k+u*fe,l[2]=d*M+v*b+m*V+g*B,l[6]=d*T+v*S+m*A+g*Z,l[10]=d*U+v*I+m*L+g*le,l[14]=d*P+v*z+m*k+g*fe,l[3]=y*M+_*b+x*V+w*B,l[7]=y*T+_*S+x*A+w*Z,l[11]=y*U+_*I+x*L+w*le,l[15]=y*P+_*z+x*k+w*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],l=e[12],f=e[1],o=e[5],a=e[9],c=e[13],p=e[2],r=e[6],h=e[10],u=e[14],d=e[3],v=e[7],m=e[11],g=e[15];return d*(+l*a*r-s*c*r-l*o*h+i*c*h+s*o*u-i*a*u)+v*(+t*a*u-t*c*h+l*f*h-s*f*u+s*c*p-l*a*p)+m*(+t*c*r-t*o*u-l*f*r+i*f*u+l*o*p-i*c*p)+g*(-s*o*p-t*a*r+t*o*h+s*f*r-i*f*h+i*a*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],l=e[3],f=e[4],o=e[5],a=e[6],c=e[7],p=e[8],r=e[9],h=e[10],u=e[11],d=e[12],v=e[13],m=e[14],g=e[15],y=r*m*c-v*h*c+v*a*u-o*m*u-r*a*g+o*h*g,_=d*h*c-p*m*c-d*a*u+f*m*u+p*a*g-f*h*g,x=p*v*c-d*r*c+d*o*u-f*v*u-p*o*g+f*r*g,w=d*r*a-p*v*a-d*o*h+f*v*h+p*o*m-f*r*m,M=t*y+i*_+s*x+l*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(v*h*l-r*m*l-v*s*u+i*m*u+r*s*g-i*h*g)*T,e[2]=(o*m*l-v*a*l+v*s*c-i*m*c-o*s*g+i*a*g)*T,e[3]=(r*a*l-o*h*l-r*s*c+i*h*c+o*s*u-i*a*u)*T,e[4]=_*T,e[5]=(p*m*l-d*h*l+d*s*u-t*m*u-p*s*g+t*h*g)*T,e[6]=(d*a*l-f*m*l-d*s*c+t*m*c+f*s*g-t*a*g)*T,e[7]=(f*h*l-p*a*l+p*s*c-t*h*c-f*s*u+t*a*u)*T,e[8]=x*T,e[9]=(d*r*l-p*v*l-d*i*u+t*v*u+p*i*g-t*r*g)*T,e[10]=(f*v*l-d*o*l+d*i*c-t*v*c-f*i*g+t*o*g)*T,e[11]=(p*o*l-f*r*l-p*i*c+t*r*c+f*i*u-t*o*u)*T,e[12]=w*T,e[13]=(p*v*s-d*r*s+d*i*h-t*v*h-p*i*m+t*r*m)*T,e[14]=(d*o*s-f*v*s-d*i*a+t*v*a+f*i*m-t*o*m)*T,e[15]=(f*r*s-p*o*s+p*i*a-t*r*a-f*i*h+t*o*h)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,l=e.z;return t[0]*=i,t[4]*=s,t[8]*=l,t[1]*=i,t[5]*=s,t[9]*=l,t[2]*=i,t[6]*=s,t[10]*=l,t[3]*=i,t[7]*=s,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),l=1-i,f=e.x,o=e.y,a=e.z,c=l*f,p=l*o;return this.set(c*f+i,c*o-s*a,c*a+s*o,0,c*o+s*a,p*o+i,p*a-s*f,0,c*a-s*o,p*a+s*f,l*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,l,f){return this.set(1,i,l,0,e,1,f,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,l=t._x,f=t._y,o=t._z,a=t._w,c=l+l,p=f+f,r=o+o,h=l*c,u=l*p,d=l*r,v=f*p,m=f*r,g=o*r,y=a*c,_=a*p,x=a*r,w=i.x,M=i.y,T=i.z;return s[0]=(1-(v+g))*w,s[1]=(u+x)*w,s[2]=(d-_)*w,s[3]=0,s[4]=(u-x)*M,s[5]=(1-(h+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(d+_)*T,s[9]=(m-y)*T,s[10]=(1-(h+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let l=_s.set(s[0],s[1],s[2]).length();const f=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(l=-l),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);const c=1/l,p=1/f,r=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=p,Pn.elements[5]*=p,Pn.elements[6]*=p,Pn.elements[8]*=r,Pn.elements[9]*=r,Pn.elements[10]*=r,t.setFromRotationMatrix(Pn),i.x=l,i.y=f,i.z=o,this}makePerspective(e,t,i,s,l,f,o=_i){const a=this.elements,c=2*l/(t-e),p=2*l/(i-s),r=(t+e)/(t-e),h=(i+s)/(i-s);let u,d;if(o===_i)u=-(f+l)/(f-l),d=-2*f*l/(f-l);else if(o===Oo)u=-f/(f-l),d=-f*l/(f-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=r,a[12]=0,a[1]=0,a[5]=p,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=d,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,s,l,f,o=_i){const a=this.elements,c=1/(t-e),p=1/(i-s),r=1/(f-l),h=(t+e)*c,u=(i+s)*p;let d,v;if(o===_i)d=(f+l)*r,v=-2*r;else if(o===Oo)d=l*r,v=-1*r;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*p,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=v,a[14]=-d,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const _s=new Q,Pn=new Pt,o0=new Q(0,0,0),a0=new Q(1,1,1),Ti=new Q,Kr=new Q,mn=new Q,Lu=new Pt,Nu=new Nr;class ni{constructor(e=0,t=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,l=s[0],f=s[4],o=s[8],a=s[1],c=s[5],p=s[9],r=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,u),this._z=Math.atan2(-f,l)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-r,l),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-r,u),this._z=Math.atan2(-f,c)):(this._y=0,this._z=Math.atan2(a,l));break;case"ZYX":this._y=Math.asin(-Gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(a,l)):(this._x=0,this._z=Math.atan2(-f,c));break;case"YZX":this._z=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-r,l)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,l)):(this._x=Math.atan2(-p,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class td{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let l0=0;const Uu=new Q,ys=new Nr,ci=new Pt,Yr=new Q,er=new Q,c0=new Q,u0=new Nr,Ou=new Q(1,0,0),Fu=new Q(0,1,0),Bu=new Q(0,0,1),ku={type:"added"},f0={type:"removed"},xs={type:"childadded",child:null},Ia={type:"childremoved",child:null};class Xt extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new Q,t=new ni,i=new Nr,s=new Q(1,1,1);function l(){i.setFromEuler(t,!1)}function f(){t.setFromQuaternion(i,void 0,!1)}t._onChange(l),i._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new st}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(er,Yr,this.up):ci.lookAt(Yr,er,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ci),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const f=this.children[i].getObjectByProperty(e,t);if(f!==void 0)return f}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let l=0,f=s.length;l<f;l++)s[l].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let l=0,f=s.length;l<f;l++)s[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function l(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=l(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const a=o.shapes;if(Array.isArray(a))for(let c=0,p=a.length;c<p;c++){const r=a[c];l(e.shapes,r)}else l(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(l(e.materials,this.material[a]));s.material=o}else s.material=l(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const a=this.animations[o];s.animations.push(l(e.animations,a))}}if(t){const o=f(e.geometries),a=f(e.materials),c=f(e.textures),p=f(e.images),r=f(e.shapes),h=f(e.skeletons),u=f(e.animations),d=f(e.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),r.length>0&&(i.shapes=r),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function f(o){const a=[];for(const c in o){const p=o[c];delete p.metadata,a.push(p)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Xt.DEFAULT_UP=new Q(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new Q,ui=new Q,Da=new Q,fi=new Q,bs=new Q,Ms=new Q,zu=new Q,La=new Q,Na=new Q,Ua=new Q,Oa=new yt,Fa=new yt,Ba=new yt;class On{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),In.subVectors(e,t),s.cross(In);const l=s.lengthSq();return l>0?s.multiplyScalar(1/Math.sqrt(l)):s.set(0,0,0)}static getBarycoord(e,t,i,s,l){In.subVectors(s,t),ui.subVectors(i,t),Da.subVectors(e,t);const f=In.dot(In),o=In.dot(ui),a=In.dot(Da),c=ui.dot(ui),p=ui.dot(Da),r=f*c-o*o;if(r===0)return l.set(0,0,0),null;const h=1/r,u=(c*a-o*p)*h,d=(f*p-o*a)*h;return l.set(1-u-d,d,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,s,l,f,o,a){return this.getBarycoord(e,t,i,s,fi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(l,fi.x),a.addScaledVector(f,fi.y),a.addScaledVector(o,fi.z),a)}static getInterpolatedAttribute(e,t,i,s,l,f){return Oa.setScalar(0),Fa.setScalar(0),Ba.setScalar(0),Oa.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,s),f.setScalar(0),f.addScaledVector(Oa,l.x),f.addScaledVector(Fa,l.y),f.addScaledVector(Ba,l.z),f}static isFrontFacing(e,t,i,s){return In.subVectors(i,t),ui.subVectors(e,t),In.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),In.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,l){return On.getInterpolation(e,this.a,this.b,this.c,t,i,s,l)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,l=this.c;let f,o;bs.subVectors(s,i),Ms.subVectors(l,i),La.subVectors(e,i);const a=bs.dot(La),c=Ms.dot(La);if(a<=0&&c<=0)return t.copy(i);Na.subVectors(e,s);const p=bs.dot(Na),r=Ms.dot(Na);if(p>=0&&r<=p)return t.copy(s);const h=a*r-p*c;if(h<=0&&a>=0&&p<=0)return f=a/(a-p),t.copy(i).addScaledVector(bs,f);Ua.subVectors(e,l);const u=bs.dot(Ua),d=Ms.dot(Ua);if(d>=0&&u<=d)return t.copy(l);const v=u*c-a*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(Ms,o);const m=p*d-u*r;if(m<=0&&r-p>=0&&u-d>=0)return zu.subVectors(l,s),o=(r-p)/(r-p+(u-d)),t.copy(s).addScaledVector(zu,o);const g=1/(m+v+h);return f=v*g,o=h*g,t.copy(i).addScaledVector(bs,f).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},qr={h:0,s:0,l:0};function ka(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ot{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=$g(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const l=i<=.5?i*(1+t):i+t-i*t,f=2*i-l;this.r=ka(f,l,e+1/3),this.g=ka(f,l,e),this.b=ka(f,l,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Nn){function i(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const f=s[1],o=s[2];switch(f){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=s[1],f=l.length;if(f===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(f===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){const i=nd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return gt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Gt(Yt.r*255,0,255))*65536+Math.round(Gt(Yt.g*255,0,255))*256+Math.round(Gt(Yt.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(Yt.copy(this),t);const i=Yt.r,s=Yt.g,l=Yt.b,f=Math.max(i,s,l),o=Math.min(i,s,l);let a,c;const p=(o+f)/2;if(o===f)a=0,c=0;else{const r=f-o;switch(c=p<=.5?r/(f+o):r/(2-f-o),f){case i:a=(s-l)/r+(s<l?6:0);break;case s:a=(l-i)/r+2;break;case l:a=(i-s)/r+4;break}a/=6}return e.h=a,e.s=c,e.l=p,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Nn){gt.fromWorkingColorSpace(Yt.copy(this),e);const t=Yt.r,i=Yt.g,s=Yt.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(qr);const i=ba(Ai.h,qr.h,t),s=ba(Ai.s,qr.s,t),l=ba(Ai.l,qr.l,t);return this.setHSL(i,s,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,l=e.elements;return this.r=l[0]*t+l[3]*i+l[6]*s,this.g=l[1]*t+l[4]*i+l[7]*s,this.b=l[2]*t+l[5]*i+l[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new ot;ot.NAMES=nd;let h0=0;class Or extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Is,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=_l,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(l){const f=[];for(const o in l){const a=l[o];delete a.metadata,f.push(a)}return f}if(t){const l=s(e.textures),f=s(e.images);l.length>0&&(i.textures=l),f.length>0&&(i.images=f)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let l=0;l!==s;++l)i[l]=t[l].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Lc extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new Q,Jr=new He;class Jn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,l=this.itemSize;s<l;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,l){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array),l=hn(l,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Au&&(e.usage=this.usage),e}}class id extends Jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class sd extends Jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends Jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let d0=0;const Mn=new Pt,za=new Xt,Ss=new Q,gn=new Ur,tr=new Ur,zt=new Q;class fn extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zh(e)?sd:id)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const l=new st().getNormalMatrix(e);i.applyNormalMatrix(l),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,i){return Mn.makeTranslation(e,t,i),this.applyMatrix4(Mn),this}scale(e,t,i){return Mn.makeScale(e,t,i),this.applyMatrix4(Mn),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const l=e[i];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new xt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const l=t[i];gn.setFromBufferAttribute(l),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let l=0,f=t.length;l<f;l++){const o=t[l];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(gn.min,tr.min),gn.expandByPoint(zt),zt.addVectors(gn.max,tr.max),gn.expandByPoint(zt)):(gn.expandByPoint(tr.min),gn.expandByPoint(tr.max))}gn.getCenter(i);let s=0;for(let l=0,f=e.count;l<f;l++)zt.fromBufferAttribute(e,l),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let l=0,f=t.length;l<f;l++){const o=t[l],a=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)zt.fromBufferAttribute(o,c),a&&(Ss.fromBufferAttribute(e,c),zt.add(Ss)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));const f=this.getAttribute("tangent"),o=[],a=[];for(let U=0;U<i.count;U++)o[U]=new Q,a[U]=new Q;const c=new Q,p=new Q,r=new Q,h=new He,u=new He,d=new He,v=new Q,m=new Q;function g(U,P,b){c.fromBufferAttribute(i,U),p.fromBufferAttribute(i,P),r.fromBufferAttribute(i,b),h.fromBufferAttribute(l,U),u.fromBufferAttribute(l,P),d.fromBufferAttribute(l,b),p.sub(c),r.sub(c),u.sub(h),d.sub(h);const S=1/(u.x*d.y-d.x*u.y);isFinite(S)&&(v.copy(p).multiplyScalar(d.y).addScaledVector(r,-u.y).multiplyScalar(S),m.copy(r).multiplyScalar(u.x).addScaledVector(p,-d.x).multiplyScalar(S),o[U].add(v),o[P].add(v),o[b].add(v),a[U].add(m),a[P].add(m),a[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,P=y.length;U<P;++U){const b=y[U],S=b.start,I=b.count;for(let z=S,V=S+I;z<V;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const _=new Q,x=new Q,w=new Q,M=new Q;function T(U){w.fromBufferAttribute(s,U),M.copy(w);const P=o[U];_.copy(P),_.sub(w.multiplyScalar(w.dot(P))).normalize(),x.crossVectors(M,P);const S=x.dot(a[U])<0?-1:1;f.setXYZW(U,_.x,_.y,_.z,S)}for(let U=0,P=y.length;U<P;++U){const b=y[U],S=b.start,I=b.count;for(let z=S,V=S+I;z<V;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const s=new Q,l=new Q,f=new Q,o=new Q,a=new Q,c=new Q,p=new Q,r=new Q;if(e)for(let h=0,u=e.count;h<u;h+=3){const d=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,d),l.fromBufferAttribute(t,v),f.fromBufferAttribute(t,m),p.subVectors(f,l),r.subVectors(s,l),p.cross(r),o.fromBufferAttribute(i,d),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(p),a.add(p),c.add(p),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),l.fromBufferAttribute(t,h+1),f.fromBufferAttribute(t,h+2),p.subVectors(f,l),r.subVectors(s,l),p.cross(r),i.setXYZ(h+0,p.x,p.y,p.z),i.setXYZ(h+1,p.x,p.y,p.z),i.setXYZ(h+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,a){const c=o.array,p=o.itemSize,r=o.normalized,h=new c.constructor(a.length*p);let u=0,d=0;for(let v=0,m=a.length;v<m;v++){o.isInterleavedBufferAttribute?u=a[v]*o.data.stride+o.offset:u=a[v]*p;for(let g=0;g<p;g++)h[d++]=c[u++]}return new Jn(h,p,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,s=this.attributes;for(const o in s){const a=s[o],c=e(a,i);t.setAttribute(o,c)}const l=this.morphAttributes;for(const o in l){const a=[],c=l[o];for(let p=0,r=c.length;p<r;p++){const h=c[p],u=e(h,i);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let o=0,a=f.length;o<a;o++){const c=f[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const a in i){const c=i[a];e.data.attributes[a]=c.toJSON(e.data)}const s={};let l=!1;for(const a in this.morphAttributes){const c=this.morphAttributes[a],p=[];for(let r=0,h=c.length;r<h;r++){const u=c[r];p.push(u.toJSON(e.data))}p.length>0&&(s[a]=p,l=!0)}l&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(t))}const l=e.morphAttributes;for(const c in l){const p=[],r=l[c];for(let h=0,u=r.length;h<u;h++)p.push(r[h].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let c=0,p=f.length;c<p;c++){const r=f[c];this.addGroup(r.start,r.count,r.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vu=new Pt,Xi=new r0,Zr=new Dc,Hu=new Q,Qr=new Q,eo=new Q,to=new Q,Va=new Q,no=new Q,Gu=new Q,io=new Q;class Tt extends Xt{constructor(e=new fn,t=new Lc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,f=s.length;l<f;l++){const o=s[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=l}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,l=i.morphAttributes.position,f=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(l&&o){no.set(0,0,0);for(let a=0,c=l.length;a<c;a++){const p=o[a],r=l[a];p!==0&&(Va.fromBufferAttribute(r,e),f?no.addScaledVector(Va,p):no.addScaledVector(Va.sub(t),p))}t.add(no)}return t}raycast(e,t){const i=this.geometry,s=this.material,l=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(l),Xi.copy(e.ray).recast(e.near),!(Zr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Zr,Hu)===null||Xi.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(Vu.copy(l).invert(),Xi.copy(e.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let s;const l=this.geometry,f=this.material,o=l.index,a=l.attributes.position,c=l.attributes.uv,p=l.attributes.uv1,r=l.attributes.normal,h=l.groups,u=l.drawRange;if(o!==null)if(Array.isArray(f))for(let d=0,v=h.length;d<v;d++){const m=h[d],g=f[m.materialIndex],y=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,w=_;x<w;x+=3){const M=o.getX(x),T=o.getX(x+1),U=o.getX(x+2);s=so(this,g,e,i,c,p,r,M,T,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const d=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=d,g=v;m<g;m+=3){const y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=so(this,f,e,i,c,p,r,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(f))for(let d=0,v=h.length;d<v;d++){const m=h[d],g=f[m.materialIndex],y=Math.max(m.start,u.start),_=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,w=_;x<w;x+=3){const M=x,T=x+1,U=x+2;s=so(this,g,e,i,c,p,r,M,T,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const d=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=d,g=v;m<g;m+=3){const y=m,_=m+1,x=m+2;s=so(this,f,e,i,c,p,r,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function p0(n,e,t,i,s,l,f,o){let a;if(e.side===cn?a=i.intersectTriangle(f,l,s,!0,o):a=i.intersectTriangle(s,l,f,e.side===ki,o),a===null)return null;io.copy(o),io.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:n}}function so(n,e,t,i,s,l,f,o,a,c){n.getVertexPosition(o,Qr),n.getVertexPosition(a,eo),n.getVertexPosition(c,to);const p=p0(n,e,t,i,Qr,eo,to,Gu);if(p){const r=new Q;On.getBarycoord(Gu,Qr,eo,to,r),s&&(p.uv=On.getInterpolatedAttribute(s,o,a,c,r,new He)),l&&(p.uv1=On.getInterpolatedAttribute(l,o,a,c,r,new He)),f&&(p.normal=On.getInterpolatedAttribute(f,o,a,c,r,new Q),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const h={a:o,b:a,c,normal:new Q,materialIndex:0};On.getNormal(Qr,eo,to,h.normal),p.face=h,p.barycoord=r}return p}class Ht extends fn{constructor(e=1,t=1,i=1,s=1,l=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:l,depthSegments:f};const o=this;s=Math.floor(s),l=Math.floor(l),f=Math.floor(f);const a=[],c=[],p=[],r=[];let h=0,u=0;d("z","y","x",-1,-1,i,t,e,f,l,0),d("z","y","x",1,-1,i,t,-e,f,l,1),d("x","z","y",1,1,e,i,t,s,f,2),d("x","z","y",1,-1,e,i,-t,s,f,3),d("x","y","z",1,-1,e,t,i,s,l,4),d("x","y","z",-1,-1,e,t,-i,s,l,5),this.setIndex(a),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(p,3)),this.setAttribute("uv",new xt(r,2));function d(v,m,g,y,_,x,w,M,T,U,P){const b=x/T,S=w/U,I=x/2,z=w/2,V=M/2,A=T+1,L=U+1;let k=0,B=0;const Z=new Q;for(let le=0;le<L;le++){const fe=le*S-z;for(let re=0;re<A;re++){const de=re*b-I;Z[v]=de*y,Z[m]=fe*_,Z[g]=V,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=M>0?1:-1,p.push(Z.x,Z.y,Z.z),r.push(re/T),r.push(1-le/U),k+=1}}for(let le=0;le<U;le++)for(let fe=0;fe<T;fe++){const re=h+fe+A*le,de=h+fe+A*(le+1),ne=h+(fe+1)+A*(le+1),ue=h+(fe+1)+A*le;a.push(re,de,ue),a.push(de,ne,ue),B+=6}o.addGroup(u,B,P),u+=B,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=Vs(n[t]);for(const s in i)e[s]=i[s]}return e}function m0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const g0={clone:Vs,merge:rn};var v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=m0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const f=this.uniforms[s].value;f&&f.isTexture?t.uniforms[s]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?t.uniforms[s]={type:"c",value:f.getHex()}:f&&f.isVector2?t.uniforms[s]={type:"v2",value:f.toArray()}:f&&f.isVector3?t.uniforms[s]={type:"v3",value:f.toArray()}:f&&f.isVector4?t.uniforms[s]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?t.uniforms[s]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?t.uniforms[s]={type:"m4",value:f.toArray()}:t.uniforms[s]={value:f}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class od extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new Q,Wu=new He,ju=new He;class _n extends od{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,ju),t.subVectors(ju,Wu)}setViewOffset(e,t,i,s,l,f){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=l,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,l=-.5*s;const f=this.view;if(this.view!==null&&this.view.enabled){const a=f.fullWidth,c=f.fullHeight;l+=f.offsetX*s/a,t-=f.offsetY*i/c,s*=f.width/a,i*=f.height/c}const o=this.filmOffset;o!==0&&(l+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Es=-90,ws=1;class y0 extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Es,ws,e,t);s.layers=this.layers,this.add(s);const l=new _n(Es,ws,e,t);l.layers=this.layers,this.add(l);const f=new _n(Es,ws,e,t);f.layers=this.layers,this.add(f);const o=new _n(Es,ws,e,t);o.layers=this.layers,this.add(o);const a=new _n(Es,ws,e,t);a.layers=this.layers,this.add(a);const c=new _n(Es,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,l,f,o,a]=t;for(const c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,f,o,a,c,p]=this.children,r=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,l),e.setRenderTarget(i,1,s),e.render(t,f),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,a),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(r,h,u),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}}class ad extends un{constructor(e,t,i,s,l,f,o,a,c,p){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,i,s,l,f,o,a,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class x0 extends ls{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ad(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),l=new zi({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Oi});l.uniforms.tEquirect.value=t;const f=new Tt(s,l),o=t.minFilter;return t.minFilter===is&&(t.minFilter=Un),new y0(1,10,this).update(e,f),t.minFilter=o,f.geometry.dispose(),f.material.dispose(),this}clear(e,t,i,s){const l=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(t,i,s);e.setRenderTarget(l)}}const Ha=new Q,b0=new Q,M0=new st;class Ji{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ha.subVectors(i,t).cross(b0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/s;return l<0||l>1?null:t.copy(e.start).addScaledVector(i,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||M0.getNormalMatrix(e),s=this.coplanarPoint(Ha).applyMatrix4(e),l=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new Dc,ro=new Q;class Nc{constructor(e=new Ji,t=new Ji,i=new Ji,s=new Ji,l=new Ji,f=new Ji){this.planes=[e,t,i,s,l,f]}set(e,t,i,s,l,f){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(l),o[5].copy(f),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){const i=this.planes,s=e.elements,l=s[0],f=s[1],o=s[2],a=s[3],c=s[4],p=s[5],r=s[6],h=s[7],u=s[8],d=s[9],v=s[10],m=s[11],g=s[12],y=s[13],_=s[14],x=s[15];if(i[0].setComponents(a-l,h-c,m-u,x-g).normalize(),i[1].setComponents(a+l,h+c,m+u,x+g).normalize(),i[2].setComponents(a+f,h+p,m+d,x+y).normalize(),i[3].setComponents(a-f,h-p,m-d,x-y).normalize(),i[4].setComponents(a-o,h-r,m-v,x-_).normalize(),t===_i)i[5].setComponents(a+o,h+r,m+v,x+_).normalize();else if(t===Oo)i[5].setComponents(o,r,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ld(){let n=null,e=!1,t=null,i=null;function s(l,f){t(l,f),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function S0(n){const e=new WeakMap;function t(o,a){const c=o.array,p=o.usage,r=c.byteLength,h=n.createBuffer();n.bindBuffer(a,h),n.bufferData(a,c,p),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:r}}function i(o,a,c){const p=a.array,r=a.updateRanges;if(n.bindBuffer(c,o),r.length===0)n.bufferSubData(c,0,p);else{r.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<r.length;u++){const d=r[h],v=r[u];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++h,r[h]=v)}r.length=h+1;for(let u=0,d=r.length;u<d;u++){const v=r[u];n.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function l(o){o.isInterleavedBufferAttribute&&(o=o.data);const a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function f(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,a));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,a),c.version=o.version}}return{get:s,remove:l,update:f}}class Qo extends fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const l=e/2,f=t/2,o=Math.floor(i),a=Math.floor(s),c=o+1,p=a+1,r=e/o,h=t/a,u=[],d=[],v=[],m=[];for(let g=0;g<p;g++){const y=g*h-f;for(let _=0;_<c;_++){const x=_*r-l;d.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<o;y++){const _=y+c*g,x=y+c*(g+1),w=y+1+c*(g+1),M=y+1+c*g;u.push(_,x,M),u.push(x,w,M)}this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.width,e.height,e.widthSegments,e.heightSegments)}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Mv=`struct PhysicalMaterial {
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
}`,Sv=`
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`#ifdef USE_MORPHTARGETS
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
#endif`,zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,$v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,j_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,$_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,q_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:E0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:D0,batching_vertex:L0,begin_vertex:N0,beginnormal_vertex:U0,bsdfs:O0,iridescence_fragment:F0,bumpmap_pars_fragment:B0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:W0,color_pars_vertex:j0,color_vertex:X0,common:$0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:q0,displacementmap_vertex:J0,emissivemap_fragment:Z0,emissivemap_pars_fragment:Q0,colorspace_fragment:ev,colorspace_pars_fragment:tv,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:ov,fog_vertex:av,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:uv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:hv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:vv,lights_toon_pars_fragment:_v,lights_phong_fragment:yv,lights_phong_pars_fragment:xv,lights_physical_fragment:bv,lights_physical_pars_fragment:Mv,lights_fragment_begin:Sv,lights_fragment_maps:Ev,lights_fragment_end:wv,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Rv,map_fragment:Pv,map_pars_fragment:Iv,map_particle_fragment:Dv,map_particle_pars_fragment:Lv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Uv,morphinstance_vertex:Ov,morphcolor_vertex:Fv,morphnormal_vertex:Bv,morphtarget_pars_vertex:kv,morphtarget_vertex:zv,normal_fragment_begin:Vv,normal_fragment_maps:Hv,normal_pars_fragment:Gv,normal_pars_vertex:Wv,normal_vertex:jv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:$v,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Yv,iridescence_pars_fragment:qv,opaque_fragment:Jv,packing:Zv,premultiplied_alpha_fragment:Qv,project_vertex:e_,dithering_fragment:t_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:o_,shadowmap_vertex:a_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:u_,skinning_vertex:f_,skinnormal_vertex:h_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:v_,transmission_pars_fragment:__,uv_pars_fragment:y_,uv_pars_vertex:x_,uv_vertex:b_,worldpos_vertex:M_,background_vert:S_,background_frag:E_,backgroundCube_vert:w_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:C_,depth_vert:R_,depth_frag:P_,distanceRGBA_vert:I_,distanceRGBA_frag:D_,equirect_vert:L_,equirect_frag:N_,linedashed_vert:U_,linedashed_frag:O_,meshbasic_vert:F_,meshbasic_frag:B_,meshlambert_vert:k_,meshlambert_frag:z_,meshmatcap_vert:V_,meshmatcap_frag:H_,meshnormal_vert:G_,meshnormal_frag:W_,meshphong_vert:j_,meshphong_frag:X_,meshphysical_vert:$_,meshphysical_frag:K_,meshtoon_vert:Y_,meshtoon_frag:q_,points_vert:J_,points_frag:Z_,shadow_vert:Q_,shadow_frag:ey,sprite_vert:ty,sprite_frag:ny},Oe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},$n={basic:{uniforms:rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:rn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:rn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:rn([Oe.points,Oe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:rn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:rn([Oe.common,Oe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:rn([Oe.sprite,Oe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:rn([Oe.common,Oe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:rn([Oe.lights,Oe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};$n.physical={uniforms:rn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const oo={r:0,b:0,g:0},Ki=new ni,iy=new Pt;function sy(n,e,t,i,s,l,f){const o=new ot(0);let a=l===!0?0:1,c,p,r=null,h=0,u=null;function d(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const x=d(y);x===null?g(o,a):x&&x.isColor&&(g(x,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,f):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){const x=d(_);x&&(x.isCubeTexture||x.mapping===Jo)?(p===void 0&&(p=new Tt(new Ht(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Vs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(w,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),Ki.copy(_.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),p.material.uniforms.envMap.value=x,p.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Ki)),p.material.toneMapped=gt.getTransfer(x.colorSpace)!==Ct,(r!==x||h!==x.version||u!==n.toneMapping)&&(p.material.needsUpdate=!0,r=x,h=x.version,u=n.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Tt(new Qo(2,2),new zi({name:"BackgroundMaterial",uniforms:Vs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(r!==x||h!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,r=x,h=x.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(oo,rd(n)),i.buffers.color.setClear(oo.r,oo.g,oo.b,_,f)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:v,addToRenderList:m}}function ry(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let l=s,f=!1;function o(b,S,I,z,V){let A=!1;const L=r(z,I,S);l!==L&&(l=L,c(l.object)),A=u(b,z,I,V),A&&d(b,z,I,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(A||f)&&(f=!1,x(b,S,I,z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function a(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function p(b){return n.deleteVertexArray(b)}function r(b,S,I){const z=I.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let A=V[S.id];A===void 0&&(A={},V[S.id]=A);let L=A[z];return L===void 0&&(L=h(a()),A[z]=L),L}function h(b){const S=[],I=[],z=[];for(let V=0;V<t;V++)S[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:z,object:b,attributes:{},index:null}}function u(b,S,I,z){const V=l.attributes,A=S.attributes;let L=0;const k=I.getAttributes();for(const B in k)if(k[B].location>=0){const le=V[B];let fe=A[B];if(fe===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),le===void 0||le.attribute!==fe||fe&&le.data!==fe.data)return!0;L++}return l.attributesNum!==L||l.index!==z}function d(b,S,I,z){const V={},A=S.attributes;let L=0;const k=I.getAttributes();for(const B in k)if(k[B].location>=0){let le=A[B];le===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));const fe={};fe.attribute=le,le&&le.data&&(fe.data=le.data),V[B]=fe,L++}l.attributes=V,l.attributesNum=L,l.index=z}function v(){const b=l.newAttributes;for(let S=0,I=b.length;S<I;S++)b[S]=0}function m(b){g(b,0)}function g(b,S){const I=l.newAttributes,z=l.enabledAttributes,V=l.attributeDivisors;I[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),V[b]!==S&&(n.vertexAttribDivisor(b,S),V[b]=S)}function y(){const b=l.newAttributes,S=l.enabledAttributes;for(let I=0,z=S.length;I<z;I++)S[I]!==b[I]&&(n.disableVertexAttribArray(I),S[I]=0)}function _(b,S,I,z,V,A,L){L===!0?n.vertexAttribIPointer(b,S,I,V,A):n.vertexAttribPointer(b,S,I,z,V,A)}function x(b,S,I,z){v();const V=z.attributes,A=I.getAttributes(),L=S.defaultAttributeValues;for(const k in A){const B=A[k];if(B.location>=0){let Z=V[k];if(Z===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const le=Z.normalized,fe=Z.itemSize,re=e.get(Z);if(re===void 0)continue;const de=re.buffer,ne=re.type,ue=re.bytesPerElement,O=ne===n.INT||ne===n.UNSIGNED_INT||Z.gpuType===wc;if(Z.isInterleavedBufferAttribute){const j=Z.data,ie=j.stride,ce=Z.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<B.locationSize;ye++)g(B.location+ye,j.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<B.locationSize;ye++)m(B.location+ye);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ye=0;ye<B.locationSize;ye++)_(B.location+ye,fe/B.locationSize,ne,le,ie*ue,(ce+fe/B.locationSize*ye)*ue,O)}else{if(Z.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)g(B.location+j,Z.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<B.locationSize;j++)m(B.location+j);n.bindBuffer(n.ARRAY_BUFFER,de);for(let j=0;j<B.locationSize;j++)_(B.location+j,fe/B.locationSize,ne,le,fe*ue,fe/B.locationSize*j*ue,O)}}else if(L!==void 0){const le=L[k];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(B.location,le);break;case 3:n.vertexAttrib3fv(B.location,le);break;case 4:n.vertexAttrib4fv(B.location,le);break;default:n.vertexAttrib1fv(B.location,le)}}}}y()}function w(){U();for(const b in i){const S=i[b];for(const I in S){const z=S[I];for(const V in z)p(z[V].object),delete z[V];delete S[I]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;const S=i[b.id];for(const I in S){const z=S[I];for(const V in z)p(z[V].object),delete z[V];delete S[I]}delete i[b.id]}function T(b){for(const S in i){const I=i[S];if(I[b.id]===void 0)continue;const z=I[b.id];for(const V in z)p(z[V].object),delete z[V];delete I[b.id]}}function U(){P(),f=!0,l!==s&&(l=s,c(l.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function oy(n,e,t){let i;function s(c){i=c}function l(c,p){n.drawArrays(i,c,p),t.update(p,i,1)}function f(c,p,r){r!==0&&(n.drawArraysInstanced(i,c,p,r),t.update(p,i,r))}function o(c,p,r){if(r===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,r);let u=0;for(let d=0;d<r;d++)u+=p[d];t.update(u,i,1)}function a(c,p,r,h){if(r===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<c.length;d++)f(c[d],p[d],h[d]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,p,0,h,0,r);let d=0;for(let v=0;v<r;v++)d+=p[v];for(let v=0;v<h.length;v++)t.update(d,i,h[v])}}this.setMode=s,this.render=l,this.renderInstances=f,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function ay(n,e,t,i){let s;function l(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function f(T){return!(T!==Fn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const U=T===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vi&&!U)}function a(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const p=a(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const r=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){const T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=d>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:a,textureFormatReadable:f,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:r,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:M}}function ly(n){const e=this;let t=null,i=0,s=!1,l=!1;const f=new Ji,o=new st,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(r,h){const u=r.length!==0||h||i!==0||s;return s=h,i=r.length,u},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(r,h){t=p(r,h,0)},this.setState=function(r,h,u){const d=r.clippingPlanes,v=r.clipIntersection,m=r.clipShadows,g=n.get(r);if(!s||d===null||d.length===0||l&&!m)l?p(null):c();else{const y=l?0:i,_=y*4;let x=g.clippingState||null;a.value=x,x=p(d,h,_,u);for(let w=0;w!==_;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(r,h,u,d){const v=r!==null?r.length:0;let m=null;if(v!==0){if(m=a.value,d!==!0||m===null){const g=u+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,x=u;_!==v;++_,x+=4)f.copy(r[_]).applyMatrix4(y,o),f.normal.toArray(m,x),m[x+3]=f.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function cy(n){let e=new WeakMap;function t(f,o){return o===Tl?f.mapping=Fs:o===Al&&(f.mapping=Bs),f}function i(f){if(f&&f.isTexture){const o=f.mapping;if(o===Tl||o===Al)if(e.has(f)){const a=e.get(f).texture;return t(a,f.mapping)}else{const a=f.image;if(a&&a.height>0){const c=new x0(a.height);return c.fromEquirectangularTexture(n,f),e.set(f,c),f.addEventListener("dispose",s),t(c.texture,f.mapping)}else return null}}return f}function s(f){const o=f.target;o.removeEventListener("dispose",s);const a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function l(){e=new WeakMap}return{get:i,dispose:l}}class cd extends od{constructor(e=-1,t=1,i=1,s=-1,l=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=l,this.far=f,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,l,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=l,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let l=i-e,f=i+e,o=s+t,a=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=c*this.view.offsetX,f=l+c*this.view.width,o-=p*this.view.offsetY,a=o-p*this.view.height}this.projectionMatrix.makeOrthographic(l,f,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Rs=4,Xu=[.125,.215,.35,.446,.526,.582],es=20,Ga=new cd,$u=new ot;let Wa=null,ja=0,Xa=0,$a=!1;const Zi=(1+Math.sqrt(5))/2,Ts=1/Zi,Ku=[new Q(-Zi,Ts,0),new Q(Zi,Ts,0),new Q(-Ts,0,Zi),new Q(Ts,0,Zi),new Q(0,Zi,-Ts),new Q(0,Zi,Ts),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class nc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Wa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wa,ja,Xa),this._renderer.xr.enabled=$a,e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Dr,format:Fn,colorSpace:Vi,depthBuffer:!1},s=Yu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(e,t,i);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uy(l)),this._blurMaterial=fy(l,e,t)}return s}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,i,s){const o=new _n(90,1,t,i),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,r=p.autoClear,h=p.toneMapping;p.getClearColor($u),p.toneMapping=Fi,p.autoClear=!1;const u=new Lc({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),d=new Tt(new Ht,u);let v=!1;const m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,v=!0):(u.color.copy($u),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(o.up.set(0,a[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,a[g]),o.lookAt(0,c[g],0)):(o.up.set(0,a[g],0),o.lookAt(0,0,c[g]));const _=this._cubeSize;ao(s,y*_,g>2?_:0,_,_),p.setRenderTarget(s),v&&p.render(d,o),p.render(e,o)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=h,p.autoClear=r,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Fs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());const l=s?this._cubemapMaterial:this._equirectMaterial,f=new Tt(this._lodPlanes[0],l),o=l.uniforms;o.envMap.value=e;const a=this._cubeSize;ao(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(f,Ga)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let l=1;l<s;l++){const f=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),o=Ku[(s-l-1)%Ku.length];this._blur(e,l-1,l,f,o)}t.autoClear=i}_blur(e,t,i,s,l){const f=this._pingPongRenderTarget;this._halfBlur(e,f,t,i,s,"latitudinal",l),this._halfBlur(f,e,i,i,s,"longitudinal",l)}_halfBlur(e,t,i,s,l,f,o){const a=this._renderer,c=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,r=new Tt(this._lodPlanes[s],c),h=c.uniforms,u=this._sizeLods[i]-1,d=isFinite(l)?Math.PI/(2*u):2*Math.PI/(2*es-1),v=l/d,m=isFinite(l)?1+Math.floor(p*v):es;m>es&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);const g=[];let y=0;for(let T=0;T<es;++T){const U=T/v,P=Math.exp(-U*U/2);g.push(P),T===0?y+=P:T<m&&(y+=2*P)}for(let T=0;T<g.length;T++)g[T]=g[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=f==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:_}=this;h.dTheta.value=d,h.mipInt.value=_-i;const x=this._sizeLods[s],w=3*x*(s>_-Rs?s-_+Rs:0),M=4*(this._cubeSize-x);ao(t,w,M,3*x,2*x),a.setRenderTarget(t),a.render(r,Ga)}}function uy(n){const e=[],t=[],i=[];let s=n;const l=n-Rs+1+Xu.length;for(let f=0;f<l;f++){const o=Math.pow(2,s);t.push(o);let a=1/o;f>n-Rs?a=Xu[f-n+Rs-1]:f===0&&(a=0),i.push(a);const c=1/(o-2),p=-c,r=1+c,h=[p,p,r,p,r,r,p,p,r,r,p,r],u=6,d=6,v=3,m=2,g=1,y=new Float32Array(v*d*u),_=new Float32Array(m*d*u),x=new Float32Array(g*d*u);for(let M=0;M<u;M++){const T=M%3*2/3-1,U=M>2?0:-1,P=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];y.set(P,v*d*M),_.set(h,m*d*M);const b=[M,M,M,M,M,M];x.set(b,g*d*M)}const w=new fn;w.setAttribute("position",new Jn(y,v)),w.setAttribute("uv",new Jn(_,m)),w.setAttribute("faceIndex",new Jn(x,g)),e.push(w),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yu(n,e,t){const i=new ls(n,e,t);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ao(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fy(n,e,t){const i=new Float32Array(es),s=new Q(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function qu(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Ju(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function hy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const a=o.mapping,c=a===Tl||a===Al,p=a===Fs||a===Bs;if(c||p){let r=e.get(o);const h=r!==void 0?r.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new nc(n)),r=c?t.fromEquirectangular(o,r):t.fromCubemap(o,r),r.texture.pmremVersion=o.pmremVersion,e.set(o,r),r.texture;if(r!==void 0)return r.texture;{const u=o.image;return c&&u&&u.height>0||p&&u&&s(u)?(t===null&&(t=new nc(n)),r=c?t.fromEquirectangular(o):t.fromCubemap(o),r.texture.pmremVersion=o.pmremVersion,e.set(o,r),o.addEventListener("dispose",l),r.texture):null}}}return o}function s(o){let a=0;const c=6;for(let p=0;p<c;p++)o[p]!==void 0&&a++;return a===c}function l(o){const a=o.target;a.removeEventListener("dispose",l);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function f(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:f}}function dy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function py(n,e,t,i){const s={},l=new WeakMap;function f(r){const h=r.target;h.index!==null&&e.remove(h.index);for(const d in h.attributes)e.remove(h.attributes[d]);for(const d in h.morphAttributes){const v=h.morphAttributes[d];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}h.removeEventListener("dispose",f),delete s[h.id];const u=l.get(h);u&&(e.remove(u),l.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(r,h){return s[h.id]===!0||(h.addEventListener("dispose",f),s[h.id]=!0,t.memory.geometries++),h}function a(r){const h=r.attributes;for(const d in h)e.update(h[d],n.ARRAY_BUFFER);const u=r.morphAttributes;for(const d in u){const v=u[d];for(let m=0,g=v.length;m<g;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(r){const h=[],u=r.index,d=r.attributes.position;let v=0;if(u!==null){const y=u.array;v=u.version;for(let _=0,x=y.length;_<x;_+=3){const w=y[_+0],M=y[_+1],T=y[_+2];h.push(w,M,M,T,T,w)}}else if(d!==void 0){const y=d.array;v=d.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const w=_+0,M=_+1,T=_+2;h.push(w,M,M,T,T,w)}}else return;const m=new(Zh(h)?sd:id)(h,1);m.version=v;const g=l.get(r);g&&e.remove(g),l.set(r,m)}function p(r){const h=l.get(r);if(h){const u=r.index;u!==null&&h.version<u.version&&c(r)}else c(r);return l.get(r)}return{get:o,update:a,getWireframeAttribute:p}}function my(n,e,t){let i;function s(h){i=h}let l,f;function o(h){l=h.type,f=h.bytesPerElement}function a(h,u){n.drawElements(i,u,l,h*f),t.update(u,i,1)}function c(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,l,h*f,d),t.update(u,i,d))}function p(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,l,h,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,i,1)}function r(h,u,d,v){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)c(h[g]/f,u[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,l,h,0,v,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y];for(let y=0;y<v.length;y++)t.update(g,i,v[y])}}this.setMode=s,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=r}function gy(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(l,f,o){switch(t.calls++,f){case n.TRIANGLES:t.triangles+=o*(l/3);break;case n.LINES:t.lines+=o*(l/2);break;case n.LINE_STRIP:t.lines+=o*(l-1);break;case n.LINE_LOOP:t.lines+=o*l;break;case n.POINTS:t.points+=o*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vy(n,e,t){const i=new WeakMap,s=new yt;function l(f,o,a){const c=f.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,r=p!==void 0?p.length:0;let h=i.get(o);if(h===void 0||h.count!==r){let b=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var u=b;h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,M=1;w>e.maxTextureSize&&(M=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*M*4*r),U=new ed(T,w,M,r);U.type=vi,U.needsUpdate=!0;const P=x*4;for(let S=0;S<r;S++){const I=g[S],z=y[S],V=_[S],A=w*M*4*S;for(let L=0;L<I.count;L++){const k=L*P;d===!0&&(s.fromBufferAttribute(I,L),T[A+k+0]=s.x,T[A+k+1]=s.y,T[A+k+2]=s.z,T[A+k+3]=0),v===!0&&(s.fromBufferAttribute(z,L),T[A+k+4]=s.x,T[A+k+5]=s.y,T[A+k+6]=s.z,T[A+k+7]=0),m===!0&&(s.fromBufferAttribute(V,L),T[A+k+8]=s.x,T[A+k+9]=s.y,T[A+k+10]=s.z,T[A+k+11]=V.itemSize===4?s.w:1)}}h={count:r,texture:U,size:new He(w,M)},i.set(o,h),o.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",f.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];const v=o.morphTargetsRelative?1:1-d;a.getUniforms().setValue(n,"morphTargetBaseInfluence",v),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:l}}function _y(n,e,t,i){let s=new WeakMap;function l(a){const c=i.render.frame,p=a.geometry,r=e.get(a,p);if(s.get(r)!==c&&(e.update(r),s.set(r,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),s.get(a)!==c&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){const h=a.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return r}function f(){s=new WeakMap}function o(a){const c=a.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:l,dispose:f}}class ud extends un{constructor(e,t,i,s,l,f,o,a,c,p=Ds){if(p!==Ds&&p!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===Ds&&(i=as),i===void 0&&p===zs&&(i=ks),super(null,s,l,f,o,a,p,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wn,this.minFilter=a!==void 0?a:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const fd=new un,Zu=new ud(1,1),hd=new ed,dd=new i0,pd=new ad,Qu=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Ws(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let l=Qu[s];if(l===void 0&&(l=new Float32Array(s),Qu[s]=l),e!==0){i.toArray(l,0);for(let f=1,o=0;f!==e;++f)o+=t,n[f].toArray(l,o)}return l}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ea(n,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function by(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function My(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Sy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),kt(t,i)}}function Ey(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),kt(t,i)}}function wy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;tf.set(i),n.uniformMatrix4fv(this.addr,!1,tf),kt(t,i)}}function Ty(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ay(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Cy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Ry(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Py(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Dy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Ly(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Ny(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let l;this.type===n.SAMPLER_2D_SHADOW?(Zu.compareFunction=Jh,l=Zu):l=fd,t.setTexture2D(e||l,s)}function Uy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||dd,s)}function Oy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pd,s)}function Fy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hd,s)}function By(n){switch(n){case 5126:return yy;case 35664:return xy;case 35665:return by;case 35666:return My;case 35674:return Sy;case 35675:return Ey;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Cy;case 35669:case 35673:return Ry;case 5125:return Py;case 36294:return Iy;case 36295:return Dy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return Fy}}function ky(n,e){n.uniform1fv(this.addr,e)}function zy(n,e){const t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function Vy(n,e){const t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function Hy(n,e){const t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function Gy(n,e){const t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wy(n,e){const t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jy(n,e){const t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xy(n,e){n.uniform1iv(this.addr,e)}function $y(n,e){n.uniform2iv(this.addr,e)}function Ky(n,e){n.uniform3iv(this.addr,e)}function Yy(n,e){n.uniform4iv(this.addr,e)}function qy(n,e){n.uniform1uiv(this.addr,e)}function Jy(n,e){n.uniform2uiv(this.addr,e)}function Zy(n,e){n.uniform3uiv(this.addr,e)}function Qy(n,e){n.uniform4uiv(this.addr,e)}function ex(n,e,t){const i=this.cache,s=e.length,l=ea(t,s);Bt(i,l)||(n.uniform1iv(this.addr,l),kt(i,l));for(let f=0;f!==s;++f)t.setTexture2D(e[f]||fd,l[f])}function tx(n,e,t){const i=this.cache,s=e.length,l=ea(t,s);Bt(i,l)||(n.uniform1iv(this.addr,l),kt(i,l));for(let f=0;f!==s;++f)t.setTexture3D(e[f]||dd,l[f])}function nx(n,e,t){const i=this.cache,s=e.length,l=ea(t,s);Bt(i,l)||(n.uniform1iv(this.addr,l),kt(i,l));for(let f=0;f!==s;++f)t.setTextureCube(e[f]||pd,l[f])}function ix(n,e,t){const i=this.cache,s=e.length,l=ea(t,s);Bt(i,l)||(n.uniform1iv(this.addr,l),kt(i,l));for(let f=0;f!==s;++f)t.setTexture2DArray(e[f]||hd,l[f])}function sx(n){switch(n){case 5126:return ky;case 35664:return zy;case 35665:return Vy;case 35666:return Hy;case 35674:return Gy;case 35675:return Wy;case 35676:return jy;case 5124:case 35670:return Xy;case 35667:case 35671:return $y;case 35668:case 35672:return Ky;case 35669:case 35673:return Yy;case 5125:return qy;case 36294:return Jy;case 36295:return Zy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class rx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=By(t.type)}}class ox{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}}class ax{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let l=0,f=s.length;l!==f;++l){const o=s[l];o.setValue(e,t[o.id],i)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function rf(n,e){n.seq.push(e),n.map[e.id]=e}function lx(n,e,t){const i=n.name,s=i.length;for(Ka.lastIndex=0;;){const l=Ka.exec(i),f=Ka.lastIndex;let o=l[1];const a=l[2]==="]",c=l[3];if(a&&(o=o|0),c===void 0||c==="["&&f+2===s){rf(t,c===void 0?new rx(o,n,e):new ox(o,n,e));break}else{let r=t.map[o];r===void 0&&(r=new ax(o),rf(t,r)),t=r}}}class bo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const l=e.getActiveUniform(t,s),f=e.getUniformLocation(t,l.name);lx(l,f,this)}}setValue(e,t,i,s){const l=this.map[t];l!==void 0&&l.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let l=0,f=t.length;l!==f;++l){const o=t[l],a=i[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,l=e.length;s!==l;++s){const f=e[s];f.id in t&&i.push(f)}return i}}function of(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const cx=37297;let ux=0;function fx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let f=s;f<l;f++){const o=f+1;i.push(`${o===e?">":" "} ${o}: ${t[f]}`)}return i.join(`
`)}function hx(n){const e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n);let i;switch(e===t?i="":e===Uo&&t===No?i="LinearDisplayP3ToLinearSRGB":e===No&&t===Uo&&(i="LinearSRGBToLinearDisplayP3"),n){case Vi:case Zo:return[i,"LinearTransferOETF"];case Nn:case Ic:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function af(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const l=/ERROR: 0:(\d+)/.exec(s);if(l){const f=parseInt(l[1]);return t.toUpperCase()+`

`+s+`

`+fx(n.getShaderSource(e),f)}else return s}function dx(n,e){const t=hx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function px(n,e){let t;switch(e){case Ig:t="Linear";break;case Dg:t="Reinhard";break;case Lg:t="Cineon";break;case Fh:t="ACESFilmic";break;case Ug:t="AgX";break;case Og:t="Neutral";break;case Ng:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lo=new Q;function mx(){gt.getLuminanceCoefficients(lo);const n=lo.x.toFixed(4),e=lo.y.toFixed(4),t=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function vx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _x(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const l=n.getActiveAttrib(e,s),f=l.name;let o=1;l.type===n.FLOAT_MAT2&&(o=2),l.type===n.FLOAT_MAT3&&(o=3),l.type===n.FLOAT_MAT4&&(o=4),t[f]={type:l.type,location:n.getAttribLocation(e,f),locationSize:o}}return t}function ar(n){return n!==""}function lf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(n){return n.replace(yx,bx)}const xx=new Map;function bx(n,e){let t=it[e];if(t===void 0){const i=xx.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ic(t)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(Mx,Sx)}function Sx(n,e,t,i){let s="";for(let l=parseInt(e);l<parseInt(t);l++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return s}function ff(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ex(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function wx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Bs:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ax(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oh:e="ENVMAP_BLENDING_MULTIPLY";break;case Rg:e="ENVMAP_BLENDING_MIX";break;case Pg:e="ENVMAP_BLENDING_ADD";break}return e}function Cx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rx(n,e,t,i){const s=n.getContext(),l=t.defines;let f=t.vertexShader,o=t.fragmentShader;const a=Ex(t),c=wx(t),p=Tx(t),r=Ax(t),h=Cx(t),u=gx(t),d=vx(l),v=s.createProgram();let m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ar).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ar).join(`
`),g.length>0&&(g+=`
`)):(m=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),g=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+r:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?it.tonemapping_pars_fragment:"",t.toneMapping!==Fi?px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,dx("linearToOutputTexel",t.outputColorSpace),mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),f=ic(f),f=lf(f,t),f=cf(f,t),o=ic(o),o=lf(o,t),o=cf(o,t),f=uf(f),o=uf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=y+m+f,x=y+g+o,w=of(s,s.VERTEX_SHADER,_),M=of(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(S){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(w).trim(),V=s.getShaderInfoLog(M).trim();let A=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,M);else{const k=af(s,w,"vertex"),B=af(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+k+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(z===""||V==="")&&(L=!1);L&&(S.diagnostics={runnable:A,programLog:I,vertexShader:{log:z,prefix:m},fragmentShader:{log:V,prefix:g}})}s.deleteShader(w),s.deleteShader(M),U=new bo(s,v),P=_x(s,v)}let U;this.getUniforms=function(){return U===void 0&&T(this),U};let P;this.getAttributes=function(){return P===void 0&&T(this),P};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,cx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ux++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=M,this}let Px=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),l=this._getShaderStage(i),f=this._getShaderCacheForMaterial(e);return f.has(s)===!1&&(f.add(s),s.usedTimes++),f.has(l)===!1&&(f.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dx(e),t.set(e,i)),i}}class Dx{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}}function Lx(n,e,t,i,s,l,f){const o=new td,a=new Ix,c=new Set,p=[],r=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,u=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,I,z,V){const A=z.fog,L=V.geometry,k=b.isMeshStandardMaterial?z.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),Z=B&&B.mapping===Jo?B.image.height:null,le=v[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const fe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=fe!==void 0?fe.length:0;let de=0;L.morphAttributes.position!==void 0&&(de=1),L.morphAttributes.normal!==void 0&&(de=2),L.morphAttributes.color!==void 0&&(de=3);let ne,ue,O,j;if(le){const me=$n[le];ne=me.vertexShader,ue=me.fragmentShader}else ne=b.vertexShader,ue=b.fragmentShader,a.update(b),O=a.getVertexShaderID(b),j=a.getFragmentShaderID(b);const ie=n.getRenderTarget(),ce=V.isInstancedMesh===!0,ye=V.isBatchedMesh===!0,N=!!b.map,D=!!b.matcap,E=!!B,$=!!b.aoMap,X=!!b.lightMap,K=!!b.bumpMap,J=!!b.normalMap,ee=!!b.displacementMap,q=!!b.emissiveMap,R=!!b.metalnessMap,C=!!b.roughnessMap,W=b.anisotropy>0,te=b.clearcoat>0,he=b.dispersion>0,ge=b.iridescence>0,Le=b.sheen>0,Te=b.transmission>0,pe=W&&!!b.anisotropyMap,Ee=te&&!!b.clearcoatMap,be=te&&!!b.clearcoatNormalMap,Re=te&&!!b.clearcoatRoughnessMap,Ce=ge&&!!b.iridescenceMap,ke=ge&&!!b.iridescenceThicknessMap,Ie=Le&&!!b.sheenColorMap,Ye=Le&&!!b.sheenRoughnessMap,$e=!!b.specularMap,rt=!!b.specularColorMap,se=!!b.specularIntensityMap,Fe=Te&&!!b.transmissionMap,Me=Te&&!!b.thicknessMap,Ae=!!b.gradientMap,Be=!!b.alphaMap,H=b.alphaTest>0,Y=!!b.alphaHash,xe=!!b.extensions;let Se=Fi;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Se=n.toneMapping);const G={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:ue,defines:b.defines,customVertexShaderID:O,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ye,batchingColor:ye&&V._colorsTexture!==null,instancing:ce,instancingColor:ce&&V.instanceColor!==null,instancingMorph:ce&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Vi,alphaToCoverage:!!b.alphaToCoverage,map:N,matcap:D,envMap:E,envMapMode:E&&B.mapping,envMapCubeUVHeight:Z,aoMap:$,lightMap:X,bumpMap:K,normalMap:J,displacementMap:u&&ee,emissiveMap:q,normalMapObjectSpace:J&&b.normalMapType===kg,normalMapTangentSpace:J&&b.normalMapType===qh,metalnessMap:R,roughnessMap:C,anisotropy:W,anisotropyMap:pe,clearcoat:te,clearcoatMap:Ee,clearcoatNormalMap:be,clearcoatRoughnessMap:Re,dispersion:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:ke,sheen:Le,sheenColorMap:Ie,sheenRoughnessMap:Ye,specularMap:$e,specularColorMap:rt,specularIntensityMap:se,transmission:Te,transmissionMap:Fe,thicknessMap:Me,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===Is&&b.alphaToCoverage===!1,alphaMap:Be,alphaTest:H,alphaHash:Y,combine:b.combine,mapUv:N&&m(b.map.channel),aoMapUv:$&&m(b.aoMap.channel),lightMapUv:X&&m(b.lightMap.channel),bumpMapUv:K&&m(b.bumpMap.channel),normalMapUv:J&&m(b.normalMap.channel),displacementMapUv:ee&&m(b.displacementMap.channel),emissiveMapUv:q&&m(b.emissiveMap.channel),metalnessMapUv:R&&m(b.metalnessMap.channel),roughnessMapUv:C&&m(b.roughnessMap.channel),anisotropyMapUv:pe&&m(b.anisotropyMap.channel),clearcoatMapUv:Ee&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&m(b.sheenRoughnessMap.channel),specularMapUv:$e&&m(b.specularMap.channel),specularColorMapUv:rt&&m(b.specularColorMap.channel),specularIntensityMapUv:se&&m(b.specularIntensityMap.channel),transmissionMapUv:Fe&&m(b.transmissionMap.channel),thicknessMapUv:Me&&m(b.thicknessMap.channel),alphaMapUv:Be&&m(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(J||W),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!L.attributes.uv&&(N||Be),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:r,reverseDepthBuffer:h,skinning:V.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:de,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:N&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G}function y(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(_(S,b),x(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),b.push(o.mask)}function w(b){const S=v[b.type];let I;if(S){const z=$n[S];I=g0.clone(z.uniforms)}else I=b.uniforms;return I}function M(b,S){let I;for(let z=0,V=p.length;z<V;z++){const A=p[z];if(A.cacheKey===S){I=A,++I.usedTimes;break}}return I===void 0&&(I=new Rx(n,S,b,l),p.push(I)),I}function T(b){if(--b.usedTimes===0){const S=p.indexOf(b);p[S]=p[p.length-1],p.pop(),b.destroy()}}function U(b){a.remove(b)}function P(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:w,acquireProgram:M,releaseProgram:T,releaseShaderCache:U,programs:p,dispose:P}}function Nx(){let n=new WeakMap;function e(f){return n.has(f)}function t(f){let o=n.get(f);return o===void 0&&(o={},n.set(f,o)),o}function i(f){n.delete(f)}function s(f,o,a){n.get(f)[o]=a}function l(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:l}}function Ux(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function df(){const n=[];let e=0;const t=[],i=[],s=[];function l(){e=0,t.length=0,i.length=0,s.length=0}function f(r,h,u,d,v,m){let g=n[e];return g===void 0?(g={id:r.id,object:r,geometry:h,material:u,groupOrder:d,renderOrder:r.renderOrder,z:v,group:m},n[e]=g):(g.id=r.id,g.object=r,g.geometry=h,g.material=u,g.groupOrder=d,g.renderOrder=r.renderOrder,g.z=v,g.group=m),e++,g}function o(r,h,u,d,v,m){const g=f(r,h,u,d,v,m);u.transmission>0?i.push(g):u.transparent===!0?s.push(g):t.push(g)}function a(r,h,u,d,v,m){const g=f(r,h,u,d,v,m);u.transmission>0?i.unshift(g):u.transparent===!0?s.unshift(g):t.unshift(g)}function c(r,h){t.length>1&&t.sort(r||Ux),i.length>1&&i.sort(h||hf),s.length>1&&s.sort(h||hf)}function p(){for(let r=e,h=n.length;r<h;r++){const u=n[r];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:l,push:o,unshift:a,finish:p,sort:c}}function Ox(){let n=new WeakMap;function e(i,s){const l=n.get(i);let f;return l===void 0?(f=new df,n.set(i,[f])):s>=l.length?(f=new df,l.push(f)):f=l[s],f}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new ot};break;case"SpotLight":t={position:new Q,direction:new Q,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function Bx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let kx=0;function zx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vx(n){const e=new Fx,t=Bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);const s=new Q,l=new Pt,f=new Pt;function o(c){let p=0,r=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,v=0,m=0,g=0,y=0,_=0,x=0,w=0,M=0,T=0;c.sort(zx);for(let P=0,b=c.length;P<b;P++){const S=c[P],I=S.color,z=S.intensity,V=S.distance,A=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)p+=I.r*z,r+=I.g*z,h+=I.b*z;else if(S.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(S.sh.coefficients[L],z);T++}else if(S.isDirectionalLight){const L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const k=S.shadow,B=t.get(S);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[u]=B,i.directionalShadowMap[u]=A,i.directionalShadowMatrix[u]=S.shadow.matrix,y++}i.directional[u]=L,u++}else if(S.isSpotLight){const L=e.get(S);L.position.setFromMatrixPosition(S.matrixWorld),L.color.copy(I).multiplyScalar(z),L.distance=V,L.coneCos=Math.cos(S.angle),L.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),L.decay=S.decay,i.spot[v]=L;const k=S.shadow;if(S.map&&(i.spotLightMap[w]=S.map,w++,k.updateMatrices(S),S.castShadow&&M++),i.spotLightMatrix[v]=k.matrix,S.castShadow){const B=t.get(S);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=A,x++}v++}else if(S.isRectAreaLight){const L=e.get(S);L.color.copy(I).multiplyScalar(z),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=L,m++}else if(S.isPointLight){const L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),L.distance=S.distance,L.decay=S.decay,S.castShadow){const k=S.shadow,B=t.get(S);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[d]=B,i.pointShadowMap[d]=A,i.pointShadowMatrix[d]=S.shadow.matrix,_++}i.point[d]=L,d++}else if(S.isHemisphereLight){const L=e.get(S);L.skyColor.copy(S.color).multiplyScalar(z),L.groundColor.copy(S.groundColor).multiplyScalar(z),i.hemi[g]=L,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=r,i.ambient[2]=h;const U=i.hash;(U.directionalLength!==u||U.pointLength!==d||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==g||U.numDirectionalShadows!==y||U.numPointShadows!==_||U.numSpotShadows!==x||U.numSpotMaps!==w||U.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,U.directionalLength=u,U.pointLength=d,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=g,U.numDirectionalShadows=y,U.numPointShadows=_,U.numSpotShadows=x,U.numSpotMaps=w,U.numLightProbes=T,i.version=kx++)}function a(c,p){let r=0,h=0,u=0,d=0,v=0;const m=p.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const _=c[g];if(_.isDirectionalLight){const x=i.directional[r];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),r++}else if(_.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(_.isRectAreaLight){const x=i.rectArea[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f.identity(),l.copy(_.matrixWorld),l.premultiply(m),f.extractRotation(l),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(f),x.halfHeight.applyMatrix4(f),d++}else if(_.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:a,state:i}}function pf(n){const e=new Vx(n),t=[],i=[];function s(p){c.camera=p,t.length=0,i.length=0}function l(p){t.push(p)}function f(p){i.push(p)}function o(){e.setup(t)}function a(p){e.setupView(t,p)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:a,pushLight:l,pushShadow:f}}function Hx(n){let e=new WeakMap;function t(s,l=0){const f=e.get(s);let o;return f===void 0?(o=new pf(n),e.set(s,[o])):l>=f.length?(o=new pf(n),f.push(o)):o=f[l],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class md extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gx extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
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
}`;function Xx(n,e,t){let i=new Nc;const s=new He,l=new He,f=new yt,o=new md({depthPacking:Yh}),a=new Gx,c={},p=t.maxTextureSize,r={[ki]:cn,[cn]:ki,[Yn]:Yn},h=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Wx,fragmentShader:jx}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const d=new fn;d.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(d,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let g=this.type;this.render=function(M,T,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const P=n.getRenderTarget(),b=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Oi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=g!==hi&&this.type===hi,V=g===hi&&this.type!==hi;for(let A=0,L=M.length;A<L;A++){const k=M[A],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Z=B.getFrameExtents();if(s.multiply(Z),l.copy(B.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(l.x=Math.floor(p/Z.x),s.x=l.x*Z.x,B.mapSize.x=l.x),s.y>p&&(l.y=Math.floor(p/Z.y),s.y=l.y*Z.y,B.mapSize.y=l.y)),B.map===null||z===!0||V===!0){const fe=this.type!==hi?{minFilter:wn,magFilter:wn}:{};B.map!==null&&B.map.dispose(),B.map=new ls(s.x,s.y,fe),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const le=B.getViewportCount();for(let fe=0;fe<le;fe++){const re=B.getViewport(fe);f.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),I.viewport(f),B.updateMatrices(k,fe),i=B.getFrustum(),x(T,U,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===hi&&y(B,U),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,b,S)};function y(M,T){const U=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ls(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,U,h,v,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,U,u,v,null)}function _(M,T,U,P){let b=null;const S=U.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(S!==void 0)b=S;else if(b=U.isPointLight===!0?a:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=b.uuid,z=T.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let A=V[z];A===void 0&&(A=b.clone(),V[z]=A,T.addEventListener("dispose",w)),b=A}if(b.visible=T.visible,b.wireframe=T.wireframe,P===hi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:r[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=U}return b}function x(M,T,U,P,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===hi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,M.matrixWorld);const z=e.update(M),V=M.material;if(Array.isArray(V)){const A=z.groups;for(let L=0,k=A.length;L<k;L++){const B=A[L],Z=V[B.materialIndex];if(Z&&Z.visible){const le=_(M,Z,P,b);M.onBeforeShadow(n,M,T,U,z,le,B),n.renderBufferDirect(U,null,z,le,M,B),M.onAfterShadow(n,M,T,U,z,le,B)}}}else if(V.visible){const A=_(M,V,P,b);M.onBeforeShadow(n,M,T,U,z,A,null),n.renderBufferDirect(U,null,z,A,M,null),M.onAfterShadow(n,M,T,U,z,A,null)}}const I=M.children;for(let z=0,V=I.length;z<V;z++)x(I[z],T,U,P,b)}function w(M){M.target.removeEventListener("dispose",w);for(const U in c){const P=c[U],b=M.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}const $x={[yl]:xl,[bl]:El,[Ml]:wl,[Os]:Sl,[xl]:yl,[El]:bl,[wl]:Ml,[Sl]:Os};function Kx(n){function e(){let se=!1;const Fe=new yt;let Me=null;const Ae=new yt(0,0,0,0);return{setMask:function(Be){Me!==Be&&!se&&(n.colorMask(Be,Be,Be,Be),Me=Be)},setLocked:function(Be){se=Be},setClear:function(Be,H,Y,xe,Se){Se===!0&&(Be*=xe,H*=xe,Y*=xe),Fe.set(Be,H,Y,xe),Ae.equals(Fe)===!1&&(n.clearColor(Be,H,Y,xe),Ae.copy(Fe))},reset:function(){se=!1,Me=null,Ae.set(-1,0,0,0)}}}function t(){let se=!1,Fe=!1,Me=null,Ae=null,Be=null;return{setReversed:function(H){Fe=H},setTest:function(H){H?O(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(H){Me!==H&&!se&&(n.depthMask(H),Me=H)},setFunc:function(H){if(Fe&&(H=$x[H]),Ae!==H){switch(H){case yl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=H}},setLocked:function(H){se=H},setClear:function(H){Be!==H&&(n.clearDepth(H),Be=H)},reset:function(){se=!1,Me=null,Ae=null,Be=null}}}function i(){let se=!1,Fe=null,Me=null,Ae=null,Be=null,H=null,Y=null,xe=null,Se=null;return{setTest:function(G){se||(G?O(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(G){Fe!==G&&!se&&(n.stencilMask(G),Fe=G)},setFunc:function(G,me,we){(Me!==G||Ae!==me||Be!==we)&&(n.stencilFunc(G,me,we),Me=G,Ae=me,Be=we)},setOp:function(G,me,we){(H!==G||Y!==me||xe!==we)&&(n.stencilOp(G,me,we),H=G,Y=me,xe=we)},setLocked:function(G){se=G},setClear:function(G){Se!==G&&(n.clearStencil(G),Se=G)},reset:function(){se=!1,Fe=null,Me=null,Ae=null,Be=null,H=null,Y=null,xe=null,Se=null}}}const s=new e,l=new t,f=new i,o=new WeakMap,a=new WeakMap;let c={},p={},r=new WeakMap,h=[],u=null,d=!1,v=null,m=null,g=null,y=null,_=null,x=null,w=null,M=new ot(0,0,0),T=0,U=!1,P=null,b=null,S=null,I=null,z=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,L=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(k)[1]),A=L>=1):k.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),A=L>=2);let B=null,Z={};const le=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),re=new yt().fromArray(le),de=new yt().fromArray(fe);function ne(se,Fe,Me,Ae){const Be=new Uint8Array(4),H=n.createTexture();n.bindTexture(se,H),n.texParameteri(se,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(se,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Y=0;Y<Me;Y++)se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?n.texImage3D(Fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(Fe+Y,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return H}const ue={};ue[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),l.setClear(1),f.setClear(0),O(n.DEPTH_TEST),l.setFunc(Os),X(!1),K(Mu),O(n.CULL_FACE),E(Oi);function O(se){c[se]!==!0&&(n.enable(se),c[se]=!0)}function j(se){c[se]!==!1&&(n.disable(se),c[se]=!1)}function ie(se,Fe){return p[se]!==Fe?(n.bindFramebuffer(se,Fe),p[se]=Fe,se===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Fe),se===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Fe),!0):!1}function ce(se,Fe){let Me=h,Ae=!1;if(se){Me=r.get(Fe),Me===void 0&&(Me=[],r.set(Fe,Me));const Be=se.textures;if(Me.length!==Be.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let H=0,Y=Be.length;H<Y;H++)Me[H]=n.COLOR_ATTACHMENT0+H;Me.length=Be.length,Ae=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(Me)}function ye(se){return u!==se?(n.useProgram(se),u=se,!0):!1}const N={[Qi]:n.FUNC_ADD,[hg]:n.FUNC_SUBTRACT,[dg]:n.FUNC_REVERSE_SUBTRACT};N[pg]=n.MIN,N[mg]=n.MAX;const D={[gg]:n.ZERO,[vg]:n.ONE,[_g]:n.SRC_COLOR,[vl]:n.SRC_ALPHA,[Eg]:n.SRC_ALPHA_SATURATE,[Mg]:n.DST_COLOR,[xg]:n.DST_ALPHA,[yg]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[Sg]:n.ONE_MINUS_DST_COLOR,[bg]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[Tg]:n.ONE_MINUS_CONSTANT_COLOR,[Ag]:n.CONSTANT_ALPHA,[Cg]:n.ONE_MINUS_CONSTANT_ALPHA};function E(se,Fe,Me,Ae,Be,H,Y,xe,Se,G){if(se===Oi){d===!0&&(j(n.BLEND),d=!1);return}if(d===!1&&(O(n.BLEND),d=!0),se!==fg){if(se!==v||G!==U){if((m!==Qi||_!==Qi)&&(n.blendEquation(n.FUNC_ADD),m=Qi,_=Qi),G)switch(se){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Su:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",se);break}else switch(se){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Su:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",se);break}g=null,y=null,x=null,w=null,M.set(0,0,0),T=0,v=se,U=G}return}Be=Be||Fe,H=H||Me,Y=Y||Ae,(Fe!==m||Be!==_)&&(n.blendEquationSeparate(N[Fe],N[Be]),m=Fe,_=Be),(Me!==g||Ae!==y||H!==x||Y!==w)&&(n.blendFuncSeparate(D[Me],D[Ae],D[H],D[Y]),g=Me,y=Ae,x=H,w=Y),(xe.equals(M)===!1||Se!==T)&&(n.blendColor(xe.r,xe.g,xe.b,Se),M.copy(xe),T=Se),v=se,U=!1}function $(se,Fe){se.side===Yn?j(n.CULL_FACE):O(n.CULL_FACE);let Me=se.side===cn;Fe&&(Me=!Me),X(Me),se.blending===Is&&se.transparent===!1?E(Oi):E(se.blending,se.blendEquation,se.blendSrc,se.blendDst,se.blendEquationAlpha,se.blendSrcAlpha,se.blendDstAlpha,se.blendColor,se.blendAlpha,se.premultipliedAlpha),l.setFunc(se.depthFunc),l.setTest(se.depthTest),l.setMask(se.depthWrite),s.setMask(se.colorWrite);const Ae=se.stencilWrite;f.setTest(Ae),Ae&&(f.setMask(se.stencilWriteMask),f.setFunc(se.stencilFunc,se.stencilRef,se.stencilFuncMask),f.setOp(se.stencilFail,se.stencilZFail,se.stencilZPass)),ee(se.polygonOffset,se.polygonOffsetFactor,se.polygonOffsetUnits),se.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function X(se){P!==se&&(se?n.frontFace(n.CW):n.frontFace(n.CCW),P=se)}function K(se){se!==cg?(O(n.CULL_FACE),se!==b&&(se===Mu?n.cullFace(n.BACK):se===ug?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),b=se}function J(se){se!==S&&(A&&n.lineWidth(se),S=se)}function ee(se,Fe,Me){se?(O(n.POLYGON_OFFSET_FILL),(I!==Fe||z!==Me)&&(n.polygonOffset(Fe,Me),I=Fe,z=Me)):j(n.POLYGON_OFFSET_FILL)}function q(se){se?O(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function R(se){se===void 0&&(se=n.TEXTURE0+V-1),B!==se&&(n.activeTexture(se),B=se)}function C(se,Fe,Me){Me===void 0&&(B===null?Me=n.TEXTURE0+V-1:Me=B);let Ae=Z[Me];Ae===void 0&&(Ae={type:void 0,texture:void 0},Z[Me]=Ae),(Ae.type!==se||Ae.texture!==Fe)&&(B!==Me&&(n.activeTexture(Me),B=Me),n.bindTexture(se,Fe||ue[se]),Ae.type=se,Ae.texture=Fe)}function W(){const se=Z[B];se!==void 0&&se.type!==void 0&&(n.bindTexture(se.type,null),se.type=void 0,se.texture=void 0)}function te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Ee(){try{n.texStorage2D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Ce(){try{n.texImage3D.apply(n,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function ke(se){re.equals(se)===!1&&(n.scissor(se.x,se.y,se.z,se.w),re.copy(se))}function Ie(se){de.equals(se)===!1&&(n.viewport(se.x,se.y,se.z,se.w),de.copy(se))}function Ye(se,Fe){let Me=a.get(Fe);Me===void 0&&(Me=new WeakMap,a.set(Fe,Me));let Ae=Me.get(se);Ae===void 0&&(Ae=n.getUniformBlockIndex(Fe,se.name),Me.set(se,Ae))}function $e(se,Fe){const Ae=a.get(Fe).get(se);o.get(Fe)!==Ae&&(n.uniformBlockBinding(Fe,Ae,se.__bindingPointIndex),o.set(Fe,Ae))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},B=null,Z={},p={},r=new WeakMap,h=[],u=null,d=!1,v=null,m=null,g=null,y=null,_=null,x=null,w=null,M=new ot(0,0,0),T=0,U=!1,P=null,b=null,S=null,I=null,z=null,re.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),l.reset(),f.reset()}return{buffers:{color:s,depth:l,stencil:f},enable:O,disable:j,bindFramebuffer:ie,drawBuffers:ce,useProgram:ye,setBlending:E,setMaterial:$,setFlipSided:X,setCullFace:K,setLineWidth:J,setPolygonOffset:ee,setScissorTest:q,activeTexture:R,bindTexture:C,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:he,texImage2D:Re,texImage3D:Ce,updateUBOMapping:Ye,uniformBlockBinding:$e,texStorage2D:Ee,texStorage3D:be,texSubImage2D:ge,texSubImage3D:Le,compressedTexSubImage2D:Te,compressedTexSubImage3D:pe,scissor:ke,viewport:Ie,reset:rt}}function mf(n,e,t,i){const s=Yx(i);switch(t){case Hh:return n*e;case Wh:return n*e;case jh:return n*e*2;case Xh:return n*e/s.components*s.byteLength;case Cc:return n*e/s.components*s.byteLength;case $h:return n*e*2/s.components*s.byteLength;case Rc:return n*e*2/s.components*s.byteLength;case Gh:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case Pc:return n*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Dl:return Math.max(n,16)*Math.max(e,8)/4;case Rl:case Il:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yo:case ql:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kh:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yx(n){switch(n){case yi:case kh:return{byteLength:1,components:1};case Ar:case zh:case Dr:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case as:case wc:case vi:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qx(n,e,t,i,s,l,f){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,p=new WeakMap;let r;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,C){return u?new OffscreenCanvas(R,C):Fo("canvas")}function v(R,C,W){let te=1;const he=q(R);if((he.width>W||he.height>W)&&(te=W/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ge=Math.floor(te*he.width),Le=Math.floor(te*he.height);r===void 0&&(r=d(ge,Le));const Te=C?d(ge,Le):r;return Te.width=ge,Te.height=Le,Te.getContext("2d").drawImage(R,0,0,ge,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ge+"x"+Le+")."),Te}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function m(R){return R.generateMipmaps&&R.minFilter!==wn&&R.minFilter!==Un}function g(R){n.generateMipmap(R)}function y(R,C,W,te,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge=C;if(C===n.RED&&(W===n.FLOAT&&(ge=n.R32F),W===n.HALF_FLOAT&&(ge=n.R16F),W===n.UNSIGNED_BYTE&&(ge=n.R8)),C===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ge=n.R8UI),W===n.UNSIGNED_SHORT&&(ge=n.R16UI),W===n.UNSIGNED_INT&&(ge=n.R32UI),W===n.BYTE&&(ge=n.R8I),W===n.SHORT&&(ge=n.R16I),W===n.INT&&(ge=n.R32I)),C===n.RG&&(W===n.FLOAT&&(ge=n.RG32F),W===n.HALF_FLOAT&&(ge=n.RG16F),W===n.UNSIGNED_BYTE&&(ge=n.RG8)),C===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ge=n.RG8UI),W===n.UNSIGNED_SHORT&&(ge=n.RG16UI),W===n.UNSIGNED_INT&&(ge=n.RG32UI),W===n.BYTE&&(ge=n.RG8I),W===n.SHORT&&(ge=n.RG16I),W===n.INT&&(ge=n.RG32I)),C===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),W===n.UNSIGNED_INT&&(ge=n.RGB32UI),W===n.BYTE&&(ge=n.RGB8I),W===n.SHORT&&(ge=n.RGB16I),W===n.INT&&(ge=n.RGB32I)),C===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),W===n.UNSIGNED_INT&&(ge=n.RGBA32UI),W===n.BYTE&&(ge=n.RGBA8I),W===n.SHORT&&(ge=n.RGBA16I),W===n.INT&&(ge=n.RGBA32I)),C===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),C===n.RGBA){const Le=he?Lo:gt.getTransfer(te);W===n.FLOAT&&(ge=n.RGBA32F),W===n.HALF_FLOAT&&(ge=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ge=Le===Ct?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function _(R,C){let W;return R?C===null||C===as||C===ks?W=n.DEPTH24_STENCIL8:C===vi?W=n.DEPTH32F_STENCIL8:C===Ar&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===as||C===ks?W=n.DEPTH_COMPONENT24:C===vi?W=n.DEPTH_COMPONENT32F:C===Ar&&(W=n.DEPTH_COMPONENT16),W}function x(R,C){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Un?Math.log2(Math.max(C.width,C.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?C.mipmaps.length:1}function w(R){const C=R.target;C.removeEventListener("dispose",w),T(C),C.isVideoTexture&&p.delete(C)}function M(R){const C=R.target;C.removeEventListener("dispose",M),P(C)}function T(R){const C=i.get(R);if(C.__webglInit===void 0)return;const W=R.source,te=h.get(W);if(te){const he=te[C.__cacheKey];he.usedTimes--,he.usedTimes===0&&U(R),Object.keys(te).length===0&&h.delete(W)}i.remove(R)}function U(R){const C=i.get(R);n.deleteTexture(C.__webglTexture);const W=R.source,te=h.get(W);delete te[C.__cacheKey],f.memory.textures--}function P(R){const C=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let he=0;he<C.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(C.__webglFramebuffer[te][he]);else n.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)n.deleteFramebuffer(C.__webglFramebuffer[te]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=R.textures;for(let te=0,he=W.length;te<he;te++){const ge=i.get(W[te]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),f.memory.textures--),i.remove(W[te])}i.remove(R)}let b=0;function S(){b=0}function I(){const R=b;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),b+=1,R}function z(R){const C=[];return C.push(R.wrapS),C.push(R.wrapT),C.push(R.wrapR||0),C.push(R.magFilter),C.push(R.minFilter),C.push(R.anisotropy),C.push(R.internalFormat),C.push(R.format),C.push(R.type),C.push(R.generateMipmaps),C.push(R.premultiplyAlpha),C.push(R.flipY),C.push(R.unpackAlignment),C.push(R.colorSpace),C.join()}function V(R,C){const W=i.get(R);if(R.isVideoTexture&&J(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,R,C);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+C)}function A(R,C){const W=i.get(R);if(R.version>0&&W.__version!==R.version){de(W,R,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+C)}function L(R,C){const W=i.get(R);if(R.version>0&&W.__version!==R.version){de(W,R,C);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+C)}function k(R,C){const W=i.get(R);if(R.version>0&&W.__version!==R.version){ne(W,R,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+C)}const B={[Do]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},Z={[wn]:n.NEAREST,[Fg]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},le={[zg]:n.NEVER,[Xg]:n.ALWAYS,[Vg]:n.LESS,[Jh]:n.LEQUAL,[Hg]:n.EQUAL,[jg]:n.GEQUAL,[Gg]:n.GREATER,[Wg]:n.NOTEQUAL};function fe(R,C){if(C.type===vi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Un||C.magFilter===ya||C.magFilter===Hr||C.magFilter===is||C.minFilter===Un||C.minFilter===ya||C.minFilter===Hr||C.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,B[C.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,B[C.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,B[C.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Z[C.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Z[C.minFilter]),C.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wn||C.minFilter!==Hr&&C.minFilter!==is||C.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function re(R,C){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,C.addEventListener("dispose",w));const te=C.source;let he=h.get(te);he===void 0&&(he={},h.set(te,he));const ge=z(C);if(ge!==R.__cacheKey){he[ge]===void 0&&(he[ge]={texture:n.createTexture(),usedTimes:0},f.memory.textures++,W=!0),he[ge].usedTimes++;const Le=he[R.__cacheKey];Le!==void 0&&(he[R.__cacheKey].usedTimes--,Le.usedTimes===0&&U(C)),R.__cacheKey=ge,R.__webglTexture=he[ge].texture}return W}function de(R,C,W){let te=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=n.TEXTURE_3D);const he=re(R,C),ge=C.source;t.bindTexture(te,R.__webglTexture,n.TEXTURE0+W);const Le=i.get(ge);if(ge.version!==Le.__version||he===!0){t.activeTexture(n.TEXTURE0+W);const Te=gt.getPrimaries(gt.workingColorSpace),pe=C.colorSpace===Ii?null:gt.getPrimaries(C.colorSpace),Ee=C.colorSpace===Ii||Te===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let be=v(C.image,!1,s.maxTextureSize);be=ee(C,be);const Re=l.convert(C.format,C.colorSpace),Ce=l.convert(C.type);let ke=y(C.internalFormat,Re,Ce,C.colorSpace,C.isVideoTexture);fe(te,C);let Ie;const Ye=C.mipmaps,$e=C.isVideoTexture!==!0,rt=Le.__version===void 0||he===!0,se=ge.dataReady,Fe=x(C,be);if(C.isDepthTexture)ke=_(C.format===zs,C.type),rt&&($e?t.texStorage2D(n.TEXTURE_2D,1,ke,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,ke,be.width,be.height,0,Re,Ce,null));else if(C.isDataTexture)if(Ye.length>0){$e&&rt&&t.texStorage2D(n.TEXTURE_2D,Fe,ke,Ye[0].width,Ye[0].height);for(let Me=0,Ae=Ye.length;Me<Ae;Me++)Ie=Ye[Me],$e?se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Re,Ce,Ie.data):t.texImage2D(n.TEXTURE_2D,Me,ke,Ie.width,Ie.height,0,Re,Ce,Ie.data);C.generateMipmaps=!1}else $e?(rt&&t.texStorage2D(n.TEXTURE_2D,Fe,ke,be.width,be.height),se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Re,Ce,be.data)):t.texImage2D(n.TEXTURE_2D,0,ke,be.width,be.height,0,Re,Ce,be.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){$e&&rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,ke,Ye[0].width,Ye[0].height,be.depth);for(let Me=0,Ae=Ye.length;Me<Ae;Me++)if(Ie=Ye[Me],C.format!==Fn)if(Re!==null)if($e){if(se)if(C.layerUpdates.size>0){const Be=mf(Ie.width,Ie.height,C.format,C.type);for(const H of C.layerUpdates){const Y=Ie.data.subarray(H*Be/Ie.data.BYTES_PER_ELEMENT,(H+1)*Be/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,H,Ie.width,Ie.height,1,Re,Y,0,0)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,be.depth,Re,Ie.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,ke,Ie.width,Ie.height,be.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,be.depth,Re,Ce,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,ke,Ie.width,Ie.height,be.depth,0,Re,Ce,Ie.data)}else{$e&&rt&&t.texStorage2D(n.TEXTURE_2D,Fe,ke,Ye[0].width,Ye[0].height);for(let Me=0,Ae=Ye.length;Me<Ae;Me++)Ie=Ye[Me],C.format!==Fn?Re!==null?$e?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Re,Ce,Ie.data):t.texImage2D(n.TEXTURE_2D,Me,ke,Ie.width,Ie.height,0,Re,Ce,Ie.data)}else if(C.isDataArrayTexture)if($e){if(rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,ke,be.width,be.height,be.depth),se)if(C.layerUpdates.size>0){const Me=mf(be.width,be.height,C.format,C.type);for(const Ae of C.layerUpdates){const Be=be.data.subarray(Ae*Me/be.data.BYTES_PER_ELEMENT,(Ae+1)*Me/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,be.width,be.height,1,Re,Ce,Be)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Re,Ce,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,be.width,be.height,be.depth,0,Re,Ce,be.data);else if(C.isData3DTexture)$e?(rt&&t.texStorage3D(n.TEXTURE_3D,Fe,ke,be.width,be.height,be.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Re,Ce,be.data)):t.texImage3D(n.TEXTURE_3D,0,ke,be.width,be.height,be.depth,0,Re,Ce,be.data);else if(C.isFramebufferTexture){if(rt)if($e)t.texStorage2D(n.TEXTURE_2D,Fe,ke,be.width,be.height);else{let Me=be.width,Ae=be.height;for(let Be=0;Be<Fe;Be++)t.texImage2D(n.TEXTURE_2D,Be,ke,Me,Ae,0,Re,Ce,null),Me>>=1,Ae>>=1}}else if(Ye.length>0){if($e&&rt){const Me=q(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Fe,ke,Me.width,Me.height)}for(let Me=0,Ae=Ye.length;Me<Ae;Me++)Ie=Ye[Me],$e?se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Re,Ce,Ie):t.texImage2D(n.TEXTURE_2D,Me,ke,Re,Ce,Ie);C.generateMipmaps=!1}else if($e){if(rt){const Me=q(be);t.texStorage2D(n.TEXTURE_2D,Fe,ke,Me.width,Me.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Ce,be)}else t.texImage2D(n.TEXTURE_2D,0,ke,Re,Ce,be);m(C)&&g(te),Le.__version=ge.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function ne(R,C,W){if(C.image.length!==6)return;const te=re(R,C),he=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);const ge=i.get(he);if(he.version!==ge.__version||te===!0){t.activeTexture(n.TEXTURE0+W);const Le=gt.getPrimaries(gt.workingColorSpace),Te=C.colorSpace===Ii?null:gt.getPrimaries(C.colorSpace),pe=C.colorSpace===Ii||Le===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ee=C.isCompressedTexture||C.image[0].isCompressedTexture,be=C.image[0]&&C.image[0].isDataTexture,Re=[];for(let Ae=0;Ae<6;Ae++)!Ee&&!be?Re[Ae]=v(C.image[Ae],!0,s.maxCubemapSize):Re[Ae]=be?C.image[Ae].image:C.image[Ae],Re[Ae]=ee(C,Re[Ae]);const Ce=Re[0],ke=l.convert(C.format,C.colorSpace),Ie=l.convert(C.type),Ye=y(C.internalFormat,ke,Ie,C.colorSpace),$e=C.isVideoTexture!==!0,rt=ge.__version===void 0||te===!0,se=he.dataReady;let Fe=x(C,Ce);fe(n.TEXTURE_CUBE_MAP,C);let Me;if(Ee){$e&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Ye,Ce.width,Ce.height);for(let Ae=0;Ae<6;Ae++){Me=Re[Ae].mipmaps;for(let Be=0;Be<Me.length;Be++){const H=Me[Be];C.format!==Fn?ke!==null?$e?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be,0,0,H.width,H.height,ke,H.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be,Ye,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be,0,0,H.width,H.height,ke,Ie,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be,Ye,H.width,H.height,0,ke,Ie,H.data)}}}else{if(Me=C.mipmaps,$e&&rt){Me.length>0&&Fe++;const Ae=q(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(be){$e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Re[Ae].width,Re[Ae].height,ke,Ie,Re[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ye,Re[Ae].width,Re[Ae].height,0,ke,Ie,Re[Ae].data);for(let Be=0;Be<Me.length;Be++){const Y=Me[Be].image[Ae].image;$e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be+1,0,0,Y.width,Y.height,ke,Ie,Y.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be+1,Ye,Y.width,Y.height,0,ke,Ie,Y.data)}}else{$e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ke,Ie,Re[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ye,ke,Ie,Re[Ae]);for(let Be=0;Be<Me.length;Be++){const H=Me[Be];$e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be+1,0,0,ke,Ie,H.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be+1,Ye,ke,Ie,H.image[Ae])}}}m(C)&&g(n.TEXTURE_CUBE_MAP),ge.__version=he.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function ue(R,C,W,te,he,ge){const Le=l.convert(W.format,W.colorSpace),Te=l.convert(W.type),pe=y(W.internalFormat,Le,Te,W.colorSpace);if(!i.get(C).__hasExternalTextures){const be=Math.max(1,C.width>>ge),Re=Math.max(1,C.height>>ge);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ge,pe,be,Re,C.depth,0,Le,Te,null):t.texImage2D(he,ge,pe,be,Re,0,Le,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),K(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,he,i.get(W).__webglTexture,0,X(C)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,he,i.get(W).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function O(R,C,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),C.depthBuffer){const te=C.depthTexture,he=te&&te.isDepthTexture?te.type:null,ge=_(C.stencilBuffer,he),Le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=X(C);K(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,ge,C.width,C.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ge,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ge,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,R)}else{const te=C.textures;for(let he=0;he<te.length;he++){const ge=te[he],Le=l.convert(ge.format,ge.colorSpace),Te=l.convert(ge.type),pe=y(ge.internalFormat,Le,Te,ge.colorSpace),Ee=X(C);W&&K(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,pe,C.width,C.height):K(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,pe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,pe,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(R,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);const te=i.get(C.depthTexture).__webglTexture,he=X(C);if(C.depthTexture.format===Ds)K(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(C.depthTexture.format===zs)K(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ie(R){const C=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==R.depthTexture){const te=R.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){const he=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),C.__depthDisposeCallback=he}C.__boundDepthTexture=te}if(R.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");j(C.__webglFramebuffer,R)}else if(W){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=n.createRenderbuffer(),O(C.__webglDepthbuffer[te],R,!1);else{const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),O(C.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(R,C,W){const te=i.get(R);C!==void 0&&ue(te.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ie(R)}function ye(R){const C=R.texture,W=i.get(R),te=i.get(C);R.addEventListener("dispose",M);const he=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Le=he.length>1;if(Le||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=C.version,f.memory.textures++),ge){W.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[Te]=[];for(let pe=0;pe<C.mipmaps.length;pe++)W.__webglFramebuffer[Te][pe]=n.createFramebuffer()}else W.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let Te=0;Te<C.mipmaps.length;Te++)W.__webglFramebuffer[Te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Le)for(let Te=0,pe=he.length;Te<pe;Te++){const Ee=i.get(he[Te]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),f.memory.textures++)}if(R.samples>0&&K(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Te=0;Te<he.length;Te++){const pe=he[Te];W.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Te]);const Ee=l.convert(pe.format,pe.colorSpace),be=l.convert(pe.type),Re=y(pe.internalFormat,Ee,be,pe.colorSpace,R.isXRRenderTarget===!0),Ce=X(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Re,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,W.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),O(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),fe(n.TEXTURE_CUBE_MAP,C);for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)ue(W.__webglFramebuffer[Te][pe],R,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pe);else ue(W.__webglFramebuffer[Te],R,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(C)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Te=0,pe=he.length;Te<pe;Te++){const Ee=he[Te],be=i.get(Ee);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),fe(n.TEXTURE_2D,Ee),ue(W.__webglFramebuffer,R,Ee,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),m(Ee)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,te.__webglTexture),fe(Te,C),C.mipmaps&&C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)ue(W.__webglFramebuffer[pe],R,C,n.COLOR_ATTACHMENT0,Te,pe);else ue(W.__webglFramebuffer,R,C,n.COLOR_ATTACHMENT0,Te,0);m(C)&&g(Te),t.unbindTexture()}R.depthBuffer&&ie(R)}function N(R){const C=R.textures;for(let W=0,te=C.length;W<te;W++){const he=C[W];if(m(he)){const ge=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Le=i.get(he).__webglTexture;t.bindTexture(ge,Le),g(ge),t.unbindTexture()}}}const D=[],E=[];function $(R){if(R.samples>0){if(K(R)===!1){const C=R.textures,W=R.width,te=R.height;let he=n.COLOR_BUFFER_BIT;const ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(R),Te=C.length>1;if(Te)for(let pe=0;pe<C.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let pe=0;pe<C.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[pe]);const Ee=i.get(C[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,W,te,0,0,W,te,he,n.NEAREST),a===!0&&(D.length=0,E.length=0,D.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(D.push(ge),E.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,E)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let pe=0;pe<C.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[pe]);const Ee=i.get(C[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&a){const C=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function X(R){return Math.min(s.maxSamples,R.samples)}function K(R){const C=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function J(R){const C=f.render.frame;p.get(R)!==C&&(p.set(R,C),R.update())}function ee(R,C){const W=R.colorSpace,te=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Vi&&W!==Ii&&(gt.getTransfer(W)===Ct?(te!==Fn||he!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function q(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=S,this.setTexture2D=V,this.setTexture2DArray=A,this.setTexture3D=L,this.setTextureCube=k,this.rebindTextures=ce,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=K}function Jx(n,e){function t(i,s=Ii){let l;const f=gt.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return n.BYTE;if(i===zh)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Dr)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===Fn)return n.RGBA;if(i===Wh)return n.LUMINANCE;if(i===jh)return n.LUMINANCE_ALPHA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===$h)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===mo||i===go||i===vo||i===_o)if(f===Ct)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(i===mo)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_o)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(i===mo)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_o)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Pl||i===Il||i===Dl)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(i===Rl)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Nl||i===Ul)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(i===Ll||i===Nl)return f===Ct?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(i===Ul)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===Fl||i===Bl||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===jl||i===Xl||i===$l||i===Kl||i===Yl)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(i===Ol)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return f===Ct?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yo||i===ql||i===Jl)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(i===yo)return f===Ct?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Zl||i===Ql||i===ec)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(i===yo)return l.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Zx extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Sn extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qx={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,l=null,f=null;const o=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){f=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const p=c.joints["index-finger-tip"],r=c.joints["thumb-tip"],h=p.position.distanceTo(r.position),u=.02,d=.005;c.inputState.pinching&&h>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,i),l!==null&&(a.matrix.fromArray(l.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,l.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(l.linearVelocity)):a.hasLinearVelocity=!1,l.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(l.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&l!==null&&(s=l),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return o!==null&&(o.visible=s!==null),a!==null&&(a.visible=l!==null),c!==null&&(c.visible=f!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`;class nb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new un,l=e.properties.get(s);l.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new zi({vertexShader:eb,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Qo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ib extends Gs{constructor(e,t){super();const i=this;let s=null,l=1,f=null,o="local-floor",a=1,c=null,p=null,r=null,h=null,u=null,d=null;const v=new nb,m=t.getContextAttributes();let g=null,y=null;const _=[],x=[],w=new He;let M=null;const T=new _n;T.layers.enable(1),T.viewport=new yt;const U=new _n;U.layers.enable(2),U.viewport=new yt;const P=[T,U],b=new Zx;b.layers.enable(1),b.layers.enable(2);let S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ue=_[ne];return ue===void 0&&(ue=new Ya,_[ne]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ne){let ue=_[ne];return ue===void 0&&(ue=new Ya,_[ne]=ue),ue.getGripSpace()},this.getHand=function(ne){let ue=_[ne];return ue===void 0&&(ue=new Ya,_[ne]=ue),ue.getHandSpace()};function z(ne){const ue=x.indexOf(ne.inputSource);if(ue===-1)return;const O=_[ue];O!==void 0&&(O.update(ne.inputSource,ne.frame,c||f),O.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",A);for(let ne=0;ne<_.length;ne++){const ue=x[ne];ue!==null&&(x[ne]=null,_[ne].disconnect(ue))}S=null,I=null,v.reset(),e.setRenderTarget(g),u=null,h=null,r=null,s=null,y=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){l=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||f},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return r},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",A),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){const ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:l};u=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ls(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,O=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?zs:Ds,O=m.stencil?ks:as);const ie={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:l};r=new XRWebGLBinding(s,t),h=r.createProjectionLayer(ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new ls(h.textureWidth,h.textureHeight,{format:Fn,type:yi,depthTexture:new ud(h.textureWidth,h.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,f=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function A(ne){for(let ue=0;ue<ne.removed.length;ue++){const O=ne.removed[ue],j=x.indexOf(O);j>=0&&(x[j]=null,_[j].disconnect(O))}for(let ue=0;ue<ne.added.length;ue++){const O=ne.added[ue];let j=x.indexOf(O);if(j===-1){for(let ce=0;ce<_.length;ce++)if(ce>=x.length){x.push(O),j=ce;break}else if(x[ce]===null){x[ce]=O,j=ce;break}if(j===-1)break}const ie=_[j];ie&&ie.connect(O)}}const L=new Q,k=new Q;function B(ne,ue,O){L.setFromMatrixPosition(ue.matrixWorld),k.setFromMatrixPosition(O.matrixWorld);const j=L.distanceTo(k),ie=ue.projectionMatrix.elements,ce=O.projectionMatrix.elements,ye=ie[14]/(ie[10]-1),N=ie[14]/(ie[10]+1),D=(ie[9]+1)/ie[5],E=(ie[9]-1)/ie[5],$=(ie[8]-1)/ie[0],X=(ce[8]+1)/ce[0],K=ye*$,J=ye*X,ee=j/(-$+X),q=ee*-$;if(ue.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(q),ne.translateZ(ee),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),ie[10]===-1)ne.projectionMatrix.copy(ue.projectionMatrix),ne.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const R=ye+ee,C=N+ee,W=K-q,te=J+(j-q),he=D*N/C*R,ge=E*N/C*R;ne.projectionMatrix.makePerspective(W,te,he,ge,R,C),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Z(ne,ue){ue===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ue.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ue=ne.near,O=ne.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(O=v.depthFar)),b.near=U.near=T.near=ue,b.far=U.far=T.far=O,(S!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,I=b.far);const j=ne.parent,ie=b.cameras;Z(b,j);for(let ce=0;ce<ie.length;ce++)Z(ie[ce],j);ie.length===2?B(b,T,U):b.projectionMatrix.copy(T.projectionMatrix),le(ne,b,j)};function le(ne,ue,O){O===null?ne.matrix.copy(ue.matrixWorld):(ne.matrix.copy(O.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ue.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ue.projectionMatrix),ne.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=tc*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&u===null))return a},this.setFoveation=function(ne){a=ne,h!==null&&(h.fixedFoveation=ne),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let fe=null;function re(ne,ue){if(p=ue.getViewerPose(c||f),d=ue,p!==null){const O=p.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let j=!1;O.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let ce=0;ce<O.length;ce++){const ye=O[ce];let N=null;if(u!==null)N=u.getViewport(ye);else{const E=r.getViewSubImage(h,ye);N=E.viewport,ce===0&&(e.setRenderTargetTextures(y,E.colorTexture,h.ignoreDepthValues?void 0:E.depthStencilTexture),e.setRenderTarget(y))}let D=P[ce];D===void 0&&(D=new _n,D.layers.enable(ce),D.viewport=new yt,P[ce]=D),D.matrix.fromArray(ye.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(ye.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(N.x,N.y,N.width,N.height),ce===0&&(b.matrix.copy(D.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(D)}const ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const ce=r.getDepthInformation(O[0]);ce&&ce.isValid&&ce.texture&&v.init(e,ce,s.renderState)}}for(let O=0;O<_.length;O++){const j=x[O],ie=_[O];j!==null&&ie!==void 0&&ie.update(j,ue,c||f)}fe&&fe(ne,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),d=null}const de=new ld;de.setAnimationLoop(re),this.setAnimationLoop=function(ne){fe=ne},this.dispose=function(){}}}const Yi=new ni,sb=new Pt;function rb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,rd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(m,g):g.isMeshToonMaterial?(l(m,g),r(m,g)):g.isMeshPhongMaterial?(l(m,g),p(m,g)):g.isMeshStandardMaterial?(l(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,x)):g.isMeshMatcapMaterial?(l(m,g),d(m,g)):g.isMeshDepthMaterial?l(m,g):g.isMeshDistanceMaterial?(l(m,g),v(m,g)):g.isMeshNormalMaterial?l(m,g):g.isLineBasicMaterial?(f(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?a(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(Yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function f(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function p(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function r(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ob(n,e,t,i){let s={},l={},f=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(y,_){const x=_.program;i.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(d(y),x=p(y),s[y.id]=x,y.addEventListener("dispose",m));const w=_.program;i.updateUBOMapping(y,w);const M=e.render.frame;l[y.id]!==M&&(h(y),l[y.id]=M)}function p(y){const _=r();y.__bindingPointIndex=_;const x=n.createBuffer(),w=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function r(){for(let y=0;y<o;y++)if(f.indexOf(y)===-1)return f.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const _=s[y.id],x=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,T=x.length;M<T;M++){const U=Array.isArray(x[M])?x[M]:[x[M]];for(let P=0,b=U.length;P<b;P++){const S=U[P];if(u(S,M,P,w)===!0){const I=S.__offset,z=Array.isArray(S.value)?S.value:[S.value];let V=0;for(let A=0;A<z.length;A++){const L=z[A],k=v(L);typeof L=="number"||typeof L=="boolean"?(S.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,I+V,S.__data)):L.isMatrix3?(S.__data[0]=L.elements[0],S.__data[1]=L.elements[1],S.__data[2]=L.elements[2],S.__data[3]=0,S.__data[4]=L.elements[3],S.__data[5]=L.elements[4],S.__data[6]=L.elements[5],S.__data[7]=0,S.__data[8]=L.elements[6],S.__data[9]=L.elements[7],S.__data[10]=L.elements[8],S.__data[11]=0):(L.toArray(S.__data,V),V+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,_,x,w){const M=y.value,T=_+"_"+x;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:w[T]=M.clone(),!0;{const U=w[T];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return w[T]=M,!0}else if(U.equals(M)===!1)return U.copy(M),!0}return!1}function d(y){const _=y.uniforms;let x=0;const w=16;for(let T=0,U=_.length;T<U;T++){const P=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=P.length;b<S;b++){const I=P[b],z=Array.isArray(I.value)?I.value:[I.value];for(let V=0,A=z.length;V<A;V++){const L=z[V],k=v(L),B=x%w,Z=B%k.boundary,le=B+Z;x+=Z,le!==0&&w-le<k.storage&&(x+=w-le),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=k.storage}}}const M=x%w;return M>0&&(x+=w-M),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=f.indexOf(_.__bindingPointIndex);f.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete l[_.id]}function g(){for(const y in s)n.deleteBuffer(s[y]);f=[],s={},l={}}return{bind:a,update:c,dispose:g}}class ab{constructor(e={}){const{canvas:t=Kg(),context:i=null,depth:s=!0,stencil:l=!1,alpha:f=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:r=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=f;const u=new Uint32Array(4),d=new Int32Array(4);let v=null,m=null;const g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=Fi,this.toneMappingExposure=1;const _=this;let x=!1,w=0,M=0,T=null,U=-1,P=null;const b=new yt,S=new yt;let I=null;const z=new ot(0);let V=0,A=t.width,L=t.height,k=1,B=null,Z=null;const le=new yt(0,0,A,L),fe=new yt(0,0,A,L);let re=!1;const de=new Nc;let ne=!1,ue=!1;const O=new Pt,j=new Pt,ie=new Q,ce=new yt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function D(){return T===null?k:1}let E=i;function $(F,oe){return t.getContext(F,oe)}try{const F={alpha:!0,depth:s,stencil:l,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:r};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ec}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",H,!1),E===null){const oe="webgl2";if(E=$(oe,F),E===null)throw $(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let X,K,J,ee,q,R,C,W,te,he,ge,Le,Te,pe,Ee,be,Re,Ce,ke,Ie,Ye,$e,rt,se;function Fe(){X=new dy(E),X.init(),$e=new Jx(E,X),K=new ay(E,X,e,$e),J=new Kx(E),K.reverseDepthBuffer&&J.buffers.depth.setReversed(!0),ee=new gy(E),q=new Nx,R=new qx(E,X,J,q,K,$e,ee),C=new cy(_),W=new hy(_),te=new S0(E),rt=new ry(E,te),he=new py(E,te,ee,rt),ge=new _y(E,he,te,ee),ke=new vy(E,K,R),be=new ly(q),Le=new Lx(_,C,W,X,K,rt,be),Te=new rb(_,q),pe=new Ox,Ee=new Hx(X),Ce=new sy(_,C,W,J,ge,h,a),Re=new Xx(_,ge,K),se=new ob(E,ee,K,J),Ie=new oy(E,X,ee),Ye=new my(E,X,ee),ee.programs=Le.programs,_.capabilities=K,_.extensions=X,_.properties=q,_.renderLists=pe,_.shadowMap=Re,_.state=J,_.info=ee}Fe();const Me=new ib(_,E);this.xr=Me,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const F=X.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=X.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(F){F!==void 0&&(k=F,this.setSize(A,L,!1))},this.getSize=function(F){return F.set(A,L)},this.setSize=function(F,oe,ve=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=F,L=oe,t.width=Math.floor(F*k),t.height=Math.floor(oe*k),ve===!0&&(t.style.width=F+"px",t.style.height=oe+"px"),this.setViewport(0,0,F,oe)},this.getDrawingBufferSize=function(F){return F.set(A*k,L*k).floor()},this.setDrawingBufferSize=function(F,oe,ve){A=F,L=oe,k=ve,t.width=Math.floor(F*ve),t.height=Math.floor(oe*ve),this.setViewport(0,0,F,oe)},this.getCurrentViewport=function(F){return F.copy(b)},this.getViewport=function(F){return F.copy(le)},this.setViewport=function(F,oe,ve,_e){F.isVector4?le.set(F.x,F.y,F.z,F.w):le.set(F,oe,ve,_e),J.viewport(b.copy(le).multiplyScalar(k).round())},this.getScissor=function(F){return F.copy(fe)},this.setScissor=function(F,oe,ve,_e){F.isVector4?fe.set(F.x,F.y,F.z,F.w):fe.set(F,oe,ve,_e),J.scissor(S.copy(fe).multiplyScalar(k).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(F){J.setScissorTest(re=F)},this.setOpaqueSort=function(F){B=F},this.setTransparentSort=function(F){Z=F},this.getClearColor=function(F){return F.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(F=!0,oe=!0,ve=!0){let _e=0;if(F){let ae=!1;if(T!==null){const Ne=T.texture.format;ae=Ne===Pc||Ne===Rc||Ne===Cc}if(ae){const Ne=T.texture.type,ze=Ne===yi||Ne===as||Ne===Ar||Ne===ks||Ne===Tc||Ne===Ac,Ge=Ce.getClearColor(),We=Ce.getClearAlpha(),Je=Ge.r,Ze=Ge.g,Xe=Ge.b;ze?(u[0]=Je,u[1]=Ze,u[2]=Xe,u[3]=We,E.clearBufferuiv(E.COLOR,0,u)):(d[0]=Je,d[1]=Ze,d[2]=Xe,d[3]=We,E.clearBufferiv(E.COLOR,0,d))}else _e|=E.COLOR_BUFFER_BIT}oe&&(_e|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ve&&(_e|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",H,!1),pe.dispose(),Ee.dispose(),q.dispose(),C.dispose(),W.dispose(),ge.dispose(),rt.dispose(),se.dispose(),Le.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Pe),Me.removeEventListener("sessionend",Ve),Ue.stop()};function Ae(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const F=ee.autoReset,oe=Re.enabled,ve=Re.autoUpdate,_e=Re.needsUpdate,ae=Re.type;Fe(),ee.autoReset=F,Re.enabled=oe,Re.autoUpdate=ve,Re.needsUpdate=_e,Re.type=ae}function H(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Y(F){const oe=F.target;oe.removeEventListener("dispose",Y),xe(oe)}function xe(F){Se(F),q.remove(F)}function Se(F){const oe=q.get(F).programs;oe!==void 0&&(oe.forEach(function(ve){Le.releaseProgram(ve)}),F.isShaderMaterial&&Le.releaseShaderCache(F))}this.renderBufferDirect=function(F,oe,ve,_e,ae,Ne){oe===null&&(oe=ye);const ze=ae.isMesh&&ae.matrixWorld.determinant()<0,Ge=js(F,oe,ve,_e,ae);J.setMaterial(_e,ze);let We=ve.index,Je=1;if(_e.wireframe===!0){if(We=he.getWireframeAttribute(ve),We===void 0)return;Je=2}const Ze=ve.drawRange,Xe=ve.attributes.position;let vt=Ze.start*Je,At=(Ze.start+Ze.count)*Je;Ne!==null&&(vt=Math.max(vt,Ne.start*Je),At=Math.min(At,(Ne.start+Ne.count)*Je)),We!==null?(vt=Math.max(vt,0),At=Math.min(At,We.count)):Xe!=null&&(vt=Math.max(vt,0),At=Math.min(At,Xe.count));const It=At-vt;if(It<0||It===1/0)return;rt.setup(ae,_e,Ge,ve,We);let dn,dt=Ie;if(We!==null&&(dn=te.get(We),dt=Ye,dt.setIndex(dn)),ae.isMesh)_e.wireframe===!0?(J.setLineWidth(_e.wireframeLinewidth*D()),dt.setMode(E.LINES)):dt.setMode(E.TRIANGLES);else if(ae.isLine){let Ke=_e.linewidth;Ke===void 0&&(Ke=1),J.setLineWidth(Ke*D()),ae.isLineSegments?dt.setMode(E.LINES):ae.isLineLoop?dt.setMode(E.LINE_LOOP):dt.setMode(E.LINE_STRIP)}else ae.isPoints?dt.setMode(E.POINTS):ae.isSprite&&dt.setMode(E.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)dt.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))dt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const Ke=ae._multiDrawStarts,Wt=ae._multiDrawCounts,pt=ae._multiDrawCount,Cn=We?te.get(We).bytesPerElement:1,us=q.get(_e).currentProgram.getUniforms();for(let pn=0;pn<pt;pn++)us.setValue(E,"_gl_DrawID",pn),dt.render(Ke[pn]/Cn,Wt[pn])}else if(ae.isInstancedMesh)dt.renderInstances(vt,It,ae.count);else if(ve.isInstancedBufferGeometry){const Ke=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Wt=Math.min(ve.instanceCount,Ke);dt.renderInstances(vt,It,Wt)}else dt.render(vt,It)};function G(F,oe,ve){F.transparent===!0&&F.side===Yn&&F.forceSinglePass===!1?(F.side=cn,F.needsUpdate=!0,ct(F,oe,ve),F.side=ki,F.needsUpdate=!0,ct(F,oe,ve),F.side=Yn):ct(F,oe,ve)}this.compile=function(F,oe,ve=null){ve===null&&(ve=F),m=Ee.get(ve),m.init(oe),y.push(m),ve.traverseVisible(function(ae){ae.isLight&&ae.layers.test(oe.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),F!==ve&&F.traverseVisible(function(ae){ae.isLight&&ae.layers.test(oe.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),m.setupLights();const _e=new Set;return F.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let ze=0;ze<Ne.length;ze++){const Ge=Ne[ze];G(Ge,ve,ae),_e.add(Ge)}else G(Ne,ve,ae),_e.add(Ne)}),y.pop(),m=null,_e},this.compileAsync=function(F,oe,ve=null){const _e=this.compile(F,oe,ve);return new Promise(ae=>{function Ne(){if(_e.forEach(function(ze){q.get(ze).currentProgram.isReady()&&_e.delete(ze)}),_e.size===0){ae(F);return}setTimeout(Ne,10)}X.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let me=null;function we(F){me&&me(F)}function Pe(){Ue.stop()}function Ve(){Ue.start()}const Ue=new ld;Ue.setAnimationLoop(we),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(F){me=F,Me.setAnimationLoop(F),F===null?Ue.stop():Ue.start()},Me.addEventListener("sessionstart",Pe),Me.addEventListener("sessionend",Ve),this.render=function(F,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(oe),oe=Me.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,oe,T),m=Ee.get(F,y.length),m.init(oe),y.push(m),j.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),de.setFromProjectionMatrix(j),ue=this.localClippingEnabled,ne=be.init(this.clippingPlanes,ue),v=pe.get(F,g.length),v.init(),g.push(v),Me.enabled===!0&&Me.isPresenting===!0){const Ne=_.xr.getDepthSensingMesh();Ne!==null&&nt(Ne,oe,-1/0,_.sortObjects)}nt(F,oe,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(B,Z),N=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,N&&Ce.addToRenderList(v,F),this.info.render.frame++,ne===!0&&be.beginShadows();const ve=m.state.shadowsArray;Re.render(ve,F,oe),ne===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const _e=v.opaque,ae=v.transmissive;if(m.setupLights(),oe.isArrayCamera){const Ne=oe.cameras;if(ae.length>0)for(let ze=0,Ge=Ne.length;ze<Ge;ze++){const We=Ne[ze];et(_e,ae,F,We)}N&&Ce.render(F);for(let ze=0,Ge=Ne.length;ze<Ge;ze++){const We=Ne[ze];je(v,F,We,We.viewport)}}else ae.length>0&&et(_e,ae,F,oe),N&&Ce.render(F),je(v,F,oe);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(_,F,oe),rt.resetDefaultState(),U=-1,P=null,y.pop(),y.length>0?(m=y[y.length-1],ne===!0&&be.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function nt(F,oe,ve,_e){if(F.visible===!1)return;if(F.layers.test(oe.layers)){if(F.isGroup)ve=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(oe);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||de.intersectsSprite(F)){_e&&ce.setFromMatrixPosition(F.matrixWorld).applyMatrix4(j);const ze=ge.update(F),Ge=F.material;Ge.visible&&v.push(F,ze,Ge,ve,ce.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||de.intersectsObject(F))){const ze=ge.update(F),Ge=F.material;if(_e&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ce.copy(F.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ce.copy(ze.boundingSphere.center)),ce.applyMatrix4(F.matrixWorld).applyMatrix4(j)),Array.isArray(Ge)){const We=ze.groups;for(let Je=0,Ze=We.length;Je<Ze;Je++){const Xe=We[Je],vt=Ge[Xe.materialIndex];vt&&vt.visible&&v.push(F,ze,vt,ve,ce.z,Xe)}}else Ge.visible&&v.push(F,ze,Ge,ve,ce.z,null)}}const Ne=F.children;for(let ze=0,Ge=Ne.length;ze<Ge;ze++)nt(Ne[ze],oe,ve,_e)}function je(F,oe,ve,_e){const ae=F.opaque,Ne=F.transmissive,ze=F.transparent;m.setupLightsView(ve),ne===!0&&be.setGlobalState(_.clippingPlanes,ve),_e&&J.viewport(b.copy(_e)),ae.length>0&&Et(ae,oe,ve),Ne.length>0&&Et(Ne,oe,ve),ze.length>0&&Et(ze,oe,ve),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function et(F,oe,ve,_e){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_e.id]===void 0&&(m.state.transmissionRenderTarget[_e.id]=new ls(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Dr:yi,minFilter:is,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const Ne=m.state.transmissionRenderTarget[_e.id],ze=_e.viewport||b;Ne.setSize(ze.z,ze.w);const Ge=_.getRenderTarget();_.setRenderTarget(Ne),_.getClearColor(z),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),N&&Ce.render(ve);const We=_.toneMapping;_.toneMapping=Fi;const Je=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),m.setupLightsView(_e),ne===!0&&be.setGlobalState(_.clippingPlanes,_e),Et(F,ve,_e),R.updateMultisampleRenderTarget(Ne),R.updateRenderTargetMipmap(Ne),X.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Xe=0,vt=oe.length;Xe<vt;Xe++){const At=oe[Xe],It=At.object,dn=At.geometry,dt=At.material,Ke=At.group;if(dt.side===Yn&&It.layers.test(_e.layers)){const Wt=dt.side;dt.side=cn,dt.needsUpdate=!0,_t(It,ve,_e,dn,dt,Ke),dt.side=Wt,dt.needsUpdate=!0,Ze=!0}}Ze===!0&&(R.updateMultisampleRenderTarget(Ne),R.updateRenderTargetMipmap(Ne))}_.setRenderTarget(Ge),_.setClearColor(z,V),Je!==void 0&&(_e.viewport=Je),_.toneMapping=We}function Et(F,oe,ve){const _e=oe.isScene===!0?oe.overrideMaterial:null;for(let ae=0,Ne=F.length;ae<Ne;ae++){const ze=F[ae],Ge=ze.object,We=ze.geometry,Je=_e===null?ze.material:_e,Ze=ze.group;Ge.layers.test(ve.layers)&&_t(Ge,oe,ve,We,Je,Ze)}}function _t(F,oe,ve,_e,ae,Ne){F.onBeforeRender(_,oe,ve,_e,ae,Ne),F.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ae.onBeforeRender(_,oe,ve,_e,F,Ne),ae.transparent===!0&&ae.side===Yn&&ae.forceSinglePass===!1?(ae.side=cn,ae.needsUpdate=!0,_.renderBufferDirect(ve,oe,_e,ae,F,Ne),ae.side=ki,ae.needsUpdate=!0,_.renderBufferDirect(ve,oe,_e,ae,F,Ne),ae.side=Yn):_.renderBufferDirect(ve,oe,_e,ae,F,Ne),F.onAfterRender(_,oe,ve,_e,ae,Ne)}function ct(F,oe,ve){oe.isScene!==!0&&(oe=ye);const _e=q.get(F),ae=m.state.lights,Ne=m.state.shadowsArray,ze=ae.state.version,Ge=Le.getParameters(F,ae.state,Ne,oe,ve),We=Le.getProgramCacheKey(Ge);let Je=_e.programs;_e.environment=F.isMeshStandardMaterial?oe.environment:null,_e.fog=oe.fog,_e.envMap=(F.isMeshStandardMaterial?W:C).get(F.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&F.envMap===null?oe.environmentRotation:F.envMapRotation,Je===void 0&&(F.addEventListener("dispose",Y),Je=new Map,_e.programs=Je);let Ze=Je.get(We);if(Ze!==void 0){if(_e.currentProgram===Ze&&_e.lightsStateVersion===ze)return si(F,Ge),Ze}else Ge.uniforms=Le.getUniforms(F),F.onBeforeCompile(Ge,_),Ze=Le.acquireProgram(Ge,We),Je.set(We,Ze),_e.uniforms=Ge.uniforms;const Xe=_e.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Xe.clippingPlanes=be.uniform),si(F,Ge),_e.needsLights=ta(F),_e.lightsStateVersion=ze,_e.needsLights&&(Xe.ambientLightColor.value=ae.state.ambient,Xe.lightProbe.value=ae.state.probe,Xe.directionalLights.value=ae.state.directional,Xe.directionalLightShadows.value=ae.state.directionalShadow,Xe.spotLights.value=ae.state.spot,Xe.spotLightShadows.value=ae.state.spotShadow,Xe.rectAreaLights.value=ae.state.rectArea,Xe.ltc_1.value=ae.state.rectAreaLTC1,Xe.ltc_2.value=ae.state.rectAreaLTC2,Xe.pointLights.value=ae.state.point,Xe.pointLightShadows.value=ae.state.pointShadow,Xe.hemisphereLights.value=ae.state.hemi,Xe.directionalShadowMap.value=ae.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Xe.spotShadowMap.value=ae.state.spotShadowMap,Xe.spotLightMatrix.value=ae.state.spotLightMatrix,Xe.spotLightMap.value=ae.state.spotLightMap,Xe.pointShadowMap.value=ae.state.pointShadowMap,Xe.pointShadowMatrix.value=ae.state.pointShadowMatrix),_e.currentProgram=Ze,_e.uniformsList=null,Ze}function Mt(F){if(F.uniformsList===null){const oe=F.currentProgram.getUniforms();F.uniformsList=bo.seqWithValue(oe.seq,F.uniforms)}return F.uniformsList}function si(F,oe){const ve=q.get(F);ve.outputColorSpace=oe.outputColorSpace,ve.batching=oe.batching,ve.batchingColor=oe.batchingColor,ve.instancing=oe.instancing,ve.instancingColor=oe.instancingColor,ve.instancingMorph=oe.instancingMorph,ve.skinning=oe.skinning,ve.morphTargets=oe.morphTargets,ve.morphNormals=oe.morphNormals,ve.morphColors=oe.morphColors,ve.morphTargetsCount=oe.morphTargetsCount,ve.numClippingPlanes=oe.numClippingPlanes,ve.numIntersection=oe.numClipIntersection,ve.vertexAlphas=oe.vertexAlphas,ve.vertexTangents=oe.vertexTangents,ve.toneMapping=oe.toneMapping}function js(F,oe,ve,_e,ae){oe.isScene!==!0&&(oe=ye),R.resetTextureUnits();const Ne=oe.fog,ze=_e.isMeshStandardMaterial?oe.environment:null,Ge=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vi,We=(_e.isMeshStandardMaterial?W:C).get(_e.envMap||ze),Je=_e.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,Ze=!!ve.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Xe=!!ve.morphAttributes.position,vt=!!ve.morphAttributes.normal,At=!!ve.morphAttributes.color;let It=Fi;_e.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(It=_.toneMapping);const dn=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,dt=dn!==void 0?dn.length:0,Ke=q.get(_e),Wt=m.state.lights;if(ne===!0&&(ue===!0||F!==P)){const bn=F===P&&_e.id===U;be.setState(_e,F,bn)}let pt=!1;_e.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Wt.state.version||Ke.outputColorSpace!==Ge||ae.isBatchedMesh&&Ke.batching===!1||!ae.isBatchedMesh&&Ke.batching===!0||ae.isBatchedMesh&&Ke.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ke.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ke.instancing===!1||!ae.isInstancedMesh&&Ke.instancing===!0||ae.isSkinnedMesh&&Ke.skinning===!1||!ae.isSkinnedMesh&&Ke.skinning===!0||ae.isInstancedMesh&&Ke.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ke.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ke.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ke.instancingMorph===!1&&ae.morphTexture!==null||Ke.envMap!==We||_e.fog===!0&&Ke.fog!==Ne||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==be.numPlanes||Ke.numIntersection!==be.numIntersection)||Ke.vertexAlphas!==Je||Ke.vertexTangents!==Ze||Ke.morphTargets!==Xe||Ke.morphNormals!==vt||Ke.morphColors!==At||Ke.toneMapping!==It||Ke.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,Ke.__version=_e.version);let Cn=Ke.currentProgram;pt===!0&&(Cn=ct(_e,oe,ae));let us=!1,pn=!1,na=!1;const Lt=Cn.getUniforms(),bi=Ke.uniforms;if(J.useProgram(Cn.program)&&(us=!0,pn=!0,na=!0),_e.id!==U&&(U=_e.id,pn=!0),us||P!==F){K.reverseDepthBuffer?(O.copy(F.projectionMatrix),qg(O),Jg(O),Lt.setValue(E,"projectionMatrix",O)):Lt.setValue(E,"projectionMatrix",F.projectionMatrix),Lt.setValue(E,"viewMatrix",F.matrixWorldInverse);const bn=Lt.map.cameraPosition;bn!==void 0&&bn.setValue(E,ie.setFromMatrixPosition(F.matrixWorld)),K.logarithmicDepthBuffer&&Lt.setValue(E,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Lt.setValue(E,"isOrthographic",F.isOrthographicCamera===!0),P!==F&&(P=F,pn=!0,na=!0)}if(ae.isSkinnedMesh){Lt.setOptional(E,ae,"bindMatrix"),Lt.setOptional(E,ae,"bindMatrixInverse");const bn=ae.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Lt.setValue(E,"boneTexture",bn.boneTexture,R))}ae.isBatchedMesh&&(Lt.setOptional(E,ae,"batchingTexture"),Lt.setValue(E,"batchingTexture",ae._matricesTexture,R),Lt.setOptional(E,ae,"batchingIdTexture"),Lt.setValue(E,"batchingIdTexture",ae._indirectTexture,R),Lt.setOptional(E,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Lt.setValue(E,"batchingColorTexture",ae._colorsTexture,R));const ia=ve.morphAttributes;if((ia.position!==void 0||ia.normal!==void 0||ia.color!==void 0)&&ke.update(ae,ve,Cn),(pn||Ke.receiveShadow!==ae.receiveShadow)&&(Ke.receiveShadow=ae.receiveShadow,Lt.setValue(E,"receiveShadow",ae.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(bi.envMap.value=We,bi.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&oe.environment!==null&&(bi.envMapIntensity.value=oe.environmentIntensity),pn&&(Lt.setValue(E,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&ri(bi,na),Ne&&_e.fog===!0&&Te.refreshFogUniforms(bi,Ne),Te.refreshMaterialUniforms(bi,_e,k,L,m.state.transmissionRenderTarget[F.id]),bo.upload(E,Mt(Ke),bi,R)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(bo.upload(E,Mt(Ke),bi,R),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Lt.setValue(E,"center",ae.center),Lt.setValue(E,"modelViewMatrix",ae.modelViewMatrix),Lt.setValue(E,"normalMatrix",ae.normalMatrix),Lt.setValue(E,"modelMatrix",ae.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){const bn=_e.uniformsGroups;for(let sa=0,Td=bn.length;sa<Td;sa++){const jc=bn[sa];se.update(jc,Cn),se.bind(jc,Cn)}}return Cn}function ri(F,oe){F.ambientLightColor.needsUpdate=oe,F.lightProbe.needsUpdate=oe,F.directionalLights.needsUpdate=oe,F.directionalLightShadows.needsUpdate=oe,F.pointLights.needsUpdate=oe,F.pointLightShadows.needsUpdate=oe,F.spotLights.needsUpdate=oe,F.spotLightShadows.needsUpdate=oe,F.rectAreaLights.needsUpdate=oe,F.hemisphereLights.needsUpdate=oe}function ta(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,oe,ve){q.get(F.texture).__webglTexture=oe,q.get(F.depthTexture).__webglTexture=ve;const _e=q.get(F);_e.__hasExternalTextures=!0,_e.__autoAllocateDepthBuffer=ve===void 0,_e.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,oe){const ve=q.get(F);ve.__webglFramebuffer=oe,ve.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(F,oe=0,ve=0){T=F,w=oe,M=ve;let _e=!0,ae=null,Ne=!1,ze=!1;if(F){const We=q.get(F);if(We.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(E.FRAMEBUFFER,null),_e=!1;else if(We.__webglFramebuffer===void 0)R.setupRenderTarget(F);else if(We.__hasExternalTextures)R.rebindTextures(F,q.get(F.texture).__webglTexture,q.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const Xe=F.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&q.has(Xe)&&(F.width!==Xe.image.width||F.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(F)}}const Je=F.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ze=!0);const Ze=q.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Ze[oe])?ae=Ze[oe][ve]:ae=Ze[oe],Ne=!0):F.samples>0&&R.useMultisampledRTT(F)===!1?ae=q.get(F).__webglMultisampledFramebuffer:Array.isArray(Ze)?ae=Ze[ve]:ae=Ze,b.copy(F.viewport),S.copy(F.scissor),I=F.scissorTest}else b.copy(le).multiplyScalar(k).floor(),S.copy(fe).multiplyScalar(k).floor(),I=re;if(J.bindFramebuffer(E.FRAMEBUFFER,ae)&&_e&&J.drawBuffers(F,ae),J.viewport(b),J.scissor(S),J.setScissorTest(I),Ne){const We=q.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+oe,We.__webglTexture,ve)}else if(ze){const We=q.get(F.texture),Je=oe||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,We.__webglTexture,ve||0,Je)}U=-1},this.readRenderTargetPixels=function(F,oe,ve,_e,ae,Ne,ze){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=q.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge){J.bindFramebuffer(E.FRAMEBUFFER,Ge);try{const We=F.texture,Je=We.format,Ze=We.type;if(!K.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=F.width-_e&&ve>=0&&ve<=F.height-ae&&E.readPixels(oe,ve,_e,ae,$e.convert(Je),$e.convert(Ze),Ne)}finally{const We=T!==null?q.get(T).__webglFramebuffer:null;J.bindFramebuffer(E.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(F,oe,ve,_e,ae,Ne,ze){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=q.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge){const We=F.texture,Je=We.format,Ze=We.type;if(!K.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(oe>=0&&oe<=F.width-_e&&ve>=0&&ve<=F.height-ae){J.bindFramebuffer(E.FRAMEBUFFER,Ge);const Xe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Xe),E.bufferData(E.PIXEL_PACK_BUFFER,Ne.byteLength,E.STREAM_READ),E.readPixels(oe,ve,_e,ae,$e.convert(Je),$e.convert(Ze),0);const vt=T!==null?q.get(T).__webglFramebuffer:null;J.bindFramebuffer(E.FRAMEBUFFER,vt);const At=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Yg(E,At,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Xe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ne),E.deleteBuffer(Xe),E.deleteSync(At),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,oe=null,ve=0){F.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),oe=arguments[0]||null,F=arguments[1]);const _e=Math.pow(2,-ve),ae=Math.floor(F.image.width*_e),Ne=Math.floor(F.image.height*_e),ze=oe!==null?oe.x:0,Ge=oe!==null?oe.y:0;R.setTexture2D(F,0),E.copyTexSubImage2D(E.TEXTURE_2D,ve,0,0,ze,Ge,ae,Ne),J.unbindTexture()},this.copyTextureToTexture=function(F,oe,ve=null,_e=null,ae=0){F.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),_e=arguments[0]||null,F=arguments[1],oe=arguments[2],ae=arguments[3]||0,ve=null);let Ne,ze,Ge,We,Je,Ze;ve!==null?(Ne=ve.max.x-ve.min.x,ze=ve.max.y-ve.min.y,Ge=ve.min.x,We=ve.min.y):(Ne=F.image.width,ze=F.image.height,Ge=0,We=0),_e!==null?(Je=_e.x,Ze=_e.y):(Je=0,Ze=0);const Xe=$e.convert(oe.format),vt=$e.convert(oe.type);R.setTexture2D(oe,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,oe.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,oe.unpackAlignment);const At=E.getParameter(E.UNPACK_ROW_LENGTH),It=E.getParameter(E.UNPACK_IMAGE_HEIGHT),dn=E.getParameter(E.UNPACK_SKIP_PIXELS),dt=E.getParameter(E.UNPACK_SKIP_ROWS),Ke=E.getParameter(E.UNPACK_SKIP_IMAGES),Wt=F.isCompressedTexture?F.mipmaps[ae]:F.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,Wt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Wt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ge),E.pixelStorei(E.UNPACK_SKIP_ROWS,We),F.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ae,Je,Ze,Ne,ze,Xe,vt,Wt.data):F.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ae,Je,Ze,Wt.width,Wt.height,Xe,Wt.data):E.texSubImage2D(E.TEXTURE_2D,ae,Je,Ze,Ne,ze,Xe,vt,Wt),E.pixelStorei(E.UNPACK_ROW_LENGTH,At),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,It),E.pixelStorei(E.UNPACK_SKIP_PIXELS,dn),E.pixelStorei(E.UNPACK_SKIP_ROWS,dt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ke),ae===0&&oe.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),J.unbindTexture()},this.copyTextureToTexture3D=function(F,oe,ve=null,_e=null,ae=0){F.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ve=arguments[0]||null,_e=arguments[1]||null,F=arguments[2],oe=arguments[3],ae=arguments[4]||0);let Ne,ze,Ge,We,Je,Ze,Xe,vt,At;const It=F.isCompressedTexture?F.mipmaps[ae]:F.image;ve!==null?(Ne=ve.max.x-ve.min.x,ze=ve.max.y-ve.min.y,Ge=ve.max.z-ve.min.z,We=ve.min.x,Je=ve.min.y,Ze=ve.min.z):(Ne=It.width,ze=It.height,Ge=It.depth,We=0,Je=0,Ze=0),_e!==null?(Xe=_e.x,vt=_e.y,At=_e.z):(Xe=0,vt=0,At=0);const dn=$e.convert(oe.format),dt=$e.convert(oe.type);let Ke;if(oe.isData3DTexture)R.setTexture3D(oe,0),Ke=E.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)R.setTexture2DArray(oe,0),Ke=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,oe.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,oe.unpackAlignment);const Wt=E.getParameter(E.UNPACK_ROW_LENGTH),pt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Cn=E.getParameter(E.UNPACK_SKIP_PIXELS),us=E.getParameter(E.UNPACK_SKIP_ROWS),pn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,It.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,It.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,We),E.pixelStorei(E.UNPACK_SKIP_ROWS,Je),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ze),F.isDataTexture||F.isData3DTexture?E.texSubImage3D(Ke,ae,Xe,vt,At,Ne,ze,Ge,dn,dt,It.data):oe.isCompressedArrayTexture?E.compressedTexSubImage3D(Ke,ae,Xe,vt,At,Ne,ze,Ge,dn,It.data):E.texSubImage3D(Ke,ae,Xe,vt,At,Ne,ze,Ge,dn,dt,It),E.pixelStorei(E.UNPACK_ROW_LENGTH,Wt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Cn),E.pixelStorei(E.UNPACK_SKIP_ROWS,us),E.pixelStorei(E.UNPACK_SKIP_IMAGES,pn),ae===0&&oe.generateMipmaps&&E.generateMipmap(Ke),J.unbindTexture()},this.initRenderTarget=function(F){q.get(F).__webglFramebuffer===void 0&&R.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?R.setTextureCube(F,0):F.isData3DTexture?R.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?R.setTexture2DArray(F,0):R.setTexture2D(F,0),J.unbindTexture()},this.resetState=function(){w=0,M=0,T=null,J.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ic?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===Zo?"display-p3":"srgb"}}class Oc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new Oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gd extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lb extends un{constructor(e,t,i,s,l,f,o,a,c){super(e,t,i,s,l,f,o,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),l=0;t.push(0);for(let f=1;f<=e;f++)i=this.getPoint(f/e),l+=i.distanceTo(s),t.push(l),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const l=i.length;let f;t?f=t:f=e*i[l-1];let o=0,a=l-1,c;for(;o<=a;)if(s=Math.floor(o+(a-o)/2),c=i[s]-f,c<0)o=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,i[s]===f)return s/(l-1);const p=i[s],h=i[s+1]-p,u=(f-p)/h;return(s+u)/(l-1)}getTangent(e,t){let s=e-1e-4,l=e+1e-4;s<0&&(s=0),l>1&&(l=1);const f=this.getPoint(s),o=this.getPoint(l),a=t||(f.isVector2?new He:new Q);return a.copy(o).sub(f).normalize(),a}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new Q,s=[],l=[],f=[],o=new Q,a=new Pt;for(let u=0;u<=e;u++){const d=u/e;s[u]=this.getTangentAt(d,new Q)}l[0]=new Q,f[0]=new Q;let c=Number.MAX_VALUE;const p=Math.abs(s[0].x),r=Math.abs(s[0].y),h=Math.abs(s[0].z);p<=c&&(c=p,i.set(1,0,0)),r<=c&&(c=r,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),l[0].crossVectors(s[0],o),f[0].crossVectors(s[0],l[0]);for(let u=1;u<=e;u++){if(l[u]=l[u-1].clone(),f[u]=f[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const d=Math.acos(Gt(s[u-1].dot(s[u]),-1,1));l[u].applyMatrix4(a.makeRotationAxis(o,d))}f[u].crossVectors(s[u],l[u])}if(t===!0){let u=Math.acos(Gt(l[0].dot(l[e]),-1,1));u/=e,s[0].dot(o.crossVectors(l[0],l[e]))>0&&(u=-u);for(let d=1;d<=e;d++)l[d].applyMatrix4(a.makeRotationAxis(s[d],u*d)),f[d].crossVectors(s[d],l[d])}return{tangents:s,normals:l,binormals:f}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Fc extends ii{constructor(e=0,t=0,i=1,s=1,l=0,f=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=l,this.aEndAngle=f,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new He){const i=t,s=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const f=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=s;for(;l>s;)l-=s;l<Number.EPSILON&&(f?l=0:l=s),this.aClockwise===!0&&!f&&(l===s?l=-s:l=l-s);const o=this.aStartAngle+e*l;let a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const p=Math.cos(this.aRotation),r=Math.sin(this.aRotation),h=a-this.aX,u=c-this.aY;a=h*p-u*r+this.aX,c=h*r+u*p+this.aY}return i.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cb extends Fc{constructor(e,t,i,s,l,f){super(e,t,i,i,s,l,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let n=0,e=0,t=0,i=0;function s(l,f,o,a){n=l,e=o,t=-3*l+3*f-2*o-a,i=2*l-2*f+o+a}return{initCatmullRom:function(l,f,o,a,c){s(f,o,c*(o-l),c*(a-f))},initNonuniformCatmullRom:function(l,f,o,a,c,p,r){let h=(f-l)/c-(o-l)/(c+p)+(o-f)/p,u=(o-f)/p-(a-f)/(p+r)+(a-o)/r;h*=p,u*=p,s(f,o,h,u)},calc:function(l){const f=l*l,o=f*l;return n+e*l+t*f+i*o}}}const co=new Q,qa=new Bc,Ja=new Bc,Za=new Bc;class Cr extends ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Q){const i=t,s=this.points,l=s.length,f=(l-(this.closed?0:1))*e;let o=Math.floor(f),a=f-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/l)+1)*l:a===0&&o===l-1&&(o=l-2,a=1);let c,p;this.closed||o>0?c=s[(o-1)%l]:(co.subVectors(s[0],s[1]).add(s[0]),c=co);const r=s[o%l],h=s[(o+1)%l];if(this.closed||o+2<l?p=s[(o+2)%l]:(co.subVectors(s[l-1],s[l-2]).add(s[l-1]),p=co),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let d=Math.pow(c.distanceToSquared(r),u),v=Math.pow(r.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(p),u);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),qa.initNonuniformCatmullRom(c.x,r.x,h.x,p.x,d,v,m),Ja.initNonuniformCatmullRom(c.y,r.y,h.y,p.y,d,v,m),Za.initNonuniformCatmullRom(c.z,r.z,h.z,p.z,d,v,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(c.x,r.x,h.x,p.x,this.tension),Ja.initCatmullRom(c.y,r.y,h.y,p.y,this.tension),Za.initCatmullRom(c.z,r.z,h.z,p.z,this.tension));return i.set(qa.calc(a),Ja.calc(a),Za.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gf(n,e,t,i,s){const l=(i-e)*.5,f=(s-t)*.5,o=n*n,a=n*o;return(2*t-2*i+l+f)*a+(-3*t+3*i-2*l-f)*o+l*n+t}function ub(n,e){const t=1-n;return t*t*e}function fb(n,e){return 2*(1-n)*n*e}function hb(n,e){return n*n*e}function vr(n,e,t,i){return ub(n,e)+fb(n,t)+hb(n,i)}function db(n,e){const t=1-n;return t*t*t*e}function pb(n,e){const t=1-n;return 3*t*t*n*e}function mb(n,e){return 3*(1-n)*n*n*e}function gb(n,e){return n*n*n*e}function _r(n,e,t,i,s){return db(n,e)+pb(n,t)+mb(n,i)+gb(n,s)}class vd extends ii{constructor(e=new He,t=new He,i=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new He){const i=t,s=this.v0,l=this.v1,f=this.v2,o=this.v3;return i.set(_r(e,s.x,l.x,f.x,o.x),_r(e,s.y,l.y,f.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vb extends ii{constructor(e=new Q,t=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Q){const i=t,s=this.v0,l=this.v1,f=this.v2,o=this.v3;return i.set(_r(e,s.x,l.x,f.x,o.x),_r(e,s.y,l.y,f.y,o.y),_r(e,s.z,l.z,f.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _d extends ii{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _b extends ii{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yd extends ii{constructor(e=new He,t=new He,i=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new He){const i=t,s=this.v0,l=this.v1,f=this.v2;return i.set(vr(e,s.x,l.x,f.x),vr(e,s.y,l.y,f.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xd extends ii{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){const i=t,s=this.v0,l=this.v1,f=this.v2;return i.set(vr(e,s.x,l.x,f.x),vr(e,s.y,l.y,f.y),vr(e,s.z,l.z,f.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){const i=t,s=this.points,l=(s.length-1)*e,f=Math.floor(l),o=l-f,a=s[f===0?f:f-1],c=s[f],p=s[f>s.length-2?s.length-1:f+1],r=s[f>s.length-3?s.length-1:f+2];return i.set(gf(o,a.x,c.x,p.x,r.x),gf(o,a.y,c.y,p.y,r.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new He().fromArray(s))}return this}}var sc=Object.freeze({__proto__:null,ArcCurve:cb,CatmullRomCurve3:Cr,CubicBezierCurve:vd,CubicBezierCurve3:vb,EllipseCurve:Fc,LineCurve:_d,LineCurve3:_b,QuadraticBezierCurve:yd,QuadraticBezierCurve3:xd,SplineCurve:bd});class yb extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let l=0;for(;l<s.length;){if(s[l]>=i){const f=s[l]-i,o=this.curves[l],a=o.getLength(),c=a===0?0:1-f/a;return o.getPointAt(c,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,l=this.curves;s<l.length;s++){const f=l[s],o=f.isEllipseCurve?e*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?e*f.points.length:e,a=f.getPoints(o);for(let c=0;c<a.length;c++){const p=a[c];i&&i.equals(p)||(t.push(p),i=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new sc[s.type]().fromJSON(s))}return this}}class xb extends yb{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new _d(this.currentPoint.clone(),new He(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const l=new yd(this.currentPoint.clone(),new He(e,t),new He(i,s));return this.curves.push(l),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,l,f){const o=new vd(this.currentPoint.clone(),new He(e,t),new He(i,s),new He(l,f));return this.curves.push(o),this.currentPoint.set(l,f),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new bd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,l,f){const o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,i,s,l,f),this}absarc(e,t,i,s,l,f){return this.absellipse(e,t,i,i,s,l,f),this}ellipse(e,t,i,s,l,f,o,a){const c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,i,s,l,f,o,a),this}absellipse(e,t,i,s,l,f,o,a){const c=new Fc(e,t,i,s,l,f,o,a);if(this.curves.length>0){const r=c.getPoint(0);r.equals(this.currentPoint)||this.lineTo(r.x,r.y)}this.curves.push(c);const p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class kc extends fn{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);const l=[],f=[],o=[],a=[],c=[],p=1/t,r=new Q,h=new He,u=new Q,d=new Q,v=new Q;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,u.x=g*1,u.y=-m,u.z=g*0,v.copy(u),u.normalize(),a.push(u.x,u.y,u.z);break;case e.length-1:a.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,u.x=g*1,u.y=-m,u.z=g*0,d.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),a.push(u.x,u.y,u.z),v.copy(d)}for(let y=0;y<=t;y++){const _=i+y*p*s,x=Math.sin(_),w=Math.cos(_);for(let M=0;M<=e.length-1;M++){r.x=e[M].x*x,r.y=e[M].y,r.z=e[M].x*w,f.push(r.x,r.y,r.z),h.x=y/t,h.y=M/(e.length-1),o.push(h.x,h.y);const T=a[3*M+0]*x,U=a[3*M+1],P=a[3*M+0]*w;c.push(T,U,P)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,w=x,M=x+e.length,T=x+e.length+1,U=x+1;l.push(w,M,U),l.push(T,U,M)}this.setIndex(l),this.setAttribute("position",new xt(f,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.points,e.segments,e.phiStart,e.phiLength)}}class zc extends kc{constructor(e=1,t=1,i=4,s=8){const l=new xb;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new zc(e.radius,e.length,e.capSegments,e.radialSegments)}}class vn extends fn{constructor(e=1,t=1,i=1,s=32,l=1,f=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:l,openEnded:f,thetaStart:o,thetaLength:a};const c=this;s=Math.floor(s),l=Math.floor(l);const p=[],r=[],h=[],u=[];let d=0;const v=[],m=i/2;let g=0;y(),f===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(p),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function y(){const x=new Q,w=new Q;let M=0;const T=(t-e)/i;for(let U=0;U<=l;U++){const P=[],b=U/l,S=b*(t-e)+e;for(let I=0;I<=s;I++){const z=I/s,V=z*a+o,A=Math.sin(V),L=Math.cos(V);w.x=S*A,w.y=-b*i+m,w.z=S*L,r.push(w.x,w.y,w.z),x.set(A,T,L).normalize(),h.push(x.x,x.y,x.z),u.push(z,1-b),P.push(d++)}v.push(P)}for(let U=0;U<s;U++)for(let P=0;P<l;P++){const b=v[P][U],S=v[P+1][U],I=v[P+1][U+1],z=v[P][U+1];e>0&&(p.push(b,S,z),M+=3),t>0&&(p.push(S,I,z),M+=3)}c.addGroup(g,M,0),g+=M}function _(x){const w=d,M=new He,T=new Q;let U=0;const P=x===!0?e:t,b=x===!0?1:-1;for(let I=1;I<=s;I++)r.push(0,m*b,0),h.push(0,b,0),u.push(.5,.5),d++;const S=d;for(let I=0;I<=s;I++){const V=I/s*a+o,A=Math.cos(V),L=Math.sin(V);T.x=P*L,T.y=m*b,T.z=P*A,r.push(T.x,T.y,T.z),h.push(0,b,0),M.x=A*.5+.5,M.y=L*.5*b+.5,u.push(M.x,M.y),d++}for(let I=0;I<s;I++){const z=w+I,V=S+I;x===!0?p.push(V,V+1,z):p.push(V+1,V,z),U+=3}c.addGroup(g,U,x===!0?1:2),g+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends fn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const l=[],f=[];o(s),c(i),p(),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(l.slice(),3)),this.setAttribute("uv",new xt(f,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new Q,x=new Q,w=new Q;for(let M=0;M<t.length;M+=3)u(t[M+0],_),u(t[M+1],x),u(t[M+2],w),a(_,x,w,y)}function a(y,_,x,w){const M=w+1,T=[];for(let U=0;U<=M;U++){T[U]=[];const P=y.clone().lerp(x,U/M),b=_.clone().lerp(x,U/M),S=M-U;for(let I=0;I<=S;I++)I===0&&U===M?T[U][I]=P:T[U][I]=P.clone().lerp(b,I/S)}for(let U=0;U<M;U++)for(let P=0;P<2*(M-U)-1;P++){const b=Math.floor(P/2);P%2===0?(h(T[U][b+1]),h(T[U+1][b]),h(T[U][b])):(h(T[U][b+1]),h(T[U+1][b+1]),h(T[U+1][b]))}}function c(y){const _=new Q;for(let x=0;x<l.length;x+=3)_.x=l[x+0],_.y=l[x+1],_.z=l[x+2],_.normalize().multiplyScalar(y),l[x+0]=_.x,l[x+1]=_.y,l[x+2]=_.z}function p(){const y=new Q;for(let _=0;_<l.length;_+=3){y.x=l[_+0],y.y=l[_+1],y.z=l[_+2];const x=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;f.push(x,1-w)}d(),r()}function r(){for(let y=0;y<f.length;y+=6){const _=f[y+0],x=f[y+2],w=f[y+4],M=Math.max(_,x,w),T=Math.min(_,x,w);M>.9&&T<.1&&(_<.2&&(f[y+0]+=1),x<.2&&(f[y+2]+=1),w<.2&&(f[y+4]+=1))}}function h(y){l.push(y.x,y.y,y.z)}function u(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function d(){const y=new Q,_=new Q,x=new Q,w=new Q,M=new He,T=new He,U=new He;for(let P=0,b=0;P<l.length;P+=9,b+=6){y.set(l[P+0],l[P+1],l[P+2]),_.set(l[P+3],l[P+4],l[P+5]),x.set(l[P+6],l[P+7],l[P+8]),M.set(f[b+0],f[b+1]),T.set(f[b+2],f[b+3]),U.set(f[b+4],f[b+5]),w.copy(y).add(_).add(x).divideScalar(3);const S=m(w);v(M,b+0,y,S),v(T,b+2,_,S),v(U,b+4,x,S)}}function v(y,_,x,w){w<0&&y.x===1&&(f[_]=y.x-1),x.x===0&&x.z===0&&(f[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.vertices,e.indices,e.radius,e.details)}}class Hc extends Vc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],f=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,f,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hc(e.radius,e.detail)}}class Ns extends fn{constructor(e=1,t=32,i=16,s=0,l=Math.PI*2,f=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:l,thetaStart:f,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const a=Math.min(f+o,Math.PI);let c=0;const p=[],r=new Q,h=new Q,u=[],d=[],v=[],m=[];for(let g=0;g<=i;g++){const y=[],_=g/i;let x=0;g===0&&f===0?x=.5/t:g===i&&a===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const M=w/t;r.x=-e*Math.cos(s+M*l)*Math.sin(f+_*o),r.y=e*Math.cos(f+_*o),r.z=e*Math.sin(s+M*l)*Math.sin(f+_*o),d.push(r.x,r.y,r.z),h.copy(r).normalize(),v.push(h.x,h.y,h.z),m.push(M+x,1-_),y.push(c++)}p.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){const _=p[g][y+1],x=p[g][y],w=p[g+1][y],M=p[g+1][y+1];(g!==0||f>0)&&u.push(_,x,M),(g!==i-1||a<Math.PI)&&u.push(x,w,M)}this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bo extends fn{constructor(e=1,t=.4,i=12,s=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:l},i=Math.floor(i),s=Math.floor(s);const f=[],o=[],a=[],c=[],p=new Q,r=new Q,h=new Q;for(let u=0;u<=i;u++)for(let d=0;d<=s;d++){const v=d/s*l,m=u/i*Math.PI*2;r.x=(e+t*Math.cos(m))*Math.cos(v),r.y=(e+t*Math.cos(m))*Math.sin(v),r.z=t*Math.sin(m),o.push(r.x,r.y,r.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),h.subVectors(r,p).normalize(),a.push(h.x,h.y,h.z),c.push(d/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let d=1;d<=s;d++){const v=(s+1)*u+d-1,m=(s+1)*(u-1)+d-1,g=(s+1)*(u-1)+d,y=(s+1)*u+d;f.push(v,m,y),f.push(m,g,y)}this.setIndex(f),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Hs extends fn{constructor(e=new xd(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,i=1,s=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:l};const f=e.computeFrenetFrames(t,l);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;const o=new Q,a=new Q,c=new He;let p=new Q;const r=[],h=[],u=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function v(){for(let _=0;_<t;_++)m(_);m(l===!1?t:0),y(),g()}function m(_){p=e.getPointAt(_/t,p);const x=f.normals[_],w=f.binormals[_];for(let M=0;M<=s;M++){const T=M/s*Math.PI*2,U=Math.sin(T),P=-Math.cos(T);a.x=P*x.x+U*w.x,a.y=P*x.y+U*w.y,a.z=P*x.z+U*w.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=p.x+i*a.x,o.y=p.y+i*a.y,o.z=p.z+i*a.z,r.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){const w=(s+1)*(_-1)+(x-1),M=(s+1)*_+(x-1),T=(s+1)*_+x,U=(s+1)*(_-1)+x;d.push(w,M,U),d.push(M,T,U)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Hs(new sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class yn extends Or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Md extends yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gc extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bb extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qa=new Pt,vf=new Q,_f=new Q;class Sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),Qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yf=new Pt,nr=new Q,el=new Q;class Mb extends Sd{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,l=e.distance||i.far;l!==i.far&&(i.far=l,i.updateProjectionMatrix()),nr.setFromMatrixPosition(e.matrixWorld),i.position.copy(nr),el.copy(i.position),el.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(el),i.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf)}}class Sb extends Gc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Eb extends Sd{constructor(){super(new cd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wb extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Eb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ec);class Tb extends gd{constructor(){super();const e=new Ht;e.deleteAttribute("uv");const t=new yn({side:cn}),i=new yn,s=new Sb(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const l=new Tt(e,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);const f=new Tt(e,i);f.position.set(-10.906,2.009,1.846),f.rotation.set(0,-.195,0),f.scale.set(2.328,7.905,4.651),this.add(f);const o=new Tt(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const a=new Tt(e,i);a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),this.add(a);const c=new Tt(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const p=new Tt(e,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);const r=new Tt(e,i);r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),this.add(r);const h=new Tt(e,As(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Tt(e,As(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const d=new Tt(e,As(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const v=new Tt(e,As(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Tt(e,As(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new Tt(e,As(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function As(n){const e=new Lc;return e.color.setScalar(n),e}function Wc(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function Vt(n,e,t=0,i=1,s=1){const l=document.createElement("canvas");l.width=l.height=256;const f=l.getContext("2d"),o=f.createImageData(256,256),a=Wc(n),c=[n>>16,n>>8&255,n&255];for(let r=0;r<256;r++)for(let h=0;h<256;h++){const u=Math.sin(h/9+Math.sin(r/(12*s))*1.4)*4+Math.sin(h/2.8+r/(23*s))*2,d=(a()-.5)*33+u,v=(r*256+h)*4;for(let m=0;m<3;m++)o.data[v+m]=c[m]+d*i;o.data[v+3]=255}f.putImageData(o,0,0);const p=new lb(l);return p.colorSpace=Nn,p.wrapS=p.wrapT=Do,p.anisotropy=8,new yn({map:p,bumpMap:p,bumpScale:.045*i,roughness:e,metalness:t})}function lt(n,e,t,i=0,s=0,l=0,f=!0){const o=new Tt(e,t);return o.position.set(i,s,l),o.castShadow=f,o.receiveShadow=!0,n.add(o),o}const rc=new yn({color:1513240,roughness:.76}),os=new yn({color:11449789,roughness:.3,metalness:.85});function Ab(n){const e={value:0},t=new Set,i=new Set,s=new md({depthPacking:Yh});n.updateMatrixWorld(!0),n.traverse(l=>{l instanceof Tt&&(i.add(l.geometry),l.geometry=l.geometry.clone().applyMatrix4(l.matrixWorld),l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.set(1,1,1),l.customDepthMaterial=s,t.add(l.material))});for(const l of i)l.dispose();t.add(s);for(const l of t)l.onBeforeCompile=f=>{f.uniforms.foodBend=e,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float foodBend;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          objectNormal.x -= 2.0 * foodBend * position.x * objectNormal.z;
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.z += foodBend * (position.x * position.x - 0.36);
        `)};return e}function xf(n){const e=new Sn,t=new Sn,i=new Sn;t.add(i);const s=Vt(12679736,.76,0,1.45),l=Vt(15975039,.93,0,1.6),f=Vt(12077603,.34,0,.56),o=Vt(6828061,.64,0,.95),a=new Md({color:n===0?16759833:13708577,roughness:.31,clearcoat:.55}),c=(m,g,y,_,x,w=1)=>{const M=lt(y===f?i:t,new zc(m,g,10,32),y,0,_,x);M.rotation.z=Math.PI/2,M.scale.x=w};c(.32,1.58,s,.49,-.218,.91),c(.32,1.58,s,.49,.218,.91),c(.255,1.51,l,.56,-.17,.77),c(.255,1.51,l,.56,.17,.77),c(.244,1.77,f,.72,0,.95);const p=Wc(37),r=new Ns(1,6,4);for(let m=0;m<58;m++){const g=(p()-.5)*1.9,y=m%2===0?1:-1;lt(t,r,m%3===0?l:s,g,.75+p()*.035,y*(.19+p()*.25),!1).scale.set(.014+p()*.02,.006,.008+p()*.012)}for(let m=0;m<6;m++){const g=Array.from({length:9},(y,_)=>{const x=(_-4)*.18;return new Q(-.67+m*.26+x*.09,.72+Math.cos(x)*.236,Math.sin(x)*.244)});lt(i,new Hs(new Cr(g),12,.013,5,!1),o,0,0,0,!1)}const h=Array.from({length:90},(m,g)=>{const y=-.91+1.82*g/89,_=.143*Math.sin(g*.49);return new Q(y,.72+Math.sqrt(.247**2-_*_)*.95,_)}),u=Pi.map((m,g)=>{const y=new Sn;i.add(y);const _=Vt(m.color,g<2?.36:.63,0,1.5);if(g<2)lt(y,new Hs(new Cr(h),150,.038,10,!1),_);else{const x=g===5?new Bo(.071,.019,8,16):new Hc(.047,0);for(let w=0;w<(g===5?10:55);w++){const M=(p()-.5)*1.88,T=(p()-.5)*.27,U=lt(y,x,_,M,.72+Math.sqrt(.24**2-T*T)*.95,T,!1);U.rotation.set(-Math.PI/2+p()*.5,p()*.6,p()*6),U.scale.set(.6+p()*.72,g===3?.49:.83,.5+p()*.42)}}return y}),d=Ab(t);e.add(t),lt(e,new Ht(1.82,.12,.62),os,0,.32,0);const v=[];for(const m of[-.72,.72])for(const g of[-.46,.46]){const y=new Sn,_=new Sn;y.position.set(m,.24,g),e.add(y),y.add(_),lt(_,new vn(.24,.24,.16,32),rc).rotation.x=Math.PI/2,lt(_,new Bo(.133,.032,10,28),os,0,0,Math.sign(g)*.083),lt(_,new vn(.052,.052,.045,14),a,0,0,Math.sign(g)*.094).rotation.x=Math.PI/2;for(let x=0;x<5;x++){const w=x*Math.PI*2/5,M=lt(_,new Ht(.105,.022,.025),os,Math.cos(w)*.076,Math.sin(w)*.076,Math.sign(g)*.084,!1);M.rotation.z=w}for(let x=0;x<18;x++){const w=x*Math.PI/9,M=lt(_,new Ht(.035,.012,.146),rc,Math.sin(w)*.238,Math.cos(w)*.238,0,!1);M.rotation.z=-w}v.push({pivot:y,tire:_,front:m>0})}return{group:e,wheels:v,toppingsMeshes:u,sausage:i,bend:d,bendVelocity:0}}function tl(n){const e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s instanceof Tt){s.geometry&&t.add(s.geometry),s.customDepthMaterial&&e.add(s.customDepthMaterial);for(const l of[s.material].flat())l!==rc&&l!==os&&e.add(l)}});for(const s of e)s instanceof yn&&s.map&&i.add(s.map),s.dispose();for(const s of i)s.dispose();for(const s of t)s.dispose()}class Cb{constructor(e){qe(this,"scene",new gd);qe(this,"camera",new _n(44,1,.11,140));qe(this,"renderer");qe(this,"environment");qe(this,"course",new Sn);qe(this,"models",[xf(0),xf(1)]);qe(this,"selected",-1);qe(this,"racing",!1);qe(this,"localId",-1);qe(this,"previousTime",0);qe(this,"look",new Q);qe(this,"position",new Q);qe(this,"observer");this.host=e,this.renderer=new ab({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)),this.renderer.toneMapping=Fh,this.renderer.toneMappingExposure=1.11,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Uh,e.appendChild(this.renderer.domElement);const t=new nc(this.renderer),i=new Tb;this.environment=t.fromScene(i,.06),this.scene.environment=this.environment.texture,i.dispose(),t.dispose(),this.scene.background=new ot(2303274),this.scene.fog=new Oc(2697e3,.024);const s=new wb(16770503,3.15);s.position.set(-8,16,9),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-21,right:21,top:18,bottom:-18,near:1,far:60}),s.shadow.normalBias=.025,s.shadow.bias=-1e-4;const l=new bb(14938367,9263938,1.4);this.scene.add(s,l,this.course,...this.models.map(f=>f.group)),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}resize(){const e=this.host.clientWidth,t=this.host.clientHeight;!e||!t||(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}load(e){tl(this.course),this.course.clear();const t=Ui[e],i=Wc(175+e),s=Vt(t.color,e===0?.37:.76,e===0?.67:.08,e===1?1.9:1.4,3),l=Vt(e===0?5726567:e===1?7684384:3156009,.58,e===0?.73:.16,1.35,4),f=new yn({color:t.accent,roughness:.6}),o=new yn({color:2565156,roughness:.65});lt(this.course,new Ht(45,.56,34),Vt(4865332,.82,0,1.8),0,-.84,0),lt(this.course,new Ht(30,.45,22),l,0,-.34,0);const a=[],c=[],p=[];for(let x=0;x<=Rt;x++){const w=Ot(e,x),M=Ot(e,x-.5).heading;for(const T of[-1,1])a.push(w.x-Math.sin(M)*T*t.width/2,w.y,w.z+Math.cos(M)*T*t.width/2),c.push(T===-1?0:2,x/6);if(x<Rt){const T=x*2;p.push(T,T+1,T+2,T+1,T+3,T+2)}}const r=new fn;r.setAttribute("position",new xt(a,3)),r.setAttribute("uv",new xt(c,2)),r.setIndex(p),r.computeVertexNormals();const h=Vt(e===0?7118504:e===1?11564089:7359036,.66,e===1?.04:.45),u=new yn({color:t.accent,roughness:.7}),d=new yn({color:3156e3,roughness:.8});for(let x=0;x<Rt;x++){const w=t.ramps.find(U=>x>=U.crest-pl&&x<U.crest+ml),M=w?x===w.crest-1||x===w.crest-3?2:1:0,T=r.groups.at(-1);(T==null?void 0:T.materialIndex)===M?T.count+=6:r.addGroup(x*6,6,M)}const v=new Tt(r,[s,h,u]);v.receiveShadow=!0,this.course.add(v);for(const x of t.ramps)for(const w of[-1,1]){const M=[],T=[];for(let P=x.crest-pl;P<=x.crest+ml;P++){const b=Ot(e,P),S=Ot(e,P-.5).heading,I=b.x-Math.sin(S)*w*t.width/2,z=b.z+Math.cos(S)*w*t.width/2,V=M.length/3;M.push(I,b.y,z,I,-.11,z),V>0&&T.push(V-2,V-1,V,V-1,V+1,V)}const U=new fn;U.setAttribute("position",new xt(M,3)),U.setIndex(T),U.computeVertexNormals(),d.side=Yn,lt(this.course,U,d)}for(const x of[-1,1]){const w=Array.from({length:Rt},(M,T)=>{const U=Ot(e,T);return new Q(U.x-Math.sin(U.heading)*x*t.width/2,U.y+.009,U.z+Math.cos(U.heading)*x*t.width/2)});lt(this.course,new Hs(new Cr(w,!0),Rt*2,.047,5,!0),f,0,0,0,!1)}const m=Ot(e,0),g=new yn({color:15985623,roughness:.8}),y=new Sn;y.position.set(m.x,m.y+.025,m.z),y.rotation.y=-m.heading,this.course.add(y);const _=t.width/12;for(let x=0;x<2;x++)for(let w=0;w<12;w++)lt(y,new Ht(_,.019,_),(x+w)%2?o:g,(x-.5)*_,0,(w-5.5)*_,!1);if(e===0){for(const P of[-1,1])lt(this.course,new Ht(30,1.12,.55),l,0,.28,P*11),lt(this.course,new Ht(.55,1.12,22),l,P*15,.28,0);lt(this.course,new vn(1.65,1.65,.11,48),os,0,-.065,0),lt(this.course,new vn(1.16,1.16,.12,48),o,0,-.04,0);for(let P=0;P<8;P++){const b=P*Math.PI/4;lt(this.course,new vn(.15,.15,.05,14),os,Math.cos(b)*.72,.032,Math.sin(b)*.72)}const x=Vt(12822057,.97,0,3),w=Vt(3231287,.98,0,2);for(const[P,b,S]of[[x,.25,.65],[w,.63,.15]]){const I=lt(this.course,new Ht(3.3,S,2.2),P,-5,b,.9);I.rotation.y=.24}const M=[new Q(3,-.1,-10),new Q(3,3,-10),new Q(3,5.2,-9.5),new Q(3,5,-7.7),new Q(3,4.15,-7.15)];lt(this.course,new Hs(new Cr(M),28,.26,12,!1),os);const T=new Md({color:14282480,roughness:.19,metalness:.08,transparent:!0,opacity:.68,iridescence:.65}),U=new Ns(1,10,7);for(let P=0;P<73;P++){const b=(i()-.5)*24,S=(i()-.5)*19;if(or(e,b,S).distance<t.width/2+.35)continue;const I=.035+i()*.18;lt(this.course,U,T,b,-.07+I*.55,S,!1).scale.set(I,I*.7,I)}}else if(e===1){const x=Vt(15644750,.74,0,1.6),w=Vt(16309670,.88,0,1.6),M=Vt(10042679,.69,0,2.2),T=Vt(15972506,.78),U=Vt(13341770,.88,0,2.7),P=Vt(4732238,.49,0,.65);for(let b=0;b<5;b++){const S=lt(this.course,new vn(1.4,1.4,.34,3),b%2?x:w,1+b*.65,.08+b*.035,.8+Math.sin(b));S.rotation.y=b*.34}for(let b=0;b<7;b++){const S=-4+b*.69,I=-1.6+Math.sin(b*.55)*.7,z=.015+b*.021;lt(this.course,new vn(.91,.91,.13,26),M,S,z,I);for(let V=0;V<15;V++){const A=i()*Math.PI*2,L=i()*.76;lt(this.course,new Ns(.025+i()*.06,7,4),T,S+Math.sin(A)*L,z+.067,I+Math.cos(A)*L,!1).scale.y=.19}}for(let b=0;b<14;b++){const S=1.7+i()*2.6,I=-2.3+i()*1.5,z=.17+i()*.34;lt(this.course,new Ns(.36+i()*.1,16,12),P,S,z,I).scale.y=1.12}for(let b=0;b<7;b++){const S=lt(this.course,new vn(.72,.72,.1,8),U,-5+b*.57,.05+b*.047,1.8);S.rotation.z=.15}}else{const x=new yn({color:12403490,emissive:10692618,emissiveIntensity:.86,roughness:.54}),w=Vt(4142645,.49,.71,1.25,3);for(let M=0;M<12;M++){const T=lt(this.course,new vn(.42,.42,23,20),w,0,-.38,(M-5.5)*1.55);T.rotation.z=Math.PI/2;for(const U of[-1,1]){const P=lt(this.course,new vn(.28,.28,.25,16),x,U*11.62,-.28,(M-5.5)*1.55);P.rotation.z=Math.PI/2}}for(const M of[-1,1])lt(this.course,new Ht(2,1.03,21),l,M*13.3,.3,0),lt(this.course,new Ht(.09,.08,19.8),x,M*12.43,.82,0);for(let M=0;M<3;M++){const T=lt(this.course,new vn(.49,.49,.34,20),o,-2.2+M*1.65,.1,11.45);T.rotation.x=Math.PI/2,lt(this.course,new Ht(.065,.33,.05),f,-2.2+M*1.65,.12,11.64)}}this.selected=e}draw(e,t,i,s){const l=on((i-this.previousTime)/1e3,0,.031);this.previousTime=i;const f=e.course!==this.selected;f&&this.load(e.course);const o=e.phase!=="lobby";for(const[v,m]of this.models.entries()){m.group.visible=o||s||v===t;const g=e.cars[v],y=Ot(e.course,g.lastIndex),_=gr-g.fallTicks,x=g.fallTicks?Math.sin(Math.PI*_/gr):0;m.group.position.set(g.x,g.airborne?g.airY:y.y+.1*x,g.z),m.group.rotation.x=x*(.21+.13*Math.sin(_*.73)),m.group.rotation.y=-g.heading;const w=Ot(e.course,Io(g.lastIndex-2)),M=Ot(e.course,Io(g.lastIndex+2)),T=g.airborne?Math.atan2(g.airVY,Math.max(2,Math.hypot(g.vx,g.vz))):Math.atan2(M.y-w.y,Math.hypot(M.x-w.x,M.z-w.z))*Math.cos(g.heading-y.heading);if(m.group.rotation.z=T,o&&this.racing&&!f){const U=g.vx*Math.cos(g.heading)+g.vz*Math.sin(g.heading),P=U*g.yaw,b=g.hopVelocity*.022,S=Math.sin(i*.023)*Math.min(Math.abs(U)*.0038,.052),I=on(-P*.075-g.steer*.24+b+S,-.5,.5);m.bendVelocity+=(117*(I-m.bend.value)-8.5*m.bendVelocity)*l,m.bend.value+=m.bendVelocity*l}else m.bend.value=0,m.bendVelocity=0;m.sausage.position.y=g.hop+x*Math.abs(Math.sin(_*.64))*.15,m.toppingsMeshes.forEach((U,P)=>{U.visible=P===g.topping});for(const U of m.wheels)U.pivot.rotation.y=U.front?-g.steer:0,U.tire.rotation.z=-g.wheel}const a=e.cars[t],c=this.models[t].group.position,p=new Q(Math.cos(a.heading),0,Math.sin(a.heading)),r=new Q(-p.z,0,p.x),h=c.clone(),u=c.clone();if(o)h.addScaledVector(p,3.2).y+=.46,u.addScaledVector(p,-8.8).y+=5.75;else{const v=Math.sin(i*33e-5)*.46;h.addScaledVector(r,.33).y+=.63,u.addScaledVector(r,4.6).addScaledVector(p,2.65+v).y+=2.24}const d=f||this.racing!==o||this.localId!==t;this.look.lerp(h,d?1:.11),this.position.lerp(u,d?1:.09),this.racing=o,this.localId=t,this.camera.position.copy(this.position),this.camera.lookAt(this.look),this.renderer.render(this.scene,this.camera)}dispose(){this.observer.disconnect(),tl(this.course);for(const e of this.models)tl(e.group);this.environment.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function Rb(){return{credentialsUrl:"",policy:"all"}}function Ed(n){if(!Array.isArray(n)||n.length>16)throw new Error("Invalid relay configuration.");return n.map(e=>{if(!e||typeof e!="object")throw new Error("Invalid relay configuration.");const t=e,i=Array.isArray(t.urls)?t.urls:[t.urls];if(!i.length||i.length>16||i.some(f=>typeof f!="string"||f.length>512||!/^(?:stun|stuns|turn|turns):[a-zA-Z0-9.\[\]:-]+(?:\?transport=(?:udp|tcp))?$/.test(f)))throw new Error("Invalid relay configuration.");const s=i.filter(f=>!/:53(?:\?|$)/.test(f)),l=s.some(f=>/^turns?:/.test(f));if(l&&(typeof t.username!="string"||!t.username||t.username.length>4096||typeof t.credential!="string"||!t.credential||t.credential.length>4096))throw new Error("Invalid relay credentials.");return{urls:s,...l?{username:t.username,credential:t.credential}:{}}}).filter(e=>e.urls.length>0)}function wd(n){return n.some(e=>(Array.isArray(e.urls)?e.urls:[e.urls]).some(t=>/^turns?:/.test(t)))}async function Pb(n,e,t,i=fetch){const s=new URL(n);if(s.username||s.password||s.protocol!=="https:"&&!(s.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(s.hostname)))throw new Error("Relay credentials require an HTTPS endpoint.");if(!e)throw new Error("Connection verification is required.");const l=Date.now(),f=AbortSignal.timeout(12e3),o=await i(s.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:e}),credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.any([t,f])});if(!o.ok)throw new Error(o.status===429?"Too many connection attempts. Wait a minute and try again.":o.status===403?"Connection verification failed. Please try again.":"The relay credential service is unavailable. Please try again.");const a=await o.json(),c=Ed(a.iceServers),p=Number(a.ttlSeconds);if(!wd(c)||!Number.isInteger(p)||p<600||p>3600)throw new Error("Invalid relay configuration.");const r=l+p*1e3-3e4;if(r<=Date.now())throw new Error("Relay credentials expired. Please reconnect.");return{iceServers:c,expiresAt:r}}function Ib(n){let e,t;if(n.forEach(l=>{l.type==="transport"&&l.selectedCandidatePairId&&(e=l.selectedCandidatePairId)}),e&&(t=n.get(e)),t||n.forEach(l=>{l.type==="candidate-pair"&&l.state==="succeeded"&&l.nominated&&(t=l)}),!t)return"unknown";const i=t,s=[n.get(i.localCandidateId??""),n.get(i.remoteCandidateId??"")];return s.some(l=>(l==null?void 0:l.candidateType)==="relay")?"relay":s.some(Boolean)?"direct":"unknown"}var nl={exports:{}},bf;function Db(){return bf||(bf=1,(function(n,e){(function(i,s){n.exports=s()})(self,()=>(()=>{var t={"./node_modules/event-lite/event-lite.js":(f=>{/**
 * event-lite.js - Light-weight EventEmitter (less than 1KB when gzipped)
 *
 * @copyright Yusuke Kawasaki
 * @license MIT
 * @constructor
 * @see https://github.com/kawanet/event-lite
 * @see http://kawanet.github.io/event-lite/EventLite.html
 * @example
 * var EventLite = require("event-lite");
 *
 * function MyClass() {...}             // your class
 *
 * EventLite.mixin(MyClass.prototype);  // import event methods
 *
 * var obj = new MyClass();
 * obj.on("foo", function() {...});     // add event listener
 * obj.once("bar", function() {...});   // add one-time event listener
 * obj.emit("foo");                     // dispatch event
 * obj.emit("bar");                     // dispatch another event
 * obj.off("foo");                      // remove event listener
 */function o(){if(!(this instanceof o))return new o}(function(a){f.exports=a;var c="listeners",p={on:h,once:u,off:d,emit:v};r(a.prototype),a.mixin=r;function r(g){for(var y in p)g[y]=p[y];return g}function h(g,y){return m(this,g).push(y),this}function u(g,y){var _=this;return x.originalListener=y,m(_,g).push(x),_;function x(){d.call(_,g,x),y.apply(this,arguments)}}function d(g,y){var _=this,x;if(!arguments.length)delete _[c];else if(y){if(x=m(_,g,!0),x){if(x=x.filter(w),!x.length)return d.call(_,g);_[c][g]=x}}else if(x=_[c],x&&(delete x[g],!Object.keys(x).length))return d.call(_);return _;function w(M){return M!==y&&M.originalListener!==y}}function v(g,y){var _=this,x=m(_,g,!0);if(!x)return!1;var w=arguments.length;if(w===1)x.forEach(T);else if(w===2)x.forEach(U);else{var M=Array.prototype.slice.call(arguments,1);x.forEach(P)}return!!x.length;function T(b){b.call(_)}function U(b){b.call(_,y)}function P(b){b.apply(_,M)}}function m(g,y,_){if(!(_&&!g[c])){var x=g[c]||(g[c]={});return x[y]||(x[y]=[])}}})(o)}),"./node_modules/ieee754/index.js":((f,o)=>{o.read=function(a,c,p,r,h){var u,d,v=h*8-r-1,m=(1<<v)-1,g=m>>1,y=-7,_=p?h-1:0,x=p?-1:1,w=a[c+_];for(_+=x,u=w&(1<<-y)-1,w>>=-y,y+=v;y>0;u=u*256+a[c+_],_+=x,y-=8);for(d=u&(1<<-y)-1,u>>=-y,y+=r;y>0;d=d*256+a[c+_],_+=x,y-=8);if(u===0)u=1-g;else{if(u===m)return d?NaN:(w?-1:1)*(1/0);d=d+Math.pow(2,r),u=u-g}return(w?-1:1)*d*Math.pow(2,u-r)},o.write=function(a,c,p,r,h,u){var d,v,m,g=u*8-h-1,y=(1<<g)-1,_=y>>1,x=h===23?Math.pow(2,-24)-Math.pow(2,-77):0,w=r?0:u-1,M=r?1:-1,T=c<0||c===0&&1/c<0?1:0;for(c=Math.abs(c),isNaN(c)||c===1/0?(v=isNaN(c)?1:0,d=y):(d=Math.floor(Math.log(c)/Math.LN2),c*(m=Math.pow(2,-d))<1&&(d--,m*=2),d+_>=1?c+=x/m:c+=x*Math.pow(2,1-_),c*m>=2&&(d++,m/=2),d+_>=y?(v=0,d=y):d+_>=1?(v=(c*m-1)*Math.pow(2,h),d=d+_):(v=c*Math.pow(2,_-1)*Math.pow(2,h),d=0));h>=8;a[p+w]=v&255,w+=M,v/=256,h-=8);for(d=d<<h|v,g+=h;g>0;a[p+w]=d&255,w+=M,d/=256,g-=8);a[p+w-M]|=T*128}}),"./node_modules/int64-buffer/int64-buffer.js":(function(f,o){(function(a){var c="undefined",p=c!==typeof Buffer&&Buffer,r=c!==typeof Uint8Array&&Uint8Array,h=c!==typeof ArrayBuffer&&ArrayBuffer,u=[0,0,0,0,0,0,0,0],d=Array.isArray||z,v=4294967296,m=16777216,g;y("Uint64BE",!0,!0),y("Int64BE",!0,!1),y("Uint64LE",!1,!0),y("Int64LE",!1,!1);function y(V,A,L){var k=A?0:4,B=A?4:0,Z=A?0:3,le=A?1:2,fe=A?2:1,re=A?3:0,de=A?P:S,ne=A?b:I,ue=ie.prototype,O="is"+V,j="_"+O;return ue.buffer=void 0,ue.offset=0,ue[j]=!0,ue.toNumber=D,ue.toString=E,ue.toJSON=D,ue.toArray=_,p&&(ue.toBuffer=x),r&&(ue.toArrayBuffer=w),ie[O]=ce,a[V]=ie,ie;function ie(K,J,ee,q){return this instanceof ie?ye(this,K,J,ee,q):new ie(K,J,ee,q)}function ce(K){return!!(K&&K[j])}function ye(K,J,ee,q,R){if(r&&h&&(J instanceof h&&(J=new r(J)),q instanceof h&&(q=new r(q))),!J&&!ee&&!q&&!g){K.buffer=U(u,0);return}if(!M(J,ee)){var C=g||Array;R=ee,q=J,ee=0,J=new C(8)}K.buffer=J,K.offset=ee|=0,c!==typeof q&&(typeof q=="string"?N(J,ee,q,R||10):M(q,R)?T(J,ee,q,R):typeof R=="number"?($(J,ee+k,q),$(J,ee+B,R)):q>0?de(J,ee,q):q<0?ne(J,ee,q):T(J,ee,u,0))}function N(K,J,ee,q){var R=0,C=ee.length,W=0,te=0;ee[0]==="-"&&R++;for(var he=R;R<C;){var ge=parseInt(ee[R++],q);if(!(ge>=0))break;te=te*q+ge,W=W*q+Math.floor(te/v),te%=v}he&&(W=~W,te?te=v-te:W++),$(K,J+k,W),$(K,J+B,te)}function D(){var K=this.buffer,J=this.offset,ee=X(K,J+k),q=X(K,J+B);return L||(ee|=0),ee?ee*v+q:q}function E(K){var J=this.buffer,ee=this.offset,q=X(J,ee+k),R=X(J,ee+B),C="",W=!L&&q&2147483648;for(W&&(q=~q,R=v-R),K=K||10;;){var te=q%K*v+R;if(q=Math.floor(q/K),R=Math.floor(te/K),C=(te%K).toString(K)+C,!q&&!R)break}return W&&(C="-"+C),C}function $(K,J,ee){K[J+re]=ee&255,ee=ee>>8,K[J+fe]=ee&255,ee=ee>>8,K[J+le]=ee&255,ee=ee>>8,K[J+Z]=ee&255}function X(K,J){return K[J+Z]*m+(K[J+le]<<16)+(K[J+fe]<<8)+K[J+re]}}function _(V){var A=this.buffer,L=this.offset;return g=null,V!==!1&&L===0&&A.length===8&&d(A)?A:U(A,L)}function x(V){var A=this.buffer,L=this.offset;if(g=p,V!==!1&&L===0&&A.length===8&&Buffer.isBuffer(A))return A;var k=new p(8);return T(k,0,A,L),k}function w(V){var A=this.buffer,L=this.offset,k=A.buffer;if(g=r,V!==!1&&L===0&&k instanceof h&&k.byteLength===8)return k;var B=new r(8);return T(B,0,A,L),B.buffer}function M(V,A){var L=V&&V.length;return A|=0,L&&A+8<=L&&typeof V[A]!="string"}function T(V,A,L,k){A|=0,k|=0;for(var B=0;B<8;B++)V[A++]=L[k++]&255}function U(V,A){return Array.prototype.slice.call(V,A,A+8)}function P(V,A,L){for(var k=A+8;k>A;)V[--k]=L&255,L/=256}function b(V,A,L){var k=A+8;for(L++;k>A;)V[--k]=-L&255^255,L/=256}function S(V,A,L){for(var k=A+8;A<k;)V[A++]=L&255,L/=256}function I(V,A,L){var k=A+8;for(L++;A<k;)V[A++]=-L&255^255,L/=256}function z(V){return!!V&&Object.prototype.toString.call(V)=="[object Array]"}})(typeof o.nodeName!="string"?o:this||{})}),"./node_modules/msgpack-lite/lib/browser.js":((f,o,a)=>{o.encode=a("./node_modules/msgpack-lite/lib/encode.js").encode,o.decode=a("./node_modules/msgpack-lite/lib/decode.js").decode,o.Encoder=a("./node_modules/msgpack-lite/lib/encoder.js").Encoder,o.Decoder=a("./node_modules/msgpack-lite/lib/decoder.js").Decoder,o.createCodec=a("./node_modules/msgpack-lite/lib/ext.js").createCodec,o.codec=a("./node_modules/msgpack-lite/lib/codec.js").codec}),"./node_modules/msgpack-lite/lib/buffer-global.js":(function(f){f.exports=o(typeof Buffer<"u"&&Buffer)||o(this.Buffer)||o(typeof window<"u"&&window.Buffer)||this.Buffer;function o(a){return a&&a.isBuffer&&a}}),"./node_modules/msgpack-lite/lib/buffer-lite.js":((f,o)=>{o.copy=p,o.toString=c,o.write=a;function a(r,h){for(var u=this,d=h||(h|=0),v=r.length,m=0,g=0;g<v;)m=r.charCodeAt(g++),m<128?u[d++]=m:m<2048?(u[d++]=192|m>>>6,u[d++]=128|m&63):m<55296||m>57343?(u[d++]=224|m>>>12,u[d++]=128|m>>>6&63,u[d++]=128|m&63):(m=(m-55296<<10|r.charCodeAt(g++)-56320)+65536,u[d++]=240|m>>>18,u[d++]=128|m>>>12&63,u[d++]=128|m>>>6&63,u[d++]=128|m&63);return d-h}function c(r,h,u){var d=this,v=h|0;u||(u=d.length);for(var m="",g=0;v<u;){if(g=d[v++],g<128){m+=String.fromCharCode(g);continue}(g&224)===192?g=(g&31)<<6|d[v++]&63:(g&240)===224?g=(g&15)<<12|(d[v++]&63)<<6|d[v++]&63:(g&248)===240&&(g=(g&7)<<18|(d[v++]&63)<<12|(d[v++]&63)<<6|d[v++]&63),g>=65536?(g-=65536,m+=String.fromCharCode((g>>>10)+55296,(g&1023)+56320)):m+=String.fromCharCode(g)}return m}function p(r,h,u,d){var v;u||(u=0),!d&&d!==0&&(d=this.length),h||(h=0);var m=d-u;if(r===this&&u<h&&h<d)for(v=m-1;v>=0;v--)r[v+h]=this[v+u];else for(v=0;v<m;v++)r[v+h]=this[v+u];return m}}),"./node_modules/msgpack-lite/lib/bufferish-array.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/bufferish.js"),p=f.exports=r(0);p.alloc=r,p.concat=c.concat,p.from=h;function r(u){return new Array(u)}function h(u){if(!c.isBuffer(u)&&c.isView(u))u=c.Uint8Array.from(u);else if(c.isArrayBuffer(u))u=new Uint8Array(u);else{if(typeof u=="string")return c.from.call(p,u);if(typeof u=="number")throw new TypeError('"value" argument must not be a number')}return Array.prototype.slice.call(u)}}),"./node_modules/msgpack-lite/lib/bufferish-buffer.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,r=f.exports=c.hasBuffer?h(0):[];r.alloc=c.hasBuffer&&p.alloc||h,r.concat=c.concat,r.from=u;function h(d){return new p(d)}function u(d){if(!c.isBuffer(d)&&c.isView(d))d=c.Uint8Array.from(d);else if(c.isArrayBuffer(d))d=new Uint8Array(d);else{if(typeof d=="string")return c.from.call(r,d);if(typeof d=="number")throw new TypeError('"value" argument must not be a number')}return p.from&&p.from.length!==1?p.from(d):new p(d)}}),"./node_modules/msgpack-lite/lib/bufferish-proto.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/buffer-lite.js");o.copy=d,o.slice=v,o.toString=m,o.write=g("write");var p=a("./node_modules/msgpack-lite/lib/bufferish.js"),r=p.global,h=p.hasBuffer&&"TYPED_ARRAY_SUPPORT"in r,u=h&&!r.TYPED_ARRAY_SUPPORT;function d(y,_,x,w){var M=p.isBuffer(this),T=p.isBuffer(y);if(M&&T)return this.copy(y,_,x,w);if(!u&&!M&&!T&&p.isView(this)&&p.isView(y)){var U=x||w!=null?v.call(this,x,w):this;return y.set(U,_),U.length}else return c.copy.call(this,y,_,x,w)}function v(y,_){var x=this.slice||!u&&this.subarray;if(x)return x.call(this,y,_);var w=p.alloc.call(this,_-y);return d.call(this,w,0,y,_),w}function m(y,_,x){var w=!h&&p.isBuffer(this)?this.toString:c.toString;return w.apply(this,arguments)}function g(y){return _;function _(){var x=this[y]||c[y];return x.apply(this,arguments)}}}),"./node_modules/msgpack-lite/lib/bufferish-uint8array.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/bufferish.js"),p=f.exports=c.hasArrayBuffer?r(0):[];p.alloc=r,p.concat=c.concat,p.from=h;function r(u){return new Uint8Array(u)}function h(u){if(c.isView(u)){var d=u.byteOffset,v=u.byteLength;u=u.buffer,u.byteLength!==v&&(u.slice?u=u.slice(d,d+v):(u=new Uint8Array(u),u.byteLength!==v&&(u=Array.prototype.slice.call(u,d,d+v))))}else{if(typeof u=="string")return c.from.call(p,u);if(typeof u=="number")throw new TypeError('"value" argument must not be a number')}return new Uint8Array(u)}}),"./node_modules/msgpack-lite/lib/bufferish.js":((f,o,a)=>{var c=o.global=a("./node_modules/msgpack-lite/lib/buffer-global.js"),p=o.hasBuffer=c&&!!c.isBuffer,r=o.hasArrayBuffer=typeof ArrayBuffer<"u",h=o.isArray=a("../node_modules/isarray/index.js");o.isArrayBuffer=r?T:b;var u=o.isBuffer=p?c.isBuffer:b,d=o.isView=r?ArrayBuffer.isView||S("ArrayBuffer","buffer"):b;o.alloc=x,o.concat=w,o.from=_;var v=o.Array=a("./node_modules/msgpack-lite/lib/bufferish-array.js"),m=o.Buffer=a("./node_modules/msgpack-lite/lib/bufferish-buffer.js"),g=o.Uint8Array=a("./node_modules/msgpack-lite/lib/bufferish-uint8array.js"),y=o.prototype=a("./node_modules/msgpack-lite/lib/bufferish-proto.js");function _(I){return typeof I=="string"?U.call(this,I):P(this).from(I)}function x(I){return P(this).alloc(I)}function w(I,z){z||(z=0,Array.prototype.forEach.call(I,k));var V=this!==o&&this||I[0],A=x.call(V,z),L=0;return Array.prototype.forEach.call(I,B),A;function k(Z){z+=Z.length}function B(Z){L+=y.copy.call(Z,A,L)}}var M=S("ArrayBuffer");function T(I){return I instanceof ArrayBuffer||M(I)}function U(I){var z=I.length*3,V=x.call(this,z),A=y.write.call(V,I);return z!==A&&(V=y.slice.call(V,0,A)),V}function P(I){return u(I)?m:d(I)?g:h(I)?v:p?m:r?g:v}function b(){return!1}function S(I,z){return I="[object "+I+"]",function(V){return V!=null&&{}.toString.call(z?V[z]:V)===I}}}),"./node_modules/msgpack-lite/lib/codec-base.js":((f,o,a)=>{var c=a("../node_modules/isarray/index.js");o.createCodec=m,o.install=h,o.filter=v;var p=a("./node_modules/msgpack-lite/lib/bufferish.js");function r(g){if(!(this instanceof r))return new r(g);this.options=g,this.init()}r.prototype.init=function(){var g=this.options;return g&&g.uint8array&&(this.bufferish=p.Uint8Array),this};function h(g){for(var y in g)r.prototype[y]=u(r.prototype[y],g[y])}function u(g,y){return g&&y?_:g||y;function _(){return g.apply(this,arguments),y.apply(this,arguments)}}function d(g){return g=g.slice(),function(_){return g.reduce(y,_)};function y(_,x){return x(_)}}function v(g){return c(g)?d(g):g}function m(g){return new r(g)}o.preset=m({preset:!0})}),"./node_modules/msgpack-lite/lib/codec.js":((f,o,a)=>{a("./node_modules/msgpack-lite/lib/read-core.js"),a("./node_modules/msgpack-lite/lib/write-core.js"),o.codec={preset:a("./node_modules/msgpack-lite/lib/codec-base.js").preset}}),"./node_modules/msgpack-lite/lib/decode-buffer.js":((f,o,a)=>{o.DecodeBuffer=r;var c=a("./node_modules/msgpack-lite/lib/read-core.js").preset,p=a("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexDecoder;p.mixin(r.prototype);function r(h){if(!(this instanceof r))return new r(h);if(h&&(this.options=h,h.codec)){var u=this.codec=h.codec;u.bufferish&&(this.bufferish=u.bufferish)}}r.prototype.codec=c,r.prototype.fetch=function(){return this.codec.decode(this)}}),"./node_modules/msgpack-lite/lib/decode.js":((f,o,a)=>{o.decode=p;var c=a("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function p(r,h){var u=new c(h);return u.write(r),u.read()}}),"./node_modules/msgpack-lite/lib/decoder.js":((f,o,a)=>{o.Decoder=r;var c=a("./node_modules/event-lite/event-lite.js"),p=a("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function r(h){if(!(this instanceof r))return new r(h);p.call(this,h)}r.prototype=new p,c.mixin(r.prototype),r.prototype.decode=function(h){arguments.length&&this.write(h),this.flush()},r.prototype.push=function(h){this.emit("data",h)},r.prototype.end=function(h){this.decode(h),this.emit("end")}}),"./node_modules/msgpack-lite/lib/encode-buffer.js":((f,o,a)=>{o.EncodeBuffer=r;var c=a("./node_modules/msgpack-lite/lib/write-core.js").preset,p=a("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexEncoder;p.mixin(r.prototype);function r(h){if(!(this instanceof r))return new r(h);if(h&&(this.options=h,h.codec)){var u=this.codec=h.codec;u.bufferish&&(this.bufferish=u.bufferish)}}r.prototype.codec=c,r.prototype.write=function(h){this.codec.encode(this,h)}}),"./node_modules/msgpack-lite/lib/encode.js":((f,o,a)=>{o.encode=p;var c=a("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function p(r,h){var u=new c(h);return u.write(r),u.read()}}),"./node_modules/msgpack-lite/lib/encoder.js":((f,o,a)=>{o.Encoder=r;var c=a("./node_modules/event-lite/event-lite.js"),p=a("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function r(h){if(!(this instanceof r))return new r(h);p.call(this,h)}r.prototype=new p,c.mixin(r.prototype),r.prototype.encode=function(h){this.write(h),this.emit("data",this.read())},r.prototype.end=function(h){arguments.length&&this.encode(h),this.flush(),this.emit("end")}}),"./node_modules/msgpack-lite/lib/ext-buffer.js":((f,o,a)=>{o.ExtBuffer=p;var c=a("./node_modules/msgpack-lite/lib/bufferish.js");function p(r,h){if(!(this instanceof p))return new p(r,h);this.buffer=c.from(r),this.type=h}}),"./node_modules/msgpack-lite/lib/ext-packer.js":((f,o,a)=>{o.setExtPackers=d;var c=a("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,r=c.Uint8Array.from,h,u={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function d(_){_.addExtPacker(14,Error,[y,v]),_.addExtPacker(1,EvalError,[y,v]),_.addExtPacker(2,RangeError,[y,v]),_.addExtPacker(3,ReferenceError,[y,v]),_.addExtPacker(4,SyntaxError,[y,v]),_.addExtPacker(5,TypeError,[y,v]),_.addExtPacker(6,URIError,[y,v]),_.addExtPacker(10,RegExp,[g,v]),_.addExtPacker(11,Boolean,[m,v]),_.addExtPacker(12,String,[m,v]),_.addExtPacker(13,Date,[Number,v]),_.addExtPacker(15,Number,[m,v]),typeof Uint8Array<"u"&&(_.addExtPacker(17,Int8Array,r),_.addExtPacker(18,Uint8Array,r),_.addExtPacker(19,Int16Array,r),_.addExtPacker(20,Uint16Array,r),_.addExtPacker(21,Int32Array,r),_.addExtPacker(22,Uint32Array,r),_.addExtPacker(23,Float32Array,r),typeof Float64Array<"u"&&_.addExtPacker(24,Float64Array,r),typeof Uint8ClampedArray<"u"&&_.addExtPacker(25,Uint8ClampedArray,r),_.addExtPacker(26,ArrayBuffer,r),_.addExtPacker(29,DataView,r)),c.hasBuffer&&_.addExtPacker(27,p,c.from)}function v(_){return h||(h=a("./node_modules/msgpack-lite/lib/encode.js").encode),h(_)}function m(_){return _.valueOf()}function g(_){_=RegExp.prototype.toString.call(_).split("/"),_.shift();var x=[_.pop()];return x.unshift(_.join("/")),x}function y(_){var x={};for(var w in u)x[w]=_[w];return x}}),"./node_modules/msgpack-lite/lib/ext-unpacker.js":((f,o,a)=>{o.setExtUnpackers=u;var c=a("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,r,h={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function u(_){_.addExtUnpacker(14,[d,m(Error)]),_.addExtUnpacker(1,[d,m(EvalError)]),_.addExtUnpacker(2,[d,m(RangeError)]),_.addExtUnpacker(3,[d,m(ReferenceError)]),_.addExtUnpacker(4,[d,m(SyntaxError)]),_.addExtUnpacker(5,[d,m(TypeError)]),_.addExtUnpacker(6,[d,m(URIError)]),_.addExtUnpacker(10,[d,v]),_.addExtUnpacker(11,[d,g(Boolean)]),_.addExtUnpacker(12,[d,g(String)]),_.addExtUnpacker(13,[d,g(Date)]),_.addExtUnpacker(15,[d,g(Number)]),typeof Uint8Array<"u"&&(_.addExtUnpacker(17,g(Int8Array)),_.addExtUnpacker(18,g(Uint8Array)),_.addExtUnpacker(19,[y,g(Int16Array)]),_.addExtUnpacker(20,[y,g(Uint16Array)]),_.addExtUnpacker(21,[y,g(Int32Array)]),_.addExtUnpacker(22,[y,g(Uint32Array)]),_.addExtUnpacker(23,[y,g(Float32Array)]),typeof Float64Array<"u"&&_.addExtUnpacker(24,[y,g(Float64Array)]),typeof Uint8ClampedArray<"u"&&_.addExtUnpacker(25,g(Uint8ClampedArray)),_.addExtUnpacker(26,y),_.addExtUnpacker(29,[y,g(DataView)])),c.hasBuffer&&_.addExtUnpacker(27,g(p))}function d(_){return r||(r=a("./node_modules/msgpack-lite/lib/decode.js").decode),r(_)}function v(_){return RegExp.apply(null,_)}function m(_){return function(x){var w=new _;for(var M in h)w[M]=x[M];return w}}function g(_){return function(x){return new _(x)}}function y(_){return new Uint8Array(_).buffer}}),"./node_modules/msgpack-lite/lib/ext.js":((f,o,a)=>{a("./node_modules/msgpack-lite/lib/read-core.js"),a("./node_modules/msgpack-lite/lib/write-core.js"),o.createCodec=a("./node_modules/msgpack-lite/lib/codec-base.js").createCodec}),"./node_modules/msgpack-lite/lib/flex-buffer.js":((f,o,a)=>{o.FlexDecoder=u,o.FlexEncoder=d;var c=a("./node_modules/msgpack-lite/lib/bufferish.js"),p=2048,r=65536,h="BUFFER_SHORTAGE";function u(){if(!(this instanceof u))return new u}function d(){if(!(this instanceof d))return new d}u.mixin=M(v()),u.mixin(u.prototype),d.mixin=M(m()),d.mixin(d.prototype);function v(){return{bufferish:c,write:T,fetch:y,flush:U,push:x,pull:w,read:_,reserve:P,offset:0};function T(b){var S=this.offset?c.prototype.slice.call(this.buffer,this.offset):this.buffer;this.buffer=S?b?this.bufferish.concat([S,b]):S:b,this.offset=0}function U(){for(;this.offset<this.buffer.length;){var b=this.offset,S;try{S=this.fetch()}catch(I){if(I&&I.message!=h)throw I;this.offset=b;break}this.push(S)}}function P(b){var S=this.offset,I=S+b;if(I>this.buffer.length)throw new Error(h);return this.offset=I,S}}function m(){return{bufferish:c,write:g,fetch:T,flush:U,push:x,pull:P,read:_,reserve:b,send:S,maxBufferSize:r,minBufferSize:p,offset:0,start:0};function T(){var I=this.start;if(I<this.offset){var z=this.start=this.offset;return c.prototype.slice.call(this.buffer,I,z)}}function U(){for(;this.start<this.offset;){var I=this.fetch();I&&this.push(I)}}function P(){var I=this.buffers||(this.buffers=[]),z=I.length>1?this.bufferish.concat(I):I[0];return I.length=0,z}function b(I){var z=I|0;if(this.buffer){var V=this.buffer.length,A=this.offset|0,L=A+z;if(L<V)return this.offset=L,A;this.flush(),I=Math.max(I,Math.min(V*2,this.maxBufferSize))}return I=Math.max(I,this.minBufferSize),this.buffer=this.bufferish.alloc(I),this.start=0,this.offset=z,0}function S(I){var z=I.length;if(z>this.minBufferSize)this.flush(),this.push(I);else{var V=this.reserve(z);c.prototype.copy.call(I,this.buffer,V)}}}function g(){throw new Error("method not implemented: write()")}function y(){throw new Error("method not implemented: fetch()")}function _(){var T=this.buffers&&this.buffers.length;return T?(this.flush(),this.pull()):this.fetch()}function x(T){var U=this.buffers||(this.buffers=[]);U.push(T)}function w(){var T=this.buffers||(this.buffers=[]);return T.shift()}function M(T){return U;function U(P){for(var b in T)P[b]=T[b];return P}}}),"./node_modules/msgpack-lite/lib/read-core.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,p=a("./node_modules/msgpack-lite/lib/ext-unpacker.js"),r=a("./node_modules/msgpack-lite/lib/read-format.js").readUint8,h=a("./node_modules/msgpack-lite/lib/read-token.js"),u=a("./node_modules/msgpack-lite/lib/codec-base.js");u.install({addExtUnpacker:m,getExtUnpacker:g,init:v}),o.preset=v.call(u.preset);function d(y){var _=h.getReadToken(y);return x;function x(w){var M=r(w),T=_[M];if(!T)throw new Error("Invalid type: "+(M&&"0x"+M.toString(16)));return T(w)}}function v(){var y=this.options;return this.decode=d(y),y&&y.preset&&p.setExtUnpackers(this),this}function m(y,_){var x=this.extUnpackers||(this.extUnpackers=[]);x[y]=u.filter(_)}function g(y){var _=this.extUnpackers||(this.extUnpackers=[]);return _[y]||x;function x(w){return new c(w,y)}}}),"./node_modules/msgpack-lite/lib/read-format.js":((f,o,a)=>{var c=a("./node_modules/ieee754/index.js"),p=a("./node_modules/int64-buffer/int64-buffer.js"),r=p.Uint64BE,h=p.Int64BE;o.getReadFormat=g,o.readUint8=P;var u=a("./node_modules/msgpack-lite/lib/bufferish.js"),d=a("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=typeof Map<"u",m=!0;function g(re){var de=u.hasArrayBuffer&&re&&re.binarraybuffer,ne=re&&re.int64,ue=v&&re&&re.usemap,O={map:ue?_:y,array:x,str:w,bin:de?T:M,ext:U,uint8:P,uint16:S,uint32:z,uint64:A(8,ne?B:L),int8:b,int16:I,int32:V,int64:A(8,ne?Z:k),float32:A(4,le),float64:A(8,fe)};return O}function y(re,de){var ne={},ue,O=new Array(de),j=new Array(de),ie=re.codec.decode;for(ue=0;ue<de;ue++)O[ue]=ie(re),j[ue]=ie(re);for(ue=0;ue<de;ue++)ne[O[ue]]=j[ue];return ne}function _(re,de){var ne=new Map,ue,O=new Array(de),j=new Array(de),ie=re.codec.decode;for(ue=0;ue<de;ue++)O[ue]=ie(re),j[ue]=ie(re);for(ue=0;ue<de;ue++)ne.set(O[ue],j[ue]);return ne}function x(re,de){for(var ne=new Array(de),ue=re.codec.decode,O=0;O<de;O++)ne[O]=ue(re);return ne}function w(re,de){var ne=re.reserve(de),ue=ne+de;return d.toString.call(re.buffer,"utf-8",ne,ue)}function M(re,de){var ne=re.reserve(de),ue=ne+de,O=d.slice.call(re.buffer,ne,ue);return u.from(O)}function T(re,de){var ne=re.reserve(de),ue=ne+de,O=d.slice.call(re.buffer,ne,ue);return u.Uint8Array.from(O).buffer}function U(re,de){var ne=re.reserve(de+1),ue=re.buffer[ne++],O=ne+de,j=re.codec.getExtUnpacker(ue);if(!j)throw new Error("Invalid ext type: "+(ue&&"0x"+ue.toString(16)));var ie=d.slice.call(re.buffer,ne,O);return j(ie)}function P(re){var de=re.reserve(1);return re.buffer[de]}function b(re){var de=re.reserve(1),ne=re.buffer[de];return ne&128?ne-256:ne}function S(re){var de=re.reserve(2),ne=re.buffer;return ne[de++]<<8|ne[de]}function I(re){var de=re.reserve(2),ne=re.buffer,ue=ne[de++]<<8|ne[de];return ue&32768?ue-65536:ue}function z(re){var de=re.reserve(4),ne=re.buffer;return ne[de++]*16777216+(ne[de++]<<16)+(ne[de++]<<8)+ne[de]}function V(re){var de=re.reserve(4),ne=re.buffer;return ne[de++]<<24|ne[de++]<<16|ne[de++]<<8|ne[de]}function A(re,de){return function(ne){var ue=ne.reserve(re);return de.call(ne.buffer,ue,m)}}function L(re){return new r(this,re).toNumber()}function k(re){return new h(this,re).toNumber()}function B(re){return new r(this,re)}function Z(re){return new h(this,re)}function le(re){return c.read(this,re,!1,23,4)}function fe(re){return c.read(this,re,!1,52,8)}}),"./node_modules/msgpack-lite/lib/read-token.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/read-format.js");o.getReadToken=p;function p(m){var g=c.getReadFormat(m);return m&&m.useraw?h(g):r(g)}function r(m){var g,y=new Array(256);for(g=0;g<=127;g++)y[g]=u(g);for(g=128;g<=143;g++)y[g]=v(g-128,m.map);for(g=144;g<=159;g++)y[g]=v(g-144,m.array);for(g=160;g<=191;g++)y[g]=v(g-160,m.str);for(y[192]=u(null),y[193]=null,y[194]=u(!1),y[195]=u(!0),y[196]=d(m.uint8,m.bin),y[197]=d(m.uint16,m.bin),y[198]=d(m.uint32,m.bin),y[199]=d(m.uint8,m.ext),y[200]=d(m.uint16,m.ext),y[201]=d(m.uint32,m.ext),y[202]=m.float32,y[203]=m.float64,y[204]=m.uint8,y[205]=m.uint16,y[206]=m.uint32,y[207]=m.uint64,y[208]=m.int8,y[209]=m.int16,y[210]=m.int32,y[211]=m.int64,y[212]=v(1,m.ext),y[213]=v(2,m.ext),y[214]=v(4,m.ext),y[215]=v(8,m.ext),y[216]=v(16,m.ext),y[217]=d(m.uint8,m.str),y[218]=d(m.uint16,m.str),y[219]=d(m.uint32,m.str),y[220]=d(m.uint16,m.array),y[221]=d(m.uint32,m.array),y[222]=d(m.uint16,m.map),y[223]=d(m.uint32,m.map),g=224;g<=255;g++)y[g]=u(g-256);return y}function h(m){var g,y=r(m).slice();for(y[217]=y[196],y[218]=y[197],y[219]=y[198],g=160;g<=191;g++)y[g]=v(g-160,m.bin);return y}function u(m){return function(){return m}}function d(m,g){return function(y){var _=m(y);return g(y,_)}}function v(m,g){return function(y){return g(y,m)}}}),"./node_modules/msgpack-lite/lib/write-core.js":((f,o,a)=>{var c=a("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,p=a("./node_modules/msgpack-lite/lib/ext-packer.js"),r=a("./node_modules/msgpack-lite/lib/write-type.js"),h=a("./node_modules/msgpack-lite/lib/codec-base.js");h.install({addExtPacker:v,getExtPacker:m,init:d}),o.preset=d.call(h.preset);function u(g){var y=r.getWriteType(g);return _;function _(x,w){var M=y[typeof w];if(!M)throw new Error('Unsupported type "'+typeof w+'": '+w);M(x,w)}}function d(){var g=this.options;return this.encode=u(g),g&&g.preset&&p.setExtPackers(this),this}function v(g,y,_){_=h.filter(_);var x=y.name;if(x&&x!=="Object"){var w=this.extPackers||(this.extPackers={});w[x]=T}else{var M=this.extEncoderList||(this.extEncoderList=[]);M.unshift([y,T])}function T(U){return _&&(U=_(U)),new c(U,g)}}function m(g){var y=this.extPackers||(this.extPackers={}),_=g.constructor,x=_&&_.name&&y[_.name];if(x)return x;for(var w=this.extEncoderList||(this.extEncoderList=[]),M=w.length,T=0;T<M;T++){var U=w[T];if(_===U[0])return U[1]}}}),"./node_modules/msgpack-lite/lib/write-token.js":((f,o,a)=>{var c=a("./node_modules/ieee754/index.js"),p=a("./node_modules/int64-buffer/int64-buffer.js"),r=p.Uint64BE,h=p.Int64BE,u=a("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,d=a("./node_modules/msgpack-lite/lib/bufferish.js"),v=d.global,m=d.hasBuffer&&"TYPED_ARRAY_SUPPORT"in v,g=m&&!v.TYPED_ARRAY_SUPPORT,y=d.hasBuffer&&v.prototype||{};o.getWriteToken=_;function _(A){return A&&A.uint8array?x():g||d.hasBuffer&&A&&A.safe?M():w()}function x(){var A=w();return A[202]=b(202,4,z),A[203]=b(203,8,V),A}function w(){var A=u.slice();return A[196]=T(196),A[197]=U(197),A[198]=P(198),A[199]=T(199),A[200]=U(200),A[201]=P(201),A[202]=b(202,4,y.writeFloatBE||z,!0),A[203]=b(203,8,y.writeDoubleBE||V,!0),A[204]=T(204),A[205]=U(205),A[206]=P(206),A[207]=b(207,8,S),A[208]=T(208),A[209]=U(209),A[210]=P(210),A[211]=b(211,8,I),A[217]=T(217),A[218]=U(218),A[219]=P(219),A[220]=U(220),A[221]=P(221),A[222]=U(222),A[223]=P(223),A}function M(){var A=u.slice();return A[196]=b(196,1,v.prototype.writeUInt8),A[197]=b(197,2,v.prototype.writeUInt16BE),A[198]=b(198,4,v.prototype.writeUInt32BE),A[199]=b(199,1,v.prototype.writeUInt8),A[200]=b(200,2,v.prototype.writeUInt16BE),A[201]=b(201,4,v.prototype.writeUInt32BE),A[202]=b(202,4,v.prototype.writeFloatBE),A[203]=b(203,8,v.prototype.writeDoubleBE),A[204]=b(204,1,v.prototype.writeUInt8),A[205]=b(205,2,v.prototype.writeUInt16BE),A[206]=b(206,4,v.prototype.writeUInt32BE),A[207]=b(207,8,S),A[208]=b(208,1,v.prototype.writeInt8),A[209]=b(209,2,v.prototype.writeInt16BE),A[210]=b(210,4,v.prototype.writeInt32BE),A[211]=b(211,8,I),A[217]=b(217,1,v.prototype.writeUInt8),A[218]=b(218,2,v.prototype.writeUInt16BE),A[219]=b(219,4,v.prototype.writeUInt32BE),A[220]=b(220,2,v.prototype.writeUInt16BE),A[221]=b(221,4,v.prototype.writeUInt32BE),A[222]=b(222,2,v.prototype.writeUInt16BE),A[223]=b(223,4,v.prototype.writeUInt32BE),A}function T(A){return function(L,k){var B=L.reserve(2),Z=L.buffer;Z[B++]=A,Z[B]=k}}function U(A){return function(L,k){var B=L.reserve(3),Z=L.buffer;Z[B++]=A,Z[B++]=k>>>8,Z[B]=k}}function P(A){return function(L,k){var B=L.reserve(5),Z=L.buffer;Z[B++]=A,Z[B++]=k>>>24,Z[B++]=k>>>16,Z[B++]=k>>>8,Z[B]=k}}function b(A,L,k,B){return function(Z,le){var fe=Z.reserve(L+1);Z.buffer[fe++]=A,k.call(Z.buffer,le,fe,B)}}function S(A,L){new r(this,L,A)}function I(A,L){new h(this,L,A)}function z(A,L){c.write(this,A,L,!1,23,4)}function V(A,L){c.write(this,A,L,!1,52,8)}}),"./node_modules/msgpack-lite/lib/write-type.js":((f,o,a)=>{var c=a("../node_modules/isarray/index.js"),p=a("./node_modules/int64-buffer/int64-buffer.js"),r=p.Uint64BE,h=p.Int64BE,u=a("./node_modules/msgpack-lite/lib/bufferish.js"),d=a("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=a("./node_modules/msgpack-lite/lib/write-token.js"),m=a("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,g=a("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,y=typeof Uint8Array<"u",_=typeof Map<"u",x=[];x[1]=212,x[2]=213,x[4]=214,x[8]=215,x[16]=216,o.getWriteType=w;function w(M){var T=v.getWriteToken(M),U=M&&M.useraw,P=y&&M&&M.binarraybuffer,b=P?u.isArrayBuffer:u.isBuffer,S=P?j:O,I=_&&M&&M.usemap,z=I?ye:ce,V={boolean:A,function:ne,number:L,object:U?de:re,string:fe(U?le:Z),symbol:ne,undefined:ne};return V;function A(D,E){var $=E?195:194;T[$](D,E)}function L(D,E){var $=E|0,X;if(E!==$){X=203,T[X](D,E);return}else-32<=$&&$<=127?X=$&255:0<=$?X=$<=255?204:$<=65535?205:206:X=-128<=$?208:-32768<=$?209:210;T[X](D,$)}function k(D,E){var $=207;T[$](D,E.toArray())}function B(D,E){var $=211;T[$](D,E.toArray())}function Z(D){return D<32?1:D<=255?2:D<=65535?3:5}function le(D){return D<32?1:D<=65535?3:5}function fe(D){return E;function E($,X){var K=X.length,J=5+K*3;$.offset=$.reserve(J);var ee=$.buffer,q=D(K),R=$.offset+q;K=d.write.call(ee,X,R);var C=D(K);if(q!==C){var W=R+C-q,te=R+K;d.copy.call(ee,ee,W,R,te)}var he=C===1?160+K:C<=3?215+C:219;T[he]($,K),$.offset+=K}}function re(D,E){if(E===null)return ne(D,E);if(b(E))return S(D,E);if(c(E))return ue(D,E);if(r.isUint64BE(E))return k(D,E);if(h.isInt64BE(E))return B(D,E);var $=D.codec.getExtPacker(E);if($&&(E=$(E)),E instanceof g)return ie(D,E);z(D,E)}function de(D,E){if(b(E))return N(D,E);re(D,E)}function ne(D,E){var $=192;T[$](D,E)}function ue(D,E){var $=E.length,X=$<16?144+$:$<=65535?220:221;T[X](D,$);for(var K=D.codec.encode,J=0;J<$;J++)K(D,E[J])}function O(D,E){var $=E.length,X=$<255?196:$<=65535?197:198;T[X](D,$),D.send(E)}function j(D,E){O(D,new Uint8Array(E))}function ie(D,E){var $=E.buffer,X=$.length,K=x[X]||(X<255?199:X<=65535?200:201);T[K](D,X),m[E.type](D),D.send($)}function ce(D,E){var $=Object.keys(E),X=$.length,K=X<16?128+X:X<=65535?222:223;T[K](D,X);var J=D.codec.encode;$.forEach(function(ee){J(D,ee),J(D,E[ee])})}function ye(D,E){if(!(E instanceof Map))return ce(D,E);var $=E.size,X=$<16?128+$:$<=65535?222:223;T[X](D,$);var K=D.codec.encode;E.forEach(function(J,ee,q){K(D,ee),K(D,J)})}function N(D,E){var $=E.length,X=$<32?160+$:$<=65535?218:219;T[X](D,$),D.send(E)}}}),"./node_modules/msgpack-lite/lib/write-uint8.js":((f,o)=>{for(var a=o.uint8=new Array(256),c=0;c<=255;c++)a[c]=p(c);function p(r){return function(h){var u=h.reserve(1);h.buffer[u]=r}}}),"../node_modules/assertion-error/index.js":(f=>{/*!
 * assertion-error
 * Copyright(c) 2013 Jake Luer <jake@qualiancy.com>
 * MIT Licensed
 *//*!
 * Return a function that will copy properties from
 * one object to another excluding any originally
 * listed. Returned function will create a new `{}`.
 *
 * @param {String} excluded properties ...
 * @return {Function}
 */function o(){var c=[].slice.call(arguments);function p(r,h){Object.keys(h).forEach(function(u){~c.indexOf(u)||(r[u]=h[u])})}return function(){for(var h=[].slice.call(arguments),u=0,d={};u<h.length;u++)p(d,h[u]);return d}}/*!
 * Primary Exports
 */f.exports=a;function a(c,p,r){var h=o("name","message","stack","constructor","toJSON"),u=h(p||{});this.message=c||"Unspecified AssertionError",this.showDiff=!1;for(var d in u)this[d]=u[d];if(r=r||a,Error.captureStackTrace)Error.captureStackTrace(this,r);else try{throw new Error}catch(v){this.stack=v.stack}}/*!
 * Inherit from Error.prototype
 */a.prototype=Object.create(Error.prototype);/*!
 * Statically set name
 */a.prototype.name="AssertionError";/*!
 * Ensure correct constructor
 */a.prototype.constructor=a,a.prototype.toJSON=function(c){var p=o("constructor","toJSON","stack"),r=p({name:this.name},this);return c!==!1&&this.stack&&(r.stack=this.stack),r}}),"../node_modules/chai/index.js":((f,o,a)=>{f.exports=a("../node_modules/chai/lib/chai.js")}),"../node_modules/chai/lib/chai.js":((f,o,a)=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=[];/*!
 * Chai version
 */o.version="4.3.3";/*!
 * Assertion Error
 */o.AssertionError=a("../node_modules/assertion-error/index.js");/*!
 * Utils for plugins (not exported)
 */var p=a("../node_modules/chai/lib/chai/utils/index.js");o.use=function(g){return~c.indexOf(g)||(g(o,p),c.push(g)),o};/*!
 * Utility Functions
 */o.util=p;/*!
 * Configuration
 */var r=a("../node_modules/chai/lib/chai/config.js");o.config=r;/*!
 * Primary `Assertion` prototype
 */var h=a("../node_modules/chai/lib/chai/assertion.js");o.use(h);/*!
 * Core Assertions
 */var u=a("../node_modules/chai/lib/chai/core/assertions.js");o.use(u);/*!
 * Expect interface
 */var d=a("../node_modules/chai/lib/chai/interface/expect.js");o.use(d);/*!
 * Should interface
 */var v=a("../node_modules/chai/lib/chai/interface/should.js");o.use(v);/*!
 * Assert interface
 */var m=a("../node_modules/chai/lib/chai/interface/assert.js");o.use(m)}),"../node_modules/chai/lib/chai/assertion.js":((f,o,a)=>{/*!
 * chai
 * http://chaijs.com
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/chai/lib/chai/config.js");f.exports=function(p,r){/*!
 * Module dependencies.
 */var h=p.AssertionError,u=r.flag;/*!
 * Module export.
 */p.Assertion=d;/*!
 * Assertion Constructor
 *
 * Creates object for chaining.
 *
 * `Assertion` objects contain metadata in the form of flags. Three flags can
 * be assigned during instantiation by passing arguments to this constructor:
 *
 * - `object`: This flag contains the target of the assertion. For example, in
 *   the assertion `expect(numKittens).to.equal(7);`, the `object` flag will
 *   contain `numKittens` so that the `equal` assertion can reference it when
 *   needed.
 *
 * - `message`: This flag contains an optional custom error message to be
 *   prepended to the error message that's generated by the assertion when it
 *   fails.
 *
 * - `ssfi`: This flag stands for "start stack function indicator". It
 *   contains a function reference that serves as the starting point for
 *   removing frames from the stack trace of the error that's created by the
 *   assertion when it fails. The goal is to provide a cleaner stack trace to
 *   end users by removing Chai's internal functions. Note that it only works
 *   in environments that support `Error.captureStackTrace`, and only when
 *   `Chai.config.includeStack` hasn't been set to `false`.
 *
 * - `lockSsfi`: This flag controls whether or not the given `ssfi` flag
 *   should retain its current value, even as assertions are chained off of
 *   this object. This is usually set to `true` when creating a new assertion
 *   from within another assertion. It's also temporarily set to `true` before
 *   an overwritten assertion gets called by the overwriting assertion.
 *
 * @param {Mixed} obj target of the assertion
 * @param {String} msg (optional) custom error message
 * @param {Function} ssfi (optional) starting point for removing stack frames
 * @param {Boolean} lockSsfi (optional) whether or not the ssfi flag is locked
 * @api private
 */function d(v,m,g,y){return u(this,"ssfi",g||d),u(this,"lockSsfi",y),u(this,"object",v),u(this,"message",m),r.proxify(this)}Object.defineProperty(d,"includeStack",{get:function(){return console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack},set:function(v){console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack=v}}),Object.defineProperty(d,"showDiff",{get:function(){return console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff},set:function(v){console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff=v}}),d.addProperty=function(v,m){r.addProperty(this.prototype,v,m)},d.addMethod=function(v,m){r.addMethod(this.prototype,v,m)},d.addChainableMethod=function(v,m,g){r.addChainableMethod(this.prototype,v,m,g)},d.overwriteProperty=function(v,m){r.overwriteProperty(this.prototype,v,m)},d.overwriteMethod=function(v,m){r.overwriteMethod(this.prototype,v,m)},d.overwriteChainableMethod=function(v,m,g){r.overwriteChainableMethod(this.prototype,v,m,g)},d.prototype.assert=function(v,m,g,y,_,x){var w=r.test(this,arguments);if(x!==!1&&(x=!0),y===void 0&&_===void 0&&(x=!1),c.showDiff!==!0&&(x=!1),!w){m=r.getMessage(this,arguments);var M=r.getActual(this,arguments),T={actual:M,expected:y,showDiff:x},U=r.getOperator(this,arguments);throw U&&(T.operator=U),new h(m,T,c.includeStack?this.assert:u(this,"ssfi"))}};/*!
 * ### ._obj
 *
 * Quick reference to stored `actual` value for plugin developers.
 *
 * @api private
 */Object.defineProperty(d.prototype,"_obj",{get:function(){return u(this,"object")},set:function(v){u(this,"object",v)}})}}),"../node_modules/chai/lib/chai/config.js":(f=>{f.exports={includeStack:!1,showDiff:!0,truncateThreshold:40,useProxy:!0,proxyExcludedKeys:["then","catch","inspect","toJSON"]}}),"../node_modules/chai/lib/chai/core/assertions.js":(f=>{/*!
 * chai
 * http://chaijs.com
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(o,a){var c=o.Assertion,p=o.AssertionError,r=a.flag;["to","be","been","is","and","has","have","with","that","which","at","of","same","but","does","still","also"].forEach(function(O){c.addProperty(O)}),c.addProperty("not",function(){r(this,"negate",!0)}),c.addProperty("deep",function(){r(this,"deep",!0)}),c.addProperty("nested",function(){r(this,"nested",!0)}),c.addProperty("own",function(){r(this,"own",!0)}),c.addProperty("ordered",function(){r(this,"ordered",!0)}),c.addProperty("any",function(){r(this,"any",!0),r(this,"all",!1)}),c.addProperty("all",function(){r(this,"all",!0),r(this,"any",!1)});function h(O,j){j&&r(this,"message",j),O=O.toLowerCase();var ie=r(this,"object"),ce=~["a","e","i","o","u"].indexOf(O.charAt(0))?"an ":"a ";this.assert(O===a.type(ie).toLowerCase(),"expected #{this} to be "+ce+O,"expected #{this} not to be "+ce+O)}c.addChainableMethod("an",h),c.addChainableMethod("a",h);function u(O,j){return a.isNaN(O)&&a.isNaN(j)||O===j}function d(){r(this,"contains",!0)}function v(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=a.type(ie).toLowerCase(),ye=r(this,"message"),N=r(this,"negate"),D=r(this,"ssfi"),E=r(this,"deep"),$=E?"deep ":"";ye=ye?ye+": ":"";var X=!1;switch(ce){case"string":X=ie.indexOf(O)!==-1;break;case"weakset":if(E)throw new p(ye+"unable to use .deep.include with WeakSet",void 0,D);X=ie.has(O);break;case"map":var K=E?a.eql:u;ie.forEach(function(R){X=X||K(R,O)});break;case"set":E?ie.forEach(function(R){X=X||a.eql(R,O)}):X=ie.has(O);break;case"array":E?X=ie.some(function(R){return a.eql(R,O)}):X=ie.indexOf(O)!==-1;break;default:if(O!==Object(O))throw new p(ye+"the given combination of arguments ("+ce+" and "+a.type(O).toLowerCase()+") is invalid for this assertion. You can use an array, a map, an object, a set, a string, or a weakset instead of a "+a.type(O).toLowerCase(),void 0,D);var J=Object.keys(O),ee=null,q=0;if(J.forEach(function(R){var C=new c(ie);if(a.transferFlags(this,C,!0),r(C,"lockSsfi",!0),!N||J.length===1){C.property(R,O[R]);return}try{C.property(R,O[R])}catch(W){if(!a.checkError.compatibleConstructor(W,p))throw W;ee===null&&(ee=W),q++}},this),N&&J.length>1&&q===J.length)throw ee;return}this.assert(X,"expected #{this} to "+$+"include "+a.inspect(O),"expected #{this} to not "+$+"include "+a.inspect(O))}c.addChainableMethod("include",v,d),c.addChainableMethod("contain",v,d),c.addChainableMethod("contains",v,d),c.addChainableMethod("includes",v,d),c.addProperty("ok",function(){this.assert(r(this,"object"),"expected #{this} to be truthy","expected #{this} to be falsy")}),c.addProperty("true",function(){this.assert(r(this,"object")===!0,"expected #{this} to be true","expected #{this} to be false",!r(this,"negate"))}),c.addProperty("false",function(){this.assert(r(this,"object")===!1,"expected #{this} to be false","expected #{this} to be true",!!r(this,"negate"))}),c.addProperty("null",function(){this.assert(r(this,"object")===null,"expected #{this} to be null","expected #{this} not to be null")}),c.addProperty("undefined",function(){this.assert(r(this,"object")===void 0,"expected #{this} to be undefined","expected #{this} not to be undefined")}),c.addProperty("NaN",function(){this.assert(a.isNaN(r(this,"object")),"expected #{this} to be NaN","expected #{this} not to be NaN")});function m(){var O=r(this,"object");this.assert(O!=null,"expected #{this} to exist","expected #{this} to not exist")}c.addProperty("exist",m),c.addProperty("exists",m),c.addProperty("empty",function(){var O=r(this,"object"),j=r(this,"ssfi"),ie=r(this,"message"),ce;switch(ie=ie?ie+": ":"",a.type(O).toLowerCase()){case"array":case"string":ce=O.length;break;case"map":case"set":ce=O.size;break;case"weakmap":case"weakset":throw new p(ie+".empty was passed a weak collection",void 0,j);case"function":var ye=ie+".empty was passed a function "+a.getName(O);throw new p(ye.trim(),void 0,j);default:if(O!==Object(O))throw new p(ie+".empty was passed non-string primitive "+a.inspect(O),void 0,j);ce=Object.keys(O).length}this.assert(ce===0,"expected #{this} to be empty","expected #{this} not to be empty")});function g(){var O=r(this,"object"),j=a.type(O);this.assert(j==="Arguments","expected #{this} to be arguments but got "+j,"expected #{this} to not be arguments")}c.addProperty("arguments",g),c.addProperty("Arguments",g);function y(O,j){j&&r(this,"message",j);var ie=r(this,"object");if(r(this,"deep")){var ce=r(this,"lockSsfi");r(this,"lockSsfi",!0),this.eql(O),r(this,"lockSsfi",ce)}else this.assert(O===ie,"expected #{this} to equal #{exp}","expected #{this} to not equal #{exp}",O,this._obj,!0)}c.addMethod("equal",y),c.addMethod("equals",y),c.addMethod("eq",y);function _(O,j){j&&r(this,"message",j),this.assert(a.eql(O,r(this,"object")),"expected #{this} to deeply equal #{exp}","expected #{this} to not deeply equal #{exp}",O,this._obj,!0)}c.addMethod("eql",_),c.addMethod("eqls",_);function x(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"doLength"),ye=r(this,"message"),N=ye?ye+": ":"",D=r(this,"ssfi"),E=a.type(ie).toLowerCase(),$=a.type(O).toLowerCase(),X,K=!0;if(ce&&E!=="map"&&E!=="set"&&new c(ie,ye,D,!0).to.have.property("length"),!ce&&E==="date"&&$!=="date")X=N+"the argument to above must be a date";else if($!=="number"&&(ce||E==="number"))X=N+"the argument to above must be a number";else if(!ce&&E!=="date"&&E!=="number"){var J=E==="string"?"'"+ie+"'":ie;X=N+"expected "+J+" to be a number or a date"}else K=!1;if(K)throw new p(X,void 0,D);if(ce){var ee="length",q;E==="map"||E==="set"?(ee="size",q=ie.size):q=ie.length,this.assert(q>O,"expected #{this} to have a "+ee+" above #{exp} but got #{act}","expected #{this} to not have a "+ee+" above #{exp}",O,q)}else this.assert(ie>O,"expected #{this} to be above #{exp}","expected #{this} to be at most #{exp}",O)}c.addMethod("above",x),c.addMethod("gt",x),c.addMethod("greaterThan",x);function w(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"doLength"),ye=r(this,"message"),N=ye?ye+": ":"",D=r(this,"ssfi"),E=a.type(ie).toLowerCase(),$=a.type(O).toLowerCase(),X,K=!0;if(ce&&E!=="map"&&E!=="set"&&new c(ie,ye,D,!0).to.have.property("length"),!ce&&E==="date"&&$!=="date")X=N+"the argument to least must be a date";else if($!=="number"&&(ce||E==="number"))X=N+"the argument to least must be a number";else if(!ce&&E!=="date"&&E!=="number"){var J=E==="string"?"'"+ie+"'":ie;X=N+"expected "+J+" to be a number or a date"}else K=!1;if(K)throw new p(X,void 0,D);if(ce){var ee="length",q;E==="map"||E==="set"?(ee="size",q=ie.size):q=ie.length,this.assert(q>=O,"expected #{this} to have a "+ee+" at least #{exp} but got #{act}","expected #{this} to have a "+ee+" below #{exp}",O,q)}else this.assert(ie>=O,"expected #{this} to be at least #{exp}","expected #{this} to be below #{exp}",O)}c.addMethod("least",w),c.addMethod("gte",w),c.addMethod("greaterThanOrEqual",w);function M(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"doLength"),ye=r(this,"message"),N=ye?ye+": ":"",D=r(this,"ssfi"),E=a.type(ie).toLowerCase(),$=a.type(O).toLowerCase(),X,K=!0;if(ce&&E!=="map"&&E!=="set"&&new c(ie,ye,D,!0).to.have.property("length"),!ce&&E==="date"&&$!=="date")X=N+"the argument to below must be a date";else if($!=="number"&&(ce||E==="number"))X=N+"the argument to below must be a number";else if(!ce&&E!=="date"&&E!=="number"){var J=E==="string"?"'"+ie+"'":ie;X=N+"expected "+J+" to be a number or a date"}else K=!1;if(K)throw new p(X,void 0,D);if(ce){var ee="length",q;E==="map"||E==="set"?(ee="size",q=ie.size):q=ie.length,this.assert(q<O,"expected #{this} to have a "+ee+" below #{exp} but got #{act}","expected #{this} to not have a "+ee+" below #{exp}",O,q)}else this.assert(ie<O,"expected #{this} to be below #{exp}","expected #{this} to be at least #{exp}",O)}c.addMethod("below",M),c.addMethod("lt",M),c.addMethod("lessThan",M);function T(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"doLength"),ye=r(this,"message"),N=ye?ye+": ":"",D=r(this,"ssfi"),E=a.type(ie).toLowerCase(),$=a.type(O).toLowerCase(),X,K=!0;if(ce&&E!=="map"&&E!=="set"&&new c(ie,ye,D,!0).to.have.property("length"),!ce&&E==="date"&&$!=="date")X=N+"the argument to most must be a date";else if($!=="number"&&(ce||E==="number"))X=N+"the argument to most must be a number";else if(!ce&&E!=="date"&&E!=="number"){var J=E==="string"?"'"+ie+"'":ie;X=N+"expected "+J+" to be a number or a date"}else K=!1;if(K)throw new p(X,void 0,D);if(ce){var ee="length",q;E==="map"||E==="set"?(ee="size",q=ie.size):q=ie.length,this.assert(q<=O,"expected #{this} to have a "+ee+" at most #{exp} but got #{act}","expected #{this} to have a "+ee+" above #{exp}",O,q)}else this.assert(ie<=O,"expected #{this} to be at most #{exp}","expected #{this} to be above #{exp}",O)}c.addMethod("most",T),c.addMethod("lte",T),c.addMethod("lessThanOrEqual",T),c.addMethod("within",function(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"object"),ye=r(this,"doLength"),N=r(this,"message"),D=N?N+": ":"",E=r(this,"ssfi"),$=a.type(ce).toLowerCase(),X=a.type(O).toLowerCase(),K=a.type(j).toLowerCase(),J,ee=!0,q=X==="date"&&K==="date"?O.toISOString()+".."+j.toISOString():O+".."+j;if(ye&&$!=="map"&&$!=="set"&&new c(ce,N,E,!0).to.have.property("length"),!ye&&$==="date"&&(X!=="date"||K!=="date"))J=D+"the arguments to within must be dates";else if((X!=="number"||K!=="number")&&(ye||$==="number"))J=D+"the arguments to within must be numbers";else if(!ye&&$!=="date"&&$!=="number"){var R=$==="string"?"'"+ce+"'":ce;J=D+"expected "+R+" to be a number or a date"}else ee=!1;if(ee)throw new p(J,void 0,E);if(ye){var C="length",W;$==="map"||$==="set"?(C="size",W=ce.size):W=ce.length,this.assert(W>=O&&W<=j,"expected #{this} to have a "+C+" within "+q,"expected #{this} to not have a "+C+" within "+q)}else this.assert(ce>=O&&ce<=j,"expected #{this} to be within "+q,"expected #{this} to not be within "+q)});function U(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"ssfi"),ye=r(this,"message");try{var N=ie instanceof O}catch(E){throw E instanceof TypeError?(ye=ye?ye+": ":"",new p(ye+"The instanceof assertion needs a constructor but "+a.type(O)+" was given.",void 0,ce)):E}var D=a.getName(O);D===null&&(D="an unnamed constructor"),this.assert(N,"expected #{this} to be an instance of "+D,"expected #{this} to not be an instance of "+D)}c.addMethod("instanceof",U),c.addMethod("instanceOf",U);function P(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"nested"),ye=r(this,"own"),N=r(this,"message"),D=r(this,"object"),E=r(this,"ssfi"),$=typeof O;if(N=N?N+": ":"",ce){if($!=="string")throw new p(N+"the argument to property must be a string when using nested syntax",void 0,E)}else if($!=="string"&&$!=="number"&&$!=="symbol")throw new p(N+"the argument to property must be a string, number, or symbol",void 0,E);if(ce&&ye)throw new p(N+'The "nested" and "own" flags cannot be combined.',void 0,E);if(D==null)throw new p(N+"Target cannot be null or undefined.",void 0,E);var X=r(this,"deep"),K=r(this,"negate"),J=ce?a.getPathInfo(D,O):null,ee=ce?J.value:D[O],q="";X&&(q+="deep "),ye&&(q+="own "),ce&&(q+="nested "),q+="property ";var R;ye?R=Object.prototype.hasOwnProperty.call(D,O):ce?R=J.exists:R=a.hasProperty(D,O),(!K||arguments.length===1)&&this.assert(R,"expected #{this} to have "+q+a.inspect(O),"expected #{this} to not have "+q+a.inspect(O)),arguments.length>1&&this.assert(R&&(X?a.eql(j,ee):j===ee),"expected #{this} to have "+q+a.inspect(O)+" of #{exp}, but got #{act}","expected #{this} to not have "+q+a.inspect(O)+" of #{act}",j,ee),r(this,"object",ee)}c.addMethod("property",P);function b(O,j,ie){r(this,"own",!0),P.apply(this,arguments)}c.addMethod("ownProperty",b),c.addMethod("haveOwnProperty",b);function S(O,j,ie){typeof j=="string"&&(ie=j,j=null),ie&&r(this,"message",ie);var ce=r(this,"object"),ye=Object.getOwnPropertyDescriptor(Object(ce),O);ye&&j?this.assert(a.eql(j,ye),"expected the own property descriptor for "+a.inspect(O)+" on #{this} to match "+a.inspect(j)+", got "+a.inspect(ye),"expected the own property descriptor for "+a.inspect(O)+" on #{this} to not match "+a.inspect(j),j,ye,!0):this.assert(ye,"expected #{this} to have an own property descriptor for "+a.inspect(O),"expected #{this} to not have an own property descriptor for "+a.inspect(O)),r(this,"object",ye)}c.addMethod("ownPropertyDescriptor",S),c.addMethod("haveOwnPropertyDescriptor",S);function I(){r(this,"doLength",!0)}function z(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=a.type(ie).toLowerCase(),ye=r(this,"message"),N=r(this,"ssfi"),D="length",E;switch(ce){case"map":case"set":D="size",E=ie.size;break;default:new c(ie,ye,N,!0).to.have.property("length"),E=ie.length}this.assert(E==O,"expected #{this} to have a "+D+" of #{exp} but got #{act}","expected #{this} to not have a "+D+" of #{act}",O,E)}c.addChainableMethod("length",z,I),c.addChainableMethod("lengthOf",z,I);function V(O,j){j&&r(this,"message",j);var ie=r(this,"object");this.assert(O.exec(ie),"expected #{this} to match "+O,"expected #{this} not to match "+O)}c.addMethod("match",V),c.addMethod("matches",V),c.addMethod("string",function(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"message"),ye=r(this,"ssfi");new c(ie,ce,ye,!0).is.a("string"),this.assert(~ie.indexOf(O),"expected #{this} to contain "+a.inspect(O),"expected #{this} to not contain "+a.inspect(O))});function A(O){var j=r(this,"object"),ie=a.type(j),ce=a.type(O),ye=r(this,"ssfi"),N=r(this,"deep"),D,E="",$,X=!0,K=r(this,"message");K=K?K+": ":"";var J=K+"when testing keys against an object or an array you must give a single Array|Object|String argument or multiple String arguments";if(ie==="Map"||ie==="Set")E=N?"deeply ":"",$=[],j.forEach(function(te,he){$.push(he)}),ce!=="Array"&&(O=Array.prototype.slice.call(arguments));else{switch($=a.getOwnEnumerableProperties(j),ce){case"Array":if(arguments.length>1)throw new p(J,void 0,ye);break;case"Object":if(arguments.length>1)throw new p(J,void 0,ye);O=Object.keys(O);break;default:O=Array.prototype.slice.call(arguments)}O=O.map(function(te){return typeof te=="symbol"?te:String(te)})}if(!O.length)throw new p(K+"keys required",void 0,ye);var ee=O.length,q=r(this,"any"),R=r(this,"all"),C=O;if(!q&&!R&&(R=!0),q&&(X=C.some(function(te){return $.some(function(he){return N?a.eql(te,he):te===he})})),R&&(X=C.every(function(te){return $.some(function(he){return N?a.eql(te,he):te===he})}),r(this,"contains")||(X=X&&O.length==$.length)),ee>1){O=O.map(function(te){return a.inspect(te)});var W=O.pop();R&&(D=O.join(", ")+", and "+W),q&&(D=O.join(", ")+", or "+W)}else D=a.inspect(O[0]);D=(ee>1?"keys ":"key ")+D,D=(r(this,"contains")?"contain ":"have ")+D,this.assert(X,"expected #{this} to "+E+D,"expected #{this} to not "+E+D,C.slice(0).sort(a.compareByInspect),$.sort(a.compareByInspect),!0)}c.addMethod("keys",A),c.addMethod("key",A);function L(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"object"),ye=r(this,"ssfi"),N=r(this,"message"),D=r(this,"negate")||!1;new c(ce,N,ye,!0).is.a("function"),(O instanceof RegExp||typeof O=="string")&&(j=O,O=null);var E;try{ce()}catch(te){E=te}var $=O===void 0&&j===void 0,X=!!(O&&j),K=!1,J=!1;if($||!$&&!D){var ee="an error";O instanceof Error?ee="#{exp}":O&&(ee=a.checkError.getConstructorName(O)),this.assert(E,"expected #{this} to throw "+ee,"expected #{this} to not throw an error but #{act} was thrown",O&&O.toString(),E instanceof Error?E.toString():typeof E=="string"?E:E&&a.checkError.getConstructorName(E))}if(O&&E){if(O instanceof Error){var q=a.checkError.compatibleInstance(E,O);q===D&&(X&&D?K=!0:this.assert(D,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(E&&!D?" but #{act} was thrown":""),O.toString(),E.toString()))}var R=a.checkError.compatibleConstructor(E,O);R===D&&(X&&D?K=!0:this.assert(D,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(E?" but #{act} was thrown":""),O instanceof Error?O.toString():O&&a.checkError.getConstructorName(O),E instanceof Error?E.toString():E&&a.checkError.getConstructorName(E)))}if(E&&j!==void 0&&j!==null){var C="including";j instanceof RegExp&&(C="matching");var W=a.checkError.compatibleMessage(E,j);W===D&&(X&&D?J=!0:this.assert(D,"expected #{this} to throw error "+C+" #{exp} but got #{act}","expected #{this} to throw error not "+C+" #{exp}",j,a.checkError.getMessage(E)))}K&&J&&this.assert(D,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(E?" but #{act} was thrown":""),O instanceof Error?O.toString():O&&a.checkError.getConstructorName(O),E instanceof Error?E.toString():E&&a.checkError.getConstructorName(E)),r(this,"object",E)}c.addMethod("throw",L),c.addMethod("throws",L),c.addMethod("Throw",L);function k(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"itself"),ye=typeof ie=="function"&&!ce?ie.prototype[O]:ie[O];this.assert(typeof ye=="function","expected #{this} to respond to "+a.inspect(O),"expected #{this} to not respond to "+a.inspect(O))}c.addMethod("respondTo",k),c.addMethod("respondsTo",k),c.addProperty("itself",function(){r(this,"itself",!0)});function B(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=O(ie);this.assert(ce,"expected #{this} to satisfy "+a.objDisplay(O),"expected #{this} to not satisfy"+a.objDisplay(O),!r(this,"negate"),ce)}c.addMethod("satisfy",B),c.addMethod("satisfies",B);function Z(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"object"),ye=r(this,"message"),N=r(this,"ssfi");if(new c(ce,ye,N,!0).is.a("number"),typeof O!="number"||typeof j!="number"){ye=ye?ye+": ":"";var D=j===void 0?", and a delta is required":"";throw new p(ye+"the arguments to closeTo or approximately must be numbers"+D,void 0,N)}this.assert(Math.abs(ce-O)<=j,"expected #{this} to be close to "+O+" +/- "+j,"expected #{this} not to be close to "+O+" +/- "+j)}c.addMethod("closeTo",Z),c.addMethod("approximately",Z);function le(O,j,ie,ce,ye){if(!ce){if(O.length!==j.length)return!1;j=j.slice()}return O.every(function(N,D){if(ye)return ie?ie(N,j[D]):N===j[D];if(!ie){var E=j.indexOf(N);return E===-1?!1:(ce||j.splice(E,1),!0)}return j.some(function($,X){return ie(N,$)?(ce||j.splice(X,1),!0):!1})})}c.addMethod("members",function(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"message"),ye=r(this,"ssfi");new c(ie,ce,ye,!0).to.be.an("array"),new c(O,ce,ye,!0).to.be.an("array");var N=r(this,"contains"),D=r(this,"ordered"),E,$,X;N?(E=D?"an ordered superset":"a superset",$="expected #{this} to be "+E+" of #{exp}",X="expected #{this} to not be "+E+" of #{exp}"):(E=D?"ordered members":"members",$="expected #{this} to have the same "+E+" as #{exp}",X="expected #{this} to not have the same "+E+" as #{exp}");var K=r(this,"deep")?a.eql:void 0;this.assert(le(O,ie,K,N,D),$,X,O,ie,!0)});function fe(O,j){j&&r(this,"message",j);var ie=r(this,"object"),ce=r(this,"message"),ye=r(this,"ssfi"),N=r(this,"contains"),D=r(this,"deep");new c(O,ce,ye,!0).to.be.an("array"),N?this.assert(O.some(function(E){return ie.indexOf(E)>-1}),"expected #{this} to contain one of #{exp}","expected #{this} to not contain one of #{exp}",O,ie):D?this.assert(O.some(function(E){return a.eql(ie,E)}),"expected #{this} to deeply equal one of #{exp}","expected #{this} to deeply equal one of #{exp}",O,ie):this.assert(O.indexOf(ie)>-1,"expected #{this} to be one of #{exp}","expected #{this} to not be one of #{exp}",O,ie)}c.addMethod("oneOf",fe);function re(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"object"),ye=r(this,"message"),N=r(this,"ssfi");new c(ce,ye,N,!0).is.a("function");var D;j?(new c(O,ye,N,!0).to.have.property(j),D=O[j]):(new c(O,ye,N,!0).is.a("function"),D=O()),ce();var E=j==null?O():O[j],$=j==null?D:"."+j;r(this,"deltaMsgObj",$),r(this,"initialDeltaValue",D),r(this,"finalDeltaValue",E),r(this,"deltaBehavior","change"),r(this,"realDelta",E!==D),this.assert(D!==E,"expected "+$+" to change","expected "+$+" to not change")}c.addMethod("change",re),c.addMethod("changes",re);function de(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"object"),ye=r(this,"message"),N=r(this,"ssfi");new c(ce,ye,N,!0).is.a("function");var D;j?(new c(O,ye,N,!0).to.have.property(j),D=O[j]):(new c(O,ye,N,!0).is.a("function"),D=O()),new c(D,ye,N,!0).is.a("number"),ce();var E=j==null?O():O[j],$=j==null?D:"."+j;r(this,"deltaMsgObj",$),r(this,"initialDeltaValue",D),r(this,"finalDeltaValue",E),r(this,"deltaBehavior","increase"),r(this,"realDelta",E-D),this.assert(E-D>0,"expected "+$+" to increase","expected "+$+" to not increase")}c.addMethod("increase",de),c.addMethod("increases",de);function ne(O,j,ie){ie&&r(this,"message",ie);var ce=r(this,"object"),ye=r(this,"message"),N=r(this,"ssfi");new c(ce,ye,N,!0).is.a("function");var D;j?(new c(O,ye,N,!0).to.have.property(j),D=O[j]):(new c(O,ye,N,!0).is.a("function"),D=O()),new c(D,ye,N,!0).is.a("number"),ce();var E=j==null?O():O[j],$=j==null?D:"."+j;r(this,"deltaMsgObj",$),r(this,"initialDeltaValue",D),r(this,"finalDeltaValue",E),r(this,"deltaBehavior","decrease"),r(this,"realDelta",D-E),this.assert(E-D<0,"expected "+$+" to decrease","expected "+$+" to not decrease")}c.addMethod("decrease",ne),c.addMethod("decreases",ne);function ue(O,j){j&&r(this,"message",j);var ie=r(this,"deltaMsgObj"),ce=r(this,"initialDeltaValue"),ye=r(this,"finalDeltaValue"),N=r(this,"deltaBehavior"),D=r(this,"realDelta"),E;N==="change"?E=Math.abs(ye-ce)===Math.abs(O):E=D===Math.abs(O),this.assert(E,"expected "+ie+" to "+N+" by "+O,"expected "+ie+" to not "+N+" by "+O)}c.addMethod("by",ue),c.addProperty("extensible",function(){var O=r(this,"object"),j=O===Object(O)&&Object.isExtensible(O);this.assert(j,"expected #{this} to be extensible","expected #{this} to not be extensible")}),c.addProperty("sealed",function(){var O=r(this,"object"),j=O===Object(O)?Object.isSealed(O):!0;this.assert(j,"expected #{this} to be sealed","expected #{this} to not be sealed")}),c.addProperty("frozen",function(){var O=r(this,"object"),j=O===Object(O)?Object.isFrozen(O):!0;this.assert(j,"expected #{this} to be frozen","expected #{this} to not be frozen")}),c.addProperty("finite",function(O){var j=r(this,"object");this.assert(typeof j=="number"&&isFinite(j),"expected #{this} to be a finite number","expected #{this} to not be a finite number")})}}),"../node_modules/chai/lib/chai/interface/assert.js":(f=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(o,a){/*!
 * Chai dependencies.
 */var c=o.Assertion,p=a.flag;/*!
 * Module export.
 */var r=o.assert=function(h,u){var d=new c(null,null,o.assert,!0);d.assert(h,u,"[ negation message unavailable ]")};r.fail=function(h,u,d,v){throw arguments.length<2&&(d=h,h=void 0),d=d||"assert.fail()",new o.AssertionError(d,{actual:h,expected:u,operator:v},r.fail)},r.isOk=function(h,u){new c(h,u,r.isOk,!0).is.ok},r.isNotOk=function(h,u){new c(h,u,r.isNotOk,!0).is.not.ok},r.equal=function(h,u,d){var v=new c(h,d,r.equal,!0);v.assert(u==p(v,"object"),"expected #{this} to equal #{exp}","expected #{this} to not equal #{act}",u,h,!0)},r.notEqual=function(h,u,d){var v=new c(h,d,r.notEqual,!0);v.assert(u!=p(v,"object"),"expected #{this} to not equal #{exp}","expected #{this} to equal #{act}",u,h,!0)},r.strictEqual=function(h,u,d){new c(h,d,r.strictEqual,!0).to.equal(u)},r.notStrictEqual=function(h,u,d){new c(h,d,r.notStrictEqual,!0).to.not.equal(u)},r.deepEqual=r.deepStrictEqual=function(h,u,d){new c(h,d,r.deepEqual,!0).to.eql(u)},r.notDeepEqual=function(h,u,d){new c(h,d,r.notDeepEqual,!0).to.not.eql(u)},r.isAbove=function(h,u,d){new c(h,d,r.isAbove,!0).to.be.above(u)},r.isAtLeast=function(h,u,d){new c(h,d,r.isAtLeast,!0).to.be.least(u)},r.isBelow=function(h,u,d){new c(h,d,r.isBelow,!0).to.be.below(u)},r.isAtMost=function(h,u,d){new c(h,d,r.isAtMost,!0).to.be.most(u)},r.isTrue=function(h,u){new c(h,u,r.isTrue,!0).is.true},r.isNotTrue=function(h,u){new c(h,u,r.isNotTrue,!0).to.not.equal(!0)},r.isFalse=function(h,u){new c(h,u,r.isFalse,!0).is.false},r.isNotFalse=function(h,u){new c(h,u,r.isNotFalse,!0).to.not.equal(!1)},r.isNull=function(h,u){new c(h,u,r.isNull,!0).to.equal(null)},r.isNotNull=function(h,u){new c(h,u,r.isNotNull,!0).to.not.equal(null)},r.isNaN=function(h,u){new c(h,u,r.isNaN,!0).to.be.NaN},r.isNotNaN=function(h,u){new c(h,u,r.isNotNaN,!0).not.to.be.NaN},r.exists=function(h,u){new c(h,u,r.exists,!0).to.exist},r.notExists=function(h,u){new c(h,u,r.notExists,!0).to.not.exist},r.isUndefined=function(h,u){new c(h,u,r.isUndefined,!0).to.equal(void 0)},r.isDefined=function(h,u){new c(h,u,r.isDefined,!0).to.not.equal(void 0)},r.isFunction=function(h,u){new c(h,u,r.isFunction,!0).to.be.a("function")},r.isNotFunction=function(h,u){new c(h,u,r.isNotFunction,!0).to.not.be.a("function")},r.isObject=function(h,u){new c(h,u,r.isObject,!0).to.be.a("object")},r.isNotObject=function(h,u){new c(h,u,r.isNotObject,!0).to.not.be.a("object")},r.isArray=function(h,u){new c(h,u,r.isArray,!0).to.be.an("array")},r.isNotArray=function(h,u){new c(h,u,r.isNotArray,!0).to.not.be.an("array")},r.isString=function(h,u){new c(h,u,r.isString,!0).to.be.a("string")},r.isNotString=function(h,u){new c(h,u,r.isNotString,!0).to.not.be.a("string")},r.isNumber=function(h,u){new c(h,u,r.isNumber,!0).to.be.a("number")},r.isNotNumber=function(h,u){new c(h,u,r.isNotNumber,!0).to.not.be.a("number")},r.isFinite=function(h,u){new c(h,u,r.isFinite,!0).to.be.finite},r.isBoolean=function(h,u){new c(h,u,r.isBoolean,!0).to.be.a("boolean")},r.isNotBoolean=function(h,u){new c(h,u,r.isNotBoolean,!0).to.not.be.a("boolean")},r.typeOf=function(h,u,d){new c(h,d,r.typeOf,!0).to.be.a(u)},r.notTypeOf=function(h,u,d){new c(h,d,r.notTypeOf,!0).to.not.be.a(u)},r.instanceOf=function(h,u,d){new c(h,d,r.instanceOf,!0).to.be.instanceOf(u)},r.notInstanceOf=function(h,u,d){new c(h,d,r.notInstanceOf,!0).to.not.be.instanceOf(u)},r.include=function(h,u,d){new c(h,d,r.include,!0).include(u)},r.notInclude=function(h,u,d){new c(h,d,r.notInclude,!0).not.include(u)},r.deepInclude=function(h,u,d){new c(h,d,r.deepInclude,!0).deep.include(u)},r.notDeepInclude=function(h,u,d){new c(h,d,r.notDeepInclude,!0).not.deep.include(u)},r.nestedInclude=function(h,u,d){new c(h,d,r.nestedInclude,!0).nested.include(u)},r.notNestedInclude=function(h,u,d){new c(h,d,r.notNestedInclude,!0).not.nested.include(u)},r.deepNestedInclude=function(h,u,d){new c(h,d,r.deepNestedInclude,!0).deep.nested.include(u)},r.notDeepNestedInclude=function(h,u,d){new c(h,d,r.notDeepNestedInclude,!0).not.deep.nested.include(u)},r.ownInclude=function(h,u,d){new c(h,d,r.ownInclude,!0).own.include(u)},r.notOwnInclude=function(h,u,d){new c(h,d,r.notOwnInclude,!0).not.own.include(u)},r.deepOwnInclude=function(h,u,d){new c(h,d,r.deepOwnInclude,!0).deep.own.include(u)},r.notDeepOwnInclude=function(h,u,d){new c(h,d,r.notDeepOwnInclude,!0).not.deep.own.include(u)},r.match=function(h,u,d){new c(h,d,r.match,!0).to.match(u)},r.notMatch=function(h,u,d){new c(h,d,r.notMatch,!0).to.not.match(u)},r.property=function(h,u,d){new c(h,d,r.property,!0).to.have.property(u)},r.notProperty=function(h,u,d){new c(h,d,r.notProperty,!0).to.not.have.property(u)},r.propertyVal=function(h,u,d,v){new c(h,v,r.propertyVal,!0).to.have.property(u,d)},r.notPropertyVal=function(h,u,d,v){new c(h,v,r.notPropertyVal,!0).to.not.have.property(u,d)},r.deepPropertyVal=function(h,u,d,v){new c(h,v,r.deepPropertyVal,!0).to.have.deep.property(u,d)},r.notDeepPropertyVal=function(h,u,d,v){new c(h,v,r.notDeepPropertyVal,!0).to.not.have.deep.property(u,d)},r.ownProperty=function(h,u,d){new c(h,d,r.ownProperty,!0).to.have.own.property(u)},r.notOwnProperty=function(h,u,d){new c(h,d,r.notOwnProperty,!0).to.not.have.own.property(u)},r.ownPropertyVal=function(h,u,d,v){new c(h,v,r.ownPropertyVal,!0).to.have.own.property(u,d)},r.notOwnPropertyVal=function(h,u,d,v){new c(h,v,r.notOwnPropertyVal,!0).to.not.have.own.property(u,d)},r.deepOwnPropertyVal=function(h,u,d,v){new c(h,v,r.deepOwnPropertyVal,!0).to.have.deep.own.property(u,d)},r.notDeepOwnPropertyVal=function(h,u,d,v){new c(h,v,r.notDeepOwnPropertyVal,!0).to.not.have.deep.own.property(u,d)},r.nestedProperty=function(h,u,d){new c(h,d,r.nestedProperty,!0).to.have.nested.property(u)},r.notNestedProperty=function(h,u,d){new c(h,d,r.notNestedProperty,!0).to.not.have.nested.property(u)},r.nestedPropertyVal=function(h,u,d,v){new c(h,v,r.nestedPropertyVal,!0).to.have.nested.property(u,d)},r.notNestedPropertyVal=function(h,u,d,v){new c(h,v,r.notNestedPropertyVal,!0).to.not.have.nested.property(u,d)},r.deepNestedPropertyVal=function(h,u,d,v){new c(h,v,r.deepNestedPropertyVal,!0).to.have.deep.nested.property(u,d)},r.notDeepNestedPropertyVal=function(h,u,d,v){new c(h,v,r.notDeepNestedPropertyVal,!0).to.not.have.deep.nested.property(u,d)},r.lengthOf=function(h,u,d){new c(h,d,r.lengthOf,!0).to.have.lengthOf(u)},r.hasAnyKeys=function(h,u,d){new c(h,d,r.hasAnyKeys,!0).to.have.any.keys(u)},r.hasAllKeys=function(h,u,d){new c(h,d,r.hasAllKeys,!0).to.have.all.keys(u)},r.containsAllKeys=function(h,u,d){new c(h,d,r.containsAllKeys,!0).to.contain.all.keys(u)},r.doesNotHaveAnyKeys=function(h,u,d){new c(h,d,r.doesNotHaveAnyKeys,!0).to.not.have.any.keys(u)},r.doesNotHaveAllKeys=function(h,u,d){new c(h,d,r.doesNotHaveAllKeys,!0).to.not.have.all.keys(u)},r.hasAnyDeepKeys=function(h,u,d){new c(h,d,r.hasAnyDeepKeys,!0).to.have.any.deep.keys(u)},r.hasAllDeepKeys=function(h,u,d){new c(h,d,r.hasAllDeepKeys,!0).to.have.all.deep.keys(u)},r.containsAllDeepKeys=function(h,u,d){new c(h,d,r.containsAllDeepKeys,!0).to.contain.all.deep.keys(u)},r.doesNotHaveAnyDeepKeys=function(h,u,d){new c(h,d,r.doesNotHaveAnyDeepKeys,!0).to.not.have.any.deep.keys(u)},r.doesNotHaveAllDeepKeys=function(h,u,d){new c(h,d,r.doesNotHaveAllDeepKeys,!0).to.not.have.all.deep.keys(u)},r.throws=function(h,u,d,v){(typeof u=="string"||u instanceof RegExp)&&(d=u,u=null);var m=new c(h,v,r.throws,!0).to.throw(u,d);return p(m,"object")},r.doesNotThrow=function(h,u,d,v){(typeof u=="string"||u instanceof RegExp)&&(d=u,u=null),new c(h,v,r.doesNotThrow,!0).to.not.throw(u,d)},r.operator=function(h,u,d,v){var m;switch(u){case"==":m=h==d;break;case"===":m=h===d;break;case">":m=h>d;break;case">=":m=h>=d;break;case"<":m=h<d;break;case"<=":m=h<=d;break;case"!=":m=h!=d;break;case"!==":m=h!==d;break;default:throw v=v&&v+": ",new o.AssertionError(v+'Invalid operator "'+u+'"',void 0,r.operator)}var g=new c(m,v,r.operator,!0);g.assert(p(g,"object")===!0,"expected "+a.inspect(h)+" to be "+u+" "+a.inspect(d),"expected "+a.inspect(h)+" to not be "+u+" "+a.inspect(d))},r.closeTo=function(h,u,d,v){new c(h,v,r.closeTo,!0).to.be.closeTo(u,d)},r.approximately=function(h,u,d,v){new c(h,v,r.approximately,!0).to.be.approximately(u,d)},r.sameMembers=function(h,u,d){new c(h,d,r.sameMembers,!0).to.have.same.members(u)},r.notSameMembers=function(h,u,d){new c(h,d,r.notSameMembers,!0).to.not.have.same.members(u)},r.sameDeepMembers=function(h,u,d){new c(h,d,r.sameDeepMembers,!0).to.have.same.deep.members(u)},r.notSameDeepMembers=function(h,u,d){new c(h,d,r.notSameDeepMembers,!0).to.not.have.same.deep.members(u)},r.sameOrderedMembers=function(h,u,d){new c(h,d,r.sameOrderedMembers,!0).to.have.same.ordered.members(u)},r.notSameOrderedMembers=function(h,u,d){new c(h,d,r.notSameOrderedMembers,!0).to.not.have.same.ordered.members(u)},r.sameDeepOrderedMembers=function(h,u,d){new c(h,d,r.sameDeepOrderedMembers,!0).to.have.same.deep.ordered.members(u)},r.notSameDeepOrderedMembers=function(h,u,d){new c(h,d,r.notSameDeepOrderedMembers,!0).to.not.have.same.deep.ordered.members(u)},r.includeMembers=function(h,u,d){new c(h,d,r.includeMembers,!0).to.include.members(u)},r.notIncludeMembers=function(h,u,d){new c(h,d,r.notIncludeMembers,!0).to.not.include.members(u)},r.includeDeepMembers=function(h,u,d){new c(h,d,r.includeDeepMembers,!0).to.include.deep.members(u)},r.notIncludeDeepMembers=function(h,u,d){new c(h,d,r.notIncludeDeepMembers,!0).to.not.include.deep.members(u)},r.includeOrderedMembers=function(h,u,d){new c(h,d,r.includeOrderedMembers,!0).to.include.ordered.members(u)},r.notIncludeOrderedMembers=function(h,u,d){new c(h,d,r.notIncludeOrderedMembers,!0).to.not.include.ordered.members(u)},r.includeDeepOrderedMembers=function(h,u,d){new c(h,d,r.includeDeepOrderedMembers,!0).to.include.deep.ordered.members(u)},r.notIncludeDeepOrderedMembers=function(h,u,d){new c(h,d,r.notIncludeDeepOrderedMembers,!0).to.not.include.deep.ordered.members(u)},r.oneOf=function(h,u,d){new c(h,d,r.oneOf,!0).to.be.oneOf(u)},r.changes=function(h,u,d,v){arguments.length===3&&typeof u=="function"&&(v=d,d=null),new c(h,v,r.changes,!0).to.change(u,d)},r.changesBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(h,m,r.changesBy,!0).to.change(u,d).by(v)},r.doesNotChange=function(h,u,d,v){return arguments.length===3&&typeof u=="function"&&(v=d,d=null),new c(h,v,r.doesNotChange,!0).to.not.change(u,d)},r.changesButNotBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(h,m,r.changesButNotBy,!0).to.change(u,d).but.not.by(v)},r.increases=function(h,u,d,v){return arguments.length===3&&typeof u=="function"&&(v=d,d=null),new c(h,v,r.increases,!0).to.increase(u,d)},r.increasesBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(h,m,r.increasesBy,!0).to.increase(u,d).by(v)},r.doesNotIncrease=function(h,u,d,v){return arguments.length===3&&typeof u=="function"&&(v=d,d=null),new c(h,v,r.doesNotIncrease,!0).to.not.increase(u,d)},r.increasesButNotBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(h,m,r.increasesButNotBy,!0).to.increase(u,d).but.not.by(v)},r.decreases=function(h,u,d,v){return arguments.length===3&&typeof u=="function"&&(v=d,d=null),new c(h,v,r.decreases,!0).to.decrease(u,d)},r.decreasesBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(h,m,r.decreasesBy,!0).to.decrease(u,d).by(v)},r.doesNotDecrease=function(h,u,d,v){return arguments.length===3&&typeof u=="function"&&(v=d,d=null),new c(h,v,r.doesNotDecrease,!0).to.not.decrease(u,d)},r.doesNotDecreaseBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);return new c(h,m,r.doesNotDecreaseBy,!0).to.not.decrease(u,d).by(v)},r.decreasesButNotBy=function(h,u,d,v,m){if(arguments.length===4&&typeof u=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(h,m,r.decreasesButNotBy,!0).to.decrease(u,d).but.not.by(v)};/*!
 * ### .ifError(object)
 *
 * Asserts if value is not a false value, and throws if it is a true value.
 * This is added to allow for chai to be a drop-in replacement for Node's
 * assert class.
 *
 *     var err = new Error('I am a custom error');
 *     assert.ifError(err); // Rethrows err!
 *
 * @name ifError
 * @param {Object} object
 * @namespace Assert
 * @api public
 */r.ifError=function(h){if(h)throw h},r.isExtensible=function(h,u){new c(h,u,r.isExtensible,!0).to.be.extensible},r.isNotExtensible=function(h,u){new c(h,u,r.isNotExtensible,!0).to.not.be.extensible},r.isSealed=function(h,u){new c(h,u,r.isSealed,!0).to.be.sealed},r.isNotSealed=function(h,u){new c(h,u,r.isNotSealed,!0).to.not.be.sealed},r.isFrozen=function(h,u){new c(h,u,r.isFrozen,!0).to.be.frozen},r.isNotFrozen=function(h,u){new c(h,u,r.isNotFrozen,!0).to.not.be.frozen},r.isEmpty=function(h,u){new c(h,u,r.isEmpty,!0).to.be.empty},r.isNotEmpty=function(h,u){new c(h,u,r.isNotEmpty,!0).to.not.be.empty};/*!
 * Aliases.
 */(function h(u,d){return r[d]=r[u],h})("isOk","ok")("isNotOk","notOk")("throws","throw")("throws","Throw")("isExtensible","extensible")("isNotExtensible","notExtensible")("isSealed","sealed")("isNotSealed","notSealed")("isFrozen","frozen")("isNotFrozen","notFrozen")("isEmpty","empty")("isNotEmpty","notEmpty")}}),"../node_modules/chai/lib/chai/interface/expect.js":(f=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(o,a){o.expect=function(c,p){return new o.Assertion(c,p)},o.expect.fail=function(c,p,r,h){throw arguments.length<2&&(r=c,c=void 0),r=r||"expect.fail()",new o.AssertionError(r,{actual:c,expected:p,operator:h},o.expect.fail)}}}),"../node_modules/chai/lib/chai/interface/should.js":(f=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(o,a){var c=o.Assertion;function p(){function r(){return this instanceof String||this instanceof Number||this instanceof Boolean||typeof Symbol=="function"&&this instanceof Symbol||typeof BigInt=="function"&&this instanceof BigInt?new c(this.valueOf(),null,r):new c(this,null,r)}function h(d){Object.defineProperty(this,"should",{value:d,enumerable:!0,configurable:!0,writable:!0})}Object.defineProperty(Object.prototype,"should",{set:h,get:r,configurable:!0});var u={};return u.fail=function(d,v,m,g){throw arguments.length<2&&(m=d,d=void 0),m=m||"should.fail()",new o.AssertionError(m,{actual:d,expected:v,operator:g},u.fail)},u.equal=function(d,v,m){new c(d,m).to.equal(v)},u.Throw=function(d,v,m,g){new c(d,g).to.Throw(v,m)},u.exist=function(d,v){new c(d,v).to.exist},u.not={},u.not.equal=function(d,v,m){new c(d,m).to.not.equal(v)},u.not.Throw=function(d,v,m,g){new c(d,g).to.not.Throw(v,m)},u.not.exist=function(d,v){new c(d,v).to.not.exist},u.throw=u.Throw,u.not.throw=u.not.Throw,u}o.should=p,o.Should=p}}),"../node_modules/chai/lib/chai/utils/addChainableMethod.js":((f,o,a)=>{/*!
 * Chai - addChainingMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=a("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=a("../node_modules/chai/lib/chai.js"),r=a("../node_modules/chai/lib/chai/utils/flag.js"),h=a("../node_modules/chai/lib/chai/utils/proxify.js"),u=a("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Module variables
 */var d=typeof Object.setPrototypeOf=="function",v=function(){},m=Object.getOwnPropertyNames(v).filter(function(_){var x=Object.getOwnPropertyDescriptor(v,_);return typeof x!="object"?!0:!x.configurable}),g=Function.prototype.call,y=Function.prototype.apply;f.exports=function(x,w,M,T){typeof T!="function"&&(T=function(){});var U={method:M,chainingBehavior:T};x.__methods||(x.__methods={}),x.__methods[w]=U,Object.defineProperty(x,w,{get:function(){U.chainingBehavior.call(this);var b=function(){r(this,"lockSsfi")||r(this,"ssfi",b);var z=U.method.apply(this,arguments);if(z!==void 0)return z;var V=new p.Assertion;return u(this,V),V};if(c(b,w,!0),d){var S=Object.create(this);S.call=g,S.apply=y,Object.setPrototypeOf(b,S)}else{var I=Object.getOwnPropertyNames(x);I.forEach(function(z){if(m.indexOf(z)===-1){var V=Object.getOwnPropertyDescriptor(x,z);Object.defineProperty(b,z,V)}})}return u(this,b),h(b)},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/addLengthGuard.js":(f=>{var o=Object.getOwnPropertyDescriptor(function(){},"length");/*!
 * Chai - addLengthGuard utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(c,p,r){return o.configurable&&Object.defineProperty(c,"length",{get:function(){throw Error(r?"Invalid Chai property: "+p+'.length. Due to a compatibility issue, "length" cannot directly follow "'+p+'". Use "'+p+'.lengthOf" instead.':"Invalid Chai property: "+p+'.length. See docs for proper usage of "'+p+'".')}}),c}}),"../node_modules/chai/lib/chai/utils/addMethod.js":((f,o,a)=>{/*!
 * Chai - addMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=a("../node_modules/chai/lib/chai.js"),r=a("../node_modules/chai/lib/chai/utils/flag.js"),h=a("../node_modules/chai/lib/chai/utils/proxify.js"),u=a("../node_modules/chai/lib/chai/utils/transferFlags.js");f.exports=function(v,m,g){var y=function(){r(this,"lockSsfi")||r(this,"ssfi",y);var _=g.apply(this,arguments);if(_!==void 0)return _;var x=new p.Assertion;return u(this,x),x};c(y,m,!1),v[m]=h(y,m)}}),"../node_modules/chai/lib/chai/utils/addProperty.js":((f,o,a)=>{/*!
 * Chai - addProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/chai/lib/chai.js"),p=a("../node_modules/chai/lib/chai/utils/flag.js"),r=a("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),h=a("../node_modules/chai/lib/chai/utils/transferFlags.js");f.exports=function(d,v,m){m=m===void 0?function(){}:m,Object.defineProperty(d,v,{get:function g(){!r()&&!p(this,"lockSsfi")&&p(this,"ssfi",g);var y=m.call(this);if(y!==void 0)return y;var _=new c.Assertion;return h(this,_),_},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/compareByInspect.js":((f,o,a)=>{/*!
 * Chai - compareByInspect utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=a("../node_modules/chai/lib/chai/utils/inspect.js");f.exports=function(r,h){return c(r)<c(h)?-1:1}}),"../node_modules/chai/lib/chai/utils/expectTypes.js":((f,o,a)=>{/*!
 * Chai - expectTypes utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/assertion-error/index.js"),p=a("../node_modules/chai/lib/chai/utils/flag.js"),r=a("../node_modules/type-detect/type-detect.js");f.exports=function(u,d){var v=p(u,"message"),m=p(u,"ssfi");v=v?v+": ":"",u=p(u,"object"),d=d.map(function(_){return _.toLowerCase()}),d.sort();var g=d.map(function(_,x){var w=~["a","e","i","o","u"].indexOf(_.charAt(0))?"an":"a",M=d.length>1&&x===d.length-1?"or ":"";return M+w+" "+_}).join(", "),y=r(u).toLowerCase();if(!d.some(function(_){return y===_}))throw new c(v+"object tested must be "+g+", but "+y+" given",void 0,m)}}),"../node_modules/chai/lib/chai/utils/flag.js":(f=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(a,c,p){var r=a.__flags||(a.__flags=Object.create(null));if(arguments.length===3)r[c]=p;else return r[c]}}),"../node_modules/chai/lib/chai/utils/getActual.js":(f=>{/*!
 * Chai - getActual utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(a,c){return c.length>4?c[4]:a._obj}}),"../node_modules/chai/lib/chai/utils/getMessage.js":((f,o,a)=>{/*!
 * Chai - message composition utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=a("../node_modules/chai/lib/chai/utils/flag.js"),p=a("../node_modules/chai/lib/chai/utils/getActual.js"),r=a("../node_modules/chai/lib/chai/utils/objDisplay.js");f.exports=function(u,d){var v=c(u,"negate"),m=c(u,"object"),g=d[3],y=p(u,d),_=v?d[2]:d[1],x=c(u,"message");return typeof _=="function"&&(_=_()),_=_||"",_=_.replace(/#\{this\}/g,function(){return r(m)}).replace(/#\{act\}/g,function(){return r(y)}).replace(/#\{exp\}/g,function(){return r(g)}),x?x+": "+_:_}}),"../node_modules/chai/lib/chai/utils/getOperator.js":((f,o,a)=>{var c=a("../node_modules/type-detect/type-detect.js"),p=a("../node_modules/chai/lib/chai/utils/flag.js");function r(h){var u=c(h),d=["Array","Object","function"];return d.indexOf(u)!==-1}f.exports=function(u,d){var v=p(u,"operator"),m=p(u,"negate"),g=d[3],y=m?d[2]:d[1];if(v)return v;if(typeof y=="function"&&(y=y()),y=y||"",!!y&&!/\shave\s/.test(y)){var _=r(g);return/\snot\s/.test(y)?_?"notDeepStrictEqual":"notStrictEqual":_?"deepStrictEqual":"strictEqual"}}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js":((f,o,a)=>{/*!
 * Chai - getOwnEnumerableProperties utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=a("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");f.exports=function(r){return Object.keys(r).concat(c(r))}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js":(f=>{/*!
 * Chai - getOwnEnumerablePropertySymbols utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(a){return typeof Object.getOwnPropertySymbols!="function"?[]:Object.getOwnPropertySymbols(a).filter(function(c){return Object.getOwnPropertyDescriptor(a,c).enumerable})}}),"../node_modules/chai/lib/chai/utils/getProperties.js":(f=>{/*!
 * Chai - getProperties utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(a){var c=Object.getOwnPropertyNames(a);function p(h){c.indexOf(h)===-1&&c.push(h)}for(var r=Object.getPrototypeOf(a);r!==null;)Object.getOwnPropertyNames(r).forEach(p),r=Object.getPrototypeOf(r);return c}}),"../node_modules/chai/lib/chai/utils/index.js":((f,o,a)=>{/*!
 * chai
 * Copyright(c) 2011 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Dependencies that are used for multiple exports are required here only once
 */var c=a("../node_modules/pathval/index.js");/*!
 * test utility
 */o.test=a("../node_modules/chai/lib/chai/utils/test.js");/*!
 * type utility
 */o.type=a("../node_modules/type-detect/type-detect.js");/*!
 * expectTypes utility
 */o.expectTypes=a("../node_modules/chai/lib/chai/utils/expectTypes.js");/*!
 * message utility
 */o.getMessage=a("../node_modules/chai/lib/chai/utils/getMessage.js");/*!
 * actual utility
 */o.getActual=a("../node_modules/chai/lib/chai/utils/getActual.js");/*!
 * Inspect util
 */o.inspect=a("../node_modules/chai/lib/chai/utils/inspect.js");/*!
 * Object Display util
 */o.objDisplay=a("../node_modules/chai/lib/chai/utils/objDisplay.js");/*!
 * Flag utility
 */o.flag=a("../node_modules/chai/lib/chai/utils/flag.js");/*!
 * Flag transferring utility
 */o.transferFlags=a("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Deep equal utility
 */o.eql=a("../node_modules/deep-eql/index.js");/*!
 * Deep path info
 */o.getPathInfo=c.getPathInfo;/*!
 * Check if a property exists
 */o.hasProperty=c.hasProperty;/*!
 * Function name
 */o.getName=a("../node_modules/get-func-name/index.js");/*!
 * add Property
 */o.addProperty=a("../node_modules/chai/lib/chai/utils/addProperty.js");/*!
 * add Method
 */o.addMethod=a("../node_modules/chai/lib/chai/utils/addMethod.js");/*!
 * overwrite Property
 */o.overwriteProperty=a("../node_modules/chai/lib/chai/utils/overwriteProperty.js");/*!
 * overwrite Method
 */o.overwriteMethod=a("../node_modules/chai/lib/chai/utils/overwriteMethod.js");/*!
 * Add a chainable method
 */o.addChainableMethod=a("../node_modules/chai/lib/chai/utils/addChainableMethod.js");/*!
 * Overwrite chainable method
 */o.overwriteChainableMethod=a("../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js");/*!
 * Compare by inspect method
 */o.compareByInspect=a("../node_modules/chai/lib/chai/utils/compareByInspect.js");/*!
 * Get own enumerable property symbols method
 */o.getOwnEnumerablePropertySymbols=a("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");/*!
 * Get own enumerable properties method
 */o.getOwnEnumerableProperties=a("../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js");/*!
 * Checks error against a given set of criteria
 */o.checkError=a("../node_modules/check-error/index.js");/*!
 * Proxify util
 */o.proxify=a("../node_modules/chai/lib/chai/utils/proxify.js");/*!
 * addLengthGuard util
 */o.addLengthGuard=a("../node_modules/chai/lib/chai/utils/addLengthGuard.js");/*!
 * isProxyEnabled helper
 */o.isProxyEnabled=a("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * isNaN method
 */o.isNaN=a("../node_modules/chai/lib/chai/utils/isNaN.js");/*!
 * getOperator method
 */o.getOperator=a("../node_modules/chai/lib/chai/utils/getOperator.js")}),"../node_modules/chai/lib/chai/utils/inspect.js":((f,o,a)=>{a("../node_modules/get-func-name/index.js");var c=a("../node_modules/loupe/loupe.js"),p=a("../node_modules/chai/lib/chai/config.js");f.exports=r;function r(h,u,d,v){var m={colors:v,depth:typeof d>"u"?2:d,showHidden:u,truncate:p.truncateThreshold?p.truncateThreshold:1/0};return c.inspect(h,m)}}),"../node_modules/chai/lib/chai/utils/isNaN.js":(f=>{/*!
 * Chai - isNaN utility
 * Copyright(c) 2012-2015 Sakthipriyan Vairamani <thechargingvolcano@gmail.com>
 * MIT Licensed
 */function o(a){return a!==a}f.exports=Number.isNaN||o}),"../node_modules/chai/lib/chai/utils/isProxyEnabled.js":((f,o,a)=>{var c=a("../node_modules/chai/lib/chai/config.js");/*!
 * Chai - isProxyEnabled helper
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(){return c.useProxy&&typeof Proxy<"u"&&typeof Reflect<"u"}}),"../node_modules/chai/lib/chai/utils/objDisplay.js":((f,o,a)=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=a("../node_modules/chai/lib/chai/utils/inspect.js"),p=a("../node_modules/chai/lib/chai/config.js");f.exports=function(h){var u=c(h),d=Object.prototype.toString.call(h);if(p.truncateThreshold&&u.length>=p.truncateThreshold){if(d==="[object Function]")return!h.name||h.name===""?"[Function]":"[Function: "+h.name+"]";if(d==="[object Array]")return"[ Array("+h.length+") ]";if(d==="[object Object]"){var v=Object.keys(h),m=v.length>2?v.splice(0,2).join(", ")+", ...":v.join(", ");return"{ Object ("+m+") }"}else return u}else return u}}),"../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js":((f,o,a)=>{/*!
 * Chai - overwriteChainableMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/chai/lib/chai.js"),p=a("../node_modules/chai/lib/chai/utils/transferFlags.js");f.exports=function(h,u,d,v){var m=h.__methods[u],g=m.chainingBehavior;m.chainingBehavior=function(){var x=v(g).call(this);if(x!==void 0)return x;var w=new c.Assertion;return p(this,w),w};var y=m.method;m.method=function(){var x=d(y).apply(this,arguments);if(x!==void 0)return x;var w=new c.Assertion;return p(this,w),w}}}),"../node_modules/chai/lib/chai/utils/overwriteMethod.js":((f,o,a)=>{/*!
 * Chai - overwriteMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=a("../node_modules/chai/lib/chai.js"),r=a("../node_modules/chai/lib/chai/utils/flag.js"),h=a("../node_modules/chai/lib/chai/utils/proxify.js"),u=a("../node_modules/chai/lib/chai/utils/transferFlags.js");f.exports=function(v,m,g){var y=v[m],_=function(){throw new Error(m+" is not a function")};y&&typeof y=="function"&&(_=y);var x=function(){r(this,"lockSsfi")||r(this,"ssfi",x);var w=r(this,"lockSsfi");r(this,"lockSsfi",!0);var M=g(_).apply(this,arguments);if(r(this,"lockSsfi",w),M!==void 0)return M;var T=new p.Assertion;return u(this,T),T};c(x,m,!1),v[m]=h(x,m)}}),"../node_modules/chai/lib/chai/utils/overwriteProperty.js":((f,o,a)=>{/*!
 * Chai - overwriteProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/chai/lib/chai.js"),p=a("../node_modules/chai/lib/chai/utils/flag.js"),r=a("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),h=a("../node_modules/chai/lib/chai/utils/transferFlags.js");f.exports=function(d,v,m){var g=Object.getOwnPropertyDescriptor(d,v),y=function(){};g&&typeof g.get=="function"&&(y=g.get),Object.defineProperty(d,v,{get:function _(){!r()&&!p(this,"lockSsfi")&&p(this,"ssfi",_);var x=p(this,"lockSsfi");p(this,"lockSsfi",!0);var w=m(y).call(this);if(p(this,"lockSsfi",x),w!==void 0)return w;var M=new c.Assertion;return h(this,M),M},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/proxify.js":((f,o,a)=>{var c=a("../node_modules/chai/lib/chai/config.js"),p=a("../node_modules/chai/lib/chai/utils/flag.js"),r=a("../node_modules/chai/lib/chai/utils/getProperties.js"),h=a("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * Chai - proxify utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var u=["__flags","__methods","_obj","assert"];f.exports=function(m,g){return h()?new Proxy(m,{get:function y(_,x){if(typeof x=="string"&&c.proxyExcludedKeys.indexOf(x)===-1&&!Reflect.has(_,x)){if(g)throw Error("Invalid Chai property: "+g+"."+x+'. See docs for proper usage of "'+g+'".');var w=null,M=4;throw r(_).forEach(function(T){if(!Object.prototype.hasOwnProperty(T)&&u.indexOf(T)===-1){var U=d(x,T,M);U<M&&(w=T,M=U)}}),Error(w!==null?"Invalid Chai property: "+x+'. Did you mean "'+w+'"?':"Invalid Chai property: "+x)}return u.indexOf(x)===-1&&!p(_,"lockSsfi")&&p(_,"ssfi",y),Reflect.get(_,x)}}):m};function d(v,m,g){if(Math.abs(v.length-m.length)>=g)return g;for(var y=[],_=0;_<=v.length;_++)y[_]=Array(m.length+1).fill(0),y[_][0]=_;for(var x=0;x<m.length;x++)y[0][x]=x;for(var _=1;_<=v.length;_++)for(var w=v.charCodeAt(_-1),x=1;x<=m.length;x++){if(Math.abs(_-x)>=g){y[_][x]=g;continue}y[_][x]=Math.min(y[_-1][x]+1,y[_][x-1]+1,y[_-1][x-1]+(w===m.charCodeAt(x-1)?0:1))}return y[v.length][m.length]}}),"../node_modules/chai/lib/chai/utils/test.js":((f,o,a)=>{/*!
 * Chai - test utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=a("../node_modules/chai/lib/chai/utils/flag.js");f.exports=function(r,h){var u=c(r,"negate"),d=h[0];return u?!d:d}}),"../node_modules/chai/lib/chai/utils/transferFlags.js":(f=>{/*!
 * Chai - transferFlags utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */f.exports=function(a,c,p){var r=a.__flags||(a.__flags=Object.create(null));c.__flags||(c.__flags=Object.create(null)),p=arguments.length===3?p:!0;for(var h in r)(p||h!=="object"&&h!=="ssfi"&&h!=="lockSsfi"&&h!="message")&&(c.__flags[h]=r[h])}}),"../node_modules/check-error/index.js":(f=>{function o(d,v){return v instanceof Error&&d===v}function a(d,v){return v instanceof Error?d.constructor===v.constructor||d instanceof v.constructor:v.prototype instanceof Error||v===Error?d.constructor===v||d instanceof v:!1}function c(d,v){var m=typeof d=="string"?d:d.message;return v instanceof RegExp?v.test(m):typeof v=="string"?m.indexOf(v)!==-1:!1}var p=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\(\/]+)/;function r(d){var v="";if(typeof d.name>"u"){var m=String(d).match(p);m&&(v=m[1])}else v=d.name;return v}function h(d){var v=d;return d instanceof Error?v=r(d.constructor):typeof d=="function"&&(v=r(d).trim()||r(new d)),v}function u(d){var v="";return d&&d.message?v=d.message:typeof d=="string"&&(v=d),v}f.exports={compatibleInstance:o,compatibleConstructor:a,compatibleMessage:c,getMessage:u,getConstructorName:h}}),"../node_modules/decode-uri-component/index.js":(f=>{var o="%[a-f0-9]{2}",a=new RegExp("("+o+")|([^%]+?)","gi"),c=new RegExp("("+o+")+","gi");function p(u,d){try{return[decodeURIComponent(u.join(""))]}catch{}if(u.length===1)return u;d=d||1;var v=u.slice(0,d),m=u.slice(d);return Array.prototype.concat.call([],p(v),p(m))}function r(u){try{return decodeURIComponent(u)}catch{for(var d=u.match(a)||[],v=1;v<d.length;v++)u=p(d,v).join(""),d=u.match(a)||[];return u}}function h(u){for(var d={"%FE%FF":"��","%FF%FE":"��"},v=c.exec(u);v;){try{d[v[0]]=decodeURIComponent(v[0])}catch{var m=r(v[0]);m!==v[0]&&(d[v[0]]=m)}v=c.exec(u)}d["%C2"]="�";for(var g=Object.keys(d),y=0;y<g.length;y++){var _=g[y];u=u.replace(new RegExp(_,"g"),d[_])}return u}f.exports=function(u){if(typeof u!="string")throw new TypeError("Expected `encodedURI` to be of type `string`, got `"+typeof u+"`");try{return u=u.replace(/\+/g," "),decodeURIComponent(u)}catch{return h(u)}}}),"../node_modules/deep-eql/index.js":((f,o,a)=>{/*!
 * deep-eql
 * Copyright(c) 2013 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=a("../node_modules/type-detect/type-detect.js");function p(){this._key="chai/deep-eql__"+Math.random()+Date.now()}p.prototype={get:function(L){return L[this._key]},set:function(L,k){Object.isExtensible(L)&&Object.defineProperty(L,this._key,{value:k,configurable:!0})}};var r=typeof WeakMap=="function"?WeakMap:p;/*!
 * Check to see if the MemoizeMap has recorded a result of the two operands
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @returns {Boolean|null} result
*/function h(A,L,k){if(!k||z(A)||z(L))return null;var B=k.get(A);if(B){var Z=B.get(L);if(typeof Z=="boolean")return Z}return null}/*!
 * Set the result of the equality into the MemoizeMap
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @param {Boolean} result
*/function u(A,L,k,B){if(!(!k||z(A)||z(L))){var Z=k.get(A);Z?Z.set(L,B):(Z=new r,Z.set(L,B),k.set(A,Z))}}/*!
 * Primary Export
 */f.exports=d,f.exports.MemoizeMap=r;function d(A,L,k){if(k&&k.comparator)return m(A,L,k);var B=v(A,L);return B!==null?B:m(A,L,k)}function v(A,L){return A===L?A!==0||1/A===1/L:A!==A&&L!==L?!0:z(A)||z(L)?!1:null}/*!
 * The main logic of the `deepEqual` function.
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Object} [options] (optional) Additional options
 * @param {Array} [options.comparator] (optional) Override default algorithm, determining custom equality.
 * @param {Array} [options.memoize] (optional) Provide a custom memoization object which will cache the results of
    complex objects for a speed boost. By passing `false` you can disable memoization, but this will cause circular
    references to blow the stack.
 * @return {Boolean} equal match
*/function m(A,L,k){k=k||{},k.memoize=k.memoize===!1?!1:k.memoize||new r;var B=k&&k.comparator,Z=h(A,L,k.memoize);if(Z!==null)return Z;var le=h(L,A,k.memoize);if(le!==null)return le;if(B){var fe=B(A,L);if(fe===!1||fe===!0)return u(A,L,k.memoize,fe),fe;var re=v(A,L);if(re!==null)return re}var de=c(A);if(de!==c(L))return u(A,L,k.memoize,!1),!1;u(A,L,k.memoize,!0);var ne=g(A,L,de,k);return u(A,L,k.memoize,ne),ne}function g(A,L,k,B){switch(k){case"String":case"Number":case"Boolean":case"Date":return d(A.valueOf(),L.valueOf());case"Promise":case"Symbol":case"function":case"WeakMap":case"WeakSet":return A===L;case"Error":return S(A,L,["name","message","code"],B);case"Arguments":case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float32Array":case"Float64Array":case"Array":return x(A,L,B);case"RegExp":return y(A,L);case"Generator":return w(A,L,B);case"DataView":return x(new Uint8Array(A.buffer),new Uint8Array(L.buffer),B);case"ArrayBuffer":return x(new Uint8Array(A),new Uint8Array(L),B);case"Set":return _(A,L,B);case"Map":return _(A,L,B);case"Temporal.PlainDate":case"Temporal.PlainTime":case"Temporal.PlainDateTime":case"Temporal.Instant":case"Temporal.ZonedDateTime":case"Temporal.PlainYearMonth":case"Temporal.PlainMonthDay":return A.equals(L);case"Temporal.Duration":return A.total("nanoseconds")===L.total("nanoseconds");case"Temporal.TimeZone":case"Temporal.Calendar":return A.toString()===L.toString();default:return I(A,L,B)}}/*!
 * Compare two Regular Expressions for equality.
 *
 * @param {RegExp} leftHandOperand
 * @param {RegExp} rightHandOperand
 * @return {Boolean} result
 */function y(A,L){return A.toString()===L.toString()}/*!
 * Compare two Sets/Maps for equality. Faster than other equality functions.
 *
 * @param {Set} leftHandOperand
 * @param {Set} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function _(A,L,k){if(A.size!==L.size)return!1;if(A.size===0)return!0;var B=[],Z=[];return A.forEach(function(fe,re){B.push([fe,re])}),L.forEach(function(fe,re){Z.push([fe,re])}),x(B.sort(),Z.sort(),k)}/*!
 * Simple equality for flat iterable objects such as Arrays, TypedArrays or Node.js buffers.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function x(A,L,k){var B=A.length;if(B!==L.length)return!1;if(B===0)return!0;for(var Z=-1;++Z<B;)if(d(A[Z],L[Z],k)===!1)return!1;return!0}/*!
 * Simple equality for generator objects such as those returned by generator functions.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function w(A,L,k){return x(U(A),U(L),k)}/*!
 * Determine if the given object has an @@iterator function.
 *
 * @param {Object} target
 * @return {Boolean} `true` if the object has an @@iterator function.
 */function M(A){return typeof Symbol<"u"&&typeof A=="object"&&typeof Symbol.iterator<"u"&&typeof A[Symbol.iterator]=="function"}/*!
 * Gets all iterator entries from the given Object. If the Object has no @@iterator function, returns an empty array.
 * This will consume the iterator - which could have side effects depending on the @@iterator implementation.
 *
 * @param {Object} target
 * @returns {Array} an array of entries from the @@iterator function
 */function T(A){if(M(A))try{return U(A[Symbol.iterator]())}catch{return[]}return[]}/*!
 * Gets all entries from a Generator. This will consume the generator - which could have side effects.
 *
 * @param {Generator} target
 * @returns {Array} an array of entries from the Generator.
 */function U(A){for(var L=A.next(),k=[L.value];L.done===!1;)L=A.next(),k.push(L.value);return k}/*!
 * Gets all own and inherited enumerable keys from a target.
 *
 * @param {Object} target
 * @returns {Array} an array of own and inherited enumerable keys from the target.
 */function P(A){var L=[];for(var k in A)L.push(k);return L}function b(A){for(var L=[],k=Object.getOwnPropertySymbols(A),B=0;B<k.length;B+=1){var Z=k[B];Object.getOwnPropertyDescriptor(A,Z).enumerable&&L.push(Z)}return L}/*!
 * Determines if two objects have matching values, given a set of keys. Defers to deepEqual for the equality check of
 * each key. If any value of the given key is not equal, the function will return false (early).
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Array} keys An array of keys to compare the values of leftHandOperand and rightHandOperand against
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function S(A,L,k,B){var Z=k.length;if(Z===0)return!0;for(var le=0;le<Z;le+=1)if(d(A[k[le]],L[k[le]],B)===!1)return!1;return!0}/*!
 * Recursively check the equality of two Objects. Once basic sameness has been established it will defer to `deepEqual`
 * for each enumerable key in the object.
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function I(A,L,k){var B=P(A),Z=P(L),le=b(A),fe=b(L);if(B=B.concat(le),Z=Z.concat(fe),B.length&&B.length===Z.length)return x(V(B).sort(),V(Z).sort())===!1?!1:S(A,L,B,k);var re=T(A),de=T(L);return re.length&&re.length===de.length?(re.sort(),de.sort(),x(re,de,k)):B.length===0&&re.length===0&&Z.length===0&&de.length===0}/*!
 * Returns true if the argument is a primitive.
 *
 * This intentionally returns true for all objects that can be compared by reference,
 * including functions and symbols.
 *
 * @param {Mixed} value
 * @return {Boolean} result
 */function z(A){return A===null||typeof A!="object"}function V(A){return A.map(function(k){return typeof k=="symbol"?k.toString():k})}}),"../node_modules/dijkstrajs/dijkstra.js":(f=>{var o={single_source_shortest_paths:function(a,c,p){var r={},h={};h[c]=0;var u=o.PriorityQueue.make();u.push(c,0);for(var d,v,m,g,y,_,x,w,M;!u.empty();){d=u.pop(),v=d.value,g=d.cost,y=a[v]||{};for(m in y)y.hasOwnProperty(m)&&(_=y[m],x=g+_,w=h[m],M=typeof h[m]>"u",(M||w>x)&&(h[m]=x,u.push(m,x),r[m]=v))}if(typeof p<"u"&&typeof h[p]>"u"){var T=["Could not find a path from ",c," to ",p,"."].join("");throw new Error(T)}return r},extract_shortest_path_from_predecessor_list:function(a,c){for(var p=[],r=c;r;)p.push(r),a[r],r=a[r];return p.reverse(),p},find_path:function(a,c,p){var r=o.single_source_shortest_paths(a,c,p);return o.extract_shortest_path_from_predecessor_list(r,p)},PriorityQueue:{make:function(a){var c=o.PriorityQueue,p={},r;a=a||{};for(r in c)c.hasOwnProperty(r)&&(p[r]=c[r]);return p.queue=[],p.sorter=a.sorter||c.default_sorter,p},default_sorter:function(a,c){return a.cost-c.cost},push:function(a,c){var p={value:a,cost:c};this.queue.push(p),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};f.exports=o}),"../node_modules/encode-utf8/index.js":(f=>{f.exports=function(a){for(var c=[],p=a.length,r=0;r<p;r++){var h=a.charCodeAt(r);if(h>=55296&&h<=56319&&p>r+1){var u=a.charCodeAt(r+1);u>=56320&&u<=57343&&(h=(h-55296)*1024+u-56320+65536,r+=1)}if(h<128){c.push(h);continue}if(h<2048){c.push(h>>6|192),c.push(h&63|128);continue}if(h<55296||h>=57344&&h<65536){c.push(h>>12|224),c.push(h>>6&63|128),c.push(h&63|128);continue}if(h>=65536&&h<=1114111){c.push(h>>18|240),c.push(h>>12&63|128),c.push(h>>6&63|128),c.push(h&63|128);continue}c.push(239,191,189)}return new Uint8Array(c).buffer}}),"../node_modules/eventemitter3/index.js":(f=>{var o=Object.prototype.hasOwnProperty,a="~";function c(){}Object.create&&(c.prototype=Object.create(null),new c().__proto__||(a=!1));function p(d,v,m){this.fn=d,this.context=v,this.once=m||!1}function r(d,v,m,g,y){if(typeof m!="function")throw new TypeError("The listener must be a function");var _=new p(m,g||d,y),x=a?a+v:v;return d._events[x]?d._events[x].fn?d._events[x]=[d._events[x],_]:d._events[x].push(_):(d._events[x]=_,d._eventsCount++),d}function h(d,v){--d._eventsCount===0?d._events=new c:delete d._events[v]}function u(){this._events=new c,this._eventsCount=0}u.prototype.eventNames=function(){var v=[],m,g;if(this._eventsCount===0)return v;for(g in m=this._events)o.call(m,g)&&v.push(a?g.slice(1):g);return Object.getOwnPropertySymbols?v.concat(Object.getOwnPropertySymbols(m)):v},u.prototype.listeners=function(v){var m=a?a+v:v,g=this._events[m];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,_=g.length,x=new Array(_);y<_;y++)x[y]=g[y].fn;return x},u.prototype.listenerCount=function(v){var m=a?a+v:v,g=this._events[m];return g?g.fn?1:g.length:0},u.prototype.emit=function(v,m,g,y,_,x){var w=a?a+v:v;if(!this._events[w])return!1;var M=this._events[w],T=arguments.length,U,P;if(M.fn){switch(M.once&&this.removeListener(v,M.fn,void 0,!0),T){case 1:return M.fn.call(M.context),!0;case 2:return M.fn.call(M.context,m),!0;case 3:return M.fn.call(M.context,m,g),!0;case 4:return M.fn.call(M.context,m,g,y),!0;case 5:return M.fn.call(M.context,m,g,y,_),!0;case 6:return M.fn.call(M.context,m,g,y,_,x),!0}for(P=1,U=new Array(T-1);P<T;P++)U[P-1]=arguments[P];M.fn.apply(M.context,U)}else{var b=M.length,S;for(P=0;P<b;P++)switch(M[P].once&&this.removeListener(v,M[P].fn,void 0,!0),T){case 1:M[P].fn.call(M[P].context);break;case 2:M[P].fn.call(M[P].context,m);break;case 3:M[P].fn.call(M[P].context,m,g);break;case 4:M[P].fn.call(M[P].context,m,g,y);break;default:if(!U)for(S=1,U=new Array(T-1);S<T;S++)U[S-1]=arguments[S];M[P].fn.apply(M[P].context,U)}}return!0},u.prototype.on=function(v,m,g){return r(this,v,m,g,!1)},u.prototype.once=function(v,m,g){return r(this,v,m,g,!0)},u.prototype.removeListener=function(v,m,g,y){var _=a?a+v:v;if(!this._events[_])return this;if(!m)return h(this,_),this;var x=this._events[_];if(x.fn)x.fn===m&&(!y||x.once)&&(!g||x.context===g)&&h(this,_);else{for(var w=0,M=[],T=x.length;w<T;w++)(x[w].fn!==m||y&&!x[w].once||g&&x[w].context!==g)&&M.push(x[w]);M.length?this._events[_]=M.length===1?M[0]:M:h(this,_)}return this},u.prototype.removeAllListeners=function(v){var m;return v?(m=a?a+v:v,this._events[m]&&h(this,m)):(this._events=new c,this._eventsCount=0),this},u.prototype.off=u.prototype.removeListener,u.prototype.addListener=u.prototype.on,u.prefixed=a,u.EventEmitter=u,f.exports=u}),"../node_modules/filter-obj/index.js":(f=>{f.exports=function(o,a){for(var c={},p=Object.keys(o),r=Array.isArray(a),h=0;h<p.length;h++){var u=p[h],d=o[u];(r?a.indexOf(u)!==-1:a(u,d,o))&&(c[u]=d)}return c}}),"../node_modules/get-func-name/index.js":(f=>{var o=Function.prototype.toString,a=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function c(p){if(typeof p!="function")return null;var r="";if(typeof Function.prototype.name>"u"&&typeof p.name>"u"){var h=o.call(p).match(a);h&&(r=h[1])}else r=p.name;return r}f.exports=c}),"../node_modules/isarray/index.js":(f=>{var o={}.toString;f.exports=Array.isArray||function(a){return o.call(a)=="[object Array]"}}),"../node_modules/loglevel/lib/loglevel.js":(function(f,o,a){var c,p;(function(r,h){c=h,p=typeof c=="function"?c.call(o,a,o,f):c,p!==void 0&&(f.exports=p)})(this,function(){var r=function(){},h="undefined",u=typeof window!==h&&typeof window.navigator!==h&&/Trident\/|MSIE /.test(window.navigator.userAgent),d=["trace","debug","info","warn","error"];function v(P,b){var S=P[b];if(typeof S.bind=="function")return S.bind(P);try{return Function.prototype.bind.call(S,P)}catch{return function(){return Function.prototype.apply.apply(S,[P,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function g(P){return P==="debug"&&(P="log"),typeof console===h?!1:P==="trace"&&u?m:console[P]!==void 0?v(console,P):console.log!==void 0?v(console,"log"):r}function y(P,b){for(var S=0;S<d.length;S++){var I=d[S];this[I]=S<P?r:this.methodFactory(I,P,b)}this.log=this.debug}function _(P,b,S){return function(){typeof console!==h&&(y.call(this,b,S),this[P].apply(this,arguments))}}function x(P,b,S){return g(P)||_.apply(this,arguments)}function w(P,b,S){var I=this,z;b=b??"WARN";var V="loglevel";typeof P=="string"?V+=":"+P:typeof P=="symbol"&&(V=void 0);function A(Z){var le=(d[Z]||"silent").toUpperCase();if(!(typeof window===h||!V)){try{window.localStorage[V]=le;return}catch{}try{window.document.cookie=encodeURIComponent(V)+"="+le+";"}catch{}}}function L(){var Z;if(!(typeof window===h||!V)){try{Z=window.localStorage[V]}catch{}if(typeof Z===h)try{var le=window.document.cookie,fe=le.indexOf(encodeURIComponent(V)+"=");fe!==-1&&(Z=/^([^;]+)/.exec(le.slice(fe))[1])}catch{}return I.levels[Z]===void 0&&(Z=void 0),Z}}function k(){if(!(typeof window===h||!V)){try{window.localStorage.removeItem(V);return}catch{}try{window.document.cookie=encodeURIComponent(V)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}I.name=P,I.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},I.methodFactory=S||x,I.getLevel=function(){return z},I.setLevel=function(Z,le){if(typeof Z=="string"&&I.levels[Z.toUpperCase()]!==void 0&&(Z=I.levels[Z.toUpperCase()]),typeof Z=="number"&&Z>=0&&Z<=I.levels.SILENT){if(z=Z,le!==!1&&A(Z),y.call(I,Z,P),typeof console===h&&Z<I.levels.SILENT)return"No console available for logging"}else throw"log.setLevel() called with invalid level: "+Z},I.setDefaultLevel=function(Z){b=Z,L()||I.setLevel(Z,!1)},I.resetLevel=function(){I.setLevel(b,!1),k()},I.enableAll=function(Z){I.setLevel(I.levels.TRACE,Z)},I.disableAll=function(Z){I.setLevel(I.levels.SILENT,Z)};var B=L();B==null&&(B=b),I.setLevel(B,!1)}var M=new w,T={};M.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var S=T[b];return S||(S=T[b]=new w(b,M.getLevel(),M.methodFactory)),S};var U=typeof window!==h?window.log:void 0;return M.noConflict=function(){return typeof window!==h&&window.log===M&&(window.log=U),M},M.getLoggers=function(){return T},M.default=M,M})}),"../node_modules/loupe/loupe.js":(function(f,o,a){(function(c,p){p(o)})(this,(function(c){function p(H){"@babel/helpers - typeof";return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?p=function(Y){return typeof Y}:p=function(Y){return Y&&typeof Symbol=="function"&&Y.constructor===Symbol&&Y!==Symbol.prototype?"symbol":typeof Y},p(H)}function r(H,Y){return h(H)||u(H,Y)||d(H,Y)||m()}function h(H){if(Array.isArray(H))return H}function u(H,Y){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(H)))){var xe=[],Se=!0,G=!1,me=void 0;try{for(var we=H[Symbol.iterator](),Pe;!(Se=(Pe=we.next()).done)&&(xe.push(Pe.value),!(Y&&xe.length===Y));Se=!0);}catch(Ve){G=!0,me=Ve}finally{try{!Se&&we.return!=null&&we.return()}finally{if(G)throw me}}return xe}}function d(H,Y){if(H){if(typeof H=="string")return v(H,Y);var xe=Object.prototype.toString.call(H).slice(8,-1);if(xe==="Object"&&H.constructor&&(xe=H.constructor.name),xe==="Map"||xe==="Set")return Array.from(H);if(xe==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xe))return v(H,Y)}}function v(H,Y){(Y==null||Y>H.length)&&(Y=H.length);for(var xe=0,Se=new Array(Y);xe<Y;xe++)Se[xe]=H[xe];return Se}function m(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var g={bold:["1","22"],dim:["2","22"],italic:["3","23"],underline:["4","24"],inverse:["7","27"],hidden:["8","28"],strike:["9","29"],black:["30","39"],red:["31","39"],green:["32","39"],yellow:["33","39"],blue:["34","39"],magenta:["35","39"],cyan:["36","39"],white:["37","39"],brightblack:["30;1","39"],brightred:["31;1","39"],brightgreen:["32;1","39"],brightyellow:["33;1","39"],brightblue:["34;1","39"],brightmagenta:["35;1","39"],brightcyan:["36;1","39"],brightwhite:["37;1","39"],grey:["90","39"]},y={special:"cyan",number:"yellow",bigint:"yellow",boolean:"yellow",undefined:"grey",null:"bold",string:"green",symbol:"green",date:"magenta",regexp:"red"},_="…";function x(H,Y){var xe=g[y[Y]]||g[Y];return xe?"\x1B[".concat(xe[0],"m").concat(String(H),"\x1B[").concat(xe[1],"m"):String(H)}function w(){var H=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},Y=H.showHidden,xe=Y===void 0?!1:Y,Se=H.depth,G=Se===void 0?2:Se,me=H.colors,we=me===void 0?!1:me,Pe=H.customInspect,Ve=Pe===void 0?!0:Pe,Ue=H.showProxy,nt=Ue===void 0?!1:Ue,je=H.maxArrayLength,et=je===void 0?1/0:je,Et=H.breakLength,_t=Et===void 0?1/0:Et,ct=H.seen,Mt=ct===void 0?[]:ct,si=H.truncate,js=si===void 0?1/0:si,ri=H.stylize,ta=ri===void 0?String:ri,F={showHidden:!!xe,depth:Number(G),colors:!!we,customInspect:!!Ve,showProxy:!!nt,maxArrayLength:Number(et),breakLength:Number(_t),truncate:Number(js),seen:Mt,stylize:ta};return F.colors&&(F.stylize=x),F}function M(H,Y){var xe=arguments.length>2&&arguments[2]!==void 0?arguments[2]:_;H=String(H);var Se=xe.length,G=H.length;return Se>Y&&G>Se?xe:G>Y&&G>Se?"".concat(H.slice(0,Y-Se)).concat(xe):H}function T(H,Y,xe){var Se=arguments.length>3&&arguments[3]!==void 0?arguments[3]:", ";xe=xe||Y.inspect;var G=H.length;if(G===0)return"";for(var me=Y.truncate,we="",Pe="",Ve="",Ue=0;Ue<G;Ue+=1){var nt=Ue+1===H.length,je=Ue+2===H.length;Ve="".concat(_,"(").concat(H.length-Ue,")");var et=H[Ue];Y.truncate=me-we.length-(nt?0:Se.length);var Et=Pe||xe(et,Y)+(nt?"":Se),_t=we.length+Et.length,ct=_t+Ve.length;if(nt&&_t>me&&we.length+Ve.length<=me||!nt&&!je&&ct>me||(Pe=nt?"":xe(H[Ue+1],Y)+(je?"":Se),!nt&&je&&ct>me&&_t+Pe.length>me))break;if(we+=Et,!nt&&!je&&_t+Pe.length>=me){Ve="".concat(_,"(").concat(H.length-Ue-1,")");break}Ve=""}return"".concat(we).concat(Ve)}function U(H){return H.match(/^[a-zA-Z_][a-zA-Z_0-9]*$/)?H:JSON.stringify(H).replace(/'/g,"\\'").replace(/\\"/g,'"').replace(/(^"|"$)/g,"'")}function P(H,Y){var xe=r(H,2),Se=xe[0],G=xe[1];return Y.truncate-=2,typeof Se=="string"?Se=U(Se):typeof Se!="number"&&(Se="[".concat(Y.inspect(Se,Y),"]")),Y.truncate-=Se.length,G=Y.inspect(G,Y),"".concat(Se,": ").concat(G)}function b(H,Y){var xe=Object.keys(H).slice(H.length);if(!H.length&&!xe.length)return"[]";Y.truncate-=4;var Se=T(H,Y);Y.truncate-=Se.length;var G="";return xe.length&&(G=T(xe.map(function(me){return[me,H[me]]}),Y,P)),"[ ".concat(Se).concat(G?", ".concat(G):""," ]")}var S=Function.prototype.toString,I=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function z(H){if(typeof H!="function")return null;var Y="";if(typeof Function.prototype.name>"u"&&typeof H.name>"u"){var xe=S.call(H).match(I);xe&&(Y=xe[1])}else Y=H.name;return Y}var V=z,A=function(Y){return typeof Buffer=="function"&&Y instanceof Buffer?"Buffer":Y[Symbol.toStringTag]?Y[Symbol.toStringTag]:V(Y.constructor)};function L(H,Y){var xe=A(H);Y.truncate-=xe.length+4;var Se=Object.keys(H).slice(H.length);if(!H.length&&!Se.length)return"".concat(xe,"[]");for(var G="",me=0;me<H.length;me++){var we="".concat(Y.stylize(M(H[me],Y.truncate),"number")).concat(me===H.length-1?"":", ");if(Y.truncate-=we.length,H[me]!==H.length&&Y.truncate<=3){G+="".concat(_,"(").concat(H.length-H[me]+1,")");break}G+=we}var Pe="";return Se.length&&(Pe=T(Se.map(function(Ve){return[Ve,H[Ve]]}),Y,P)),"".concat(xe,"[ ").concat(G).concat(Pe?", ".concat(Pe):""," ]")}function k(H,Y){var xe=H.toJSON();if(xe===null)return"Invalid Date";var Se=xe.split("T"),G=Se[0];return Y.stylize("".concat(G,"T").concat(M(Se[1],Y.truncate-G.length-1)),"date")}function B(H,Y){var xe=V(H);return xe?Y.stylize("[Function ".concat(M(xe,Y.truncate-11),"]"),"special"):Y.stylize("[Function]","special")}function Z(H,Y){var xe=r(H,2),Se=xe[0],G=xe[1];return Y.truncate-=4,Se=Y.inspect(Se,Y),Y.truncate-=Se.length,G=Y.inspect(G,Y),"".concat(Se," => ").concat(G)}function le(H){var Y=[];return H.forEach(function(xe,Se){Y.push([Se,xe])}),Y}function fe(H,Y){var xe=H.size-1;return xe<=0?"Map{}":(Y.truncate-=7,"Map{ ".concat(T(le(H),Y,Z)," }"))}var re=Number.isNaN||function(H){return H!==H};function de(H,Y){return re(H)?Y.stylize("NaN","number"):H===1/0?Y.stylize("Infinity","number"):H===-1/0?Y.stylize("-Infinity","number"):H===0?Y.stylize(1/H===1/0?"+0":"-0","number"):Y.stylize(M(H,Y.truncate),"number")}function ne(H,Y){var xe=M(H.toString(),Y.truncate-1);return xe!==_&&(xe+="n"),Y.stylize(xe,"bigint")}function ue(H,Y){var xe=H.toString().split("/")[2],Se=Y.truncate-(2+xe.length),G=H.source;return Y.stylize("/".concat(M(G,Se),"/").concat(xe),"regexp")}function O(H){var Y=[];return H.forEach(function(xe){Y.push(xe)}),Y}function j(H,Y){return H.size===0?"Set{}":(Y.truncate-=7,"Set{ ".concat(T(O(H),Y)," }"))}var ie=new RegExp("['\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u0600-\\u0604\\u070f\\u17b4\\u17b5\\u200c-\\u200f\\u2028-\\u202f\\u2060-\\u206f\\ufeff\\ufff0-\\uffff]","g"),ce={"\b":"\\b","	":"\\t","\n":"\\n","\f":"\\f","\r":"\\r","'":"\\'","\\":"\\\\"},ye=16;function N(H){return ce[H]||"\\u".concat("0000".concat(H.charCodeAt(0).toString(ye)).slice(-4))}function D(H,Y){return ie.test(H)&&(H=H.replace(ie,N)),Y.stylize("'".concat(M(H,Y.truncate-2),"'"),"string")}function E(H){return"description"in Symbol.prototype?H.description?"Symbol(".concat(H.description,")"):"Symbol()":H.toString()}var $=function(){return"Promise{…}"};try{var X=process.binding("util"),K=X.getPromiseDetails,J=X.kPending,ee=X.kRejected;Array.isArray(K(Promise.resolve()))&&($=function(Y,xe){var Se=K(Y),G=r(Se,2),me=G[0],we=G[1];return me===J?"Promise{<pending>}":"Promise".concat(me===ee?"!":"","{").concat(xe.inspect(we,xe),"}")})}catch{}var q=$;function R(H,Y){var xe=Object.getOwnPropertyNames(H),Se=Object.getOwnPropertySymbols?Object.getOwnPropertySymbols(H):[];if(xe.length===0&&Se.length===0)return"{}";if(Y.truncate-=4,Y.seen=Y.seen||[],Y.seen.indexOf(H)>=0)return"[Circular]";Y.seen.push(H);var G=T(xe.map(function(Pe){return[Pe,H[Pe]]}),Y,P),me=T(Se.map(function(Pe){return[Pe,H[Pe]]}),Y,P);Y.seen.pop();var we="";return G&&me&&(we=", "),"{ ".concat(G).concat(we).concat(me," }")}var C=typeof Symbol<"u"&&Symbol.toStringTag?Symbol.toStringTag:!1;function W(H,Y){var xe="";return C&&C in H&&(xe=H[C]),xe=xe||V(H.constructor),(!xe||xe==="_class")&&(xe="<Anonymous Class>"),Y.truncate-=xe.length,"".concat(xe).concat(R(H,Y))}function te(H,Y){return H.length===0?"Arguments[]":(Y.truncate-=13,"Arguments[ ".concat(T(H,Y)," ]"))}var he=["stack","line","column","name","message","fileName","lineNumber","columnNumber","number","description"];function ge(H,Y){var xe=Object.getOwnPropertyNames(H).filter(function(we){return he.indexOf(we)===-1}),Se=H.name;Y.truncate-=Se.length;var G="";typeof H.message=="string"?G=M(H.message,Y.truncate):xe.unshift("message"),G=G?": ".concat(G):"",Y.truncate-=G.length+5;var me=T(xe.map(function(we){return[we,H[we]]}),Y,P);return"".concat(Se).concat(G).concat(me?" { ".concat(me," }"):"")}function Le(H,Y){var xe=r(H,2),Se=xe[0],G=xe[1];return Y.truncate-=3,G?"".concat(Y.stylize(Se,"yellow"),"=").concat(Y.stylize('"'.concat(G,'"'),"string")):"".concat(Y.stylize(Se,"yellow"))}function Te(H,Y){return T(H,Y,pe,`
`)}function pe(H,Y){var xe=H.getAttributeNames(),Se=H.tagName.toLowerCase(),G=Y.stylize("<".concat(Se),"special"),me=Y.stylize(">","special"),we=Y.stylize("</".concat(Se,">"),"special");Y.truncate-=Se.length*2+5;var Pe="";xe.length>0&&(Pe+=" ",Pe+=T(xe.map(function(nt){return[nt,H.getAttribute(nt)]}),Y,Le," ")),Y.truncate-=Pe.length;var Ve=Y.truncate,Ue=Te(H.children,Y);return Ue&&Ue.length>Ve&&(Ue="".concat(_,"(").concat(H.children.length,")")),"".concat(G).concat(Pe).concat(me).concat(Ue).concat(we)}var Ee=typeof Symbol=="function"&&typeof Symbol.for=="function",be=Ee?Symbol.for("chai/inspect"):"@@chai/inspect",Re=!1;try{var Ce=a("?9a07");Re=Ce.inspect?Ce.inspect.custom:!1}catch{Re=!1}function ke(){this.key="chai/loupe__"+Math.random()+Date.now()}ke.prototype={get:function(Y){return Y[this.key]},has:function(Y){return this.key in Y},set:function(Y,xe){Object.isExtensible(Y)&&Object.defineProperty(Y,this.key,{value:xe,configurable:!0})}};var Ie=new(typeof WeakMap=="function"?WeakMap:ke),Ye={},$e={undefined:function(Y,xe){return xe.stylize("undefined","undefined")},null:function(Y,xe){return xe.stylize(null,"null")},boolean:function(Y,xe){return xe.stylize(Y,"boolean")},Boolean:function(Y,xe){return xe.stylize(Y,"boolean")},number:de,Number:de,bigint:ne,BigInt:ne,string:D,String:D,function:B,Function:B,symbol:E,Symbol:E,Array:b,Date:k,Map:fe,Set:j,RegExp:ue,Promise:q,WeakSet:function(Y,xe){return xe.stylize("WeakSet{…}","special")},WeakMap:function(Y,xe){return xe.stylize("WeakMap{…}","special")},Arguments:te,Int8Array:L,Uint8Array:L,Uint8ClampedArray:L,Int16Array:L,Uint16Array:L,Int32Array:L,Uint32Array:L,Float32Array:L,Float64Array:L,Generator:function(){return""},DataView:function(){return""},ArrayBuffer:function(){return""},Error:ge,HTMLCollection:Te,NodeList:Te},rt=function(Y,xe,Se){return be in Y&&typeof Y[be]=="function"?Y[be](xe):Re&&Re in Y&&typeof Y[Re]=="function"?Y[Re](xe.depth,xe):"inspect"in Y&&typeof Y.inspect=="function"?Y.inspect(xe.depth,xe):"constructor"in Y&&Ie.has(Y.constructor)?Ie.get(Y.constructor)(Y,xe):Ye[Se]?Ye[Se](Y,xe):""},se=Object.prototype.toString;function Fe(H,Y){Y=w(Y),Y.inspect=Fe;var xe=Y,Se=xe.customInspect,G=H===null?"null":p(H);if(G==="object"&&(G=se.call(H).slice(8,-1)),$e[G])return $e[G](H,Y);if(Se&&H){var me=rt(H,Y,G);if(me)return typeof me=="string"?me:Fe(me,Y)}var we=H?Object.getPrototypeOf(H):!1;return we===Object.prototype||we===null?R(H,Y):H&&typeof HTMLElement=="function"&&H instanceof HTMLElement?pe(H,Y):"constructor"in H?H.constructor!==Object?W(H,Y):R(H,Y):H===Object(H)?R(H,Y):Y.stylize(String(H),G)}function Me(H,Y){return Ie.has(H)?!1:(Ie.set(H,Y),!0)}function Ae(H,Y){return H in Ye?!1:(Ye[H]=Y,!0)}var Be=be;c.custom=Be,c.default=Fe,c.inspect=Fe,c.registerConstructor=Me,c.registerStringTag=Ae,Object.defineProperty(c,"__esModule",{value:!0})}))}),"../node_modules/pathval/index.js":(f=>{function o(d,v){return typeof d>"u"||d===null?!1:v in Object(d)}function a(d){var v=d.replace(/([^\\])\[/g,"$1.["),m=v.match(/(\\\.|[^.]+?)+/g);return m.map(function(y){if(y==="constructor"||y==="__proto__"||y==="prototype")return{};var _=/^\[(\d+)\]$/,x=_.exec(y),w=null;return x?w={i:parseFloat(x[1])}:w={p:y.replace(/\\([.[\]])/g,"$1")},w})}function c(d,v,m){var g=d,y=null;m=typeof m>"u"?v.length:m;for(var _=0;_<m;_++){var x=v[_];g&&(typeof x.p>"u"?g=g[x.i]:g=g[x.p],_===m-1&&(y=g))}return y}function p(d,v,m){for(var g=d,y=m.length,_=null,x=0;x<y;x++){var w=null,M=null;if(_=m[x],x===y-1)w=typeof _.p>"u"?_.i:_.p,g[w]=v;else if(typeof _.p<"u"&&g[_.p])g=g[_.p];else if(typeof _.i<"u"&&g[_.i])g=g[_.i];else{var T=m[x+1];w=typeof _.p>"u"?_.i:_.p,M=typeof T.p>"u"?[]:{},g[w]=M,g=g[w]}}}function r(d,v){var m=a(v),g=m[m.length-1],y={parent:m.length>1?c(d,m,m.length-1):d,name:g.p||g.i,value:c(d,m)};return y.exists=o(y.parent,y.name),y}function h(d,v){var m=r(d,v);return m.value}function u(d,v,m){var g=a(v);return p(d,m,g),d}f.exports={hasProperty:o,getPathInfo:r,getPathValue:h,setPathValue:u}}),"../node_modules/qrcode/lib/browser.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/can-promise.js"),p=a("../node_modules/qrcode/lib/core/qrcode.js"),r=a("../node_modules/qrcode/lib/renderer/canvas.js"),h=a("../node_modules/qrcode/lib/renderer/svg-tag.js");function u(d,v,m,g,y){const _=[].slice.call(arguments,1),x=_.length,w=typeof _[x-1]=="function";if(!w&&!c())throw new Error("Callback required as last argument");if(w){if(x<2)throw new Error("Too few arguments provided");x===2?(y=m,m=v,v=g=void 0):x===3&&(v.getContext&&typeof y>"u"?(y=g,g=void 0):(y=g,g=m,m=v,v=void 0))}else{if(x<1)throw new Error("Too few arguments provided");return x===1?(m=v,v=g=void 0):x===2&&!v.getContext&&(g=m,m=v,v=void 0),new Promise(function(M,T){try{const U=p.create(m,g);M(d(U,v,g))}catch(U){T(U)}})}try{const M=p.create(m,g);y(null,d(M,v,g))}catch(M){y(M)}}o.create=p.create,o.toCanvas=u.bind(null,r.render),o.toDataURL=u.bind(null,r.renderToDataURL),o.toString=u.bind(null,function(d,v,m){return h.render(d,m)})}),"../node_modules/qrcode/lib/can-promise.js":(f=>{f.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}}),"../node_modules/qrcode/lib/core/alignment-pattern.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/utils.js").getSymbolSize;o.getRowColCoords=function(r){if(r===1)return[];const h=Math.floor(r/7)+2,u=c(r),d=u===145?26:Math.ceil((u-13)/(2*h-2))*2,v=[u-7];for(let m=1;m<h-1;m++)v[m]=v[m-1]-d;return v.push(6),v.reverse()},o.getPositions=function(r){const h=[],u=o.getRowColCoords(r),d=u.length;for(let v=0;v<d;v++)for(let m=0;m<d;m++)v===0&&m===0||v===0&&m===d-1||v===d-1&&m===0||h.push([u[v],u[m]]);return h}}),"../node_modules/qrcode/lib/core/alphanumeric-data.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/mode.js"),p=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function r(h){this.mode=c.ALPHANUMERIC,this.data=h}r.getBitsLength=function(u){return 11*Math.floor(u/2)+6*(u%2)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(u){let d;for(d=0;d+2<=this.data.length;d+=2){let v=p.indexOf(this.data[d])*45;v+=p.indexOf(this.data[d+1]),u.put(v,11)}this.data.length%2&&u.put(p.indexOf(this.data[d]),6)},f.exports=r}),"../node_modules/qrcode/lib/core/bit-buffer.js":(f=>{function o(){this.buffer=[],this.length=0}o.prototype={get:function(a){const c=Math.floor(a/8);return(this.buffer[c]>>>7-a%8&1)===1},put:function(a,c){for(let p=0;p<c;p++)this.putBit((a>>>c-p-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(a){const c=Math.floor(this.length/8);this.buffer.length<=c&&this.buffer.push(0),a&&(this.buffer[c]|=128>>>this.length%8),this.length++}},f.exports=o}),"../node_modules/qrcode/lib/core/bit-matrix.js":(f=>{function o(a){if(!a||a<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=a,this.data=new Uint8Array(a*a),this.reservedBit=new Uint8Array(a*a)}o.prototype.set=function(a,c,p,r){const h=a*this.size+c;this.data[h]=p,r&&(this.reservedBit[h]=!0)},o.prototype.get=function(a,c){return this.data[a*this.size+c]},o.prototype.xor=function(a,c,p){this.data[a*this.size+c]^=p},o.prototype.isReserved=function(a,c){return this.reservedBit[a*this.size+c]},f.exports=o}),"../node_modules/qrcode/lib/core/byte-data.js":((f,o,a)=>{const c=a("../node_modules/encode-utf8/index.js"),p=a("../node_modules/qrcode/lib/core/mode.js");function r(h){this.mode=p.BYTE,typeof h=="string"&&(h=c(h)),this.data=new Uint8Array(h)}r.getBitsLength=function(u){return u*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(h){for(let u=0,d=this.data.length;u<d;u++)h.put(this.data[u],8)},f.exports=r}),"../node_modules/qrcode/lib/core/error-correction-code.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/error-correction-level.js"),p=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],r=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];o.getBlocksCount=function(u,d){switch(d){case c.L:return p[(u-1)*4+0];case c.M:return p[(u-1)*4+1];case c.Q:return p[(u-1)*4+2];case c.H:return p[(u-1)*4+3];default:return}},o.getTotalCodewordsCount=function(u,d){switch(d){case c.L:return r[(u-1)*4+0];case c.M:return r[(u-1)*4+1];case c.Q:return r[(u-1)*4+2];case c.H:return r[(u-1)*4+3];default:return}}}),"../node_modules/qrcode/lib/core/error-correction-level.js":((f,o)=>{o.L={bit:1},o.M={bit:0},o.Q={bit:3},o.H={bit:2};function a(c){if(typeof c!="string")throw new Error("Param is not a string");switch(c.toLowerCase()){case"l":case"low":return o.L;case"m":case"medium":return o.M;case"q":case"quartile":return o.Q;case"h":case"high":return o.H;default:throw new Error("Unknown EC Level: "+c)}}o.isValid=function(p){return p&&typeof p.bit<"u"&&p.bit>=0&&p.bit<4},o.from=function(p,r){if(o.isValid(p))return p;try{return a(p)}catch{return r}}}),"../node_modules/qrcode/lib/core/finder-pattern.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/utils.js").getSymbolSize,p=7;o.getPositions=function(h){const u=c(h);return[[0,0],[u-p,0],[0,u-p]]}}),"../node_modules/qrcode/lib/core/format-info.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/utils.js"),p=1335,r=21522,h=c.getBCHDigit(p);o.getEncodedBits=function(d,v){const m=d.bit<<3|v;let g=m<<10;for(;c.getBCHDigit(g)-h>=0;)g^=p<<c.getBCHDigit(g)-h;return(m<<10|g)^r}}),"../node_modules/qrcode/lib/core/galois-field.js":((f,o)=>{const a=new Uint8Array(512),c=new Uint8Array(256);(function(){let r=1;for(let h=0;h<255;h++)a[h]=r,c[r]=h,r<<=1,r&256&&(r^=285);for(let h=255;h<512;h++)a[h]=a[h-255]})(),o.log=function(r){if(r<1)throw new Error("log("+r+")");return c[r]},o.exp=function(r){return a[r]},o.mul=function(r,h){return r===0||h===0?0:a[c[r]+c[h]]}}),"../node_modules/qrcode/lib/core/kanji-data.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/mode.js"),p=a("../node_modules/qrcode/lib/core/utils.js");function r(h){this.mode=c.KANJI,this.data=h}r.getBitsLength=function(u){return u*13},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(h){let u;for(u=0;u<this.data.length;u++){let d=p.toSJIS(this.data[u]);if(d>=33088&&d<=40956)d-=33088;else if(d>=57408&&d<=60351)d-=49472;else throw new Error("Invalid SJIS character: "+this.data[u]+`
Make sure your charset is UTF-8`);d=(d>>>8&255)*192+(d&255),h.put(d,13)}},f.exports=r}),"../node_modules/qrcode/lib/core/mask-pattern.js":((f,o)=>{o.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const a={N1:3,N2:3,N3:40,N4:10};o.isValid=function(r){return r!=null&&r!==""&&!isNaN(r)&&r>=0&&r<=7},o.from=function(r){return o.isValid(r)?parseInt(r,10):void 0},o.getPenaltyN1=function(r){const h=r.size;let u=0,d=0,v=0,m=null,g=null;for(let y=0;y<h;y++){d=v=0,m=g=null;for(let _=0;_<h;_++){let x=r.get(y,_);x===m?d++:(d>=5&&(u+=a.N1+(d-5)),m=x,d=1),x=r.get(_,y),x===g?v++:(v>=5&&(u+=a.N1+(v-5)),g=x,v=1)}d>=5&&(u+=a.N1+(d-5)),v>=5&&(u+=a.N1+(v-5))}return u},o.getPenaltyN2=function(r){const h=r.size;let u=0;for(let d=0;d<h-1;d++)for(let v=0;v<h-1;v++){const m=r.get(d,v)+r.get(d,v+1)+r.get(d+1,v)+r.get(d+1,v+1);(m===4||m===0)&&u++}return u*a.N2},o.getPenaltyN3=function(r){const h=r.size;let u=0,d=0,v=0;for(let m=0;m<h;m++){d=v=0;for(let g=0;g<h;g++)d=d<<1&2047|r.get(m,g),g>=10&&(d===1488||d===93)&&u++,v=v<<1&2047|r.get(g,m),g>=10&&(v===1488||v===93)&&u++}return u*a.N3},o.getPenaltyN4=function(r){let h=0;const u=r.data.length;for(let v=0;v<u;v++)h+=r.data[v];return Math.abs(Math.ceil(h*100/u/5)-10)*a.N4};function c(p,r,h){switch(p){case o.Patterns.PATTERN000:return(r+h)%2===0;case o.Patterns.PATTERN001:return r%2===0;case o.Patterns.PATTERN010:return h%3===0;case o.Patterns.PATTERN011:return(r+h)%3===0;case o.Patterns.PATTERN100:return(Math.floor(r/2)+Math.floor(h/3))%2===0;case o.Patterns.PATTERN101:return r*h%2+r*h%3===0;case o.Patterns.PATTERN110:return(r*h%2+r*h%3)%2===0;case o.Patterns.PATTERN111:return(r*h%3+(r+h)%2)%2===0;default:throw new Error("bad maskPattern:"+p)}}o.applyMask=function(r,h){const u=h.size;for(let d=0;d<u;d++)for(let v=0;v<u;v++)h.isReserved(v,d)||h.xor(v,d,c(r,v,d))},o.getBestMask=function(r,h){const u=Object.keys(o.Patterns).length;let d=0,v=1/0;for(let m=0;m<u;m++){h(m),o.applyMask(m,r);const g=o.getPenaltyN1(r)+o.getPenaltyN2(r)+o.getPenaltyN3(r)+o.getPenaltyN4(r);o.applyMask(m,r),g<v&&(v=g,d=m)}return d}}),"../node_modules/qrcode/lib/core/mode.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/version-check.js"),p=a("../node_modules/qrcode/lib/core/regex.js");o.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},o.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},o.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},o.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},o.MIXED={bit:-1},o.getCharCountIndicator=function(u,d){if(!u.ccBits)throw new Error("Invalid mode: "+u);if(!c.isValid(d))throw new Error("Invalid version: "+d);return d>=1&&d<10?u.ccBits[0]:d<27?u.ccBits[1]:u.ccBits[2]},o.getBestModeForData=function(u){return p.testNumeric(u)?o.NUMERIC:p.testAlphanumeric(u)?o.ALPHANUMERIC:p.testKanji(u)?o.KANJI:o.BYTE},o.toString=function(u){if(u&&u.id)return u.id;throw new Error("Invalid mode")},o.isValid=function(u){return u&&u.bit&&u.ccBits};function r(h){if(typeof h!="string")throw new Error("Param is not a string");switch(h.toLowerCase()){case"numeric":return o.NUMERIC;case"alphanumeric":return o.ALPHANUMERIC;case"kanji":return o.KANJI;case"byte":return o.BYTE;default:throw new Error("Unknown mode: "+h)}}o.from=function(u,d){if(o.isValid(u))return u;try{return r(u)}catch{return d}}}),"../node_modules/qrcode/lib/core/numeric-data.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/mode.js");function p(r){this.mode=c.NUMERIC,this.data=r.toString()}p.getBitsLength=function(h){return 10*Math.floor(h/3)+(h%3?h%3*3+1:0)},p.prototype.getLength=function(){return this.data.length},p.prototype.getBitsLength=function(){return p.getBitsLength(this.data.length)},p.prototype.write=function(h){let u,d,v;for(u=0;u+3<=this.data.length;u+=3)d=this.data.substr(u,3),v=parseInt(d,10),h.put(v,10);const m=this.data.length-u;m>0&&(d=this.data.substr(u),v=parseInt(d,10),h.put(v,m*3+1))},f.exports=p}),"../node_modules/qrcode/lib/core/polynomial.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/galois-field.js");o.mul=function(r,h){const u=new Uint8Array(r.length+h.length-1);for(let d=0;d<r.length;d++)for(let v=0;v<h.length;v++)u[d+v]^=c.mul(r[d],h[v]);return u},o.mod=function(r,h){let u=new Uint8Array(r);for(;u.length-h.length>=0;){const d=u[0];for(let m=0;m<h.length;m++)u[m]^=c.mul(h[m],d);let v=0;for(;v<u.length&&u[v]===0;)v++;u=u.slice(v)}return u},o.generateECPolynomial=function(r){let h=new Uint8Array([1]);for(let u=0;u<r;u++)h=o.mul(h,new Uint8Array([1,c.exp(u)]));return h}}),"../node_modules/qrcode/lib/core/qrcode.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/utils.js"),p=a("../node_modules/qrcode/lib/core/error-correction-level.js"),r=a("../node_modules/qrcode/lib/core/bit-buffer.js"),h=a("../node_modules/qrcode/lib/core/bit-matrix.js"),u=a("../node_modules/qrcode/lib/core/alignment-pattern.js"),d=a("../node_modules/qrcode/lib/core/finder-pattern.js"),v=a("../node_modules/qrcode/lib/core/mask-pattern.js"),m=a("../node_modules/qrcode/lib/core/error-correction-code.js"),g=a("../node_modules/qrcode/lib/core/reed-solomon-encoder.js"),y=a("../node_modules/qrcode/lib/core/version.js"),_=a("../node_modules/qrcode/lib/core/format-info.js"),x=a("../node_modules/qrcode/lib/core/mode.js"),w=a("../node_modules/qrcode/lib/core/segments.js");function M(A,L){const k=A.size,B=d.getPositions(L);for(let Z=0;Z<B.length;Z++){const le=B[Z][0],fe=B[Z][1];for(let re=-1;re<=7;re++)if(!(le+re<=-1||k<=le+re))for(let de=-1;de<=7;de++)fe+de<=-1||k<=fe+de||(re>=0&&re<=6&&(de===0||de===6)||de>=0&&de<=6&&(re===0||re===6)||re>=2&&re<=4&&de>=2&&de<=4?A.set(le+re,fe+de,!0,!0):A.set(le+re,fe+de,!1,!0))}}function T(A){const L=A.size;for(let k=8;k<L-8;k++){const B=k%2===0;A.set(k,6,B,!0),A.set(6,k,B,!0)}}function U(A,L){const k=u.getPositions(L);for(let B=0;B<k.length;B++){const Z=k[B][0],le=k[B][1];for(let fe=-2;fe<=2;fe++)for(let re=-2;re<=2;re++)fe===-2||fe===2||re===-2||re===2||fe===0&&re===0?A.set(Z+fe,le+re,!0,!0):A.set(Z+fe,le+re,!1,!0)}}function P(A,L){const k=A.size,B=y.getEncodedBits(L);let Z,le,fe;for(let re=0;re<18;re++)Z=Math.floor(re/3),le=re%3+k-8-3,fe=(B>>re&1)===1,A.set(Z,le,fe,!0),A.set(le,Z,fe,!0)}function b(A,L,k){const B=A.size,Z=_.getEncodedBits(L,k);let le,fe;for(le=0;le<15;le++)fe=(Z>>le&1)===1,le<6?A.set(le,8,fe,!0):le<8?A.set(le+1,8,fe,!0):A.set(B-15+le,8,fe,!0),le<8?A.set(8,B-le-1,fe,!0):le<9?A.set(8,15-le-1+1,fe,!0):A.set(8,15-le-1,fe,!0);A.set(B-8,8,1,!0)}function S(A,L){const k=A.size;let B=-1,Z=k-1,le=7,fe=0;for(let re=k-1;re>0;re-=2)for(re===6&&re--;;){for(let de=0;de<2;de++)if(!A.isReserved(Z,re-de)){let ne=!1;fe<L.length&&(ne=(L[fe]>>>le&1)===1),A.set(Z,re-de,ne),le--,le===-1&&(fe++,le=7)}if(Z+=B,Z<0||k<=Z){Z-=B,B=-B;break}}}function I(A,L,k){const B=new r;k.forEach(function(de){B.put(de.mode.bit,4),B.put(de.getLength(),x.getCharCountIndicator(de.mode,A)),de.write(B)});const Z=c.getSymbolTotalCodewords(A),le=m.getTotalCodewordsCount(A,L),fe=(Z-le)*8;for(B.getLengthInBits()+4<=fe&&B.put(0,4);B.getLengthInBits()%8!==0;)B.putBit(0);const re=(fe-B.getLengthInBits())/8;for(let de=0;de<re;de++)B.put(de%2?17:236,8);return z(B,A,L)}function z(A,L,k){const B=c.getSymbolTotalCodewords(L),Z=m.getTotalCodewordsCount(L,k),le=B-Z,fe=m.getBlocksCount(L,k),re=B%fe,de=fe-re,ne=Math.floor(B/fe),ue=Math.floor(le/fe),O=ue+1,j=ne-ue,ie=new g(j);let ce=0;const ye=new Array(fe),N=new Array(fe);let D=0;const E=new Uint8Array(A.buffer);for(let ee=0;ee<fe;ee++){const q=ee<de?ue:O;ye[ee]=E.slice(ce,ce+q),N[ee]=ie.encode(ye[ee]),ce+=q,D=Math.max(D,q)}const $=new Uint8Array(B);let X=0,K,J;for(K=0;K<D;K++)for(J=0;J<fe;J++)K<ye[J].length&&($[X++]=ye[J][K]);for(K=0;K<j;K++)for(J=0;J<fe;J++)$[X++]=N[J][K];return $}function V(A,L,k,B){let Z;if(Array.isArray(A))Z=w.fromArray(A);else if(typeof A=="string"){let ne=L;if(!ne){const ue=w.rawSplit(A);ne=y.getBestVersionForData(ue,k)}Z=w.fromString(A,ne||40)}else throw new Error("Invalid data");const le=y.getBestVersionForData(Z,k);if(!le)throw new Error("The amount of data is too big to be stored in a QR Code");if(!L)L=le;else if(L<le)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+le+`.
`);const fe=I(L,k,Z),re=c.getSymbolSize(L),de=new h(re);return M(de,L),T(de),U(de,L),b(de,k,0),L>=7&&P(de,L),S(de,fe),isNaN(B)&&(B=v.getBestMask(de,b.bind(null,de,k))),v.applyMask(B,de),b(de,k,B),{modules:de,version:L,errorCorrectionLevel:k,maskPattern:B,segments:Z}}o.create=function(L,k){if(typeof L>"u"||L==="")throw new Error("No input text");let B=p.M,Z,le;return typeof k<"u"&&(B=p.from(k.errorCorrectionLevel,p.M),Z=y.from(k.version),le=v.from(k.maskPattern),k.toSJISFunc&&c.setToSJISFunction(k.toSJISFunc)),V(L,Z,B,le)}}),"../node_modules/qrcode/lib/core/reed-solomon-encoder.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/polynomial.js");function p(r){this.genPoly=void 0,this.degree=r,this.degree&&this.initialize(this.degree)}p.prototype.initialize=function(h){this.degree=h,this.genPoly=c.generateECPolynomial(this.degree)},p.prototype.encode=function(h){if(!this.genPoly)throw new Error("Encoder not initialized");const u=new Uint8Array(h.length+this.degree);u.set(h);const d=c.mod(u,this.genPoly),v=this.degree-d.length;if(v>0){const m=new Uint8Array(this.degree);return m.set(d,v),m}return d},f.exports=p}),"../node_modules/qrcode/lib/core/regex.js":((f,o)=>{const a="[0-9]+",c="[A-Z $%*+\\-./:]+";let p="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";p=p.replace(/u/g,"\\u");const r="(?:(?![A-Z0-9 $%*+\\-./:]|"+p+`)(?:.|[\r
]))+`;o.KANJI=new RegExp(p,"g"),o.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),o.BYTE=new RegExp(r,"g"),o.NUMERIC=new RegExp(a,"g"),o.ALPHANUMERIC=new RegExp(c,"g");const h=new RegExp("^"+p+"$"),u=new RegExp("^"+a+"$"),d=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");o.testKanji=function(m){return h.test(m)},o.testNumeric=function(m){return u.test(m)},o.testAlphanumeric=function(m){return d.test(m)}}),"../node_modules/qrcode/lib/core/segments.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/mode.js"),p=a("../node_modules/qrcode/lib/core/numeric-data.js"),r=a("../node_modules/qrcode/lib/core/alphanumeric-data.js"),h=a("../node_modules/qrcode/lib/core/byte-data.js"),u=a("../node_modules/qrcode/lib/core/kanji-data.js"),d=a("../node_modules/qrcode/lib/core/regex.js"),v=a("../node_modules/qrcode/lib/core/utils.js"),m=a("../node_modules/dijkstrajs/dijkstra.js");function g(P){return unescape(encodeURIComponent(P)).length}function y(P,b,S){const I=[];let z;for(;(z=P.exec(S))!==null;)I.push({data:z[0],index:z.index,mode:b,length:z[0].length});return I}function _(P){const b=y(d.NUMERIC,c.NUMERIC,P),S=y(d.ALPHANUMERIC,c.ALPHANUMERIC,P);let I,z;return v.isKanjiModeEnabled()?(I=y(d.BYTE,c.BYTE,P),z=y(d.KANJI,c.KANJI,P)):(I=y(d.BYTE_KANJI,c.BYTE,P),z=[]),b.concat(S,I,z).sort(function(A,L){return A.index-L.index}).map(function(A){return{data:A.data,mode:A.mode,length:A.length}})}function x(P,b){switch(b){case c.NUMERIC:return p.getBitsLength(P);case c.ALPHANUMERIC:return r.getBitsLength(P);case c.KANJI:return u.getBitsLength(P);case c.BYTE:return h.getBitsLength(P)}}function w(P){return P.reduce(function(b,S){const I=b.length-1>=0?b[b.length-1]:null;return I&&I.mode===S.mode?(b[b.length-1].data+=S.data,b):(b.push(S),b)},[])}function M(P){const b=[];for(let S=0;S<P.length;S++){const I=P[S];switch(I.mode){case c.NUMERIC:b.push([I,{data:I.data,mode:c.ALPHANUMERIC,length:I.length},{data:I.data,mode:c.BYTE,length:I.length}]);break;case c.ALPHANUMERIC:b.push([I,{data:I.data,mode:c.BYTE,length:I.length}]);break;case c.KANJI:b.push([I,{data:I.data,mode:c.BYTE,length:g(I.data)}]);break;case c.BYTE:b.push([{data:I.data,mode:c.BYTE,length:g(I.data)}])}}return b}function T(P,b){const S={},I={start:{}};let z=["start"];for(let V=0;V<P.length;V++){const A=P[V],L=[];for(let k=0;k<A.length;k++){const B=A[k],Z=""+V+k;L.push(Z),S[Z]={node:B,lastCount:0},I[Z]={};for(let le=0;le<z.length;le++){const fe=z[le];S[fe]&&S[fe].node.mode===B.mode?(I[fe][Z]=x(S[fe].lastCount+B.length,B.mode)-x(S[fe].lastCount,B.mode),S[fe].lastCount+=B.length):(S[fe]&&(S[fe].lastCount=B.length),I[fe][Z]=x(B.length,B.mode)+4+c.getCharCountIndicator(B.mode,b))}}z=L}for(let V=0;V<z.length;V++)I[z[V]].end=0;return{map:I,table:S}}function U(P,b){let S;const I=c.getBestModeForData(P);if(S=c.from(b,I),S!==c.BYTE&&S.bit<I.bit)throw new Error('"'+P+'" cannot be encoded with mode '+c.toString(S)+`.
 Suggested mode is: `+c.toString(I));switch(S===c.KANJI&&!v.isKanjiModeEnabled()&&(S=c.BYTE),S){case c.NUMERIC:return new p(P);case c.ALPHANUMERIC:return new r(P);case c.KANJI:return new u(P);case c.BYTE:return new h(P)}}o.fromArray=function(b){return b.reduce(function(S,I){return typeof I=="string"?S.push(U(I,null)):I.data&&S.push(U(I.data,I.mode)),S},[])},o.fromString=function(b,S){const I=_(b,v.isKanjiModeEnabled()),z=M(I),V=T(z,S),A=m.find_path(V.map,"start","end"),L=[];for(let k=1;k<A.length-1;k++)L.push(V.table[A[k]].node);return o.fromArray(w(L))},o.rawSplit=function(b){return o.fromArray(_(b,v.isKanjiModeEnabled()))}}),"../node_modules/qrcode/lib/core/utils.js":((f,o)=>{let a;const c=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];o.getSymbolSize=function(r){if(!r)throw new Error('"version" cannot be null or undefined');if(r<1||r>40)throw new Error('"version" should be in range from 1 to 40');return r*4+17},o.getSymbolTotalCodewords=function(r){return c[r]},o.getBCHDigit=function(p){let r=0;for(;p!==0;)r++,p>>>=1;return r},o.setToSJISFunction=function(r){if(typeof r!="function")throw new Error('"toSJISFunc" is not a valid function.');a=r},o.isKanjiModeEnabled=function(){return typeof a<"u"},o.toSJIS=function(r){return a(r)}}),"../node_modules/qrcode/lib/core/version-check.js":((f,o)=>{o.isValid=function(c){return!isNaN(c)&&c>=1&&c<=40}}),"../node_modules/qrcode/lib/core/version.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/core/utils.js"),p=a("../node_modules/qrcode/lib/core/error-correction-code.js"),r=a("../node_modules/qrcode/lib/core/error-correction-level.js"),h=a("../node_modules/qrcode/lib/core/mode.js"),u=a("../node_modules/qrcode/lib/core/version-check.js"),d=7973,v=c.getBCHDigit(d);function m(x,w,M){for(let T=1;T<=40;T++)if(w<=o.getCapacity(T,M,x))return T}function g(x,w){return h.getCharCountIndicator(x,w)+4}function y(x,w){let M=0;return x.forEach(function(T){const U=g(T.mode,w);M+=U+T.getBitsLength()}),M}function _(x,w){for(let M=1;M<=40;M++)if(y(x,M)<=o.getCapacity(M,w,h.MIXED))return M}o.from=function(w,M){return u.isValid(w)?parseInt(w,10):M},o.getCapacity=function(w,M,T){if(!u.isValid(w))throw new Error("Invalid QR Code version");typeof T>"u"&&(T=h.BYTE);const U=c.getSymbolTotalCodewords(w),P=p.getTotalCodewordsCount(w,M),b=(U-P)*8;if(T===h.MIXED)return b;const S=b-g(T,w);switch(T){case h.NUMERIC:return Math.floor(S/10*3);case h.ALPHANUMERIC:return Math.floor(S/11*2);case h.KANJI:return Math.floor(S/13);case h.BYTE:default:return Math.floor(S/8)}},o.getBestVersionForData=function(w,M){let T;const U=r.from(M,r.M);if(Array.isArray(w)){if(w.length>1)return _(w,U);if(w.length===0)return 1;T=w[0]}else T=w;return m(T.mode,T.getLength(),U)},o.getEncodedBits=function(w){if(!u.isValid(w)||w<7)throw new Error("Invalid QR Code version");let M=w<<12;for(;c.getBCHDigit(M)-v>=0;)M^=d<<c.getBCHDigit(M)-v;return w<<12|M}}),"../node_modules/qrcode/lib/renderer/canvas.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/renderer/utils.js");function p(h,u,d){h.clearRect(0,0,u.width,u.height),u.style||(u.style={}),u.height=d,u.width=d,u.style.height=d+"px",u.style.width=d+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}o.render=function(u,d,v){let m=v,g=d;typeof m>"u"&&(!d||!d.getContext)&&(m=d,d=void 0),d||(g=r()),m=c.getOptions(m);const y=c.getImageWidth(u.modules.size,m),_=g.getContext("2d"),x=_.createImageData(y,y);return c.qrToImageData(x.data,u,m),p(_,g,y),_.putImageData(x,0,0),g},o.renderToDataURL=function(u,d,v){let m=v;typeof m>"u"&&(!d||!d.getContext)&&(m=d,d=void 0),m||(m={});const g=o.render(u,d,m),y=m.type||"image/png",_=m.rendererOpts||{};return g.toDataURL(y,_.quality)}}),"../node_modules/qrcode/lib/renderer/svg-tag.js":((f,o,a)=>{const c=a("../node_modules/qrcode/lib/renderer/utils.js");function p(u,d){const v=u.a/255,m=d+'="'+u.hex+'"';return v<1?m+" "+d+'-opacity="'+v.toFixed(2).slice(1)+'"':m}function r(u,d,v){let m=u+d;return typeof v<"u"&&(m+=" "+v),m}function h(u,d,v){let m="",g=0,y=!1,_=0;for(let x=0;x<u.length;x++){const w=Math.floor(x%d),M=Math.floor(x/d);!w&&!y&&(y=!0),u[x]?(_++,x>0&&w>0&&u[x-1]||(m+=y?r("M",w+v,.5+M+v):r("m",g,0),g=0,y=!1),w+1<d&&u[x+1]||(m+=r("h",_),_=0)):g++}return m}o.render=function(d,v,m){const g=c.getOptions(v),y=d.modules.size,_=d.modules.data,x=y+g.margin*2,w=g.color.light.a?"<path "+p(g.color.light,"fill")+' d="M0 0h'+x+"v"+x+'H0z"/>':"",M="<path "+p(g.color.dark,"stroke")+' d="'+h(_,y,g.margin)+'"/>',T='viewBox="0 0 '+x+" "+x+'"',P='<svg xmlns="http://www.w3.org/2000/svg" '+(g.width?'width="'+g.width+'" height="'+g.width+'" ':"")+T+' shape-rendering="crispEdges">'+w+M+`</svg>
`;return typeof m=="function"&&m(null,P),P}}),"../node_modules/qrcode/lib/renderer/utils.js":((f,o)=>{function a(c){if(typeof c=="number"&&(c=c.toString()),typeof c!="string")throw new Error("Color should be defined as hex string");let p=c.slice().replace("#","").split("");if(p.length<3||p.length===5||p.length>8)throw new Error("Invalid hex color: "+c);(p.length===3||p.length===4)&&(p=Array.prototype.concat.apply([],p.map(function(h){return[h,h]}))),p.length===6&&p.push("F","F");const r=parseInt(p.join(""),16);return{r:r>>24&255,g:r>>16&255,b:r>>8&255,a:r&255,hex:"#"+p.slice(0,6).join("")}}o.getOptions=function(p){p||(p={}),p.color||(p.color={});const r=typeof p.margin>"u"||p.margin===null||p.margin<0?4:p.margin,h=p.width&&p.width>=21?p.width:void 0,u=p.scale||4;return{width:h,scale:h?4:u,margin:r,color:{dark:a(p.color.dark||"#000000ff"),light:a(p.color.light||"#ffffffff")},type:p.type,rendererOpts:p.rendererOpts||{}}},o.getScale=function(p,r){return r.width&&r.width>=p+r.margin*2?r.width/(p+r.margin*2):r.scale},o.getImageWidth=function(p,r){const h=o.getScale(p,r);return Math.floor((p+r.margin*2)*h)},o.qrToImageData=function(p,r,h){const u=r.modules.size,d=r.modules.data,v=o.getScale(u,h),m=Math.floor((u+h.margin*2)*v),g=h.margin*v,y=[h.color.light,h.color.dark];for(let _=0;_<m;_++)for(let x=0;x<m;x++){let w=(_*m+x)*4,M=h.color.light;if(_>=g&&x>=g&&_<m-g&&x<m-g){const T=Math.floor((_-g)/v),U=Math.floor((x-g)/v);M=y[d[T*u+U]?1:0]}p[w++]=M.r,p[w++]=M.g,p[w++]=M.b,p[w]=M.a}}}),"../node_modules/query-string/index.js":((f,o,a)=>{const c=a("../node_modules/strict-uri-encode/index.js"),p=a("../node_modules/decode-uri-component/index.js"),r=a("../node_modules/split-on-first/index.js"),h=a("../node_modules/filter-obj/index.js"),u=P=>P==null;function d(P){switch(P.arrayFormat){case"index":return b=>(S,I)=>{const z=S.length;return I===void 0||P.skipNull&&I===null||P.skipEmptyString&&I===""?S:I===null?[...S,[g(b,P),"[",z,"]"].join("")]:[...S,[g(b,P),"[",g(z,P),"]=",g(I,P)].join("")]};case"bracket":return b=>(S,I)=>I===void 0||P.skipNull&&I===null||P.skipEmptyString&&I===""?S:I===null?[...S,[g(b,P),"[]"].join("")]:[...S,[g(b,P),"[]=",g(I,P)].join("")];case"comma":case"separator":return b=>(S,I)=>I==null||I.length===0?S:S.length===0?[[g(b,P),"=",g(I,P)].join("")]:[[S,g(I,P)].join(P.arrayFormatSeparator)];default:return b=>(S,I)=>I===void 0||P.skipNull&&I===null||P.skipEmptyString&&I===""?S:I===null?[...S,g(b,P)]:[...S,[g(b,P),"=",g(I,P)].join("")]}}function v(P){let b;switch(P.arrayFormat){case"index":return(S,I,z)=>{if(b=/\[(\d*)\]$/.exec(S),S=S.replace(/\[\d*\]$/,""),!b){z[S]=I;return}z[S]===void 0&&(z[S]={}),z[S][b[1]]=I};case"bracket":return(S,I,z)=>{if(b=/(\[\])$/.exec(S),S=S.replace(/\[\]$/,""),!b){z[S]=I;return}if(z[S]===void 0){z[S]=[I];return}z[S]=[].concat(z[S],I)};case"comma":case"separator":return(S,I,z)=>{const V=typeof I=="string"&&I.includes(P.arrayFormatSeparator),A=typeof I=="string"&&!V&&y(I,P).includes(P.arrayFormatSeparator);I=A?y(I,P):I;const L=V||A?I.split(P.arrayFormatSeparator).map(k=>y(k,P)):I===null?I:y(I,P);z[S]=L};default:return(S,I,z)=>{if(z[S]===void 0){z[S]=I;return}z[S]=[].concat(z[S],I)}}}function m(P){if(typeof P!="string"||P.length!==1)throw new TypeError("arrayFormatSeparator must be single character string")}function g(P,b){return b.encode?b.strict?c(P):encodeURIComponent(P):P}function y(P,b){return b.decode?p(P):P}function _(P){return Array.isArray(P)?P.sort():typeof P=="object"?_(Object.keys(P)).sort((b,S)=>Number(b)-Number(S)).map(b=>P[b]):P}function x(P){const b=P.indexOf("#");return b!==-1&&(P=P.slice(0,b)),P}function w(P){let b="";const S=P.indexOf("#");return S!==-1&&(b=P.slice(S)),b}function M(P){P=x(P);const b=P.indexOf("?");return b===-1?"":P.slice(b+1)}function T(P,b){return b.parseNumbers&&!Number.isNaN(Number(P))&&typeof P=="string"&&P.trim()!==""?P=Number(P):b.parseBooleans&&P!==null&&(P.toLowerCase()==="true"||P.toLowerCase()==="false")&&(P=P.toLowerCase()==="true"),P}function U(P,b){b=Object.assign({decode:!0,sort:!0,arrayFormat:"none",arrayFormatSeparator:",",parseNumbers:!1,parseBooleans:!1},b),m(b.arrayFormatSeparator);const S=v(b),I=Object.create(null);if(typeof P!="string"||(P=P.trim().replace(/^[?#&]/,""),!P))return I;for(const z of P.split("&")){if(z==="")continue;let[V,A]=r(b.decode?z.replace(/\+/g," "):z,"=");A=A===void 0?null:["comma","separator"].includes(b.arrayFormat)?A:y(A,b),S(y(V,b),A,I)}for(const z of Object.keys(I)){const V=I[z];if(typeof V=="object"&&V!==null)for(const A of Object.keys(V))V[A]=T(V[A],b);else I[z]=T(V,b)}return b.sort===!1?I:(b.sort===!0?Object.keys(I).sort():Object.keys(I).sort(b.sort)).reduce((z,V)=>{const A=I[V];return A&&typeof A=="object"&&!Array.isArray(A)?z[V]=_(A):z[V]=A,z},Object.create(null))}o.extract=M,o.parse=U,o.stringify=(P,b)=>{if(!P)return"";b=Object.assign({encode:!0,strict:!0,arrayFormat:"none",arrayFormatSeparator:","},b),m(b.arrayFormatSeparator);const S=A=>b.skipNull&&u(P[A])||b.skipEmptyString&&P[A]==="",I=d(b),z={};for(const A of Object.keys(P))S(A)||(z[A]=P[A]);const V=Object.keys(z);return b.sort!==!1&&V.sort(b.sort),V.map(A=>{const L=P[A];return L===void 0?"":L===null?g(A,b):Array.isArray(L)?L.reduce(I(A),[]).join("&"):g(A,b)+"="+g(L,b)}).filter(A=>A.length>0).join("&")},o.parseUrl=(P,b)=>{b=Object.assign({decode:!0},b);const[S,I]=r(P,"#");return Object.assign({url:S.split("?")[0]||"",query:U(M(P),b)},b&&b.parseFragmentIdentifier&&I?{fragmentIdentifier:y(I,b)}:{})},o.stringifyUrl=(P,b)=>{b=Object.assign({encode:!0,strict:!0},b);const S=x(P.url).split("?")[0]||"",I=o.extract(P.url),z=o.parse(I,{sort:!1}),V=Object.assign(z,P.query);let A=o.stringify(V,b);A&&(A=`?${A}`);let L=w(P.url);return P.fragmentIdentifier&&(L=`#${g(P.fragmentIdentifier,b)}`),`${S}${A}${L}`},o.pick=(P,b,S)=>{S=Object.assign({parseFragmentIdentifier:!0},S);const{url:I,query:z,fragmentIdentifier:V}=o.parseUrl(P,S);return o.stringifyUrl({url:I,query:h(z,b),fragmentIdentifier:V},S)},o.exclude=(P,b,S)=>{const I=Array.isArray(b)?z=>!b.includes(z):(z,V)=>!b(z,V);return o.pick(P,I,S)}}),"../node_modules/split-on-first/index.js":(f=>{f.exports=(o,a)=>{if(!(typeof o=="string"&&typeof a=="string"))throw new TypeError("Expected the arguments to be of type `string`");if(a==="")return[o];const c=o.indexOf(a);return c===-1?[o]:[o.slice(0,c),o.slice(c+a.length)]}}),"../node_modules/strict-uri-encode/index.js":(f=>{f.exports=o=>encodeURIComponent(o).replace(/[!'()*]/g,a=>`%${a.charCodeAt(0).toString(16).toUpperCase()}`)}),"./src/debugging.ts":((f,o,a)=>{a.r(o),a.d(o,{DEV:()=>p});var c=a("../node_modules/loglevel/lib/loglevel.js");const p=!0;c.enableAll()}),"./src/defaultinput.ts":((f,o,a)=>{a.r(o),a.d(o,{DefaultInput:()=>h,DefaultInputReader:()=>u});var c=a("./src/types.ts"),p=a("./src/utils.ts"),r=a("./src/vec2.ts");class h extends c.NetplayInput{constructor(){super(...arguments),this.keysPressed={},this.keysHeld={},this.keysReleased={},this.touches=[]}arrowKeys(){return new r.Vec2((this.keysHeld.ArrowLeft?-1:0)+(this.keysHeld.ArrowRight?1:0),(this.keysHeld.ArrowDown?-1:0)+(this.keysHeld.ArrowUp?1:0))}wasd(){return new r.Vec2((this.keysHeld.a?-1:0)+(this.keysHeld.d?1:0),(this.keysHeld.s?-1:0)+(this.keysHeld.w?1:0))}}class u{getCanvasScale(){const v=this.canvas.getBoundingClientRect();return{x:this.canvas.width/v.width,y:this.canvas.height/v.height}}projectClientPosition(v,m){const g=this.canvas.getBoundingClientRect(),y=this.getCanvasScale();return{x:(v-g.left)*y.x,y:(m-g.top)*y.y}}constructor(v=document.body,m,g,y){this.keysPressed={},this.keysHeld={},this.keysReleased={},this.mousePosition=null,this.mouseDelta=null,this.touches=[],this.canvas=m,this.touchControls=y,v.addEventListener("keydown",_=>{this.keysHeld[_.key]=!0,this.keysPressed[_.key]=!0},!1),v.addEventListener("keyup",_=>{this.keysHeld[_.key]=!1,this.keysReleased[_.key]=!0},!1),m.addEventListener("mouseenter",_=>this.updateMousePosition(_),!1),m.addEventListener("mousemove",_=>this.updateMousePosition(_),!1),m.addEventListener("mouseleave",_=>{this.mousePosition=null},!1),m.addEventListener("touchstart",_=>this.updateTouches(_),!1),m.addEventListener("touchmove",_=>this.updateTouches(_),!1),m.addEventListener("touchend",_=>this.updateTouches(_),!1),m.addEventListener("mousedown",()=>{g&&m.requestPointerLock()})}updateMousePosition(v){if(document.pointerLockElement===this.canvas)if(!this.mousePosition)this.mousePosition=this.projectClientPosition(v.clientX,v.clientY);else{const m=this.getCanvasScale();this.mousePosition.x+=v.movementX*m.x,this.mousePosition.y+=v.movementY*m.y}else this.mousePosition=this.projectClientPosition(v.clientX,v.clientY)}updateTouches(v){this.touches.length=v.targetTouches.length;for(let m=0;m<v.targetTouches.length;++m)this.touches[m]=this.projectClientPosition(v.targetTouches[m].clientX,v.targetTouches[m].clientY)}getInput(){let v=new h;for(let m in this.keysPressed)this.keysPressed[m]&&(v.keysPressed[m]=!0,v.keysHeld[m]=!0);for(let m in this.keysHeld)this.keysHeld[m]&&(v.keysHeld[m]=!0);for(let m in this.keysReleased)this.keysReleased[m]&&(v.keysReleased[m]=!0);this.mousePosition&&(v.mousePosition=p.clone(this.mousePosition)),v.touches=p.clone(this.touches);for(let[m,g]of Object.entries(this.touchControls))v.touchControls=v.touchControls||{},v.touchControls[m]=p.clone(g.getValue());return this.keysPressed={},this.keysReleased={},v}}}),"./src/ewmasd.ts":((f,o,a)=>{a.r(o),a.d(o,{default:()=>c});class c{constructor(r){this.discount=r,this.est_average=0,this.est_variance=0,this.initialized=!1}update(r){if(!this.initialized)this.est_average=r,this.initialized=!0;else{let h=r-this.est_average;this.est_variance=(1-this.discount)*(this.est_variance+this.discount*h*h),this.est_average=this.discount*r+(1-this.discount)*this.est_average}}average(){return this.est_average}variance(){return this.est_variance}stddev(){return Math.sqrt(this.est_variance)}}}),"./src/game.ts":((f,o,a)=>{a.r(o),a.d(o,{Game:()=>p});var c=a("./src/types.ts");class p extends c.NetplayState{}}),"./src/matchmaking/client.ts":((f,o,a)=>{a.r(o),a.d(o,{DEFAULT_SERVER_URL:()=>u,MatchmakingClient:()=>v});var c=a("../node_modules/loglevel/lib/loglevel.js"),p=a.n(c),r=a("../netplayjs-common/typedevent.ts"),h=a("./src/matchmaking/peerconnection.ts");const u="https://netplayjs.varunramesh.net";function d(m){const g=new URL(m);if(g.protocol==="http:")return`ws://${g.hostname}/`;if(g.protocol==="https:")return`wss://${g.hostname}/`;throw new Error(`Unknown protocol: ${g.protocol}`)}class v{constructor(g=u){this.connections=new Map,this.onHostMatch=new r.TypedEvent,this.onJoinMatch=new r.TypedEvent,this.onConnection=new r.TypedEvent,this.onRegistered=new r.TypedEvent,this.serverURL=g,this.ws=new WebSocket(d(this.serverURL)),this.ws.onmessage=y=>{p().debug(`Server -> Client: ${y.data}`),this.onServerMessage(JSON.parse(y.data))}}send(g){const y=JSON.stringify(g);p().debug(`Client -> Server: ${y}`),this.ws.send(y)}onServerMessage(g){if(g.kind==="registration-success")this.clientID=g.clientID,this.iceServers=g.iceServers,this.onRegistered.emit(this.clientID);else if(g.kind==="peer-message"){if(!this.connections.has(g.sourceID)){const y=new h.PeerConnection(this,g.sourceID,!1);this.connections.set(g.sourceID,y),this.onConnection.emit(y)}this.connections.get(g.sourceID).onSignalingMessage(g.type,g.payload)}else g.kind==="host-match"?this.onHostMatch.emit({clientIDs:g.clientIDs}):g.kind==="join-match"&&this.onJoinMatch.emit({hostID:g.hostID})}connectPeer(g){const y=new h.PeerConnection(this,g,!0);return this.connections.set(g,y),this.onConnection.emit(y),y}sendMatchRequest(g,y,_){this.send({kind:"match-request",gameID:g,minPlayers:y,maxPlayers:_})}}}),"./src/matchmaking/peerconnection.ts":((f,o,a)=>{a.r(o),a.d(o,{PeerConnection:()=>m});var c=a("../node_modules/eventemitter3/index.mjs"),p=a("../node_modules/loglevel/lib/loglevel.js"),r=a.n(p),h=a("./node_modules/msgpack-lite/lib/browser.js"),u=a("./src/matchmaking/stats.ts"),d=a("../netplayjs-common/typedevent.ts"),v=function(g,y,_,x){function w(M){return M instanceof _?M:new _(function(T){T(M)})}return new(_||(_=Promise))(function(M,T){function U(S){try{b(x.next(S))}catch(I){T(I)}}function P(S){try{b(x.throw(S))}catch(I){T(I)}}function b(S){S.done?M(S.value):w(S.value).then(U,P)}b((x=x.apply(g,y||[])).next())})};class m extends c.default{constructor(y,_,x){super(),this.sendStats=new u.ConnectionStats,this.receiveStats=new u.ConnectionStats,this.onClose=new d.TypedEvent,this.closed=!1,this.client=y,this.peerID=_,this.peerConnection=new RTCPeerConnection({iceServers:y.iceServers}),window.addEventListener("beforeunload",w=>{var M;this.peerConnection.close(),(M=this.dataChannel)===null||M===void 0||M.close()}),this.peerConnection.onicecandidate=w=>{w.candidate&&this.client.send({kind:"send-message",type:"candidate",destinationID:_,payload:w.candidate})},this.peerConnection.onconnectionstatechange=w=>{r().debug(`ConnectionStateChange: ${this.peerConnection.connectionState}`),this.peerConnection.connectionState==="disconnected"&&this.close()},x?(this.peerConnection.onnegotiationneeded=()=>v(this,void 0,void 0,function*(){const w=yield this.peerConnection.createOffer();this.client.send({kind:"send-message",type:"offer",destinationID:_,payload:w}),yield this.peerConnection.setLocalDescription(w)}),this.setDataChannel(this.peerConnection.createDataChannel("data",{ordered:!0}))):this.peerConnection.ondatachannel=w=>{this.setDataChannel(w.channel)}}close(){var y;closed||(this.closed=!0,this.peerConnection.close(),(y=this.dataChannel)===null||y===void 0||y.close(),this.onClose.emit())}setDataChannel(y){this.dataChannel=y,this.dataChannel.binaryType="arraybuffer",this.dataChannel.onopen=_=>{this.emit("open")},this.dataChannel.onmessage=_=>{this.receiveStats.onMessage(_.data.byteLength),this.emit("data",h.decode(new Uint8Array(_.data)))},this.dataChannel.onclose=_=>{r().debug("Data channel closed..."),this.close()}}onSignalingMessage(y,_){return v(this,void 0,void 0,function*(){if(r().debug(`onSignalingMessage: ${y}, ${JSON.stringify(_)}`),y==="offer"){yield this.peerConnection.setRemoteDescription(_),r().debug("Generating answer...");const x=yield this.peerConnection.createAnswer();yield this.peerConnection.setLocalDescription(x),this.client.send({kind:"send-message",type:"answer",destinationID:this.peerID,payload:x})}else y==="answer"?yield this.peerConnection.setRemoteDescription(_):y==="candidate"&&(yield this.peerConnection.addIceCandidate(_))})}send(y){var _;if(((_=this.dataChannel)===null||_===void 0?void 0:_.readyState)!=="open")return;let x=h.encode(y);this.sendStats.onMessage(x.byteLength),this.dataChannel.send(x)}}}),"./src/matchmaking/stats.ts":((f,o,a)=>{a.r(o),a.d(o,{ConnectionStats:()=>c});class c{constructor(r=5e3){this.window=[],this.windowDuration=r}updateWindow(){const r=performance.now()-this.windowDuration;for(;this.window.length>0&&this.window[0].timestamp<r;)this.window.shift()}onMessage(r){this.window.push({timestamp:performance.now(),bytes:r}),this.updateWindow()}getPacketsPerSecond(){return this.updateWindow(),1e3*this.window.length/this.windowDuration}getAveragePacketSize(){return this.updateWindow(),this.window.reduce((h,u)=>h+u.bytes,0)/this.window.length}getBytesPerSecond(){return this.updateWindow(),1e3*this.window.reduce((h,u)=>h+u.bytes,0)/this.windowDuration}formatStats(){return`${this.getPacketsPerSecond().toFixed(2)} msgs/sec, ${this.getAveragePacketSize().toFixed(2)} bytes/msg, ${this.getBytesPerSecond()} bytes/sec`}}}),"./src/netcode/lockstep.ts":((f,o,a)=>{a.r(o),a.d(o,{LockstepNetcode:()=>h});var c=a("./src/debugging.ts"),p=a("../node_modules/chai/index.mjs"),r=a("./src/utils.ts");class h{constructor(d,v,m,g,y,_,x,w){this.frame=0,this.inputs=new Map,this.missedFrames=0,this.stateSyncsReceived=0,this.stateSyncsSent=0,this.isHost=d,this.state=v,this.players=m,this.timestep=g,this.pollInput=_,this.broadcastInput=x,this.stateSyncPeriod=y;for(let M of this.players)this.inputs.set(M,[]);if(this.isHost&&this.stateSyncPeriod>0)if(w)this.broadcastState=w;else throw new Error("Expected a broadcastState argument")}getLocalPlayer(){return this.players.filter(d=>d.isLocalPlayer())[0]}checkAllInputsReady(){for(let d of this.players)if((0,r.get)(this.inputs,d).length===0)return!1;return!0}tryAdvanceState(){if(!this.checkAllInputsReady()){this.missedFrames++;return}let d=new Map;for(let v of this.players){let m=(0,r.get)(this.inputs,v),g=(0,r.shift)(m);c.DEV&&p.assert.equal(g.frame,this.frame),d.set(v,g.input)}this.state.tick(d),this.frame++,this.tryStateSync(),this.processLocalInput()}start(){this.tryStateSync(),this.processLocalInput(),setInterval(()=>{this.tryAdvanceState()},this.timestep)}onStateSync(d,v){c.DEV&&p.assert.equal(d,this.frame,"Unexpected state sync frame."),this.state.deserialize(v),this.stateSyncsReceived++}tryStateSync(){this.isHost&&this.stateSyncPeriod>0&&this.frame%this.stateSyncPeriod==0&&(this.broadcastState(this.frame,this.state.serialize()),this.stateSyncsSent++)}processLocalInput(){let d=this.getLocalPlayer(),v=this.pollInput();c.DEV&&p.assert.isEmpty(this.inputs.get(d),"Local player already has input stored."),(0,r.get)(this.inputs,d).push({frame:this.frame,input:this.pollInput()}),this.broadcastInput(this.frame,v)}onRemoteInput(d,v,m){c.DEV&&p.assert.isTrue(v.isRemotePlayer(),"'player' must be remote.");const g=(0,r.get)(this.inputs,v),y=g.length===0?this.frame:g[g.length-1].frame+1;c.DEV&&p.assert.equal(d,y,"Unexpected Frame"),g.push({frame:d,input:m})}}}),"./src/netcode/rollback.ts":((f,o,a)=>{a.r(o),a.d(o,{RollbackNetcode:()=>d});var c=a("./src/utils.ts"),p=a("../node_modules/loglevel/lib/loglevel.js"),r=a("./src/debugging.ts"),h=a("../node_modules/chai/index.mjs");class u{constructor(m,g,y){this.frame=m,this.state=g,this.inputs=y}isPlayerInputPredicted(m){return(0,c.get)(this.inputs,m).isPrediction}anyInputPredicted(){for(const[m,{isPrediction:g}]of this.inputs.entries())if(g)return!0;return!1}allInputsSynced(){return!this.anyInputPredicted()}}class d{onStateSync(m,g){r.DEV&&h.assert.isFalse(this.isHost,"Only clients recieve state syncs.");let y=0;for(;this.history.length>1&&(r.DEV&&h.assert.isTrue(this.history[0].allInputsSynced()),this.history[0].frame<m);)(0,c.shift)(this.history),y++;r.DEV&&p.debug(`Cleaned up ${y} states.`),r.DEV&&h.assert.equal(this.history[0].frame,m),this.history[0].state=g,this.state.deserialize(g);for(let _=1;_<this.history.length;++_){let x=this.history[_];this.state.tick(this.getStateInputs(x.inputs)),x.state=(0,c.clone)(this.state.serialize())}r.DEV&&p.debug(`Resimulated ${this.history.length-1} states after state sync.`)}onRemoteInput(m,g,y){r.DEV&&h.assert.isTrue(g.isRemotePlayer(),"'player' must be a remote player."),r.DEV&&h.assert.isNotEmpty(this.history,"'history' cannot be empty.");let _=(0,c.get)(this.highestFrameReceived,g)+1;if(r.DEV&&h.assert.equal(_,m),this.highestFrameReceived.set(g,_),m>this.history[this.history.length-1].frame){(0,c.get)(this.future,g).push({frame:m,input:y});return}let x=null;for(let M=0;M<this.history.length;++M)if(this.history[M].isPlayerInputPredicted(g)){x=M;break}r.DEV&&h.assert.exists(x),r.DEV&&h.assert.equal(this.history[x].frame,m);let w=this.history[x-1];this.state.deserialize(w.state);for(let M=x;M<this.history.length;++M){let T=this.history[M],U=(0,c.get)(T.inputs,g);if(r.DEV&&h.assert.isTrue(U.isPrediction),M===x)r.DEV&&h.assert.equal(T.frame,m),U.isPrediction=!1,U.input=y;else{let P=this.history[M-1],b=(0,c.get)(P.inputs,g);U.input=b.input.predictNext()}this.state.tick(this.getStateInputs(T.inputs)),T.state=(0,c.clone)(this.state.serialize())}if(r.DEV&&p.debug(`Resimulated ${this.history.length-x} states after rollback.`),this.isHost){let M=0;for(;this.history.length>=2;){let T=this.history[0],U=this.history[1];if(r.DEV&&h.assert.isTrue(T.allInputsSynced()),U.allInputsSynced()){let P=(0,c.shift)(this.history);M++,this.broadcastState(P.frame,P.state)}else break}r.DEV&&p.debug(`Cleaned up ${M} states.`)}}constructor(m,g,y,_,x,w,M,T,U,P){if(this.isHost=m,this.state=g,this.players=y,this.maxPredictedFrames=x,this.broadcastInput=U,this.pingMeasure=w,this.timestep=M,this.pollInput=T,m)if(P)this.broadcastState=P;else throw new Error("Expected a broadcast state function.");let b=new Map;for(const[S,I]of _.entries())b.set(S,{input:I,isPrediction:!1});this.history=[new u(0,(0,c.clone)(this.state.serialize()),b)],this.future=new Map,this.highestFrameReceived=new Map;for(let S of this.players)this.future.set(S,[]),this.highestFrameReceived.set(S,0)}currentFrame(){return r.DEV&&h.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.history[this.history.length-1].frame}largestFutureSize(){return Math.max(...Array.from(this.future.values()).map(m=>m.length))}predictedFrames(){for(let m=0;m<this.history.length;++m)if(!this.history[m].allInputsSynced())return this.history.length-m;return 0}shouldStall(){return this.predictedFrames()>this.maxPredictedFrames}tick(){if(r.DEV&&h.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.shouldStall())return;const m=this.history[this.history.length-1],g=new Map;for(const[y,_]of m.inputs.entries())if(y.isLocalPlayer()){let x=this.pollInput();g.set(y,{input:x,isPrediction:!1}),this.broadcastInput(m.frame+1,x)}else if((0,c.get)(this.future,y).length>0){let x=(0,c.shift)((0,c.get)(this.future,y));r.DEV&&h.assert.equal(m.frame+1,x.frame),g.set(y,{input:x.input,isPrediction:!1})}else g.set(y,{input:_.input.predictNext(),isPrediction:!0});this.state.tick(this.getStateInputs(g)),this.history.push(new u(m.frame+1,(0,c.clone)(this.state.serialize()),g))}getStateInputs(m){let g=new Map;for(const[y,{input:_}]of m.entries())g.set(y,_);return g}start(){setInterval(()=>{let m=1;this.largestFutureSize()>0&&(m=2);for(let g=0;g<m;++g)this.tick()},this.timestep)}}}),"./src/serialization/autoserialize.ts":((f,o,a)=>{a.r(o),a.d(o,{deserialize:()=>r,serialize:()=>p});var c=a("./src/serialization/serialize.ts");function p(h){const u={};for(let d of Object.keys(h))u[d]=c.serialize(h[d]);return u}function r(h,u){for(const[d,v]of Object.entries(h))u[d]=c.deserialize(h[d])}}),"./src/serialization/serialize.ts":((f,o,a)=>{a.r(o),a.d(o,{CUSTOM_TYPES:()=>c,deserialize:()=>h,registerCustomType:()=>p,serialize:()=>r});const c=[];function p(u,d,v,m){c.push({klass:u,typeName:d,serializer:v,deserializer:m})}function r(u){if(typeof u=="number"||typeof u=="string"||typeof u=="boolean"||u===null)return u;if(u===void 0)return{__type:"undefined"};if(Array.isArray(u))return u.map(r);if(typeof u=="object"){for(let v of c)if(u instanceof v.klass)return{__type:v.typeName,data:v.serializer(u)};const d={};for(let v of Object.keys(u))d[v]=r(u[v]);return d}else throw new Error("Failed to serialize unknown type.")}function h(u){if(typeof u=="number"||typeof u=="string"||typeof u=="boolean"||u===null)return u;if(Array.isArray(u))return u.map(h);if(typeof u=="object")if(u.__type){if(u.__type==="undefined")return;for(let d of c)if(u.__type===d.typeName)return d.deserializer(u.data)}else{const d={};for(let v of Object.keys(u))d[v]=h(u[v]);return d}else throw new Error("Failed to deserialize unknown type.")}}),"./src/touchcontrols.ts":((f,o,a)=>{a.r(o),a.d(o,{TouchControl:()=>c,VirtualJoystick:()=>p});class c{}class p extends c{constructor(){super(),this.value={x:0,y:0},this.base=document.createElement("div"),this.base.style.width="1.5in",this.base.style.height="1.5in",this.base.style.backgroundColor="rgba(255, 255, 255, 0.5)",this.base.style.zIndex="3",this.base.style.borderRadius="50%",this.base.style.position="absolute",this.base.style.left="10px",this.base.style.bottom="10px",this.base.style.display="none",this.nub=document.createElement("div"),this.nub.style.width="0.5in",this.nub.style.height="0.5in",this.nub.style.backgroundColor="rgba(255, 255, 255, 1.0)",this.nub.style.zIndex="4",this.nub.style.borderRadius="50%",this.nub.style.pointerEvents="none",this.nub.style.position="absolute",this.nub.style.transform="translate(-50%, -50%)",this.nub.style.display="none",document.body.appendChild(this.base),document.body.appendChild(this.nub),this.base.addEventListener("touchstart",h=>{let u=h.targetTouches[0];this.updateTouch(u)}),this.base.addEventListener("touchmove",h=>{let u=h.targetTouches[0];this.updateTouch(u)}),this.base.addEventListener("touchend",h=>{h.targetTouches[0],this.updateTouch()})}show(){this.base.style.display="inherit",this.nub.style.display="inherit",this.updateTouch()}updateTouch(h){let u=this.base.getBoundingClientRect();if(h){let d={x:2*((h.clientX-u.left)/u.width-.5),y:2*((h.clientY-u.top)/u.height-.5)},v=Math.sqrt(d.x*d.x+d.y*d.y);v>1&&(d.x=d.x/v,d.y=d.y/v),this.value={x:d.x,y:-d.y},this.nub.style.left=`${(d.x/2+.5)*u.width+u.left}px`,this.nub.style.top=`${(d.y/2+.5)*u.height+u.top}px`}else this.nub.style.left=`${.5*u.width+u.left}px`,this.nub.style.top=`${.5*u.height+u.top}px`,this.value={x:0,y:0}}getValue(){return this.value}}}),"./src/types.ts":((f,o,a)=>{a.r(o),a.d(o,{NetplayInput:()=>r,NetplayPlayer:()=>h,NetplayState:()=>p});var c=a("./src/serialization/autoserialize.ts");class p{serialize(){return c.serialize(this)}deserialize(d){c.deserialize(d,this)}}class r{predictNext(){return this}serialize(){return c.serialize(this)}deserialize(d){c.deserialize(d,this)}}class h{constructor(d,v,m){this.id=d,this.isLocal=v,this.isHost=m}isLocalPlayer(){return this.isLocal}isRemotePlayer(){return!this.isLocal}isServer(){return this.isHost}isClient(){return!this.isHost}getID(){return this.id}}}),"./src/ui/gamemenu.ts":((f,o,a)=>{a.r(o),a.d(o,{GameMenu:()=>d});var c=a("../node_modules/lit-html/development/lit-html.js"),p=a("./src/matchmaking/client.ts"),r=a("../node_modules/query-string/index.js"),h=a("../node_modules/qrcode/lib/browser.js"),u=a("../netplayjs-common/typedevent.ts");class d{connectToHost(m){this.updateState({kind:"connecting-to-host"});const g=this.matchmaker.connectPeer(m);g.on("open",()=>{this.onClientStart.emit(g),this.updateState({kind:"game-in-progress"}),g.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})}constructor(){this.state={kind:"connecting-to-server"},this.onClientStart=new u.TypedEvent,this.onHostStart=new u.TypedEvent,this.root=this.createRootElement(),this.gameURL=window.location.href.split("#")[0];const m=r.parse(window.location.hash),g=m.server||this.getLocalStorageServerOverride()||p.DEFAULT_SERVER_URL;this.matchmaker=new p.MatchmakingClient(g),this.matchmaker.onRegistered.once(()=>{if(m.room){const y=m.room;this.connectToHost(y)}else{const y=this.matchmaker.clientID,_=this.getJoinURL(y),x=document.createElement("canvas");h.toCanvas(x,_),this.updateState({kind:"registered",clientID:y,joinURL:_,qrCanvas:x}),this.startHostListening()}}),this.render()}startHostListening(){this.hostListeningHandle=this.matchmaker.onConnection.on(m=>{m.on("open",()=>{this.onHostStart.emit(m),this.updateState({kind:"game-in-progress"}),m.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})})}stopHostListening(){this.hostListeningHandle.dispose()}startMatchmaking(){this.stopHostListening(),this.matchmaker.sendMatchRequest(this.gameURL,2,2),this.updateState({kind:"searching-for-matches"}),this.matchmaker.onHostMatch.once(m=>{this.updateState({kind:"hosting-public-match"}),this.startHostListening()}),this.matchmaker.onJoinMatch.once(m=>{this.connectToHost(m.hostID)})}updateState(m){this.state=m,this.render()}getLocalStorageServerOverride(){try{return window.localStorage.getItem("NETPLAYJS_SERVER_OVERRIDE")}catch{return null}}getJoinURL(m){let g={room:m};return this.matchmaker.serverURL!==p.DEFAULT_SERVER_URL&&(g.server=this.matchmaker.serverURL),`${this.gameURL}#${r.stringify(g)}`}centeredText(m){return c.html`<div
      style="display: flex; width: 100%; height: 100%; align-items: center; justify-content: center;"
    >
      <div style="font-size: 1.5em;">${m}</div>
    </div>`}menuContent(){if(this.state.kind==="connecting-to-server")return this.centeredText("Connecting to NetplayJS server...");if(this.state.kind==="registered")return c.html` <div
        style="display: grid; width: 100%; height: 100%; grid-template-columns: 1fr 1px 1fr; grid-column-gap: 10px;"
      >
        <div
          style="display: flex; flex-direction: column; align-items: center;"
        >
          <h1 style="margin: 5px;">Public Match</h1>
          <p>Play with random strangers on the internet.</p>
          <button
            style="font-size: 1.5em; background-color: #4CAF50; color: white; padding: 0.5em; border: none; cursor: pointer;"
            @click=${()=>this.startMatchmaking()}
          >
            Start Matchmaking
          </button>
        </div>
        <div
          style="display: flex; width: 100%; height: 100%; align-items: center; justify-content: center;"
        >
          <div style="background-color: black; width: 1px; height: 75%;"></div>
        </div>

        <div
          style="display: flex; flex-direction: column; align-items: center;"
        >
          <h1 style="margin: 5px;">Private Match</h1>
          <p>Invite players to a game via a link or QR code.</p>
          Join URL (send this to a friend):

          <a target="_blank" href="${this.state.joinURL}"> ${this.state.joinURL} </a>
          <div>${this.state.qrCanvas}</div>
        </div>
      </div>`;if(this.state.kind==="connecting-to-host")return this.centeredText("Connecting to host...");if(this.state.kind==="searching-for-matches")return this.centeredText("Searching for matches...");if(this.state.kind==="hosting-public-match")return this.centeredText("You are the host. Waiting for client to connect...");if(this.state.kind==="connection-closed")return this.centeredText("The connection was closed...")}render(){(0,c.render)(c.html`
        ${this.menuContent()}
        <div style="position: absolute; right: 10px; bottom: 10px;">
          <a target="_blank" style="text-decoration: none; color: black;" href="https://github.com/rameshvarun/netplayjs">NetplayJS v${a("./package.json").version}</a>
        </div>
      `,this.root),this.state.kind==="game-in-progress"?this.root.style.display="none":this.root.style.display="inherit"}createRootElement(){const m=document.createElement("div");return m.style.zIndex="1",m.style.position="absolute",m.style.backgroundColor="white",m.style.padding="10px",m.style.left="50%",m.style.top="50%",m.style.boxShadow="0px 0px 10px black",m.style.transform="translate(-50%, -50%)",m.style.boxSizing="border-box",m.style.borderRadius="5px",m.style.width="960px",m.style.height="400px",m.style.maxWidth="95%",m.style.maxHeight="95%",m.style.fontFamily="sans-serif",document.body.appendChild(m),m}}}),"./src/utils.ts":((f,o,a)=>{a.r(o),a.d(o,{clone:()=>p,createElementFromHTML:()=>h,get:()=>c,shift:()=>r});function c(u,d){let v=u.get(d);if(v!==void 0)return v;throw new Error(`Key ${String(d)} not in Map ${u.toString()}`)}function p(u){return JSON.parse(JSON.stringify(u))}function r(u){let d=u.shift();if(d!==void 0)return d;throw new Error(`Shift returned undefined from Array ${u.toString()}`)}function h(u){const d=document.createElement("div");return d.innerHTML=u,d.firstChild}}),"./src/vec2.ts":((f,o,a)=>{a.r(o),a.d(o,{Vec2:()=>p});var c=a("./src/serialization/serialize.ts");class p{constructor(h=0,u=0){this.x=h,this.y=u}multiplyScalar(h){return new p(this.x*h,this.y*h)}add(h){return new p(this.x+h.x,this.y+h.y)}subtract(h){return new p(this.x-h.x,this.y-h.y)}}c.registerCustomType(p,"netplayjs.Vec2",r=>[r.x,r.y],r=>new p(r[0],r[1]))}),"./src/wrappers/gamewrapper.ts":((f,o,a)=>{a.r(o),a.d(o,{GameWrapper:()=>m});var c=a("./src/defaultinput.ts"),p=a("./src/types.ts"),r=a("../node_modules/loglevel/lib/loglevel.js"),h=a("../node_modules/chai/index.mjs"),u=a("../node_modules/lit-html/development/lit-html.js"),d=a("./src/ui/gamemenu.ts"),v=function(g,y,_,x){function w(M){return M instanceof _?M:new _(function(T){T(M)})}return new(_||(_=Promise))(function(M,T){function U(S){try{b(x.next(S))}catch(I){T(I)}}function P(S){try{b(x.throw(S))}catch(I){T(I)}}function b(S){S.done?M(S.value):w(S.value).then(U,P)}b((x=x.apply(g,y||[])).next())})};class m{isChannelOrdered(y){return y.ordered}isChannelReliable(y){return y.maxPacketLifeTime===null&&y.maxRetransmits===null}checkChannel(y){h.assert.isTrue(this.isChannelOrdered(y),"Data Channel must be ordered."),h.assert.isTrue(this.isChannelReliable(y),"Channel must be reliable.")}constructor(y){if(this.gameClass=y,this.canvas=document.createElement("canvas"),this.canvas.width=y.canvasSize.width,this.canvas.height=y.canvasSize.height,this.canvas.style.backgroundColor="black",this.canvas.style.position="absolute",this.canvas.style.zIndex="0",this.canvas.style.boxShadow="0px 0px 10px black",this.resize(),window.addEventListener("resize",()=>this.resize()),document.body.appendChild(this.canvas),this.stats=document.createElement("div"),this.stats.style.zIndex="1",this.stats.style.position="absolute",this.stats.style.backgroundColor="rgba(0, 0, 0, 0.5)",this.stats.style.color="white",this.stats.style.padding="5px",this.stats.style.display="none",document.body.appendChild(this.stats),this.playerPausedIndicator=(()=>{const _=document.createElement("div");return _.style.zIndex="1",_.style.position="absolute",_.style.backgroundColor="rgba(0, 0, 0, 0.5)",_.style.color="white",_.style.padding="10px",_.style.left="50%",_.style.top="50%",_.style.transform="translate(-50%, -50%)",_.style.boxSizing="border-box",_.style.fontFamily="sans-serif",_.innerHTML=`
      <p align="center" style="margin: 3px">The other player has minimized or hidden their tab.</p>
      <p align="center" style="margin: 3px">The game may run slowly until they return.</p>
      `,_.style.display="none",document.body.appendChild(_),_})(),this.gameClass.touchControls&&window.navigator.userAgent.toLowerCase().includes("mobile"))for(let[_,x]of Object.entries(this.gameClass.touchControls))x.show();this.inputReader=new c.DefaultInputReader(document.body,this.canvas,this.gameClass.pointerLock||!1,this.gameClass.touchControls||{})}calculateLayout(y,_){const x=y.width/_.width,w=y.height/_.height,M=_.width*w>=y.width,T=M?x:w;let U=_.width*T,P=_.height*T,b=0,S=0;return M?S=y.height/2-P/2:b=y.width/2-U/2,{width:U,height:P,left:b,top:S}}resize(){const y=this.calculateLayout({width:window.innerWidth,height:window.innerHeight},this.gameClass.canvasSize);r.debug("Calculating new layout: %o",y),this.canvas.style.width=`${y.width}px`,this.canvas.style.height=`${y.height}px`,this.canvas.style.top=`${y.top}px`,this.canvas.style.left=`${y.left}px`}start(){return v(this,void 0,void 0,function*(){const y=new d.GameMenu;y.onClientStart.once(_=>{const x=[new p.NetplayPlayer(0,!1,!0),new p.NetplayPlayer(1,!0,!1)];this.watchRTCStats(_.peerConnection),this.startClient(x,_),this.startVisibilityWatcher(_)}),y.onHostStart.once(_=>{const x=[new p.NetplayPlayer(0,!0,!0),new p.NetplayPlayer(1,!1,!1)];this.watchRTCStats(_.peerConnection),this.startHost(x,_),this.startVisibilityWatcher(_)})})}startVisibilityWatcher(y){y.send({type:"visibility-state",value:document.visibilityState}),document.addEventListener("visibilitychange",()=>{r.debug(`My visibility state changed to: ${document.visibilityState}.`),y.send({type:"visibility-state",value:document.visibilityState})}),y.on("data",_=>{_.type==="visibility-state"&&(_.value==="hidden"?this.playerPausedIndicator.style.display="inherit":this.playerPausedIndicator.style.display="none")})}renderRTCStats(y){return u.html`
      <details>
        <summary>WebRTC Stats</summary>
        ${[...y.values()].map(_=>u.html`<div style="margin-left: 10px;">
            <details>
              <summary>${_.type}</summary>
              ${Object.entries(_).map(([x,w])=>{if(x!=="type")return u.html`<div style="margin-left: 10px;">${x}: ${_[x]}</div>`})}
            </details>
          </div>`)}
      </details>
    `}watchRTCStats(y){return v(this,void 0,void 0,function*(){const _=yield y.getStats();this.rtcStats=this.renderRTCStats(_),setTimeout(()=>v(this,void 0,void 0,function*(){yield this.watchRTCStats(y)}),1e3)})}}}),"./src/wrappers/localwrapper.ts":((f,o,a)=>{a.r(o),a.d(o,{LocalWrapper:()=>r});var c=a("./src/defaultinput.ts"),p=a("./src/types.ts");class r{getPlayers(u){return u==0?[new p.NetplayPlayer(0,!0,!0),new p.NetplayPlayer(1,!1,!1)]:[new p.NetplayPlayer(0,!1,!0),new p.NetplayPlayer(1,!0,!1)]}constructor(u){this.instances=[],this.gameClass=u,document.body.style.padding="5px";for(let d=0;d<2;++d){const v=document.createElement("canvas");v.width=u.canvasSize.width,v.height=u.canvasSize.height,v.tabIndex=0,v.style.backgroundColor="black",v.style.boxShadow="0px 0px 10px black",v.style.margin="5px",document.body.appendChild(v);const m=new c.DefaultInputReader(v,v,this.gameClass.pointerLock||!1,{}),g=this.getPlayers(d),y=new this.gameClass(v,g);this.instances.push({canvas:v,inputReader:m,game:y,players:g})}}start(){let u=performance.now(),d=v=>{if(v>=u+this.gameClass.timestep){let m=this.instances.map(g=>g.inputReader.getInput());for(let g of this.instances){let y=new Map;g.players.forEach((_,x)=>{y.set(_,m[x])}),g.game.tick(y),g.game.draw(g.canvas)}}requestAnimationFrame(d)};requestAnimationFrame(d)}}}),"./src/wrappers/lockstepwrapper.ts":((f,o,a)=>{a.r(o),a.d(o,{LockstepWrapper:()=>m});var c=a("./src/defaultinput.ts"),p=a("./src/ewmasd.ts"),r=a("./src/netcode/lockstep.ts"),h=a("../node_modules/loglevel/lib/loglevel.js"),u=a("./src/wrappers/gamewrapper.ts"),d=a("../node_modules/chai/index.mjs");const v=100;class m extends u.GameWrapper{constructor(y){super(y),this.pingMeasure=new p.default(.2)}getStateSyncPeriod(){return this.gameClass.deterministic?0:1}startHost(y,_){var x;(0,d.assert)(((x=_.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),h.info("Starting a lockstep host."),this.game=new this.gameClass(this.canvas,y),this.lockstepNetcode=new r.LockstepNetcode(!0,this.game,y,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(w,M)=>{_.send({type:"input",frame:w,input:M.serialize()})},(w,M)=>{_.send({type:"state",frame:w,state:M})}),_.on("data",w=>{if(w.type==="input"){let M=new c.DefaultInput;M.deserialize(w.input),this.lockstepNetcode.onRemoteInput(w.frame,y[1],M)}else w.type=="ping-req"?_.send({type:"ping-resp",sent_time:w.sent_time}):w.type=="ping-resp"&&this.pingMeasure.update(Date.now()-w.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{_.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startClient(y,_){var x;(0,d.assert)(((x=_.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),h.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,y),this.lockstepNetcode=new r.LockstepNetcode(!1,this.game,y,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(w,M)=>{_.send({type:"input",frame:w,input:M.serialize()})}),_.on("data",w=>{if(w.type==="input"){let M=new c.DefaultInput;M.deserialize(w.input),this.lockstepNetcode.onRemoteInput(w.frame,y[0],M)}else w.type==="state"?this.lockstepNetcode.onStateSync(w.frame,w.state):w.type=="ping-req"?_.send({type:"ping-resp",sent_time:w.sent_time}):w.type=="ping-resp"&&this.pingMeasure.update(Date.now()-w.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{_.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.lockstepNetcode.start();let y=_=>{this.game.draw(this.canvas),this.stats.innerHTML=`
      <div>Netcode Algorithm: Lockstep</div>
      <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
      <div>Frame Number: ${this.lockstepNetcode.frame}</div>
      <div>Missed Frames: ${this.lockstepNetcode.missedFrames}</div>

      <div>State Syncs: ${this.lockstepNetcode.stateSyncsSent} sent, ${this.lockstepNetcode.stateSyncsReceived} received</div>
      `,requestAnimationFrame(y)};requestAnimationFrame(y)}}}),"./src/wrappers/rollbackwrapper.ts":((f,o,a)=>{a.r(o),a.d(o,{RollbackWrapper:()=>g});var c=a("./src/defaultinput.ts"),p=a("./src/ewmasd.ts"),r=a("../node_modules/loglevel/lib/loglevel.js"),h=a("./src/wrappers/gamewrapper.ts"),u=a("./src/netcode/rollback.ts"),d=a("../node_modules/chai/index.mjs"),v=a("../node_modules/lit-html/development/lit-html.js");const m=100;class g extends h.GameWrapper{constructor(_){super(_),this.pingMeasure=new p.default(.2)}getInitialInputs(_){let x=new Map;for(let w of _)x.set(w,new c.DefaultInput);return x}startHost(_,x){var w;(0,d.assert)(((w=x.dataChannel)===null||w===void 0?void 0:w.readyState)==="open","DataChannel must be open."),r.info("Starting a lcokstep host."),this.game=new this.gameClass(this.canvas,_),this.rollbackNetcode=new u.RollbackNetcode(!0,this.game,_,this.getInitialInputs(_),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(M,T)=>{x.send({type:"input",frame:M,input:T.serialize()})},(M,T)=>{x.send({type:"state",frame:M,state:T})}),x.on("data",M=>{if(M.type==="input"){let T=new c.DefaultInput;T.deserialize(M.input),this.rollbackNetcode.onRemoteInput(M.frame,_[1],T)}else M.type=="ping-req"?x.send({type:"ping-resp",sent_time:M.sent_time}):M.type=="ping-resp"&&this.pingMeasure.update(Date.now()-M.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startClient(_,x){var w;(0,d.assert)(((w=x.dataChannel)===null||w===void 0?void 0:w.readyState)==="open","DataChannel must be open."),r.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,_),this.rollbackNetcode=new u.RollbackNetcode(!1,this.game,_,this.getInitialInputs(_),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(M,T)=>{x.send({type:"input",frame:M,input:T.serialize()})}),x.on("data",M=>{if(M.type==="input"){let T=new c.DefaultInput;T.deserialize(M.input),this.rollbackNetcode.onRemoteInput(M.frame,_[0],T)}else M.type==="state"?this.rollbackNetcode.onStateSync(M.frame,M.state):M.type=="ping-req"?x.send({type:"ping-resp",sent_time:M.sent_time}):M.type=="ping-resp"&&this.pingMeasure.update(Date.now()-M.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.rollbackNetcode.start();let _=x=>{this.game.draw(this.canvas);const w=v.html`
        <div>Netcode Algorithm: Rollback</div>
        <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
        <div>History Size: ${this.rollbackNetcode.history.length}</div>
        <div>Frame Number: ${this.rollbackNetcode.currentFrame()}</div>
        <div>Largest Future Size: ${this.rollbackNetcode.largestFutureSize()}</div>
        <div>Predicted Frames: ${this.rollbackNetcode.predictedFrames()}</div>
        <div title="If true, then the other player is running slow, so we wait for them.">Stalling: ${this.rollbackNetcode.shouldStall()}</div>
        ${this.rtcStats}`;v.render(w,this.stats),requestAnimationFrame(_)};requestAnimationFrame(_)}}}),"../netplayjs-common/typedevent.ts":((f,o,a)=>{a.r(o),a.d(o,{TypedEvent:()=>c});class c{constructor(){this.listeners=[],this.listenersOncer=[],this.on=r=>(this.listeners.push(r),{dispose:()=>this.off(r)}),this.once=r=>{this.listenersOncer.push(r)},this.off=r=>{var h=this.listeners.indexOf(r);h>-1&&this.listeners.splice(h,1)},this.emit=r=>{if(this.listeners.forEach(h=>h(r)),this.listenersOncer.length>0){const h=this.listenersOncer;this.listenersOncer=[],h.forEach(u=>u(r))}},this.pipe=r=>this.on(h=>r.emit(h))}}}),"../node_modules/type-detect/type-detect.js":(function(f,o,a){(function(c,p){f.exports=p()})(this,(function(){var c=typeof Promise=="function",p=typeof self=="object"?self:a.g,r=typeof Symbol<"u",h=typeof Map<"u",u=typeof Set<"u",d=typeof WeakMap<"u",v=typeof WeakSet<"u",m=typeof DataView<"u",g=r&&typeof Symbol.iterator<"u",y=r&&typeof Symbol.toStringTag<"u",_=u&&typeof Set.prototype.entries=="function",x=h&&typeof Map.prototype.entries=="function",w=_&&Object.getPrototypeOf(new Set().entries()),M=x&&Object.getPrototypeOf(new Map().entries()),T=g&&typeof Array.prototype[Symbol.iterator]=="function",U=T&&Object.getPrototypeOf([][Symbol.iterator]()),P=g&&typeof String.prototype[Symbol.iterator]=="function",b=P&&Object.getPrototypeOf(""[Symbol.iterator]()),S=8,I=-1;function z(V){var A=typeof V;if(A!=="object")return A;if(V===null)return"null";if(V===p)return"global";if(Array.isArray(V)&&(y===!1||!(Symbol.toStringTag in V)))return"Array";if(typeof window=="object"&&window!==null){if(typeof window.location=="object"&&V===window.location)return"Location";if(typeof window.document=="object"&&V===window.document)return"Document";if(typeof window.navigator=="object"){if(typeof window.navigator.mimeTypes=="object"&&V===window.navigator.mimeTypes)return"MimeTypeArray";if(typeof window.navigator.plugins=="object"&&V===window.navigator.plugins)return"PluginArray"}if((typeof window.HTMLElement=="function"||typeof window.HTMLElement=="object")&&V instanceof window.HTMLElement){if(V.tagName==="BLOCKQUOTE")return"HTMLQuoteElement";if(V.tagName==="TD")return"HTMLTableDataCellElement";if(V.tagName==="TH")return"HTMLTableHeaderCellElement"}}var L=y&&V[Symbol.toStringTag];if(typeof L=="string")return L;var k=Object.getPrototypeOf(V);return k===RegExp.prototype?"RegExp":k===Date.prototype?"Date":c&&k===Promise.prototype?"Promise":u&&k===Set.prototype?"Set":h&&k===Map.prototype?"Map":v&&k===WeakSet.prototype?"WeakSet":d&&k===WeakMap.prototype?"WeakMap":m&&k===DataView.prototype?"DataView":h&&k===M?"Map Iterator":u&&k===w?"Set Iterator":T&&k===U?"Array Iterator":P&&k===b?"String Iterator":k===null?"Object":Object.prototype.toString.call(V).slice(S,I)}return z}))}),"?9a07":(()=>{}),"../node_modules/chai/index.mjs":((f,o,a)=>{a.r(o),a.d(o,{Assertion:()=>h,AssertionError:()=>u,assert:()=>y,config:()=>v,core:()=>_,default:()=>x,expect:()=>p,should:()=>g,use:()=>m,util:()=>d,version:()=>r});var c=a("../node_modules/chai/index.js");const p=c.expect,r=c.version,h=c.Assertion,u=c.AssertionError,d=c.util,v=c.config,m=c.use,g=c.should,y=c.assert,_=c.core,x=c}),"../node_modules/eventemitter3/index.mjs":((f,o,a)=>{a.r(o),a.d(o,{EventEmitter:()=>c,default:()=>p});var c=a("../node_modules/eventemitter3/index.js");const p=c}),"../node_modules/lit-html/development/lit-html.js":((f,o,a)=>{a.r(o),a.d(o,{_$LH:()=>H,html:()=>ge,noChange:()=>Te,nothing:()=>pe,render:()=>xe,svg:()=>Le});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var c,p,r,h;const u=window,d=Se=>{u.emitLitDebugLogEvents&&u.dispatchEvent(new CustomEvent("lit-debug",{detail:Se}))};let v=0,m;(c=u.litIssuedWarnings)!==null&&c!==void 0||(u.litIssuedWarnings=new Set),m=(Se,G)=>{G+=Se?` See https://lit.dev/msg/${Se} for more information.`:"",u.litIssuedWarnings.has(G)||(console.warn(G),u.litIssuedWarnings.add(G))},m("dev-mode","Lit is in dev mode. Not recommended for production!");const g=!((p=u.ShadyDOM)===null||p===void 0)&&p.inUse&&((r=u.ShadyDOM)===null||r===void 0?void 0:r.noPatch)===!0?u.ShadyDOM.wrap:Se=>Se,y=u.trustedTypes,_=y?y.createPolicy("lit-html",{createHTML:Se=>Se}):void 0,x=Se=>Se,w=(Se,G,me)=>x,M=Se=>{if(Re!==w)throw new Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");Re=Se},T=()=>{Re=w},U=(Se,G,me)=>Re(Se,G,me),P="$lit$",b=`lit$${String(Math.random()).slice(9)}$`,S="?"+b,I=`<${S}>`,z=document,V=()=>z.createComment(""),A=Se=>Se===null||typeof Se!="object"&&typeof Se!="function",L=Array.isArray,k=Se=>L(Se)||typeof(Se==null?void 0:Se[Symbol.iterator])=="function",B=`[ 	
\f\r]`,Z=`[^ 	
\f\r"'\`<>=]`,le=`[^\\s"'>=/]`,fe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,re=1,de=2,ne=3,ue=/-->/g,O=/>/g,j=new RegExp(`>|${B}(?:(${le}+)(${B}*=${B}*(?:${Z}|("|')|))|$)`,"g"),ie=0,ce=1,ye=2,N=3,D=/'/g,E=/"/g,$=/^(?:script|style|textarea|title)$/i,X=1,K=2,J=1,ee=2,q=3,R=4,C=5,W=6,te=7,he=Se=>(G,...me)=>(G.some(we=>we===void 0)&&console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`),{_$litType$:Se,strings:G,values:me}),ge=he(X),Le=he(K),Te=Symbol.for("lit-noChange"),pe=Symbol.for("lit-nothing"),Ee=new WeakMap,be=z.createTreeWalker(z,129,null,!1);let Re=w;const Ce=(Se,G)=>{const me=Se.length-1,we=[];let Pe=G===K?"<svg>":"",Ve,Ue=fe;for(let je=0;je<me;je++){const et=Se[je];let Et=-1,_t,ct=0,Mt;for(;ct<et.length&&(Ue.lastIndex=ct,Mt=Ue.exec(et),Mt!==null);)if(ct=Ue.lastIndex,Ue===fe){if(Mt[re]==="!--")Ue=ue;else if(Mt[re]!==void 0)Ue=O;else if(Mt[de]!==void 0)$.test(Mt[de])&&(Ve=new RegExp(`</${Mt[de]}`,"g")),Ue=j;else if(Mt[ne]!==void 0)throw new Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else Ue===j?Mt[ie]===">"?(Ue=Ve??fe,Et=-1):Mt[ce]===void 0?Et=-2:(Et=Ue.lastIndex-Mt[ye].length,_t=Mt[ce],Ue=Mt[N]===void 0?j:Mt[N]==='"'?E:D):Ue===E||Ue===D?Ue=j:Ue===ue||Ue===O?Ue=fe:(Ue=j,Ve=void 0);console.assert(Et===-1||Ue===j||Ue===D||Ue===E,"unexpected parse state B");const si=Ue===j&&Se[je+1].startsWith("/>")?" ":"";Pe+=Ue===fe?et+I:Et>=0?(we.push(_t),et.slice(0,Et)+P+et.slice(Et)+b+si):et+b+(Et===-2?(we.push(void 0),je):si)}const nt=Pe+(Se[me]||"<?>")+(G===K?"</svg>":"");if(!Array.isArray(Se)||!Se.hasOwnProperty("raw")){let je="invalid template strings array";throw je=`
          Internal Error: expected template strings to be an array
          with a 'raw' field. Faking a template strings array by
          calling html or svg like an ordinary function is effectively
          the same as calling unsafeHtml and can lead to major security
          issues, e.g. opening your code up to XSS attacks.

          If you're using the html or svg tagged template functions normally
          and still seeing this error, please file a bug at
          https://github.com/lit/lit/issues/new?template=bug_report.md
          and include information about your build tooling, if any.
        `.trim().replace(/\n */g,`
`),new Error(je)}return[_!==void 0?_.createHTML(nt):nt,we]};class ke{constructor({strings:G,["_$litType$"]:me},we){this.parts=[];let Pe,Ve=0,Ue=0;const nt=G.length-1,je=this.parts,[et,Et]=Ce(G,me);if(this.el=ke.createElement(et,we),be.currentNode=this.el.content,me===K){const _t=this.el.content,ct=_t.firstChild;ct.remove(),_t.append(...ct.childNodes)}for(;(Pe=be.nextNode())!==null&&je.length<nt;){if(Pe.nodeType===1){{const _t=Pe.localName;if(/^(?:textarea|template)$/i.test(_t)&&Pe.innerHTML.includes(b)){const ct=`Expressions are not supported inside \`${_t}\` elements. See https://lit.dev/msg/expression-in-${_t} for more information.`;if(_t==="template")throw new Error(ct);m("",ct)}}if(Pe.hasAttributes()){const _t=[];for(const ct of Pe.getAttributeNames())if(ct.endsWith(P)||ct.startsWith(b)){const Mt=Et[Ue++];if(_t.push(ct),Mt!==void 0){const js=Pe.getAttribute(Mt.toLowerCase()+P).split(b),ri=/([.?@])?(.*)/.exec(Mt);je.push({type:J,index:Ve,name:ri[2],strings:js,ctor:ri[1]==="."?se:ri[1]==="?"?Me:ri[1]==="@"?Ae:rt})}else je.push({type:W,index:Ve})}for(const ct of _t)Pe.removeAttribute(ct)}if($.test(Pe.tagName)){const _t=Pe.textContent.split(b),ct=_t.length-1;if(ct>0){Pe.textContent=y?y.emptyScript:"";for(let Mt=0;Mt<ct;Mt++)Pe.append(_t[Mt],V()),be.nextNode(),je.push({type:ee,index:++Ve});Pe.append(_t[ct],V())}}}else if(Pe.nodeType===8)if(Pe.data===S)je.push({type:ee,index:Ve});else{let ct=-1;for(;(ct=Pe.data.indexOf(b,ct+1))!==-1;)je.push({type:te,index:Ve}),ct+=b.length-1}Ve++}d==null||d({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:G})}static createElement(G,me){const we=z.createElement("template");return we.innerHTML=G,we}}function Ie(Se,G,me=Se,we){var Pe,Ve,Ue,nt;if(G===Te)return G;let je=we!==void 0?(Pe=me.__directives)===null||Pe===void 0?void 0:Pe[we]:me.__directive;const et=A(G)?void 0:G._$litDirective$;return(je==null?void 0:je.constructor)!==et&&((Ve=je==null?void 0:je._$notifyDirectiveConnectionChanged)===null||Ve===void 0||Ve.call(je,!1),et===void 0?je=void 0:(je=new et(Se),je._$initialize(Se,me,we)),we!==void 0?((Ue=(nt=me).__directives)!==null&&Ue!==void 0?Ue:nt.__directives=[])[we]=je:me.__directive=je),je!==void 0&&(G=Ie(Se,je._$resolve(Se,G.values),je,we)),G}class Ye{constructor(G,me){this._parts=[],this._$disconnectableChildren=void 0,this._$template=G,this._$parent=me}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(G){var me;const{el:{content:we},parts:Pe}=this._$template,Ve=((me=G==null?void 0:G.creationScope)!==null&&me!==void 0?me:z).importNode(we,!0);be.currentNode=Ve;let Ue=be.nextNode(),nt=0,je=0,et=Pe[0];for(;et!==void 0;){if(nt===et.index){let Et;et.type===ee?Et=new $e(Ue,Ue.nextSibling,this,G):et.type===J?Et=new et.ctor(Ue,et.name,et.strings,this,G):et.type===W&&(Et=new Be(Ue,this,G)),this._parts.push(Et),et=Pe[++je]}nt!==(et==null?void 0:et.index)&&(Ue=be.nextNode(),nt++)}return Ve}_update(G){let me=0;for(const we of this._parts)we!==void 0&&(d==null||d({kind:"set part",part:we,value:G[me],valueIndex:me,values:G,templateInstance:this}),we.strings!==void 0?(we._$setValue(G,we,me),me+=we.strings.length-2):we._$setValue(G[me])),me++}}class $e{constructor(G,me,we,Pe){var Ve;this.type=ee,this._$committedValue=pe,this._$disconnectableChildren=void 0,this._$startNode=G,this._$endNode=me,this._$parent=we,this.options=Pe,this.__isConnected=(Ve=Pe==null?void 0:Pe.isConnected)!==null&&Ve!==void 0?Ve:!0,this._textSanitizer=void 0}get _$isConnected(){var G,me;return(me=(G=this._$parent)===null||G===void 0?void 0:G._$isConnected)!==null&&me!==void 0?me:this.__isConnected}get parentNode(){let G=g(this._$startNode).parentNode;const me=this._$parent;return me!==void 0&&(G==null?void 0:G.nodeType)===11&&(G=me.parentNode),G}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(G,me=this){var we;if(this.parentNode===null)throw new Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(G=Ie(this,G,me),A(G))G===pe||G==null||G===""?(this._$committedValue!==pe&&(d==null||d({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear()),this._$committedValue=pe):G!==this._$committedValue&&G!==Te&&this._commitText(G);else if(G._$litType$!==void 0)this._commitTemplateResult(G);else if(G.nodeType!==void 0){if(((we=this.options)===null||we===void 0?void 0:we.host)===G){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",G,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(G)}else k(G)?this._commitIterable(G):this._commitText(G)}_insert(G){return g(g(this._$startNode).parentNode).insertBefore(G,this._$endNode)}_commitNode(G){var me;if(this._$committedValue!==G){if(this._$clear(),Re!==w){const we=(me=this._$startNode.parentNode)===null||me===void 0?void 0:me.nodeName;if(we==="STYLE"||we==="SCRIPT"){let Pe="Forbidden";throw we==="STYLE"?Pe="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and make do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.":Pe="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.",new Error(Pe)}}d==null||d({kind:"commit node",start:this._$startNode,parent:this._$parent,value:G,options:this.options}),this._$committedValue=this._insert(G)}}_commitText(G){if(this._$committedValue!==pe&&A(this._$committedValue)){const me=g(this._$startNode).nextSibling;this._textSanitizer===void 0&&(this._textSanitizer=U(me,"data","property")),G=this._textSanitizer(G),d==null||d({kind:"commit text",node:me,value:G,options:this.options}),me.data=G}else{const me=z.createTextNode("");this._commitNode(me),this._textSanitizer===void 0&&(this._textSanitizer=U(me,"data","property")),G=this._textSanitizer(G),d==null||d({kind:"commit text",node:me,value:G,options:this.options}),me.data=G}this._$committedValue=G}_commitTemplateResult(G){var me;const{values:we,["_$litType$"]:Pe}=G,Ve=typeof Pe=="number"?this._$getTemplate(G):(Pe.el===void 0&&(Pe.el=ke.createElement(Pe.h,this.options)),Pe);if(((me=this._$committedValue)===null||me===void 0?void 0:me._$template)===Ve)d==null||d({kind:"template updating",template:Ve,instance:this._$committedValue,parts:this._$committedValue._parts,options:this.options,values:we}),this._$committedValue._update(we);else{const Ue=new Ye(Ve,this),nt=Ue._clone(this.options);d==null||d({kind:"template instantiated",template:Ve,instance:Ue,parts:Ue._parts,options:this.options,fragment:nt,values:we}),Ue._update(we),d==null||d({kind:"template instantiated and updated",template:Ve,instance:Ue,parts:Ue._parts,options:this.options,fragment:nt,values:we}),this._commitNode(nt),this._$committedValue=Ue}}_$getTemplate(G){let me=Ee.get(G.strings);return me===void 0&&Ee.set(G.strings,me=new ke(G)),me}_commitIterable(G){L(this._$committedValue)||(this._$committedValue=[],this._$clear());const me=this._$committedValue;let we=0,Pe;for(const Ve of G)we===me.length?me.push(Pe=new $e(this._insert(V()),this._insert(V()),this,this.options)):Pe=me[we],Pe._$setValue(Ve),we++;we<me.length&&(this._$clear(Pe&&g(Pe._$endNode).nextSibling,we),me.length=we)}_$clear(G=g(this._$startNode).nextSibling,me){var we;for((we=this._$notifyConnectionChanged)===null||we===void 0||we.call(this,!1,!0,me);G&&G!==this._$endNode;){const Pe=g(G).nextSibling;g(G).remove(),G=Pe}}setConnected(G){var me;if(this._$parent===void 0)this.__isConnected=G,(me=this._$notifyConnectionChanged)===null||me===void 0||me.call(this,G);else throw new Error("part.setConnected() may only be called on a RootPart returned from render().")}}class rt{constructor(G,me,we,Pe,Ve){this.type=J,this._$committedValue=pe,this._$disconnectableChildren=void 0,this.element=G,this.name=me,this._$parent=Pe,this.options=Ve,we.length>2||we[0]!==""||we[1]!==""?(this._$committedValue=new Array(we.length-1).fill(new String),this.strings=we):this._$committedValue=pe,this._sanitizer=void 0}get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}_$setValue(G,me=this,we,Pe){const Ve=this.strings;let Ue=!1;if(Ve===void 0)G=Ie(this,G,me,0),Ue=!A(G)||G!==this._$committedValue&&G!==Te,Ue&&(this._$committedValue=G);else{const nt=G;G=Ve[0];let je,et;for(je=0;je<Ve.length-1;je++)et=Ie(this,nt[we+je],me,je),et===Te&&(et=this._$committedValue[je]),Ue||(Ue=!A(et)||et!==this._$committedValue[je]),et===pe?G=pe:G!==pe&&(G+=(et??"")+Ve[je+1]),this._$committedValue[je]=et}Ue&&!Pe&&this._commitValue(G)}_commitValue(G){G===pe?g(this.element).removeAttribute(this.name):(this._sanitizer===void 0&&(this._sanitizer=Re(this.element,this.name,"attribute")),G=this._sanitizer(G??""),d==null||d({kind:"commit attribute",element:this.element,name:this.name,value:G,options:this.options}),g(this.element).setAttribute(this.name,G??""))}}class se extends rt{constructor(){super(...arguments),this.type=q}_commitValue(G){this._sanitizer===void 0&&(this._sanitizer=Re(this.element,this.name,"property")),G=this._sanitizer(G),d==null||d({kind:"commit property",element:this.element,name:this.name,value:G,options:this.options}),this.element[this.name]=G===pe?void 0:G}}const Fe=y?y.emptyScript:"";class Me extends rt{constructor(){super(...arguments),this.type=R}_commitValue(G){d==null||d({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(G&&G!==pe),options:this.options}),G&&G!==pe?g(this.element).setAttribute(this.name,Fe):g(this.element).removeAttribute(this.name)}}class Ae extends rt{constructor(G,me,we,Pe,Ve){if(super(G,me,we,Pe,Ve),this.type=C,this.strings!==void 0)throw new Error(`A \`<${G.localName}>\` has a \`@${me}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(G,me=this){var we;if(G=(we=Ie(this,G,me,0))!==null&&we!==void 0?we:pe,G===Te)return;const Pe=this._$committedValue,Ve=G===pe&&Pe!==pe||G.capture!==Pe.capture||G.once!==Pe.once||G.passive!==Pe.passive,Ue=G!==pe&&(Pe===pe||Ve);d==null||d({kind:"commit event listener",element:this.element,name:this.name,value:G,options:this.options,removeListener:Ve,addListener:Ue,oldListener:Pe}),Ve&&this.element.removeEventListener(this.name,this,Pe),Ue&&this.element.addEventListener(this.name,this,G),this._$committedValue=G}handleEvent(G){var me,we;typeof this._$committedValue=="function"?this._$committedValue.call((we=(me=this.options)===null||me===void 0?void 0:me.host)!==null&&we!==void 0?we:this.element,G):this._$committedValue.handleEvent(G)}}class Be{constructor(G,me,we){this.element=G,this.type=W,this._$disconnectableChildren=void 0,this._$parent=me,this.options=we}get _$isConnected(){return this._$parent._$isConnected}_$setValue(G){d==null||d({kind:"commit to element binding",element:this.element,value:G,options:this.options}),Ie(this,G)}}const H={_boundAttributeSuffix:P,_marker:b,_markerMatch:S,_HTML_RESULT:X,_getTemplateHtml:Ce,_TemplateInstance:Ye,_isIterable:k,_resolveDirective:Ie,_ChildPart:$e,_AttributePart:rt,_BooleanAttributePart:Me,_EventPart:Ae,_PropertyPart:se,_ElementPart:Be},Y=u.litHtmlPolyfillSupportDevMode;Y==null||Y(ke,$e),((h=u.litHtmlVersions)!==null&&h!==void 0?h:u.litHtmlVersions=[]).push("2.7.0"),u.litHtmlVersions.length>1&&m("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.");const xe=(Se,G,me)=>{var we,Pe;if(G==null)throw new TypeError(`The container to render into may not be ${G}`);const Ve=v++,Ue=(we=me==null?void 0:me.renderBefore)!==null&&we!==void 0?we:G;let nt=Ue._$litPart$;if(d==null||d({kind:"begin render",id:Ve,value:Se,container:G,options:me,part:nt}),nt===void 0){const je=(Pe=me==null?void 0:me.renderBefore)!==null&&Pe!==void 0?Pe:null;Ue._$litPart$=nt=new $e(G.insertBefore(V(),je),je,void 0,me??{})}return nt._$setValue(Se),d==null||d({kind:"end render",id:Ve,value:Se,container:G,options:me,part:nt}),nt};xe.setSanitizer=M,xe.createSanitizer=U,xe._testOnlyClearSanitizerFactoryDoNotCallOrElse=T}),"./package.json":(f=>{f.exports=JSON.parse(`{"name":"netplayjs","version":"0.4.0","main":"dist/netplay.js","types":"./dist/types/index.d.ts","description":"A framework for making P2P multiplayer games in Javascript.","repository":{"type":"git","url":"https://github.com/rameshvarun/netplayjs.git"},"keywords":["multiplayer","webrtc","typescript","p2p","javascript","rtc"],"homepage":"https://rameshvarun.github.io/netplayjs/","dependencies":{"@types/msgpack-lite":"^0.1.8","@vramesh/netplayjs-common":"^0.0.1","chai":"^4.3.0","eventemitter3":"^5.0.0","lit-html":"^2.7.0","loglevel":"^1.7.1","msgpack-lite":"^0.1.26","qrcode":"^1.5.1","query-string":"^6.14.0","react":"^18.2.0","react-dom":"^18.2.0","type-fest":"^0.8.1"},"scripts":{"build":"rm -rf dist/ && npm run typegen && webpack --env production && webpack --env development","build:watch":"watch 'npm run build' src/","format":"prettier --write src/**/*.ts src/*.ts","typecheck":"tsc --noEmit","check-format":"prettier-check src/**/*.ts","test":"jest","typegen":"tsc --declaration --emitDeclarationOnly","prepublish":"cp ../README.md . && cp -r ../media ."},"license":"ISC","devDependencies":{"@types/chai":"^4.2.15","@types/jest":"^26.0.20","jest":"^26.6.3","madge":"^4.0.2","prettier":"^2.2.1","prettier-check":"^2.0.0","ts-jest":"^26.5.1","ts-loader":"^9.4.2","typescript":"^4.5.5","watch":"^1.0.2","webpack":"^5.77.0","webpack-cli":"^5.0.1","webpack-merge":"^5.8.0"}}`)})},i={};function s(f){var o=i[f];if(o!==void 0)return o.exports;var a=i[f]={exports:{}};return t[f].call(a.exports,a,a.exports,s),a.exports}s.n=f=>{var o=f&&f.__esModule?()=>f.default:()=>f;return s.d(o,{a:o}),o},s.d=(f,o)=>{for(var a in o)s.o(o,a)&&!s.o(f,a)&&Object.defineProperty(f,a,{enumerable:!0,get:o[a]})},s.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})(),s.o=(f,o)=>Object.prototype.hasOwnProperty.call(f,o),s.r=f=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(f,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(f,"__esModule",{value:!0})};var l={};return(()=>{/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/s.r(l),s.d(l,{DefaultInput:()=>o.DefaultInput,DefaultInputReader:()=>o.DefaultInputReader,Game:()=>r.Game,GameWrapper:()=>a.GameWrapper,LocalWrapper:()=>u.LocalWrapper,LockstepWrapper:()=>c.LockstepWrapper,NetplayInput:()=>f.NetplayInput,NetplayPlayer:()=>f.NetplayPlayer,NetplayState:()=>f.NetplayState,RollbackWrapper:()=>p.RollbackWrapper,TouchControl:()=>h.TouchControl,Vec2:()=>d.Vec2,VirtualJoystick:()=>h.VirtualJoystick});var f=s("./src/types.ts"),o=s("./src/defaultinput.ts"),a=s("./src/wrappers/gamewrapper.ts"),c=s("./src/wrappers/lockstepwrapper.ts"),p=s("./src/wrappers/rollbackwrapper.ts"),r=s("./src/game.ts"),h=s("./src/touchcontrols.ts"),u=s("./src/wrappers/localwrapper.ts"),d=s("./src/vec2.ts")})(),l})())})(nl)),nl.exports}var ir=Db();const Lb="wss://netplayjs.varunramesh.net/";class Nb{constructor(e,t,i=Rb()){qe(this,"wrapper");qe(this,"socket");qe(this,"peer");qe(this,"channel");qe(this,"credentialAbort",new AbortController);qe(this,"credentialTimer");qe(this,"remote","");qe(this,"self","");qe(this,"isHost",!0);qe(this,"candidates",[]);qe(this,"listeners",[]);qe(this,"timers",[]);qe(this,"libraryListeners",[]);qe(this,"timer");qe(this,"closed",!1);qe(this,"lastPacket",0);qe(this,"lastPing",0);qe(this,"update",{status:"offline",invite:"",message:"",localId:0,ping:0});qe(this,"simulation");qe(this,"confirmed");this.input=e,this.changed=t,this.ice=i}publish(e){Object.assign(this.update,e),this.changed({...this.update})}async connect(e="",t=""){this.isHost=!e,this.publish({status:"connecting",message:"Connecting to the signaling service…",localId:this.isHost?0:1});try{const i=this.ice.credentialsUrl?await Pb(this.ice.credentialsUrl,t,this.credentialAbort.signal):void 0;if(this.closed)return;i&&(this.credentialTimer=setTimeout(()=>this.fail("Relay credentials expired. Return to the lobby and reconnect to continue."),Math.max(0,i.expiresAt-Date.now())));const s=this.socket=new WebSocket(Lb);this.timer=setTimeout(()=>this.fail("The signaling service did not answer. Solo racing is available; retry or configure VITE_SIGNALING_URL."),15e3),s.onerror=()=>this.fail("Cannot reach the signaling service. Try again or play solo racing."),s.onclose=()=>{!this.closed&&this.update.status!=="connected"&&this.fail("The signaling service closed the connection.")},s.onmessage=async l=>{try{const f=JSON.parse(l.data);if(f.kind==="registration-success"){if(clearTimeout(this.timer),this.self=f.clientID,typeof this.self!="string")throw new Error("Invalid signaling registration");const o=(i==null?void 0:i.iceServers)??Ed(Array.isArray(f.iceServers)?f.iceServers:[]);if(this.ice.policy==="relay"&&!wd(o))throw new Error("Relay-only mode requires configured TURN credentials.");if(e){if(!/^[a-f0-9-]{36}$/i.test(e))throw new Error("Invalid invite room");this.remote=e,this.createPeer(o,!0),this.publish({status:"joining",message:"Establishing the peer connection…"}),await this.offer()}else{const a=new URL(location.href);a.hash=`room=${this.self}`,this.publish({status:"hosting",invite:a.href,message:"Share this invite with your opponent."}),this.createPeer(o,!1)}}else if(f.kind==="peer-message"){if(this.remote&&f.sourceID!==this.remote)return;if(!this.remote){if(f.type!=="offer"||!this.isHost)return;this.remote=f.sourceID,this.publish({status:"joining",message:"A player is joining…"})}await this.signal(f.type,f.payload)}else if(f.kind==="send-message-failure"||f.kind==="server-error")throw new Error(f.reason??"The invite is no longer available.")}catch(f){this.fail(f instanceof Error?f.message:"Connection setup failed.")}}}catch(i){this.closed||this.fail(i instanceof Error&&i.name!=="AbortError"&&i.name!=="TimeoutError"?i.message:"Relay connection setup was cancelled or timed out.")}}createPeer(e,t){const i=this.peer=new RTCPeerConnection({iceServers:e,iceTransportPolicy:this.ice.policy});i.onicecandidate=s=>{s.candidate&&this.sendSignal("candidate",s.candidate.toJSON())},i.ondatachannel=s=>this.attach(s.channel),i.onconnectionstatechange=()=>{i.connectionState==="connected"&&this.inspectRoute(),i.connectionState==="failed"&&this.fail("Peer-to-peer connection failed. Some networks require a TURN relay; rehost or use solo racing."),(i.connectionState==="disconnected"||i.connectionState==="closed")&&(this.closed||this.fail("The other player disconnected. The online round has ended; no winner was awarded."))},t&&this.attach(i.createDataChannel("diggity",{ordered:!0})),t&&(this.timer=setTimeout(()=>this.fail("Peer connection timed out. Check the invite, firewall, or TURN configuration."),45e3))}async offer(){const e=this.peer;await e.setLocalDescription(await e.createOffer()),this.sendSignal("offer",e.localDescription)}sendSignal(e,t){var i;((i=this.socket)==null?void 0:i.readyState)===WebSocket.OPEN&&this.remote&&this.socket.send(JSON.stringify({kind:"send-message",destinationID:this.remote,type:e,payload:t}))}async signal(e,t){const i=this.peer;if(i)if(e==="offer"){this.timer=setTimeout(()=>this.fail("The joining peer did not complete the connection."),45e3),await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[],await i.setLocalDescription(await i.createAnswer()),this.sendSignal("answer",i.localDescription)}else if(e==="answer"){await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[]}else e==="candidate"&&(i.remoteDescription?await i.addIceCandidate(t):this.candidates.push(t))}async inspectRoute(){try{if(this.peer){const e=Ib(await this.peer.getStats());this.closed||this.publish({route:e})}}catch{}}attach(e){this.channel=e,e.onopen=()=>{this.inspectRoute(),clearTimeout(this.timer),this.lastPacket=performance.now(),this.beginRollback(),this.publish({status:"connected",message:"P2P connected. Both players must ready up."})},e.onclose=()=>{this.closed||this.fail("The peer connection closed. Return to the lobby to rehost.")},e.onerror=()=>this.fail("The peer data channel failed."),e.onmessage=t=>{try{if(typeof t.data!="string"||t.data.length>15e5)throw new Error("Invalid network packet");const i=JSON.parse(t.data);if(this.lastPacket=performance.now(),i.type==="ping"){this.send({type:"pong",time:i.time});return}if(i.type==="pong"){this.publish({ping:Math.max(0,Math.round(performance.now()-Number(i.time)))});return}for(const s of this.listeners)s(i)}catch{this.fail("Invalid peer data. The session was ended safely.")}}}send(e){var t;((t=this.channel)==null?void 0:t.readyState)==="open"&&this.channel.send(JSON.stringify(e))}beginRollback(){const e=this;class t extends ir.Game{constructor(f,o){super();qe(this,"sim",new gl);e.simulation=this.sim}tick(f){var a;const o=[Di(),Di()];for(const[c,p]of f)o[c.getID()]=ng((a=p.touchControls)==null?void 0:a.diggity);this.sim.step(o)}serialize(){return this.sim.snapshot()}deserialize(f){this.sim.restore(f)}draw(){}}qe(t,"timestep",1e3/60),qe(t,"canvasSize",{width:1280,height:720}),qe(t,"deterministic",!0);class i extends ir.RollbackWrapper{startGameLoop(){this.rollbackNetcode.start()}}this.trackLibraryLifecycle(()=>{const s=this.wrapper=new i(t);s.canvas.hidden=!0,s.canvas.style.display="none",s.stats.remove(),s.playerPausedIndicator.remove(),s.inputReader.getInput=()=>{const a=new ir.DefaultInput;return a.touchControls={diggity:this.input()},a};const l=[new ir.NetplayPlayer(0,this.isHost,!0),new ir.NetplayPlayer(1,!this.isHost,!1)],f={dataChannel:this.channel,peerConnection:this.peer,on:(a,c)=>{this.listeners.push(c)},send:a=>this.send(a)};this.isHost?s.startHost(l,f):s.startClient(l,f);const o=s.rollbackNetcode;if(this.isHost&&o){const a=o.broadcastState;o.broadcastState=(c,p)=>{this.confirmed=p,c%6===0&&(a==null||a(c,p))}}else if(o){const a=o.onStateSync.bind(o);o.onStateSync=(c,p)=>{this.confirmed=p,a(c,p)}}})}trackLibraryLifecycle(e){const t=globalThis.setInterval,i=[window,document.body],s=i.map(l=>l.addEventListener);globalThis.setInterval=((...l)=>{const f=t(...l);return this.timers.push(f),f}),i.forEach((l,f)=>{l.addEventListener=((o,a,c)=>{a&&this.libraryListeners.push({target:l,type:o,callback:a,options:c}),s[f].call(l,o,a,c)})});try{e()}finally{globalThis.setInterval=t,i.forEach((l,f)=>l.addEventListener=s[f])}}advance(e){if(this.update.status==="connected"){if(performance.now()-this.lastPacket>2e4){this.fail("The other peer stopped responding. The match was ended without a result.");return}performance.now()-this.lastPing>1e3&&(this.lastPing=performance.now(),this.send({type:"ping",time:performance.now()}))}}fail(e){this.closed||(this.publish({status:"failed",message:e}),this.dispose(!1))}dispose(e=!0){var t,i,s,l,f,o;this.closed=!0,this.credentialAbort.abort(),clearTimeout(this.credentialTimer),clearTimeout(this.timer);for(const a of this.timers)clearInterval(a);this.timers=[];for(const a of this.libraryListeners)a.target.removeEventListener(a.type,a.callback,a.options);this.libraryListeners=[],(t=this.channel)==null||t.close(),(i=this.peer)==null||i.close(),(s=this.socket)==null||s.close(),this.listeners=[],(l=this.wrapper)==null||l.canvas.remove(),(f=this.wrapper)==null||f.stats.remove(),(o=this.wrapper)==null||o.playerPausedIndicator.remove(),e&&this.publish({status:"closed",message:"Disconnected."})}}const Ub={class:"turn-access",role:"status","aria-live":"polite"},Ob=sh({__name:"TurnAccess",setup(n,{expose:e}){const t=qt(),i=qt(!1);let s,l,f,o;function a(){return window.turnstile?Promise.resolve():s||(s=new Promise((h,u)=>{const d=document.createElement("script");d.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",d.async=!0,d.defer=!0,d.onload=()=>h(),d.onerror=()=>{d.remove(),s=void 0,u(new Error("Connection verification could not load. Please try again."))},document.head.appendChild(d)}),s)}function c(){clearTimeout(o),l&&window.turnstile&&window.turnstile.remove(l),l=void 0,i.value=!1}function p(){f==null||f(new Error("Connection verification cancelled.")),f=void 0,c()}async function r(){p(),i.value=!0;const h=new Promise((u,d)=>{f=d});try{if(await Promise.race([h,a(),new Promise((d,v)=>{o=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),15e3)})]),clearTimeout(o),await Yf(),!window.turnstile||!t.value)throw new Error("Connection verification is unavailable.");const u=void 0;if(!u)throw new Error("Online connection verification has not been configured.");return await Promise.race([h,new Promise((d,v)=>{o=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),12e4),l=window.turnstile.render(t.value,{sitekey:u,action:"royale-turn",theme:"dark",callback:d,"error-callback":()=>v(new Error("Connection verification failed. Please try again.")),"expired-callback":()=>v(new Error("Connection verification expired. Please try again."))})})])}finally{f=void 0,c()}}return yc(p),e({verify:r,cancel:p}),(h,u)=>xp((ut(),ft("div",Ub,[u[0]||(u[0]=De("p",null,"CHECKING YOUR ONLINE CONNECTION…",-1)),De("div",{ref_key:"container",ref:t},null,512),De("button",{class:"secondary",onClick:p},"CANCEL")],512)),[[Dm,i.value]])}}),Fb=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},Bb=Fb(Ob,[["__scopeId","data-v-95de6459"]]),kb={class:"masthead"},zb=["aria-pressed"],Vb={class:"mast-stat"},Hb={class:"layout"},Gb={class:"viewport","aria-label":"3D race view"},Wb={key:0,class:"view-meta"},jb={key:1,class:"view-caption"},Xb={class:"view-layout"},$b={key:2,class:"hud"},Kb={class:"readout"},Yb={class:"readout"},qb={class:"readout"},Jb={class:"readout speed"},Zb={key:3,class:"recovery-status",role:"status"},Qb={key:4,class:"countdown"},eM={key:5,class:"touch-controls"},tM={key:6,class:"finish"},nM={class:"view-label"},iM={key:0},sM={key:1},rM=["disabled"],oM=["disabled"],aM={key:7,class:"error",role:"alert"},lM={class:"garage"},cM={class:"garage-head"},uM={class:"number","aria-hidden":"true"},fM={class:"tabs","aria-label":"Garage sections"},hM=["aria-pressed"],dM=["aria-pressed"],pM={key:0,class:"settings"},mM={class:"field"},gM={class:"choices"},vM=["aria-pressed","disabled"],_M=["aria-pressed","disabled"],yM={class:"field"},xM={class:"choices"},bM=["aria-pressed","disabled"],MM=["aria-pressed","disabled"],SM={class:"field"},EM={class:"course-list"},wM=["aria-pressed","disabled","onClick"],TM={viewBox:"0 0 108 76","aria-hidden":"true"},AM=["points"],CM={key:0,class:"selection-dot","aria-label":"Selected"},RM={key:1,class:"settings topping-settings"},PM={class:"unlock"},IM={class:"course-list"},DM=["aria-pressed","disabled","onClick"],LM={key:0},NM={key:0,class:"selection-dot","aria-label":"Selected"},UM={class:"garage-actions"},OM={key:0,class:"network",role:"status"},FM={key:1,class:"invite"},BM=["value"],kM=["disabled"],zM={class:"live"},VM=["aria-label"],HM=["points"],GM=["cx","cy","fill"],WM={key:0},jM=sh({__name:"App",setup(n){const e=qt(),t=qt(),i=qt(0),s=qt(!1),l=qt(0),f=qt(!1),o=qt(!1),a=qt("solo"),c=qt("setup"),p=new URLSearchParams(location.hash.slice(1)).get("room")??"";p&&(a.value="friend");const r=qt(0);try{r.value=Math.max(0,Number.parseInt(localStorage.getItem("diggity-wins")??"0",10)||0);const pe=Number.parseInt(localStorage.getItem("diggity-topping")??"0",10);Pi[pe]&&r.value>=Pi[pe].wins&&(l.value=pe)}catch{}const h=Sc.map(pe=>pe.map(Ee=>[Ee.x*3.25+54,Ee.z*3.9+38].join(",")).join(" ")),u=qt({status:"offline",invite:"",message:"",localId:0,ping:0}),d=qt(!1);let v;const m=qt(""),g=qt("Copy invite"),y=new Set,_=new Map;let x=!1,w,M,T;const U=new gl,P=lp(U.snapshot());let b=0,S=0,I=0,z=0,V=-1,A="";const L=nn(()=>u.value.status==="connected"?u.value.localId:0),k=nn(()=>P.value.course),B=nn(()=>Ui[k.value]),Z=nn(()=>P.value.phase!=="lobby"),le=nn(()=>["connecting","hosting","joining","connected"].includes(u.value.status)),fe=nn(()=>a.value==="friend"&&(!!p||u.value.localId===1)),re=nn(()=>!fe.value&&!f.value),de=nn(()=>P.value.cars[L.value]),ne=nn(()=>P.value.cars[1-L.value]),ue=nn(()=>Math.round(Math.hypot(de.value.vx,de.value.vz)*3.6)),O=nn(()=>Math.min(po,Math.max(1,Math.floor(de.value.progress/Rt)+1))),j=nn(()=>{const pe=P.value.phase==="countdown"?0:P.value.courseTime/60;return Math.floor(pe/60)+":"+(pe%60).toFixed(2).padStart(5,"0")}),ie=nn(()=>Pi.find(pe=>pe.wins>r.value)),ce=nn(()=>a.value==="solo"?"Start race":u.value.status==="connected"?f.value?"Unready":"Ready to race":le.value?"Waiting for opponent":fe.value?"Join race":"Create invite"),ye=pe=>y.has(pe)||Array.from(_.values()).includes(pe);function N(){const pe=x||ye("boost");return x=!1,{...Di(),throttle:Number(ye("up"))-Number(ye("down")),steer:Number(ye("right"))-Number(ye("left")),brake:ye("brake"),boost:pe,ready:f.value,rematch:o.value,rear:s.value,course:i.value,topping:l.value}}function D(pe){if(!(r.value<Pi[pe].wins||f.value)){l.value=pe;try{localStorage.setItem("diggity-topping",String(pe))}catch{}}}function E(){r.value++;try{localStorage.setItem("diggity-wins",String(r.value))}catch{}}function $(pe){var Re;const Ee=S?Math.min((pe-S)/1e3,.15):Ut;for(S=pe,I+=Ee;I>=Ut;)T?T.step([N()]):M!=null&&M.simulation||U.step([{...N(),ready:!1}]),I-=Ut;M==null||M.advance(Ee),P.value=((M==null?void 0:M.simulation)??T??U).snapshot();const be=M?M.confirmed:P.value;v==null||v.update(P.value,M||T?be:void 0,L.value),(be==null?void 0:be.phase)==="lobby"&&(o.value=!1),((be==null?void 0:be.phase)==="countdown"||(be==null?void 0:be.phase)==="race")&&(f.value=!1),(be==null?void 0:be.phase)==="finished"&&be.resultFrame>V&&(V=be.resultFrame,A="",be.winner===L.value&&(E(),A=((Re=Pi.find(Ce=>Ce.wins===r.value))==null?void 0:Re.name)??""));try{w==null||w.draw(P.value,L.value,pe,u.value.status==="connected")}catch(Ce){m.value=Ce instanceof Error?Ce.message:"The 3D renderer stopped.",w==null||w.dispose(),w=void 0}b=requestAnimationFrame($)}const X={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"brake",ShiftLeft:"boost"};function K(pe){!X[pe.code]||!Z.value||pe.target instanceof HTMLButtonElement&&pe.code==="Space"||(pe.preventDefault(),pe.code==="ShiftLeft"&&!pe.repeat&&(x=!0),y.add(X[pe.code]))}function J(pe){y.delete(X[pe.code])}function ee(){y.clear(),_.clear(),x=!1}function q(pe,Ee){pe.currentTarget.setPointerCapture(pe.pointerId),Ee==="boost"&&(x=!0),_.set(pe.pointerId,Ee)}function R(pe){_.delete(pe.pointerId)}ah(()=>{if(e.value)try{w=new Cb(e.value)}catch{m.value="WebGL is unavailable. Enable hardware acceleration to race."}window.addEventListener("keydown",K),window.addEventListener("keyup",J),window.addEventListener("blur",ee),b=requestAnimationFrame($)}),yc(()=>{cancelAnimationFrame(b),window.removeEventListener("keydown",K),window.removeEventListener("keyup",J),window.removeEventListener("blur",ee),z++,M==null||M.dispose(),w==null||w.dispose(),v==null||v.dispose()});function C(){try{v??(v=new lg),v.resume(),v.mute(d.value)}catch{}}function W(){d.value=!d.value,C()}async function te(){if(!w)return;if(C(),a.value==="solo"){V=-1,v==null||v.reset(),A="",T=new gl(!0),f.value=!0;return}if(u.value.status==="connected"){f.value=!f.value;return}if(le.value)return;V=-1,A="",g.value="Copy invite",v==null||v.reset();const pe=++z;u.value={status:"connecting",invite:"",message:"Preparing online connection…",localId:p?1:0,ping:0};try{if(pe!==z)return;M=new Nb(N,Re=>{pe===z&&(u.value=Re,Re.status==="failed"&&(M=void 0,f.value=!1,ee()))}),await M.connect(p,"")}catch(be){if(pe!==z)return;u.value={...u.value,status:"failed",message:be instanceof Error?be.message:"Online setup failed."}}}function he(){var pe;z++,(pe=t.value)==null||pe.cancel(),M==null||M.dispose(),M=void 0,T=void 0,f.value=!1,o.value=!1,ee(),u.value={status:"offline",invite:"",message:"",localId:0,ping:0}}function ge(){ee(),M?o.value=!0:(T=void 0,f.value=!1)}function Le(){i.value=(i.value+1)%Ui.length,ge()}async function Te(){try{await navigator.clipboard.writeText(u.value.invite),g.value="Copied"}catch{g.value="Select and copy link"}}return(pe,Ee)=>{var be,Re;return ut(),ft("main",{class:yr({racing:Z.value})},[De("header",kb,[Ee[14]||(Ee[14]=De("a",{class:"brand",href:"./","aria-label":"Diggity home"},[De("span",{class:"brand-symbol","aria-hidden":"true"},"◒"),Dn(" DIGGITY"),De("span",{class:"brand-period"},".")],-1)),Ee[15]||(Ee[15]=De("span",{class:"mast-label"},"COUNTERTOP RACING",-1)),De("button",{class:"secondary sound-toggle","aria-pressed":d.value,onClick:W},at(d.value?"Sound off":"Sound on"),9,zb),De("span",Vb,[Ee[13]||(Ee[13]=De("span",{"aria-hidden":"true"},"✦",-1)),Dn(" "+at(r.value)+" "+at(r.value===1?"win":"wins"),1)])]),De("div",Hb,[De("section",Gb,[De("div",{ref_key:"surface",ref:e,class:"surface"},null,512),Ee[24]||(Ee[24]=De("div",{class:"view-shade"},null,-1)),Z.value?$t("",!0):(ut(),ft("div",Wb,[...Ee[16]||(Ee[16]=[De("span",{class:"view-label"},[De("i"),Dn(" GARAGE PREVIEW")],-1),De("h1",null,[Dn("Hot dog."),De("br"),Dn("Hot laps"),De("span",null,".")],-1)])])),Z.value?$t("",!0):(ut(),ft("div",jb,[De("span",null,[De("b",null,at(B.value.name),1),De("small",null,at(B.value.surface),1)]),De("span",Xb,[Dn(at(en(po))+" LAPS ",1),Ee[17]||(Ee[17]=De("span",null,"·",-1)),Ee[18]||(Ee[18]=Dn(" 1V1",-1))])])),Z.value?(ut(),ft("div",$b,[De("div",Kb,[Ee[19]||(Ee[19]=De("span",null,"LAP",-1)),De("b",null,[Dn(at(O.value),1),De("small",null," / "+at(en(po)),1)])]),De("div",Yb,[Ee[20]||(Ee[20]=De("span",null,"POSITION",-1)),De("b",null,at(de.value.progress>=ne.value.progress?"1st":"2nd"),1)]),De("div",qb,[Ee[21]||(Ee[21]=De("span",null,"TIME",-1)),De("b",null,at(j.value),1)]),De("div",{class:yr(["readout boost",{engaged:de.value.boostTicks>0}])},[Ee[22]||(Ee[22]=De("span",null,"BOOST",-1)),De("b",null,at(de.value.boostTicks>0?"Active":de.value.boostCooldown>0?"Cooling":"Ready"),1)],2),De("div",Jb,[Ee[23]||(Ee[23]=De("span",null,"KM/H",-1)),De("b",null,at(ue.value),1)])])):$t("",!0),P.value.phase==="race"&&de.value.fallTicks?(ut(),ft("div",Zb,"Recovering…")):$t("",!0),P.value.phase==="countdown"?(ut(),ft("div",Qb,at(Math.max(1,Math.ceil((180-P.value.courseTime)/60))),1)):$t("",!0),P.value.phase==="race"?(ut(),ft("div",eM,[De("div",null,[De("button",{"aria-label":"Steer left",onPointerdown:Ee[0]||(Ee[0]=Ce=>q(Ce,"left")),onPointerup:R,onPointercancel:R,onLostpointercapture:R},"◀",32),De("button",{"aria-label":"Steer right",onPointerdown:Ee[1]||(Ee[1]=Ce=>q(Ce,"right")),onPointerup:R,onPointercancel:R,onLostpointercapture:R},"▶",32)]),De("div",null,[De("button",{onPointerdown:Ee[2]||(Ee[2]=Ce=>q(Ce,"down")),onPointerup:R,onPointercancel:R,onLostpointercapture:R},"Reverse",32),De("button",{onPointerdown:Ee[3]||(Ee[3]=Ce=>q(Ce,"brake")),onPointerup:R,onPointercancel:R,onLostpointercapture:R},"Brake",32),De("button",{onPointerdown:Ee[4]||(Ee[4]=Ce=>q(Ce,"boost")),onPointerup:R,onPointercancel:R,onLostpointercapture:R},"Boost",32),De("button",{onPointerdown:Ee[5]||(Ee[5]=Ce=>q(Ce,"up")),onPointerup:R,onPointercancel:R,onLostpointercapture:R},"Gas",32)])])):$t("",!0),P.value.phase==="finished"?(ut(),ft("div",tM,[De("span",nM,"FINISH · "+at(B.value.name),1),De("h2",null,at(P.value.winner===L.value?"You win!":"Second place"),1),P.value.winner===L.value&&en(A)?(ut(),ft("p",iM,"Unlocked "+at(en(A))+".",1)):(ut(),ft("p",sM,"Race time "+at(j.value),1)),fe.value?$t("",!0):(ut(),ft("button",{key:2,class:"primary",disabled:!!en(M)&&((be=en(M).confirmed)==null?void 0:be.phase)!=="finished",onClick:Le},"Next course",8,rM)),De("button",{class:"secondary",disabled:!!en(M)&&((Re=en(M).confirmed)==null?void 0:Re.phase)!=="finished",onClick:ge},"Back to garage",8,oM)])):$t("",!0),m.value?(ut(),ft("div",aM,at(m.value),1)):$t("",!0)]),De("aside",lM,[De("div",cM,[De("div",null,[Ee[25]||(Ee[25]=De("span",{class:"eyebrow"},"DIGGITY MOTOR CLUB",-1)),De("h2",null,at(P.value.phase==="finished"?"Race results":Z.value?"Race live":"The garage"),1)]),De("span",uM,"№"+at(L.value+1),1)]),Z.value?(ut(),ft(Zt,{key:1},[De("div",zM,[(ut(),ft("svg",{viewBox:"0 0 108 76",role:"img","aria-label":B.value.name+" course map"},[De("polygon",{points:en(h)[k.value]},null,8,HM),(ut(!0),ft(Zt,null,pa(P.value.cars,(Ce,ke)=>(ut(),ft("circle",{key:ke,cx:Ce.x*3.25+54,cy:Ce.z*3.9+38,r:"3.5",fill:ke===L.value?"#ffba38":"#e5604e"},null,8,GM))),128))],8,VM)),De("h3",null,at(B.value.name),1),De("p",null,at(B.value.description),1),en(M)?(ut(),ft("p",WM,at(u.value.ping)+" ms · "+at(u.value.route==="relay"?"Relay":"Peer connection"),1)):$t("",!0)]),De("button",{class:"secondary garage-exit",onClick:he},at(en(M)?"Disconnect":"Quit race"),1)],64)):(ut(),ft(Zt,{key:0},[De("div",fM,[De("button",{"aria-pressed":c.value==="setup",onClick:Ee[6]||(Ee[6]=Ce=>c.value="setup")},"Race setup",8,hM),De("button",{"aria-pressed":c.value==="toppings",onClick:Ee[7]||(Ee[7]=Ce=>c.value="toppings")},"Toppings",8,dM)]),c.value==="setup"?(ut(),ft("div",pM,[De("div",mM,[Ee[26]||(Ee[26]=De("span",{class:"field-label"},"OPPONENT",-1)),De("div",gM,[De("button",{"aria-pressed":a.value==="solo",disabled:le.value,onClick:Ee[8]||(Ee[8]=Ce=>a.value="solo")},"Bot race",8,vM),De("button",{"aria-pressed":a.value==="friend",disabled:le.value,onClick:Ee[9]||(Ee[9]=Ce=>a.value="friend")},"Online 1v1",8,_M)])]),De("div",yM,[Ee[27]||(Ee[27]=De("span",{class:"field-label"},"DRIVETRAIN",-1)),De("div",xM,[De("button",{"aria-pressed":!s.value,disabled:f.value,onClick:Ee[10]||(Ee[10]=Ce=>s.value=!1)},"Front-wheel",8,bM),De("button",{"aria-pressed":s.value,disabled:f.value,onClick:Ee[11]||(Ee[11]=Ce=>s.value=!0)},"Rear-wheel",8,MM)])]),De("div",SM,[Ee[28]||(Ee[28]=De("span",{class:"field-label"},"COURSE",-1)),De("div",EM,[(ut(!0),ft(Zt,null,pa(en(Ui),(Ce,ke)=>(ut(),ft("button",{key:Ce.name,"aria-pressed":k.value===ke,disabled:!re.value,onClick:Ie=>i.value=ke},[(ut(),ft("svg",TM,[De("polygon",{points:en(h)[ke]},null,8,AM)])),De("span",null,[Dn(at(Ce.name),1),De("small",null,at(Ce.surface),1)]),k.value===ke?(ut(),ft("span",CM)):$t("",!0)],8,wM))),128))])])])):(ut(),ft("div",RM,[De("p",PM,at(ie.value?"Win "+(ie.value.wins-r.value)+" more "+(ie.value.wins-r.value===1?"race":"races")+" to unlock "+ie.value.name+".":"All toppings unlocked."),1),De("div",IM,[(ut(!0),ft(Zt,null,pa(en(Pi),(Ce,ke)=>(ut(),ft("button",{key:Ce.name,"aria-pressed":l.value===ke,disabled:r.value<Ce.wins||f.value,onClick:Ie=>D(ke)},[De("span",{class:"swatch",style:Go({background:"#"+Ce.color.toString(16).padStart(6,"0")})},null,4),De("span",null,[Dn(at(Ce.name),1),r.value<Ce.wins?(ut(),ft("small",LM,at(Ce.wins)+" "+at(Ce.wins===1?"win":"wins")+" to unlock",1)):$t("",!0)]),l.value===ke?(ut(),ft("span",NM)):$t("",!0)],8,DM))),128))])])),De("div",UM,[zn(Bb,{ref_key:"turn",ref:t},null,512),a.value==="friend"&&u.value.message?(ut(),ft("div",OM,at(u.value.message),1)):$t("",!0),a.value==="friend"&&u.value.invite&&["hosting","joining"].includes(u.value.status)?(ut(),ft("div",FM,[De("input",{value:u.value.invite,readonly:"","aria-label":"Race invite link",onFocus:Ee[12]||(Ee[12]=Ce=>Ce.target.select())},null,40,BM),De("button",{class:"secondary",onClick:Te},at(g.value),1)])):$t("",!0),De("button",{class:"primary",disabled:!!m.value||le.value&&u.value.status!=="connected",onClick:te},at(ce.value),9,kM),le.value?(ut(),ft("button",{key:2,class:"secondary",onClick:he},"Disconnect")):$t("",!0)])],64))])]),Ee[29]||(Ee[29]=mm("<footer><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> <span>or arrow keys</span> Drive</span><span><kbd>Space</kbd> Brake</span><span><kbd>Left Shift</kbd> Boost</span></footer>",1))],2)}}});Zm(jM).mount("#app");
