var Cp=Object.defineProperty;var Pp=(n,e,t)=>e in n?Cp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ge=(n,e,t)=>Pp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const u of o.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Gc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Et={},ms=[],ci=()=>{},vf=()=>!1,ga=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),va=n=>n.startsWith("onUpdate:"),Gt=Object.assign,Wc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Rp=Object.prototype.hasOwnProperty,mt=(n,e)=>Rp.call(n,e),Qe=Array.isArray,Zi=n=>Jr(n)==="[object Map]",Zo=n=>Jr(n)==="[object Set]",Lu=n=>Jr(n)==="[object Date]",nt=n=>typeof n=="function",Lt=n=>typeof n=="string",ui=n=>typeof n=="symbol",St=n=>n!==null&&typeof n=="object",_f=n=>(St(n)||nt(n))&&nt(n.then)&&nt(n.catch),yf=Object.prototype.toString,Jr=n=>yf.call(n),Dp=n=>Jr(n).slice(8,-1),xf=n=>Jr(n)==="[object Object]",jc=n=>Lt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Rr=Gc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),_a=n=>{const e=Object.create(null);return(t=>e[t]||(e[t]=n(t)))},Ip=/-\w/g,Kn=_a(n=>n.replace(Ip,e=>e.slice(1).toUpperCase())),Lp=/\B([A-Z])/g,Ms=_a(n=>n.replace(Lp,"-$1").toLowerCase()),bf=_a(n=>n.charAt(0).toUpperCase()+n.slice(1)),za=_a(n=>n?`on${bf(n)}`:""),ai=(n,e)=>!Object.is(n,e),ka=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Mf=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Np=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let Nu;const ya=()=>Nu||(Nu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function xa(n){if(Qe(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Lt(i)?Bp(i):xa(i);if(s)for(const o in s)e[o]=s[o]}return e}else if(Lt(n)||St(n))return n}const Up=/;(?![^(]*\))/g,Op=/:([^]+)/,Fp=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Bp(n){const e={};return n.replace(Fp,t=>t.startsWith("/*")?"":t).split(Up).forEach(t=>{if(t){const i=t.split(Op);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Vr(n){let e="";if(Lt(n))e=n;else if(Qe(n))for(let t=0;t<n.length;t++){const i=Vr(n[t]);i&&(e+=i+" ")}else if(St(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const zp="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",kp=Gc(zp);function Sf(n){return!!n||n===""}function Vp(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=ba(n[s],e[s],t);return i}function Uu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),s=new Uint8Array(i.length);for(const o of n){let u=-1;for(let a=0;a<i.length;a++)if(!s[a]&&ba(o,i[a],t)){u=a;break}if(u<0)return!1;s[u]=1}return!0}function Hp(n,e,t){let i=Zi(n),s=Zi(e);if(i||s||(i=Zo(n),s=Zo(e),i||s))return i&&s?Uu(n,e,t):!1;const o=Object.keys(n).length,u=Object.keys(e).length;if(o!==u)return!1;for(const a in n){const r=n.hasOwnProperty(a),c=e.hasOwnProperty(a);if(r&&!c||!r&&c||!ba(n[a],e[a],t))return!1}return String(n)===String(e)}function Ou(n,e,t,i){t||(t=[new Map,new Map]);const[s,o]=t;if(s.has(n)||o.has(e))return s.get(n)===e&&o.get(e)===n;s.set(n,e),o.set(e,n);const u=i(n,e,t);return s.delete(n),o.delete(e),u}function ba(n,e,t){if(n===e)return!0;let i=Lu(n),s=Lu(e);return i||s?i&&s?n.getTime()===e.getTime():!1:(i=ui(n),s=ui(e),i||s?n===e:(i=Qe(n),s=Qe(e),i||s?i&&s?Ou(n,e,t,Vp):!1:(i=St(n),s=St(e),i||s?!i||!s?!1:Ou(n,e,t,Hp):String(n)===String(e))))}const wf=n=>!!(n&&n.__v_isRef===!0),ct=n=>Lt(n)?n:n==null?"":Qe(n)||St(n)&&(n.toString===yf||!nt(n.toString))?wf(n)?ct(n.value):JSON.stringify(n,Ef,2):String(n),Ef=(n,e)=>wf(e)?Ef(n,e.value):Zi(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],o)=>(t[Va(i,o)+" =>"]=s,t),{})}:Zo(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Va(t))}:ui(e)?Va(e):St(e)&&!Qe(e)&&!xf(e)?String(e):e,Va=(n,e="")=>{var t;return ui(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Kt;class Gp{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Kt&&(Kt.active?(this.parent=Kt,this.index=(Kt.scopes||(Kt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const s=this.scopes.slice();for(e=0,t=s.length;e<t;e++)s[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Kt;try{return Kt=this,e()}finally{Kt=t}}}on(){++this._on===1&&(this.prevScope=Kt,Kt=this)}off(){if(this._on>0&&--this._on===0){if(Kt===this)Kt=this.prevScope;else{let e=Kt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(t=0,i=s.length;t<i;t++)s[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Wp(){return Kt}let Ct;const Ha=new WeakSet;class Tf{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Kt&&(Kt.active?Kt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ha.has(this)&&(Ha.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Cf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Fu(this),Pf(this);const e=Ct,t=Jn;Ct=this,Jn=!0;try{return this.fn()}finally{Rf(this),Ct=e,Jn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Yc(e);this.deps=this.depsTail=void 0,Fu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ha.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Fl(this)&&this.run()}get dirty(){return Fl(this)}}let Af=0,Dr,Ir;function Cf(n,e=!1){if(n.flags|=8,e){n.next=Ir,Ir=n;return}n.next=Dr,Dr=n}function Xc(){Af++}function $c(){if(--Af>0)return;if(Ir){let e=Ir;for(Ir=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Dr;){let e=Dr;for(Dr=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Pf(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Rf(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),Yc(i),jp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function Fl(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Df(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Df(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Hr)||(n.globalVersion=Hr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Fl(n))))return;n.flags|=2;const e=n.dep,t=Ct,i=Jn;Ct=n,Jn=!0;try{Pf(n);const s=n.fn(n._value);(e.version===0||ai(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{Ct=t,Jn=i,Rf(n),n.flags&=-3}}function Yc(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let o=t.computed.deps;o;o=o.nextDep)Yc(o,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function jp(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Jn=!0;const If=[];function hi(){If.push(Jn),Jn=!1}function fi(){const n=If.pop();Jn=n===void 0?!0:n}function Fu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=Ct;Ct=void 0;try{e()}finally{Ct=t}}}let Hr=0;class Xp{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class qc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Ct||!Jn||Ct===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Ct)t=this.activeLink=new Xp(Ct,this),Ct.deps?(t.prevDep=Ct.depsTail,Ct.depsTail.nextDep=t,Ct.depsTail=t):Ct.deps=Ct.depsTail=t,Lf(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=Ct.depsTail,t.nextDep=void 0,Ct.depsTail.nextDep=t,Ct.depsTail=t,Ct.deps===t&&(Ct.deps=i)}return t}trigger(e){this.version++,Hr++,this.notify(e)}notify(e){Xc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{$c()}}}function Lf(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Lf(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Bl=new WeakMap,gs=Symbol(""),zl=Symbol(""),Gr=Symbol("");function rn(n,e,t){if(Jn&&Ct){let i=Bl.get(n);i||Bl.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new qc),s.map=i,s.key=t),s.track()}}function Ri(n,e,t,i,s,o){const u=Bl.get(n);if(!u){Hr++;return}const a=r=>{r&&r.trigger()};if(Xc(),e==="clear")u.forEach(a);else{const r=Qe(n),c=r&&jc(t);if(r&&t==="length"){const p=Number(i);u.forEach((l,f)=>{(f==="length"||f===Gr||!ui(f)&&f>=p)&&a(l)})}else switch((t!==void 0||u.has(void 0))&&a(u.get(t)),c&&a(u.get(Gr)),e){case"add":r?c&&a(u.get("length")):(a(u.get(gs)),Zi(n)&&a(u.get(zl)));break;case"delete":r||(a(u.get(gs)),Zi(n)&&a(u.get(zl)));break;case"set":Zi(n)&&a(u.get(gs));break}}$c()}function As(n){const e=yt(n);return e===n||(rn(e,"iterate",Gr),On(n))?e:di(n)?Qi(n)?e.map(t=>ts(Bn(t))):e.map(ts):e.map(Bn)}function Ma(n){return rn(n=yt(n),"iterate",Gr),n}function ii(n,e){return di(n)?ts(Qi(n)?Bn(e):e):Bn(e)}const $p={__proto__:null,[Symbol.iterator](){return Ga(this,Symbol.iterator,n=>ii(this,n))},concat(...n){return As(this).concat(...n.map(e=>Qe(e)?As(e):e))},entries(){return Ga(this,"entries",n=>(n[1]=ii(this,n[1]),n))},every(n,e){return yi(this,"every",n,e,void 0,arguments)},filter(n,e){return yi(this,"filter",n,e,t=>t.map(i=>ii(this,i)),arguments)},find(n,e){return yi(this,"find",n,e,t=>ii(this,t),arguments)},findIndex(n,e){return yi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return yi(this,"findLast",n,e,t=>ii(this,t),arguments)},findLastIndex(n,e){return yi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return yi(this,"forEach",n,e,void 0,arguments)},includes(...n){return Wa(this,"includes",n)},indexOf(...n){return Wa(this,"indexOf",n)},join(n){return As(this).join(n)},lastIndexOf(...n){return Wa(this,"lastIndexOf",n)},map(n,e){return yi(this,"map",n,e,void 0,arguments)},pop(){return hr(this,"pop")},push(...n){return hr(this,"push",n)},reduce(n,...e){return zu(this,"reduce",n,e)},reduceRight(n,...e){return zu(this,"reduceRight",n,e)},shift(){return hr(this,"shift")},some(n,e){return yi(this,"some",n,e,void 0,arguments)},splice(...n){return hr(this,"splice",n)},toReversed(){return As(this).toReversed()},toSorted(n){return As(this).toSorted(n)},toSpliced(...n){return As(this).toSpliced(...n)},unshift(...n){return hr(this,"unshift",n)},values(){return Ga(this,"values",n=>ii(this,n))}};function Ga(n,e,t){const i=Ma(n),s=i[e],o=s.call(i);if(i!==n&&!On(n)){if(o[Symbol.toStringTag]==="Array Iterator"){const u=Object.create(Object.getPrototypeOf(o));return u.next=()=>Bu(o.next(),t),s!==Nf[e]&&Object.defineProperties(u,{return:{get(){const a=o.return;return typeof a=="function"?a.bind(o):a}},throw:{get(){const a=o.throw;return typeof a=="function"?a.bind(o):a}}}),u}o._next=o.next,o.next=()=>Bu(o._next(),t)}return o}function Bu(n,e){return n.done||(n.value=e(n.value)),n}const Nf=Array.prototype;function yi(n,e,t,i,s,o){const u=Ma(n),a=u!==n&&!On(n),r=u[e];if(r!==Nf[e]){const l=r.apply(n,o);return a?Bn(l):l}let c=t;u!==n&&(a?c=function(l,f){return t.call(this,ii(n,l),f,n)}:t.length>2&&(c=function(l,f){return t.call(this,l,f,n)}));const p=r.call(u,c,i);return a&&s?s(p):p}function zu(n,e,t,i){const s=Ma(n),o=s!==n&&!On(n);let u=t,a=!1;s!==n&&(o?(a=i.length===0,u=function(c,p,l){return a&&(a=!1,c=ii(n,c)),t.call(this,c,ii(n,p),l,n)}):t.length>3&&(u=function(c,p,l){return t.call(this,c,p,l,n)}));const r=s[e](u,...i);return a?ii(n,r):r}function Wa(n,e,t){const i=yt(n);rn(i,"iterate",Gr);const s=i[e](...t);return(s===-1||s===!1)&&Qc(t[0])?(t[0]=yt(t[0]),i[e](...t)):s}function hr(n,e,t=[]){hi(),Xc();const i=yt(n)[e].apply(n,t);return $c(),fi(),i}const Yp=Gc("__proto__,__v_isRef,__isVue"),Uf=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ui));function qp(n){ui(n)||(n=String(n));const e=yt(this);return rn(e,"has",n),e.hasOwnProperty(n)}class Of{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,o=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return o;if(t==="__v_raw")return i===(s?o?rm:kf:o?zf:Bf).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const u=Qe(e);if(!s){let r;if(u&&(r=$p[t]))return r;if(t==="hasOwnProperty")return qp}const a=Reflect.get(e,t,cn(e)?e:i);if((ui(t)?Uf.has(t):Yp(t))||(s||rn(e,"get",t),o))return a;if(cn(a)){const r=u&&jc(t)?a:a.value;return s&&St(r)?Vl(r):r}return St(a)?s?Vl(a):Jc(a):a}}class Ff extends Of{constructor(e=!1){super(!1,e)}set(e,t,i,s){let o=e[t];const u=Qe(e)&&jc(t);if(!this._isShallow){const c=di(o);if(!On(i)&&!di(i)&&(o=yt(o),i=yt(i)),!u&&cn(o)&&!cn(i))return c||(o.value=i),!0}const a=u?Number(t)<e.length:mt(e,t),r=Reflect.set(e,t,i,cn(e)?e:s);return e===yt(s)&&r&&(a?ai(i,o)&&Ri(e,"set",t,i):Ri(e,"add",t,i)),r}deleteProperty(e,t){const i=mt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Ri(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!ui(t)||!Uf.has(t))&&rn(e,"has",t),i}ownKeys(e){return rn(e,"iterate",Qe(e)?"length":gs),Reflect.ownKeys(e)}}class Kp extends Of{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Jp=new Ff,Zp=new Kp,Qp=new Ff(!0);const kl=n=>n,so=n=>Reflect.getPrototypeOf(n);function em(n,e,t){return function(...i){const s=this.__v_raw,o=yt(s),u=Zi(o),a=n==="entries"||n===Symbol.iterator&&u,r=n==="keys"&&u,c=s[n](...i),p=t?kl:e?ts:Bn;return!e&&rn(o,"iterate",r?zl:gs),Gt(Object.create(c),{next(){const{value:l,done:f}=c.next();return f?{value:l,done:f}:{value:a?[p(l[0]),p(l[1])]:p(l),done:f}}})}}function ro(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function tm(n,e){const t={get(s){const o=this.__v_raw,u=yt(o),a=yt(s);n||(ai(s,a)&&rn(u,"get",s),rn(u,"get",a));const{has:r}=so(u),c=e?kl:n?ts:Bn;if(r.call(u,s))return c(o.get(s));if(r.call(u,a))return c(o.get(a));o!==u&&o.get(s)},get size(){const s=this.__v_raw;return!n&&rn(yt(s),"iterate",gs),s.size},has(s){const o=this.__v_raw,u=yt(o),a=yt(s);return n||(ai(s,a)&&rn(u,"has",s),rn(u,"has",a)),s===a?o.has(s):o.has(s)||o.has(a)},forEach(s,o){const u=this,a=u.__v_raw,r=yt(a),c=e?kl:n?ts:Bn;return!n&&rn(r,"iterate",gs),a.forEach((p,l)=>s.call(o,c(p),c(l),u))}};return Gt(t,n?{add:ro("add"),set:ro("set"),delete:ro("delete"),clear:ro("clear")}:{add(s){const o=yt(this),u=so(o),a=yt(s),r=!e&&!On(s)&&!di(s)?a:s;return u.has.call(o,r)||ai(s,r)&&u.has.call(o,s)||ai(a,r)&&u.has.call(o,a)||(o.add(r),Ri(o,"add",r,r)),this},set(s,o){!e&&!On(o)&&!di(o)&&(o=yt(o));const u=yt(this),{has:a,get:r}=so(u);let c=a.call(u,s);c||(s=yt(s),c=a.call(u,s));const p=r.call(u,s);return u.set(s,o),c?ai(o,p)&&Ri(u,"set",s,o):Ri(u,"add",s,o),this},delete(s){const o=yt(this),{has:u,get:a}=so(o);let r=u.call(o,s);r||(s=yt(s),r=u.call(o,s)),a&&a.call(o,s);const c=o.delete(s);return r&&Ri(o,"delete",s,void 0),c},clear(){const s=yt(this),o=s.size!==0,u=s.clear();return o&&Ri(s,"clear",void 0,void 0),u}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=em(s,n,e)}),t}function Kc(n,e){const t=tm(n,e);return(i,s,o)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?e:s==="__v_raw"?i:Reflect.get(mt(t,s)&&s in i?t:i,s,o)}const nm={get:Kc(!1,!1)},im={get:Kc(!1,!0)},sm={get:Kc(!0,!1)};const Bf=new WeakMap,zf=new WeakMap,kf=new WeakMap,rm=new WeakMap;function om(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Jc(n){return di(n)?n:Zc(n,!1,Jp,nm,Bf)}function am(n){return Zc(n,!1,Qp,im,zf)}function Vl(n){return Zc(n,!0,Zp,sm,kf)}function Zc(n,e,t,i,s){if(!St(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const o=s.get(n);if(o)return o;const u=om(Dp(n));if(u===0)return n;const a=new Proxy(n,u===2?i:t);return s.set(n,a),a}function Qi(n){return di(n)?Qi(n.__v_raw):!!(n&&n.__v_isReactive)}function di(n){return!!(n&&n.__v_isReadonly)}function On(n){return!!(n&&n.__v_isShallow)}function Qc(n){return n?!!n.__v_raw:!1}function yt(n){const e=n&&n.__v_raw;return e?yt(e):n}function lm(n){return!mt(n,"__v_skip")&&Object.isExtensible(n)&&Mf(n,"__v_skip",!0),n}const Bn=n=>St(n)?Jc(n):n,ts=n=>St(n)?Vl(n):n;function cn(n){return n?n.__v_isRef===!0:!1}function tn(n){return Vf(n,!1)}function cm(n){return Vf(n,!0)}function Vf(n,e){return cn(n)?n:new um(n,e)}class um{constructor(e,t){this.dep=new qc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:yt(e),this._value=t?e:Bn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||On(e)||di(e);e=i?e:yt(e),ai(e,t)&&(this._rawValue=e,this._value=i?e:Bn(e),this.dep.trigger())}}function hn(n){return cn(n)?n.value:n}const hm={get:(n,e,t)=>e==="__v_raw"?n:hn(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return cn(s)&&!cn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function Hf(n){return Qi(n)?n:new Proxy(n,hm)}class fm{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new qc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Hr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Ct!==this)return Cf(this,!0),!0}get value(){const e=this.dep.track();return Df(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function dm(n,e,t=!1){let i,s;return nt(n)?i=n:(i=n.get,s=n.set),new fm(i,s,t)}const oo={},Qo=new WeakMap;let fs;function pm(n,e=!1,t=fs){if(t){let i=Qo.get(t);i||Qo.set(t,i=[]),i.push(n)}}function mm(n,e,t=Et){const{immediate:i,deep:s,once:o,scheduler:u,augmentJob:a,call:r}=t,c=x=>s?x:On(x)||s===!1||s===0?Di(x,1):Di(x);let p,l,f,h,d=!1,v=!1;if(cn(n)?(l=()=>n.value,d=On(n)):Qi(n)?(l=()=>c(n),d=!0):Qe(n)?(v=!0,d=n.some(x=>Qi(x)||On(x)),l=()=>n.map(x=>{if(cn(x))return x.value;if(Qi(x))return c(x);if(nt(x))return r?r(x,2):x()})):nt(n)?e?l=r?()=>r(n,2):n:l=()=>{if(f){hi();try{f()}finally{fi()}}const x=fs;fs=p;try{return r?r(n,3,[h]):n(h)}finally{fs=x}}:l=ci,e&&s){const x=l,A=s===!0?1/0:s;l=()=>Di(x(),A)}const m=Wp(),g=()=>{p.stop(),m&&m.active&&Wc(m.effects,p)};if(o&&e){const x=e;e=(...A)=>{try{return x(...A)}finally{g()}}}let y=v?new Array(n.length).fill(oo):oo;const _=x=>{if(!(!(p.flags&1)||!p.dirty&&!x))if(e){const A=p.run();if(x||s||d||(v?A.some((w,S)=>ai(w,y[S])):ai(A,y))){const w=fs;hi();try{f&&f(),fs=p;const S=[A,y===oo?void 0:v&&y[0]===oo?[]:y,h];y=A,r?r(e,3,S):e(...S)}finally{fs=w,fi()}}}else p.run()};return a&&a(_),p=new Tf(l),p.scheduler=u?()=>u(_,!1):_,h=x=>pm(x,!1,p),f=p.onStop=()=>{const x=Qo.get(p);if(x){if(r)r(x,4);else for(const A of x)A();Qo.delete(p)}},e?i?_(!0):y=p.run():u?u(_.bind(null,!0),!0):p.run(),g.pause=p.pause.bind(p),g.resume=p.resume.bind(p),g.stop=g,g}function Di(n,e=1/0,t){if(e<=0||!St(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,cn(n))Di(n.value,e,t);else if(Qe(n))for(let i=0;i<n.length;i++)Di(n[i],e,t);else if(Zo(n)||Zi(n))n.forEach(i=>{Di(i,e,t)});else if(xf(n)){for(const i in n)Di(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Di(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Zr(n,e,t,i){try{return i?n(...i):n()}catch(s){Sa(s,e,t)}}function Qn(n,e,t,i){if(nt(n)){const s=Zr(n,e,t,i);return s&&_f(s)&&s.catch(o=>{Sa(o,e,t,void 0,!0)}),s}if(Qe(n)){const s=[];for(let o=0;o<n.length;o++)s.push(Qn(n[o],e,t,i));return s}}function Sa(n,e,t,i=!0,s=!1){const o=e?e.vnode:null,{errorHandler:u,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Et;if(e){let r=e.parent;const c=e.proxy,p=`https://vuejs.org/error-reference/#runtime-${t}`;for(;r;){const l=r.ec;if(l&&!r.isUnmounted&&(!s||r.scope.active)){for(let f=0;f<l.length;f++)if(l[f](n,c,p)===!1)return}r=r.parent}if(u){hi(),Zr(u,null,10,[n,c,p]),fi();return}}gm(n,t,o,i,a)}function gm(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const vn=[];let jn=-1;const si=[];let Xi=null,js=0;const Gf=Promise.resolve();let ea=null;function Wf(n){const e=ea||Gf;return n?e.then(this?n.bind(this):n):e}function vm(n){let e=jn+1,t=vn.length;for(;e<t;){const i=e+t>>>1,s=vn[i],o=Wr(s);o<n||o===n&&s.flags&2?e=i+1:t=i}return e}function eu(n){if(!(n.flags&1)){const e=Wr(n),t=vn[vn.length-1];!t||!(n.flags&2)&&e>=Wr(t)?vn.push(n):vn.splice(vm(e),0,n),n.flags|=1,jf()}}function jf(){ea||(ea=Gf.then(Yf))}function _m(n){if(!Qe(n))Xi&&n.id===-1?Xi.splice(js+1,0,n):n.flags&1||(si.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)si.push(n[e]);jf()}function Xf(n,e,t,i=jn+1){for(;i<vn.length;i++){const s=vn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||e!==void 0&&!(s.id>=e))continue;vn.splice(i,1),i=n?i-1:jn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function $f(n,e,t=0){if(si.length){let i=si,s=0;if(e){i=[];for(let u=0;u<si.length;u++){const a=si[u];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?si[s++]=a:i.push(a)}}const o=[...new Set(i)].sort((u,a)=>Wr(u)-Wr(a));if(si.length=s,Xi){for(let u=0;u<o.length;u++)Xi.push(o[u]);return}for(Xi=o,js=0;js<Xi.length;js++){const u=Xi[js];u.flags&4&&(u.flags&=-2),u.flags&8||u(),u.flags&=-2}Xi=null,js=0}}let ja=!1;function ym(n,e){if(ja){n();return}const t=e===void 0?void 0:new Set(si);n(),ja=!0;try{Xf(void 0,e),$f(void 0,t,e)}finally{ja=!1}}const Wr=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Yf(n){try{for(jn=0;jn<vn.length;jn++){const e=vn[jn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Zr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;jn<vn.length;jn++){const e=vn[jn];e&&(e.flags&=-2)}jn=-1,vn.length=0,$f(),ea=null,(vn.length||si.length)&&Yf()}}let Nn=null,qf=null;function ta(n){const e=Nn;return Nn=n,qf=n&&n.type.__scopeId||null,e}function xm(n,e=Nn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&Ku(-1);const o=ta(e),u=vs.length;let a;try{a=n(...s)}finally{for(let r=vs.length;r>u;r--)xd();ta(o),i._d&&Ku(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function bm(n,e){if(Nn===null)return n;const t=Aa(Nn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[o,u,a,r=Et]=e[s];o&&(nt(o)&&(o={mounted:o,updated:o}),o.deep&&Di(u),i.push({dir:o,instance:t,value:u,oldValue:void 0,arg:a,modifiers:r}))}return n}function ss(n,e,t,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const o=s.dirs,u=e&&e.dirs;for(let a=0;a<o.length;a++){let r=o[a];u?r.oldValue=u[a].value:i==="mounted"&&r.oldValue!==void 0&&(r=Gt({},r,{oldValue:void 0}));let c=r.dir[i];c&&(hi(),Qn(c,t,8,[n.el,r,s,e]),fi())}}function Mm(n,e){if(_n){let t=_n.provides;const i=_n.parent&&_n.parent.provides;i===t&&(t=_n.provides=Object.create(i)),t[n]=e}}function ko(n,e,t=!1){const i=bg();if(i||Ys){let s=Ys?Ys._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&nt(e)?e.call(i&&i.proxy):e}}const Sm=Symbol.for("v-scx"),wm=()=>ko(Sm);function Xa(n,e,t){return Kf(n,e,t)}function Kf(n,e,t=Et){const{immediate:i,deep:s,flush:o,once:u}=t,a=Gt({},t),r=e&&i||!e&&o!=="post";let c;if(Yr){if(o==="sync"){const h=wm();c=h.__watcherHandles||(h.__watcherHandles=[])}else if(!r){const h=()=>{};return h.stop=ci,h.resume=ci,h.pause=ci,h}}const p=_n;a.call=(h,d,v)=>Qn(h,p,d,v);let l=!1;o==="post"?a.scheduler=h=>{h.i=p,pn(h,p&&p.suspense)}:o!=="sync"&&(l=!0,a.scheduler=(h,d)=>{d?h():eu(h)}),a.augmentJob=h=>{e&&(h.flags|=4),l&&(h.flags|=2,p&&(h.id=p.uid,h.i=p))};const f=mm(n,e,a);return Yr&&(c?c.push(f):r&&f()),f}function Em(n,e,t){const i=this.proxy,s=Lt(n)?n.includes(".")?Jf(i,n):()=>i[n]:n.bind(i,i);let o;nt(e)?o=e:(o=e.handler,t=e);const u=Qr(this),a=Kf(s,o.bind(i),t);return u(),a}function Jf(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const Tm=Symbol("_vte"),wa=n=>n.__isTeleport,$a=Symbol("_leaveCb");function Am(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==ei){e=t;break}}return e}function Zf(n){if(!tu(n))return wa(n.type)&&n.children?Am(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&nt(t.default))return t.default()}}function Lr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;Lr(wa(t.type)&&Zf(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&Lr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===on&&Qe(n.children)){const t=ad(n.children,!1);t&&Lr(t,e)}}function Hl(n){if(n.component)return Hl(n.component.subTree);if(n.type===on){const e=Qe(n.children)&&ad(n.children,!1);return e?Hl(e):void 0}if(n.type!==ei)return n}function Qf(n,e){return nt(n)?Gt({name:n.name},e,{setup:n}):n}function ed(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function ku(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const na=new WeakMap;function Nr(n,e,t,i,s=!1){if(Qe(n)){n.forEach((v,m)=>Nr(v,e&&(Qe(e)?e[m]:e),t,i,s));return}if(Ur(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Nr(n,e,t,i.component.subTree);return}const o=i.shapeFlag&4?Aa(i.component):i.el,u=s?null:o,{i:a,r}=n,c=e&&e.r,p=a.refs===Et?a.refs={}:a.refs,l=a.setupState,f=yt(l),h=l===Et?vf:v=>ku(p,v)?!1:mt(f,v),d=(v,m)=>!(m&&ku(p,m));if(c!=null&&c!==r){if(Vu(e),Lt(c))p[c]=null,h(c)&&(l[c]=null);else if(cn(c)){const v=e;d(c,v.k)&&(c.value=null),v.k&&(p[v.k]=null)}}if(nt(r))Zr(r,a,12,[u,p]);else{const v=Lt(r),m=cn(r);if(v||m){const g=()=>{if(n.f){const y=v?h(r)?l[r]:p[r]:d()||!n.k?r.value:p[n.k];if(s)Qe(y)&&Wc(y,o);else if(Qe(y))y.includes(o)||y.push(o);else if(v)p[r]=[o],h(r)&&(l[r]=p[r]);else{const _=[o];d(r,n.k)&&(r.value=_),n.k&&(p[n.k]=_)}}else v?(p[r]=u,h(r)&&(l[r]=u)):m&&(d(r,n.k)&&(r.value=u),n.k&&(p[n.k]=u))};if(u){const y=()=>{g(),na.delete(n)};y.id=-1,na.set(n,y),pn(y,t)}else Vu(n),g()}}}function Vu(n){const e=na.get(n);e&&(e.flags|=8,na.delete(n))}ya().requestIdleCallback;ya().cancelIdleCallback;const Ur=n=>!!n.type.__asyncLoader,tu=n=>n.type.__isKeepAlive;function Cm(n,e){td(n,"a",e)}function Pm(n,e){td(n,"da",e)}function td(n,e,t=_n){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(jr(e,i,t),t){let s=t.parent;for(;s&&s.parent;)tu(s.parent.vnode)&&Rm(i,e,t,s),s=s.parent}}function Rm(n,e,t,i){const s=jr(e,n,i,!0),o=jr("um",()=>Wc(i[e],s),t);o.flags=16}function jr(n,e,t=_n,i=!1){if(t){const s=t[n]||(t[n]=[]),o=e.__weh||(e.__weh=(...u)=>{hi();const a=Qr(t),r=Qn(e,t,n,u);return a(),fi(),r});return i?s.unshift(o):s.push(o),o}}const Oi=n=>(e,t=_n)=>{(!Yr||n==="sp")&&jr(n,(...i)=>e(...i),t)},Dm=Oi("bm"),nd=Oi("m"),Im=Oi("bu"),Lm=Oi("u"),nu=Oi("bum"),Nm=Oi("um"),Um=Oi("sp"),Om=Oi("rtg"),Fm=Oi("rtc");function Bm(n,e=_n){jr("ec",n,e)}const zm=Symbol.for("v-ndc");function Ya(n,e,t,i){let s;const o=t,u=Qe(n);if(u||Lt(n)){const a=u&&Qi(n);let r=!1,c=!1;a&&(r=!On(n),c=di(n),n=Ma(n)),s=new Array(n.length);for(let p=0,l=n.length;p<l;p++)s[p]=e(r?c?ts(Bn(n[p])):Bn(n[p]):n[p],p,void 0,o)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,o)}else if(St(n))if(n[Symbol.iterator])s=Array.from(n,(a,r)=>e(a,r,void 0,o));else{const a=Object.keys(n);s=new Array(a.length);for(let r=0,c=a.length;r<c;r++){const p=a[r];s[r]=e(n[p],p,r,o)}}else s=[];return s}const Gl=n=>n?wd(n)?Aa(n):Gl(n.parent):null,Or=Gt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Gl(n.parent),$root:n=>Gl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>sd(n),$forceUpdate:n=>n.f||(n.f=()=>{eu(n.update)}),$nextTick:n=>n.n||(n.n=Wf.bind(n.proxy)),$watch:n=>Em.bind(n)}),qa=(n,e)=>n!==Et&&!n.__isScriptSetup&&mt(n,e),km={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:o,accessCache:u,type:a,appContext:r}=n;if(e[0]!=="$"){const f=u[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return o[e]}else{if(qa(i,e))return u[e]=1,i[e];if(s!==Et&&mt(s,e))return u[e]=2,s[e];if(mt(o,e))return u[e]=3,o[e];if(t!==Et&&mt(t,e))return u[e]=4,t[e];Wl&&(u[e]=0)}}const c=Or[e];let p,l;if(c)return e==="$attrs"&&rn(n.attrs,"get",""),c(n);if((p=a.__cssModules)&&(p=p[e]))return p;if(t!==Et&&mt(t,e))return u[e]=4,t[e];if(l=r.config.globalProperties,mt(l,e))return l[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:o}=n;return qa(s,e)?(s[e]=t,!0):i!==Et&&mt(i,e)?(i[e]=t,!0):mt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(o[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:o,type:u}},a){let r;return!!(t[a]||n!==Et&&a[0]!=="$"&&mt(n,a)||qa(e,a)||mt(o,a)||mt(i,a)||mt(Or,a)||mt(s.config.globalProperties,a)||(r=u.__cssModules)&&r[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:mt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Hu(n){return Qe(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Wl=!0;function Vm(n){const e=sd(n),t=n.proxy,i=n.ctx;Wl=!1,e.beforeCreate&&Gu(e.beforeCreate,n,"bc");const{data:s,computed:o,methods:u,watch:a,provide:r,inject:c,created:p,beforeMount:l,mounted:f,beforeUpdate:h,updated:d,activated:v,deactivated:m,beforeDestroy:g,beforeUnmount:y,destroyed:_,unmounted:x,render:A,renderTracked:w,renderTriggered:S,errorCaptured:R,serverPrefetch:T,expose:b,inheritAttrs:M,components:P,directives:U,filters:O}=e;if(c&&Hm(c,i,null),u)for(const B in u){const k=u[B];nt(k)&&(i[B]=k.bind(t))}if(s){const B=s.call(t,t);St(B)&&(n.data=Jc(B))}if(Wl=!0,o)for(const B in o){const k=o[B],X=nt(k)?k.bind(t,t):nt(k.get)?k.get.bind(t,t):ci,oe=!nt(k)&&nt(k.set)?k.set.bind(t):ci,ae=dn({get:X,set:oe});Object.defineProperty(i,B,{enumerable:!0,configurable:!0,get:()=>ae.value,set:ee=>ae.value=ee})}if(a)for(const B in a)id(a[B],i,t,B);if(r){const B=nt(r)?r.call(t):r;Reflect.ownKeys(B).forEach(k=>{Mm(k,B[k])})}p&&Gu(p,n,"c");function I(B,k){Qe(k)?k.forEach(X=>B(X.bind(t))):k&&B(k.bind(t))}if(I(Dm,l),I(nd,f),I(Im,h),I(Lm,d),I(Cm,v),I(Pm,m),I(Bm,R),I(Fm,w),I(Om,S),I(nu,y),I(Nm,x),I(Um,T),Qe(b))if(b.length){const B=n.exposed||(n.exposed={});b.forEach(k=>{Object.defineProperty(B,k,{get:()=>t[k],set:X=>t[k]=X,enumerable:!0})})}else n.exposed||(n.exposed={});A&&n.render===ci&&(n.render=A),M!=null&&(n.inheritAttrs=M),P&&(n.components=P),U&&(n.directives=U),T&&ed(n)}function Hm(n,e,t=ci){Qe(n)&&(n=jl(n));for(const i in n){const s=n[i];let o;St(s)?"default"in s?o=ko(s.from||i,s.default,!0):o=ko(s.from||i):o=ko(s),cn(o)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>o.value,set:u=>o.value=u}):e[i]=o}}function Gu(n,e,t){Qn(Qe(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function id(n,e,t,i){let s=i.includes(".")?Jf(t,i):()=>t[i];if(Lt(n)){const o=e[n];nt(o)&&Xa(s,o)}else if(nt(n))Xa(s,n.bind(t));else if(St(n))if(Qe(n))n.forEach(o=>id(o,e,t,i));else{const o=nt(n.handler)?n.handler.bind(t):e[n.handler];nt(o)&&Xa(s,o,n)}}function sd(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:o,config:{optionMergeStrategies:u}}=n.appContext,a=o.get(e);let r;return a?r=a:!s.length&&!t&&!i?r=e:(r={},s.length&&s.forEach(c=>ia(r,c,u,!0)),ia(r,e,u)),St(e)&&o.set(e,r),r}function ia(n,e,t,i=!1){const{mixins:s,extends:o}=e;o&&ia(n,o,t,!0),s&&s.forEach(u=>ia(n,u,t,!0));for(const u in e)if(!(i&&u==="expose")){const a=Gm[u]||t&&t[u];n[u]=a?a(n[u],e[u]):e[u]}return n}const Gm={data:Wu,props:ju,emits:ju,methods:Tr,computed:Tr,beforeCreate:fn,created:fn,beforeMount:fn,mounted:fn,beforeUpdate:fn,updated:fn,beforeDestroy:fn,beforeUnmount:fn,destroyed:fn,unmounted:fn,activated:fn,deactivated:fn,errorCaptured:fn,serverPrefetch:fn,components:Tr,directives:Tr,watch:jm,provide:Wu,inject:Wm};function Wu(n,e){return e?n?function(){return Gt(nt(n)?n.call(this,this):n,nt(e)?e.call(this,this):e)}:e:n}function Wm(n,e){return Tr(jl(n),jl(e))}function jl(n){if(Qe(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function fn(n,e){return n?[...new Set([].concat(n,e))]:e}function Tr(n,e){return n?Gt(Object.create(null),n,e):e}function ju(n,e){return n?Qe(n)&&Qe(e)?[...new Set([...n,...e])]:Gt(Object.create(null),Hu(n),Hu(e??{})):e}function jm(n,e){if(!n)return e;if(!e)return n;const t=Gt(Object.create(null),n);for(const i in e)t[i]=fn(n[i],e[i]);return t}function rd(){return{app:null,config:{isNativeTag:vf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Xm=0;function $m(n,e){return function(i,s=null){nt(i)||(i=Gt({},i)),s!=null&&!St(s)&&(s=null);const o=rd(),u=new WeakSet,a=[];let r=!1;const c=o.app={_uid:Xm++,_component:i,_props:s,_container:null,_context:o,_instance:null,version:Ag,get config(){return o.config},set config(p){},use(p,...l){return u.has(p)||(p&&nt(p.install)?(u.add(p),p.install(c,...l)):nt(p)&&(u.add(p),p(c,...l))),c},mixin(p){return o.mixins.includes(p)||o.mixins.push(p),c},component(p,l){return l?(o.components[p]=l,c):o.components[p]},directive(p,l){return l?(o.directives[p]=l,c):o.directives[p]},mount(p,l,f){if(!r){const h=c._ceVNode||Zn(i,s);return h.appContext=o,f===!0?f="svg":f===!1&&(f=void 0),n(h,p,f),r=!0,c._container=p,p.__vue_app__=c,Aa(h.component)}},onUnmount(p){a.push(p)},unmount(){r&&(Qn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(p,l){return o.provides[p]=l,c},runWithContext(p){const l=Ys;Ys=c;try{return p()}finally{Ys=l}}};return c}}let Ys=null;const Ym=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${Kn(e)}Modifiers`]||n[`${Ms(e)}Modifiers`];function qm(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Et;let s=t;const o=e.startsWith("update:"),u=o&&Ym(i,e.slice(7));u&&(u.trim&&(s=t.map(p=>Lt(p)?p.trim():p)),u.number&&(s=s.map(Np)));let a,r=i[a=za(e)]||i[a=za(Kn(e))];!r&&o&&(r=i[a=za(Ms(e))]),r&&Qn(r,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Qn(c,n,6,s)}}const Km=new WeakMap;function od(n,e,t=!1){const i=t?Km:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const o=n.emits;let u={},a=!1;if(!nt(n)){const r=c=>{const p=od(c,e,!0);p&&(a=!0,Gt(u,p))};!t&&e.mixins.length&&e.mixins.forEach(r),n.extends&&r(n.extends),n.mixins&&n.mixins.forEach(r)}return!o&&!a?(St(n)&&i.set(n,null),null):(Qe(o)?o.forEach(r=>u[r]=null):Gt(u,o),St(n)&&i.set(n,u),u)}function Ea(n,e){return!n||!ga(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),mt(n,e[0].toLowerCase()+e.slice(1))||mt(n,Ms(e))||mt(n,e))}function Xu(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[o],slots:u,attrs:a,emit:r,render:c,renderCache:p,props:l,data:f,setupState:h,ctx:d,inheritAttrs:v}=n,m=ta(n);let g,y;try{if(t.shapeFlag&4){const x=s||i,A=x;g=ri(c.call(A,x,p,l,h,f,d)),y=a}else{const x=e;g=ri(x.length>1?x(l,{attrs:a,slots:u,emit:r}):x(l,null)),y=e.props?a:Jm(a)}}catch(x){vs.length=0,Sa(x,n,1),g=Zn(ei)}let _=g;if(y&&v!==!1){const x=Object.keys(y),{shapeFlag:A}=_;x.length&&A&7&&(o&&x.some(va)&&(y=Zm(y,o)),_=er(_,y,!1,!0))}if(t.dirs&&(_=er(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(t.dirs):t.dirs),t.transition){const x=wa(_.type)&&Zf(_)||_;Lr(x,t.transition)}return g=_,ta(m),g}function ad(n,e=!0){let t;for(let i=0;i<n.length;i++){const s=n[i];if(ru(s)){if(s.type!==ei||s.children==="v-if"){if(t)return;t=s}}else return}return t}const Jm=n=>{let e;for(const t in n)(t==="class"||t==="style"||ga(t))&&((e||(e={}))[t]=n[t]);return e},Zm=(n,e)=>{const t={};for(const i in n)(!va(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Qm(n,e,t){const{props:i,children:s,component:o}=n,{props:u,children:a,patchFlag:r}=e,c=o.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&r>=0){if(r&1024)return!0;if(r&16)return i?$u(i,u,c):!!u;if(r&8){const p=e.dynamicProps;for(let l=0;l<p.length;l++){const f=p[l];if(ld(u,i,f)&&!Ea(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===u?!1:i?u?$u(i,u,c):!0:!!u;return!1}function $u(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const o=i[s];if(!mt(n,o)||ld(e,n,o)&&!Ea(t,o))return!0}return!1}function ld(n,e,t){const i=n[t],s=e[t];return t==="style"&&St(i)&&St(s)?!ba(i,s):i!==s}function eg({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const cd={},ud=()=>Object.create(cd),hd=n=>Object.getPrototypeOf(n)===cd;function tg(n,e,t,i=!1){const s={},o=ud();n.propsDefaults=Object.create(null),fd(n,e,s,o);for(const u in n.propsOptions[0])u in s||(s[u]=void 0);t?n.props=i?s:am(s):n.type.props?n.props=s:n.props=o,n.attrs=o}function ng(n,e,t,i){const{props:s,attrs:o,vnode:{patchFlag:u}}=n,a=yt(s),[r]=n.propsOptions;let c=!1;if((i||u>0)&&!(u&16)){if(u&8){const p=n.vnode.dynamicProps;for(let l=0;l<p.length;l++){let f=p[l];if(Ea(n.emitsOptions,f))continue;const h=e[f];if(r)if(mt(o,f))h!==o[f]&&(o[f]=h,c=!0);else{const d=Kn(f);s[d]=Xl(r,a,d,h,n,!1)}else h!==o[f]&&(o[f]=h,c=!0)}}}else{fd(n,e,s,o)&&(c=!0);let p;for(const l in a)(!e||!mt(e,l)&&((p=Ms(l))===l||!mt(e,p)))&&(r?t&&(t[l]!==void 0||t[p]!==void 0)&&(s[l]=Xl(r,a,l,void 0,n,!0)):delete s[l]);if(o!==a)for(const l in o)(!e||!mt(e,l))&&(delete o[l],c=!0)}c&&Ri(n.attrs,"set","")}function fd(n,e,t,i){const[s,o]=n.propsOptions;let u=!1,a;if(e)for(let r in e){if(Rr(r))continue;const c=e[r];let p;s&&mt(s,p=Kn(r))?!o||!o.includes(p)?t[p]=c:(a||(a={}))[p]=c:Ea(n.emitsOptions,r)||(!(r in i)||c!==i[r])&&(i[r]=c,u=!0)}if(o){const r=yt(t),c=a||Et;for(let p=0;p<o.length;p++){const l=o[p];t[l]=Xl(s,r,l,c[l],n,!mt(c,l))}}return u}function Xl(n,e,t,i,s,o){const u=n[t];if(u!=null){const a=mt(u,"default");if(a&&i===void 0){const r=u.default;if(u.type!==Function&&!u.skipFactory&&nt(r)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const p=Qr(s);i=c[t]=r.call(null,e),p()}}else i=r;s.ce&&s.ce._setProp(t,i)}u[0]&&(o&&!a?i=!1:u[1]&&(i===""||i===Ms(t))&&(i=!0))}return i}const ig=new WeakMap;function dd(n,e,t=!1){const i=t?ig:e.propsCache,s=i.get(n);if(s)return s;const o=n.props,u={},a=[];let r=!1;if(!nt(n)){const p=l=>{r=!0;const[f,h]=dd(l,e,!0);Gt(u,f),h&&a.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(p),n.extends&&p(n.extends),n.mixins&&n.mixins.forEach(p)}if(!o&&!r)return St(n)&&i.set(n,ms),ms;if(Qe(o))for(let p=0;p<o.length;p++){const l=Kn(o[p]);Yu(l)&&(u[l]=Et)}else if(o)for(const p in o){const l=Kn(p);if(Yu(l)){const f=o[p],h=u[l]=Qe(f)||nt(f)?{type:f}:Gt({},f),d=h.type;let v=!1,m=!0;if(Qe(d))for(let g=0;g<d.length;++g){const y=d[g],_=nt(y)&&y.name;if(_==="Boolean"){v=!0;break}else _==="String"&&(m=!1)}else v=nt(d)&&d.name==="Boolean";h[0]=v,h[1]=m,(v||mt(h,"default"))&&a.push(l)}}const c=[u,a];return St(n)&&i.set(n,c),c}function Yu(n){return n[0]!=="$"&&!Rr(n)}const iu=n=>n==="_"||n==="_ctx"||n==="$stable",su=n=>Qe(n)?n.map(ri):[ri(n)],sg=(n,e,t)=>{if(e._n)return e;const i=xm((...s)=>su(e(...s)),t);return i._c=!1,i},pd=(n,e,t)=>{const i=n._ctx;for(const s in n){if(iu(s))continue;const o=n[s];if(nt(o))e[s]=sg(s,o,i);else if(o!=null){const u=su(o);e[s]=()=>u}}},md=(n,e)=>{const t=su(e);n.slots.default=()=>t},gd=(n,e,t)=>{for(const i in e)(t||!iu(i))&&(n[i]=e[i])},rg=(n,e,t)=>{const i=n.slots=ud();if(n.vnode.shapeFlag&32){const s=e._;s?(gd(i,e,t),t&&Mf(i,"_",s,!0)):pd(e,i)}else e&&md(n,e)},og=(n,e,t)=>{const{vnode:i,slots:s}=n;let o=!0,u=Et;if(i.shapeFlag&32){const a=e._;a?t&&a===1?o=!1:gd(s,e,t):(o=!e.$stable,pd(e,s)),u=e}else e&&(md(n,e),u={default:1});if(o)for(const a in s)!iu(a)&&u[a]==null&&delete s[a]},pn=fg;function ag(n){return lg(n)}function lg(n,e){const t=ya();t.__VUE__=!0;const{insert:i,remove:s,patchProp:o,createElement:u,createText:a,createComment:r,setText:c,setElementText:p,parentNode:l,nextSibling:f,setScopeId:h=ci,insertStaticContent:d}=n,v=(F,N,E,q=null,$=null,Y=null,Z=void 0,te=null,Q=!!N.dynamicChildren)=>{if(F===N)return;F&&!fr(F,N)&&(q=j(F),ee(F,$,Y,!0),F=null),N.patchFlag===-2&&(Q=!1,N.dynamicChildren=null),N.dynamicChildren&&F&&F.dynamicChildren&&F.dynamicChildren.hasOnce&&(N.dynamicChildren===ms&&(N.dynamicChildren=[]),N.dynamicChildren.hasOnce=!0);const{type:L,ref:D,shapeFlag:H}=N;switch(L){case Ta:m(F,N,E,q);break;case ei:g(F,N,E,q);break;case Vo:F==null&&y(N,E,q,Z);break;case on:P(F,N,E,q,$,Y,Z,te,Q);break;default:H&1?A(F,N,E,q,$,Y,Z,te,Q):H&6?U(F,N,E,q,$,Y,Z,te,Q):(H&64||H&128)&&L.process(F,N,E,q,$,Y,Z,te,Q,ue)}D!=null&&$?Nr(D,F&&F.ref,Y,N||F,!N):D==null&&F&&F.ref!=null&&Nr(F.ref,null,Y,F,!0)},m=(F,N,E,q)=>{if(F==null)i(N.el=a(N.children),E,q);else{const $=N.el=F.el;N.children!==F.children&&c($,N.children)}},g=(F,N,E,q)=>{F==null?i(N.el=r(N.children||""),E,q):N.el=F.el},y=(F,N,E,q)=>{[F.el,F.anchor]=d(F.children,N,E,q,F.el,F.anchor)},_=({el:F,anchor:N},E,q)=>{let $;for(;F&&F!==N;)$=f(F),i(F,E,q),F=$;i(N,E,q)},x=({el:F,anchor:N})=>{let E;for(;F&&F!==N;)E=f(F),s(F),F=E;s(N)},A=(F,N,E,q,$,Y,Z,te,Q)=>{if(N.type==="svg"?Z="svg":N.type==="math"&&(Z="mathml"),F==null)w(N,E,q,$,Y,Z,te,Q);else{const L=F.el&&F.el._isVueCE?F.el:null;try{L&&L._beginPatch(),T(F,N,$,Y,Z,te,Q)}finally{L&&L._endPatch()}}},w=(F,N,E,q,$,Y,Z,te)=>{let Q,L;const{props:D,shapeFlag:H,transition:ie,dirs:me}=F;if(Q=F.el=u(F.type,Y,D&&D.is,D),H&8?p(Q,F.children):H&16&&R(F.children,Q,null,q,$,Ka(F,Y),Z,te),me&&ss(F,null,q,"created"),S(Q,F,F.scopeId,Z,q),D){for(const Re in D)Re!=="value"&&!Rr(Re)&&o(Q,Re,null,D[Re],Y,q);"value"in D&&o(Q,"value",null,D.value,Y),(L=D.onVnodeBeforeMount)&&ti(L,q,F)}me&&ss(F,null,q,"beforeMount");const ge=cg($,ie);ge?ie.beforeEnter(Q):ie&&!ie.persisted&&(Q[hg]=!0),i(Q,N,E),((L=D&&D.onVnodeMounted)||ge||me)&&pn(()=>{try{L&&ti(L,q,F),ge&&ie.enter(Q),me&&ss(F,null,q,"mounted")}finally{}},$)},S=(F,N,E,q,$)=>{if(E&&h(F,E),q)for(let Y=0;Y<q.length;Y++)h(F,q[Y]);if($){let Y=$.subTree;if(N===Y||yd(Y.type)&&(Y.ssContent===N||Y.ssFallback===N)){const Z=$.vnode;S(F,Z,Z.scopeId,Z.slotScopeIds,$.parent)}}},R=(F,N,E,q,$,Y,Z,te,Q=0)=>{for(let L=Q;L<F.length;L++){const D=F[L]=te?Pi(F[L]):ri(F[L]);v(null,D,N,E,q,$,Y,Z,te)}},T=(F,N,E,q,$,Y,Z)=>{const te=N.el=F.el;let{patchFlag:Q,dynamicChildren:L,dirs:D}=N;Q|=F.patchFlag&16;const H=F.props||Et,ie=N.props||Et;let me;if(E&&rs(E,!1),(me=ie.onVnodeBeforeUpdate)&&ti(me,E,N,F),D&&ss(N,F,E,"beforeUpdate"),E&&rs(E,!0),L&&(!F.dynamicChildren||F.dynamicChildren.length!==L.length)&&(Q=0,Z=!1,L=null),(H.innerHTML&&ie.innerHTML==null||H.textContent&&ie.textContent==null)&&p(te,""),L?b(F.dynamicChildren,L,te,E,q,Ka(N,$),Y):Z||k(F,N,te,null,E,q,Ka(N,$),Y,!1),Q>0){if(Q&16)M(te,H,ie,E,$);else if(Q&2&&H.class!==ie.class&&o(te,"class",null,ie.class,$),Q&4&&o(te,"style",H.style,ie.style,$),Q&8){const ge=N.dynamicProps;for(let Re=0;Re<ge.length;Re++){const Ee=ge[Re],Ae=H[Ee],We=ie[Ee];(We!==Ae||Ee==="value")&&o(te,Ee,Ae,We,$,E)}}Q&1&&F.children!==N.children&&p(te,N.children)}else!Z&&L==null&&M(te,H,ie,E,$);((me=ie.onVnodeUpdated)||D)&&pn(()=>{me&&ti(me,E,N,F),D&&ss(N,F,E,"updated")},q)},b=(F,N,E,q,$,Y,Z)=>{for(let te=0;te<N.length;te++){const Q=F[te],L=N[te],D=Q.el||Fr(Q),H=D&&(Q.type===on||!fr(Q,L)||Q.shapeFlag&198)?l(D):E;v(Q,L,H,null,q,$,Y,Z,!0)}},M=(F,N,E,q,$)=>{if(N!==E){if(N!==Et)for(const Y in N)!Rr(Y)&&!(Y in E)&&o(F,Y,N[Y],null,$,q);for(const Y in E){if(Rr(Y))continue;const Z=E[Y],te=N[Y];Z!==te&&Y!=="value"&&o(F,Y,te,Z,$,q)}"value"in E&&o(F,"value",N.value,E.value,$)}},P=(F,N,E,q,$,Y,Z,te,Q)=>{const L=N.el=F?F.el:a(""),D=N.anchor=F?F.anchor:a("");let{patchFlag:H,dynamicChildren:ie,slotScopeIds:me}=N;me&&(te=te?te.concat(me):me),F==null?(i(L,E,q),i(D,E,q),R(N.children||[],E,D,$,Y,Z,te,Q)):H>0&&H&64&&ie&&F.dynamicChildren&&F.dynamicChildren.length===ie.length?(b(F.dynamicChildren,ie,E,$,Y,Z,te),(N.key!=null||$&&N===$.subTree)&&vd(F,N,!0)):k(F,N,E,D,$,Y,Z,te,Q)},U=(F,N,E,q,$,Y,Z,te,Q)=>{N.slotScopeIds=te,F==null?N.shapeFlag&512?$.ctx.activate(N,E,q,Z,Q):O(N,E,q,$,Y,Z,Q):C(F,N,Q)},O=(F,N,E,q,$,Y,Z)=>{const te=F.component=xg(F,q,$);if(tu(F)&&(te.ctx.renderer=ue),Mg(te,!1,Z),te.asyncDep){if($&&$.registerDep(te,I,Z,Y),!F.el){const Q=te.subTree=Zn(ei);g(null,Q,N,E),F.placeholder=Q.el}}else I(te,F,N,E,$,Y,Z)},C=(F,N,E)=>{const q=N.component=F.component;if(Qm(F,N,E))if(q.asyncDep&&!q.asyncResolved){N.el=F.el,N.placeholder=F.placeholder,B(q,N,E);return}else q.next=N,q.update();else N.el=F.el,N.placeholder=F.placeholder,q.vnode=N},I=(F,N,E,q,$,Y,Z)=>{const te=()=>{if(F.isMounted){let{next:H,bu:ie,u:me,parent:ge,vnode:Re}=F;{const pe=_d(F);if(pe){H&&(H.el=Re.el,B(F,H,Z)),pe.asyncDep.then(()=>{const Ie=()=>{F.job.flags&8||($&&$.pendingBranch?pn(Ie,$):L())};Ie.flags=48,pn(Ie,$)});return}}let Ee=H,Ae;rs(F,!1),H?(H.el=Re.el,B(F,H,Z)):H=Re,ie&&ka(ie),(Ae=H.props&&H.props.onVnodeBeforeUpdate)&&ti(Ae,ge,H,Re),rs(F,!0);const We=Xu(F),de=F.subTree;F.subTree=We,v(de,We,l(de.el||Fr(de)),j(de),F,$,Y),H.el=We.el,Ee===null&&eg(F,We.el),me&&pn(me,$),(Ae=H.props&&H.props.onVnodeUpdated)&&pn(()=>ti(Ae,ge,H,Re),$)}else{let H;const{el:ie,props:me}=N,{bm:ge,m:Re,parent:Ee,root:Ae,type:We}=F,de=Ur(N);rs(F,!1),ge&&ka(ge),!de&&(H=me&&me.onVnodeBeforeMount)&&ti(H,Ee,N),rs(F,!0);{Ae.ce&&Ae.ce._hasShadowRoot()&&Ae.ce._injectChildStyle(We,F.parent?F.parent.type:void 0);const pe=F.subTree=Xu(F);v(null,pe,E,q,F,$,Y),N.el=pe.el}if(Re&&pn(Re,$),!de&&(H=me&&me.onVnodeMounted)){const pe=N;pn(()=>ti(H,Ee,pe),$)}(N.shapeFlag&256||Ee&&Ur(Ee.vnode)&&Ee.vnode.shapeFlag&256)&&F.a&&pn(F.a,$),F.isMounted=!0,N=E=q=null}};F.scope.on();const Q=F.effect=new Tf(te);F.scope.off();const L=F.update=Q.run.bind(Q),D=F.job=Q.runIfDirty.bind(Q);D.i=F,D.id=F.uid,Q.scheduler=()=>eu(D),rs(F,!0),L()},B=(F,N,E)=>{N.component=F;const q=F.vnode.props;F.vnode=N,F.next=null,ng(F,N.props,q,E),og(F,N.children,E),hi(),Xf(F),fi()},k=(F,N,E,q,$,Y,Z,te,Q=!1)=>{const L=F&&F.children,D=F?F.shapeFlag:0,H=N.children,{patchFlag:ie,shapeFlag:me}=N;if(ie>0){if(ie&128){oe(L,H,E,q,$,Y,Z,te,Q);return}else if(ie&256){X(L,H,E,q,$,Y,Z,te,Q);return}}me&8?(D&16&&z(L,$,Y),H!==L&&p(E,H)):D&16?me&16?oe(L,H,E,q,$,Y,Z,te,Q):z(L,$,Y,!0):(D&8&&p(E,""),me&16&&R(H,E,q,$,Y,Z,te,Q))},X=(F,N,E,q,$,Y,Z,te,Q)=>{F=F||ms,N=N||ms;const L=F.length,D=N.length,H=Math.min(L,D);let ie;for(ie=0;ie<H;ie++){const me=N[ie]=Q?Pi(N[ie]):ri(N[ie]);v(F[ie],me,E,null,$,Y,Z,te,Q)}L>D?z(F,$,Y,!0,!1,H):R(N,E,q,$,Y,Z,te,Q,H)},oe=(F,N,E,q,$,Y,Z,te,Q)=>{let L=0;const D=N.length;let H=F.length-1,ie=D-1;for(;L<=H&&L<=ie;){const me=F[L],ge=N[L]=Q?Pi(N[L]):ri(N[L]);if(fr(me,ge))v(me,ge,E,null,$,Y,Z,te,Q);else break;L++}for(;L<=H&&L<=ie;){const me=F[H],ge=N[ie]=Q?Pi(N[ie]):ri(N[ie]);if(fr(me,ge))v(me,ge,E,null,$,Y,Z,te,Q);else break;H--,ie--}if(L>H){if(L<=ie){const me=ie+1,ge=me<D?N[me].el:q;for(;L<=ie;)v(null,N[L]=Q?Pi(N[L]):ri(N[L]),E,ge,$,Y,Z,te,Q),L++}}else if(L>ie)for(;L<=H;)ee(F[L],$,Y,!0),L++;else{const me=L,ge=L,Re=new Map;for(L=ge;L<=ie;L++){const Se=N[L]=Q?Pi(N[L]):ri(N[L]);Se.key!=null&&Re.set(Se.key,L)}let Ee,Ae=0;const We=ie-ge+1;let de=!1,pe=0;const Ie=new Array(We);for(L=0;L<We;L++)Ie[L]=0;for(L=me;L<=H;L++){const Se=F[L];if(Ae>=We){ee(Se,$,Y,!0);continue}let Ve;if(Se.key!=null)Ve=Re.get(Se.key);else for(Ee=ge;Ee<=ie;Ee++)if(Ie[Ee-ge]===0&&fr(Se,N[Ee])){Ve=Ee;break}Ve===void 0?ee(Se,$,Y,!0):(Ie[Ve-ge]=L+1,Ve>=pe?pe=Ve:de=!0,v(Se,N[Ve],E,null,$,Y,Z,te,Q),Ae++)}const ke=de?ug(Ie):ms;for(Ee=ke.length-1,L=We-1;L>=0;L--){const Se=ge+L,Ve=N[Se],Xe=N[Se+1],et=Se+1<D?Xe.el||Fr(Xe):q;Ie[L]===0?v(null,Ve,E,et,$,Y,Z,te,Q):de&&(Ee<0||L!==ke[Ee]?ae(Ve,E,et,2):Ee--)}}},ae=(F,N,E,q,$=null)=>{const{el:Y,type:Z,transition:te,children:Q,shapeFlag:L}=F;if(L&6){ae(F.component.subTree,N,E,q);return}if(L&128){F.suspense.move(N,E,q);return}if(L&64){Z.move(F,N,E,ue);return}if(Z===on){i(Y,N,E);for(let H=0;H<Q.length;H++)ae(Q[H],N,E,q);i(F.anchor,N,E);return}if(Z===Vo){_(F,N,E);return}if(q!==2&&L&1&&te)if(q===0)te.persisted&&!Y[$a]?i(Y,N,E):(te.beforeEnter(Y),i(Y,N,E),pn(()=>te.enter(Y),$));else{const{leave:H,delayLeave:ie,afterLeave:me}=te,ge=()=>{F.ctx.isUnmounted?s(Y):i(Y,N,E)},Re=()=>{const Ee=Y._isLeaving||!!Y[$a];Y._isLeaving&&Y[$a](!0),te.persisted&&!Ee?ge():H(Y,()=>{ge(),me&&me()})};ie?ie(Y,ge,Re):Re()}else i(Y,N,E)},ee=(F,N,E,q=!1,$=!1)=>{const{type:Y,props:Z,ref:te,children:Q,dynamicChildren:L,shapeFlag:D,patchFlag:H,dirs:ie,cacheIndex:me,memo:ge}=F;if((H===-2||L&&L.hasOnce)&&($=!1),te!=null&&(hi(),Nr(te,null,E,F,!0),fi()),me!=null&&(!F.ctx||F.ctx===N)&&(N.renderCache[me]=void 0),D&256&&N.ctx.deactivate(F))return;const Re=D&1&&ie,Ee=!Ur(F);let Ae;if(Ee&&(Ae=Z&&Z.onVnodeBeforeUnmount)&&ti(Ae,N,F),D&6)ce(F.component,E,q);else{if(D&128){F.suspense.unmount(E,q);return}Re&&ss(F,null,N,"beforeUnmount"),D&64?F.type.remove(F,N,E,ue,q):L&&!L.hasOnce&&(Y!==on||H>0&&H&64)?z(L,N,E,!1,!0):(Y===on&&H&384||!$&&D&16)&&z(Q,N,E),q&&he(F)}const We=ge!=null&&me==null;(Ee&&(Ae=Z&&Z.onVnodeUnmounted)||Re||We)&&pn(()=>{Ae&&ti(Ae,N,F),Re&&ss(F,null,N,"unmounted"),We&&(F.el=null)},E)},he=F=>{const{type:N,el:E,anchor:q,transition:$}=F,Y=N===on;if(Y&&!$){ne(E,q);return}if(N===Vo){x(F),$&&!$.persisted&&$.afterLeave&&$.afterLeave();return}const Z=Y?Hl(F):F,te=()=>{Y?l(E)&&ne(E,q):s(E),$&&!$.persisted&&$.afterLeave&&$.afterLeave()};if(Z&&Z.shapeFlag&1&&$&&!$.persisted){const{leave:Q,delayLeave:L}=$,D=Z.el,H=()=>Q(D,te);L?L(D,te,H):H()}else te()},ne=(F,N)=>{let E;for(;F!==N;)E=f(F),s(F),F=E;s(N)},ce=(F,N,E)=>{const{bum:q,scope:$,job:Y,subTree:Z,um:te,m:Q,a:L}=F;qu(Q),qu(L),q&&ka(q),$.stop(),Y?(Y.flags|=8,ee(Z,F,N,E)):Z&&(Z.transition=F.vnode.transition,ee(Z,F,N,E)),te&&pn(te,N);const D=()=>{F.isUnmounted=!0};D.flags=16,pn(D,N)},z=(F,N,E,q=!1,$=!1,Y=0)=>{for(let Z=Y;Z<F.length;Z++)ee(F[Z],N,E,q,$)},j=F=>{if(F.shapeFlag&6)return j(F.component.subTree);if(F.shapeFlag&128)return F.suspense.next();const N=f(F.anchor||F.el),E=N&&N[Tm];return E?f(E):N},se=(F,N,E)=>{const q=F&&N._vnode?void 0:F&&F.component?F.component.uid:yg();ym(()=>{F==null?N._vnode&&ee(N._vnode,null,null,!0):v(N._vnode||null,F,N,null,null,null,E),N._vnode=F},q)},ue={p:v,um:ee,m:ae,r:he,mt:O,mc:R,pc:k,pbc:b,n:j,o:n};return{render:se,hydrate:void 0,createApp:$m(se)}}function Ka({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function rs({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function cg(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function vd(n,e,t=!1){const i=n.children,s=e.children;if(Qe(i)&&Qe(s))for(let o=0;o<i.length;o++){const u=i[o];let a=s[o];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[o]=Pi(s[o]),a.el=u.el),!t&&a.patchFlag!==-2&&vd(u,a)),a.type===Ta&&(a.patchFlag===-1&&(a=s[o]=Pi(a)),a.el=u.el),a.type===ei&&!a.el&&(a.el=u.el)}}function ug(n){const e=n.slice(),t=[0];let i,s,o,u,a;const r=n.length;for(i=0;i<r;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(o=0,u=t.length-1;o<u;)a=o+u>>1,n[t[a]]<c?o=a+1:u=a;c<n[t[o]]&&(o>0&&(e[i]=t[o-1]),t[o]=i)}}for(o=t.length,u=t[o-1];o-- >0;)t[o]=u,u=e[u];return t}function _d(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:_d(e)}function qu(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Fr(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return Fr(e.subTree);const t=n.suspense;return t&&t.activeBranch?Fr(t.activeBranch):null}const yd=n=>n.__isSuspense,hg=Symbol("_deferredEnter");function fg(n,e){e&&e.pendingBranch?Qe(n)?e.effects.push(...n):e.effects.push(n):_m(n)}const on=Symbol.for("v-fgt"),Ta=Symbol.for("v-txt"),ei=Symbol.for("v-cmt"),Vo=Symbol.for("v-stc"),vs=[];let Cn=null;function ft(n=!1){vs.push(Cn=n?null:[])}function xd(){vs.pop(),Cn=vs[vs.length-1]||null}let Xr=1;function Ku(n,e=!1){Xr+=n,n<0&&Cn&&e&&(Cn.hasOnce=!0)}function bd(n){return n.dynamicChildren=Xr>0?Cn||ms:null,xd(),Xr>0&&Cn&&Cn.push(n),n}function dt(n,e,t,i,s,o){return bd(De(n,e,t,i,s,o,!0))}function dg(n,e,t,i,s){return bd(Zn(n,e,t,i,s,!0))}function ru(n){return n?n.__v_isVNode===!0:!1}function fr(n,e){return n.type===e.type&&n.key===e.key}const Md=({key:n})=>n??null,Ho=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Lt(n)||cn(n)||nt(n)?{i:Nn,r:n,k:e,f:!!t}:n:null);function De(n,e=null,t=null,i=0,s=null,o=n===on?0:1,u=!1,a=!1){const r={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Md(e),ref:e&&Ho(e),scopeId:qf,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Nn};return a?(sa(r,t),o&128&&n.normalize(r)):t&&(r.shapeFlag|=Lt(t)?8:16),Xr>0&&!u&&Cn&&(r.patchFlag>0||o&6)&&r.patchFlag!==32&&Cn.push(r),r}const Zn=pg;function pg(n,e=null,t=null,i=0,s=null,o=!1){if((!n||n===zm)&&(n=ei),ru(n)){const a=er(n,e,!0);return t&&sa(a,t),Xr>0&&!o&&Cn&&(a.shapeFlag&6?Cn[Cn.indexOf(n)]=a:Cn.push(a)),a.patchFlag=-2,a}if(Tg(n)&&(n=n.__vccOpts),e){e=mg(e);let{class:a,style:r}=e;a&&!Lt(a)&&(e.class=Vr(a)),St(r)&&(Qc(r)&&!Qe(r)&&(r=Gt({},r)),e.style=xa(r))}const u=Lt(n)?1:yd(n)?128:wa(n)?64:St(n)?4:nt(n)?2:0;return De(n,e,t,i,s,u,o,!0)}function mg(n){return n?Qc(n)?Gt({},n):hd(n)?Gt({},n[Td]||n):n:null}function er(n,e,t=!1,i=!1){const{props:s,ref:o,patchFlag:u,children:a,transition:r}=n,c=e?vg(s||{},e):s,p={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Md(c),ref:e&&e.ref?t&&o?Qe(o)?o.concat(Ho(e)):[o,Ho(e)]:Ho(e):o,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==on?u===-1?16:u|16:u,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:r,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&er(n.ssContent),ssFallback:n.ssFallback&&er(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return r&&i&&Lr(p,r.clone(p)),p}function Gn(n=" ",e=0){return Zn(Ta,null,n,e)}function gg(n,e){const t=Zn(Vo,null,n);return t.staticCount=e,t}function Zt(n="",e=!1){return e?(ft(),dg(ei,null,n)):Zn(ei,null,n)}function ri(n){return n==null||typeof n=="boolean"?Zn(ei):Qe(n)?Zn(on,null,n.slice()):ru(n)?Pi(n):Zn(Ta,null,String(n))}function Pi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:er(n)}function sa(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Qe(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),sa(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!hd(e)?e._ctx=Nn:s===3&&Nn&&(Nn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(nt(e)){if(i&65){sa(n,{default:e});return}e={default:e,_ctx:Nn},t=32}else e=String(e),i&64?(t=16,e=[Gn(e)]):t=8;n.children=e,n.shapeFlag|=t}function vg(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=Vr([e.class,i.class]));else if(s==="style")e.style=xa([e.style,i.style]);else if(ga(s)){const o=e[s],u=i[s];u&&o!==u&&!(Qe(o)&&o.includes(u))?e[s]=o?[].concat(o,u):u:u==null&&o==null&&!va(s)&&(e[s]=u)}else s!==""&&(e[s]=i[s])}return e}function ti(n,e,t,i=null){Qn(n,e,7,[t,i])}const _g=rd();let Sd=0;function yg(){return Sd}function xg(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||_g,o={uid:Sd++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Gp(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:dd(i,s),emitsOptions:od(i,s),emit:null,emitted:null,propsDefaults:Et,inheritAttrs:i.inheritAttrs,ctx:Et,data:Et,props:Et,attrs:Et,slots:Et,refs:Et,setupState:Et,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=e?e.root:o,o.emit=qm.bind(null,o),n.ce&&n.ce(o),o}let _n=null;const bg=()=>_n||Nn;let ra,$r;{const n=ya(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),o=>{s.length>1?s.forEach(u=>u(o)):s[0](o)}};ra=e("__VUE_INSTANCE_SETTERS__",t=>_n=t),$r=e("__VUE_SSR_SETTERS__",t=>Yr=t)}const Qr=n=>{const e=_n;return ra(n),n.scope.on(),()=>{n.scope.off(),ra(e)}},Ju=()=>{_n&&_n.scope.off(),ra(null)};function wd(n){return n.vnode.shapeFlag&4}let Yr=!1;function Mg(n,e=!1,t=!1){e&&$r(e);const{props:i,children:s}=n.vnode,o=wd(n);tg(n,i,o,e),rg(n,s,t||e);const u=o?Sg(n,e):void 0;return e&&$r(!1),u}function Sg(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,km);const{setup:i}=t;if(i){hi();const s=n.setupContext=i.length>1?Eg(n):null,o=Qr(n),u=Zr(i,n,0,[n.props,s]),a=_f(u);if(fi(),o(),(a||n.sp)&&!Ur(n)&&ed(n),a){if(u.then(Ju,Ju),e)return u.then(r=>{$r(!0);try{Zu(n,r,e)}finally{$r(!1)}}).catch(r=>{Sa(r,n,0,void 0,!0),n.ssrRender=(c,p)=>p("<!---->")});n.asyncDep=u}else Zu(n,u)}else Ed(n)}function Zu(n,e,t){nt(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:St(e)&&(n.setupState=Hf(e)),Ed(n)}function Ed(n,e,t){const i=n.type;n.render||(n.render=i.render||ci);{const s=Qr(n);hi();try{Vm(n)}finally{fi(),s()}}}const Td=Symbol(),wg={get(n,e){return rn(n,"get",""),e===Td?n:n[e]}};function Eg(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,wg),slots:n.slots,emit:n.emit,expose:e}}function Aa(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Hf(lm(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Or)return Or[t](n)},has(e,t){return t in e||t in Or}})):n.proxy}function Tg(n){return nt(n)&&"__vccOpts"in n}const dn=(n,e)=>dm(n,e,Yr),Ag="3.5.45";/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $l;const Qu=typeof window<"u"&&window.trustedTypes;if(Qu)try{$l=Qu.createPolicy("vue",{createHTML:n=>n})}catch{}const Ad=$l?n=>$l.createHTML(n):n=>n,Cg="http://www.w3.org/2000/svg",Pg="http://www.w3.org/1998/Math/MathML",Ci=typeof document<"u"?document:null,eh=Ci&&Ci.createElement("template"),Rg={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Ci.createElementNS(Cg,n):e==="mathml"?Ci.createElementNS(Pg,n):t?Ci.createElement(n,{is:t}):Ci.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Ci.createTextNode(n),createComment:n=>Ci.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Ci.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,o){const u=t?t.previousSibling:e.lastChild;if(s&&(s===o||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===o||!(s=s.nextSibling)););else{eh.innerHTML=Ad(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=eh.content;if(i==="svg"||i==="mathml"){const r=a.firstChild;for(;r.firstChild;)a.appendChild(r.firstChild);a.removeChild(r)}e.insertBefore(a,t)}return[u?u.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Dg=Symbol("_vtc");function Ig(n,e,t){const i=n[Dg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const oa=Symbol("_vod"),Cd=Symbol("_vsh"),Lg={name:"show",beforeMount(n,{value:e},{transition:t}){n[oa]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):dr(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),dr(n,!0),i.enter(n)):i.leave(n,()=>{dr(n,!1)}):dr(n,e))},beforeUnmount(n,{value:e}){dr(n,e)}};function dr(n,e){n.style.display=e?n[oa]:"none",n[Cd]=!e}const Ng=Symbol(""),Ug=/(?:^|;)\s*display\s*:/;function Og(n,e,t){const i=n.style,s=Lt(t);let o=!1;if(t&&!s){if(e)if(Lt(e))for(const u of e.split(";")){const a=u.slice(0,u.indexOf(":")).trim();t[a]==null&&Ar(i,a,"")}else for(const u in e)t[u]==null&&Ar(i,u,"");for(const u in t){u==="display"&&(o=!0);const a=t[u];a!=null?Bg(n,u,!Lt(e)&&e?e[u]:void 0,a)||Ar(i,u,a):Ar(i,u,"")}}else if(s){if(e!==t){const u=i[Ng];u&&(t+=";"+u),i.cssText=t,o=Ug.test(t)}}else e&&n.removeAttribute("style");oa in n&&((!s||e!==t)&&(n[oa]=o?i.display:""),n[Cd]&&(i.display="none"))}const ao=/\s*!important$/;function Ar(n,e,t){if(Qe(t))t.forEach(i=>Ar(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))ao.test(t)?n.setProperty(e,t.replace(ao,""),"important"):n.setProperty(e,t);else{const i=Fg(n,e);ao.test(t)?n.setProperty(Ms(i),t.replace(ao,""),"important"):n[i]=t}}const th=["Webkit","Moz","ms"],Ja={};function Fg(n,e){const t=Ja[e];if(t)return t;let i=Kn(e);if(i!=="filter"&&i in n)return Ja[e]=i;i=bf(i);for(let s=0;s<th.length;s++){const o=th[s]+i;if(o in n)return Ja[e]=o}return e}function Bg(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Lt(i)&&t===i}const nh="http://www.w3.org/1999/xlink";function ih(n,e,t,i,s,o=kp(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(nh,e.slice(6,e.length)):n.setAttributeNS(nh,e,t):t==null||o&&!Sf(t)?n.removeAttribute(e):n.setAttribute(e,o?"":ui(t)?String(t):t)}function sh(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Ad(t):t);return}const o=n.tagName;if(e==="value"&&o!=="PROGRESS"&&!o.includes("-")){const a=o==="OPTION"?n.getAttribute("value")||"":n.value,r=t==null?n.type==="checkbox"?"on":"":String(t);(a!==r||!("_value"in n))&&(n.value=r),t==null&&n.removeAttribute(e),n._value=t;return}let u=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Sf(t):t==null&&a==="string"?(t="",u=!0):a==="number"&&(t=0,u=!0)}try{n[e]=t}catch{}u&&n.removeAttribute(s||e)}function zg(n,e,t,i){n.addEventListener(e,t,i)}function kg(n,e,t,i){n.removeEventListener(e,t,i)}const rh=Symbol("_vei");function Vg(n,e,t,i,s=null){const o=n[rh]||(n[rh]={}),u=o[e];if(i&&u)u.value=i;else{const[a,r]=Wg(e);if(i){const c=o[e]=$g(i,s);zg(n,a,c,r)}else u&&(kg(n,a,u,r),o[e]=void 0)}}const Hg=/(Once|Passive|Capture)$/,Gg=/^on:?(?:Once|Passive|Capture)$/;function Wg(n){let e,t;for(;(t=n.match(Hg))&&!Gg.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ms(n.slice(2)),e]}let Za=0;const jg=Promise.resolve(),Xg=()=>Za||(jg.then(()=>Za=0),Za=Date.now());function $g(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const s=t.value;if(Qe(s)){const o=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{o.call(i),i._stopped=!0};const u=s.slice(),a=[i];for(let r=0;r<u.length&&!i._stopped;r++){const c=u[r];c&&Qn(c,e,5,a)}}else Qn(s,e,5,[i])};return t.value=n,t.attached=Xg(),t}const oh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Yg=(n,e,t,i,s,o)=>{const u=s==="svg";e==="class"?Ig(n,i,u):e==="style"?Og(n,t,i):ga(e)?va(e)||Vg(n,e,t,i,o):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):qg(n,e,i,u))?(sh(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&ih(n,e,i,u,o,e!=="value")):n._isVueCE&&(Kg(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Lt(i)))?sh(n,Kn(e),i,o,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),ih(n,e,i,u))};function qg(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&oh(e)&&nt(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return oh(e)&&Lt(t)?!1:e in n}function Kg(n,e){const t=n._def.props;if(!t)return!1;const i=Kn(e);return Array.isArray(t)?t.some(s=>Kn(s)===i):Object.keys(t).some(s=>Kn(s)===i)}const Jg=Gt({patchProp:Yg},Rg);let ah;function Zg(){return ah||(ah=ag(Jg))}const Qg=((...n)=>{const e=Zg().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=t0(i);if(!s)return;const o=e._component;!nt(o)&&!o.render&&!o.template&&(o.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const u=t(s,!1,e0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),u},e});function e0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function t0(n){return Lt(n)?document.querySelector(n):n}const an=1.12,Mn=1.28,Pd=.244,Rd=1.77,n0=6,i0=.0254,Wn=n0*i0/((Rd+2*Pd)*an),Yl=1.44*an,ql=.46*an,Dd=.24*an;function s0(n){return n*Wn*3.6}const r0=[{name:"Dirty Sink",surface:"Stainless steel",description:"Soapy bends around the drain.",color:7900308,accent:10345962,grip:.74,width:3.6,rx:11,rz:7.8,bend:1.3,hill:.28,ramps:[{crest:14,height:.68},{crest:86,height:.56}]},{name:"Charcuterie Board",surface:"End-grain wood",description:"Fast sweepers between the cheese and crackers.",color:10249016,accent:16104310,grip:1.02,width:3.8,rx:12.4,rz:7.3,bend:2,hill:.4,ramps:[{crest:24,height:.73},{crest:145,height:.64}]},{name:"Electric Grill",surface:"Ribbed cast iron",description:"Tight corners and greasy rollers.",color:4931905,accent:16742730,grip:.86,width:3.25,rx:10.2,rz:7.5,bend:2.7,hill:.55,ramps:[{crest:12,height:.62},{crest:137,height:.77}]}],Ui=r0.map(n=>({...n,width:n.width*Mn,rx:n.rx*Mn,rz:n.rz*Mn,bend:n.bend*Mn,hill:n.hill*Mn,ramps:n.ramps.map(e=>({...e,height:e.height*Mn}))})),Rt=160,Go=2,Kl=7,Jl=5,nn=(n,e,t)=>Math.max(e,Math.min(t,n)),aa=n=>(n%Rt+Rt)%Rt,zi=n=>Math.atan2(Math.sin(n),Math.cos(n));function o0(n){return Array.from({length:Rt},(e,t)=>{const i=t/Rt*Math.PI*2;let s=0;for(const o of n.ramps){const u=t-o.crest;s+=o.height*Math.max(0,1+u/(u<0?Kl:-Jl))}return{x:n.rx*Math.sin(i)+n.bend*Math.sin(i*2),z:n.rz*Math.cos(i)+n.bend*.37*Math.sin(i*3),y:s+.24+n.hill*(.5+.5*Math.sin(i*3-.7))}})}const ou=Ui.map(o0);function Ut(n,e){const t=ou[n],i=aa(e),s=Math.floor(i),o=i-s,u=t[s],a=t[(s+1)%Rt],r=Math.atan2(a.z-u.z,a.x-u.x);return{x:u.x+(a.x-u.x)*o,z:u.z+(a.z-u.z)*o,y:u.y+(a.y-u.y)*o,heading:r}}function Xs(n,e,t){const i=ou[n];let s=1/0,o=0,u=0;for(let a=0;a<Rt;a++){const r=i[a],c=i[(a+1)%Rt],p=c.x-r.x,l=c.z-r.z,f=nn(((e-r.x)*p+(t-r.z)*l)/(p*p+l*l),0,1),h=e-r.x-p*f,d=t-r.z-l*f,v=h*h+d*d;v>=s||(s=v,o=a+f,u=(d*p-h*l)/Math.hypot(p,l))}return{distance:Math.sqrt(s),index:aa(o),offset:u}}const $i=[{name:"Classic mustard",color:16760086,wins:0},{name:"Ketchup",color:12854297,wins:0},{name:"Pickle relish",color:6521131,wins:1},{name:"Crispy onions",color:14260816,wins:2},{name:"Chili crunch",color:7740688,wins:4},{name:"Jalapeños",color:4293160,wins:6}],Ki=()=>({throttle:0,steer:0,brake:!1,boost:!1,ready:!1,rematch:!1,rear:!1,course:0,topping:0});function a0(n){if(!n||typeof n!="object")return Ki();const e=n,t=i=>typeof i=="number"&&Number.isFinite(i)?nn(i,-1,1):0;return{throttle:t(e.throttle),steer:t(e.steer),brake:e.brake===!0,boost:e.boost===!0,ready:e.ready===!0,rematch:e.rematch===!0,rear:e.rear===!0,topping:Number.isInteger(e.topping)?nn(e.topping,0,$i.length-1):0,course:Number.isInteger(e.course)?nn(e.course,0,Ui.length-1):0}}const Bt=1/60,l0=36,c0=150,pr=1.25,lo=9.81,Br=58;function Cs(n,e){const t=Ut(n,-4),i=(e===0?-.83:.83)*an;return{x:t.x-Math.sin(t.heading)*i,z:t.z+Math.cos(t.heading)*i,heading:t.heading,vx:0,vz:0,yaw:0,steer:0,wheel:0,boostTicks:0,boostCooldown:0,boostHeld:!1,hop:0,hopVelocity:0,topping:e,airborne:!1,airY:t.y,airVY:0,takeoffFrame:0,landingFrame:0,fallTicks:0,safeIndex:Rt-4,fallFrame:0,recoveryFrame:0,impactFrame:0,boostFrame:0,progress:-4,lastIndex:Rt-4,rear:!1,ready:!1,finish:null}}class Zl{constructor(e=!1){Ge(this,"state",{course:0,phase:"lobby",frame:0,courseTime:0,cars:[Cs(0,0),Cs(0,1)],winner:null,resultFrame:0});this.solo=e}snapshot(){return{...this.state,cars:this.state.cars.map(e=>({...e}))}}restore(e){this.state={...e,cars:e.cars.map(t=>({...t}))}}step(e){const t=this.state;t.frame++;const i=e[0]??Ki(),s=this.solo?{...Ki(),ready:!0,rear:!0,topping:1}:e[1]??Ki();if(t.phase==="lobby"){t.course!==i.course&&(t.course=i.course,t.cars=[Cs(t.course,0),Cs(t.course,1)]);for(const[o,u]of[i,s].entries()){const a=t.cars[o];a.ready=u.ready,a.rear=u.rear,a.topping=u.topping}t.cars.every(o=>o.ready)&&(t.phase="countdown");return}if(t.phase==="countdown"){++t.courseTime>=180&&(t.phase="race",t.courseTime=0);return}if(t.phase==="finished"){(i.rematch||s.rematch&&!this.solo)&&(t.phase="lobby",t.courseTime=0,t.winner=null,t.cars=[Cs(t.course,0),Cs(t.course,1)]);return}t.courseTime++,this.drive(t.cars[0],i),this.drive(t.cars[1],this.solo?this.bot(t.cars[1]):s),this.collide(t.cars[0],t.cars[1]);for(const[o,u]of t.cars.entries()){if(u.fallTicks||u.recoveryFrame===t.frame)continue;const a=Xs(t.course,u.x,u.z),r=(a.index-u.lastIndex+Rt*1.5)%Rt-Rt/2;a.distance<=Ui[t.course].width/2&&Math.abs(r)<10&&(u.lastIndex=a.index,u.safeIndex=a.index,u.progress+=r),u.progress>=Rt*Go&&(u.finish=t.courseTime,(t.winner===null||u.progress>t.cars[t.winner].progress)&&(t.winner=o))}t.winner!==null&&(t.phase="finished",t.resultFrame=t.frame)}bot(e){const t=Math.hypot(e.vx,e.vz),i=Ut(this.state.course,e.lastIndex+5+t*.62),s=Math.atan2(i.z-e.z,i.x-e.x),o=zi(s-e.heading),u=Ut(this.state.course,e.lastIndex+15),a=Math.abs(zi(u.heading-i.heading)),r=nn(9.3-a*5.8,3.7,9.3);return{...Ki(),steer:nn(o*2.3-e.yaw*.11,-1,1),throttle:t>r?.12:.84,brake:t>r+.7}}drive(e,t){if(e.boostCooldown>0&&e.boostCooldown--,e.boostTicks>0&&e.boostTicks--,e.fallTicks){e.boostHeld=t.boost,this.dragBack(e);return}t.boost&&!e.airborne&&!e.boostHeld&&e.boostCooldown===0&&!t.brake&&(e.boostFrame=this.state.frame,e.boostTicks=l0,e.boostCooldown=c0),e.boostHeld=t.boost,(e.hop>0||e.hopVelocity>0)&&(e.hopVelocity-=lo*2.8*Bt,e.hop=Math.max(0,e.hop+e.hopVelocity*Bt),e.hop===0&&(e.hopVelocity=0));const i=e.boostTicks>0&&!t.brake,s=i?1:t.throttle,o=this.state.course,{index:u,distance:a}=Xs(o,e.x,e.z),r=Ui[o];if(e.airborne){e.x+=e.vx*Bt,e.z+=e.vz*Bt,e.heading=zi(e.heading+e.yaw*Bt),e.airVY-=lo*Bt,e.airY+=e.airVY*Bt;const T=Xs(o,e.x,e.z),b=Ut(o,T.index).y;e.airY<=b&&(e.airborne=!1,e.airY=b,T.distance>r.width/2+.62?this.startRecovery(e):(e.landingFrame=this.state.frame,e.hopVelocity=Math.max(e.hopVelocity,nn(-e.airVY*.66,0,2.8))),e.airVY=0);return}const c=a>r.width/2,p=Math.cos(e.heading),l=Math.sin(e.heading),f=e.vx*p+e.vz*l,h=-e.vx*l+e.vz*p;e.steer+=(t.steer*(.65-.24*nn(Math.abs(f)/14,0,1))-e.steer)*.24;let d=-f*(c?2.1:.115)-f*Math.abs(f)*.012,v=-h*.24;i&&(d+=6.4);let m=0;const g=t.brake?.17:s*(i?.145:.11);for(const T of[1,-1]){const b=T===1?e.steer:0,M=Math.cos(b),P=Math.sin(b),U=T*Yl/2;for(const O of[-1,1]){const C=O*ql,I=f-e.yaw*C,B=h+e.yaw*U,k=I*M+B*P,X=-I*P+B*M,oe=pr*lo*(.25-T*g/2)*r.grip*(c?.55:1.98);let ee=T===-1===e.rear?s*(i?13.5:8.6)*nn(1-Math.abs(k)/(i?31:23),0,1):0;t.brake&&(ee=-nn(k*8,-oe,oe));let he=-X*6.8;const ne=Math.hypot(ee,he);ne>oe&&(ee*=oe/ne,he*=oe/ne);const ce=ee*M-he*P,z=ee*P+he*M;d+=ce,v+=z,m+=U*z-C*ce}}const y=Ut(o,u-1),_=Ut(o,u+1),x=Math.hypot(_.x-y.x,_.z-y.z),A=-lo*(_.y-y.y)/x,w=zi(_.heading-e.heading);d+=pr*A*Math.cos(w),v+=pr*A*Math.sin(w),e.vx+=(d*p-v*l)/pr*Bt,e.vz+=(d*l+v*p)/pr*Bt,e.yaw+=m/(.42*an**2)*Bt,e.heading=zi(e.heading+e.yaw*Bt),e.x+=e.vx*Bt,e.z+=e.vz*Bt,e.wheel=(e.wheel+f/Dd*Bt)%(2*Math.PI);const S=Xs(o,e.x,e.z),R=(S.index-e.lastIndex+Rt*1.5)%Rt-Rt/2;if(S.distance>r.width/2+.62||Math.abs(R)>=10){this.startRecovery(e);return}for(const T of r.ramps){if(c||u>=T.crest||S.index<T.crest||S.index-u>3)continue;const b=Ut(o,T.crest),M=Ut(o,T.crest-3),P=(b.y-M.y)/Math.hypot(b.x-M.x,b.z-M.z),U=e.vx*Math.cos(b.heading)+e.vz*Math.sin(b.heading);if(!(U<3)){e.airborne=!0,e.airY=b.y,e.airVY=U*P,e.takeoffFrame=this.state.frame;break}}}startRecovery(e){e.fallTicks=Br,e.fallFrame=this.state.frame,e.boostTicks=0,e.airborne=!1}dragBack(e){const t=Ut(this.state.course,e.safeIndex),i=--e.fallTicks,s=Br-i;if(s<=9){e.x+=e.vx*Bt*.38,e.z+=e.vz*Bt*.38,e.vx*=.81,e.vz*=.81,e.heading=zi(e.heading+(e.yaw+1.25)*Bt);return}const o=.42+.58*Math.sin(s*.48)**2,u=nn(o/(Math.max(1,i)*.62),0,1);e.x+=(t.x-e.x)*u,e.z+=(t.z-e.z)*u;const a=Math.sin(s*.33)*.53*i/Br;e.heading=zi(e.heading+zi(t.heading+a-e.heading)*Math.max(.08,u)),e.vx=0,e.vz=0,e.yaw=0,e.hop=0,e.hopVelocity=0,e.steer=0,i===0&&(e.x=t.x,e.z=t.z,e.heading=t.heading,e.recoveryFrame=this.state.frame)}collide(e,t){if(e.fallTicks||t.fallTicks||e.recoveryFrame===this.state.frame||t.recoveryFrame===this.state.frame)return;if(e.airborne||t.airborne){const s=o=>o.airborne?o.airY:Ut(this.state.course,o.lastIndex).y;if(Math.abs(s(e)-s(t))>.58)return}const i=.51*an;for(const s of[-.49*an,.49*an])for(const o of[-.49*an,.49*an]){const u=t.x+Math.cos(t.heading)*o-e.x-Math.cos(e.heading)*s,a=t.z+Math.sin(t.heading)*o-e.z-Math.sin(e.heading)*s,r=Math.hypot(u,a);if(r>=i*2)continue;const c=r>1e-6?u/r:1,p=r>1e-6?a/r:0,l=(i*2-r)*.5;e.x-=c*l,e.z-=p*l,t.x+=c*l,t.z+=p*l;const f=(e.vx-t.vx)*c+(e.vz-t.vz)*p;if(f<=0)continue;const h=f*.62;if(h>.29){e.impactFrame=t.impactFrame=this.state.frame;const d=nn(2.35+h*.85,2.6,5.45);e.hopVelocity=Math.max(e.hopVelocity,d),t.hopVelocity=Math.max(t.hopVelocity,d)}e.vx-=c*h,e.vz-=p*h,t.vx+=c*h,t.vz+=p*h,e.yaw-=s*h*(Math.cos(e.heading)*p-Math.sin(e.heading)*c),t.yaw+=o*h*(Math.cos(t.heading)*p-Math.sin(t.heading)*c)}}}const lh=[["boost","boostFrame"],["impact","impactFrame"],["fall","fallFrame"],["recovery","recoveryFrame"],["takeoff","takeoffFrame"],["landing","landingFrame"]];class u0{constructor(){Ge(this,"context");Ge(this,"bus");Ge(this,"noise");Ge(this,"motor");Ge(this,"motorGain");Ge(this,"grit");Ge(this,"gritFilter");Ge(this,"heard",lh.map(()=>0));Ge(this,"countdown",0);Ge(this,"lastFrame",0);Ge(this,"lastPhase","lobby");Ge(this,"lap",0);const e=this.context=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-16,this.bus=e.createGain(),this.bus.gain.value=.55,this.bus.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);const i=this.noise.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;this.motor=e.createOscillator(),this.motor.type="triangle",this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motor.connect(this.motorGain).connect(this.bus),this.motor.start();const s=e.createBufferSource();s.buffer=this.noise,s.loop=!0,this.grit=e.createGain(),this.grit.gain.value=0,this.gritFilter=e.createBiquadFilter(),this.gritFilter.type="bandpass",s.connect(this.gritFilter).connect(this.grit).connect(this.bus),s.start()}resume(){this.context.resume().catch(()=>{})}mute(e){this.bus.gain.setTargetAtTime(e?0:.55,this.context.currentTime,.035)}reset(){this.heard.fill(0),this.lastFrame=0,this.lastPhase="lobby",this.countdown=0,this.lap=0}update(e,t,i){if(this.context.state!=="running")return;const s=this.context.currentTime,o=e.cars[i],u=e.phase==="race"&&o.fallTicks>0,a=e.phase==="race"&&!u,r=a?Math.hypot(o.vx,o.vz):0,c=Math.abs(-o.vx*Math.sin(o.heading)+o.vz*Math.cos(o.heading));if(this.motor.frequency.setTargetAtTime(69+r*14+(o.boostTicks?44:0),s,.045),this.motorGain.gain.setTargetAtTime(a?.019+Math.min(r*.008,.11):0,s,.09),this.gritFilter.frequency.setTargetAtTime(u?560+Math.abs(Math.sin(o.fallTicks*.48))*640:360+r*52+c*80,s,.07),this.grit.gain.setTargetAtTime(u?.043+Math.abs(Math.sin(o.fallTicks*.48))*.11:a?Math.min(r*.005+c*.032,.22):0,s,.055),!!t){if(t.frame<this.lastFrame&&this.reset(),t.phase==="countdown"){const p=Math.max(1,Math.ceil((180-t.courseTime)/60));p!==this.countdown&&(this.tone(440,440,.14,.25,"square"),this.countdown=p)}else t.phase==="race"&&this.lastPhase==="countdown"&&this.tone(880,880,.3,.23,"square"),this.countdown=0;if(t.phase==="race"){const p=Math.max(0,Math.floor(t.cars[i].progress/Rt));p>this.lap&&(this.tone(430,630,.16,.13,"triangle"),this.tone(620,940,.17,.11,"triangle",.11),this.lap=p)}else t.phase==="lobby"&&(this.lap=0);this.lastPhase=t.phase,this.lastFrame=t.frame;for(const[p,[l,f]]of lh.entries()){const h=Math.max(...t.cars.map(v=>v[f]));if(h<=this.heard[p]||(this.heard[p]=h,t.frame-h>45))continue;const d=t.cars[i][f]===h?1:.48;this.play(l,nn(d,0,1),t.course)}}}tone(e,t,i,s,o,u=0){const a=this.context,r=a.currentTime+u,c=a.createOscillator(),p=a.createGain();c.type=o,c.frequency.setValueAtTime(e,r),c.frequency.exponentialRampToValueAtTime(t,r+i),p.gain.setValueAtTime(Math.max(.001,s),r),p.gain.exponentialRampToValueAtTime(.001,r+i),c.connect(p).connect(this.bus),c.start(r),c.stop(r+i)}burst(e,t,i,s=0){const o=this.context,u=o.currentTime+s,a=o.createBufferSource(),r=o.createBiquadFilter(),c=o.createGain();a.buffer=this.noise,r.type="bandpass",r.frequency.value=e,r.Q.value=.8,c.gain.setValueAtTime(i,u),c.gain.exponentialRampToValueAtTime(.001,u+t),a.connect(r).connect(c).connect(this.bus),a.start(u,Math.random()*.2,t)}play(e,t,i){const s=[1250,490,1680][i];switch(e){case"boost":this.tone(78,365,.48,.22*t,"sawtooth"),this.tone(430,780,.19,.11*t,"triangle",.1),this.burst(930,.29,.27*t);break;case"impact":this.tone(162,51,.23,.32*t,"triangle"),this.burst(s,.16,.58*t),this.tone(710,230,.14,.12*t,"square",.045),this.tone(260,430,.1,.09*t,"sine",.14);break;case"fall":this.burst(s,.17,.38*t),this.tone(175,76,.16,.2*t,"triangle"),this.burst(s*.65,.17,.21*t,.2);break;case"takeoff":this.tone(210,510,.18,.13*t,"triangle"),this.burst(1600,.12,.13*t);break;case"landing":this.tone(110,47,.19,.22*t,"triangle"),this.burst(s,.14,.32*t);break;case"recovery":this.burst(660,.13,.31*t),this.tone(150,310,.17,.27*t,"triangle"),this.tone(480,750,.16,.16*t,"square",.08);break}}dispose(){this.context.close().catch(()=>{})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const au="169",h0=0,ch=1,f0=2,Id=1,Ld=2,Ai=3,ns=0,xn=1,$n=2,$t=0,qs=1,uh=2,hh=3,fh=4,Nd=5,Yn=100,d0=101,p0=102,m0=103,g0=104,Cr=200,v0=201,_0=202,y0=203,Ql=204,ec=205,tc=206,x0=207,nc=208,b0=209,M0=210,S0=211,w0=212,E0=213,T0=214,ic=0,sc=1,rc=2,tr=3,oc=4,ac=5,lc=6,cc=7,Ud=0,A0=1,C0=2,es=0,Od=1,Fd=2,Bd=3,lu=4,P0=5,zd=6,kd=7,Vd=300,nr=301,ir=302,la=303,uc=304,Ca=306,is=1e3,Li=1001,hc=1002,Yt=1003,R0=1004,co=1005,ln=1006,Qa=1007,Ji=1008,pi=1009,Hd=1010,Gd=1011,qr=1012,cu=1013,ys=1014,Pn=1015,yn=1016,uu=1017,hu=1018,xs=1020,Wd=35902,jd=1021,Xd=1022,Un=1023,$d=1024,Yd=1025,Ks=1026,bs=1027,fu=1028,du=1029,qd=1030,pu=1031,mu=1033,Wo=33776,jo=33777,Xo=33778,$o=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,vc=37492,_c=37496,yc=37808,xc=37809,bc=37810,Mc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Cc=37817,Pc=37818,Rc=37819,Dc=37820,Ic=37821,Yo=36492,Lc=36494,Nc=36495,Kd=36283,Uc=36284,Oc=36285,Fc=36286,D0=3200,gu=3201,vu=0,I0=1,qi="",Xn="srgb",Fi="srgb-linear",_u="display-p3",Pa="display-p3-linear",ca="linear",At="srgb",ua="rec709",ha="p3",Ps=7680,dh=519,L0=512,N0=513,U0=514,Jd=515,O0=516,F0=517,B0=518,z0=519,ph=35044,mh="300 es",Ni=2e3,fa=2001;class or{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,u=s.length;o<u;o++)s[o].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],el=Math.PI/180,Bc=180/Math.PI;function eo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function k0(n,e){return(n%e+e)%e}function tl(n,e,t){return(1-t)*n+t*e}function mr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,u=this.y-e.y;return this.x=o*i-u*s+e.x,this.y=o*s+u*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,i,s,o,u,a,r,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,u,a,r,c)}set(e,t,i,s,o,u,a,r,c){const p=this.elements;return p[0]=e,p[1]=s,p[2]=a,p[3]=t,p[4]=o,p[5]=r,p[6]=i,p[7]=u,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,u=i[0],a=i[3],r=i[6],c=i[1],p=i[4],l=i[7],f=i[2],h=i[5],d=i[8],v=s[0],m=s[3],g=s[6],y=s[1],_=s[4],x=s[7],A=s[2],w=s[5],S=s[8];return o[0]=u*v+a*y+r*A,o[3]=u*m+a*_+r*w,o[6]=u*g+a*x+r*S,o[1]=c*v+p*y+l*A,o[4]=c*m+p*_+l*w,o[7]=c*g+p*x+l*S,o[2]=f*v+h*y+d*A,o[5]=f*m+h*_+d*w,o[8]=f*g+h*x+d*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],u=e[4],a=e[5],r=e[6],c=e[7],p=e[8];return t*u*p-t*a*c-i*o*p+i*a*r+s*o*c-s*u*r}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],u=e[4],a=e[5],r=e[6],c=e[7],p=e[8],l=p*u-a*c,f=a*r-p*o,h=c*o-u*r,d=t*l+i*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/d;return e[0]=l*v,e[1]=(s*c-p*i)*v,e[2]=(a*i-s*u)*v,e[3]=f*v,e[4]=(p*t-s*r)*v,e[5]=(s*o-a*t)*v,e[6]=h*v,e[7]=(i*r-c*t)*v,e[8]=(u*t-i*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,u,a){const r=Math.cos(o),c=Math.sin(o);return this.set(i*r,i*c,-i*(r*u+c*a)+u+e,-s*c,s*r,-s*(-c*u+r*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new ot;function Zd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function V0(){const n=da("canvas");return n.style.display="block",n}const gh={};function qo(n){n in gh||(gh[n]=!0,console.warn(n))}function H0(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function G0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function W0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const vh=new ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_h=new ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gr={[Fi]:{transfer:ca,primaries:ua,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Xn]:{transfer:At,primaries:ua,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Pa]:{transfer:ca,primaries:ha,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(_h),fromReference:n=>n.applyMatrix3(vh)},[_u]:{transfer:At,primaries:ha,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(_h),fromReference:n=>n.applyMatrix3(vh).convertLinearToSRGB()}},j0=new Set([Fi,Pa]),gt={enabled:!0,_workingColorSpace:Fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!j0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=gr[e].toReference,s=gr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return gr[n].primaries},getTransfer:function(n){return n===qi?ca:gr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(gr[e].luminanceCoefficients)}};function Js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function il(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class X0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=da("canvas")),Rs.width=e.width,Rs.height=e.height;const i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let u=0;u<o.length;u++)o[u]=Js(o[u]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Js(t[i]/255)*255):t[i]=Js(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $0=0;class Qd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let u=0,a=s.length;u<a;u++)s[u].isDataTexture?o.push(sl(s[u].image)):o.push(sl(s[u]))}else o=sl(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?X0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Y0=0;class un extends or{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,i=Li,s=Li,o=ln,u=Ji,a=Un,r=pi,c=un.DEFAULT_ANISOTROPY,p=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=eo(),this.name="",this.source=new Qd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=u,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=r,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Vd;un.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,u=e.elements;return this.x=u[0]*t+u[4]*i+u[8]*s+u[12]*o,this.y=u[1]*t+u[5]*i+u[9]*s+u[13]*o,this.z=u[2]*t+u[6]*i+u[10]*s+u[14]*o,this.w=u[3]*t+u[7]*i+u[11]*s+u[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const r=e.elements,c=r[0],p=r[4],l=r[8],f=r[1],h=r[5],d=r[9],v=r[2],m=r[6],g=r[10];if(Math.abs(p-f)<.01&&Math.abs(l-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(l+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,x=(h+1)/2,A=(g+1)/2,w=(p+f)/4,S=(l+v)/4,R=(d+m)/4;return _>x&&_>A?_<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(_),s=w/i,o=S/i):x>A?x<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),i=w/s,o=R/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=S/o,s=R/o),this.set(i,s,o,t),this}let y=Math.sqrt((m-d)*(m-d)+(l-v)*(l-v)+(f-p)*(f-p));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(l-v)/y,this.z=(f-p)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q0 extends or{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const u=i.count;for(let a=0;a<u;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Qd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends q0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ep extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class K0 extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class to{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,u,a){let r=i[s+0],c=i[s+1],p=i[s+2],l=i[s+3];const f=o[u+0],h=o[u+1],d=o[u+2],v=o[u+3];if(a===0){e[t+0]=r,e[t+1]=c,e[t+2]=p,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=d,e[t+3]=v;return}if(l!==v||r!==f||c!==h||p!==d){let m=1-a;const g=r*f+c*h+p*d+l*v,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const A=Math.sqrt(_),w=Math.atan2(A,g*y);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const x=a*y;if(r=r*m+f*x,c=c*m+h*x,p=p*m+d*x,l=l*m+v*x,m===1-a){const A=1/Math.sqrt(r*r+c*c+p*p+l*l);r*=A,c*=A,p*=A,l*=A}}e[t]=r,e[t+1]=c,e[t+2]=p,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,s,o,u){const a=i[s],r=i[s+1],c=i[s+2],p=i[s+3],l=o[u],f=o[u+1],h=o[u+2],d=o[u+3];return e[t]=a*d+p*l+r*h-c*f,e[t+1]=r*d+p*f+c*l-a*h,e[t+2]=c*d+p*h+a*f-r*l,e[t+3]=p*d-a*l-r*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,u=e._order,a=Math.cos,r=Math.sin,c=a(i/2),p=a(s/2),l=a(o/2),f=r(i/2),h=r(s/2),d=r(o/2);switch(u){case"XYZ":this._x=f*p*l+c*h*d,this._y=c*h*l-f*p*d,this._z=c*p*d+f*h*l,this._w=c*p*l-f*h*d;break;case"YXZ":this._x=f*p*l+c*h*d,this._y=c*h*l-f*p*d,this._z=c*p*d-f*h*l,this._w=c*p*l+f*h*d;break;case"ZXY":this._x=f*p*l-c*h*d,this._y=c*h*l+f*p*d,this._z=c*p*d+f*h*l,this._w=c*p*l-f*h*d;break;case"ZYX":this._x=f*p*l-c*h*d,this._y=c*h*l+f*p*d,this._z=c*p*d-f*h*l,this._w=c*p*l+f*h*d;break;case"YZX":this._x=f*p*l+c*h*d,this._y=c*h*l+f*p*d,this._z=c*p*d-f*h*l,this._w=c*p*l-f*h*d;break;case"XZY":this._x=f*p*l-c*h*d,this._y=c*h*l-f*p*d,this._z=c*p*d+f*h*l,this._w=c*p*l+f*h*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],u=t[1],a=t[5],r=t[9],c=t[2],p=t[6],l=t[10],f=i+a+l;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(p-r)*h,this._y=(o-c)*h,this._z=(u-s)*h}else if(i>a&&i>l){const h=2*Math.sqrt(1+i-a-l);this._w=(p-r)/h,this._x=.25*h,this._y=(s+u)/h,this._z=(o+c)/h}else if(a>l){const h=2*Math.sqrt(1+a-i-l);this._w=(o-c)/h,this._x=(s+u)/h,this._y=.25*h,this._z=(r+p)/h}else{const h=2*Math.sqrt(1+l-i-a);this._w=(u-s)/h,this._x=(o+c)/h,this._y=(r+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,u=e._w,a=t._x,r=t._y,c=t._z,p=t._w;return this._x=i*p+u*a+s*c-o*r,this._y=s*p+u*r+o*a-i*c,this._z=o*p+u*c+i*r-s*a,this._w=u*p-i*a-s*r-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,o=this._z,u=this._w;let a=u*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=u,this._x=i,this._y=s,this._z=o,this;const r=1-a*a;if(r<=Number.EPSILON){const h=1-t;return this._w=h*u+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*o+t*this._z,this.normalize(),this}const c=Math.sqrt(r),p=Math.atan2(c,a),l=Math.sin((1-t)*p)/c,f=Math.sin(t*p)/c;return this._w=u*l+this._w*f,this._x=i*l+this._x*f,this._y=s*l+this._y*f,this._z=o*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,i=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,u=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*u,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*u,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*u,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,u=e.y,a=e.z,r=e.w,c=2*(u*s-a*i),p=2*(a*t-o*s),l=2*(o*i-u*t);return this.x=t+r*c+u*l-a*p,this.y=i+r*p+a*c-o*l,this.z=s+r*l+o*p-u*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,u=t.x,a=t.y,r=t.z;return this.x=s*r-o*a,this.y=o*u-i*r,this.z=i*a-s*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rl=new K,yh=new to;class Ss{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let u=0,a=o.count;u<a;u++)e.isMesh===!0?e.getVertexPosition(u,kn):kn.fromBufferAttribute(o,u),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}const s=e.children;for(let o=0,u=s.length;o<u;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),ho.subVectors(this.max,vr),Ds.subVectors(e.a,vr),Is.subVectors(e.b,vr),Ls.subVectors(e.c,vr),ki.subVectors(Is,Ds),Vi.subVectors(Ls,Is),os.subVectors(Ds,Ls);let t=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-os.z,os.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,os.z,0,-os.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-os.y,os.x,0];return!ol(t,Ds,Is,Ls,ho)||(t=[1,0,0,0,1,0,0,0,1],!ol(t,Ds,Is,Ls,ho))?!1:(fo.crossVectors(ki,Vi),t=[fo.x,fo.y,fo.z],ol(t,Ds,Is,Ls,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xi=[new K,new K,new K,new K,new K,new K,new K,new K],kn=new K,uo=new Ss,Ds=new K,Is=new K,Ls=new K,ki=new K,Vi=new K,os=new K,vr=new K,ho=new K,fo=new K,as=new K;function ol(n,e,t,i,s){for(let o=0,u=n.length-3;o<=u;o+=3){as.fromArray(n,o);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),r=e.dot(as),c=t.dot(as),p=i.dot(as);if(Math.max(-Math.max(r,c,p),Math.min(r,c,p))>a)return!1}return!0}const J0=new Ss,_r=new K,al=new K;class ar{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):J0.setFromPoints(e).getCenter(i);let s=0;for(let o=0,u=e.length;o<u;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);const t=_r.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_r,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(al)),this.expandByPoint(_r.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new K,ll=new K,po=new K,Hi=new K,cl=new K,mo=new K,ul=new K;class tp{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ll.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(ll);const o=e.distanceTo(t)*.5,u=-this.direction.dot(po),a=Hi.dot(this.direction),r=-Hi.dot(po),c=Hi.lengthSq(),p=Math.abs(1-u*u);let l,f,h,d;if(p>0)if(l=u*r-a,f=u*a-r,d=o*p,l>=0)if(f>=-d)if(f<=d){const v=1/p;l*=v,f*=v,h=l*(l+u*f+2*a)+f*(u*l+f+2*r)+c}else f=o,l=Math.max(0,-(u*f+a)),h=-l*l+f*(f+2*r)+c;else f=-o,l=Math.max(0,-(u*f+a)),h=-l*l+f*(f+2*r)+c;else f<=-d?(l=Math.max(0,-(-u*o+a)),f=l>0?-o:Math.min(Math.max(-o,-r),o),h=-l*l+f*(f+2*r)+c):f<=d?(l=0,f=Math.min(Math.max(-o,-r),o),h=f*(f+2*r)+c):(l=Math.max(0,-(u*o+a)),f=l>0?o:Math.min(Math.max(-o,-r),o),h=-l*l+f*(f+2*r)+c);else f=u>0?-o:o,l=Math.max(0,-(u*f+a)),h=-l*l+f*(f+2*r)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(ll).addScaledVector(po,f),h}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const i=bi.dot(this.direction),s=bi.dot(bi)-i*i,o=e.radius*e.radius;if(s>o)return null;const u=Math.sqrt(o-s),a=i-u,r=i+u;return r<0?null:a<0?this.at(r,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,u,a,r;const c=1/this.direction.x,p=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),p>=0?(o=(e.min.y-f.y)*p,u=(e.max.y-f.y)*p):(o=(e.max.y-f.y)*p,u=(e.min.y-f.y)*p),i>u||o>s||((o>i||isNaN(i))&&(i=o),(u<s||isNaN(s))&&(s=u),l>=0?(a=(e.min.z-f.z)*l,r=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,r=(e.min.z-f.z)*l),i>r||a>s)||((a>i||i!==i)&&(i=a),(r<s||s!==s)&&(s=r),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,s,o){cl.subVectors(t,e),mo.subVectors(i,e),ul.crossVectors(cl,mo);let u=this.direction.dot(ul),a;if(u>0){if(s)return null;a=1}else if(u<0)a=-1,u=-u;else return null;Hi.subVectors(this.origin,e);const r=a*this.direction.dot(mo.crossVectors(Hi,mo));if(r<0)return null;const c=a*this.direction.dot(cl.cross(Hi));if(c<0||r+c>u)return null;const p=-a*Hi.dot(ul);return p<0?null:this.at(p/u,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,s,o,u,a,r,c,p,l,f,h,d,v,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,u,a,r,c,p,l,f,h,d,v,m)}set(e,t,i,s,o,u,a,r,c,p,l,f,h,d,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=o,g[5]=u,g[9]=a,g[13]=r,g[2]=c,g[6]=p,g[10]=l,g[14]=f,g[3]=h,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),o=1/Ns.setFromMatrixColumn(e,1).length(),u=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*u,t[9]=i[9]*u,t[10]=i[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,u=Math.cos(i),a=Math.sin(i),r=Math.cos(s),c=Math.sin(s),p=Math.cos(o),l=Math.sin(o);if(e.order==="XYZ"){const f=u*p,h=u*l,d=a*p,v=a*l;t[0]=r*p,t[4]=-r*l,t[8]=c,t[1]=h+d*c,t[5]=f-v*c,t[9]=-a*r,t[2]=v-f*c,t[6]=d+h*c,t[10]=u*r}else if(e.order==="YXZ"){const f=r*p,h=r*l,d=c*p,v=c*l;t[0]=f+v*a,t[4]=d*a-h,t[8]=u*c,t[1]=u*l,t[5]=u*p,t[9]=-a,t[2]=h*a-d,t[6]=v+f*a,t[10]=u*r}else if(e.order==="ZXY"){const f=r*p,h=r*l,d=c*p,v=c*l;t[0]=f-v*a,t[4]=-u*l,t[8]=d+h*a,t[1]=h+d*a,t[5]=u*p,t[9]=v-f*a,t[2]=-u*c,t[6]=a,t[10]=u*r}else if(e.order==="ZYX"){const f=u*p,h=u*l,d=a*p,v=a*l;t[0]=r*p,t[4]=d*c-h,t[8]=f*c+v,t[1]=r*l,t[5]=v*c+f,t[9]=h*c-d,t[2]=-c,t[6]=a*r,t[10]=u*r}else if(e.order==="YZX"){const f=u*r,h=u*c,d=a*r,v=a*c;t[0]=r*p,t[4]=v-f*l,t[8]=d*l+h,t[1]=l,t[5]=u*p,t[9]=-a*p,t[2]=-c*p,t[6]=h*l+d,t[10]=f-v*l}else if(e.order==="XZY"){const f=u*r,h=u*c,d=a*r,v=a*c;t[0]=r*p,t[4]=-l,t[8]=c*p,t[1]=f*l+v,t[5]=u*p,t[9]=h*l-d,t[2]=d*l-h,t[6]=a*p,t[10]=v*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,Q0)}lookAt(e,t,i){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Gi.crossVectors(i,Tn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Gi.crossVectors(i,Tn)),Gi.normalize(),go.crossVectors(Tn,Gi),s[0]=Gi.x,s[4]=go.x,s[8]=Tn.x,s[1]=Gi.y,s[5]=go.y,s[9]=Tn.y,s[2]=Gi.z,s[6]=go.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,u=i[0],a=i[4],r=i[8],c=i[12],p=i[1],l=i[5],f=i[9],h=i[13],d=i[2],v=i[6],m=i[10],g=i[14],y=i[3],_=i[7],x=i[11],A=i[15],w=s[0],S=s[4],R=s[8],T=s[12],b=s[1],M=s[5],P=s[9],U=s[13],O=s[2],C=s[6],I=s[10],B=s[14],k=s[3],X=s[7],oe=s[11],ae=s[15];return o[0]=u*w+a*b+r*O+c*k,o[4]=u*S+a*M+r*C+c*X,o[8]=u*R+a*P+r*I+c*oe,o[12]=u*T+a*U+r*B+c*ae,o[1]=p*w+l*b+f*O+h*k,o[5]=p*S+l*M+f*C+h*X,o[9]=p*R+l*P+f*I+h*oe,o[13]=p*T+l*U+f*B+h*ae,o[2]=d*w+v*b+m*O+g*k,o[6]=d*S+v*M+m*C+g*X,o[10]=d*R+v*P+m*I+g*oe,o[14]=d*T+v*U+m*B+g*ae,o[3]=y*w+_*b+x*O+A*k,o[7]=y*S+_*M+x*C+A*X,o[11]=y*R+_*P+x*I+A*oe,o[15]=y*T+_*U+x*B+A*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],u=e[1],a=e[5],r=e[9],c=e[13],p=e[2],l=e[6],f=e[10],h=e[14],d=e[3],v=e[7],m=e[11],g=e[15];return d*(+o*r*l-s*c*l-o*a*f+i*c*f+s*a*h-i*r*h)+v*(+t*r*h-t*c*f+o*u*f-s*u*h+s*c*p-o*r*p)+m*(+t*c*l-t*a*h-o*u*l+i*u*h+o*a*p-i*c*p)+g*(-s*a*p-t*r*l+t*a*f+s*u*l-i*u*f+i*r*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],u=e[4],a=e[5],r=e[6],c=e[7],p=e[8],l=e[9],f=e[10],h=e[11],d=e[12],v=e[13],m=e[14],g=e[15],y=l*m*c-v*f*c+v*r*h-a*m*h-l*r*g+a*f*g,_=d*f*c-p*m*c-d*r*h+u*m*h+p*r*g-u*f*g,x=p*v*c-d*l*c+d*a*h-u*v*h-p*a*g+u*l*g,A=d*l*r-p*v*r-d*a*f+u*v*f+p*a*m-u*l*m,w=t*y+i*_+s*x+o*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return e[0]=y*S,e[1]=(v*f*o-l*m*o-v*s*h+i*m*h+l*s*g-i*f*g)*S,e[2]=(a*m*o-v*r*o+v*s*c-i*m*c-a*s*g+i*r*g)*S,e[3]=(l*r*o-a*f*o-l*s*c+i*f*c+a*s*h-i*r*h)*S,e[4]=_*S,e[5]=(p*m*o-d*f*o+d*s*h-t*m*h-p*s*g+t*f*g)*S,e[6]=(d*r*o-u*m*o-d*s*c+t*m*c+u*s*g-t*r*g)*S,e[7]=(u*f*o-p*r*o+p*s*c-t*f*c-u*s*h+t*r*h)*S,e[8]=x*S,e[9]=(d*l*o-p*v*o-d*i*h+t*v*h+p*i*g-t*l*g)*S,e[10]=(u*v*o-d*a*o+d*i*c-t*v*c-u*i*g+t*a*g)*S,e[11]=(p*a*o-u*l*o-p*i*c+t*l*c+u*i*h-t*a*h)*S,e[12]=A*S,e[13]=(p*v*s-d*l*s+d*i*f-t*v*f-p*i*m+t*l*m)*S,e[14]=(d*a*s-u*v*s-d*i*r+t*v*r+u*i*m-t*a*m)*S,e[15]=(u*l*s-p*a*s+p*i*r-t*l*r-u*i*f+t*a*f)*S,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,u=e.x,a=e.y,r=e.z,c=o*u,p=o*a;return this.set(c*u+i,c*a-s*r,c*r+s*a,0,c*a+s*r,p*a+i,p*r-s*u,0,c*r-s*a,p*r+s*u,o*r*r+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,u){return this.set(1,i,o,0,e,1,u,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,u=t._y,a=t._z,r=t._w,c=o+o,p=u+u,l=a+a,f=o*c,h=o*p,d=o*l,v=u*p,m=u*l,g=a*l,y=r*c,_=r*p,x=r*l,A=i.x,w=i.y,S=i.z;return s[0]=(1-(v+g))*A,s[1]=(h+x)*A,s[2]=(d-_)*A,s[3]=0,s[4]=(h-x)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(d+_)*S,s[9]=(m-y)*S,s[10]=(1-(f+v))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let o=Ns.set(s[0],s[1],s[2]).length();const u=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);const c=1/o,p=1/u,l=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=p,Vn.elements[5]*=p,Vn.elements[6]*=p,Vn.elements[8]*=l,Vn.elements[9]*=l,Vn.elements[10]*=l,t.setFromRotationMatrix(Vn),i.x=o,i.y=u,i.z=a,this}makePerspective(e,t,i,s,o,u,a=Ni){const r=this.elements,c=2*o/(t-e),p=2*o/(i-s),l=(t+e)/(t-e),f=(i+s)/(i-s);let h,d;if(a===Ni)h=-(u+o)/(u-o),d=-2*u*o/(u-o);else if(a===fa)h=-u/(u-o),d=-u*o/(u-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return r[0]=c,r[4]=0,r[8]=l,r[12]=0,r[1]=0,r[5]=p,r[9]=f,r[13]=0,r[2]=0,r[6]=0,r[10]=h,r[14]=d,r[3]=0,r[7]=0,r[11]=-1,r[15]=0,this}makeOrthographic(e,t,i,s,o,u,a=Ni){const r=this.elements,c=1/(t-e),p=1/(i-s),l=1/(u-o),f=(t+e)*c,h=(i+s)*p;let d,v;if(a===Ni)d=(u+o)*l,v=-2*l;else if(a===fa)d=o*l,v=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return r[0]=2*c,r[4]=0,r[8]=0,r[12]=-f,r[1]=0,r[5]=2*p,r[9]=0,r[13]=-h,r[2]=0,r[6]=0,r[10]=v,r[14]=-d,r[3]=0,r[7]=0,r[11]=0,r[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ns=new K,Vn=new ht,Z0=new K(0,0,0),Q0=new K(1,1,1),Gi=new K,go=new K,Tn=new K,xh=new ht,bh=new to;class mi{constructor(e=0,t=0,i=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],u=s[4],a=s[8],r=s[1],c=s[5],p=s[9],l=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-u,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(r,c)):(this._y=Math.atan2(-l,o),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,h),this._z=Math.atan2(-u,c)):(this._y=0,this._z=Math.atan2(r,o));break;case"ZYX":this._y=Math.asin(-kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(r,o)):(this._x=0,this._z=Math.atan2(-u,c));break;case"YZX":this._z=Math.asin(kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-l,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-p,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class np{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ev=0;const Mh=new K,Us=new to,Mi=new ht,vo=new K,yr=new K,tv=new K,nv=new to,Sh=new K(1,0,0),wh=new K(0,1,0),Eh=new K(0,0,1),Th={type:"added"},iv={type:"removed"},Os={type:"childadded",child:null},hl={type:"childremoved",child:null};class Ht extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new K,t=new mi,i=new to,s=new K(1,1,1);function o(){i.setFromEuler(t,!1)}function u(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ot}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vo.copy(e):vo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(yr,vo,this.up):Mi.lookAt(vo,yr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Mi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Th),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iv),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Th),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const u=this.children[i].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,u=s.length;o<u;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,tv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,u=s.length;o<u;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,r){return a[r.uuid]===void 0&&(a[r.uuid]=r.toJSON(e)),r.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const r=a.shapes;if(Array.isArray(r))for(let c=0,p=r.length;c<p;c++){const l=r[c];o(e.shapes,l)}else o(e.shapes,r)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let r=0,c=this.material.length;r<c;r++)a.push(o(e.materials,this.material[r]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const r=this.animations[a];s.animations.push(o(e.animations,r))}}if(t){const a=u(e.geometries),r=u(e.materials),c=u(e.textures),p=u(e.images),l=u(e.shapes),f=u(e.skeletons),h=u(e.animations),d=u(e.nodes);a.length>0&&(i.geometries=a),r.length>0&&(i.materials=r),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),d.length>0&&(i.nodes=d)}return i.object=s,i;function u(a){const r=[];for(const c in a){const p=a[c];delete p.metadata,r.push(p)}return r}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ht.DEFAULT_UP=new K(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new K,Si=new K,fl=new K,wi=new K,Fs=new K,Bs=new K,Ah=new K,dl=new K,pl=new K,ml=new K,gl=new xt,vl=new xt,_l=new xt;class qn{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Hn.subVectors(s,t),Si.subVectors(i,t),fl.subVectors(e,t);const u=Hn.dot(Hn),a=Hn.dot(Si),r=Hn.dot(fl),c=Si.dot(Si),p=Si.dot(fl),l=u*c-a*a;if(l===0)return o.set(0,0,0),null;const f=1/l,h=(c*r-a*p)*f,d=(u*p-a*r)*f;return o.set(1-h-d,d,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,o,u,a,r){return this.getBarycoord(e,t,i,s,wi)===null?(r.x=0,r.y=0,"z"in r&&(r.z=0),"w"in r&&(r.w=0),null):(r.setScalar(0),r.addScaledVector(o,wi.x),r.addScaledVector(u,wi.y),r.addScaledVector(a,wi.z),r)}static getInterpolatedAttribute(e,t,i,s,o,u){return gl.setScalar(0),vl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,i),_l.fromBufferAttribute(e,s),u.setScalar(0),u.addScaledVector(gl,o.x),u.addScaledVector(vl,o.y),u.addScaledVector(_l,o.z),u}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),Si.subVectors(e,t),Hn.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Hn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let u,a;Fs.subVectors(s,i),Bs.subVectors(o,i),dl.subVectors(e,i);const r=Fs.dot(dl),c=Bs.dot(dl);if(r<=0&&c<=0)return t.copy(i);pl.subVectors(e,s);const p=Fs.dot(pl),l=Bs.dot(pl);if(p>=0&&l<=p)return t.copy(s);const f=r*l-p*c;if(f<=0&&r>=0&&p<=0)return u=r/(r-p),t.copy(i).addScaledVector(Fs,u);ml.subVectors(e,o);const h=Fs.dot(ml),d=Bs.dot(ml);if(d>=0&&h<=d)return t.copy(o);const v=h*c-r*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Bs,a);const m=p*d-h*l;if(m<=0&&l-p>=0&&h-d>=0)return Ah.subVectors(o,s),a=(l-p)/(l-p+(h-d)),t.copy(s).addScaledVector(Ah,a);const g=1/(m+v+f);return u=v*g,a=f*g,t.copy(i).addScaledVector(Fs,u).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function yl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=k0(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,u=2*i-o;this.r=yl(u,o,e+1/3),this.g=yl(u,o,e),this.b=yl(u,o,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Xn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const u=s[1],a=s[2];switch(u){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],u=o.length;if(u===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){const i=ip[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=il(e.r),this.g=il(e.g),this.b=il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return gt.fromWorkingColorSpace(en.copy(this),e),Math.round(kt(en.r*255,0,255))*65536+Math.round(kt(en.g*255,0,255))*256+Math.round(kt(en.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(en.copy(this),t);const i=en.r,s=en.g,o=en.b,u=Math.max(i,s,o),a=Math.min(i,s,o);let r,c;const p=(a+u)/2;if(a===u)r=0,c=0;else{const l=u-a;switch(c=p<=.5?l/(u+a):l/(2-u-a),u){case i:r=(s-o)/l+(s<o?6:0);break;case s:r=(o-i)/l+2;break;case o:r=(i-s)/l+4;break}r/=6}return e.h=r,e.s=c,e.l=p,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Xn){gt.fromWorkingColorSpace(en.copy(this),e);const t=en.r,i=en.g,s=en.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(_o);const i=tl(Wi.h,_o.h,t),s=tl(Wi.s,_o.s,t),o=tl(Wi.l,_o.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new it;it.NAMES=ip;let sv=0;class ws extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=qs,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=ec,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ql&&(i.blendSrc=this.blendSrc),this.blendDst!==ec&&(i.blendDst=this.blendDst),this.blendEquation!==Yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const u=[];for(const a in o){const r=o[a];delete r.metadata,u.push(r)}return u}if(t){const o=s(e.textures),u=s(e.images);o.length>0&&(i.textures=o),u.length>0&&(i.images=u)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lr extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ii=rv();function rv(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let r=0;r<256;++r){const c=r-127;c<-27?(i[r]=0,i[r|256]=32768,s[r]=24,s[r|256]=24):c<-14?(i[r]=1024>>-c-14,i[r|256]=1024>>-c-14|32768,s[r]=-c-1,s[r|256]=-c-1):c<=15?(i[r]=c+15<<10,i[r|256]=c+15<<10|32768,s[r]=13,s[r|256]=13):c<128?(i[r]=31744,i[r|256]=64512,s[r]=24,s[r|256]=24):(i[r]=31744,i[r|256]=64512,s[r]=13,s[r|256]=13)}const o=new Uint32Array(2048),u=new Uint32Array(64),a=new Uint32Array(64);for(let r=1;r<1024;++r){let c=r<<13,p=0;for(;(c&8388608)===0;)c<<=1,p-=8388608;c&=-8388609,p+=947912704,o[r]=c|p}for(let r=1024;r<2048;++r)o[r]=939524096+(r-1024<<13);for(let r=1;r<31;++r)u[r]=r<<23;u[31]=1199570944,u[32]=2147483648;for(let r=33;r<63;++r)u[r]=2147483648+(r-32<<23);u[63]=3347054592;for(let r=1;r<64;++r)r!==32&&(a[r]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:o,exponentTable:u,offsetTable:a}}function ov(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=kt(n,-65504,65504),Ii.floatView[0]=n;const e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function av(n){const e=n>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(n&1023)]+Ii.exponentTable[e],Ii.floatView[0]}const yo={toHalfFloat:ov,fromHalfFloat:av},Ft=new K,xo=new Be;class Fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ph,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array),s=bn(s,this.array),o=bn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}}class sp extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class rp extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let lv=0;const In=new ht,xl=new Ht,zs=new K,An=new Ss,xr=new Ss,Xt=new K;class zt extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?rp:sp)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ot().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];An.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let o=0,u=t.length;o<u;o++){const a=t[o];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(An.min,xr.min),An.expandByPoint(Xt),Xt.addVectors(An.max,xr.max),An.expandByPoint(Xt)):(An.expandByPoint(xr.min),An.expandByPoint(xr.max))}An.getCenter(i);let s=0;for(let o=0,u=e.count;o<u;o++)Xt.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let o=0,u=t.length;o<u;o++){const a=t[o],r=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Xt.fromBufferAttribute(a,c),r&&(zs.fromBufferAttribute(e,c),Xt.add(zs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const u=this.getAttribute("tangent"),a=[],r=[];for(let R=0;R<i.count;R++)a[R]=new K,r[R]=new K;const c=new K,p=new K,l=new K,f=new Be,h=new Be,d=new Be,v=new K,m=new K;function g(R,T,b){c.fromBufferAttribute(i,R),p.fromBufferAttribute(i,T),l.fromBufferAttribute(i,b),f.fromBufferAttribute(o,R),h.fromBufferAttribute(o,T),d.fromBufferAttribute(o,b),p.sub(c),l.sub(c),h.sub(f),d.sub(f);const M=1/(h.x*d.y-d.x*h.y);isFinite(M)&&(v.copy(p).multiplyScalar(d.y).addScaledVector(l,-h.y).multiplyScalar(M),m.copy(l).multiplyScalar(h.x).addScaledVector(p,-d.x).multiplyScalar(M),a[R].add(v),a[T].add(v),a[b].add(v),r[R].add(m),r[T].add(m),r[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,T=y.length;R<T;++R){const b=y[R],M=b.start,P=b.count;for(let U=M,O=M+P;U<O;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new K,x=new K,A=new K,w=new K;function S(R){A.fromBufferAttribute(s,R),w.copy(A);const T=a[R];_.copy(T),_.sub(A.multiplyScalar(A.dot(T))).normalize(),x.crossVectors(w,T);const M=x.dot(r[R])<0?-1:1;u.setXYZW(R,_.x,_.y,_.z,M)}for(let R=0,T=y.length;R<T;++R){const b=y[R],M=b.start,P=b.count;for(let U=M,O=M+P;U<O;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const s=new K,o=new K,u=new K,a=new K,r=new K,c=new K,p=new K,l=new K;if(e)for(let f=0,h=e.count;f<h;f+=3){const d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),o.fromBufferAttribute(t,v),u.fromBufferAttribute(t,m),p.subVectors(u,o),l.subVectors(s,o),p.cross(l),a.fromBufferAttribute(i,d),r.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(p),r.add(p),c.add(p),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(v,r.x,r.y,r.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),u.fromBufferAttribute(t,f+2),p.subVectors(u,o),l.subVectors(s,o),p.cross(l),i.setXYZ(f+0,p.x,p.y,p.z),i.setXYZ(f+1,p.x,p.y,p.z),i.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,r){const c=a.array,p=a.itemSize,l=a.normalized,f=new c.constructor(r.length*p);let h=0,d=0;for(let v=0,m=r.length;v<m;v++){a.isInterleavedBufferAttribute?h=r[v]*a.data.stride+a.offset:h=r[v]*p;for(let g=0;g<p;g++)f[d++]=c[h++]}return new Fn(f,p,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,i=this.index.array,s=this.attributes;for(const a in s){const r=s[a],c=e(r,i);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const r=[],c=o[a];for(let p=0,l=c.length;p<l;p++){const f=c[p],h=e(f,i);r.push(h)}t.morphAttributes[a]=r}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let a=0,r=u.length;a<r;a++){const c=u[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const r=this.parameters;for(const c in r)r[c]!==void 0&&(e[c]=r[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const r in i){const c=i[r];e.data.attributes[r]=c.toJSON(e.data)}const s={};let o=!1;for(const r in this.morphAttributes){const c=this.morphAttributes[r],p=[];for(let l=0,f=c.length;l<f;l++){const h=c[l];p.push(h.toJSON(e.data))}p.length>0&&(s[r]=p,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(t))}const o=e.morphAttributes;for(const c in o){const p=[],l=o[c];for(let f=0,h=l.length;f<h;f++)p.push(l[f].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let c=0,p=u.length;c<p;c++){const l=u[c];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const r=e.boundingSphere;return r!==null&&(this.boundingSphere=r.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ch=new ht,ls=new tp,bo=new ar,Ph=new K,Mo=new K,So=new K,wo=new K,bl=new K,Eo=new K,Rh=new K,To=new K;class pt extends Ht{constructor(e=new zt,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=s.length;o<u;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,u=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Eo.set(0,0,0);for(let r=0,c=o.length;r<c;r++){const p=a[r],l=o[r];p!==0&&(bl.fromBufferAttribute(l,e),u?Eo.addScaledVector(bl,p):Eo.addScaledVector(bl.sub(t),p))}t.add(Eo)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(o),ls.copy(e.ray).recast(e.near),!(bo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(bo,Ph)===null||ls.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ch.copy(o).invert(),ls.copy(e.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s;const o=this.geometry,u=this.material,a=o.index,r=o.attributes.position,c=o.attributes.uv,p=o.attributes.uv1,l=o.attributes.normal,f=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(u))for(let d=0,v=f.length;d<v;d++){const m=f[d],g=u[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,A=_;x<A;x+=3){const w=a.getX(x),S=a.getX(x+1),R=a.getX(x+2);s=Ao(this,g,e,i,c,p,l,w,S,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const d=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=d,g=v;m<g;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=Ao(this,u,e,i,c,p,l,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(r!==void 0)if(Array.isArray(u))for(let d=0,v=f.length;d<v;d++){const m=f[d],g=u[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(r.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,A=_;x<A;x+=3){const w=x,S=x+1,R=x+2;s=Ao(this,g,e,i,c,p,l,w,S,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const d=Math.max(0,h.start),v=Math.min(r.count,h.start+h.count);for(let m=d,g=v;m<g;m+=3){const y=m,_=m+1,x=m+2;s=Ao(this,u,e,i,c,p,l,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function cv(n,e,t,i,s,o,u,a){let r;if(e.side===xn?r=i.intersectTriangle(u,o,s,!0,a):r=i.intersectTriangle(s,o,u,e.side===ns,a),r===null)return null;To.copy(a),To.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:n}}function Ao(n,e,t,i,s,o,u,a,r,c){n.getVertexPosition(a,Mo),n.getVertexPosition(r,So),n.getVertexPosition(c,wo);const p=cv(n,e,t,i,Mo,So,wo,Rh);if(p){const l=new K;qn.getBarycoord(Rh,Mo,So,wo,l),s&&(p.uv=qn.getInterpolatedAttribute(s,a,r,c,l,new Be)),o&&(p.uv1=qn.getInterpolatedAttribute(o,a,r,c,l,new Be)),u&&(p.normal=qn.getInterpolatedAttribute(u,a,r,c,l,new K),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const f={a,b:r,c,normal:new K,materialIndex:0};qn.getNormal(Mo,So,wo,f.normal),p.face=f,p.barycoord=l}return p}class Ot extends zt{constructor(e=1,t=1,i=1,s=1,o=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:u};const a=this;s=Math.floor(s),o=Math.floor(o),u=Math.floor(u);const r=[],c=[],p=[],l=[];let f=0,h=0;d("z","y","x",-1,-1,i,t,e,u,o,0),d("z","y","x",1,-1,i,t,-e,u,o,1),d("x","z","y",1,1,e,i,t,s,u,2),d("x","z","y",1,-1,e,i,-t,s,u,3),d("x","y","z",1,-1,e,t,i,s,o,4),d("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(r),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(p,3)),this.setAttribute("uv",new lt(l,2));function d(v,m,g,y,_,x,A,w,S,R,T){const b=x/S,M=A/R,P=x/2,U=A/2,O=w/2,C=S+1,I=R+1;let B=0,k=0;const X=new K;for(let oe=0;oe<I;oe++){const ae=oe*M-U;for(let ee=0;ee<C;ee++){const he=ee*b-P;X[v]=he*y,X[m]=ae*_,X[g]=O,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=w>0?1:-1,p.push(X.x,X.y,X.z),l.push(ee/S),l.push(1-oe/R),B+=1}}for(let oe=0;oe<R;oe++)for(let ae=0;ae<S;ae++){const ee=f+ae+C*oe,he=f+ae+C*(oe+1),ne=f+(ae+1)+C*(oe+1),ce=f+(ae+1)+C*oe;r.push(ee,he,ce),r.push(he,ne,ce),k+=6}a.addGroup(h,k,T),h+=k,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function mn(n){const e={};for(let t=0;t<n.length;t++){const i=sr(n[t]);for(const s in i)e[s]=i[s]}return e}function uv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function op(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const li={clone:sr,merge:mn};var hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=uv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const u=this.uniforms[s].value;u&&u.isTexture?t.uniforms[s]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[s]={type:"m4",value:u.toArray()}:t.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ap extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new K,Dh=new Be,Ih=new Be;class Sn extends ap{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bc*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Ih),t.subVectors(Ih,Dh)}setViewOffset(e,t,i,s,o,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(el*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const u=this.view;if(this.view!==null&&this.view.enabled){const r=u.fullWidth,c=u.fullHeight;o+=u.offsetX*s/r,t-=u.offsetY*i/c,s*=u.width/r,i*=u.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ks=-90,Vs=1;class dv extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ks,Vs,e,t);s.layers=this.layers,this.add(s);const o=new Sn(ks,Vs,e,t);o.layers=this.layers,this.add(o);const u=new Sn(ks,Vs,e,t);u.layers=this.layers,this.add(u);const a=new Sn(ks,Vs,e,t);a.layers=this.layers,this.add(a);const r=new Sn(ks,Vs,e,t);r.layers=this.layers,this.add(r);const c=new Sn(ks,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,u,a,r]=t;for(const c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),r.up.set(0,1,0),r.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),r.up.set(0,-1,0),r.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,u,a,r,c,p]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,u),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,r),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(l,f,h),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}}class lp extends un{constructor(e,t,i,s,o,u,a,r,c,p){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,i,s,o,u,a,r,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pv extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new lp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),o=new Vt({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:$t});o.uniforms.tEquirect.value=t;const u=new pt(s,o),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=ln),new dv(1,10,this).update(e,u),t.minFilter=a,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,i,s){const o=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,i,s);e.setRenderTarget(o)}}const Ml=new K,mv=new K,gv=new ot;class Yi{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ml.subVectors(i,t).cross(mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gv.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new ar,Co=new K;class yu{constructor(e=new Yi,t=new Yi,i=new Yi,s=new Yi,o=new Yi,u=new Yi){this.planes=[e,t,i,s,o,u]}set(e,t,i,s,o,u){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(u),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){const i=this.planes,s=e.elements,o=s[0],u=s[1],a=s[2],r=s[3],c=s[4],p=s[5],l=s[6],f=s[7],h=s[8],d=s[9],v=s[10],m=s[11],g=s[12],y=s[13],_=s[14],x=s[15];if(i[0].setComponents(r-o,f-c,m-h,x-g).normalize(),i[1].setComponents(r+o,f+c,m+h,x+g).normalize(),i[2].setComponents(r+u,f+p,m+d,x+y).normalize(),i[3].setComponents(r-u,f-p,m-d,x-y).normalize(),i[4].setComponents(r-a,f-l,m-v,x-_).normalize(),t===Ni)i[5].setComponents(r+a,f+l,m+v,x+_).normalize();else if(t===fa)i[5].setComponents(a,l,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cp(){let n=null,e=!1,t=null,i=null;function s(o,u){t(o,u),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function vv(n){const e=new WeakMap;function t(a,r){const c=a.array,p=a.usage,l=c.byteLength,f=n.createBuffer();n.bindBuffer(r,f),n.bufferData(r,c,p),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:l}}function i(a,r,c){const p=r.array,l=r.updateRanges;if(n.bindBuffer(c,a),l.length===0)n.bufferSubData(c,0,p);else{l.sort((h,d)=>h.start-d.start);let f=0;for(let h=1;h<l.length;h++){const d=l[f],v=l[h];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++f,l[f]=v)}l.length=f+1;for(let h=0,d=l.length;h<d;h++){const v=l[h];n.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}r.clearUpdateRanges()}r.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const r=e.get(a);r&&(n.deleteBuffer(r.buffer),e.delete(a))}function u(a,r){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=e.get(a);(!p||p.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,r));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,r),c.version=a.version}}return{get:s,remove:o,update:u}}class no extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,u=t/2,a=Math.floor(i),r=Math.floor(s),c=a+1,p=r+1,l=e/a,f=t/r,h=[],d=[],v=[],m=[];for(let g=0;g<p;g++){const y=g*f-u;for(let _=0;_<c;_++){const x=_*l-o;d.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-g/r)}}for(let g=0;g<r;g++)for(let y=0;y<a;y++){const _=y+c*g,x=y+c*(g+1),A=y+1+c*(g+1),w=y+1+c*g;h.push(_,x,w),h.push(x,A,w)}this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.width,e.height,e.widthSegments,e.heightSegments)}}var _v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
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
#endif`,xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wv=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tv=`#ifdef USE_BATCHING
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
#endif`,Av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Iv=`#ifdef USE_BUMPMAP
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
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vv=`#define PI 3.141592653589793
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
} // validated`,Hv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",qv=`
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
}`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`struct PhysicalMaterial {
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
}`,v_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`#define DISTANCE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Dy=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Gy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:_v,alphahash_pars_fragment:yv,alphamap_fragment:xv,alphamap_pars_fragment:bv,alphatest_fragment:Mv,alphatest_pars_fragment:Sv,aomap_fragment:wv,aomap_pars_fragment:Ev,batching_pars_vertex:Tv,batching_vertex:Av,begin_vertex:Cv,beginnormal_vertex:Pv,bsdfs:Rv,iridescence_fragment:Dv,bumpmap_pars_fragment:Iv,clipping_planes_fragment:Lv,clipping_planes_pars_fragment:Nv,clipping_planes_pars_vertex:Uv,clipping_planes_vertex:Ov,color_fragment:Fv,color_pars_fragment:Bv,color_pars_vertex:zv,color_vertex:kv,common:Vv,cube_uv_reflection_fragment:Hv,defaultnormal_vertex:Gv,displacementmap_pars_vertex:Wv,displacementmap_vertex:jv,emissivemap_fragment:Xv,emissivemap_pars_fragment:$v,colorspace_fragment:Yv,colorspace_pars_fragment:qv,envmap_fragment:Kv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:Zv,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:u_,envmap_vertex:e_,fog_vertex:t_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:h_,lights_toon_pars_fragment:f_,lights_phong_fragment:d_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:v_,lights_fragment_maps:__,lights_fragment_end:y_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:S_,map_fragment:w_,map_pars_fragment:E_,map_particle_fragment:T_,map_particle_pars_fragment:A_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:P_,morphinstance_vertex:R_,morphcolor_vertex:D_,morphnormal_vertex:I_,morphtarget_pars_vertex:L_,morphtarget_vertex:N_,normal_fragment_begin:U_,normal_fragment_maps:O_,normal_pars_fragment:F_,normal_pars_vertex:B_,normal_vertex:z_,normalmap_pars_fragment:k_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:G_,iridescence_pars_fragment:W_,opaque_fragment:j_,packing:X_,premultiplied_alpha_fragment:$_,project_vertex:Y_,dithering_fragment:q_,dithering_pars_fragment:K_,roughnessmap_fragment:J_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:uy,transmission_fragment:hy,transmission_pars_fragment:fy,uv_pars_fragment:dy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:vy,background_frag:_y,backgroundCube_vert:yy,backgroundCube_frag:xy,cube_vert:by,cube_frag:My,depth_vert:Sy,depth_frag:wy,distanceRGBA_vert:Ey,distanceRGBA_frag:Ty,equirect_vert:Ay,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Ry,meshbasic_vert:Dy,meshbasic_frag:Iy,meshlambert_vert:Ly,meshlambert_frag:Ny,meshmatcap_vert:Uy,meshmatcap_frag:Oy,meshnormal_vert:Fy,meshnormal_frag:By,meshphong_vert:zy,meshphong_frag:ky,meshphysical_vert:Vy,meshphysical_frag:Hy,meshtoon_vert:Gy,meshtoon_frag:Wy,points_vert:jy,points_frag:Xy,shadow_vert:$y,shadow_frag:Yy,sprite_vert:qy,sprite_frag:Ky},Oe={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},oi={basic:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new it(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new it(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:mn([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:mn([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:mn([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:mn([Oe.lights,Oe.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};oi.physical={uniforms:mn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Po={r:0,b:0,g:0},us=new mi,Jy=new ht;function Zy(n,e,t,i,s,o,u){const a=new it(0);let r=o===!0?0:1,c,p,l=null,f=0,h=null;function d(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const x=d(y);x===null?g(a,r):x&&x.isColor&&(g(x,1),_=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,u):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){const x=d(_);x&&(x.isCubeTexture||x.mapping===Ca)?(p===void 0&&(p=new pt(new Ot(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:sr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(A,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),p.material.uniforms.envMap.value=x,p.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(us)),p.material.toneMapped=gt.getTransfer(x.colorSpace)!==At,(l!==x||f!==x.version||h!==n.toneMapping)&&(p.material.needsUpdate=!0,l=x,f=x.version,h=n.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pt(new no(2,2),new Vt({name:"BackgroundMaterial",uniforms:sr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(Po,op(n)),i.buffers.color.setClear(Po.r,Po.g,Po.b,_,u)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),r=_,g(a,r)},getClearAlpha:function(){return r},setClearAlpha:function(y){r=y,g(a,r)},render:v,addToRenderList:m}}function Qy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let o=s,u=!1;function a(b,M,P,U,O){let C=!1;const I=l(U,P,M);o!==I&&(o=I,c(o.object)),C=h(b,U,P,O),C&&d(b,U,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(C||u)&&(u=!1,x(b,M,P,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function r(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function p(b){return n.deleteVertexArray(b)}function l(b,M,P){const U=P.wireframe===!0;let O=i[b.id];O===void 0&&(O={},i[b.id]=O);let C=O[M.id];C===void 0&&(C={},O[M.id]=C);let I=C[U];return I===void 0&&(I=f(r()),C[U]=I),I}function f(b){const M=[],P=[],U=[];for(let O=0;O<t;O++)M[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:P,attributeDivisors:U,object:b,attributes:{},index:null}}function h(b,M,P,U){const O=o.attributes,C=M.attributes;let I=0;const B=P.getAttributes();for(const k in B)if(B[k].location>=0){const oe=O[k];let ae=C[k];if(ae===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),oe===void 0||oe.attribute!==ae||ae&&oe.data!==ae.data)return!0;I++}return o.attributesNum!==I||o.index!==U}function d(b,M,P,U){const O={},C=M.attributes;let I=0;const B=P.getAttributes();for(const k in B)if(B[k].location>=0){let oe=C[k];oe===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));const ae={};ae.attribute=oe,oe&&oe.data&&(ae.data=oe.data),O[k]=ae,I++}o.attributes=O,o.attributesNum=I,o.index=U}function v(){const b=o.newAttributes;for(let M=0,P=b.length;M<P;M++)b[M]=0}function m(b){g(b,0)}function g(b,M){const P=o.newAttributes,U=o.enabledAttributes,O=o.attributeDivisors;P[b]=1,U[b]===0&&(n.enableVertexAttribArray(b),U[b]=1),O[b]!==M&&(n.vertexAttribDivisor(b,M),O[b]=M)}function y(){const b=o.newAttributes,M=o.enabledAttributes;for(let P=0,U=M.length;P<U;P++)M[P]!==b[P]&&(n.disableVertexAttribArray(P),M[P]=0)}function _(b,M,P,U,O,C,I){I===!0?n.vertexAttribIPointer(b,M,P,O,C):n.vertexAttribPointer(b,M,P,U,O,C)}function x(b,M,P,U){v();const O=U.attributes,C=P.getAttributes(),I=M.defaultAttributeValues;for(const B in C){const k=C[B];if(k.location>=0){let X=O[B];if(X===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){const oe=X.normalized,ae=X.itemSize,ee=e.get(X);if(ee===void 0)continue;const he=ee.buffer,ne=ee.type,ce=ee.bytesPerElement,z=ne===n.INT||ne===n.UNSIGNED_INT||X.gpuType===cu;if(X.isInterleavedBufferAttribute){const j=X.data,se=j.stride,ue=X.offset;if(j.isInstancedInterleavedBuffer){for(let _e=0;_e<k.locationSize;_e++)g(k.location+_e,j.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<k.locationSize;_e++)m(k.location+_e);n.bindBuffer(n.ARRAY_BUFFER,he);for(let _e=0;_e<k.locationSize;_e++)_(k.location+_e,ae/k.locationSize,ne,oe,se*ce,(ue+ae/k.locationSize*_e)*ce,z)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<k.locationSize;j++)g(k.location+j,X.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<k.locationSize;j++)m(k.location+j);n.bindBuffer(n.ARRAY_BUFFER,he);for(let j=0;j<k.locationSize;j++)_(k.location+j,ae/k.locationSize,ne,oe,ae*ce,ae/k.locationSize*j*ce,z)}}else if(I!==void 0){const oe=I[B];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(k.location,oe);break;case 3:n.vertexAttrib3fv(k.location,oe);break;case 4:n.vertexAttrib4fv(k.location,oe);break;default:n.vertexAttrib1fv(k.location,oe)}}}}y()}function A(){R();for(const b in i){const M=i[b];for(const P in M){const U=M[P];for(const O in U)p(U[O].object),delete U[O];delete M[P]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const M=i[b.id];for(const P in M){const U=M[P];for(const O in U)p(U[O].object),delete U[O];delete M[P]}delete i[b.id]}function S(b){for(const M in i){const P=i[M];if(P[b.id]===void 0)continue;const U=P[b.id];for(const O in U)p(U[O].object),delete U[O];delete P[b.id]}}function R(){T(),u=!0,o!==s&&(o=s,c(o.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ex(n,e,t){let i;function s(c){i=c}function o(c,p){n.drawArrays(i,c,p),t.update(p,i,1)}function u(c,p,l){l!==0&&(n.drawArraysInstanced(i,c,p,l),t.update(p,i,l))}function a(c,p,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,l);let h=0;for(let d=0;d<l;d++)h+=p[d];t.update(h,i,1)}function r(c,p,l,f){if(l===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c.length;d++)u(c[d],p[d],f[d]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,p,0,f,0,l);let d=0;for(let v=0;v<l;v++)d+=p[v];for(let v=0;v<f.length;v++)t.update(d,i,f[v])}}this.setMode=s,this.render=o,this.renderInstances=u,this.renderMultiDraw=a,this.renderMultiDrawInstances=r}function tx(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(S){return!(S!==Un&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const R=S===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Pn&&!R)}function r(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const p=r(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=d>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:r,textureFormatReadable:u,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function nx(n){const e=this;let t=null,i=0,s=!1,o=!1;const u=new Yi,a=new ot,r={value:null,needsUpdate:!1};this.uniform=r,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const h=l.length!==0||f||i!==0||s;return s=f,i=l.length,h},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(l,f){t=p(l,f,0)},this.setState=function(l,f,h){const d=l.clippingPlanes,v=l.clipIntersection,m=l.clipShadows,g=n.get(l);if(!s||d===null||d.length===0||o&&!m)o?p(null):c();else{const y=o?0:i,_=y*4;let x=g.clippingState||null;r.value=x,x=p(d,f,_,h);for(let A=0;A!==_;++A)x[A]=t[A];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){r.value!==t&&(r.value=t,r.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(l,f,h,d){const v=l!==null?l.length:0;let m=null;if(v!==0){if(m=r.value,d!==!0||m===null){const g=h+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,x=h;_!==v;++_,x+=4)u.copy(l[_]).applyMatrix4(y,a),u.normal.toArray(m,x),m[x+3]=u.constant}r.value=m,r.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ix(n){let e=new WeakMap;function t(u,a){return a===la?u.mapping=nr:a===uc&&(u.mapping=ir),u}function i(u){if(u&&u.isTexture){const a=u.mapping;if(a===la||a===uc)if(e.has(u)){const r=e.get(u).texture;return t(r,u.mapping)}else{const r=u.image;if(r&&r.height>0){const c=new pv(r.height);return c.fromEquirectangularTexture(n,u),e.set(u,c),u.addEventListener("dispose",s),t(c.texture,u.mapping)}else return null}}return u}function s(u){const a=u.target;a.removeEventListener("dispose",s);const r=e.get(a);r!==void 0&&(e.delete(a),r.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class xu extends ap{constructor(e=-1,t=1,i=1,s=-1,o=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,u=i+e,a=s+t,r=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,u=o+c*this.view.width,a-=p*this.view.offsetY,r=a-p*this.view.height}this.projectionMatrix.makeOrthographic(o,u,a,r,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const $s=4,Lh=[.125,.215,.35,.446,.526,.582],ps=20,Sl=new xu,Nh=new it;let wl=null,El=0,Tl=0,Al=!1;const ds=(1+Math.sqrt(5))/2,Hs=1/ds,Uh=[new K(-ds,Hs,0),new K(ds,Hs,0),new K(-Hs,0,ds),new K(Hs,0,ds),new K(0,ds,-Hs),new K(0,ds,Hs),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)];class zc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wl,El,Tl),this._renderer.xr.enabled=Al,e.scissorTest=!1,Ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:yn,format:Un,colorSpace:Fi,depthBuffer:!1},s=Oh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(o)),this._blurMaterial=rx(o,e,t)}return s}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Sl)}_sceneToCubeUV(e,t,i,s){const a=new Sn(90,1,t,i),r=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,l=p.autoClear,f=p.toneMapping;p.getClearColor(Nh),p.toneMapping=es,p.autoClear=!1;const h=new lr({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),d=new pt(new Ot,h);let v=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,v=!0):(h.color.copy(Nh),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(a.up.set(0,r[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,r[g]),a.lookAt(0,c[g],0)):(a.up.set(0,r[g],0),a.lookAt(0,0,c[g]));const _=this._cubeSize;Ro(s,y*_,g>2?_:0,_,_),p.setRenderTarget(s),v&&p.render(d,a),p.render(e,a)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=f,p.autoClear=l,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());const o=s?this._cubemapMaterial:this._equirectMaterial,u=new pt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const r=this._cubeSize;Ro(t,0,0,3*r,2*r),i.setRenderTarget(t),i.render(u,Sl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const u=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Uh[(s-o-1)%Uh.length];this._blur(e,o-1,o,u,a)}t.autoClear=i}_blur(e,t,i,s,o){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,i,s,"latitudinal",o),this._halfBlur(u,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,u,a){const r=this._renderer,c=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,l=new pt(this._lodPlanes[s],c),f=c.uniforms,h=this._sizeLods[i]-1,d=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*ps-1),v=o/d,m=isFinite(o)?1+Math.floor(p*v):ps;m>ps&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);const g=[];let y=0;for(let S=0;S<ps;++S){const R=S/v,T=Math.exp(-R*R/2);g.push(T),S===0?y+=T:S<m&&(y+=2*T)}for(let S=0;S<g.length;S++)g[S]=g[S]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=u==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=d,f.mipInt.value=_-i;const x=this._sizeLods[s],A=3*x*(s>_-$s?s-_+$s:0),w=4*(this._cubeSize-x);Ro(t,A,w,3*x,2*x),r.setRenderTarget(t),r.render(l,Sl)}}function sx(n){const e=[],t=[],i=[];let s=n;const o=n-$s+1+Lh.length;for(let u=0;u<o;u++){const a=Math.pow(2,s);t.push(a);let r=1/a;u>n-$s?r=Lh[u-n+$s-1]:u===0&&(r=0),i.push(r);const c=1/(a-2),p=-c,l=1+c,f=[p,p,l,p,l,l,p,p,l,l,p,l],h=6,d=6,v=3,m=2,g=1,y=new Float32Array(v*d*h),_=new Float32Array(m*d*h),x=new Float32Array(g*d*h);for(let w=0;w<h;w++){const S=w%3*2/3-1,R=w>2?0:-1,T=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];y.set(T,v*d*w),_.set(f,m*d*w);const b=[w,w,w,w,w,w];x.set(b,g*d*w)}const A=new zt;A.setAttribute("position",new Fn(y,v)),A.setAttribute("uv",new Fn(_,m)),A.setAttribute("faceIndex",new Fn(x,g)),e.push(A),s>$s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Oh(n,e,t){const i=new Rn(n,e,t);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ro(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function rx(n,e,t){const i=new Float32Array(ps),s=new K(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bu(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function Fh(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function Bh(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$t,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function ox(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const r=a.mapping,c=r===la||r===uc,p=r===nr||r===ir;if(c||p){let l=e.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new zc(n)),l=c?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const h=a.image;return c&&h&&h.height>0||p&&h&&s(h)?(t===null&&(t=new zc(n)),l=c?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",o),l.texture):null}}}return a}function s(a){let r=0;const c=6;for(let p=0;p<c;p++)a[p]!==void 0&&r++;return r===c}function o(a){const r=a.target;r.removeEventListener("dispose",o);const c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function ax(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lx(n,e,t,i){const s={},o=new WeakMap;function u(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const d in f.attributes)e.remove(f.attributes[d]);for(const d in f.morphAttributes){const v=f.morphAttributes[d];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}f.removeEventListener("dispose",u),delete s[f.id];const h=o.get(f);h&&(e.remove(h),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",u),s[f.id]=!0,t.memory.geometries++),f}function r(l){const f=l.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER);const h=l.morphAttributes;for(const d in h){const v=h[d];for(let m=0,g=v.length;m<g;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(l){const f=[],h=l.index,d=l.attributes.position;let v=0;if(h!==null){const y=h.array;v=h.version;for(let _=0,x=y.length;_<x;_+=3){const A=y[_+0],w=y[_+1],S=y[_+2];f.push(A,w,w,S,S,A)}}else if(d!==void 0){const y=d.array;v=d.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const A=_+0,w=_+1,S=_+2;f.push(A,w,w,S,S,A)}}else return;const m=new(Zd(f)?rp:sp)(f,1);m.version=v;const g=o.get(l);g&&e.remove(g),o.set(l,m)}function p(l){const f=o.get(l);if(f){const h=l.index;h!==null&&f.version<h.version&&c(l)}else c(l);return o.get(l)}return{get:a,update:r,getWireframeAttribute:p}}function cx(n,e,t){let i;function s(f){i=f}let o,u;function a(f){o=f.type,u=f.bytesPerElement}function r(f,h){n.drawElements(i,h,o,f*u),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,o,f*u,d),t.update(h,i,d))}function p(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,f,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];t.update(m,i,1)}function l(f,h,d,v){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/u,h[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,o,f,0,v,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y];for(let y=0;y<v.length;y++)t.update(g,i,v[y])}}this.setMode=s,this.setIndex=a,this.render=r,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function ux(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,u,a){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function hx(n,e,t){const i=new WeakMap,s=new xt;function o(u,a,r){const c=u.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=p!==void 0?p.length:0;let f=i.get(a);if(f===void 0||f.count!==l){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var h=b;f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let A=a.attributes.position.count*x,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const S=new Float32Array(A*w*4*l),R=new ep(S,A,w,l);R.type=Pn,R.needsUpdate=!0;const T=x*4;for(let M=0;M<l;M++){const P=g[M],U=y[M],O=_[M],C=A*w*4*M;for(let I=0;I<P.count;I++){const B=I*T;d===!0&&(s.fromBufferAttribute(P,I),S[C+B+0]=s.x,S[C+B+1]=s.y,S[C+B+2]=s.z,S[C+B+3]=0),v===!0&&(s.fromBufferAttribute(U,I),S[C+B+4]=s.x,S[C+B+5]=s.y,S[C+B+6]=s.z,S[C+B+7]=0),m===!0&&(s.fromBufferAttribute(O,I),S[C+B+8]=s.x,S[C+B+9]=s.y,S[C+B+10]=s.z,S[C+B+11]=O.itemSize===4?s.w:1)}}f={count:l,texture:R,size:new Be(A,w)},i.set(a,f),a.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)r.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];const v=a.morphTargetsRelative?1:1-d;r.getUniforms().setValue(n,"morphTargetBaseInfluence",v),r.getUniforms().setValue(n,"morphTargetInfluences",c)}r.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),r.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function fx(n,e,t,i){let s=new WeakMap;function o(r){const c=i.render.frame,p=r.geometry,l=e.get(r,p);if(s.get(l)!==c&&(e.update(l),s.set(l,c)),r.isInstancedMesh&&(r.hasEventListener("dispose",a)===!1&&r.addEventListener("dispose",a),s.get(r)!==c&&(t.update(r.instanceMatrix,n.ARRAY_BUFFER),r.instanceColor!==null&&t.update(r.instanceColor,n.ARRAY_BUFFER),s.set(r,c))),r.isSkinnedMesh){const f=r.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return l}function u(){s=new WeakMap}function a(r){const c=r.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:u}}class Mu extends un{constructor(e,t,i,s,o,u,a,r,c,p=Ks){if(p!==Ks&&p!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===Ks&&(i=ys),i===void 0&&p===bs&&(i=xs),super(null,s,o,u,a,r,p,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yt,this.minFilter=r!==void 0?r:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const up=new un,zh=new Mu(1,1),hp=new ep,fp=new K0,dp=new lp,kh=[],Vh=[],Hh=new Float32Array(16),Gh=new Float32Array(9),Wh=new Float32Array(4);function cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=kh[s];if(o===void 0&&(o=new Float32Array(s),kh[s]=o),e!==0){i.toArray(o,0);for(let u=1,a=0;u!==e;++u)a+=t,n[u].toArray(o,a)}return o}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ra(n,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function vx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Wt(t,i))return;Wh.set(i),n.uniformMatrix2fv(this.addr,!1,Wh),jt(t,i)}}function _x(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Wt(t,i))return;Gh.set(i),n.uniformMatrix3fv(this.addr,!1,Gh),jt(t,i)}}function yx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Wt(t,i))return;Hh.set(i),n.uniformMatrix4fv(this.addr,!1,Hh),jt(t,i)}}function xx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function wx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Cx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(zh.compareFunction=Jd,o=zh):o=up,t.setTexture2D(e||o,s)}function Px(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fp,s)}function Rx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||dp,s)}function Dx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hp,s)}function Ix(n){switch(n){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return xx;case 35667:case 35671:return bx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Lx(n,e){n.uniform1fv(this.addr,e)}function Nx(n,e){const t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ux(n,e){const t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ox(n,e){const t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function Fx(n,e){const t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bx(n,e){const t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zx(n,e){const t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kx(n,e){n.uniform1iv(this.addr,e)}function Vx(n,e){n.uniform2iv(this.addr,e)}function Hx(n,e){n.uniform3iv(this.addr,e)}function Gx(n,e){n.uniform4iv(this.addr,e)}function Wx(n,e){n.uniform1uiv(this.addr,e)}function jx(n,e){n.uniform2uiv(this.addr,e)}function Xx(n,e){n.uniform3uiv(this.addr,e)}function $x(n,e){n.uniform4uiv(this.addr,e)}function Yx(n,e,t){const i=this.cache,s=e.length,o=Ra(t,s);Wt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let u=0;u!==s;++u)t.setTexture2D(e[u]||up,o[u])}function qx(n,e,t){const i=this.cache,s=e.length,o=Ra(t,s);Wt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let u=0;u!==s;++u)t.setTexture3D(e[u]||fp,o[u])}function Kx(n,e,t){const i=this.cache,s=e.length,o=Ra(t,s);Wt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let u=0;u!==s;++u)t.setTextureCube(e[u]||dp,o[u])}function Jx(n,e,t){const i=this.cache,s=e.length,o=Ra(t,s);Wt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let u=0;u!==s;++u)t.setTexture2DArray(e[u]||hp,o[u])}function Zx(n){switch(n){case 5126:return Lx;case 35664:return Nx;case 35665:return Ux;case 35666:return Ox;case 35674:return Fx;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return jx;case 36295:return Xx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}class Qx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}}class eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zx(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,u=s.length;o!==u;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Cl=/(\w+)(\])?(\[|\.)?/g;function jh(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){const i=n.name,s=i.length;for(Cl.lastIndex=0;;){const o=Cl.exec(i),u=Cl.lastIndex;let a=o[1];const r=o[2]==="]",c=o[3];if(r&&(a=a|0),c===void 0||c==="["&&u+2===s){jh(t,c===void 0?new Qx(a,n,e):new eb(a,n,e));break}else{let l=t.map[a];l===void 0&&(l=new tb(a),jh(t,l)),t=l}}}class Ko{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),u=e.getUniformLocation(t,o.name);nb(o,u,this)}}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,u=t.length;o!==u;++o){const a=t[o],r=i[a.id];r.needsUpdate!==!1&&a.setValue(e,r.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const u=e[s];u.id in t&&i.push(u)}return i}}function Xh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ib=37297;let sb=0;function rb(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let u=s;u<o;u++){const a=u+1;i.push(`${a===e?">":" "} ${a}: ${t[u]}`)}return i.join(`
`)}function ob(n){const e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n);let i;switch(e===t?i="":e===ha&&t===ua?i="LinearDisplayP3ToLinearSRGB":e===ua&&t===ha&&(i="LinearSRGBToLinearDisplayP3"),n){case Fi:case Pa:return[i,"LinearTransferOETF"];case Xn:case _u:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function $h(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const u=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+rb(n.getShaderSource(e),u)}else return s}function ab(n,e){const t=ob(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function lb(n,e){let t;switch(e){case Od:t="Linear";break;case Fd:t="Reinhard";break;case Bd:t="Cineon";break;case lu:t="ACESFilmic";break;case zd:t="AgX";break;case kd:t="Neutral";break;case P0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Do=new K;function cb(){gt.getLuminanceCoefficients(Do);const n=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function hb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),u=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[u]={type:o.type,location:n.getAttribLocation(e,u),locationSize:a}}return t}function Pr(n){return n!==""}function Yh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const db=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(n){return n.replace(db,mb)}const pb=new Map;function mb(n,e){let t=rt[e];if(t===void 0){const i=pb.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kc(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(n){return n.replace(gb,vb)}function vb(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Jh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function _b(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ld?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function yb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function bb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ud:e="ENVMAP_BLENDING_MULTIPLY";break;case A0:e="ENVMAP_BLENDING_MIX";break;case C0:e="ENVMAP_BLENDING_ADD";break}return e}function Mb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Sb(n,e,t,i){const s=n.getContext(),o=t.defines;let u=t.vertexShader,a=t.fragmentShader;const r=_b(t),c=yb(t),p=xb(t),l=bb(t),f=Mb(t),h=ub(t),d=hb(o),v=s.createProgram();let m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pr).join(`
`),g.length>0&&(g+=`
`)):(m=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+r:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),g=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+r:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?rt.tonemapping_pars_fragment:"",t.toneMapping!==es?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ab("linearToOutputTexel",t.outputColorSpace),cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),u=kc(u),u=Yh(u,t),u=qh(u,t),a=kc(a),a=Yh(a,t),a=qh(a,t),u=Kh(u),a=Kh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=y+m+u,x=y+g+a,A=Xh(s,s.VERTEX_SHADER,_),w=Xh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(M){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(w).trim();let C=!0,I=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,w);else{const B=$h(s,A,"vertex"),k=$h(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+P+`
`+B+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(I=!1);I&&(M.diagnostics={runnable:C,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(A),s.deleteShader(w),R=new Ko(s,v),T=fb(s,v)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,ib)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let wb=0;class Eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),u=this._getShaderCacheForMaterial(e);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(o)===!1&&(u.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Tb(e),t.set(e,i)),i}}class Tb{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}}function Ab(n,e,t,i,s,o,u){const a=new np,r=new Eb,c=new Set,p=[],l=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,h=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,U,O){const C=U.fog,I=O.geometry,B=b.isMeshStandardMaterial?U.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),X=k&&k.mapping===Ca?k.image.height:null,oe=v[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ae=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=ae!==void 0?ae.length:0;let he=0;I.morphAttributes.position!==void 0&&(he=1),I.morphAttributes.normal!==void 0&&(he=2),I.morphAttributes.color!==void 0&&(he=3);let ne,ce,z,j;if(oe){const ve=oi[oe];ne=ve.vertexShader,ce=ve.fragmentShader}else ne=b.vertexShader,ce=b.fragmentShader,r.update(b),z=r.getVertexShaderID(b),j=r.getFragmentShaderID(b);const se=n.getRenderTarget(),ue=O.isInstancedMesh===!0,_e=O.isBatchedMesh===!0,F=!!b.map,N=!!b.matcap,E=!!k,q=!!b.aoMap,$=!!b.lightMap,Y=!!b.bumpMap,Z=!!b.normalMap,te=!!b.displacementMap,Q=!!b.emissiveMap,L=!!b.metalnessMap,D=!!b.roughnessMap,H=b.anisotropy>0,ie=b.clearcoat>0,me=b.dispersion>0,ge=b.iridescence>0,Re=b.sheen>0,Ee=b.transmission>0,Ae=H&&!!b.anisotropyMap,We=ie&&!!b.clearcoatMap,de=ie&&!!b.clearcoatNormalMap,pe=ie&&!!b.clearcoatRoughnessMap,Ie=ge&&!!b.iridescenceMap,ke=ge&&!!b.iridescenceThicknessMap,Se=Re&&!!b.sheenColorMap,Ve=Re&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,et=!!b.specularColorMap,re=!!b.specularIntensityMap,Ne=Ee&&!!b.transmissionMap,Me=Ee&&!!b.thicknessMap,Ce=!!b.gradientMap,Fe=!!b.alphaMap,G=b.alphaTest>0,J=!!b.alphaHash,be=!!b.extensions;let we=es;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(we=n.toneMapping);const W={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:ce,defines:b.defines,customVertexShaderID:z,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:_e,batchingColor:_e&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Fi,alphaToCoverage:!!b.alphaToCoverage,map:F,matcap:N,envMap:E,envMapMode:E&&k.mapping,envMapCubeUVHeight:X,aoMap:q,lightMap:$,bumpMap:Y,normalMap:Z,displacementMap:h&&te,emissiveMap:Q,normalMapObjectSpace:Z&&b.normalMapType===I0,normalMapTangentSpace:Z&&b.normalMapType===vu,metalnessMap:L,roughnessMap:D,anisotropy:H,anisotropyMap:Ae,clearcoat:ie,clearcoatMap:We,clearcoatNormalMap:de,clearcoatRoughnessMap:pe,dispersion:me,iridescence:ge,iridescenceMap:Ie,iridescenceThicknessMap:ke,sheen:Re,sheenColorMap:Se,sheenRoughnessMap:Ve,specularMap:Xe,specularColorMap:et,specularIntensityMap:re,transmission:Ee,transmissionMap:Ne,thicknessMap:Me,gradientMap:Ce,opaque:b.transparent===!1&&b.blending===qs&&b.alphaToCoverage===!1,alphaMap:Fe,alphaTest:G,alphaHash:J,combine:b.combine,mapUv:F&&m(b.map.channel),aoMapUv:q&&m(b.aoMap.channel),lightMapUv:$&&m(b.lightMap.channel),bumpMapUv:Y&&m(b.bumpMap.channel),normalMapUv:Z&&m(b.normalMap.channel),displacementMapUv:te&&m(b.displacementMap.channel),emissiveMapUv:Q&&m(b.emissiveMap.channel),metalnessMapUv:L&&m(b.metalnessMap.channel),roughnessMapUv:D&&m(b.roughnessMap.channel),anisotropyMapUv:Ae&&m(b.anisotropyMap.channel),clearcoatMapUv:We&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&m(b.sheenRoughnessMap.channel),specularMapUv:Xe&&m(b.specularMap.channel),specularColorMapUv:et&&m(b.specularColorMap.channel),specularIntensityMapUv:re&&m(b.specularIntensityMap.channel),transmissionMapUv:Ne&&m(b.transmissionMap.channel),thicknessMapUv:Me&&m(b.thicknessMap.channel),alphaMapUv:Fe&&m(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Z||H),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(F||Fe),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:f,skinning:O.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:he,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:F&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===$n,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:be&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&b.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W}function y(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),b.push(a.mask)}function A(b){const M=v[b.type];let P;if(M){const U=oi[M];P=li.clone(U.uniforms)}else P=b.uniforms;return P}function w(b,M){let P;for(let U=0,O=p.length;U<O;U++){const C=p[U];if(C.cacheKey===M){P=C,++P.usedTimes;break}}return P===void 0&&(P=new Sb(n,M,b,o),p.push(P)),P}function S(b){if(--b.usedTimes===0){const M=p.indexOf(b);p[M]=p[p.length-1],p.pop(),b.destroy()}}function R(b){r.remove(b)}function T(){r.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:A,acquireProgram:w,releaseProgram:S,releaseShaderCache:R,programs:p,dispose:T}}function Cb(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let a=n.get(u);return a===void 0&&(a={},n.set(u,a)),a}function i(u){n.delete(u)}function s(u,a,r){n.get(u)[a]=r}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Pb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qh(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function u(l,f,h,d,v,m){let g=n[e];return g===void 0?(g={id:l.id,object:l,geometry:f,material:h,groupOrder:d,renderOrder:l.renderOrder,z:v,group:m},n[e]=g):(g.id=l.id,g.object=l,g.geometry=f,g.material=h,g.groupOrder=d,g.renderOrder=l.renderOrder,g.z=v,g.group=m),e++,g}function a(l,f,h,d,v,m){const g=u(l,f,h,d,v,m);h.transmission>0?i.push(g):h.transparent===!0?s.push(g):t.push(g)}function r(l,f,h,d,v,m){const g=u(l,f,h,d,v,m);h.transmission>0?i.unshift(g):h.transparent===!0?s.unshift(g):t.unshift(g)}function c(l,f){t.length>1&&t.sort(l||Pb),i.length>1&&i.sort(f||Zh),s.length>1&&s.sort(f||Zh)}function p(){for(let l=e,f=n.length;l<f;l++){const h=n[l];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:r,finish:p,sort:c}}function Rb(){let n=new WeakMap;function e(i,s){const o=n.get(i);let u;return o===void 0?(u=new Qh,n.set(i,[u])):s>=o.length?(u=new Qh,o.push(u)):u=o[s],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function Db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new it};break;case"SpotLight":t={position:new K,direction:new K,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function Ib(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Lb=0;function Nb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ub(n){const e=new Db,t=Ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);const s=new K,o=new ht,u=new ht;function a(c){let p=0,l=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,d=0,v=0,m=0,g=0,y=0,_=0,x=0,A=0,w=0,S=0;c.sort(Nb);for(let T=0,b=c.length;T<b;T++){const M=c[T],P=M.color,U=M.intensity,O=M.distance,C=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)p+=P.r*U,l+=P.g*U,f+=P.b*U;else if(M.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(M.sh.coefficients[I],U);S++}else if(M.isDirectionalLight){const I=e.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const B=M.shadow,k=t.get(M);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[h]=k,i.directionalShadowMap[h]=C,i.directionalShadowMatrix[h]=M.shadow.matrix,y++}i.directional[h]=I,h++}else if(M.isSpotLight){const I=e.get(M);I.position.setFromMatrixPosition(M.matrixWorld),I.color.copy(P).multiplyScalar(U),I.distance=O,I.coneCos=Math.cos(M.angle),I.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),I.decay=M.decay,i.spot[v]=I;const B=M.shadow;if(M.map&&(i.spotLightMap[A]=M.map,A++,B.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[v]=B.matrix,M.castShadow){const k=t.get(M);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=C,x++}v++}else if(M.isRectAreaLight){const I=e.get(M);I.color.copy(P).multiplyScalar(U),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=I,m++}else if(M.isPointLight){const I=e.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),I.distance=M.distance,I.decay=M.decay,M.castShadow){const B=M.shadow,k=t.get(M);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=C,i.pointShadowMatrix[d]=M.shadow.matrix,_++}i.point[d]=I,d++}else if(M.isHemisphereLight){const I=e.get(M);I.skyColor.copy(M.color).multiplyScalar(U),I.groundColor.copy(M.groundColor).multiplyScalar(U),i.hemi[g]=I,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=l,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==h||R.pointLength!==d||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==S)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,R.directionalLength=h,R.pointLength=d,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=S,i.version=Lb++)}function r(c,p){let l=0,f=0,h=0,d=0,v=0;const m=p.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const _=c[g];if(_.isDirectionalLight){const x=i.directional[l];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),l++}else if(_.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(_.isRectAreaLight){const x=i.rectArea[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u.identity(),o.copy(_.matrixWorld),o.premultiply(m),u.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(u),x.halfHeight.applyMatrix4(u),d++}else if(_.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:r,state:i}}function ef(n){const e=new Ub(n),t=[],i=[];function s(p){c.camera=p,t.length=0,i.length=0}function o(p){t.push(p)}function u(p){i.push(p)}function a(){e.setup(t)}function r(p){e.setupView(t,p)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:r,pushLight:o,pushShadow:u}}function Ob(n){let e=new WeakMap;function t(s,o=0){const u=e.get(s);let a;return u===void 0?(a=new ef(n),e.set(s,[a])):o>=u.length?(a=new ef(n),u.push(a)):a=u[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Su extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fb extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`;function kb(n,e,t){let i=new yu;const s=new Be,o=new Be,u=new xt,a=new Su({depthPacking:gu}),r=new Fb,c={},p=t.maxTextureSize,l={[ns]:xn,[xn]:ns,[$n]:$n},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Bb,fragmentShader:zb}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const d=new zt;d.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Id;let g=this.type;this.render=function(w,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const T=n.getRenderTarget(),b=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),P=n.state;P.setBlending($t),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=g!==Ai&&this.type===Ai,O=g===Ai&&this.type!==Ai;for(let C=0,I=w.length;C<I;C++){const B=w[C],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const X=k.getFrameExtents();if(s.multiply(X),o.copy(k.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/X.x),s.x=o.x*X.x,k.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/X.y),s.y=o.y*X.y,k.mapSize.y=o.y)),k.map===null||U===!0||O===!0){const ae=this.type!==Ai?{minFilter:Yt,magFilter:Yt}:{};k.map!==null&&k.map.dispose(),k.map=new Rn(s.x,s.y,ae),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const oe=k.getViewportCount();for(let ae=0;ae<oe;ae++){const ee=k.getViewport(ae);u.set(o.x*ee.x,o.y*ee.y,o.x*ee.z,o.y*ee.w),P.viewport(u),k.updateMatrices(B,ae),i=k.getFrustum(),x(S,R,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===Ai&&y(k,R),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(T,b,M)};function y(w,S){const R=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,R,f,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,R,h,v,null)}function _(w,S,R,T){let b=null;const M=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)b=M;else if(b=R.isPointLight===!0?r:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const P=b.uuid,U=S.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let C=O[U];C===void 0&&(C=b.clone(),O[U]=C,S.addEventListener("dispose",A)),b=C}if(b.visible=S.visible,b.wireframe=S.wireframe,T===Ai?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:l[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const P=n.properties.get(b);P.light=R}return b}function x(w,S,R,T,b){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Ai)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const U=e.update(w),O=w.material;if(Array.isArray(O)){const C=U.groups;for(let I=0,B=C.length;I<B;I++){const k=C[I],X=O[k.materialIndex];if(X&&X.visible){const oe=_(w,X,T,b);w.onBeforeShadow(n,w,S,R,U,oe,k),n.renderBufferDirect(R,null,U,oe,w,k),w.onAfterShadow(n,w,S,R,U,oe,k)}}}else if(O.visible){const C=_(w,O,T,b);w.onBeforeShadow(n,w,S,R,U,C,null),n.renderBufferDirect(R,null,U,C,w,null),w.onAfterShadow(n,w,S,R,U,C,null)}}const P=w.children;for(let U=0,O=P.length;U<O;U++)x(P[U],S,R,T,b)}function A(w){w.target.removeEventListener("dispose",A);for(const R in c){const T=c[R],b=w.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const Vb={[ic]:sc,[rc]:lc,[oc]:cc,[tr]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:tr};function Hb(n){function e(){let re=!1;const Ne=new xt;let Me=null;const Ce=new xt(0,0,0,0);return{setMask:function(Fe){Me!==Fe&&!re&&(n.colorMask(Fe,Fe,Fe,Fe),Me=Fe)},setLocked:function(Fe){re=Fe},setClear:function(Fe,G,J,be,we){we===!0&&(Fe*=be,G*=be,J*=be),Ne.set(Fe,G,J,be),Ce.equals(Ne)===!1&&(n.clearColor(Fe,G,J,be),Ce.copy(Ne))},reset:function(){re=!1,Me=null,Ce.set(-1,0,0,0)}}}function t(){let re=!1,Ne=!1,Me=null,Ce=null,Fe=null;return{setReversed:function(G){Ne=G},setTest:function(G){G?z(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(G){Me!==G&&!re&&(n.depthMask(G),Me=G)},setFunc:function(G){if(Ne&&(G=Vb[G]),Ce!==G){switch(G){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=G}},setLocked:function(G){re=G},setClear:function(G){Fe!==G&&(n.clearDepth(G),Fe=G)},reset:function(){re=!1,Me=null,Ce=null,Fe=null}}}function i(){let re=!1,Ne=null,Me=null,Ce=null,Fe=null,G=null,J=null,be=null,we=null;return{setTest:function(W){re||(W?z(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(W){Ne!==W&&!re&&(n.stencilMask(W),Ne=W)},setFunc:function(W,ve,Te){(Me!==W||Ce!==ve||Fe!==Te)&&(n.stencilFunc(W,ve,Te),Me=W,Ce=ve,Fe=Te)},setOp:function(W,ve,Te){(G!==W||J!==ve||be!==Te)&&(n.stencilOp(W,ve,Te),G=W,J=ve,be=Te)},setLocked:function(W){re=W},setClear:function(W){we!==W&&(n.clearStencil(W),we=W)},reset:function(){re=!1,Ne=null,Me=null,Ce=null,Fe=null,G=null,J=null,be=null,we=null}}}const s=new e,o=new t,u=new i,a=new WeakMap,r=new WeakMap;let c={},p={},l=new WeakMap,f=[],h=null,d=!1,v=null,m=null,g=null,y=null,_=null,x=null,A=null,w=new it(0,0,0),S=0,R=!1,T=null,b=null,M=null,P=null,U=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,I=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(B)[1]),C=I>=1):B.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),C=I>=2);let k=null,X={};const oe=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),ee=new xt().fromArray(oe),he=new xt().fromArray(ae);function ne(re,Ne,Me,Ce){const Fe=new Uint8Array(4),G=n.createTexture();n.bindTexture(re,G),n.texParameteri(re,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(re,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<Me;J++)re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?n.texImage3D(Ne,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(Ne+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return G}const ce={};ce[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),u.setClear(0),z(n.DEPTH_TEST),o.setFunc(tr),$(!1),Y(ch),z(n.CULL_FACE),E($t);function z(re){c[re]!==!0&&(n.enable(re),c[re]=!0)}function j(re){c[re]!==!1&&(n.disable(re),c[re]=!1)}function se(re,Ne){return p[re]!==Ne?(n.bindFramebuffer(re,Ne),p[re]=Ne,re===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ne),re===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ne),!0):!1}function ue(re,Ne){let Me=f,Ce=!1;if(re){Me=l.get(Ne),Me===void 0&&(Me=[],l.set(Ne,Me));const Fe=re.textures;if(Me.length!==Fe.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let G=0,J=Fe.length;G<J;G++)Me[G]=n.COLOR_ATTACHMENT0+G;Me.length=Fe.length,Ce=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(Me)}function _e(re){return h!==re?(n.useProgram(re),h=re,!0):!1}const F={[Yn]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[p0]:n.FUNC_REVERSE_SUBTRACT};F[m0]=n.MIN,F[g0]=n.MAX;const N={[Cr]:n.ZERO,[v0]:n.ONE,[_0]:n.SRC_COLOR,[Ql]:n.SRC_ALPHA,[M0]:n.SRC_ALPHA_SATURATE,[nc]:n.DST_COLOR,[tc]:n.DST_ALPHA,[y0]:n.ONE_MINUS_SRC_COLOR,[ec]:n.ONE_MINUS_SRC_ALPHA,[b0]:n.ONE_MINUS_DST_COLOR,[x0]:n.ONE_MINUS_DST_ALPHA,[S0]:n.CONSTANT_COLOR,[w0]:n.ONE_MINUS_CONSTANT_COLOR,[E0]:n.CONSTANT_ALPHA,[T0]:n.ONE_MINUS_CONSTANT_ALPHA};function E(re,Ne,Me,Ce,Fe,G,J,be,we,W){if(re===$t){d===!0&&(j(n.BLEND),d=!1);return}if(d===!1&&(z(n.BLEND),d=!0),re!==Nd){if(re!==v||W!==R){if((m!==Yn||_!==Yn)&&(n.blendEquation(n.FUNC_ADD),m=Yn,_=Yn),W)switch(re){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",re);break}else switch(re){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",re);break}g=null,y=null,x=null,A=null,w.set(0,0,0),S=0,v=re,R=W}return}Fe=Fe||Ne,G=G||Me,J=J||Ce,(Ne!==m||Fe!==_)&&(n.blendEquationSeparate(F[Ne],F[Fe]),m=Ne,_=Fe),(Me!==g||Ce!==y||G!==x||J!==A)&&(n.blendFuncSeparate(N[Me],N[Ce],N[G],N[J]),g=Me,y=Ce,x=G,A=J),(be.equals(w)===!1||we!==S)&&(n.blendColor(be.r,be.g,be.b,we),w.copy(be),S=we),v=re,R=!1}function q(re,Ne){re.side===$n?j(n.CULL_FACE):z(n.CULL_FACE);let Me=re.side===xn;Ne&&(Me=!Me),$(Me),re.blending===qs&&re.transparent===!1?E($t):E(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),o.setFunc(re.depthFunc),o.setTest(re.depthTest),o.setMask(re.depthWrite),s.setMask(re.colorWrite);const Ce=re.stencilWrite;u.setTest(Ce),Ce&&(u.setMask(re.stencilWriteMask),u.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),u.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),te(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(re){T!==re&&(re?n.frontFace(n.CW):n.frontFace(n.CCW),T=re)}function Y(re){re!==h0?(z(n.CULL_FACE),re!==b&&(re===ch?n.cullFace(n.BACK):re===f0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),b=re}function Z(re){re!==M&&(C&&n.lineWidth(re),M=re)}function te(re,Ne,Me){re?(z(n.POLYGON_OFFSET_FILL),(P!==Ne||U!==Me)&&(n.polygonOffset(Ne,Me),P=Ne,U=Me)):j(n.POLYGON_OFFSET_FILL)}function Q(re){re?z(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function L(re){re===void 0&&(re=n.TEXTURE0+O-1),k!==re&&(n.activeTexture(re),k=re)}function D(re,Ne,Me){Me===void 0&&(k===null?Me=n.TEXTURE0+O-1:Me=k);let Ce=X[Me];Ce===void 0&&(Ce={type:void 0,texture:void 0},X[Me]=Ce),(Ce.type!==re||Ce.texture!==Ne)&&(k!==Me&&(n.activeTexture(Me),k=Me),n.bindTexture(re,Ne||ce[re]),Ce.type=re,Ce.texture=Ne)}function H(){const re=X[k];re!==void 0&&re.type!==void 0&&(n.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function pe(){try{n.texImage2D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Ie(){try{n.texImage3D.apply(n,arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function ke(re){ee.equals(re)===!1&&(n.scissor(re.x,re.y,re.z,re.w),ee.copy(re))}function Se(re){he.equals(re)===!1&&(n.viewport(re.x,re.y,re.z,re.w),he.copy(re))}function Ve(re,Ne){let Me=r.get(Ne);Me===void 0&&(Me=new WeakMap,r.set(Ne,Me));let Ce=Me.get(re);Ce===void 0&&(Ce=n.getUniformBlockIndex(Ne,re.name),Me.set(re,Ce))}function Xe(re,Ne){const Ce=r.get(Ne).get(re);a.get(Ne)!==Ce&&(n.uniformBlockBinding(Ne,Ce,re.__bindingPointIndex),a.set(Ne,Ce))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},k=null,X={},p={},l=new WeakMap,f=[],h=null,d=!1,v=null,m=null,g=null,y=null,_=null,x=null,A=null,w=new it(0,0,0),S=0,R=!1,T=null,b=null,M=null,P=null,U=null,ee.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),u.reset()}return{buffers:{color:s,depth:o,stencil:u},enable:z,disable:j,bindFramebuffer:se,drawBuffers:ue,useProgram:_e,setBlending:E,setMaterial:q,setFlipSided:$,setCullFace:Y,setLineWidth:Z,setPolygonOffset:te,setScissorTest:Q,activeTexture:L,bindTexture:D,unbindTexture:H,compressedTexImage2D:ie,compressedTexImage3D:me,texImage2D:pe,texImage3D:Ie,updateUBOMapping:Ve,uniformBlockBinding:Xe,texStorage2D:We,texStorage3D:de,texSubImage2D:ge,texSubImage3D:Re,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ae,scissor:ke,viewport:Se,reset:et}}function tf(n,e,t,i){const s=Gb(i);switch(t){case jd:return n*e;case $d:return n*e;case Yd:return n*e*2;case fu:return n*e/s.components*s.byteLength;case du:return n*e/s.components*s.byteLength;case qd:return n*e*2/s.components*s.byteLength;case pu:return n*e*2/s.components*s.byteLength;case Xd:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case mu:return n*e*4/s.components*s.byteLength;case Wo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(e,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(e,8)/2;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Lc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kd:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oc:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gb(n){switch(n){case pi:case Hd:return{byteLength:1,components:1};case qr:case Gd:case yn:return{byteLength:2,components:1};case uu:case hu:return{byteLength:2,components:4};case ys:case cu:case Pn:return{byteLength:4,components:1};case Wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Wb(n,e,t,i,s,o,u){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,r=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,p=new WeakMap;let l;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,D){return h?new OffscreenCanvas(L,D):da("canvas")}function v(L,D,H){let ie=1;const me=Q(L);if((me.width>H||me.height>H)&&(ie=H/Math.max(me.width,me.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ge=Math.floor(ie*me.width),Re=Math.floor(ie*me.height);l===void 0&&(l=d(ge,Re));const Ee=D?d(ge,Re):l;return Ee.width=ge,Ee.height=Re,Ee.getContext("2d").drawImage(L,0,0,ge,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ge+"x"+Re+")."),Ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==Yt&&L.minFilter!==ln}function g(L){n.generateMipmap(L)}function y(L,D,H,ie,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge=D;if(D===n.RED&&(H===n.FLOAT&&(ge=n.R32F),H===n.HALF_FLOAT&&(ge=n.R16F),H===n.UNSIGNED_BYTE&&(ge=n.R8)),D===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ge=n.R8UI),H===n.UNSIGNED_SHORT&&(ge=n.R16UI),H===n.UNSIGNED_INT&&(ge=n.R32UI),H===n.BYTE&&(ge=n.R8I),H===n.SHORT&&(ge=n.R16I),H===n.INT&&(ge=n.R32I)),D===n.RG&&(H===n.FLOAT&&(ge=n.RG32F),H===n.HALF_FLOAT&&(ge=n.RG16F),H===n.UNSIGNED_BYTE&&(ge=n.RG8)),D===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ge=n.RG8UI),H===n.UNSIGNED_SHORT&&(ge=n.RG16UI),H===n.UNSIGNED_INT&&(ge=n.RG32UI),H===n.BYTE&&(ge=n.RG8I),H===n.SHORT&&(ge=n.RG16I),H===n.INT&&(ge=n.RG32I)),D===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),H===n.UNSIGNED_INT&&(ge=n.RGB32UI),H===n.BYTE&&(ge=n.RGB8I),H===n.SHORT&&(ge=n.RGB16I),H===n.INT&&(ge=n.RGB32I)),D===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),H===n.UNSIGNED_INT&&(ge=n.RGBA32UI),H===n.BYTE&&(ge=n.RGBA8I),H===n.SHORT&&(ge=n.RGBA16I),H===n.INT&&(ge=n.RGBA32I)),D===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),D===n.RGBA){const Re=me?ca:gt.getTransfer(ie);H===n.FLOAT&&(ge=n.RGBA32F),H===n.HALF_FLOAT&&(ge=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ge=Re===At?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function _(L,D){let H;return L?D===null||D===ys||D===xs?H=n.DEPTH24_STENCIL8:D===Pn?H=n.DEPTH32F_STENCIL8:D===qr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ys||D===xs?H=n.DEPTH_COMPONENT24:D===Pn?H=n.DEPTH_COMPONENT32F:D===qr&&(H=n.DEPTH_COMPONENT16),H}function x(L,D){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==ln?Math.log2(Math.max(D.width,D.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?D.mipmaps.length:1}function A(L){const D=L.target;D.removeEventListener("dispose",A),S(D),D.isVideoTexture&&p.delete(D)}function w(L){const D=L.target;D.removeEventListener("dispose",w),T(D)}function S(L){const D=i.get(L);if(D.__webglInit===void 0)return;const H=L.source,ie=f.get(H);if(ie){const me=ie[D.__cacheKey];me.usedTimes--,me.usedTimes===0&&R(L),Object.keys(ie).length===0&&f.delete(H)}i.remove(L)}function R(L){const D=i.get(L);n.deleteTexture(D.__webglTexture);const H=L.source,ie=f.get(H);delete ie[D.__cacheKey],u.memory.textures--}function T(L){const D=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(D.__webglFramebuffer[ie]))for(let me=0;me<D.__webglFramebuffer[ie].length;me++)n.deleteFramebuffer(D.__webglFramebuffer[ie][me]);else n.deleteFramebuffer(D.__webglFramebuffer[ie]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[ie])}else{if(Array.isArray(D.__webglFramebuffer))for(let ie=0;ie<D.__webglFramebuffer.length;ie++)n.deleteFramebuffer(D.__webglFramebuffer[ie]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ie=0;ie<D.__webglColorRenderbuffer.length;ie++)D.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[ie]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const H=L.textures;for(let ie=0,me=H.length;ie<me;ie++){const ge=i.get(H[ie]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),u.memory.textures--),i.remove(H[ie])}i.remove(L)}let b=0;function M(){b=0}function P(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function U(L){const D=[];return D.push(L.wrapS),D.push(L.wrapT),D.push(L.wrapR||0),D.push(L.magFilter),D.push(L.minFilter),D.push(L.anisotropy),D.push(L.internalFormat),D.push(L.format),D.push(L.type),D.push(L.generateMipmaps),D.push(L.premultiplyAlpha),D.push(L.flipY),D.push(L.unpackAlignment),D.push(L.colorSpace),D.join()}function O(L,D){const H=i.get(L);if(L.isVideoTexture&&Z(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){const ie=L.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(H,L,D);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+D)}function C(L,D){const H=i.get(L);if(L.version>0&&H.__version!==L.version){he(H,L,D);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+D)}function I(L,D){const H=i.get(L);if(L.version>0&&H.__version!==L.version){he(H,L,D);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+D)}function B(L,D){const H=i.get(L);if(L.version>0&&H.__version!==L.version){ne(H,L,D);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+D)}const k={[is]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[hc]:n.MIRRORED_REPEAT},X={[Yt]:n.NEAREST,[R0]:n.NEAREST_MIPMAP_NEAREST,[co]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},oe={[L0]:n.NEVER,[z0]:n.ALWAYS,[N0]:n.LESS,[Jd]:n.LEQUAL,[U0]:n.EQUAL,[B0]:n.GEQUAL,[O0]:n.GREATER,[F0]:n.NOTEQUAL};function ae(L,D){if(D.type===Pn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===ln||D.magFilter===Qa||D.magFilter===co||D.magFilter===Ji||D.minFilter===ln||D.minFilter===Qa||D.minFilter===co||D.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,k[D.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,k[D.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,k[D.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,X[D.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,X[D.minFilter]),D.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,oe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Yt||D.minFilter!==co&&D.minFilter!==Ji||D.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function ee(L,D){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,D.addEventListener("dispose",A));const ie=D.source;let me=f.get(ie);me===void 0&&(me={},f.set(ie,me));const ge=U(D);if(ge!==L.__cacheKey){me[ge]===void 0&&(me[ge]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,H=!0),me[ge].usedTimes++;const Re=me[L.__cacheKey];Re!==void 0&&(me[L.__cacheKey].usedTimes--,Re.usedTimes===0&&R(D)),L.__cacheKey=ge,L.__webglTexture=me[ge].texture}return H}function he(L,D,H){let ie=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ie=n.TEXTURE_3D);const me=ee(L,D),ge=D.source;t.bindTexture(ie,L.__webglTexture,n.TEXTURE0+H);const Re=i.get(ge);if(ge.version!==Re.__version||me===!0){t.activeTexture(n.TEXTURE0+H);const Ee=gt.getPrimaries(gt.workingColorSpace),Ae=D.colorSpace===qi?null:gt.getPrimaries(D.colorSpace),We=D.colorSpace===qi||Ee===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let de=v(D.image,!1,s.maxTextureSize);de=te(D,de);const pe=o.convert(D.format,D.colorSpace),Ie=o.convert(D.type);let ke=y(D.internalFormat,pe,Ie,D.colorSpace,D.isVideoTexture);ae(ie,D);let Se;const Ve=D.mipmaps,Xe=D.isVideoTexture!==!0,et=Re.__version===void 0||me===!0,re=ge.dataReady,Ne=x(D,de);if(D.isDepthTexture)ke=_(D.format===bs,D.type),et&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,ke,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,ke,de.width,de.height,0,pe,Ie,null));else if(D.isDataTexture)if(Ve.length>0){Xe&&et&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,Ve[0].width,Ve[0].height);for(let Me=0,Ce=Ve.length;Me<Ce;Me++)Se=Ve[Me],Xe?re&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Se.width,Se.height,pe,Ie,Se.data):t.texImage2D(n.TEXTURE_2D,Me,ke,Se.width,Se.height,0,pe,Ie,Se.data);D.generateMipmaps=!1}else Xe?(et&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,de.width,de.height),re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,pe,Ie,de.data)):t.texImage2D(n.TEXTURE_2D,0,ke,de.width,de.height,0,pe,Ie,de.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Xe&&et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,Ve[0].width,Ve[0].height,de.depth);for(let Me=0,Ce=Ve.length;Me<Ce;Me++)if(Se=Ve[Me],D.format!==Un)if(pe!==null)if(Xe){if(re)if(D.layerUpdates.size>0){const Fe=tf(Se.width,Se.height,D.format,D.type);for(const G of D.layerUpdates){const J=Se.data.subarray(G*Fe/Se.data.BYTES_PER_ELEMENT,(G+1)*Fe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,G,Se.width,Se.height,1,pe,J,0,0)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Se.width,Se.height,de.depth,pe,Se.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,ke,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Se.width,Se.height,de.depth,pe,Ie,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,ke,Se.width,Se.height,de.depth,0,pe,Ie,Se.data)}else{Xe&&et&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,Ve[0].width,Ve[0].height);for(let Me=0,Ce=Ve.length;Me<Ce;Me++)Se=Ve[Me],D.format!==Un?pe!==null?Xe?re&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Se.width,Se.height,pe,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?re&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Se.width,Se.height,pe,Ie,Se.data):t.texImage2D(n.TEXTURE_2D,Me,ke,Se.width,Se.height,0,pe,Ie,Se.data)}else if(D.isDataArrayTexture)if(Xe){if(et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,de.width,de.height,de.depth),re)if(D.layerUpdates.size>0){const Me=tf(de.width,de.height,D.format,D.type);for(const Ce of D.layerUpdates){const Fe=de.data.subarray(Ce*Me/de.data.BYTES_PER_ELEMENT,(Ce+1)*Me/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,de.width,de.height,1,pe,Ie,Fe)}D.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,pe,Ie,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,de.width,de.height,de.depth,0,pe,Ie,de.data);else if(D.isData3DTexture)Xe?(et&&t.texStorage3D(n.TEXTURE_3D,Ne,ke,de.width,de.height,de.depth),re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,pe,Ie,de.data)):t.texImage3D(n.TEXTURE_3D,0,ke,de.width,de.height,de.depth,0,pe,Ie,de.data);else if(D.isFramebufferTexture){if(et)if(Xe)t.texStorage2D(n.TEXTURE_2D,Ne,ke,de.width,de.height);else{let Me=de.width,Ce=de.height;for(let Fe=0;Fe<Ne;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,ke,Me,Ce,0,pe,Ie,null),Me>>=1,Ce>>=1}}else if(Ve.length>0){if(Xe&&et){const Me=Q(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ke,Me.width,Me.height)}for(let Me=0,Ce=Ve.length;Me<Ce;Me++)Se=Ve[Me],Xe?re&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,pe,Ie,Se):t.texImage2D(n.TEXTURE_2D,Me,ke,pe,Ie,Se);D.generateMipmaps=!1}else if(Xe){if(et){const Me=Q(de);t.texStorage2D(n.TEXTURE_2D,Ne,ke,Me.width,Me.height)}re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ie,de)}else t.texImage2D(n.TEXTURE_2D,0,ke,pe,Ie,de);m(D)&&g(ie),Re.__version=ge.version,D.onUpdate&&D.onUpdate(D)}L.__version=D.version}function ne(L,D,H){if(D.image.length!==6)return;const ie=ee(L,D),me=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);const ge=i.get(me);if(me.version!==ge.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);const Re=gt.getPrimaries(gt.workingColorSpace),Ee=D.colorSpace===qi?null:gt.getPrimaries(D.colorSpace),Ae=D.colorSpace===qi||Re===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const We=D.isCompressedTexture||D.image[0].isCompressedTexture,de=D.image[0]&&D.image[0].isDataTexture,pe=[];for(let Ce=0;Ce<6;Ce++)!We&&!de?pe[Ce]=v(D.image[Ce],!0,s.maxCubemapSize):pe[Ce]=de?D.image[Ce].image:D.image[Ce],pe[Ce]=te(D,pe[Ce]);const Ie=pe[0],ke=o.convert(D.format,D.colorSpace),Se=o.convert(D.type),Ve=y(D.internalFormat,ke,Se,D.colorSpace),Xe=D.isVideoTexture!==!0,et=ge.__version===void 0||ie===!0,re=me.dataReady;let Ne=x(D,Ie);ae(n.TEXTURE_CUBE_MAP,D);let Me;if(We){Xe&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Ve,Ie.width,Ie.height);for(let Ce=0;Ce<6;Ce++){Me=pe[Ce].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){const G=Me[Fe];D.format!==Un?ke!==null?Xe?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe,0,0,G.width,G.height,ke,G.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe,Ve,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe,0,0,G.width,G.height,ke,Se,G.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe,Ve,G.width,G.height,0,ke,Se,G.data)}}}else{if(Me=D.mipmaps,Xe&&et){Me.length>0&&Ne++;const Ce=Q(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Ve,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(de){Xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,pe[Ce].width,pe[Ce].height,ke,Se,pe[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ve,pe[Ce].width,pe[Ce].height,0,ke,Se,pe[Ce].data);for(let Fe=0;Fe<Me.length;Fe++){const J=Me[Fe].image[Ce].image;Xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe+1,0,0,J.width,J.height,ke,Se,J.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe+1,Ve,J.width,J.height,0,ke,Se,J.data)}}else{Xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ke,Se,pe[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ve,ke,Se,pe[Ce]);for(let Fe=0;Fe<Me.length;Fe++){const G=Me[Fe];Xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe+1,0,0,ke,Se,G.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe+1,Ve,ke,Se,G.image[Ce])}}}m(D)&&g(n.TEXTURE_CUBE_MAP),ge.__version=me.version,D.onUpdate&&D.onUpdate(D)}L.__version=D.version}function ce(L,D,H,ie,me,ge){const Re=o.convert(H.format,H.colorSpace),Ee=o.convert(H.type),Ae=y(H.internalFormat,Re,Ee,H.colorSpace);if(!i.get(D).__hasExternalTextures){const de=Math.max(1,D.width>>ge),pe=Math.max(1,D.height>>ge);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,ge,Ae,de,pe,D.depth,0,Re,Ee,null):t.texImage2D(me,ge,Ae,de,pe,0,Re,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,me,i.get(H).__webglTexture,0,$(D)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,me,i.get(H).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function z(L,D,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),D.depthBuffer){const ie=D.depthTexture,me=ie&&ie.isDepthTexture?ie.type:null,ge=_(D.stencilBuffer,me),Re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=$(D);Y(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,ge,D.width,D.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ge,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,ge,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,L)}else{const ie=D.textures;for(let me=0;me<ie.length;me++){const ge=ie[me],Re=o.convert(ge.format,ge.colorSpace),Ee=o.convert(ge.type),Ae=y(ge.internalFormat,Re,Ee,ge.colorSpace),We=$(D);H&&Y(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ae,D.width,D.height):Y(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ae,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(L,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),O(D.depthTexture,0);const ie=i.get(D.depthTexture).__webglTexture,me=$(D);if(D.depthTexture.format===Ks)Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(D.depthTexture.format===bs)Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function se(L){const D=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==L.depthTexture){const ie=L.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ie){const me=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ie.removeEventListener("dispose",me)};ie.addEventListener("dispose",me),D.__depthDisposeCallback=me}D.__boundDepthTexture=ie}if(L.depthTexture&&!D.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");j(D.__webglFramebuffer,L)}else if(H){D.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[ie]),D.__webglDepthbuffer[ie]===void 0)D.__webglDepthbuffer[ie]=n.createRenderbuffer(),z(D.__webglDepthbuffer[ie],L,!1);else{const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=D.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),z(D.__webglDepthbuffer,L,!1);else{const ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(L,D,H){const ie=i.get(L);D!==void 0&&ce(ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&se(L)}function _e(L){const D=L.texture,H=i.get(L),ie=i.get(D);L.addEventListener("dispose",w);const me=L.textures,ge=L.isWebGLCubeRenderTarget===!0,Re=me.length>1;if(Re||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=D.version,u.memory.textures++),ge){H.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(D.mipmaps&&D.mipmaps.length>0){H.__webglFramebuffer[Ee]=[];for(let Ae=0;Ae<D.mipmaps.length;Ae++)H.__webglFramebuffer[Ee][Ae]=n.createFramebuffer()}else H.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){H.__webglFramebuffer=[];for(let Ee=0;Ee<D.mipmaps.length;Ee++)H.__webglFramebuffer[Ee]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Re)for(let Ee=0,Ae=me.length;Ee<Ae;Ee++){const We=i.get(me[Ee]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&Y(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ee=0;Ee<me.length;Ee++){const Ae=me[Ee];H.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ee]);const We=o.convert(Ae.format,Ae.colorSpace),de=o.convert(Ae.type),pe=y(Ae.internalFormat,We,de,Ae.colorSpace,L.isXRRenderTarget===!0),Ie=$(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,pe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),z(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(n.TEXTURE_CUBE_MAP,D);for(let Ee=0;Ee<6;Ee++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ae=0;Ae<D.mipmaps.length;Ae++)ce(H.__webglFramebuffer[Ee][Ae],L,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ae);else ce(H.__webglFramebuffer[Ee],L,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);m(D)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let Ee=0,Ae=me.length;Ee<Ae;Ee++){const We=me[Ee],de=i.get(We);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),ae(n.TEXTURE_2D,We),ce(H.__webglFramebuffer,L,We,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),m(We)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ie.__webglTexture),ae(Ee,D),D.mipmaps&&D.mipmaps.length>0)for(let Ae=0;Ae<D.mipmaps.length;Ae++)ce(H.__webglFramebuffer[Ae],L,D,n.COLOR_ATTACHMENT0,Ee,Ae);else ce(H.__webglFramebuffer,L,D,n.COLOR_ATTACHMENT0,Ee,0);m(D)&&g(Ee),t.unbindTexture()}L.depthBuffer&&se(L)}function F(L){const D=L.textures;for(let H=0,ie=D.length;H<ie;H++){const me=D[H];if(m(me)){const ge=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Re=i.get(me).__webglTexture;t.bindTexture(ge,Re),g(ge),t.unbindTexture()}}}const N=[],E=[];function q(L){if(L.samples>0){if(Y(L)===!1){const D=L.textures,H=L.width,ie=L.height;let me=n.COLOR_BUFFER_BIT;const ge=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(L),Ee=D.length>1;if(Ee)for(let Ae=0;Ae<D.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ae=0;Ae<D.length;Ae++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);const We=i.get(D[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,We,0)}n.blitFramebuffer(0,0,H,ie,0,0,H,ie,me,n.NEAREST),r===!0&&(N.length=0,E.length=0,N.push(n.COLOR_ATTACHMENT0+Ae),L.depthBuffer&&L.resolveDepthBuffer===!1&&(N.push(ge),E.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,E)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Ae=0;Ae<D.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);const We=i.get(D[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&r){const D=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function $(L){return Math.min(s.maxSamples,L.samples)}function Y(L){const D=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Z(L){const D=u.render.frame;p.get(L)!==D&&(p.set(L,D),L.update())}function te(L,D){const H=L.colorSpace,ie=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Fi&&H!==qi&&(gt.getTransfer(H)===At?(ie!==Un||me!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),D}function Q(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=M,this.setTexture2D=O,this.setTexture2DArray=C,this.setTexture3D=I,this.setTextureCube=B,this.rebindTextures=ue,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Y}function jb(n,e){function t(i,s=qi){let o;const u=gt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.BYTE;if(i===Gd)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===cu)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===Un)return n.RGBA;if(i===$d)return n.LUMINANCE;if(i===Yd)return n.LUMINANCE_ALPHA;if(i===Ks)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===du)return n.RED_INTEGER;if(i===qd)return n.RG;if(i===pu)return n.RG_INTEGER;if(i===mu)return n.RGBA_INTEGER;if(i===Wo||i===jo||i===Xo||i===$o)if(u===At)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Wo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Wo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===vc||i===_c)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===gc||i===vc)return u===At?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===_c)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yc||i===xc||i===bc||i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Cc||i===Pc||i===Rc||i===Dc||i===Ic)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===yc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return u===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===Lc||i===Nc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Yo)return u===At?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kd||i===Uc||i===Oc||i===Fc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Yo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Xb extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class sn extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $b={type:"move"};class Pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,u=null;const a=this._targetRay,r=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){u=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const p=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=p.position.distanceTo(l.position),h=.02,d=.005;c.inputState.pinching&&f>h+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else r!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(r.matrix.fromArray(o.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,o.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(o.linearVelocity)):r.hasLinearVelocity=!1,o.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(o.angularVelocity)):r.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($b)))}return a!==null&&(a.visible=s!==null),r!==null&&(r.visible=o!==null),c!==null&&(c.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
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

}`;class Kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new un,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vt({vertexShader:Yb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new no(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jb extends or{constructor(e,t){super();const i=this;let s=null,o=1,u=null,a="local-floor",r=1,c=null,p=null,l=null,f=null,h=null,d=null;const v=new Kb,m=t.getContextAttributes();let g=null,y=null;const _=[],x=[],A=new Be;let w=null;const S=new Sn;S.layers.enable(1),S.viewport=new xt;const R=new Sn;R.layers.enable(2),R.viewport=new xt;const T=[S,R],b=new Xb;b.layers.enable(1),b.layers.enable(2);let M=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ce=_[ne];return ce===void 0&&(ce=new Pl,_[ne]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ne){let ce=_[ne];return ce===void 0&&(ce=new Pl,_[ne]=ce),ce.getGripSpace()},this.getHand=function(ne){let ce=_[ne];return ce===void 0&&(ce=new Pl,_[ne]=ce),ce.getHandSpace()};function U(ne){const ce=x.indexOf(ne.inputSource);if(ce===-1)return;const z=_[ce];z!==void 0&&(z.update(ne.inputSource,ne.frame,c||u),z.dispatchEvent({type:ne.type,data:ne.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",C);for(let ne=0;ne<_.length;ne++){const ce=x[ne];ce!==null&&(x[ne]=null,_[ne].disconnect(ce))}M=null,P=null,v.reset(),e.setRenderTarget(g),h=null,f=null,l=null,s=null,y=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||u},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return l},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Rn(h.framebufferWidth,h.framebufferHeight,{format:Un,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,z=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?bs:Ks,z=m.stencil?xs:ys);const se={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:o};l=new XRWebGLBinding(s,t),f=l.createProjectionLayer(se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Rn(f.textureWidth,f.textureHeight,{format:Un,type:pi,depthTexture:new Mu(f.textureWidth,f.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(r),c=null,u=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function C(ne){for(let ce=0;ce<ne.removed.length;ce++){const z=ne.removed[ce],j=x.indexOf(z);j>=0&&(x[j]=null,_[j].disconnect(z))}for(let ce=0;ce<ne.added.length;ce++){const z=ne.added[ce];let j=x.indexOf(z);if(j===-1){for(let ue=0;ue<_.length;ue++)if(ue>=x.length){x.push(z),j=ue;break}else if(x[ue]===null){x[ue]=z,j=ue;break}if(j===-1)break}const se=_[j];se&&se.connect(z)}}const I=new K,B=new K;function k(ne,ce,z){I.setFromMatrixPosition(ce.matrixWorld),B.setFromMatrixPosition(z.matrixWorld);const j=I.distanceTo(B),se=ce.projectionMatrix.elements,ue=z.projectionMatrix.elements,_e=se[14]/(se[10]-1),F=se[14]/(se[10]+1),N=(se[9]+1)/se[5],E=(se[9]-1)/se[5],q=(se[8]-1)/se[0],$=(ue[8]+1)/ue[0],Y=_e*q,Z=_e*$,te=j/(-q+$),Q=te*-q;if(ce.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Q),ne.translateZ(te),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),se[10]===-1)ne.projectionMatrix.copy(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const L=_e+te,D=F+te,H=Y-Q,ie=Z+(j-Q),me=N*F/D*L,ge=E*F/D*L;ne.projectionMatrix.makePerspective(H,ie,me,ge,L,D),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function X(ne,ce){ce===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ce.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ce=ne.near,z=ne.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(z=v.depthFar)),b.near=R.near=S.near=ce,b.far=R.far=S.far=z,(M!==b.near||P!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,P=b.far);const j=ne.parent,se=b.cameras;X(b,j);for(let ue=0;ue<se.length;ue++)X(se[ue],j);se.length===2?k(b,S,R):b.projectionMatrix.copy(S.projectionMatrix),oe(ne,b,j)};function oe(ne,ce,z){z===null?ne.matrix.copy(ce.matrixWorld):(ne.matrix.copy(z.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ce.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Bc*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&h===null))return r},this.setFoveation=function(ne){r=ne,f!==null&&(f.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ae=null;function ee(ne,ce){if(p=ce.getViewerPose(c||u),d=ce,p!==null){const z=p.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let j=!1;z.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let ue=0;ue<z.length;ue++){const _e=z[ue];let F=null;if(h!==null)F=h.getViewport(_e);else{const E=l.getViewSubImage(f,_e);F=E.viewport,ue===0&&(e.setRenderTargetTextures(y,E.colorTexture,f.ignoreDepthValues?void 0:E.depthStencilTexture),e.setRenderTarget(y))}let N=T[ue];N===void 0&&(N=new Sn,N.layers.enable(ue),N.viewport=new xt,T[ue]=N),N.matrix.fromArray(_e.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(_e.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(F.x,F.y,F.width,F.height),ue===0&&(b.matrix.copy(N.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(N)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")){const ue=l.getDepthInformation(z[0]);ue&&ue.isValid&&ue.texture&&v.init(e,ue,s.renderState)}}for(let z=0;z<_.length;z++){const j=x[z],se=_[z];j!==null&&se!==void 0&&se.update(j,ce,c||u)}ae&&ae(ne,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),d=null}const he=new cp;he.setAnimationLoop(ee),this.setAnimationLoop=function(ne){ae=ne},this.dispose=function(){}}}const hs=new mi,Zb=new ht;function Qb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,op(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(m,g):g.isMeshToonMaterial?(o(m,g),l(m,g)):g.isMeshPhongMaterial?(o(m,g),p(m,g)):g.isMeshStandardMaterial?(o(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,x)):g.isMeshMatcapMaterial?(o(m,g),d(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),v(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(u(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?r(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,hs.copy(x),hs.x*=-1,hs.y*=-1,hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(hs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function r(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function p(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function l(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eM(n,e,t,i){let s={},o={},u=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function r(y,_){const x=_.program;i.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(d(y),x=p(y),s[y.id]=x,y.addEventListener("dispose",m));const A=_.program;i.updateUBOMapping(y,A);const w=e.render.frame;o[y.id]!==w&&(f(y),o[y.id]=w)}function p(y){const _=l();y.__bindingPointIndex=_;const x=n.createBuffer(),A=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function l(){for(let y=0;y<a;y++)if(u.indexOf(y)===-1)return u.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=s[y.id],x=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,S=x.length;w<S;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let T=0,b=R.length;T<b;T++){const M=R[T];if(h(M,w,T,A)===!0){const P=M.__offset,U=Array.isArray(M.value)?M.value:[M.value];let O=0;for(let C=0;C<U.length;C++){const I=U[C],B=v(I);typeof I=="number"||typeof I=="boolean"?(M.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,P+O,M.__data)):I.isMatrix3?(M.__data[0]=I.elements[0],M.__data[1]=I.elements[1],M.__data[2]=I.elements[2],M.__data[3]=0,M.__data[4]=I.elements[3],M.__data[5]=I.elements[4],M.__data[6]=I.elements[5],M.__data[7]=0,M.__data[8]=I.elements[6],M.__data[9]=I.elements[7],M.__data[10]=I.elements[8],M.__data[11]=0):(I.toArray(M.__data,O),O+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,x,A){const w=y.value,S=_+"_"+x;if(A[S]===void 0)return typeof w=="number"||typeof w=="boolean"?A[S]=w:A[S]=w.clone(),!0;{const R=A[S];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[S]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function d(y){const _=y.uniforms;let x=0;const A=16;for(let S=0,R=_.length;S<R;S++){const T=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=T.length;b<M;b++){const P=T[b],U=Array.isArray(P.value)?P.value:[P.value];for(let O=0,C=U.length;O<C;O++){const I=U[O],B=v(I),k=x%A,X=k%B.boundary,oe=k+X;x+=X,oe!==0&&A-oe<B.storage&&(x+=A-oe),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=B.storage}}}const w=x%A;return w>0&&(x+=A-w),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=u.indexOf(_.__bindingPointIndex);u.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function g(){for(const y in s)n.deleteBuffer(s[y]);u=[],s={},o={}}return{bind:r,update:c,dispose:g}}class tM{constructor(e={}){const{canvas:t=V0(),context:i=null,depth:s=!0,stencil:o=!1,alpha:u=!1,antialias:a=!1,premultipliedAlpha:r=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=u;const h=new Uint32Array(4),d=new Int32Array(4);let v=null,m=null;const g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xn,this.toneMapping=es,this.toneMappingExposure=1;const _=this;let x=!1,A=0,w=0,S=null,R=-1,T=null;const b=new xt,M=new xt;let P=null;const U=new it(0);let O=0,C=t.width,I=t.height,B=1,k=null,X=null;const oe=new xt(0,0,C,I),ae=new xt(0,0,C,I);let ee=!1;const he=new yu;let ne=!1,ce=!1;const z=new ht,j=new ht,se=new K,ue=new xt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function N(){return S===null?B:1}let E=i;function q(V,le){return t.getContext(V,le)}try{const V={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:r,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${au}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",G,!1),E===null){const le="webgl2";if(E=q(le,V),E===null)throw q(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let $,Y,Z,te,Q,L,D,H,ie,me,ge,Re,Ee,Ae,We,de,pe,Ie,ke,Se,Ve,Xe,et,re;function Ne(){$=new ax(E),$.init(),Xe=new jb(E,$),Y=new tx(E,$,e,Xe),Z=new Hb(E),Y.reverseDepthBuffer&&Z.buffers.depth.setReversed(!0),te=new ux(E),Q=new Cb,L=new Wb(E,$,Z,Q,Y,Xe,te),D=new ix(_),H=new ox(_),ie=new vv(E),et=new Qy(E,ie),me=new lx(E,ie,te,et),ge=new fx(E,me,ie,te),ke=new hx(E,Y,L),de=new nx(Q),Re=new Ab(_,D,H,$,Y,et,de),Ee=new Qb(_,Q),Ae=new Rb,We=new Ob($),Ie=new Zy(_,D,H,Z,ge,f,r),pe=new kb(_,ge,Y),re=new eM(E,te,Y,Z),Se=new ex(E,$,te),Ve=new cx(E,$,te),te.programs=Re.programs,_.capabilities=Y,_.extensions=$,_.properties=Q,_.renderLists=Ae,_.shadowMap=pe,_.state=Z,_.info=te}Ne();const Me=new Jb(_,E);this.xr=Me,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const V=$.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){const V=$.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(V){V!==void 0&&(B=V,this.setSize(C,I,!1))},this.getSize=function(V){return V.set(C,I)},this.setSize=function(V,le,ye=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=V,I=le,t.width=Math.floor(V*B),t.height=Math.floor(le*B),ye===!0&&(t.style.width=V+"px",t.style.height=le+"px"),this.setViewport(0,0,V,le)},this.getDrawingBufferSize=function(V){return V.set(C*B,I*B).floor()},this.setDrawingBufferSize=function(V,le,ye){C=V,I=le,B=ye,t.width=Math.floor(V*ye),t.height=Math.floor(le*ye),this.setViewport(0,0,V,le)},this.getCurrentViewport=function(V){return V.copy(b)},this.getViewport=function(V){return V.copy(oe)},this.setViewport=function(V,le,ye,xe){V.isVector4?oe.set(V.x,V.y,V.z,V.w):oe.set(V,le,ye,xe),Z.viewport(b.copy(oe).multiplyScalar(B).round())},this.getScissor=function(V){return V.copy(ae)},this.setScissor=function(V,le,ye,xe){V.isVector4?ae.set(V.x,V.y,V.z,V.w):ae.set(V,le,ye,xe),Z.scissor(M.copy(ae).multiplyScalar(B).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(V){Z.setScissorTest(ee=V)},this.setOpaqueSort=function(V){k=V},this.setTransparentSort=function(V){X=V},this.getClearColor=function(V){return V.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(V=!0,le=!0,ye=!0){let xe=0;if(V){let fe=!1;if(S!==null){const Le=S.texture.format;fe=Le===mu||Le===pu||Le===du}if(fe){const Le=S.texture.type,ze=Le===pi||Le===ys||Le===qr||Le===xs||Le===uu||Le===hu,je=Ie.getClearColor(),$e=Ie.getClearAlpha(),Je=je.r,Ze=je.g,qe=je.b;ze?(h[0]=Je,h[1]=Ze,h[2]=qe,h[3]=$e,E.clearBufferuiv(E.COLOR,0,h)):(d[0]=Je,d[1]=Ze,d[2]=qe,d[3]=$e,E.clearBufferiv(E.COLOR,0,d))}else xe|=E.COLOR_BUFFER_BIT}le&&(xe|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ye&&(xe|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",G,!1),Ae.dispose(),We.dispose(),Q.dispose(),D.dispose(),H.dispose(),ge.dispose(),et.dispose(),re.dispose(),Re.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Pe),Me.removeEventListener("sessionend",He),Ue.stop()};function Ce(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const V=te.autoReset,le=pe.enabled,ye=pe.autoUpdate,xe=pe.needsUpdate,fe=pe.type;Ne(),te.autoReset=V,pe.enabled=le,pe.autoUpdate=ye,pe.needsUpdate=xe,pe.type=fe}function G(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function J(V){const le=V.target;le.removeEventListener("dispose",J),be(le)}function be(V){we(V),Q.remove(V)}function we(V){const le=Q.get(V).programs;le!==void 0&&(le.forEach(function(ye){Re.releaseProgram(ye)}),V.isShaderMaterial&&Re.releaseShaderCache(V))}this.renderBufferDirect=function(V,le,ye,xe,fe,Le){le===null&&(le=_e);const ze=fe.isMesh&&fe.matrixWorld.determinant()<0,je=ur(V,le,ye,xe,fe);Z.setMaterial(xe,ze);let $e=ye.index,Je=1;if(xe.wireframe===!0){if($e=me.getWireframeAttribute(ye),$e===void 0)return;Je=2}const Ze=ye.drawRange,qe=ye.attributes.position;let bt=Ze.start*Je,Pt=(Ze.start+Ze.count)*Je;Le!==null&&(bt=Math.max(bt,Le.start*Je),Pt=Math.min(Pt,(Le.start+Le.count)*Je)),$e!==null?(bt=Math.max(bt,0),Pt=Math.min(Pt,$e.count)):qe!=null&&(bt=Math.max(bt,0),Pt=Math.min(Pt,qe.count));const Dt=Pt-bt;if(Dt<0||Dt===1/0)return;et.setup(fe,xe,je,ye,$e);let wn,vt=Se;if($e!==null&&(wn=ie.get($e),vt=Ve,vt.setIndex(wn)),fe.isMesh)xe.wireframe===!0?(Z.setLineWidth(xe.wireframeLinewidth*N()),vt.setMode(E.LINES)):vt.setMode(E.TRIANGLES);else if(fe.isLine){let Ke=xe.linewidth;Ke===void 0&&(Ke=1),Z.setLineWidth(Ke*N()),fe.isLineSegments?vt.setMode(E.LINES):fe.isLineLoop?vt.setMode(E.LINE_LOOP):vt.setMode(E.LINE_STRIP)}else fe.isPoints?vt.setMode(E.POINTS):fe.isSprite&&vt.setMode(E.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)vt.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if($.get("WEBGL_multi_draw"))vt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{const Ke=fe._multiDrawStarts,qt=fe._multiDrawCounts,_t=fe._multiDrawCount,zn=$e?ie.get($e).bytesPerElement:1,Ts=Q.get(xe).currentProgram.getUniforms();for(let En=0;En<_t;En++)Ts.setValue(E,"_gl_DrawID",En),vt.render(Ke[En]/zn,qt[En])}else if(fe.isInstancedMesh)vt.renderInstances(bt,Dt,fe.count);else if(ye.isInstancedBufferGeometry){const Ke=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,qt=Math.min(ye.instanceCount,Ke);vt.renderInstances(bt,Dt,qt)}else vt.render(bt,Dt)};function W(V,le,ye){V.transparent===!0&&V.side===$n&&V.forceSinglePass===!1?(V.side=xn,V.needsUpdate=!0,ut(V,le,ye),V.side=ns,V.needsUpdate=!0,ut(V,le,ye),V.side=$n):ut(V,le,ye)}this.compile=function(V,le,ye=null){ye===null&&(ye=V),m=We.get(ye),m.init(le),y.push(m),ye.traverseVisible(function(fe){fe.isLight&&fe.layers.test(le.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))}),V!==ye&&V.traverseVisible(function(fe){fe.isLight&&fe.layers.test(le.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))}),m.setupLights();const xe=new Set;return V.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;const Le=fe.material;if(Le)if(Array.isArray(Le))for(let ze=0;ze<Le.length;ze++){const je=Le[ze];W(je,ye,fe),xe.add(je)}else W(Le,ye,fe),xe.add(Le)}),y.pop(),m=null,xe},this.compileAsync=function(V,le,ye=null){const xe=this.compile(V,le,ye);return new Promise(fe=>{function Le(){if(xe.forEach(function(ze){Q.get(ze).currentProgram.isReady()&&xe.delete(ze)}),xe.size===0){fe(V);return}setTimeout(Le,10)}$.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ve=null;function Te(V){ve&&ve(V)}function Pe(){Ue.stop()}function He(){Ue.start()}const Ue=new cp;Ue.setAnimationLoop(Te),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(V){ve=V,Me.setAnimationLoop(V),V===null?Ue.stop():Ue.start()},Me.addEventListener("sessionstart",Pe),Me.addEventListener("sessionend",He),this.render=function(V,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(le),le=Me.getCamera()),V.isScene===!0&&V.onBeforeRender(_,V,le,S),m=We.get(V,y.length),m.init(le),y.push(m),j.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),he.setFromProjectionMatrix(j),ce=this.localClippingEnabled,ne=de.init(this.clippingPlanes,ce),v=Ae.get(V,g.length),v.init(),g.push(v),Me.enabled===!0&&Me.isPresenting===!0){const Le=_.xr.getDepthSensingMesh();Le!==null&&st(Le,le,-1/0,_.sortObjects)}st(V,le,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(k,X),F=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,F&&Ie.addToRenderList(v,V),this.info.render.frame++,ne===!0&&de.beginShadows();const ye=m.state.shadowsArray;pe.render(ye,V,le),ne===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const xe=v.opaque,fe=v.transmissive;if(m.setupLights(),le.isArrayCamera){const Le=le.cameras;if(fe.length>0)for(let ze=0,je=Le.length;ze<je;ze++){const $e=Le[ze];tt(xe,fe,V,$e)}F&&Ie.render(V);for(let ze=0,je=Le.length;ze<je;ze++){const $e=Le[ze];Ye(v,V,$e,$e.viewport)}}else fe.length>0&&tt(xe,fe,V,le),F&&Ie.render(V),Ye(v,V,le);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),V.isScene===!0&&V.onAfterRender(_,V,le),et.resetDefaultState(),R=-1,T=null,y.pop(),y.length>0?(m=y[y.length-1],ne===!0&&de.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function st(V,le,ye,xe){if(V.visible===!1)return;if(V.layers.test(le.layers)){if(V.isGroup)ye=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(le);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||he.intersectsSprite(V)){xe&&ue.setFromMatrixPosition(V.matrixWorld).applyMatrix4(j);const ze=ge.update(V),je=V.material;je.visible&&v.push(V,ze,je,ye,ue.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||he.intersectsObject(V))){const ze=ge.update(V),je=V.material;if(xe&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),ue.copy(V.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ue.copy(ze.boundingSphere.center)),ue.applyMatrix4(V.matrixWorld).applyMatrix4(j)),Array.isArray(je)){const $e=ze.groups;for(let Je=0,Ze=$e.length;Je<Ze;Je++){const qe=$e[Je],bt=je[qe.materialIndex];bt&&bt.visible&&v.push(V,ze,bt,ye,ue.z,qe)}}else je.visible&&v.push(V,ze,je,ye,ue.z,null)}}const Le=V.children;for(let ze=0,je=Le.length;ze<je;ze++)st(Le[ze],le,ye,xe)}function Ye(V,le,ye,xe){const fe=V.opaque,Le=V.transmissive,ze=V.transparent;m.setupLightsView(ye),ne===!0&&de.setGlobalState(_.clippingPlanes,ye),xe&&Z.viewport(b.copy(xe)),fe.length>0&&Tt(fe,le,ye),Le.length>0&&Tt(Le,le,ye),ze.length>0&&Tt(ze,le,ye),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function tt(V,le,ye,xe){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[xe.id]===void 0&&(m.state.transmissionRenderTarget[xe.id]=new Rn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?yn:pi,minFilter:Ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const Le=m.state.transmissionRenderTarget[xe.id],ze=xe.viewport||b;Le.setSize(ze.z,ze.w);const je=_.getRenderTarget();_.setRenderTarget(Le),_.getClearColor(U),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),F&&Ie.render(ye);const $e=_.toneMapping;_.toneMapping=es;const Je=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),m.setupLightsView(xe),ne===!0&&de.setGlobalState(_.clippingPlanes,xe),Tt(V,ye,xe),L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le),$.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let qe=0,bt=le.length;qe<bt;qe++){const Pt=le[qe],Dt=Pt.object,wn=Pt.geometry,vt=Pt.material,Ke=Pt.group;if(vt.side===$n&&Dt.layers.test(xe.layers)){const qt=vt.side;vt.side=xn,vt.needsUpdate=!0,Mt(Dt,ye,xe,wn,vt,Ke),vt.side=qt,vt.needsUpdate=!0,Ze=!0}}Ze===!0&&(L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le))}_.setRenderTarget(je),_.setClearColor(U,O),Je!==void 0&&(xe.viewport=Je),_.toneMapping=$e}function Tt(V,le,ye){const xe=le.isScene===!0?le.overrideMaterial:null;for(let fe=0,Le=V.length;fe<Le;fe++){const ze=V[fe],je=ze.object,$e=ze.geometry,Je=xe===null?ze.material:xe,Ze=ze.group;je.layers.test(ye.layers)&&Mt(je,le,ye,$e,Je,Ze)}}function Mt(V,le,ye,xe,fe,Le){V.onBeforeRender(_,le,ye,xe,fe,Le),V.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),fe.onBeforeRender(_,le,ye,xe,V,Le),fe.transparent===!0&&fe.side===$n&&fe.forceSinglePass===!1?(fe.side=xn,fe.needsUpdate=!0,_.renderBufferDirect(ye,le,xe,fe,V,Le),fe.side=ns,fe.needsUpdate=!0,_.renderBufferDirect(ye,le,xe,fe,V,Le),fe.side=$n):_.renderBufferDirect(ye,le,xe,fe,V,Le),V.onAfterRender(_,le,ye,xe,fe,Le)}function ut(V,le,ye){le.isScene!==!0&&(le=_e);const xe=Q.get(V),fe=m.state.lights,Le=m.state.shadowsArray,ze=fe.state.version,je=Re.getParameters(V,fe.state,Le,le,ye),$e=Re.getProgramCacheKey(je);let Je=xe.programs;xe.environment=V.isMeshStandardMaterial?le.environment:null,xe.fog=le.fog,xe.envMap=(V.isMeshStandardMaterial?H:D).get(V.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&V.envMap===null?le.environmentRotation:V.envMapRotation,Je===void 0&&(V.addEventListener("dispose",J),Je=new Map,xe.programs=Je);let Ze=Je.get($e);if(Ze!==void 0){if(xe.currentProgram===Ze&&xe.lightsStateVersion===ze)return vi(V,je),Ze}else je.uniforms=Re.getUniforms(V),V.onBeforeCompile(je,_),Ze=Re.acquireProgram(je,$e),Je.set($e,Ze),xe.uniforms=je.uniforms;const qe=xe.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(qe.clippingPlanes=de.uniform),vi(V,je),xe.needsLights=Ua(V),xe.lightsStateVersion=ze,xe.needsLights&&(qe.ambientLightColor.value=fe.state.ambient,qe.lightProbe.value=fe.state.probe,qe.directionalLights.value=fe.state.directional,qe.directionalLightShadows.value=fe.state.directionalShadow,qe.spotLights.value=fe.state.spot,qe.spotLightShadows.value=fe.state.spotShadow,qe.rectAreaLights.value=fe.state.rectArea,qe.ltc_1.value=fe.state.rectAreaLTC1,qe.ltc_2.value=fe.state.rectAreaLTC2,qe.pointLights.value=fe.state.point,qe.pointLightShadows.value=fe.state.pointShadow,qe.hemisphereLights.value=fe.state.hemi,qe.directionalShadowMap.value=fe.state.directionalShadowMap,qe.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,qe.spotShadowMap.value=fe.state.spotShadowMap,qe.spotLightMatrix.value=fe.state.spotLightMatrix,qe.spotLightMap.value=fe.state.spotLightMap,qe.pointShadowMap.value=fe.state.pointShadowMap,qe.pointShadowMatrix.value=fe.state.pointShadowMatrix),xe.currentProgram=Ze,xe.uniformsList=null,Ze}function wt(V){if(V.uniformsList===null){const le=V.currentProgram.getUniforms();V.uniformsList=Ko.seqWithValue(le.seq,V.uniforms)}return V.uniformsList}function vi(V,le){const ye=Q.get(V);ye.outputColorSpace=le.outputColorSpace,ye.batching=le.batching,ye.batchingColor=le.batchingColor,ye.instancing=le.instancing,ye.instancingColor=le.instancingColor,ye.instancingMorph=le.instancingMorph,ye.skinning=le.skinning,ye.morphTargets=le.morphTargets,ye.morphNormals=le.morphNormals,ye.morphColors=le.morphColors,ye.morphTargetsCount=le.morphTargetsCount,ye.numClippingPlanes=le.numClippingPlanes,ye.numIntersection=le.numClipIntersection,ye.vertexAlphas=le.vertexAlphas,ye.vertexTangents=le.vertexTangents,ye.toneMapping=le.toneMapping}function ur(V,le,ye,xe,fe){le.isScene!==!0&&(le=_e),L.resetTextureUnits();const Le=le.fog,ze=xe.isMeshStandardMaterial?le.environment:null,je=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Fi,$e=(xe.isMeshStandardMaterial?H:D).get(xe.envMap||ze),Je=xe.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,Ze=!!ye.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),qe=!!ye.morphAttributes.position,bt=!!ye.morphAttributes.normal,Pt=!!ye.morphAttributes.color;let Dt=es;xe.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Dt=_.toneMapping);const wn=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,vt=wn!==void 0?wn.length:0,Ke=Q.get(xe),qt=m.state.lights;if(ne===!0&&(ce===!0||V!==T)){const Dn=V===T&&xe.id===R;de.setState(xe,V,Dn)}let _t=!1;xe.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==qt.state.version||Ke.outputColorSpace!==je||fe.isBatchedMesh&&Ke.batching===!1||!fe.isBatchedMesh&&Ke.batching===!0||fe.isBatchedMesh&&Ke.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&Ke.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&Ke.instancing===!1||!fe.isInstancedMesh&&Ke.instancing===!0||fe.isSkinnedMesh&&Ke.skinning===!1||!fe.isSkinnedMesh&&Ke.skinning===!0||fe.isInstancedMesh&&Ke.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&Ke.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&Ke.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&Ke.instancingMorph===!1&&fe.morphTexture!==null||Ke.envMap!==$e||xe.fog===!0&&Ke.fog!==Le||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==de.numPlanes||Ke.numIntersection!==de.numIntersection)||Ke.vertexAlphas!==Je||Ke.vertexTangents!==Ze||Ke.morphTargets!==qe||Ke.morphNormals!==bt||Ke.morphColors!==Pt||Ke.toneMapping!==Dt||Ke.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,Ke.__version=xe.version);let zn=Ke.currentProgram;_t===!0&&(zn=ut(xe,le,fe));let Ts=!1,En=!1,Oa=!1;const Nt=zn.getUniforms(),Bi=Ke.uniforms;if(Z.useProgram(zn.program)&&(Ts=!0,En=!0,Oa=!0),xe.id!==R&&(R=xe.id,En=!0),Ts||T!==V){Y.reverseDepthBuffer?(z.copy(V.projectionMatrix),G0(z),W0(z),Nt.setValue(E,"projectionMatrix",z)):Nt.setValue(E,"projectionMatrix",V.projectionMatrix),Nt.setValue(E,"viewMatrix",V.matrixWorldInverse);const Dn=Nt.map.cameraPosition;Dn!==void 0&&Dn.setValue(E,se.setFromMatrixPosition(V.matrixWorld)),Y.logarithmicDepthBuffer&&Nt.setValue(E,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&Nt.setValue(E,"isOrthographic",V.isOrthographicCamera===!0),T!==V&&(T=V,En=!0,Oa=!0)}if(fe.isSkinnedMesh){Nt.setOptional(E,fe,"bindMatrix"),Nt.setOptional(E,fe,"bindMatrixInverse");const Dn=fe.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Nt.setValue(E,"boneTexture",Dn.boneTexture,L))}fe.isBatchedMesh&&(Nt.setOptional(E,fe,"batchingTexture"),Nt.setValue(E,"batchingTexture",fe._matricesTexture,L),Nt.setOptional(E,fe,"batchingIdTexture"),Nt.setValue(E,"batchingIdTexture",fe._indirectTexture,L),Nt.setOptional(E,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Nt.setValue(E,"batchingColorTexture",fe._colorsTexture,L));const Fa=ye.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0)&&ke.update(fe,ye,zn),(En||Ke.receiveShadow!==fe.receiveShadow)&&(Ke.receiveShadow=fe.receiveShadow,Nt.setValue(E,"receiveShadow",fe.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(Bi.envMap.value=$e,Bi.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&le.environment!==null&&(Bi.envMapIntensity.value=le.environmentIntensity),En&&(Nt.setValue(E,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&_i(Bi,Oa),Le&&xe.fog===!0&&Ee.refreshFogUniforms(Bi,Le),Ee.refreshMaterialUniforms(Bi,xe,B,I,m.state.transmissionRenderTarget[V.id]),Ko.upload(E,wt(Ke),Bi,L)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Ko.upload(E,wt(Ke),Bi,L),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&Nt.setValue(E,"center",fe.center),Nt.setValue(E,"modelViewMatrix",fe.modelViewMatrix),Nt.setValue(E,"normalMatrix",fe.normalMatrix),Nt.setValue(E,"modelMatrix",fe.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){const Dn=xe.uniformsGroups;for(let Ba=0,Ap=Dn.length;Ba<Ap;Ba++){const Iu=Dn[Ba];re.update(Iu,zn),re.bind(Iu,zn)}}return zn}function _i(V,le){V.ambientLightColor.needsUpdate=le,V.lightProbe.needsUpdate=le,V.directionalLights.needsUpdate=le,V.directionalLightShadows.needsUpdate=le,V.pointLights.needsUpdate=le,V.pointLightShadows.needsUpdate=le,V.spotLights.needsUpdate=le,V.spotLightShadows.needsUpdate=le,V.rectAreaLights.needsUpdate=le,V.hemisphereLights.needsUpdate=le}function Ua(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(V,le,ye){Q.get(V.texture).__webglTexture=le,Q.get(V.depthTexture).__webglTexture=ye;const xe=Q.get(V);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=ye===void 0,xe.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(V,le){const ye=Q.get(V);ye.__webglFramebuffer=le,ye.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(V,le=0,ye=0){S=V,A=le,w=ye;let xe=!0,fe=null,Le=!1,ze=!1;if(V){const $e=Q.get(V);if($e.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(E.FRAMEBUFFER,null),xe=!1;else if($e.__webglFramebuffer===void 0)L.setupRenderTarget(V);else if($e.__hasExternalTextures)L.rebindTextures(V,Q.get(V.texture).__webglTexture,Q.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){const qe=V.depthTexture;if($e.__boundDepthTexture!==qe){if(qe!==null&&Q.has(qe)&&(V.width!==qe.image.width||V.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(V)}}const Je=V.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ze=!0);const Ze=Q.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Ze[le])?fe=Ze[le][ye]:fe=Ze[le],Le=!0):V.samples>0&&L.useMultisampledRTT(V)===!1?fe=Q.get(V).__webglMultisampledFramebuffer:Array.isArray(Ze)?fe=Ze[ye]:fe=Ze,b.copy(V.viewport),M.copy(V.scissor),P=V.scissorTest}else b.copy(oe).multiplyScalar(B).floor(),M.copy(ae).multiplyScalar(B).floor(),P=ee;if(Z.bindFramebuffer(E.FRAMEBUFFER,fe)&&xe&&Z.drawBuffers(V,fe),Z.viewport(b),Z.scissor(M),Z.setScissorTest(P),Le){const $e=Q.get(V.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+le,$e.__webglTexture,ye)}else if(ze){const $e=Q.get(V.texture),Je=le||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,$e.__webglTexture,ye||0,Je)}R=-1},this.readRenderTargetPixels=function(V,le,ye,xe,fe,Le,ze){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Q.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&ze!==void 0&&(je=je[ze]),je){Z.bindFramebuffer(E.FRAMEBUFFER,je);try{const $e=V.texture,Je=$e.format,Ze=$e.type;if(!Y.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=V.width-xe&&ye>=0&&ye<=V.height-fe&&E.readPixels(le,ye,xe,fe,Xe.convert(Je),Xe.convert(Ze),Le)}finally{const $e=S!==null?Q.get(S).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(V,le,ye,xe,fe,Le,ze){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Q.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&ze!==void 0&&(je=je[ze]),je){const $e=V.texture,Je=$e.format,Ze=$e.type;if(!Y.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(le>=0&&le<=V.width-xe&&ye>=0&&ye<=V.height-fe){Z.bindFramebuffer(E.FRAMEBUFFER,je);const qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,qe),E.bufferData(E.PIXEL_PACK_BUFFER,Le.byteLength,E.STREAM_READ),E.readPixels(le,ye,xe,fe,Xe.convert(Je),Xe.convert(Ze),0);const bt=S!==null?Q.get(S).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,bt);const Pt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await H0(E,Pt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Le),E.deleteBuffer(qe),E.deleteSync(Pt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(V,le=null,ye=0){V.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),le=arguments[0]||null,V=arguments[1]);const xe=Math.pow(2,-ye),fe=Math.floor(V.image.width*xe),Le=Math.floor(V.image.height*xe),ze=le!==null?le.x:0,je=le!==null?le.y:0;L.setTexture2D(V,0),E.copyTexSubImage2D(E.TEXTURE_2D,ye,0,0,ze,je,fe,Le),Z.unbindTexture()},this.copyTextureToTexture=function(V,le,ye=null,xe=null,fe=0){V.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,V=arguments[1],le=arguments[2],fe=arguments[3]||0,ye=null);let Le,ze,je,$e,Je,Ze;ye!==null?(Le=ye.max.x-ye.min.x,ze=ye.max.y-ye.min.y,je=ye.min.x,$e=ye.min.y):(Le=V.image.width,ze=V.image.height,je=0,$e=0),xe!==null?(Je=xe.x,Ze=xe.y):(Je=0,Ze=0);const qe=Xe.convert(le.format),bt=Xe.convert(le.type);L.setTexture2D(le,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,le.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,le.unpackAlignment);const Pt=E.getParameter(E.UNPACK_ROW_LENGTH),Dt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),wn=E.getParameter(E.UNPACK_SKIP_PIXELS),vt=E.getParameter(E.UNPACK_SKIP_ROWS),Ke=E.getParameter(E.UNPACK_SKIP_IMAGES),qt=V.isCompressedTexture?V.mipmaps[fe]:V.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,qt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,qt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,je),E.pixelStorei(E.UNPACK_SKIP_ROWS,$e),V.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,fe,Je,Ze,Le,ze,qe,bt,qt.data):V.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,fe,Je,Ze,qt.width,qt.height,qe,qt.data):E.texSubImage2D(E.TEXTURE_2D,fe,Je,Ze,Le,ze,qe,bt,qt),E.pixelStorei(E.UNPACK_ROW_LENGTH,Pt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Dt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,wn),E.pixelStorei(E.UNPACK_SKIP_ROWS,vt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ke),fe===0&&le.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(V,le,ye=null,xe=null,fe=0){V.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ye=arguments[0]||null,xe=arguments[1]||null,V=arguments[2],le=arguments[3],fe=arguments[4]||0);let Le,ze,je,$e,Je,Ze,qe,bt,Pt;const Dt=V.isCompressedTexture?V.mipmaps[fe]:V.image;ye!==null?(Le=ye.max.x-ye.min.x,ze=ye.max.y-ye.min.y,je=ye.max.z-ye.min.z,$e=ye.min.x,Je=ye.min.y,Ze=ye.min.z):(Le=Dt.width,ze=Dt.height,je=Dt.depth,$e=0,Je=0,Ze=0),xe!==null?(qe=xe.x,bt=xe.y,Pt=xe.z):(qe=0,bt=0,Pt=0);const wn=Xe.convert(le.format),vt=Xe.convert(le.type);let Ke;if(le.isData3DTexture)L.setTexture3D(le,0),Ke=E.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)L.setTexture2DArray(le,0),Ke=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,le.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,le.unpackAlignment);const qt=E.getParameter(E.UNPACK_ROW_LENGTH),_t=E.getParameter(E.UNPACK_IMAGE_HEIGHT),zn=E.getParameter(E.UNPACK_SKIP_PIXELS),Ts=E.getParameter(E.UNPACK_SKIP_ROWS),En=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Dt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Dt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,$e),E.pixelStorei(E.UNPACK_SKIP_ROWS,Je),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ze),V.isDataTexture||V.isData3DTexture?E.texSubImage3D(Ke,fe,qe,bt,Pt,Le,ze,je,wn,vt,Dt.data):le.isCompressedArrayTexture?E.compressedTexSubImage3D(Ke,fe,qe,bt,Pt,Le,ze,je,wn,Dt.data):E.texSubImage3D(Ke,fe,qe,bt,Pt,Le,ze,je,wn,vt,Dt),E.pixelStorei(E.UNPACK_ROW_LENGTH,qt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_t),E.pixelStorei(E.UNPACK_SKIP_PIXELS,zn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ts),E.pixelStorei(E.UNPACK_SKIP_IMAGES,En),fe===0&&le.generateMipmaps&&E.generateMipmap(Ke),Z.unbindTexture()},this.initRenderTarget=function(V){Q.get(V).__webglFramebuffer===void 0&&L.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?L.setTextureCube(V,0):V.isData3DTexture?L.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?L.setTexture2DArray(V,0):L.setTexture2D(V,0),Z.unbindTexture()},this.resetState=function(){A=0,w=0,S=null,Z.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===_u?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===Pa?"display-p3":"srgb"}}class pp extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Da extends un{constructor(e=null,t=1,i=1,s,o,u,a,r,c=Yt,p=Yt,l,f){super(null,u,a,r,c,p,s,o,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nf extends Fn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new ht,sf=new ht,Io=[],rf=new Ss,nM=new ht,br=new pt,Mr=new ar;class iM extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),rf.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(rf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Mr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,u=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[u+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),e.ray.intersectsSphere(Mr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Gs),sf.multiplyMatrices(i,Gs),br.matrixWorld=sf,br.raycast(e,Io);for(let u=0,a=Io.length;u<a;u++){const r=Io[u];r.instanceId=o,r.object=this,t.push(r)}Io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,fu,Pn));const o=this.morphTexture.source.data.data;let u=0;for(let c=0;c<i.length;c++)u+=i[c];const a=this.geometry.morphTargetsRelative?1:1-u,r=s*e;o[r]=a,o.set(i,r+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class sM extends ws{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const of=new ht,Vc=new tp,Lo=new ar,No=new K;class rM extends Ht{constructor(e=new zt,t=new sM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=o,e.ray.intersectsSphere(Lo)===!1)return;of.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(of);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),r=a*a,c=i.index,l=i.attributes.position;if(c!==null){const f=Math.max(0,u.start),h=Math.min(c.count,u.start+u.count);for(let d=f,v=h;d<v;d++){const m=c.getX(d);No.fromBufferAttribute(l,m),af(No,m,r,s,e,t,this)}}else{const f=Math.max(0,u.start),h=Math.min(l.count,u.start+u.count);for(let d=f,v=h;d<v;d++)No.fromBufferAttribute(l,d),af(No,d,r,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=s.length;o<u;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function af(n,e,t,i,s,o,u){const a=Vc.distanceSqToPoint(n);if(a<t){const r=new K;Vc.closestPointToPoint(n,r),r.applyMatrix4(i);const c=s.ray.origin.distanceTo(r);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:r,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class mp extends un{constructor(e,t,i,s,o,u,a,r,c){super(e,t,i,s,o,u,a,r,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),o=0;t.push(0);for(let u=1;u<=e;u++)i=this.getPoint(u/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const o=i.length;let u;t?u=t:u=e*i[o-1];let a=0,r=o-1,c;for(;a<=r;)if(s=Math.floor(a+(r-a)/2),c=i[s]-u,c<0)a=s+1;else if(c>0)r=s-1;else{r=s;break}if(s=r,i[s]===u)return s/(o-1);const p=i[s],f=i[s+1]-p,h=(u-p)/f;return(s+h)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const u=this.getPoint(s),a=this.getPoint(o),r=t||(u.isVector2?new Be:new K);return r.copy(a).sub(u).normalize(),r}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new K,s=[],o=[],u=[],a=new K,r=new ht;for(let h=0;h<=e;h++){const d=h/e;s[h]=this.getTangentAt(d,new K)}o[0]=new K,u[0]=new K;let c=Number.MAX_VALUE;const p=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);p<=c&&(c=p,i.set(1,0,0)),l<=c&&(c=l,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),u[0].crossVectors(s[0],o[0]);for(let h=1;h<=e;h++){if(o[h]=o[h-1].clone(),u[h]=u[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const d=Math.acos(kt(s[h-1].dot(s[h]),-1,1));o[h].applyMatrix4(r.makeRotationAxis(a,d))}u[h].crossVectors(s[h],o[h])}if(t===!0){let h=Math.acos(kt(o[0].dot(o[e]),-1,1));h/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(h=-h);for(let d=1;d<=e;d++)o[d].applyMatrix4(r.makeRotationAxis(s[d],h*d)),u[d].crossVectors(s[d],o[d])}return{tangents:s,normals:o,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class wu extends gi{constructor(e=0,t=0,i=1,s=1,o=0,u=Math.PI*2,a=!1,r=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=u,this.aClockwise=a,this.aRotation=r}getPoint(e,t=new Be){const i=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const u=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(u?o=0:o=s),this.aClockwise===!0&&!u&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let r=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const p=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=r-this.aX,h=c-this.aY;r=f*p-h*l+this.aX,c=f*l+h*p+this.aY}return i.set(r,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class oM extends wu{constructor(e,t,i,s,o,u){super(e,t,i,i,s,o,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Eu(){let n=0,e=0,t=0,i=0;function s(o,u,a,r){n=o,e=a,t=-3*o+3*u-2*a-r,i=2*o-2*u+a+r}return{initCatmullRom:function(o,u,a,r,c){s(u,a,c*(a-o),c*(r-u))},initNonuniformCatmullRom:function(o,u,a,r,c,p,l){let f=(u-o)/c-(a-o)/(c+p)+(a-u)/p,h=(a-u)/p-(r-u)/(p+l)+(r-a)/l;f*=p,h*=p,s(u,a,f,h)},calc:function(o){const u=o*o,a=u*o;return n+e*o+t*u+i*a}}}const Uo=new K,Rl=new Eu,Dl=new Eu,Il=new Eu;class Kr extends gi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new K){const i=t,s=this.points,o=s.length,u=(o-(this.closed?0:1))*e;let a=Math.floor(u),r=u-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:r===0&&a===o-1&&(a=o-2,r=1);let c,p;this.closed||a>0?c=s[(a-1)%o]:(Uo.subVectors(s[0],s[1]).add(s[0]),c=Uo);const l=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?p=s[(a+2)%o]:(Uo.subVectors(s[o-1],s[o-2]).add(s[o-1]),p=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let d=Math.pow(c.distanceToSquared(l),h),v=Math.pow(l.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(p),h);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Rl.initNonuniformCatmullRom(c.x,l.x,f.x,p.x,d,v,m),Dl.initNonuniformCatmullRom(c.y,l.y,f.y,p.y,d,v,m),Il.initNonuniformCatmullRom(c.z,l.z,f.z,p.z,d,v,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,l.x,f.x,p.x,this.tension),Dl.initCatmullRom(c.y,l.y,f.y,p.y,this.tension),Il.initCatmullRom(c.z,l.z,f.z,p.z,this.tension));return i.set(Rl.calc(r),Dl.calc(r),Il.calc(r)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new K().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function lf(n,e,t,i,s){const o=(i-e)*.5,u=(s-t)*.5,a=n*n,r=n*a;return(2*t-2*i+o+u)*r+(-3*t+3*i-2*o-u)*a+o*n+t}function aM(n,e){const t=1-n;return t*t*e}function lM(n,e){return 2*(1-n)*n*e}function cM(n,e){return n*n*e}function zr(n,e,t,i){return aM(n,e)+lM(n,t)+cM(n,i)}function uM(n,e){const t=1-n;return t*t*t*e}function hM(n,e){const t=1-n;return 3*t*t*n*e}function fM(n,e){return 3*(1-n)*n*n*e}function dM(n,e){return n*n*n*e}function kr(n,e,t,i,s){return uM(n,e)+hM(n,t)+fM(n,i)+dM(n,s)}class gp extends gi{constructor(e=new Be,t=new Be,i=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Be){const i=t,s=this.v0,o=this.v1,u=this.v2,a=this.v3;return i.set(kr(e,s.x,o.x,u.x,a.x),kr(e,s.y,o.y,u.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pM extends gi{constructor(e=new K,t=new K,i=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new K){const i=t,s=this.v0,o=this.v1,u=this.v2,a=this.v3;return i.set(kr(e,s.x,o.x,u.x,a.x),kr(e,s.y,o.y,u.y,a.y),kr(e,s.z,o.z,u.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vp extends gi{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mM extends gi{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _p extends gi{constructor(e=new Be,t=new Be,i=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Be){const i=t,s=this.v0,o=this.v1,u=this.v2;return i.set(zr(e,s.x,o.x,u.x),zr(e,s.y,o.y,u.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yp extends gi{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){const i=t,s=this.v0,o=this.v1,u=this.v2;return i.set(zr(e,s.x,o.x,u.x),zr(e,s.y,o.y,u.y),zr(e,s.z,o.z,u.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xp extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const i=t,s=this.points,o=(s.length-1)*e,u=Math.floor(o),a=o-u,r=s[u===0?u:u-1],c=s[u],p=s[u>s.length-2?s.length-1:u+1],l=s[u>s.length-3?s.length-1:u+2];return i.set(lf(a,r.x,c.x,p.x,l.x),lf(a,r.y,c.y,p.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Be().fromArray(s))}return this}}var Hc=Object.freeze({__proto__:null,ArcCurve:oM,CatmullRomCurve3:Kr,CubicBezierCurve:gp,CubicBezierCurve3:pM,EllipseCurve:wu,LineCurve:vp,LineCurve3:mM,QuadraticBezierCurve:_p,QuadraticBezierCurve3:yp,SplineCurve:xp});class gM extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const u=s[o]-i,a=this.curves[o],r=a.getLength(),c=r===0?0:1-u/r;return a.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const u=o[s],a=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,r=u.getPoints(a);for(let c=0;c<r.length;c++){const p=r[c];i&&i.equals(p)||(t.push(p),i=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Hc[s.type]().fromJSON(s))}return this}}class vM extends gM{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new vp(this.currentPoint.clone(),new Be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const o=new _p(this.currentPoint.clone(),new Be(e,t),new Be(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,u){const a=new gp(this.currentPoint.clone(),new Be(e,t),new Be(i,s),new Be(o,u));return this.curves.push(a),this.currentPoint.set(o,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new xp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,u){const a=this.currentPoint.x,r=this.currentPoint.y;return this.absarc(e+a,t+r,i,s,o,u),this}absarc(e,t,i,s,o,u){return this.absellipse(e,t,i,i,s,o,u),this}ellipse(e,t,i,s,o,u,a,r){const c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,i,s,o,u,a,r),this}absellipse(e,t,i,s,o,u,a,r){const c=new wu(e,t,i,s,o,u,a,r);if(this.curves.length>0){const l=c.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(c);const p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tu extends zt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);const o=[],u=[],a=[],r=[],c=[],p=1/t,l=new K,f=new Be,h=new K,d=new K,v=new K;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),r.push(h.x,h.y,h.z);break;case e.length-1:r.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,d.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),r.push(h.x,h.y,h.z),v.copy(d)}for(let y=0;y<=t;y++){const _=i+y*p*s,x=Math.sin(_),A=Math.cos(_);for(let w=0;w<=e.length-1;w++){l.x=e[w].x*x,l.y=e[w].y,l.z=e[w].x*A,u.push(l.x,l.y,l.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);const S=r[3*w+0]*x,R=r[3*w+1],T=r[3*w+0]*A;c.push(S,R,T)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,A=x,w=x+e.length,S=x+e.length+1,R=x+1;o.push(A,w,R),o.push(S,R,w)}this.setIndex(o),this.setAttribute("position",new lt(u,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.points,e.segments,e.phiStart,e.phiLength)}}class Au extends Tu{constructor(e=1,t=1,i=4,s=8){const o=new vM;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new Au(e.radius,e.length,e.capSegments,e.radialSegments)}}class pa extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],u=[],a=[],r=[],c=new K,p=new Be;u.push(0,0,0),a.push(0,0,1),r.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const h=i+l/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),u.push(c.x,c.y,c.z),a.push(0,0,1),p.x=(u[f]/e+1)/2,p.y=(u[f+1]/e+1)/2,r.push(p.x,p.y)}for(let l=1;l<=t;l++)o.push(l,l+1,0);this.setIndex(o),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(r,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gn extends zt{constructor(e=1,t=1,i=1,s=32,o=1,u=!1,a=0,r=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:u,thetaStart:a,thetaLength:r};const c=this;s=Math.floor(s),o=Math.floor(o);const p=[],l=[],f=[],h=[];let d=0;const v=[],m=i/2;let g=0;y(),u===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(p),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(h,2));function y(){const x=new K,A=new K;let w=0;const S=(t-e)/i;for(let R=0;R<=o;R++){const T=[],b=R/o,M=b*(t-e)+e;for(let P=0;P<=s;P++){const U=P/s,O=U*r+a,C=Math.sin(O),I=Math.cos(O);A.x=M*C,A.y=-b*i+m,A.z=M*I,l.push(A.x,A.y,A.z),x.set(C,S,I).normalize(),f.push(x.x,x.y,x.z),h.push(U,1-b),T.push(d++)}v.push(T)}for(let R=0;R<s;R++)for(let T=0;T<o;T++){const b=v[T][R],M=v[T+1][R],P=v[T+1][R+1],U=v[T][R+1];e>0&&(p.push(b,M,U),w+=3),t>0&&(p.push(M,P,U),w+=3)}c.addGroup(g,w,0),g+=w}function _(x){const A=d,w=new Be,S=new K;let R=0;const T=x===!0?e:t,b=x===!0?1:-1;for(let P=1;P<=s;P++)l.push(0,m*b,0),f.push(0,b,0),h.push(.5,.5),d++;const M=d;for(let P=0;P<=s;P++){const O=P/s*r+a,C=Math.cos(O),I=Math.sin(O);S.x=T*I,S.y=m*b,S.z=T*C,l.push(S.x,S.y,S.z),f.push(0,b,0),w.x=C*.5+.5,w.y=I*.5*b+.5,h.push(w.x,w.y),d++}for(let P=0;P<s;P++){const U=A+P,O=M+P;x===!0?p.push(O,O+1,U):p.push(O+1,O,U),R+=3}c.addGroup(g,R,x===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cu extends zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],u=[];a(s),c(i),p(),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(o.slice(),3)),this.setAttribute("uv",new lt(u,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new K,x=new K,A=new K;for(let w=0;w<t.length;w+=3)h(t[w+0],_),h(t[w+1],x),h(t[w+2],A),r(_,x,A,y)}function r(y,_,x,A){const w=A+1,S=[];for(let R=0;R<=w;R++){S[R]=[];const T=y.clone().lerp(x,R/w),b=_.clone().lerp(x,R/w),M=w-R;for(let P=0;P<=M;P++)P===0&&R===w?S[R][P]=T:S[R][P]=T.clone().lerp(b,P/M)}for(let R=0;R<w;R++)for(let T=0;T<2*(w-R)-1;T++){const b=Math.floor(T/2);T%2===0?(f(S[R][b+1]),f(S[R+1][b]),f(S[R][b])):(f(S[R][b+1]),f(S[R+1][b+1]),f(S[R+1][b]))}}function c(y){const _=new K;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(y),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function p(){const y=new K;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];const x=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;u.push(x,1-A)}d(),l()}function l(){for(let y=0;y<u.length;y+=6){const _=u[y+0],x=u[y+2],A=u[y+4],w=Math.max(_,x,A),S=Math.min(_,x,A);w>.9&&S<.1&&(_<.2&&(u[y+0]+=1),x<.2&&(u[y+2]+=1),A<.2&&(u[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function h(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function d(){const y=new K,_=new K,x=new K,A=new K,w=new Be,S=new Be,R=new Be;for(let T=0,b=0;T<o.length;T+=9,b+=6){y.set(o[T+0],o[T+1],o[T+2]),_.set(o[T+3],o[T+4],o[T+5]),x.set(o[T+6],o[T+7],o[T+8]),w.set(u[b+0],u[b+1]),S.set(u[b+2],u[b+3]),R.set(u[b+4],u[b+5]),A.copy(y).add(_).add(x).divideScalar(3);const M=m(A);v(w,b+0,y,M),v(S,b+2,_,M),v(R,b+4,x,M)}}function v(y,_,x,A){A<0&&y.x===1&&(u[_]=y.x-1),x.x===0&&x.z===0&&(u[_]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.vertices,e.indices,e.radius,e.details)}}class Ia extends Cu{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ia(e.radius,e.detail)}}class Pu extends zt{constructor(e=.5,t=1,i=32,s=1,o=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:u},i=Math.max(3,i),s=Math.max(1,s);const a=[],r=[],c=[],p=[];let l=e;const f=(t-e)/s,h=new K,d=new Be;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const g=o+m/i*u;h.x=l*Math.cos(g),h.y=l*Math.sin(g),r.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(h.x/t+1)/2,d.y=(h.y/t+1)/2,p.push(d.x,d.y)}l+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let g=0;g<i;g++){const y=g+m,_=y,x=y+i+1,A=y+i+2,w=y+1;a.push(_,x,w),a.push(x,A,w)}}this.setIndex(a),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zs extends zt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,u=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:u,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const r=Math.min(u+a,Math.PI);let c=0;const p=[],l=new K,f=new K,h=[],d=[],v=[],m=[];for(let g=0;g<=i;g++){const y=[],_=g/i;let x=0;g===0&&u===0?x=.5/t:g===i&&r===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const w=A/t;l.x=-e*Math.cos(s+w*o)*Math.sin(u+_*a),l.y=e*Math.cos(u+_*a),l.z=e*Math.sin(s+w*o)*Math.sin(u+_*a),d.push(l.x,l.y,l.z),f.copy(l).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-_),y.push(c++)}p.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){const _=p[g][y+1],x=p[g][y],A=p[g+1][y],w=p[g+1][y+1];(g!==0||u>0)&&h.push(_,x,w),(g!==i-1||r<Math.PI)&&h.push(x,A,w)}this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ma extends zt{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const u=[],a=[],r=[],c=[],p=new K,l=new K,f=new K;for(let h=0;h<=i;h++)for(let d=0;d<=s;d++){const v=d/s*o,m=h/i*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(v),l.y=(e+t*Math.cos(m))*Math.sin(v),l.z=t*Math.sin(m),a.push(l.x,l.y,l.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),f.subVectors(l,p).normalize(),r.push(f.x,f.y,f.z),c.push(d/s),c.push(h/i)}for(let h=1;h<=i;h++)for(let d=1;d<=s;d++){const v=(s+1)*h+d-1,m=(s+1)*(h-1)+d-1,g=(s+1)*(h-1)+d,y=(s+1)*h+d;u.push(v,m,y),u.push(m,g,y)}this.setIndex(u),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rr extends zt{constructor(e=new yp(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};const u=e.computeFrenetFrames(t,o);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const a=new K,r=new K,c=new Be;let p=new K;const l=[],f=[],h=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(h,2));function v(){for(let _=0;_<t;_++)m(_);m(o===!1?t:0),y(),g()}function m(_){p=e.getPointAt(_/t,p);const x=u.normals[_],A=u.binormals[_];for(let w=0;w<=s;w++){const S=w/s*Math.PI*2,R=Math.sin(S),T=-Math.cos(S);r.x=T*x.x+R*A.x,r.y=T*x.y+R*A.y,r.z=T*x.z+R*A.z,r.normalize(),f.push(r.x,r.y,r.z),a.x=p.x+i*r.x,a.y=p.y+i*r.y,a.z=p.z+i*r.z,l.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){const A=(s+1)*(_-1)+(x-1),w=(s+1)*_+(x-1),S=(s+1)*_+x,R=(s+1)*(_-1)+x;d.push(A,w,R),d.push(w,S,R)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rr(new Hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class _M extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jt extends ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qs extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yM extends ws{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}const cf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class xM{constructor(e,t,i){const s=this;let o=!1,u=0,a=0,r;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(p){a++,o===!1&&s.onStart!==void 0&&s.onStart(p,u,a),o=!0},this.itemEnd=function(p){u++,s.onProgress!==void 0&&s.onProgress(p,u,a),u===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return r?r(p):p},this.setURLModifier=function(p){return r=p,this},this.addHandler=function(p,l){return c.push(p,l),this},this.removeHandler=function(p){const l=c.indexOf(p);return l!==-1&&c.splice(l,2),this},this.getHandler=function(p){for(let l=0,f=c.length;l<f;l+=2){const h=c[l],d=c[l+1];if(h.global&&(h.lastIndex=0),h.test(p))return d}return null}}}const bM=new xM;class Ru{constructor(e){this.manager=e!==void 0?e:bM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ru.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ei={};class MM extends Error{constructor(e,t){super(e),this.response=t}}class SM extends Ru{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=cf.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:i,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:i,onError:s});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,r=this.responseType;fetch(u).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const p=Ei[e],l=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){l.read().then(({done:_,value:x})=>{if(_)g.close();else{v+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:h});for(let w=0,S=p.length;w<S;w++){const R=p[w];R.onProgress&&R.onProgress(A)}g.enqueue(x),y()}},_=>{g.error(_)})}}});return new Response(m)}else throw new MM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(r){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(p=>new DOMParser().parseFromString(p,a));case"json":return c.json();default:if(a===void 0)return c.text();{const l=/charset="?([^;"\s]*)"?/i.exec(a),f=l&&l[1]?l[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(d=>h.decode(d))}}}).then(c=>{cf.add(e,c);const p=Ei[e];delete Ei[e];for(let l=0,f=p.length;l<f;l++){const h=p[l];h.onLoad&&h.onLoad(c)}}).catch(c=>{const p=Ei[e];if(p===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let l=0,f=p.length;l<f;l++){const h=p[l];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class wM extends Ru{constructor(e){super(e)}load(e,t,i,s){const o=this,u=new Da,a=new SM(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(r){let c;try{c=o.parse(r)}catch(p){if(s!==void 0)s(p);else{console.error(p);return}}c.image!==void 0?u.image=c.image:c.data!==void 0&&(u.image.width=c.width,u.image.height=c.height,u.image.data=c.data),u.wrapS=c.wrapS!==void 0?c.wrapS:Li,u.wrapT=c.wrapT!==void 0?c.wrapT:Li,u.magFilter=c.magFilter!==void 0?c.magFilter:ln,u.minFilter=c.minFilter!==void 0?c.minFilter:ln,u.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(u.colorSpace=c.colorSpace),c.flipY!==void 0&&(u.flipY=c.flipY),c.format!==void 0&&(u.format=c.format),c.type!==void 0&&(u.type=c.type),c.mipmaps!==void 0&&(u.mipmaps=c.mipmaps,u.minFilter=Ji),c.mipmapCount===1&&(u.minFilter=ln),c.generateMipmaps!==void 0&&(u.generateMipmaps=c.generateMipmaps),u.needsUpdate=!0,t&&t(u,c)},i,s),u}}class Du extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class EM extends Du{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ll=new ht,uf=new K,hf=new K;class bp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yu,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ff=new ht,Sr=new K,Nl=new K;class TM extends bp{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Sr),Nl.copy(i.position),Nl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Nl),i.updateMatrixWorld(),s.makeTranslation(-Sr.x,-Sr.y,-Sr.z),ff.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff)}}class AM extends Du{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new TM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class CM extends bp{constructor(){super(new xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class PM extends Du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new CM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class RM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=df(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=df();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function df(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=au);const Jo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const DM=new xu(-1,1,1,-1,0,1);class IM extends zt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const LM=new IM;class La{constructor(e){this._mesh=new pt(LM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,DM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Mp extends Es{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=li.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new La(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class pf extends Es{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let u,a;this.inverse?(u=0,a=1):(u=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,u,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class NM extends Es{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class UM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Be);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mp(Jo),this.copyPass.material.blending=$t,this.clock=new RM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const u=this.passes[s];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),u.needsSwap){if(i){const a=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pf!==void 0&&(u instanceof pf?i=!0:u instanceof NM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class OM extends Es{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=s}}const FM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class BM extends Es{constructor(){super();const e=FM;this.uniforms=li.clone(e.uniforms),this.material=new _M({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new La(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Od?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Oo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ht},cameraProjectionMatrixInverse:{value:new ht},cameraWorldMatrix:{value:new ht},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new K(-1,-1,-1)},sceneBoxMax:{value:new K(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Fo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ul={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function zM(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=kM(e),i=t.length,s=new Uint8Array(i*4);for(let u=0;u<i;++u){const a=t[u],r=2*Math.PI*a/i,c=new K(Math.cos(r),Math.sin(r),0).normalize();s[u*4]=(c.x*.5+.5)*255,s[u*4+1]=(c.y*.5+.5)*255,s[u*4+2]=127,s[u*4+3]=255}const o=new Da(s,e,e);return o.wrapS=is,o.wrapT=is,o.needsUpdate=!0,o}function kM(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),o=e-1;for(let u=1;u<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),i[s*e+o]!==0){o-=2,s++;continue}else i[s*e+o]=u++;o++,s--}return i}const Bo={defines:{SAMPLES:16,SAMPLE_VECTORS:Sp(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraProjectionMatrixInverse:{value:new ht},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Sp(n,e,t){const i=VM(n,e,t);let s="vec3[SAMPLES](";for(let o=0;o<n;o++){const u=i[o];s+=`vec3(${u.x}, ${u.y}, ${u.z})${o<n-1?",":")"}`}return s}function VM(n,e,t){const i=[];for(let s=0;s<n;s++){const o=2*Math.PI*e*s/n,u=Math.pow(s/(n-1),t);i.push(new K(Math.cos(o),Math.sin(o),u))}return i}class HM{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,i){return e[0]*t+e[1]*i}dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}dot4(e,t,i,s,o){return e[0]*t+e[1]*i+e[2]*s+e[3]*o}noise(e,t){let i,s,o;const u=.5*(Math.sqrt(3)-1),a=(e+t)*u,r=Math.floor(e+a),c=Math.floor(t+a),p=(3-Math.sqrt(3))/6,l=(r+c)*p,f=r-l,h=c-l,d=e-f,v=t-h;let m,g;d>v?(m=1,g=0):(m=0,g=1);const y=d-m+p,_=v-g+p,x=d-1+2*p,A=v-1+2*p,w=r&255,S=c&255,R=this.perm[w+this.perm[S]]%12,T=this.perm[w+m+this.perm[S+g]]%12,b=this.perm[w+1+this.perm[S+1]]%12;let M=.5-d*d-v*v;M<0?i=0:(M*=M,i=M*M*this.dot(this.grad3[R],d,v));let P=.5-y*y-_*_;P<0?s=0:(P*=P,s=P*P*this.dot(this.grad3[T],y,_));let U=.5-x*x-A*A;return U<0?o=0:(U*=U,o=U*U*this.dot(this.grad3[b],x,A)),70*(i+s+o)}noise3d(e,t,i){let s,o,u,a;const c=(e+t+i)*.3333333333333333,p=Math.floor(e+c),l=Math.floor(t+c),f=Math.floor(i+c),h=1/6,d=(p+l+f)*h,v=p-d,m=l-d,g=f-d,y=e-v,_=t-m,x=i-g;let A,w,S,R,T,b;y>=_?_>=x?(A=1,w=0,S=0,R=1,T=1,b=0):y>=x?(A=1,w=0,S=0,R=1,T=0,b=1):(A=0,w=0,S=1,R=1,T=0,b=1):_<x?(A=0,w=0,S=1,R=0,T=1,b=1):y<x?(A=0,w=1,S=0,R=0,T=1,b=1):(A=0,w=1,S=0,R=1,T=1,b=0);const M=y-A+h,P=_-w+h,U=x-S+h,O=y-R+2*h,C=_-T+2*h,I=x-b+2*h,B=y-1+3*h,k=_-1+3*h,X=x-1+3*h,oe=p&255,ae=l&255,ee=f&255,he=this.perm[oe+this.perm[ae+this.perm[ee]]]%12,ne=this.perm[oe+A+this.perm[ae+w+this.perm[ee+S]]]%12,ce=this.perm[oe+R+this.perm[ae+T+this.perm[ee+b]]]%12,z=this.perm[oe+1+this.perm[ae+1+this.perm[ee+1]]]%12;let j=.6-y*y-_*_-x*x;j<0?s=0:(j*=j,s=j*j*this.dot3(this.grad3[he],y,_,x));let se=.6-M*M-P*P-U*U;se<0?o=0:(se*=se,o=se*se*this.dot3(this.grad3[ne],M,P,U));let ue=.6-O*O-C*C-I*I;ue<0?u=0:(ue*=ue,u=ue*ue*this.dot3(this.grad3[ce],O,C,I));let _e=.6-B*B-k*k-X*X;return _e<0?a=0:(_e*=_e,a=_e*_e*this.dot3(this.grad3[z],B,k,X)),32*(s+o+u+a)}noise4d(e,t,i,s){const o=this.grad4,u=this.simplex,a=this.perm,r=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let p,l,f,h,d;const v=(e+t+i+s)*r,m=Math.floor(e+v),g=Math.floor(t+v),y=Math.floor(i+v),_=Math.floor(s+v),x=(m+g+y+_)*c,A=m-x,w=g-x,S=y-x,R=_-x,T=e-A,b=t-w,M=i-S,P=s-R,U=T>b?32:0,O=T>M?16:0,C=b>M?8:0,I=T>P?4:0,B=b>P?2:0,k=M>P?1:0,X=U+O+C+I+B+k,oe=u[X][0]>=3?1:0,ae=u[X][1]>=3?1:0,ee=u[X][2]>=3?1:0,he=u[X][3]>=3?1:0,ne=u[X][0]>=2?1:0,ce=u[X][1]>=2?1:0,z=u[X][2]>=2?1:0,j=u[X][3]>=2?1:0,se=u[X][0]>=1?1:0,ue=u[X][1]>=1?1:0,_e=u[X][2]>=1?1:0,F=u[X][3]>=1?1:0,N=T-oe+c,E=b-ae+c,q=M-ee+c,$=P-he+c,Y=T-ne+2*c,Z=b-ce+2*c,te=M-z+2*c,Q=P-j+2*c,L=T-se+3*c,D=b-ue+3*c,H=M-_e+3*c,ie=P-F+3*c,me=T-1+4*c,ge=b-1+4*c,Re=M-1+4*c,Ee=P-1+4*c,Ae=m&255,We=g&255,de=y&255,pe=_&255,Ie=a[Ae+a[We+a[de+a[pe]]]]%32,ke=a[Ae+oe+a[We+ae+a[de+ee+a[pe+he]]]]%32,Se=a[Ae+ne+a[We+ce+a[de+z+a[pe+j]]]]%32,Ve=a[Ae+se+a[We+ue+a[de+_e+a[pe+F]]]]%32,Xe=a[Ae+1+a[We+1+a[de+1+a[pe+1]]]]%32;let et=.6-T*T-b*b-M*M-P*P;et<0?p=0:(et*=et,p=et*et*this.dot4(o[Ie],T,b,M,P));let re=.6-N*N-E*E-q*q-$*$;re<0?l=0:(re*=re,l=re*re*this.dot4(o[ke],N,E,q,$));let Ne=.6-Y*Y-Z*Z-te*te-Q*Q;Ne<0?f=0:(Ne*=Ne,f=Ne*Ne*this.dot4(o[Se],Y,Z,te,Q));let Me=.6-L*L-D*D-H*H-ie*ie;Me<0?h=0:(Me*=Me,h=Me*Me*this.dot4(o[Ve],L,D,H,ie));let Ce=.6-me*me-ge*ge-Re*Re-Ee*Ee;return Ce<0?d=0:(Ce*=Ce,d=Ce*Ce*this.dot4(o[Xe],me,ge,Re,Ee)),27*(p+l+f+h+d)}}class ni extends Es{constructor(e,t,i,s,o,u,a){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=zM(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Rn(this.width,this.height,{type:yn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Vt({defines:Object.assign({},Oo.defines),uniforms:li.clone(Oo.uniforms),vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader,blending:$t,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new yM,this.normalMaterial.blending=$t,this.pdMaterial=new Vt({defines:Object.assign({},Bo.defines),uniforms:li.clone(Bo.uniforms),vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Vt({defines:Object.assign({},Fo.defines),uniforms:li.clone(Fo.uniforms),vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader,blending:$t}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Vt({uniforms:li.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:nc,blendDst:Cr,blendEquation:Yn,blendSrcAlpha:tc,blendDstAlpha:Cr,blendEquationAlpha:Yn}),this.blendMaterial=new Vt({uniforms:li.clone(Ul.uniforms),vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Nd,blendSrc:nc,blendDst:Cr,blendEquation:Yn,blendSrcAlpha:tc,blendDstAlpha:Cr,blendEquationAlpha:Yn}),this.fsQuad=new La(null),this.originalClearColor=new it,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),u!==void 0&&this.updateGtaoMaterial(u),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Mu,this.depthTexture.format=bs,this.depthTexture.type=xs,this.normalRenderTarget=new Rn(this.width,this.height,{minFilter:Yt,magFilter:Yt,type:yn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Sp(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ni.OUTPUT.Off:break;case ni.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=$t,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=$t,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=$t,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=$t,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=$t,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,i,s,o){e.getClearColor(this.originalClearColor);const u=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(u)}renderOverride(e,t,i,s,o){e.getClearColor(this.originalClearColor);const u=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(u)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){t.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){const s=t.get(i);i.visible=s}),t.clear()}generateNoise(e=64){const t=new HM,i=e*e*4,s=new Uint8Array(i);for(let u=0;u<e;u++)for(let a=0;a<e;a++){const r=u,c=a;s[(u*e+a)*4]=(t.noise(r,c)*.5+.5)*255,s[(u*e+a)*4+1]=(t.noise(r+e,c)*.5+.5)*255,s[(u*e+a)*4+2]=(t.noise(r,c+e)*.5+.5)*255,s[(u*e+a)*4+3]=(t.noise(r+e,c+e)*.5+.5)*255}const o=new Da(s,e,e,Un,pi);return o.wrapS=is,o.wrapT=is,o.needsUpdate=!0,o}}ni.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const GM={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class WM extends Es{constructor(e,t,i){super(),this.scene=e,this.camera=t;const s=i.focus!==void 0?i.focus:1,o=i.aperture!==void 0?i.aperture:.025,u=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new Rn(1,1,{minFilter:Yt,magFilter:Yt,type:yn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Su,this.materialDepth.depthPacking=gu,this.materialDepth.blending=$t;const a=GM,r=li.clone(a.uniforms);r.tDepth.value=this.renderTargetDepth.texture,r.focus.value=s,r.aspect.value=t.aspect,r.aperture.value=o,r.maxblur.value=u,r.nearClip.value=t.near,r.farClip.value=t.far,this.materialBokeh=new Vt({defines:Object.assign({},a.defines),uniforms:r,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=r,this.fsQuad=new La(this.materialBokeh),this._oldClearColor=new it}render(e,t,i){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const s=e.getClearAlpha(),o=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=o}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}class jM extends pp{constructor(){super();const e=new Ot;e.deleteAttribute("uv");const t=new Jt({side:xn}),i=new Jt,s=new AM(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new pt(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const u=new pt(e,i);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);const a=new pt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const r=new pt(e,i);r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),this.add(r);const c=new pt(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const p=new pt(e,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);const l=new pt(e,i);l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),this.add(l);const f=new pt(e,Ws(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const h=new pt(e,Ws(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const d=new pt(e,Ws(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const v=new pt(e,Ws(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new pt(e,Ws(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new pt(e,Ws(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ws(n){const e=new lr;return e.color.setScalar(n),e}function io(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function It(n,e,t=0,i=1,s=1,o="generic"){const a=Array.from({length:3},()=>Object.assign(document.createElement("canvas"),{width:256,height:256})),r=a.map(S=>S.getContext("2d")),[c,p,l]=r.map(S=>S.createImageData(256,256)),f=new Float32Array(256*256),h=io(n),d=[n>>16,n>>8&255,n&255],v=Array.from({length:1024},()=>[h(),h(),h()]),m=(S,R)=>{const T=S/8,b=R/8,M=Math.floor(T),P=Math.floor(b);let U=0;for(let O=-1;O<=1;O++)for(let C=-1;C<=1;C++){const[I,B,k]=v[(M+O+32)%32*32+(P+C+32)%32],X=Math.hypot(T-M-O-I,b-P-C-B);U=Math.max(U,1-X/(.14+k*.37))}return U};for(let S=0;S<256;S++)for(let R=0;R<256;R++){const T=h()-.5,b=Math.sin(R/9+Math.sin(S/(12*s))*1.4)*4+Math.sin(R/2.8+S/(23*s))*2,M=Math.sin(R*.076+Math.sin(S*.093)*2.4)*Math.sin(S*.068)+Math.sin(R*.039-S*.056)*.42;let P=(T*33+b)*i,U=128+T*28*i+b*i,O=e*245+T*20;if(o==="crumb"||o==="crust"){const I=m(R,S);P=M*(o==="crust"?24:8)-I*(o==="crust"?49:64)+T*7,U=144-I*112+M*7,O+=I*36}else if(o==="frank"){const I=Math.max(0,(Math.sin(S*.22+Math.sin(R*.21)*.42)-.72)*3.2)*Math.max(0,M+.64);P=M*25-I*46+T*5,U=132+M*7+T*7-I*5,O+=I*65+M*25}else if(o==="steel"||o==="iron"){const I=Math.sin(R*2.7+Math.sin(S*.02)*1.1)*.21+Math.sin(R*.51)*.13;P=M*5+I*12,U=128+I*13+T*5,O+=I*38+M*23}else if(o==="wood"){const I=Math.sin(R*.78+Math.sin(S*.032)*2+M)*.44+Math.sin(R*.21+M)*.62;P=I*17+M*17,U=128+I*17,O+=I*9+M*15}else(o==="sauce"||o==="rubber")&&(P=M*8+T*5,U=126+M*(o==="sauce"?6:15)+T*12,O+=M*13);const C=(S*256+R)*4;for(let I=0;I<3;I++)c.data[C+I]=d[I]+P*(I===2?.92:1),l.data[C+I]=O;f[S*256+R]=U,c.data[C+3]=l.data[C+3]=255}const g=(S,R)=>f[(R+256)%256*256+(S+256)%256],y=o==="crumb"?.013:o==="crust"?.01:.007;for(let S=0;S<256;S++)for(let R=0;R<256;R++){const T=(g(R-1,S)-g(R+1,S))*y,b=(g(R,S+1)-g(R,S-1))*y,M=1/Math.hypot(T,b,1),P=(S*256+R)*4;p.data[P]=127.5+T*M*127.5,p.data[P+1]=127.5+b*M*127.5,p.data[P+2]=127.5+M*127.5,p.data[P+3]=255}const _=a.map((S,R)=>{r[R].putImageData([c,p,l][R],0,0);const T=new mp(S);return T.wrapS=T.wrapT=is,T.anisotropy=8,T}),[x,A,w]=_;return x.colorSpace=Xn,o==="frank"||o==="sauce"?new Qs({map:x,normalMap:A,roughnessMap:w,roughness:.94,metalness:t,clearcoat:o==="sauce"?.63:.31,clearcoatRoughness:.24}):new Jt({map:x,normalMap:A,roughnessMap:w,roughness:1,metalness:t})}function XM(){const n=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(11,8,5,.95)"),t.addColorStop(.5,"rgba(11,8,5,.55)"),t.addColorStop(1,"rgba(11,8,5,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new mp(n)}class $M extends wM{constructor(e){super(e),this.type=yn}parse(e){const u=function(R,T){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},l=function(R,T,b){T=T||1024;let P=R.pos,U=-1,O=0,C="",I=String.fromCharCode.apply(null,new Uint16Array(R.subarray(P,P+128)));for(;0>(U=I.indexOf(`
`))&&O<T&&P<R.byteLength;)C+=I,O+=I.length,P+=128,I+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(P,P+128)));return-1<U?(R.pos+=O+U+1,C+I.slice(0,U)):!1},f=function(R){const T=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let C,I;for((R.pos>=R.byteLength||!(C=l(R)))&&u(1,"no header found"),(I=C.match(T))||u(3,"bad initial token"),O.valid|=1,O.programtype=I[1],O.string+=C+`
`;C=l(R),C!==!1;){if(O.string+=C+`
`,C.charAt(0)==="#"){O.comments+=C+`
`;continue}if((I=C.match(b))&&(O.gamma=parseFloat(I[1])),(I=C.match(M))&&(O.exposure=parseFloat(I[1])),(I=C.match(P))&&(O.valid|=2,O.format=I[1]),(I=C.match(U))&&(O.valid|=4,O.height=parseInt(I[1],10),O.width=parseInt(I[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||u(3,"missing format specifier"),O.valid&4||u(3,"missing image size specifier"),O},h=function(R,T,b){const M=T;if(M<8||M>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);M!==(R[2]<<8|R[3])&&u(3,"wrong scanline width");const P=new Uint8Array(4*T*b);P.length||u(4,"unable to allocate buffer space");let U=0,O=0;const C=4*M,I=new Uint8Array(4),B=new Uint8Array(C);let k=b;for(;k>0&&O<R.byteLength;){O+4>R.byteLength&&u(1),I[0]=R[O++],I[1]=R[O++],I[2]=R[O++],I[3]=R[O++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=M)&&u(3,"bad rgbe scanline format");let X=0,oe;for(;X<C&&O<R.byteLength;){oe=R[O++];const ee=oe>128;if(ee&&(oe-=128),(oe===0||X+oe>C)&&u(3,"bad scanline data"),ee){const he=R[O++];for(let ne=0;ne<oe;ne++)B[X++]=he}else B.set(R.subarray(O,O+oe),X),X+=oe,O+=oe}const ae=M;for(let ee=0;ee<ae;ee++){let he=0;P[U]=B[ee+he],he+=M,P[U+1]=B[ee+he],he+=M,P[U+2]=B[ee+he],he+=M,P[U+3]=B[ee+he],U+=4}k--}return P},d=function(R,T,b,M){const P=R[T+3],U=Math.pow(2,P-128)/255;b[M+0]=R[T+0]*U,b[M+1]=R[T+1]*U,b[M+2]=R[T+2]*U,b[M+3]=1},v=function(R,T,b,M){const P=R[T+3],U=Math.pow(2,P-128)/255;b[M+0]=yo.toHalfFloat(Math.min(R[T+0]*U,65504)),b[M+1]=yo.toHalfFloat(Math.min(R[T+1]*U,65504)),b[M+2]=yo.toHalfFloat(Math.min(R[T+2]*U,65504)),b[M+3]=yo.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const g=f(m),y=g.width,_=g.height,x=h(m.subarray(m.pos),y,_);let A,w,S;switch(this.type){case Pn:S=x.length/4;const R=new Float32Array(S*4);for(let b=0;b<S;b++)d(x,b*4,R,b*4);A=R,w=Pn;break;case yn:S=x.length/4;const T=new Uint16Array(S*4);for(let b=0;b<S;b++)v(x,b*4,T,b*4);A=T,w=yn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:_,data:A,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,i,s){function o(u,a){switch(u.type){case Pn:case yn:u.colorSpace=Fi,u.minFilter=ln,u.magFilter=ln,u.generateMipmaps=!1,u.flipY=!0;break}t&&t(u,a)}return super.load(e,o,i,s)}}const YM=[{asset:"kiara_interior",rotation:2.55,background:.83,environment:.9,light:16773080,power:2.1},{asset:"warm_restaurant",rotation:1.03,background:.79,environment:.85,light:16765347,power:2.25},{asset:"gear_store",rotation:-.36,background:.74,environment:.92,light:14675455,power:1.95}];class qM{constructor(e,t,i){Ge(this,"loader",new $M);Ge(this,"textures",new Map);Ge(this,"request",0);Ge(this,"disposed",!1);this.scene=e,this.key=t,this.fallback=i}select(e){const t=YM[e],i=++this.request;this.key.color.setHex(t.light),this.key.intensity=t.power,this.key.position.set(-.8,1.55,.7).applyAxisAngle(new K(0,1,0),t.rotation-1.2),this.scene.backgroundRotation.y=t.rotation,this.scene.environmentRotation.y=t.rotation,this.scene.backgroundBlurriness=.065,this.scene.backgroundIntensity=t.background,this.scene.environmentIntensity=t.environment;const s=u=>{i!==this.request||this.disposed||(this.scene.background=u,this.scene.environment=u)},o=this.textures.get(e);if(o){s(o);return}this.scene.background=new it(3420980),this.scene.environment=this.fallback,this.loader.load("./environments/"+t.asset+".hdr",u=>{if(this.disposed||i!==this.request){u.dispose();return}u.mapping=la,this.textures.set(e,u),s(u)},void 0,()=>{})}dispose(){this.disposed=!0;for(const e of this.textures.values())e.dispose()}}const wr=new K;function Ln(n,e,t,i,s,o){const u=2*Math.PI*s/4,a=Math.max(o-2*s,0),r=Math.PI/4;wr.copy(e),wr[i]=0,wr.normalize();const c=.5*u/(u+a),p=1-wr.angleTo(n)/r;return Math.sign(wr[t])===1?p*c:a/(u+a)+c+c*(1-p)}class Ti extends Ot{constructor(e=1,t=1,i=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,i/2,o),super(1,1,1,s,s,s),s===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const a=new K,r=new K,c=new K(e,t,i).divideScalar(2).subScalar(o),p=this.attributes.position.array,l=this.attributes.normal.array,f=this.attributes.uv.array,h=p.length/6,d=new K,v=.5/s;for(let m=0,g=0;m<p.length;m+=3,g+=2)switch(a.fromArray(p,m),r.copy(a),r.x-=Math.sign(r.x)*v,r.y-=Math.sign(r.y)*v,r.z-=Math.sign(r.z)*v,r.normalize(),p[m+0]=c.x*Math.sign(a.x)+r.x*o,p[m+1]=c.y*Math.sign(a.y)+r.y*o,p[m+2]=c.z*Math.sign(a.z)+r.z*o,l[m+0]=r.x,l[m+1]=r.y,l[m+2]=r.z,Math.floor(m/h)){case 0:d.set(1,0,0),f[g+0]=Ln(d,r,"z","y",o,i),f[g+1]=1-Ln(d,r,"y","z",o,t);break;case 1:d.set(-1,0,0),f[g+0]=1-Ln(d,r,"z","y",o,i),f[g+1]=1-Ln(d,r,"y","z",o,t);break;case 2:d.set(0,1,0),f[g+0]=1-Ln(d,r,"x","z",o,e),f[g+1]=Ln(d,r,"z","x",o,i);break;case 3:d.set(0,-1,0),f[g+0]=1-Ln(d,r,"x","z",o,e),f[g+1]=1-Ln(d,r,"z","x",o,i);break;case 4:d.set(0,0,1),f[g+0]=1-Ln(d,r,"x","y",o,e),f[g+1]=1-Ln(d,r,"y","x",o,t);break;case 5:d.set(0,0,-1),f[g+0]=Ln(d,r,"x","y",o,e),f[g+1]=1-Ln(d,r,"y","x",o,t);break}}}class Na extends pt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Sn;const i=this,s=t.color!==void 0?new it(t.color):new it(8355711),o=t.textureWidth||512,u=t.textureHeight||512,a=t.clipBias||0,r=t.shader||Na.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,p=new Yi,l=new K,f=new K,h=new K,d=new ht,v=new K(0,0,-1),m=new xt,g=new K,y=new K,_=new xt,x=new ht,A=this.camera,w=new Rn(o,u,{samples:c,type:yn}),S=new Vt({name:r.name!==void 0?r.name:"unspecified",uniforms:li.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});S.uniforms.tDiffuse.value=w.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=x,this.material=S,this.onBeforeRender=function(R,T,b){if(f.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(b.matrixWorld),d.extractRotation(i.matrixWorld),l.set(0,0,1),l.applyMatrix4(d),g.subVectors(f,h),g.dot(l)>0)return;g.reflect(l).negate(),g.add(f),d.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(d),v.add(h),y.subVectors(f,v),y.reflect(l).negate(),y.add(f),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(d),A.up.reflect(l),A.lookAt(y),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(i.matrixWorld),p.setFromNormalAndCoplanarPoint(l,f),p.applyMatrix4(A.matrixWorldInverse),m.set(p.normal.x,p.normal.y,p.normal.z,p.constant);const M=A.projectionMatrix;_.x=(Math.sign(m.x)+M.elements[8])/M.elements[0],_.y=(Math.sign(m.y)+M.elements[9])/M.elements[5],_.z=-1,_.w=(1+M.elements[10])/M.elements[14],m.multiplyScalar(2/m.dot(_)),M.elements[2]=m.x,M.elements[6]=m.y,M.elements[10]=m.z+1-a,M.elements[14]=m.w,i.visible=!1;const P=R.getRenderTarget(),U=R.xr.enabled,O=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(T,A),R.xr.enabled=U,R.shadowMap.autoUpdate=O,R.setRenderTarget(P);const C=b.viewport;C!==void 0&&R.state.viewport(C),i.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}}Na.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function KM(n,e){const t=io(294+e),i=-.11,s=new Jt({color:e===0?12896447:e===1?6639938:9408912,roughness:.72}),o=new Jt({color:7037786,roughness:.86}),u=It(10198683,.43,.78,1,3,"steel"),a=It(9067323,.76,0,1,4,"wood"),r=(h,d,v,m,g,y=!0)=>{const _=new pt(h,d);return _.position.set(v,m,g),_.castShadow=y,_.receiveShadow=!0,n.add(_),_};if(e===0){r(new Ot(41,6.2,.4),o,0,2.4,-15.8);const h=new Ti(3.25,1.44,.23,2,.07);for(let m=0;m<4;m++)for(let g=-6;g<=6;g++)r(h,s,g*3.36+1.65*(m%2),m*1.57+.19,-15.58,!1);for(const m of[-1,1])r(new Ti(30.5,.27,.6,3,.13),u,0,.88,m*11);const d=new Qs({color:5471079,roughness:.32,clearcoat:.58}),v=r(new Ti(1.9,3.9,1.5,3,.34),d,-8.2,1.75,-12.7);v.rotation.y=.18,r(new gn(.49,.61,.62,24),u,-8.2,3.9,-12.7),r(new Ti(1.33,.24,.55,3,.1),s,-7.86,4.28,-12.7)}else if(e===1){for(const g of[-1,1])r(new Ti(30.5,.38,.7,3,.18),a,0,-.32,g*10.85);const h=r(new Ti(5.6,.07,1.02,3,.03),u,4.9,-.03,-12);h.rotation.y=.19,r(new Ti(2.7,.26,.54,3,.12),o,8.8,.025,-12.74).rotation.y=h.rotation.y;const d=new Ia(1,0),v=new iM(d,It(13539167,.86,0,1,1,"crumb"),75),m=new Ht;for(let g=0;g<v.count;g++){const y=t()*6.283,_=.4+t()*2.9,x=.023+t()*.09;m.position.set(-3.8+Math.cos(y)*_,i+x*.7,1.8+Math.sin(y)*_),m.scale.set(x*1.45,x*.7,x),m.rotation.set(t()*2,t()*3,t()*4),m.updateMatrix(),v.setMatrixAt(g,m.matrix)}v.receiveShadow=!0,n.add(v)}else{r(new Ti(28,.58,.46,3,.19),u,0,.22,-11.03),r(new Ti(28,.58,.46,3,.19),u,0,.22,11.03);const h=new Jt({color:10593954,metalness:.75,roughness:.38});for(const v of[-12,12])r(new gn(.16,.16,5,12),h,v,2.2,-10.9);const d=new Qs({color:12838094,roughness:.14,transparent:!0,opacity:.12,depthWrite:!1});r(new Ot(24,2.55,.07),d,0,3.4,-10.9,!1)}if(e!==0)return;const c=new Qs({color:5727836,roughness:.24,metalness:.52,clearcoat:.7,transparent:!0,opacity:.64,depthWrite:!1});for(const[h,d,v,m]of[[3.2,2.4,2,.79],[-4.9,-2.25,2.15,.92],[6.8,-2.45,1.65,.54]]){const g=r(new pa(1,38),c,h,i+.01,d,!1);g.rotation.x=-Math.PI/2,g.scale.set(v,m,1)}const p=new Na(new pa(1,38),{color:7962230,textureWidth:256,textureHeight:128,clipBias:.003,multisample:0});p.position.set(3.2,i+.011,2.4),p.rotation.x=-Math.PI/2,p.scale.set(1.8,.66,1);const l=p.material;l.transparent=!0,l.depthWrite=!1,l.fragmentShader=l.fragmentShader.replace("), 1.0 );","), 0.51 );");const f=p.onBeforeRender;return p.onBeforeRender=function(h,d,v,m,g,y){d.overrideMaterial||f.call(this,h,d,v,m,g,y)},n.add(p),p}function JM(n){if(n===1)return;const e=n===0?38:41,t=new zt,i=new Float32Array(e*3);t.setAttribute("position",new Fn(i,3));const s=io(771+n),o=Array.from({length:e},()=>[s(),s(),s()]),u=new Vt({transparent:!0,depthWrite:!1,uniforms:{warm:{value:n===2?1:0}},vertexShader:`
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.0);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(3.1/-p.z,1.0,14.0);
      }
    `,fragmentShader:`
      uniform int warm;
      void main(){
        vec2 p=gl_PointCoord-0.5;
        float d=length(p);
        float opacity=(1.0-smoothstep(0.08,0.50,d))*(warm==1?0.10:0.38);
        gl_FragColor=vec4(warm==1?vec3(1.0,0.80,0.65):vec3(0.82,0.93,0.98),opacity);
        #include <colorspace_fragment>
      }
    `}),a=new rM(t,u);a.frustumCulled=!1;function r(c){for(let p=0;p<e;p++){const[l,f,h]=o[p],d=(c*(n===0?38e-5:13e-5)+l)%1,v=p*3;i[v]=n===0?3+Math.sin(d*8+h*7)*f*.58:(f-.5)*18+Math.sin(d*6+h*5)*.2,i[v+1]=n===0?3.9*(1-d)**1.55:.4+d*3,i[v+2]=n===0?-7.15+(h-.5)*d*1.25:(h-.5)*11+Math.sin(d*4+f*7)*.19}t.attributes.position.needsUpdate=!0}return{points:a,update:r,dispose:()=>{t.dispose(),u.dispose()}}}function at(n,e,t,i=0,s=0,o=0,u=!0){const a=new pt(e,t);return a.position.set(i,s,o),a.castShadow=u,a.receiveShadow=!0,n.add(a),a}const wp=new Jt({color:2368290,roughness:.79}),_s=new Jt({color:11449789,roughness:.3,metalness:.85});function ZM(n){const e={value:0},t=new Set,i=new Set,s=new Su({depthPacking:gu});n.updateMatrixWorld(!0),n.traverse(o=>{o instanceof pt&&(i.add(o.geometry),o.geometry=o.geometry.clone().applyMatrix4(o.matrixWorld),o.position.set(0,0,0),o.rotation.set(0,0,0),o.scale.set(1,1,1),o.customDepthMaterial=s,t.add(o.material))});for(const o of i)o.dispose();t.add(s);for(const o of t)o.onBeforeCompile=u=>{u.uniforms.foodBend=e,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float foodBend;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          objectNormal.x -= 2.0 * foodBend * position.x * objectNormal.z;
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.z += foodBend * (position.x * position.x - 0.36);
        `)};return e}function mf(n){const e=new sn,t=new sn,i=new sn;t.add(i);const s=It(12024120,.77,0,1.45,1,"crust"),o=It(15912091,.94,0,1.6,1,"crumb"),u=It(11423538,.43,0,.56,1,"frank"),a=It(6369825,.78,0,.95,1,"frank"),r=new Qs({color:n===0?16759833:13708577,roughness:.31,clearcoat:.55}),c=(x,A,w,S,R,T=1)=>{const b=new Au(x,A,14,48),M=b.getAttribute("uv"),P=b.getAttribute("position");for(let O=0;O<M.count;O++){const C=P.getY(O);M.setY(O,(C+A/2+x)/(A+2*x));const I=Math.atan2(P.getZ(O),P.getX(O)),k=1+(w===u?.012:.041)*(Math.sin(I*3+C*9)+.42*Math.sin(C*23+I*5));P.setX(O,P.getX(O)*k),P.setZ(O,P.getZ(O)*k)}b.computeVertexNormals();const U=at(w===u?i:t,b,w,0,S,R);U.rotation.z=Math.PI/2,U.scale.x=T};c(.32,1.58,s,.49,-.218,.91),c(.32,1.58,s,.49,.218,.91),c(.255,1.51,o,.56,-.17,.77),c(.255,1.51,o,.56,.17,.77),c(Pd,Rd,u,.72,0,.95);const p=io(37),l=new Zs(1,6,4);for(let x=0;x<29;x++){const A=(p()-.5)*1.9,w=x%2===0?1:-1;at(t,l,x%3===0?o:s,A,.75+p()*.035,w*(.19+p()*.25),!1).scale.set(.009+p()*.012,.004,.007+p()*.01)}for(let x=0;x<6;x++){const A=Array.from({length:9},(w,S)=>{const R=(S-4)*.18;return new K(-.67+x*.26+R*.09,.72+Math.cos(R)*.236,Math.sin(R)*.244)});at(i,new rr(new Kr(A),12,.009,5,!1),a,0,0,0,!1)}const f=Array.from({length:90},(x,A)=>{const w=-.91+1.82*A/89,S=.143*Math.sin(A*.49);return new K(w,.72+Math.sqrt(.247**2-S*S)*.95,S)}),h=$i.map((x,A)=>{const w=new sn;i.add(w);const S=It(x.color,A<2?.37:.66,0,1.2,1,A<2?"sauce":"generic");if(A<2)at(w,new rr(new Kr(f),150,.032,10,!1),S);else{const R=A===5?new ma(.071,.019,8,16):new Ia(.047,0);for(let T=0;T<(A===5?10:55);T++){const b=(p()-.5)*1.88,M=(p()-.5)*.27,P=at(w,R,S,b,.72+Math.sqrt(.24**2-M*M)*.95,M,!1);P.rotation.set(-Math.PI/2+p()*.5,p()*.6,p()*6),P.scale.set(.6+p()*.72,A===3?.49:.83,.5+p()*.42)}}return w}),d=ZM(t);e.add(t);const v=at(e,new Ot(1.82,.12,.62),_s,0,.32*an,0),m=[],g=new lr({color:10527392,transparent:!0,opacity:0,depthWrite:!1,side:$n}),y=new Pu(.055,.124,36),_=It(2433825,.84,0,1,1,"rubber");for(const x of[-Yl/2,Yl/2])for(const A of[-ql,ql]){const w=new sn,S=new sn,R=new sn;S.add(R),w.position.set(x,Dd,A),e.add(w),S.scale.setScalar(an),w.add(S),at(S,new gn(.24,.24,.16,32),_).rotation.x=Math.PI/2,at(S,new ma(.133,.032,10,28),_s,0,0,Math.sign(A)*.083),at(S,new gn(.052,.052,.045,14),r,0,0,Math.sign(A)*.094).rotation.x=Math.PI/2;for(let b=0;b<5;b++){const M=b*Math.PI*2/5,P=at(R,new Ot(.105,.022,.025),_s,Math.cos(M)*.076,Math.sin(M)*.076,Math.sign(A)*.084,!1);P.rotation.z=M}for(let b=0;b<18;b++){const M=b*Math.PI/9,P=at(R,new Ot(.035,.012,.146),wp,Math.sin(M)*.238,Math.cos(M)*.238,0,!1);P.rotation.z=-M}const T=at(S,y,g,0,0,Math.sign(A)*.096,!1);m.push({pivot:w,tire:S,spokes:R,blur:T,front:x>0})}return t.scale.setScalar(an),v.scale.setScalar(an),{group:e,wheels:m,toppingsMeshes:h,sausage:i,bend:d,bendVelocity:0}}function zo(n){const e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s instanceof pt){s.geometry&&t.add(s.geometry),s.customDepthMaterial&&e.add(s.customDepthMaterial);for(const o of[s.material].flat())o!==wp&&o!==_s&&e.add(o)}});for(const s of e)(s instanceof Jt||s instanceof lr)&&s.map&&i.add(s.map),s instanceof Jt&&(s.normalMap&&i.add(s.normalMap),s.roughnessMap&&i.add(s.roughnessMap)),s.dispose();for(const s of i)s.dispose();for(const s of t)s.dispose()}class QM{constructor(e){Ge(this,"scene",new pp);Ge(this,"camera",new Sn(44,1,.11*Wn,140*Wn));Ge(this,"renderer");Ge(this,"environment");Ge(this,"room");Ge(this,"reflection");Ge(this,"particles");Ge(this,"composer");Ge(this,"ao");Ge(this,"dof");Ge(this,"output");Ge(this,"heat");Ge(this,"shadowTexture",XM());Ge(this,"shadows",this.modelsForShadows());Ge(this,"course",new sn);Ge(this,"models",[mf(0),mf(1)]);Ge(this,"selected",-1);Ge(this,"racing",!1);Ge(this,"localId",-1);Ge(this,"previousTime",0);Ge(this,"look",new K);Ge(this,"position",new K);Ge(this,"observer");this.host=e,this.renderer=new tM({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)),this.renderer.toneMapping=lu,this.renderer.toneMappingExposure=1.11,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ld,e.appendChild(this.renderer.domElement);const t=new zc(this.renderer),i=new jM;this.environment=t.fromScene(i,.06),this.scene.environment=this.environment.texture,i.dispose(),t.dispose(),this.scene.background=new it(2303274);const s=new PM(16770503,3.15);s.position.set(-8,16,9).multiplyScalar(Wn*Mn),s.castShadow=!0,s.shadow.mapSize.set(1536,1536);const o=Wn*Mn;Object.assign(s.shadow.camera,{left:-21*o,right:21*o,top:18*o,bottom:-18*o,near:o,far:60*o}),s.shadow.normalBias=.025*Wn,s.shadow.bias=-1e-4;const u=new EM(14938367,9263938,.61),a=new sn;if(a.scale.setScalar(Wn),a.add(this.course,...this.models.map(r=>r.group),...this.shadows.flat()),this.scene.add(s,u,a),this.room=new qM(this.scene,s,this.environment.texture),matchMedia("(pointer:fine) and (min-width:800px)").matches){const r=new Rn(1,1,{type:yn,samples:2});this.composer=new UM(this.renderer,r),this.composer.setPixelRatio(Math.min(devicePixelRatio,1.2)),this.composer.addPass(new OM(this.scene,this.camera)),this.ao=new ni(this.scene,this.camera,1,1),this.ao.updateGtaoMaterial({radius:.075,samples:8,thickness:.042}),this.ao.blendIntensity=.34,this.composer.addPass(this.ao),this.dof=new WM(this.scene,this.camera,{focus:.36,aperture:.018,maxblur:.005}),this.composer.addPass(this.dof),this.heat=new Mp({uniforms:{tDiffuse:{value:null},time:{value:0},center:{value:new Be}},vertexShader:`
          varying vec2 uvScreen;
          void main(){uvScreen=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
        `,fragmentShader:`
          uniform sampler2D tDiffuse;
          uniform float time;
          uniform vec2 center;
          varying vec2 uvScreen;
          void main(){
            vec2 p=(uvScreen-center)/vec2(0.28,0.19);
            float fade=1.0-smoothstep(0.10,1.0,length(p));
            float wave=sin(uvScreen.y*202.0-time*2.7+sin(uvScreen.x*29.0+time));
            gl_FragColor=texture2D(tDiffuse,uvScreen+vec2(wave*fade*0.0016,0.0));
          }
        `}),this.composer.addPass(this.heat),this.output=new BM,this.composer.addPass(this.output)}this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}modelsForShadows(){const e=new no(1,1);return[0,1].map(()=>Array.from({length:5},()=>{const t=new lr({map:this.shadowTexture,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=new pt(e,t);return i.rotation.order="YXZ",i.renderOrder=1,i}))}resize(){var i;const e=this.host.clientWidth,t=this.host.clientHeight;!e||!t||(this.renderer.setSize(e,t),(i=this.composer)==null||i.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}load(e){var A,w;(A=this.reflection)==null||A.dispose(),(w=this.particles)==null||w.dispose(),zo(this.course),this.course.clear(),this.room.select(e);const t=Ui[e],i=io(175+e),s=It(t.color,e===0?.36:.73,e===0?.76:e===2?.38:.08,1.4,3,e===0?"steel":e===1?"wood":"iron"),o=It(e===0?7502459:e===1?7684384:3156009,.58,e===0?.79:.16,1.35,4,e===0?"steel":e===1?"wood":"iron"),u=new Jt({color:t.accent,roughness:.6}),a=new Jt({color:2565156,roughness:.65}),r=new sn;r.scale.set(Mn,1,Mn),this.course.add(r),at(r,new Ot(45,.56,34),It(e===0?7169629:4865332,.82,0,1.8),0,-.84,0),at(r,new Ot(30,.45,22),o,0,-.34,0);const c=[],p=[],l=[];for(let S=0;S<=Rt;S++){const R=Ut(e,S),T=Ut(e,S-.5).heading;for(const b of[-1,1])c.push(R.x-Math.sin(T)*b*t.width/2,R.y,R.z+Math.cos(T)*b*t.width/2),p.push(b===-1?0:2,S/6);if(S<Rt){const b=S*2;l.push(b,b+1,b+2,b+1,b+3,b+2)}}const f=new zt;f.setAttribute("position",new lt(c,3)),f.setAttribute("uv",new lt(p,2)),f.setIndex(l),f.computeVertexNormals();const h=It(e===0?7118504:e===1?11564089:7359036,.66,e===1?.04:.45),d=new Jt({color:t.accent,roughness:.7}),v=new Jt({color:3156e3,roughness:.8});for(let S=0;S<Rt;S++){const R=t.ramps.find(M=>S>=M.crest-Kl&&S<M.crest+Jl),T=R?S===R.crest-1||S===R.crest-3?2:1:0,b=f.groups.at(-1);(b==null?void 0:b.materialIndex)===T?b.count+=6:f.addGroup(S*6,6,T)}const m=new pt(f,[s,h,d]);m.receiveShadow=!0,this.course.add(m);for(const S of t.ramps)for(const R of[-1,1]){const T=[],b=[];for(let P=S.crest-Kl;P<=S.crest+Jl;P++){const U=Ut(e,P),O=Ut(e,P-.5).heading,C=U.x-Math.sin(O)*R*t.width/2,I=U.z+Math.cos(O)*R*t.width/2,B=T.length/3;T.push(C,U.y,I,C,-.11,I),B>0&&b.push(B-2,B-1,B,B-1,B+1,B)}const M=new zt;M.setAttribute("position",new lt(T,3)),M.setIndex(b),M.computeVertexNormals(),v.side=$n,at(this.course,M,v)}for(const S of[-1,1]){const R=Array.from({length:Rt},(T,b)=>{const M=Ut(e,b);return new K(M.x-Math.sin(M.heading)*S*t.width/2,M.y+.009,M.z+Math.cos(M.heading)*S*t.width/2)});at(this.course,new rr(new Kr(R,!0),Rt*2,.047,5,!0),u,0,0,0,!1)}const g=Ut(e,0),y=new Jt({color:15985623,roughness:.8}),_=new sn;_.position.set(g.x,g.y+.025,g.z),_.rotation.y=-g.heading,this.course.add(_);const x=t.width/12;for(let S=0;S<2;S++)for(let R=0;R<12;R++)at(_,new Ot(x,.019,x),(S+R)%2?a:y,(S-.5)*x,0,(R-5.5)*x,!1);if(e===0){for(const P of[-1,1])at(r,new Ot(30,1.12,.55),o,0,.28,P*11),at(r,new Ot(.55,1.12,22),o,P*15,.28,0);at(r,new gn(1.65,1.65,.11,48),_s,0,-.065,0),at(r,new gn(1.16,1.16,.12,48),a,0,-.04,0);for(let P=0;P<8;P++){const U=P*Math.PI/4;at(r,new gn(.15,.15,.05,14),_s,Math.cos(U)*.72,.032,Math.sin(U)*.72)}const S=It(12822057,.97,0,3),R=It(3231287,.98,0,2);for(const[P,U,O]of[[S,.25,.65],[R,.63,.15]]){const C=at(r,new Ot(3.3,O,2.2),P,-5,U,.9);C.rotation.y=.24}const T=[new K(3,-.1,-10),new K(3,3,-10),new K(3,5.2,-9.5),new K(3,5,-7.7),new K(3,4.15,-7.15)];at(r,new rr(new Kr(T),28,.26,12,!1),_s);const b=new Qs({color:14282480,roughness:.19,metalness:.08,transparent:!0,opacity:.68,iridescence:.65}),M=new Zs(1,10,7);for(let P=0;P<73;P++){const U=(i()-.5)*24,O=(i()-.5)*19;if(Xs(e,U*Mn,O*Mn).distance<t.width/2+.35)continue;const C=.035+i()*.18;at(r,M,b,U,-.07+C*.55,O,!1).scale.set(C,C*.7,C)}}else if(e===1){const S=It(15644750,.74,0,1.6),R=It(16309670,.88,0,1.6),T=It(10042679,.69,0,2.2),b=It(15972506,.78),M=It(13341770,.88,0,2.7),P=It(4732238,.49,0,.65);for(let U=0;U<5;U++){const O=at(r,new gn(1.4,1.4,.34,3),U%2?S:R,1+U*.65,.08+U*.035,.8+Math.sin(U));O.rotation.y=U*.34}for(let U=0;U<7;U++){const O=-4+U*.69,C=-1.6+Math.sin(U*.55)*.7,I=.015+U*.021;at(r,new gn(.91,.91,.13,26),T,O,I,C);for(let B=0;B<15;B++){const k=i()*Math.PI*2,X=i()*.76;at(r,new Zs(.025+i()*.06,7,4),b,O+Math.sin(k)*X,I+.067,C+Math.cos(k)*X,!1).scale.y=.19}}for(let U=0;U<14;U++){const O=1.7+i()*2.6,C=-2.3+i()*1.5,I=.17+i()*.34;at(r,new Zs(.36+i()*.1,16,12),P,O,I,C).scale.y=1.12}for(let U=0;U<7;U++){const O=at(r,new gn(.72,.72,.1,8),M,-5+U*.57,.05+U*.047,1.8);O.rotation.z=.15}}else{const S=new Jt({color:12403490,emissive:10692618,emissiveIntensity:.86,roughness:.54}),R=It(4867652,.46,.72,1.25,3,"iron");for(let T=0;T<12;T++){const b=at(r,new gn(.42,.42,23,20),R,0,-.38,(T-5.5)*1.55);b.rotation.z=Math.PI/2;for(const M of[-1,1]){const P=at(r,new gn(.28,.28,.25,16),S,M*11.62,-.28,(T-5.5)*1.55);P.rotation.z=Math.PI/2}}for(const T of[-1,1])at(r,new Ot(2,1.03,21),o,T*13.3,.3,0),at(r,new Ot(.09,.08,19.8),S,T*12.43,.82,0);for(let T=0;T<3;T++){const b=at(r,new gn(.49,.49,.34,20),a,-2.2+T*1.65,.1,11.45);b.rotation.x=Math.PI/2,at(r,new Ot(.065,.33,.05),u,-2.2+T*1.65,.12,11.64)}}this.reflection=KM(r,e),this.particles=JM(e),this.particles&&r.add(this.particles.points),this.selected=e}draw(e,t,i,s){var m,g;const o=nn((i-this.previousTime)/1e3,0,.031);this.previousTime=i;const u=e.course!==this.selected;u&&this.load(e.course);const a=e.phase!=="lobby",r=!!(!a&&this.composer);this.reflection&&(this.reflection.visible=r),(m=this.particles)==null||m.update(i);for(const[y,_]of this.models.entries()){_.group.visible=a||s||y===t;const x=e.cars[y],A=Ut(e.course,x.lastIndex),w=Br-x.fallTicks,S=x.fallTicks?Math.sin(Math.PI*w/Br):0;_.group.position.set(x.x,x.airborne?x.airY:A.y+.1*S,x.z),_.group.rotation.x=S*(.21+.13*Math.sin(w*.73)),_.group.rotation.y=-x.heading;const R=Ut(e.course,aa(x.lastIndex-2)),T=Ut(e.course,aa(x.lastIndex+2)),b=x.airborne?Math.atan2(x.airVY,Math.max(2,Math.hypot(x.vx,x.vz))):Math.atan2(T.y-R.y,Math.hypot(T.x-R.x,T.z-R.z))*Math.cos(x.heading-A.heading);if(_.group.rotation.z=b,a&&this.racing&&!u){const P=x.vx*Math.cos(x.heading)+x.vz*Math.sin(x.heading),U=P*x.yaw,O=x.hopVelocity*.022,C=Math.sin(i*.023)*Math.min(Math.abs(P)*.0038,.052),I=nn(-U*.075-x.steer*.24+O+C,-.5,.5);_.bendVelocity+=(117*(I-_.bend.value)-8.5*_.bendVelocity)*o,_.bend.value+=_.bendVelocity*o}else _.bend.value=0,_.bendVelocity=0;_.sausage.position.y=x.hop/an+S*Math.abs(Math.sin(w*.64))*.15,_.toppingsMeshes.forEach((P,U)=>{P.visible=U===x.topping});const M=nn((Math.hypot(x.vx,x.vz)-4.8)/6.2,0,.77);for(const P of _.wheels)P.pivot.rotation.y=P.front?-x.steer:0,P.tire.rotation.z=-x.wheel,P.spokes.visible=M<.59,P.blur.material.opacity=M,P.blur.visible=M>.05;for(const[P,U]of this.shadows[y].entries()){const O=(g=_.wheels[P])==null?void 0:g.pivot.position,C=Math.cos(x.heading),I=Math.sin(x.heading),B=O?x.x+O.x*C-O.z*I:x.x,k=O?x.z+O.x*I+O.z*C:x.z,X=Xs(e.course,B,k),oe=X.distance<Ui[e.course].width/2,ae=Ut(e.course,X.index),ee=oe?ae.y:-.105,he=Math.max(0,_.group.position.y-ee);U.visible=_.group.visible&&he<2.4,U.position.set(B,ee+.017,k);const ne=Ut(e.course,X.index+.5),ce=oe?Math.atan2(ne.y-ae.y,Math.hypot(ne.x-ae.x,ne.z-ae.z)):0;U.rotation.set(-Math.PI/2,-ae.heading,ce);const z=1+he*.64;U.scale.set((O?.64:2.58)*z,(O?.41:1.33)*z,1),U.material.opacity=(O?.48:.3)*Math.exp(-he*1.65)}}const c=e.cars[t],p=this.models[t].group.position,l=new K(Math.cos(c.heading),0,Math.sin(c.heading)),f=new K(-l.z,0,l.x),h=p.clone(),d=p.clone();if(a)h.addScaledVector(l,2.9).y+=.56,d.addScaledVector(l,-7.8).y+=4.9;else{const y=Math.sin(i*33e-5)*.46;h.addScaledVector(f,.33).y+=.63,d.addScaledVector(f,4.25).addScaledVector(l,2.4+y).y+=2.15}const v=u||this.racing!==a||this.localId!==t;if(this.look.lerp(h,v?1:.11),this.position.lerp(d,v?1:.09),this.racing=a,this.localId=t,this.camera.position.copy(this.position).multiplyScalar(Wn),this.camera.lookAt(this.look.clone().multiplyScalar(Wn)),this.composer&&(r||e.course===2)){if(this.ao.enabled=r,this.dof.enabled=r,this.heat.enabled=e.course===2,r&&(this.dof.materialBokeh.uniforms.focus.value=this.camera.position.distanceTo(p.clone().add(new K(0,.66,0)).multiplyScalar(Wn))),this.heat.enabled){const y=new K(0,1.55,0).multiplyScalar(Wn).project(this.camera);this.heat.uniforms.center.value.set(y.x*.5+.5,y.y*.5+.5),this.heat.uniforms.time.value=i/1e3}this.composer.render()}else this.renderer.render(this.scene,this.camera)}dispose(){var t,i,s,o,u,a,r;this.observer.disconnect(),this.room.dispose(),(t=this.reflection)==null||t.dispose(),(i=this.particles)==null||i.dispose(),(s=this.ao)==null||s.dispose(),(o=this.dof)==null||o.dispose(),(u=this.output)==null||u.dispose(),(a=this.heat)==null||a.dispose(),(r=this.composer)==null||r.dispose();const e=new sn;e.add(...this.shadows.flat()),zo(e),zo(this.course);for(const c of this.models)zo(c.group);this.environment.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function eS(){return{credentialsUrl:"",policy:"all"}}function Ep(n){if(!Array.isArray(n)||n.length>16)throw new Error("Invalid relay configuration.");return n.map(e=>{if(!e||typeof e!="object")throw new Error("Invalid relay configuration.");const t=e,i=Array.isArray(t.urls)?t.urls:[t.urls];if(!i.length||i.length>16||i.some(u=>typeof u!="string"||u.length>512||!/^(?:stun|stuns|turn|turns):[a-zA-Z0-9.\[\]:-]+(?:\?transport=(?:udp|tcp))?$/.test(u)))throw new Error("Invalid relay configuration.");const s=i.filter(u=>!/:53(?:\?|$)/.test(u)),o=s.some(u=>/^turns?:/.test(u));if(o&&(typeof t.username!="string"||!t.username||t.username.length>4096||typeof t.credential!="string"||!t.credential||t.credential.length>4096))throw new Error("Invalid relay credentials.");return{urls:s,...o?{username:t.username,credential:t.credential}:{}}}).filter(e=>e.urls.length>0)}function Tp(n){return n.some(e=>(Array.isArray(e.urls)?e.urls:[e.urls]).some(t=>/^turns?:/.test(t)))}async function tS(n,e,t,i=fetch){const s=new URL(n);if(s.username||s.password||s.protocol!=="https:"&&!(s.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(s.hostname)))throw new Error("Relay credentials require an HTTPS endpoint.");if(!e)throw new Error("Connection verification is required.");const o=Date.now(),u=AbortSignal.timeout(12e3),a=await i(s.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:e}),credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.any([t,u])});if(!a.ok)throw new Error(a.status===429?"Too many connection attempts. Wait a minute and try again.":a.status===403?"Connection verification failed. Please try again.":"The relay credential service is unavailable. Please try again.");const r=await a.json(),c=Ep(r.iceServers),p=Number(r.ttlSeconds);if(!Tp(c)||!Number.isInteger(p)||p<600||p>3600)throw new Error("Invalid relay configuration.");const l=o+p*1e3-3e4;if(l<=Date.now())throw new Error("Relay credentials expired. Please reconnect.");return{iceServers:c,expiresAt:l}}function nS(n){let e,t;if(n.forEach(o=>{o.type==="transport"&&o.selectedCandidatePairId&&(e=o.selectedCandidatePairId)}),e&&(t=n.get(e)),t||n.forEach(o=>{o.type==="candidate-pair"&&o.state==="succeeded"&&o.nominated&&(t=o)}),!t)return"unknown";const i=t,s=[n.get(i.localCandidateId??""),n.get(i.remoteCandidateId??"")];return s.some(o=>(o==null?void 0:o.candidateType)==="relay")?"relay":s.some(Boolean)?"direct":"unknown"}var Ol={exports:{}},gf;function iS(){return gf||(gf=1,(function(n,e){(function(i,s){n.exports=s()})(self,()=>(()=>{var t={"./node_modules/event-lite/event-lite.js":(u=>{/**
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
 */function a(){if(!(this instanceof a))return new a}(function(r){u.exports=r;var c="listeners",p={on:f,once:h,off:d,emit:v};l(r.prototype),r.mixin=l;function l(g){for(var y in p)g[y]=p[y];return g}function f(g,y){return m(this,g).push(y),this}function h(g,y){var _=this;return x.originalListener=y,m(_,g).push(x),_;function x(){d.call(_,g,x),y.apply(this,arguments)}}function d(g,y){var _=this,x;if(!arguments.length)delete _[c];else if(y){if(x=m(_,g,!0),x){if(x=x.filter(A),!x.length)return d.call(_,g);_[c][g]=x}}else if(x=_[c],x&&(delete x[g],!Object.keys(x).length))return d.call(_);return _;function A(w){return w!==y&&w.originalListener!==y}}function v(g,y){var _=this,x=m(_,g,!0);if(!x)return!1;var A=arguments.length;if(A===1)x.forEach(S);else if(A===2)x.forEach(R);else{var w=Array.prototype.slice.call(arguments,1);x.forEach(T)}return!!x.length;function S(b){b.call(_)}function R(b){b.call(_,y)}function T(b){b.apply(_,w)}}function m(g,y,_){if(!(_&&!g[c])){var x=g[c]||(g[c]={});return x[y]||(x[y]=[])}}})(a)}),"./node_modules/ieee754/index.js":((u,a)=>{a.read=function(r,c,p,l,f){var h,d,v=f*8-l-1,m=(1<<v)-1,g=m>>1,y=-7,_=p?f-1:0,x=p?-1:1,A=r[c+_];for(_+=x,h=A&(1<<-y)-1,A>>=-y,y+=v;y>0;h=h*256+r[c+_],_+=x,y-=8);for(d=h&(1<<-y)-1,h>>=-y,y+=l;y>0;d=d*256+r[c+_],_+=x,y-=8);if(h===0)h=1-g;else{if(h===m)return d?NaN:(A?-1:1)*(1/0);d=d+Math.pow(2,l),h=h-g}return(A?-1:1)*d*Math.pow(2,h-l)},a.write=function(r,c,p,l,f,h){var d,v,m,g=h*8-f-1,y=(1<<g)-1,_=y>>1,x=f===23?Math.pow(2,-24)-Math.pow(2,-77):0,A=l?0:h-1,w=l?1:-1,S=c<0||c===0&&1/c<0?1:0;for(c=Math.abs(c),isNaN(c)||c===1/0?(v=isNaN(c)?1:0,d=y):(d=Math.floor(Math.log(c)/Math.LN2),c*(m=Math.pow(2,-d))<1&&(d--,m*=2),d+_>=1?c+=x/m:c+=x*Math.pow(2,1-_),c*m>=2&&(d++,m/=2),d+_>=y?(v=0,d=y):d+_>=1?(v=(c*m-1)*Math.pow(2,f),d=d+_):(v=c*Math.pow(2,_-1)*Math.pow(2,f),d=0));f>=8;r[p+A]=v&255,A+=w,v/=256,f-=8);for(d=d<<f|v,g+=f;g>0;r[p+A]=d&255,A+=w,d/=256,g-=8);r[p+A-w]|=S*128}}),"./node_modules/int64-buffer/int64-buffer.js":(function(u,a){(function(r){var c="undefined",p=c!==typeof Buffer&&Buffer,l=c!==typeof Uint8Array&&Uint8Array,f=c!==typeof ArrayBuffer&&ArrayBuffer,h=[0,0,0,0,0,0,0,0],d=Array.isArray||U,v=4294967296,m=16777216,g;y("Uint64BE",!0,!0),y("Int64BE",!0,!1),y("Uint64LE",!1,!0),y("Int64LE",!1,!1);function y(O,C,I){var B=C?0:4,k=C?4:0,X=C?0:3,oe=C?1:2,ae=C?2:1,ee=C?3:0,he=C?T:M,ne=C?b:P,ce=se.prototype,z="is"+O,j="_"+z;return ce.buffer=void 0,ce.offset=0,ce[j]=!0,ce.toNumber=N,ce.toString=E,ce.toJSON=N,ce.toArray=_,p&&(ce.toBuffer=x),l&&(ce.toArrayBuffer=A),se[z]=ue,r[O]=se,se;function se(Y,Z,te,Q){return this instanceof se?_e(this,Y,Z,te,Q):new se(Y,Z,te,Q)}function ue(Y){return!!(Y&&Y[j])}function _e(Y,Z,te,Q,L){if(l&&f&&(Z instanceof f&&(Z=new l(Z)),Q instanceof f&&(Q=new l(Q))),!Z&&!te&&!Q&&!g){Y.buffer=R(h,0);return}if(!w(Z,te)){var D=g||Array;L=te,Q=Z,te=0,Z=new D(8)}Y.buffer=Z,Y.offset=te|=0,c!==typeof Q&&(typeof Q=="string"?F(Z,te,Q,L||10):w(Q,L)?S(Z,te,Q,L):typeof L=="number"?(q(Z,te+B,Q),q(Z,te+k,L)):Q>0?he(Z,te,Q):Q<0?ne(Z,te,Q):S(Z,te,h,0))}function F(Y,Z,te,Q){var L=0,D=te.length,H=0,ie=0;te[0]==="-"&&L++;for(var me=L;L<D;){var ge=parseInt(te[L++],Q);if(!(ge>=0))break;ie=ie*Q+ge,H=H*Q+Math.floor(ie/v),ie%=v}me&&(H=~H,ie?ie=v-ie:H++),q(Y,Z+B,H),q(Y,Z+k,ie)}function N(){var Y=this.buffer,Z=this.offset,te=$(Y,Z+B),Q=$(Y,Z+k);return I||(te|=0),te?te*v+Q:Q}function E(Y){var Z=this.buffer,te=this.offset,Q=$(Z,te+B),L=$(Z,te+k),D="",H=!I&&Q&2147483648;for(H&&(Q=~Q,L=v-L),Y=Y||10;;){var ie=Q%Y*v+L;if(Q=Math.floor(Q/Y),L=Math.floor(ie/Y),D=(ie%Y).toString(Y)+D,!Q&&!L)break}return H&&(D="-"+D),D}function q(Y,Z,te){Y[Z+ee]=te&255,te=te>>8,Y[Z+ae]=te&255,te=te>>8,Y[Z+oe]=te&255,te=te>>8,Y[Z+X]=te&255}function $(Y,Z){return Y[Z+X]*m+(Y[Z+oe]<<16)+(Y[Z+ae]<<8)+Y[Z+ee]}}function _(O){var C=this.buffer,I=this.offset;return g=null,O!==!1&&I===0&&C.length===8&&d(C)?C:R(C,I)}function x(O){var C=this.buffer,I=this.offset;if(g=p,O!==!1&&I===0&&C.length===8&&Buffer.isBuffer(C))return C;var B=new p(8);return S(B,0,C,I),B}function A(O){var C=this.buffer,I=this.offset,B=C.buffer;if(g=l,O!==!1&&I===0&&B instanceof f&&B.byteLength===8)return B;var k=new l(8);return S(k,0,C,I),k.buffer}function w(O,C){var I=O&&O.length;return C|=0,I&&C+8<=I&&typeof O[C]!="string"}function S(O,C,I,B){C|=0,B|=0;for(var k=0;k<8;k++)O[C++]=I[B++]&255}function R(O,C){return Array.prototype.slice.call(O,C,C+8)}function T(O,C,I){for(var B=C+8;B>C;)O[--B]=I&255,I/=256}function b(O,C,I){var B=C+8;for(I++;B>C;)O[--B]=-I&255^255,I/=256}function M(O,C,I){for(var B=C+8;C<B;)O[C++]=I&255,I/=256}function P(O,C,I){var B=C+8;for(I++;C<B;)O[C++]=-I&255^255,I/=256}function U(O){return!!O&&Object.prototype.toString.call(O)=="[object Array]"}})(typeof a.nodeName!="string"?a:this||{})}),"./node_modules/msgpack-lite/lib/browser.js":((u,a,r)=>{a.encode=r("./node_modules/msgpack-lite/lib/encode.js").encode,a.decode=r("./node_modules/msgpack-lite/lib/decode.js").decode,a.Encoder=r("./node_modules/msgpack-lite/lib/encoder.js").Encoder,a.Decoder=r("./node_modules/msgpack-lite/lib/decoder.js").Decoder,a.createCodec=r("./node_modules/msgpack-lite/lib/ext.js").createCodec,a.codec=r("./node_modules/msgpack-lite/lib/codec.js").codec}),"./node_modules/msgpack-lite/lib/buffer-global.js":(function(u){u.exports=a(typeof Buffer<"u"&&Buffer)||a(this.Buffer)||a(typeof window<"u"&&window.Buffer)||this.Buffer;function a(r){return r&&r.isBuffer&&r}}),"./node_modules/msgpack-lite/lib/buffer-lite.js":((u,a)=>{a.copy=p,a.toString=c,a.write=r;function r(l,f){for(var h=this,d=f||(f|=0),v=l.length,m=0,g=0;g<v;)m=l.charCodeAt(g++),m<128?h[d++]=m:m<2048?(h[d++]=192|m>>>6,h[d++]=128|m&63):m<55296||m>57343?(h[d++]=224|m>>>12,h[d++]=128|m>>>6&63,h[d++]=128|m&63):(m=(m-55296<<10|l.charCodeAt(g++)-56320)+65536,h[d++]=240|m>>>18,h[d++]=128|m>>>12&63,h[d++]=128|m>>>6&63,h[d++]=128|m&63);return d-f}function c(l,f,h){var d=this,v=f|0;h||(h=d.length);for(var m="",g=0;v<h;){if(g=d[v++],g<128){m+=String.fromCharCode(g);continue}(g&224)===192?g=(g&31)<<6|d[v++]&63:(g&240)===224?g=(g&15)<<12|(d[v++]&63)<<6|d[v++]&63:(g&248)===240&&(g=(g&7)<<18|(d[v++]&63)<<12|(d[v++]&63)<<6|d[v++]&63),g>=65536?(g-=65536,m+=String.fromCharCode((g>>>10)+55296,(g&1023)+56320)):m+=String.fromCharCode(g)}return m}function p(l,f,h,d){var v;h||(h=0),!d&&d!==0&&(d=this.length),f||(f=0);var m=d-h;if(l===this&&h<f&&f<d)for(v=m-1;v>=0;v--)l[v+f]=this[v+h];else for(v=0;v<m;v++)l[v+f]=this[v+h];return m}}),"./node_modules/msgpack-lite/lib/bufferish-array.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=u.exports=l(0);p.alloc=l,p.concat=c.concat,p.from=f;function l(h){return new Array(h)}function f(h){if(!c.isBuffer(h)&&c.isView(h))h=c.Uint8Array.from(h);else if(c.isArrayBuffer(h))h=new Uint8Array(h);else{if(typeof h=="string")return c.from.call(p,h);if(typeof h=="number")throw new TypeError('"value" argument must not be a number')}return Array.prototype.slice.call(h)}}),"./node_modules/msgpack-lite/lib/bufferish-buffer.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,l=u.exports=c.hasBuffer?f(0):[];l.alloc=c.hasBuffer&&p.alloc||f,l.concat=c.concat,l.from=h;function f(d){return new p(d)}function h(d){if(!c.isBuffer(d)&&c.isView(d))d=c.Uint8Array.from(d);else if(c.isArrayBuffer(d))d=new Uint8Array(d);else{if(typeof d=="string")return c.from.call(l,d);if(typeof d=="number")throw new TypeError('"value" argument must not be a number')}return p.from&&p.from.length!==1?p.from(d):new p(d)}}),"./node_modules/msgpack-lite/lib/bufferish-proto.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/buffer-lite.js");a.copy=d,a.slice=v,a.toString=m,a.write=g("write");var p=r("./node_modules/msgpack-lite/lib/bufferish.js"),l=p.global,f=p.hasBuffer&&"TYPED_ARRAY_SUPPORT"in l,h=f&&!l.TYPED_ARRAY_SUPPORT;function d(y,_,x,A){var w=p.isBuffer(this),S=p.isBuffer(y);if(w&&S)return this.copy(y,_,x,A);if(!h&&!w&&!S&&p.isView(this)&&p.isView(y)){var R=x||A!=null?v.call(this,x,A):this;return y.set(R,_),R.length}else return c.copy.call(this,y,_,x,A)}function v(y,_){var x=this.slice||!h&&this.subarray;if(x)return x.call(this,y,_);var A=p.alloc.call(this,_-y);return d.call(this,A,0,y,_),A}function m(y,_,x){var A=!f&&p.isBuffer(this)?this.toString:c.toString;return A.apply(this,arguments)}function g(y){return _;function _(){var x=this[y]||c[y];return x.apply(this,arguments)}}}),"./node_modules/msgpack-lite/lib/bufferish-uint8array.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=u.exports=c.hasArrayBuffer?l(0):[];p.alloc=l,p.concat=c.concat,p.from=f;function l(h){return new Uint8Array(h)}function f(h){if(c.isView(h)){var d=h.byteOffset,v=h.byteLength;h=h.buffer,h.byteLength!==v&&(h.slice?h=h.slice(d,d+v):(h=new Uint8Array(h),h.byteLength!==v&&(h=Array.prototype.slice.call(h,d,d+v))))}else{if(typeof h=="string")return c.from.call(p,h);if(typeof h=="number")throw new TypeError('"value" argument must not be a number')}return new Uint8Array(h)}}),"./node_modules/msgpack-lite/lib/bufferish.js":((u,a,r)=>{var c=a.global=r("./node_modules/msgpack-lite/lib/buffer-global.js"),p=a.hasBuffer=c&&!!c.isBuffer,l=a.hasArrayBuffer=typeof ArrayBuffer<"u",f=a.isArray=r("../node_modules/isarray/index.js");a.isArrayBuffer=l?S:b;var h=a.isBuffer=p?c.isBuffer:b,d=a.isView=l?ArrayBuffer.isView||M("ArrayBuffer","buffer"):b;a.alloc=x,a.concat=A,a.from=_;var v=a.Array=r("./node_modules/msgpack-lite/lib/bufferish-array.js"),m=a.Buffer=r("./node_modules/msgpack-lite/lib/bufferish-buffer.js"),g=a.Uint8Array=r("./node_modules/msgpack-lite/lib/bufferish-uint8array.js"),y=a.prototype=r("./node_modules/msgpack-lite/lib/bufferish-proto.js");function _(P){return typeof P=="string"?R.call(this,P):T(this).from(P)}function x(P){return T(this).alloc(P)}function A(P,U){U||(U=0,Array.prototype.forEach.call(P,B));var O=this!==a&&this||P[0],C=x.call(O,U),I=0;return Array.prototype.forEach.call(P,k),C;function B(X){U+=X.length}function k(X){I+=y.copy.call(X,C,I)}}var w=M("ArrayBuffer");function S(P){return P instanceof ArrayBuffer||w(P)}function R(P){var U=P.length*3,O=x.call(this,U),C=y.write.call(O,P);return U!==C&&(O=y.slice.call(O,0,C)),O}function T(P){return h(P)?m:d(P)?g:f(P)?v:p?m:l?g:v}function b(){return!1}function M(P,U){return P="[object "+P+"]",function(O){return O!=null&&{}.toString.call(U?O[U]:O)===P}}}),"./node_modules/msgpack-lite/lib/codec-base.js":((u,a,r)=>{var c=r("../node_modules/isarray/index.js");a.createCodec=m,a.install=f,a.filter=v;var p=r("./node_modules/msgpack-lite/lib/bufferish.js");function l(g){if(!(this instanceof l))return new l(g);this.options=g,this.init()}l.prototype.init=function(){var g=this.options;return g&&g.uint8array&&(this.bufferish=p.Uint8Array),this};function f(g){for(var y in g)l.prototype[y]=h(l.prototype[y],g[y])}function h(g,y){return g&&y?_:g||y;function _(){return g.apply(this,arguments),y.apply(this,arguments)}}function d(g){return g=g.slice(),function(_){return g.reduce(y,_)};function y(_,x){return x(_)}}function v(g){return c(g)?d(g):g}function m(g){return new l(g)}a.preset=m({preset:!0})}),"./node_modules/msgpack-lite/lib/codec.js":((u,a,r)=>{r("./node_modules/msgpack-lite/lib/read-core.js"),r("./node_modules/msgpack-lite/lib/write-core.js"),a.codec={preset:r("./node_modules/msgpack-lite/lib/codec-base.js").preset}}),"./node_modules/msgpack-lite/lib/decode-buffer.js":((u,a,r)=>{a.DecodeBuffer=l;var c=r("./node_modules/msgpack-lite/lib/read-core.js").preset,p=r("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexDecoder;p.mixin(l.prototype);function l(f){if(!(this instanceof l))return new l(f);if(f&&(this.options=f,f.codec)){var h=this.codec=f.codec;h.bufferish&&(this.bufferish=h.bufferish)}}l.prototype.codec=c,l.prototype.fetch=function(){return this.codec.decode(this)}}),"./node_modules/msgpack-lite/lib/decode.js":((u,a,r)=>{a.decode=p;var c=r("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function p(l,f){var h=new c(f);return h.write(l),h.read()}}),"./node_modules/msgpack-lite/lib/decoder.js":((u,a,r)=>{a.Decoder=l;var c=r("./node_modules/event-lite/event-lite.js"),p=r("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function l(f){if(!(this instanceof l))return new l(f);p.call(this,f)}l.prototype=new p,c.mixin(l.prototype),l.prototype.decode=function(f){arguments.length&&this.write(f),this.flush()},l.prototype.push=function(f){this.emit("data",f)},l.prototype.end=function(f){this.decode(f),this.emit("end")}}),"./node_modules/msgpack-lite/lib/encode-buffer.js":((u,a,r)=>{a.EncodeBuffer=l;var c=r("./node_modules/msgpack-lite/lib/write-core.js").preset,p=r("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexEncoder;p.mixin(l.prototype);function l(f){if(!(this instanceof l))return new l(f);if(f&&(this.options=f,f.codec)){var h=this.codec=f.codec;h.bufferish&&(this.bufferish=h.bufferish)}}l.prototype.codec=c,l.prototype.write=function(f){this.codec.encode(this,f)}}),"./node_modules/msgpack-lite/lib/encode.js":((u,a,r)=>{a.encode=p;var c=r("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function p(l,f){var h=new c(f);return h.write(l),h.read()}}),"./node_modules/msgpack-lite/lib/encoder.js":((u,a,r)=>{a.Encoder=l;var c=r("./node_modules/event-lite/event-lite.js"),p=r("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function l(f){if(!(this instanceof l))return new l(f);p.call(this,f)}l.prototype=new p,c.mixin(l.prototype),l.prototype.encode=function(f){this.write(f),this.emit("data",this.read())},l.prototype.end=function(f){arguments.length&&this.encode(f),this.flush(),this.emit("end")}}),"./node_modules/msgpack-lite/lib/ext-buffer.js":((u,a,r)=>{a.ExtBuffer=p;var c=r("./node_modules/msgpack-lite/lib/bufferish.js");function p(l,f){if(!(this instanceof p))return new p(l,f);this.buffer=c.from(l),this.type=f}}),"./node_modules/msgpack-lite/lib/ext-packer.js":((u,a,r)=>{a.setExtPackers=d;var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,l=c.Uint8Array.from,f,h={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function d(_){_.addExtPacker(14,Error,[y,v]),_.addExtPacker(1,EvalError,[y,v]),_.addExtPacker(2,RangeError,[y,v]),_.addExtPacker(3,ReferenceError,[y,v]),_.addExtPacker(4,SyntaxError,[y,v]),_.addExtPacker(5,TypeError,[y,v]),_.addExtPacker(6,URIError,[y,v]),_.addExtPacker(10,RegExp,[g,v]),_.addExtPacker(11,Boolean,[m,v]),_.addExtPacker(12,String,[m,v]),_.addExtPacker(13,Date,[Number,v]),_.addExtPacker(15,Number,[m,v]),typeof Uint8Array<"u"&&(_.addExtPacker(17,Int8Array,l),_.addExtPacker(18,Uint8Array,l),_.addExtPacker(19,Int16Array,l),_.addExtPacker(20,Uint16Array,l),_.addExtPacker(21,Int32Array,l),_.addExtPacker(22,Uint32Array,l),_.addExtPacker(23,Float32Array,l),typeof Float64Array<"u"&&_.addExtPacker(24,Float64Array,l),typeof Uint8ClampedArray<"u"&&_.addExtPacker(25,Uint8ClampedArray,l),_.addExtPacker(26,ArrayBuffer,l),_.addExtPacker(29,DataView,l)),c.hasBuffer&&_.addExtPacker(27,p,c.from)}function v(_){return f||(f=r("./node_modules/msgpack-lite/lib/encode.js").encode),f(_)}function m(_){return _.valueOf()}function g(_){_=RegExp.prototype.toString.call(_).split("/"),_.shift();var x=[_.pop()];return x.unshift(_.join("/")),x}function y(_){var x={};for(var A in h)x[A]=_[A];return x}}),"./node_modules/msgpack-lite/lib/ext-unpacker.js":((u,a,r)=>{a.setExtUnpackers=h;var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,l,f={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function h(_){_.addExtUnpacker(14,[d,m(Error)]),_.addExtUnpacker(1,[d,m(EvalError)]),_.addExtUnpacker(2,[d,m(RangeError)]),_.addExtUnpacker(3,[d,m(ReferenceError)]),_.addExtUnpacker(4,[d,m(SyntaxError)]),_.addExtUnpacker(5,[d,m(TypeError)]),_.addExtUnpacker(6,[d,m(URIError)]),_.addExtUnpacker(10,[d,v]),_.addExtUnpacker(11,[d,g(Boolean)]),_.addExtUnpacker(12,[d,g(String)]),_.addExtUnpacker(13,[d,g(Date)]),_.addExtUnpacker(15,[d,g(Number)]),typeof Uint8Array<"u"&&(_.addExtUnpacker(17,g(Int8Array)),_.addExtUnpacker(18,g(Uint8Array)),_.addExtUnpacker(19,[y,g(Int16Array)]),_.addExtUnpacker(20,[y,g(Uint16Array)]),_.addExtUnpacker(21,[y,g(Int32Array)]),_.addExtUnpacker(22,[y,g(Uint32Array)]),_.addExtUnpacker(23,[y,g(Float32Array)]),typeof Float64Array<"u"&&_.addExtUnpacker(24,[y,g(Float64Array)]),typeof Uint8ClampedArray<"u"&&_.addExtUnpacker(25,g(Uint8ClampedArray)),_.addExtUnpacker(26,y),_.addExtUnpacker(29,[y,g(DataView)])),c.hasBuffer&&_.addExtUnpacker(27,g(p))}function d(_){return l||(l=r("./node_modules/msgpack-lite/lib/decode.js").decode),l(_)}function v(_){return RegExp.apply(null,_)}function m(_){return function(x){var A=new _;for(var w in f)A[w]=x[w];return A}}function g(_){return function(x){return new _(x)}}function y(_){return new Uint8Array(_).buffer}}),"./node_modules/msgpack-lite/lib/ext.js":((u,a,r)=>{r("./node_modules/msgpack-lite/lib/read-core.js"),r("./node_modules/msgpack-lite/lib/write-core.js"),a.createCodec=r("./node_modules/msgpack-lite/lib/codec-base.js").createCodec}),"./node_modules/msgpack-lite/lib/flex-buffer.js":((u,a,r)=>{a.FlexDecoder=h,a.FlexEncoder=d;var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=2048,l=65536,f="BUFFER_SHORTAGE";function h(){if(!(this instanceof h))return new h}function d(){if(!(this instanceof d))return new d}h.mixin=w(v()),h.mixin(h.prototype),d.mixin=w(m()),d.mixin(d.prototype);function v(){return{bufferish:c,write:S,fetch:y,flush:R,push:x,pull:A,read:_,reserve:T,offset:0};function S(b){var M=this.offset?c.prototype.slice.call(this.buffer,this.offset):this.buffer;this.buffer=M?b?this.bufferish.concat([M,b]):M:b,this.offset=0}function R(){for(;this.offset<this.buffer.length;){var b=this.offset,M;try{M=this.fetch()}catch(P){if(P&&P.message!=f)throw P;this.offset=b;break}this.push(M)}}function T(b){var M=this.offset,P=M+b;if(P>this.buffer.length)throw new Error(f);return this.offset=P,M}}function m(){return{bufferish:c,write:g,fetch:S,flush:R,push:x,pull:T,read:_,reserve:b,send:M,maxBufferSize:l,minBufferSize:p,offset:0,start:0};function S(){var P=this.start;if(P<this.offset){var U=this.start=this.offset;return c.prototype.slice.call(this.buffer,P,U)}}function R(){for(;this.start<this.offset;){var P=this.fetch();P&&this.push(P)}}function T(){var P=this.buffers||(this.buffers=[]),U=P.length>1?this.bufferish.concat(P):P[0];return P.length=0,U}function b(P){var U=P|0;if(this.buffer){var O=this.buffer.length,C=this.offset|0,I=C+U;if(I<O)return this.offset=I,C;this.flush(),P=Math.max(P,Math.min(O*2,this.maxBufferSize))}return P=Math.max(P,this.minBufferSize),this.buffer=this.bufferish.alloc(P),this.start=0,this.offset=U,0}function M(P){var U=P.length;if(U>this.minBufferSize)this.flush(),this.push(P);else{var O=this.reserve(U);c.prototype.copy.call(P,this.buffer,O)}}}function g(){throw new Error("method not implemented: write()")}function y(){throw new Error("method not implemented: fetch()")}function _(){var S=this.buffers&&this.buffers.length;return S?(this.flush(),this.pull()):this.fetch()}function x(S){var R=this.buffers||(this.buffers=[]);R.push(S)}function A(){var S=this.buffers||(this.buffers=[]);return S.shift()}function w(S){return R;function R(T){for(var b in S)T[b]=S[b];return T}}}),"./node_modules/msgpack-lite/lib/read-core.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,p=r("./node_modules/msgpack-lite/lib/ext-unpacker.js"),l=r("./node_modules/msgpack-lite/lib/read-format.js").readUint8,f=r("./node_modules/msgpack-lite/lib/read-token.js"),h=r("./node_modules/msgpack-lite/lib/codec-base.js");h.install({addExtUnpacker:m,getExtUnpacker:g,init:v}),a.preset=v.call(h.preset);function d(y){var _=f.getReadToken(y);return x;function x(A){var w=l(A),S=_[w];if(!S)throw new Error("Invalid type: "+(w&&"0x"+w.toString(16)));return S(A)}}function v(){var y=this.options;return this.decode=d(y),y&&y.preset&&p.setExtUnpackers(this),this}function m(y,_){var x=this.extUnpackers||(this.extUnpackers=[]);x[y]=h.filter(_)}function g(y){var _=this.extUnpackers||(this.extUnpackers=[]);return _[y]||x;function x(A){return new c(A,y)}}}),"./node_modules/msgpack-lite/lib/read-format.js":((u,a,r)=>{var c=r("./node_modules/ieee754/index.js"),p=r("./node_modules/int64-buffer/int64-buffer.js"),l=p.Uint64BE,f=p.Int64BE;a.getReadFormat=g,a.readUint8=T;var h=r("./node_modules/msgpack-lite/lib/bufferish.js"),d=r("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=typeof Map<"u",m=!0;function g(ee){var he=h.hasArrayBuffer&&ee&&ee.binarraybuffer,ne=ee&&ee.int64,ce=v&&ee&&ee.usemap,z={map:ce?_:y,array:x,str:A,bin:he?S:w,ext:R,uint8:T,uint16:M,uint32:U,uint64:C(8,ne?k:I),int8:b,int16:P,int32:O,int64:C(8,ne?X:B),float32:C(4,oe),float64:C(8,ae)};return z}function y(ee,he){var ne={},ce,z=new Array(he),j=new Array(he),se=ee.codec.decode;for(ce=0;ce<he;ce++)z[ce]=se(ee),j[ce]=se(ee);for(ce=0;ce<he;ce++)ne[z[ce]]=j[ce];return ne}function _(ee,he){var ne=new Map,ce,z=new Array(he),j=new Array(he),se=ee.codec.decode;for(ce=0;ce<he;ce++)z[ce]=se(ee),j[ce]=se(ee);for(ce=0;ce<he;ce++)ne.set(z[ce],j[ce]);return ne}function x(ee,he){for(var ne=new Array(he),ce=ee.codec.decode,z=0;z<he;z++)ne[z]=ce(ee);return ne}function A(ee,he){var ne=ee.reserve(he),ce=ne+he;return d.toString.call(ee.buffer,"utf-8",ne,ce)}function w(ee,he){var ne=ee.reserve(he),ce=ne+he,z=d.slice.call(ee.buffer,ne,ce);return h.from(z)}function S(ee,he){var ne=ee.reserve(he),ce=ne+he,z=d.slice.call(ee.buffer,ne,ce);return h.Uint8Array.from(z).buffer}function R(ee,he){var ne=ee.reserve(he+1),ce=ee.buffer[ne++],z=ne+he,j=ee.codec.getExtUnpacker(ce);if(!j)throw new Error("Invalid ext type: "+(ce&&"0x"+ce.toString(16)));var se=d.slice.call(ee.buffer,ne,z);return j(se)}function T(ee){var he=ee.reserve(1);return ee.buffer[he]}function b(ee){var he=ee.reserve(1),ne=ee.buffer[he];return ne&128?ne-256:ne}function M(ee){var he=ee.reserve(2),ne=ee.buffer;return ne[he++]<<8|ne[he]}function P(ee){var he=ee.reserve(2),ne=ee.buffer,ce=ne[he++]<<8|ne[he];return ce&32768?ce-65536:ce}function U(ee){var he=ee.reserve(4),ne=ee.buffer;return ne[he++]*16777216+(ne[he++]<<16)+(ne[he++]<<8)+ne[he]}function O(ee){var he=ee.reserve(4),ne=ee.buffer;return ne[he++]<<24|ne[he++]<<16|ne[he++]<<8|ne[he]}function C(ee,he){return function(ne){var ce=ne.reserve(ee);return he.call(ne.buffer,ce,m)}}function I(ee){return new l(this,ee).toNumber()}function B(ee){return new f(this,ee).toNumber()}function k(ee){return new l(this,ee)}function X(ee){return new f(this,ee)}function oe(ee){return c.read(this,ee,!1,23,4)}function ae(ee){return c.read(this,ee,!1,52,8)}}),"./node_modules/msgpack-lite/lib/read-token.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/read-format.js");a.getReadToken=p;function p(m){var g=c.getReadFormat(m);return m&&m.useraw?f(g):l(g)}function l(m){var g,y=new Array(256);for(g=0;g<=127;g++)y[g]=h(g);for(g=128;g<=143;g++)y[g]=v(g-128,m.map);for(g=144;g<=159;g++)y[g]=v(g-144,m.array);for(g=160;g<=191;g++)y[g]=v(g-160,m.str);for(y[192]=h(null),y[193]=null,y[194]=h(!1),y[195]=h(!0),y[196]=d(m.uint8,m.bin),y[197]=d(m.uint16,m.bin),y[198]=d(m.uint32,m.bin),y[199]=d(m.uint8,m.ext),y[200]=d(m.uint16,m.ext),y[201]=d(m.uint32,m.ext),y[202]=m.float32,y[203]=m.float64,y[204]=m.uint8,y[205]=m.uint16,y[206]=m.uint32,y[207]=m.uint64,y[208]=m.int8,y[209]=m.int16,y[210]=m.int32,y[211]=m.int64,y[212]=v(1,m.ext),y[213]=v(2,m.ext),y[214]=v(4,m.ext),y[215]=v(8,m.ext),y[216]=v(16,m.ext),y[217]=d(m.uint8,m.str),y[218]=d(m.uint16,m.str),y[219]=d(m.uint32,m.str),y[220]=d(m.uint16,m.array),y[221]=d(m.uint32,m.array),y[222]=d(m.uint16,m.map),y[223]=d(m.uint32,m.map),g=224;g<=255;g++)y[g]=h(g-256);return y}function f(m){var g,y=l(m).slice();for(y[217]=y[196],y[218]=y[197],y[219]=y[198],g=160;g<=191;g++)y[g]=v(g-160,m.bin);return y}function h(m){return function(){return m}}function d(m,g){return function(y){var _=m(y);return g(y,_)}}function v(m,g){return function(y){return g(y,m)}}}),"./node_modules/msgpack-lite/lib/write-core.js":((u,a,r)=>{var c=r("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,p=r("./node_modules/msgpack-lite/lib/ext-packer.js"),l=r("./node_modules/msgpack-lite/lib/write-type.js"),f=r("./node_modules/msgpack-lite/lib/codec-base.js");f.install({addExtPacker:v,getExtPacker:m,init:d}),a.preset=d.call(f.preset);function h(g){var y=l.getWriteType(g);return _;function _(x,A){var w=y[typeof A];if(!w)throw new Error('Unsupported type "'+typeof A+'": '+A);w(x,A)}}function d(){var g=this.options;return this.encode=h(g),g&&g.preset&&p.setExtPackers(this),this}function v(g,y,_){_=f.filter(_);var x=y.name;if(x&&x!=="Object"){var A=this.extPackers||(this.extPackers={});A[x]=S}else{var w=this.extEncoderList||(this.extEncoderList=[]);w.unshift([y,S])}function S(R){return _&&(R=_(R)),new c(R,g)}}function m(g){var y=this.extPackers||(this.extPackers={}),_=g.constructor,x=_&&_.name&&y[_.name];if(x)return x;for(var A=this.extEncoderList||(this.extEncoderList=[]),w=A.length,S=0;S<w;S++){var R=A[S];if(_===R[0])return R[1]}}}),"./node_modules/msgpack-lite/lib/write-token.js":((u,a,r)=>{var c=r("./node_modules/ieee754/index.js"),p=r("./node_modules/int64-buffer/int64-buffer.js"),l=p.Uint64BE,f=p.Int64BE,h=r("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,d=r("./node_modules/msgpack-lite/lib/bufferish.js"),v=d.global,m=d.hasBuffer&&"TYPED_ARRAY_SUPPORT"in v,g=m&&!v.TYPED_ARRAY_SUPPORT,y=d.hasBuffer&&v.prototype||{};a.getWriteToken=_;function _(C){return C&&C.uint8array?x():g||d.hasBuffer&&C&&C.safe?w():A()}function x(){var C=A();return C[202]=b(202,4,U),C[203]=b(203,8,O),C}function A(){var C=h.slice();return C[196]=S(196),C[197]=R(197),C[198]=T(198),C[199]=S(199),C[200]=R(200),C[201]=T(201),C[202]=b(202,4,y.writeFloatBE||U,!0),C[203]=b(203,8,y.writeDoubleBE||O,!0),C[204]=S(204),C[205]=R(205),C[206]=T(206),C[207]=b(207,8,M),C[208]=S(208),C[209]=R(209),C[210]=T(210),C[211]=b(211,8,P),C[217]=S(217),C[218]=R(218),C[219]=T(219),C[220]=R(220),C[221]=T(221),C[222]=R(222),C[223]=T(223),C}function w(){var C=h.slice();return C[196]=b(196,1,v.prototype.writeUInt8),C[197]=b(197,2,v.prototype.writeUInt16BE),C[198]=b(198,4,v.prototype.writeUInt32BE),C[199]=b(199,1,v.prototype.writeUInt8),C[200]=b(200,2,v.prototype.writeUInt16BE),C[201]=b(201,4,v.prototype.writeUInt32BE),C[202]=b(202,4,v.prototype.writeFloatBE),C[203]=b(203,8,v.prototype.writeDoubleBE),C[204]=b(204,1,v.prototype.writeUInt8),C[205]=b(205,2,v.prototype.writeUInt16BE),C[206]=b(206,4,v.prototype.writeUInt32BE),C[207]=b(207,8,M),C[208]=b(208,1,v.prototype.writeInt8),C[209]=b(209,2,v.prototype.writeInt16BE),C[210]=b(210,4,v.prototype.writeInt32BE),C[211]=b(211,8,P),C[217]=b(217,1,v.prototype.writeUInt8),C[218]=b(218,2,v.prototype.writeUInt16BE),C[219]=b(219,4,v.prototype.writeUInt32BE),C[220]=b(220,2,v.prototype.writeUInt16BE),C[221]=b(221,4,v.prototype.writeUInt32BE),C[222]=b(222,2,v.prototype.writeUInt16BE),C[223]=b(223,4,v.prototype.writeUInt32BE),C}function S(C){return function(I,B){var k=I.reserve(2),X=I.buffer;X[k++]=C,X[k]=B}}function R(C){return function(I,B){var k=I.reserve(3),X=I.buffer;X[k++]=C,X[k++]=B>>>8,X[k]=B}}function T(C){return function(I,B){var k=I.reserve(5),X=I.buffer;X[k++]=C,X[k++]=B>>>24,X[k++]=B>>>16,X[k++]=B>>>8,X[k]=B}}function b(C,I,B,k){return function(X,oe){var ae=X.reserve(I+1);X.buffer[ae++]=C,B.call(X.buffer,oe,ae,k)}}function M(C,I){new l(this,I,C)}function P(C,I){new f(this,I,C)}function U(C,I){c.write(this,C,I,!1,23,4)}function O(C,I){c.write(this,C,I,!1,52,8)}}),"./node_modules/msgpack-lite/lib/write-type.js":((u,a,r)=>{var c=r("../node_modules/isarray/index.js"),p=r("./node_modules/int64-buffer/int64-buffer.js"),l=p.Uint64BE,f=p.Int64BE,h=r("./node_modules/msgpack-lite/lib/bufferish.js"),d=r("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=r("./node_modules/msgpack-lite/lib/write-token.js"),m=r("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,g=r("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,y=typeof Uint8Array<"u",_=typeof Map<"u",x=[];x[1]=212,x[2]=213,x[4]=214,x[8]=215,x[16]=216,a.getWriteType=A;function A(w){var S=v.getWriteToken(w),R=w&&w.useraw,T=y&&w&&w.binarraybuffer,b=T?h.isArrayBuffer:h.isBuffer,M=T?j:z,P=_&&w&&w.usemap,U=P?_e:ue,O={boolean:C,function:ne,number:I,object:R?he:ee,string:ae(R?oe:X),symbol:ne,undefined:ne};return O;function C(N,E){var q=E?195:194;S[q](N,E)}function I(N,E){var q=E|0,$;if(E!==q){$=203,S[$](N,E);return}else-32<=q&&q<=127?$=q&255:0<=q?$=q<=255?204:q<=65535?205:206:$=-128<=q?208:-32768<=q?209:210;S[$](N,q)}function B(N,E){var q=207;S[q](N,E.toArray())}function k(N,E){var q=211;S[q](N,E.toArray())}function X(N){return N<32?1:N<=255?2:N<=65535?3:5}function oe(N){return N<32?1:N<=65535?3:5}function ae(N){return E;function E(q,$){var Y=$.length,Z=5+Y*3;q.offset=q.reserve(Z);var te=q.buffer,Q=N(Y),L=q.offset+Q;Y=d.write.call(te,$,L);var D=N(Y);if(Q!==D){var H=L+D-Q,ie=L+Y;d.copy.call(te,te,H,L,ie)}var me=D===1?160+Y:D<=3?215+D:219;S[me](q,Y),q.offset+=Y}}function ee(N,E){if(E===null)return ne(N,E);if(b(E))return M(N,E);if(c(E))return ce(N,E);if(l.isUint64BE(E))return B(N,E);if(f.isInt64BE(E))return k(N,E);var q=N.codec.getExtPacker(E);if(q&&(E=q(E)),E instanceof g)return se(N,E);U(N,E)}function he(N,E){if(b(E))return F(N,E);ee(N,E)}function ne(N,E){var q=192;S[q](N,E)}function ce(N,E){var q=E.length,$=q<16?144+q:q<=65535?220:221;S[$](N,q);for(var Y=N.codec.encode,Z=0;Z<q;Z++)Y(N,E[Z])}function z(N,E){var q=E.length,$=q<255?196:q<=65535?197:198;S[$](N,q),N.send(E)}function j(N,E){z(N,new Uint8Array(E))}function se(N,E){var q=E.buffer,$=q.length,Y=x[$]||($<255?199:$<=65535?200:201);S[Y](N,$),m[E.type](N),N.send(q)}function ue(N,E){var q=Object.keys(E),$=q.length,Y=$<16?128+$:$<=65535?222:223;S[Y](N,$);var Z=N.codec.encode;q.forEach(function(te){Z(N,te),Z(N,E[te])})}function _e(N,E){if(!(E instanceof Map))return ue(N,E);var q=E.size,$=q<16?128+q:q<=65535?222:223;S[$](N,q);var Y=N.codec.encode;E.forEach(function(Z,te,Q){Y(N,te),Y(N,Z)})}function F(N,E){var q=E.length,$=q<32?160+q:q<=65535?218:219;S[$](N,q),N.send(E)}}}),"./node_modules/msgpack-lite/lib/write-uint8.js":((u,a)=>{for(var r=a.uint8=new Array(256),c=0;c<=255;c++)r[c]=p(c);function p(l){return function(f){var h=f.reserve(1);f.buffer[h]=l}}}),"../node_modules/assertion-error/index.js":(u=>{/*!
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
 */function a(){var c=[].slice.call(arguments);function p(l,f){Object.keys(f).forEach(function(h){~c.indexOf(h)||(l[h]=f[h])})}return function(){for(var f=[].slice.call(arguments),h=0,d={};h<f.length;h++)p(d,f[h]);return d}}/*!
 * Primary Exports
 */u.exports=r;function r(c,p,l){var f=a("name","message","stack","constructor","toJSON"),h=f(p||{});this.message=c||"Unspecified AssertionError",this.showDiff=!1;for(var d in h)this[d]=h[d];if(l=l||r,Error.captureStackTrace)Error.captureStackTrace(this,l);else try{throw new Error}catch(v){this.stack=v.stack}}/*!
 * Inherit from Error.prototype
 */r.prototype=Object.create(Error.prototype);/*!
 * Statically set name
 */r.prototype.name="AssertionError";/*!
 * Ensure correct constructor
 */r.prototype.constructor=r,r.prototype.toJSON=function(c){var p=a("constructor","toJSON","stack"),l=p({name:this.name},this);return c!==!1&&this.stack&&(l.stack=this.stack),l}}),"../node_modules/chai/index.js":((u,a,r)=>{u.exports=r("../node_modules/chai/lib/chai.js")}),"../node_modules/chai/lib/chai.js":((u,a,r)=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=[];/*!
 * Chai version
 */a.version="4.3.3";/*!
 * Assertion Error
 */a.AssertionError=r("../node_modules/assertion-error/index.js");/*!
 * Utils for plugins (not exported)
 */var p=r("../node_modules/chai/lib/chai/utils/index.js");a.use=function(g){return~c.indexOf(g)||(g(a,p),c.push(g)),a};/*!
 * Utility Functions
 */a.util=p;/*!
 * Configuration
 */var l=r("../node_modules/chai/lib/chai/config.js");a.config=l;/*!
 * Primary `Assertion` prototype
 */var f=r("../node_modules/chai/lib/chai/assertion.js");a.use(f);/*!
 * Core Assertions
 */var h=r("../node_modules/chai/lib/chai/core/assertions.js");a.use(h);/*!
 * Expect interface
 */var d=r("../node_modules/chai/lib/chai/interface/expect.js");a.use(d);/*!
 * Should interface
 */var v=r("../node_modules/chai/lib/chai/interface/should.js");a.use(v);/*!
 * Assert interface
 */var m=r("../node_modules/chai/lib/chai/interface/assert.js");a.use(m)}),"../node_modules/chai/lib/chai/assertion.js":((u,a,r)=>{/*!
 * chai
 * http://chaijs.com
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai/config.js");u.exports=function(p,l){/*!
 * Module dependencies.
 */var f=p.AssertionError,h=l.flag;/*!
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
 */function d(v,m,g,y){return h(this,"ssfi",g||d),h(this,"lockSsfi",y),h(this,"object",v),h(this,"message",m),l.proxify(this)}Object.defineProperty(d,"includeStack",{get:function(){return console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack},set:function(v){console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack=v}}),Object.defineProperty(d,"showDiff",{get:function(){return console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff},set:function(v){console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff=v}}),d.addProperty=function(v,m){l.addProperty(this.prototype,v,m)},d.addMethod=function(v,m){l.addMethod(this.prototype,v,m)},d.addChainableMethod=function(v,m,g){l.addChainableMethod(this.prototype,v,m,g)},d.overwriteProperty=function(v,m){l.overwriteProperty(this.prototype,v,m)},d.overwriteMethod=function(v,m){l.overwriteMethod(this.prototype,v,m)},d.overwriteChainableMethod=function(v,m,g){l.overwriteChainableMethod(this.prototype,v,m,g)},d.prototype.assert=function(v,m,g,y,_,x){var A=l.test(this,arguments);if(x!==!1&&(x=!0),y===void 0&&_===void 0&&(x=!1),c.showDiff!==!0&&(x=!1),!A){m=l.getMessage(this,arguments);var w=l.getActual(this,arguments),S={actual:w,expected:y,showDiff:x},R=l.getOperator(this,arguments);throw R&&(S.operator=R),new f(m,S,c.includeStack?this.assert:h(this,"ssfi"))}};/*!
 * ### ._obj
 *
 * Quick reference to stored `actual` value for plugin developers.
 *
 * @api private
 */Object.defineProperty(d.prototype,"_obj",{get:function(){return h(this,"object")},set:function(v){h(this,"object",v)}})}}),"../node_modules/chai/lib/chai/config.js":(u=>{u.exports={includeStack:!1,showDiff:!0,truncateThreshold:40,useProxy:!0,proxyExcludedKeys:["then","catch","inspect","toJSON"]}}),"../node_modules/chai/lib/chai/core/assertions.js":(u=>{/*!
 * chai
 * http://chaijs.com
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,r){var c=a.Assertion,p=a.AssertionError,l=r.flag;["to","be","been","is","and","has","have","with","that","which","at","of","same","but","does","still","also"].forEach(function(z){c.addProperty(z)}),c.addProperty("not",function(){l(this,"negate",!0)}),c.addProperty("deep",function(){l(this,"deep",!0)}),c.addProperty("nested",function(){l(this,"nested",!0)}),c.addProperty("own",function(){l(this,"own",!0)}),c.addProperty("ordered",function(){l(this,"ordered",!0)}),c.addProperty("any",function(){l(this,"any",!0),l(this,"all",!1)}),c.addProperty("all",function(){l(this,"all",!0),l(this,"any",!1)});function f(z,j){j&&l(this,"message",j),z=z.toLowerCase();var se=l(this,"object"),ue=~["a","e","i","o","u"].indexOf(z.charAt(0))?"an ":"a ";this.assert(z===r.type(se).toLowerCase(),"expected #{this} to be "+ue+z,"expected #{this} not to be "+ue+z)}c.addChainableMethod("an",f),c.addChainableMethod("a",f);function h(z,j){return r.isNaN(z)&&r.isNaN(j)||z===j}function d(){l(this,"contains",!0)}function v(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=r.type(se).toLowerCase(),_e=l(this,"message"),F=l(this,"negate"),N=l(this,"ssfi"),E=l(this,"deep"),q=E?"deep ":"";_e=_e?_e+": ":"";var $=!1;switch(ue){case"string":$=se.indexOf(z)!==-1;break;case"weakset":if(E)throw new p(_e+"unable to use .deep.include with WeakSet",void 0,N);$=se.has(z);break;case"map":var Y=E?r.eql:h;se.forEach(function(L){$=$||Y(L,z)});break;case"set":E?se.forEach(function(L){$=$||r.eql(L,z)}):$=se.has(z);break;case"array":E?$=se.some(function(L){return r.eql(L,z)}):$=se.indexOf(z)!==-1;break;default:if(z!==Object(z))throw new p(_e+"the given combination of arguments ("+ue+" and "+r.type(z).toLowerCase()+") is invalid for this assertion. You can use an array, a map, an object, a set, a string, or a weakset instead of a "+r.type(z).toLowerCase(),void 0,N);var Z=Object.keys(z),te=null,Q=0;if(Z.forEach(function(L){var D=new c(se);if(r.transferFlags(this,D,!0),l(D,"lockSsfi",!0),!F||Z.length===1){D.property(L,z[L]);return}try{D.property(L,z[L])}catch(H){if(!r.checkError.compatibleConstructor(H,p))throw H;te===null&&(te=H),Q++}},this),F&&Z.length>1&&Q===Z.length)throw te;return}this.assert($,"expected #{this} to "+q+"include "+r.inspect(z),"expected #{this} to not "+q+"include "+r.inspect(z))}c.addChainableMethod("include",v,d),c.addChainableMethod("contain",v,d),c.addChainableMethod("contains",v,d),c.addChainableMethod("includes",v,d),c.addProperty("ok",function(){this.assert(l(this,"object"),"expected #{this} to be truthy","expected #{this} to be falsy")}),c.addProperty("true",function(){this.assert(l(this,"object")===!0,"expected #{this} to be true","expected #{this} to be false",!l(this,"negate"))}),c.addProperty("false",function(){this.assert(l(this,"object")===!1,"expected #{this} to be false","expected #{this} to be true",!!l(this,"negate"))}),c.addProperty("null",function(){this.assert(l(this,"object")===null,"expected #{this} to be null","expected #{this} not to be null")}),c.addProperty("undefined",function(){this.assert(l(this,"object")===void 0,"expected #{this} to be undefined","expected #{this} not to be undefined")}),c.addProperty("NaN",function(){this.assert(r.isNaN(l(this,"object")),"expected #{this} to be NaN","expected #{this} not to be NaN")});function m(){var z=l(this,"object");this.assert(z!=null,"expected #{this} to exist","expected #{this} to not exist")}c.addProperty("exist",m),c.addProperty("exists",m),c.addProperty("empty",function(){var z=l(this,"object"),j=l(this,"ssfi"),se=l(this,"message"),ue;switch(se=se?se+": ":"",r.type(z).toLowerCase()){case"array":case"string":ue=z.length;break;case"map":case"set":ue=z.size;break;case"weakmap":case"weakset":throw new p(se+".empty was passed a weak collection",void 0,j);case"function":var _e=se+".empty was passed a function "+r.getName(z);throw new p(_e.trim(),void 0,j);default:if(z!==Object(z))throw new p(se+".empty was passed non-string primitive "+r.inspect(z),void 0,j);ue=Object.keys(z).length}this.assert(ue===0,"expected #{this} to be empty","expected #{this} not to be empty")});function g(){var z=l(this,"object"),j=r.type(z);this.assert(j==="Arguments","expected #{this} to be arguments but got "+j,"expected #{this} to not be arguments")}c.addProperty("arguments",g),c.addProperty("Arguments",g);function y(z,j){j&&l(this,"message",j);var se=l(this,"object");if(l(this,"deep")){var ue=l(this,"lockSsfi");l(this,"lockSsfi",!0),this.eql(z),l(this,"lockSsfi",ue)}else this.assert(z===se,"expected #{this} to equal #{exp}","expected #{this} to not equal #{exp}",z,this._obj,!0)}c.addMethod("equal",y),c.addMethod("equals",y),c.addMethod("eq",y);function _(z,j){j&&l(this,"message",j),this.assert(r.eql(z,l(this,"object")),"expected #{this} to deeply equal #{exp}","expected #{this} to not deeply equal #{exp}",z,this._obj,!0)}c.addMethod("eql",_),c.addMethod("eqls",_);function x(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"doLength"),_e=l(this,"message"),F=_e?_e+": ":"",N=l(this,"ssfi"),E=r.type(se).toLowerCase(),q=r.type(z).toLowerCase(),$,Y=!0;if(ue&&E!=="map"&&E!=="set"&&new c(se,_e,N,!0).to.have.property("length"),!ue&&E==="date"&&q!=="date")$=F+"the argument to above must be a date";else if(q!=="number"&&(ue||E==="number"))$=F+"the argument to above must be a number";else if(!ue&&E!=="date"&&E!=="number"){var Z=E==="string"?"'"+se+"'":se;$=F+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new p($,void 0,N);if(ue){var te="length",Q;E==="map"||E==="set"?(te="size",Q=se.size):Q=se.length,this.assert(Q>z,"expected #{this} to have a "+te+" above #{exp} but got #{act}","expected #{this} to not have a "+te+" above #{exp}",z,Q)}else this.assert(se>z,"expected #{this} to be above #{exp}","expected #{this} to be at most #{exp}",z)}c.addMethod("above",x),c.addMethod("gt",x),c.addMethod("greaterThan",x);function A(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"doLength"),_e=l(this,"message"),F=_e?_e+": ":"",N=l(this,"ssfi"),E=r.type(se).toLowerCase(),q=r.type(z).toLowerCase(),$,Y=!0;if(ue&&E!=="map"&&E!=="set"&&new c(se,_e,N,!0).to.have.property("length"),!ue&&E==="date"&&q!=="date")$=F+"the argument to least must be a date";else if(q!=="number"&&(ue||E==="number"))$=F+"the argument to least must be a number";else if(!ue&&E!=="date"&&E!=="number"){var Z=E==="string"?"'"+se+"'":se;$=F+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new p($,void 0,N);if(ue){var te="length",Q;E==="map"||E==="set"?(te="size",Q=se.size):Q=se.length,this.assert(Q>=z,"expected #{this} to have a "+te+" at least #{exp} but got #{act}","expected #{this} to have a "+te+" below #{exp}",z,Q)}else this.assert(se>=z,"expected #{this} to be at least #{exp}","expected #{this} to be below #{exp}",z)}c.addMethod("least",A),c.addMethod("gte",A),c.addMethod("greaterThanOrEqual",A);function w(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"doLength"),_e=l(this,"message"),F=_e?_e+": ":"",N=l(this,"ssfi"),E=r.type(se).toLowerCase(),q=r.type(z).toLowerCase(),$,Y=!0;if(ue&&E!=="map"&&E!=="set"&&new c(se,_e,N,!0).to.have.property("length"),!ue&&E==="date"&&q!=="date")$=F+"the argument to below must be a date";else if(q!=="number"&&(ue||E==="number"))$=F+"the argument to below must be a number";else if(!ue&&E!=="date"&&E!=="number"){var Z=E==="string"?"'"+se+"'":se;$=F+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new p($,void 0,N);if(ue){var te="length",Q;E==="map"||E==="set"?(te="size",Q=se.size):Q=se.length,this.assert(Q<z,"expected #{this} to have a "+te+" below #{exp} but got #{act}","expected #{this} to not have a "+te+" below #{exp}",z,Q)}else this.assert(se<z,"expected #{this} to be below #{exp}","expected #{this} to be at least #{exp}",z)}c.addMethod("below",w),c.addMethod("lt",w),c.addMethod("lessThan",w);function S(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"doLength"),_e=l(this,"message"),F=_e?_e+": ":"",N=l(this,"ssfi"),E=r.type(se).toLowerCase(),q=r.type(z).toLowerCase(),$,Y=!0;if(ue&&E!=="map"&&E!=="set"&&new c(se,_e,N,!0).to.have.property("length"),!ue&&E==="date"&&q!=="date")$=F+"the argument to most must be a date";else if(q!=="number"&&(ue||E==="number"))$=F+"the argument to most must be a number";else if(!ue&&E!=="date"&&E!=="number"){var Z=E==="string"?"'"+se+"'":se;$=F+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new p($,void 0,N);if(ue){var te="length",Q;E==="map"||E==="set"?(te="size",Q=se.size):Q=se.length,this.assert(Q<=z,"expected #{this} to have a "+te+" at most #{exp} but got #{act}","expected #{this} to have a "+te+" above #{exp}",z,Q)}else this.assert(se<=z,"expected #{this} to be at most #{exp}","expected #{this} to be above #{exp}",z)}c.addMethod("most",S),c.addMethod("lte",S),c.addMethod("lessThanOrEqual",S),c.addMethod("within",function(z,j,se){se&&l(this,"message",se);var ue=l(this,"object"),_e=l(this,"doLength"),F=l(this,"message"),N=F?F+": ":"",E=l(this,"ssfi"),q=r.type(ue).toLowerCase(),$=r.type(z).toLowerCase(),Y=r.type(j).toLowerCase(),Z,te=!0,Q=$==="date"&&Y==="date"?z.toISOString()+".."+j.toISOString():z+".."+j;if(_e&&q!=="map"&&q!=="set"&&new c(ue,F,E,!0).to.have.property("length"),!_e&&q==="date"&&($!=="date"||Y!=="date"))Z=N+"the arguments to within must be dates";else if(($!=="number"||Y!=="number")&&(_e||q==="number"))Z=N+"the arguments to within must be numbers";else if(!_e&&q!=="date"&&q!=="number"){var L=q==="string"?"'"+ue+"'":ue;Z=N+"expected "+L+" to be a number or a date"}else te=!1;if(te)throw new p(Z,void 0,E);if(_e){var D="length",H;q==="map"||q==="set"?(D="size",H=ue.size):H=ue.length,this.assert(H>=z&&H<=j,"expected #{this} to have a "+D+" within "+Q,"expected #{this} to not have a "+D+" within "+Q)}else this.assert(ue>=z&&ue<=j,"expected #{this} to be within "+Q,"expected #{this} to not be within "+Q)});function R(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"ssfi"),_e=l(this,"message");try{var F=se instanceof z}catch(E){throw E instanceof TypeError?(_e=_e?_e+": ":"",new p(_e+"The instanceof assertion needs a constructor but "+r.type(z)+" was given.",void 0,ue)):E}var N=r.getName(z);N===null&&(N="an unnamed constructor"),this.assert(F,"expected #{this} to be an instance of "+N,"expected #{this} to not be an instance of "+N)}c.addMethod("instanceof",R),c.addMethod("instanceOf",R);function T(z,j,se){se&&l(this,"message",se);var ue=l(this,"nested"),_e=l(this,"own"),F=l(this,"message"),N=l(this,"object"),E=l(this,"ssfi"),q=typeof z;if(F=F?F+": ":"",ue){if(q!=="string")throw new p(F+"the argument to property must be a string when using nested syntax",void 0,E)}else if(q!=="string"&&q!=="number"&&q!=="symbol")throw new p(F+"the argument to property must be a string, number, or symbol",void 0,E);if(ue&&_e)throw new p(F+'The "nested" and "own" flags cannot be combined.',void 0,E);if(N==null)throw new p(F+"Target cannot be null or undefined.",void 0,E);var $=l(this,"deep"),Y=l(this,"negate"),Z=ue?r.getPathInfo(N,z):null,te=ue?Z.value:N[z],Q="";$&&(Q+="deep "),_e&&(Q+="own "),ue&&(Q+="nested "),Q+="property ";var L;_e?L=Object.prototype.hasOwnProperty.call(N,z):ue?L=Z.exists:L=r.hasProperty(N,z),(!Y||arguments.length===1)&&this.assert(L,"expected #{this} to have "+Q+r.inspect(z),"expected #{this} to not have "+Q+r.inspect(z)),arguments.length>1&&this.assert(L&&($?r.eql(j,te):j===te),"expected #{this} to have "+Q+r.inspect(z)+" of #{exp}, but got #{act}","expected #{this} to not have "+Q+r.inspect(z)+" of #{act}",j,te),l(this,"object",te)}c.addMethod("property",T);function b(z,j,se){l(this,"own",!0),T.apply(this,arguments)}c.addMethod("ownProperty",b),c.addMethod("haveOwnProperty",b);function M(z,j,se){typeof j=="string"&&(se=j,j=null),se&&l(this,"message",se);var ue=l(this,"object"),_e=Object.getOwnPropertyDescriptor(Object(ue),z);_e&&j?this.assert(r.eql(j,_e),"expected the own property descriptor for "+r.inspect(z)+" on #{this} to match "+r.inspect(j)+", got "+r.inspect(_e),"expected the own property descriptor for "+r.inspect(z)+" on #{this} to not match "+r.inspect(j),j,_e,!0):this.assert(_e,"expected #{this} to have an own property descriptor for "+r.inspect(z),"expected #{this} to not have an own property descriptor for "+r.inspect(z)),l(this,"object",_e)}c.addMethod("ownPropertyDescriptor",M),c.addMethod("haveOwnPropertyDescriptor",M);function P(){l(this,"doLength",!0)}function U(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=r.type(se).toLowerCase(),_e=l(this,"message"),F=l(this,"ssfi"),N="length",E;switch(ue){case"map":case"set":N="size",E=se.size;break;default:new c(se,_e,F,!0).to.have.property("length"),E=se.length}this.assert(E==z,"expected #{this} to have a "+N+" of #{exp} but got #{act}","expected #{this} to not have a "+N+" of #{act}",z,E)}c.addChainableMethod("length",U,P),c.addChainableMethod("lengthOf",U,P);function O(z,j){j&&l(this,"message",j);var se=l(this,"object");this.assert(z.exec(se),"expected #{this} to match "+z,"expected #{this} not to match "+z)}c.addMethod("match",O),c.addMethod("matches",O),c.addMethod("string",function(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"message"),_e=l(this,"ssfi");new c(se,ue,_e,!0).is.a("string"),this.assert(~se.indexOf(z),"expected #{this} to contain "+r.inspect(z),"expected #{this} to not contain "+r.inspect(z))});function C(z){var j=l(this,"object"),se=r.type(j),ue=r.type(z),_e=l(this,"ssfi"),F=l(this,"deep"),N,E="",q,$=!0,Y=l(this,"message");Y=Y?Y+": ":"";var Z=Y+"when testing keys against an object or an array you must give a single Array|Object|String argument or multiple String arguments";if(se==="Map"||se==="Set")E=F?"deeply ":"",q=[],j.forEach(function(ie,me){q.push(me)}),ue!=="Array"&&(z=Array.prototype.slice.call(arguments));else{switch(q=r.getOwnEnumerableProperties(j),ue){case"Array":if(arguments.length>1)throw new p(Z,void 0,_e);break;case"Object":if(arguments.length>1)throw new p(Z,void 0,_e);z=Object.keys(z);break;default:z=Array.prototype.slice.call(arguments)}z=z.map(function(ie){return typeof ie=="symbol"?ie:String(ie)})}if(!z.length)throw new p(Y+"keys required",void 0,_e);var te=z.length,Q=l(this,"any"),L=l(this,"all"),D=z;if(!Q&&!L&&(L=!0),Q&&($=D.some(function(ie){return q.some(function(me){return F?r.eql(ie,me):ie===me})})),L&&($=D.every(function(ie){return q.some(function(me){return F?r.eql(ie,me):ie===me})}),l(this,"contains")||($=$&&z.length==q.length)),te>1){z=z.map(function(ie){return r.inspect(ie)});var H=z.pop();L&&(N=z.join(", ")+", and "+H),Q&&(N=z.join(", ")+", or "+H)}else N=r.inspect(z[0]);N=(te>1?"keys ":"key ")+N,N=(l(this,"contains")?"contain ":"have ")+N,this.assert($,"expected #{this} to "+E+N,"expected #{this} to not "+E+N,D.slice(0).sort(r.compareByInspect),q.sort(r.compareByInspect),!0)}c.addMethod("keys",C),c.addMethod("key",C);function I(z,j,se){se&&l(this,"message",se);var ue=l(this,"object"),_e=l(this,"ssfi"),F=l(this,"message"),N=l(this,"negate")||!1;new c(ue,F,_e,!0).is.a("function"),(z instanceof RegExp||typeof z=="string")&&(j=z,z=null);var E;try{ue()}catch(ie){E=ie}var q=z===void 0&&j===void 0,$=!!(z&&j),Y=!1,Z=!1;if(q||!q&&!N){var te="an error";z instanceof Error?te="#{exp}":z&&(te=r.checkError.getConstructorName(z)),this.assert(E,"expected #{this} to throw "+te,"expected #{this} to not throw an error but #{act} was thrown",z&&z.toString(),E instanceof Error?E.toString():typeof E=="string"?E:E&&r.checkError.getConstructorName(E))}if(z&&E){if(z instanceof Error){var Q=r.checkError.compatibleInstance(E,z);Q===N&&($&&N?Y=!0:this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(E&&!N?" but #{act} was thrown":""),z.toString(),E.toString()))}var L=r.checkError.compatibleConstructor(E,z);L===N&&($&&N?Y=!0:this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(E?" but #{act} was thrown":""),z instanceof Error?z.toString():z&&r.checkError.getConstructorName(z),E instanceof Error?E.toString():E&&r.checkError.getConstructorName(E)))}if(E&&j!==void 0&&j!==null){var D="including";j instanceof RegExp&&(D="matching");var H=r.checkError.compatibleMessage(E,j);H===N&&($&&N?Z=!0:this.assert(N,"expected #{this} to throw error "+D+" #{exp} but got #{act}","expected #{this} to throw error not "+D+" #{exp}",j,r.checkError.getMessage(E)))}Y&&Z&&this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(E?" but #{act} was thrown":""),z instanceof Error?z.toString():z&&r.checkError.getConstructorName(z),E instanceof Error?E.toString():E&&r.checkError.getConstructorName(E)),l(this,"object",E)}c.addMethod("throw",I),c.addMethod("throws",I),c.addMethod("Throw",I);function B(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"itself"),_e=typeof se=="function"&&!ue?se.prototype[z]:se[z];this.assert(typeof _e=="function","expected #{this} to respond to "+r.inspect(z),"expected #{this} to not respond to "+r.inspect(z))}c.addMethod("respondTo",B),c.addMethod("respondsTo",B),c.addProperty("itself",function(){l(this,"itself",!0)});function k(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=z(se);this.assert(ue,"expected #{this} to satisfy "+r.objDisplay(z),"expected #{this} to not satisfy"+r.objDisplay(z),!l(this,"negate"),ue)}c.addMethod("satisfy",k),c.addMethod("satisfies",k);function X(z,j,se){se&&l(this,"message",se);var ue=l(this,"object"),_e=l(this,"message"),F=l(this,"ssfi");if(new c(ue,_e,F,!0).is.a("number"),typeof z!="number"||typeof j!="number"){_e=_e?_e+": ":"";var N=j===void 0?", and a delta is required":"";throw new p(_e+"the arguments to closeTo or approximately must be numbers"+N,void 0,F)}this.assert(Math.abs(ue-z)<=j,"expected #{this} to be close to "+z+" +/- "+j,"expected #{this} not to be close to "+z+" +/- "+j)}c.addMethod("closeTo",X),c.addMethod("approximately",X);function oe(z,j,se,ue,_e){if(!ue){if(z.length!==j.length)return!1;j=j.slice()}return z.every(function(F,N){if(_e)return se?se(F,j[N]):F===j[N];if(!se){var E=j.indexOf(F);return E===-1?!1:(ue||j.splice(E,1),!0)}return j.some(function(q,$){return se(F,q)?(ue||j.splice($,1),!0):!1})})}c.addMethod("members",function(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"message"),_e=l(this,"ssfi");new c(se,ue,_e,!0).to.be.an("array"),new c(z,ue,_e,!0).to.be.an("array");var F=l(this,"contains"),N=l(this,"ordered"),E,q,$;F?(E=N?"an ordered superset":"a superset",q="expected #{this} to be "+E+" of #{exp}",$="expected #{this} to not be "+E+" of #{exp}"):(E=N?"ordered members":"members",q="expected #{this} to have the same "+E+" as #{exp}",$="expected #{this} to not have the same "+E+" as #{exp}");var Y=l(this,"deep")?r.eql:void 0;this.assert(oe(z,se,Y,F,N),q,$,z,se,!0)});function ae(z,j){j&&l(this,"message",j);var se=l(this,"object"),ue=l(this,"message"),_e=l(this,"ssfi"),F=l(this,"contains"),N=l(this,"deep");new c(z,ue,_e,!0).to.be.an("array"),F?this.assert(z.some(function(E){return se.indexOf(E)>-1}),"expected #{this} to contain one of #{exp}","expected #{this} to not contain one of #{exp}",z,se):N?this.assert(z.some(function(E){return r.eql(se,E)}),"expected #{this} to deeply equal one of #{exp}","expected #{this} to deeply equal one of #{exp}",z,se):this.assert(z.indexOf(se)>-1,"expected #{this} to be one of #{exp}","expected #{this} to not be one of #{exp}",z,se)}c.addMethod("oneOf",ae);function ee(z,j,se){se&&l(this,"message",se);var ue=l(this,"object"),_e=l(this,"message"),F=l(this,"ssfi");new c(ue,_e,F,!0).is.a("function");var N;j?(new c(z,_e,F,!0).to.have.property(j),N=z[j]):(new c(z,_e,F,!0).is.a("function"),N=z()),ue();var E=j==null?z():z[j],q=j==null?N:"."+j;l(this,"deltaMsgObj",q),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",E),l(this,"deltaBehavior","change"),l(this,"realDelta",E!==N),this.assert(N!==E,"expected "+q+" to change","expected "+q+" to not change")}c.addMethod("change",ee),c.addMethod("changes",ee);function he(z,j,se){se&&l(this,"message",se);var ue=l(this,"object"),_e=l(this,"message"),F=l(this,"ssfi");new c(ue,_e,F,!0).is.a("function");var N;j?(new c(z,_e,F,!0).to.have.property(j),N=z[j]):(new c(z,_e,F,!0).is.a("function"),N=z()),new c(N,_e,F,!0).is.a("number"),ue();var E=j==null?z():z[j],q=j==null?N:"."+j;l(this,"deltaMsgObj",q),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",E),l(this,"deltaBehavior","increase"),l(this,"realDelta",E-N),this.assert(E-N>0,"expected "+q+" to increase","expected "+q+" to not increase")}c.addMethod("increase",he),c.addMethod("increases",he);function ne(z,j,se){se&&l(this,"message",se);var ue=l(this,"object"),_e=l(this,"message"),F=l(this,"ssfi");new c(ue,_e,F,!0).is.a("function");var N;j?(new c(z,_e,F,!0).to.have.property(j),N=z[j]):(new c(z,_e,F,!0).is.a("function"),N=z()),new c(N,_e,F,!0).is.a("number"),ue();var E=j==null?z():z[j],q=j==null?N:"."+j;l(this,"deltaMsgObj",q),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",E),l(this,"deltaBehavior","decrease"),l(this,"realDelta",N-E),this.assert(E-N<0,"expected "+q+" to decrease","expected "+q+" to not decrease")}c.addMethod("decrease",ne),c.addMethod("decreases",ne);function ce(z,j){j&&l(this,"message",j);var se=l(this,"deltaMsgObj"),ue=l(this,"initialDeltaValue"),_e=l(this,"finalDeltaValue"),F=l(this,"deltaBehavior"),N=l(this,"realDelta"),E;F==="change"?E=Math.abs(_e-ue)===Math.abs(z):E=N===Math.abs(z),this.assert(E,"expected "+se+" to "+F+" by "+z,"expected "+se+" to not "+F+" by "+z)}c.addMethod("by",ce),c.addProperty("extensible",function(){var z=l(this,"object"),j=z===Object(z)&&Object.isExtensible(z);this.assert(j,"expected #{this} to be extensible","expected #{this} to not be extensible")}),c.addProperty("sealed",function(){var z=l(this,"object"),j=z===Object(z)?Object.isSealed(z):!0;this.assert(j,"expected #{this} to be sealed","expected #{this} to not be sealed")}),c.addProperty("frozen",function(){var z=l(this,"object"),j=z===Object(z)?Object.isFrozen(z):!0;this.assert(j,"expected #{this} to be frozen","expected #{this} to not be frozen")}),c.addProperty("finite",function(z){var j=l(this,"object");this.assert(typeof j=="number"&&isFinite(j),"expected #{this} to be a finite number","expected #{this} to not be a finite number")})}}),"../node_modules/chai/lib/chai/interface/assert.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,r){/*!
 * Chai dependencies.
 */var c=a.Assertion,p=r.flag;/*!
 * Module export.
 */var l=a.assert=function(f,h){var d=new c(null,null,a.assert,!0);d.assert(f,h,"[ negation message unavailable ]")};l.fail=function(f,h,d,v){throw arguments.length<2&&(d=f,f=void 0),d=d||"assert.fail()",new a.AssertionError(d,{actual:f,expected:h,operator:v},l.fail)},l.isOk=function(f,h){new c(f,h,l.isOk,!0).is.ok},l.isNotOk=function(f,h){new c(f,h,l.isNotOk,!0).is.not.ok},l.equal=function(f,h,d){var v=new c(f,d,l.equal,!0);v.assert(h==p(v,"object"),"expected #{this} to equal #{exp}","expected #{this} to not equal #{act}",h,f,!0)},l.notEqual=function(f,h,d){var v=new c(f,d,l.notEqual,!0);v.assert(h!=p(v,"object"),"expected #{this} to not equal #{exp}","expected #{this} to equal #{act}",h,f,!0)},l.strictEqual=function(f,h,d){new c(f,d,l.strictEqual,!0).to.equal(h)},l.notStrictEqual=function(f,h,d){new c(f,d,l.notStrictEqual,!0).to.not.equal(h)},l.deepEqual=l.deepStrictEqual=function(f,h,d){new c(f,d,l.deepEqual,!0).to.eql(h)},l.notDeepEqual=function(f,h,d){new c(f,d,l.notDeepEqual,!0).to.not.eql(h)},l.isAbove=function(f,h,d){new c(f,d,l.isAbove,!0).to.be.above(h)},l.isAtLeast=function(f,h,d){new c(f,d,l.isAtLeast,!0).to.be.least(h)},l.isBelow=function(f,h,d){new c(f,d,l.isBelow,!0).to.be.below(h)},l.isAtMost=function(f,h,d){new c(f,d,l.isAtMost,!0).to.be.most(h)},l.isTrue=function(f,h){new c(f,h,l.isTrue,!0).is.true},l.isNotTrue=function(f,h){new c(f,h,l.isNotTrue,!0).to.not.equal(!0)},l.isFalse=function(f,h){new c(f,h,l.isFalse,!0).is.false},l.isNotFalse=function(f,h){new c(f,h,l.isNotFalse,!0).to.not.equal(!1)},l.isNull=function(f,h){new c(f,h,l.isNull,!0).to.equal(null)},l.isNotNull=function(f,h){new c(f,h,l.isNotNull,!0).to.not.equal(null)},l.isNaN=function(f,h){new c(f,h,l.isNaN,!0).to.be.NaN},l.isNotNaN=function(f,h){new c(f,h,l.isNotNaN,!0).not.to.be.NaN},l.exists=function(f,h){new c(f,h,l.exists,!0).to.exist},l.notExists=function(f,h){new c(f,h,l.notExists,!0).to.not.exist},l.isUndefined=function(f,h){new c(f,h,l.isUndefined,!0).to.equal(void 0)},l.isDefined=function(f,h){new c(f,h,l.isDefined,!0).to.not.equal(void 0)},l.isFunction=function(f,h){new c(f,h,l.isFunction,!0).to.be.a("function")},l.isNotFunction=function(f,h){new c(f,h,l.isNotFunction,!0).to.not.be.a("function")},l.isObject=function(f,h){new c(f,h,l.isObject,!0).to.be.a("object")},l.isNotObject=function(f,h){new c(f,h,l.isNotObject,!0).to.not.be.a("object")},l.isArray=function(f,h){new c(f,h,l.isArray,!0).to.be.an("array")},l.isNotArray=function(f,h){new c(f,h,l.isNotArray,!0).to.not.be.an("array")},l.isString=function(f,h){new c(f,h,l.isString,!0).to.be.a("string")},l.isNotString=function(f,h){new c(f,h,l.isNotString,!0).to.not.be.a("string")},l.isNumber=function(f,h){new c(f,h,l.isNumber,!0).to.be.a("number")},l.isNotNumber=function(f,h){new c(f,h,l.isNotNumber,!0).to.not.be.a("number")},l.isFinite=function(f,h){new c(f,h,l.isFinite,!0).to.be.finite},l.isBoolean=function(f,h){new c(f,h,l.isBoolean,!0).to.be.a("boolean")},l.isNotBoolean=function(f,h){new c(f,h,l.isNotBoolean,!0).to.not.be.a("boolean")},l.typeOf=function(f,h,d){new c(f,d,l.typeOf,!0).to.be.a(h)},l.notTypeOf=function(f,h,d){new c(f,d,l.notTypeOf,!0).to.not.be.a(h)},l.instanceOf=function(f,h,d){new c(f,d,l.instanceOf,!0).to.be.instanceOf(h)},l.notInstanceOf=function(f,h,d){new c(f,d,l.notInstanceOf,!0).to.not.be.instanceOf(h)},l.include=function(f,h,d){new c(f,d,l.include,!0).include(h)},l.notInclude=function(f,h,d){new c(f,d,l.notInclude,!0).not.include(h)},l.deepInclude=function(f,h,d){new c(f,d,l.deepInclude,!0).deep.include(h)},l.notDeepInclude=function(f,h,d){new c(f,d,l.notDeepInclude,!0).not.deep.include(h)},l.nestedInclude=function(f,h,d){new c(f,d,l.nestedInclude,!0).nested.include(h)},l.notNestedInclude=function(f,h,d){new c(f,d,l.notNestedInclude,!0).not.nested.include(h)},l.deepNestedInclude=function(f,h,d){new c(f,d,l.deepNestedInclude,!0).deep.nested.include(h)},l.notDeepNestedInclude=function(f,h,d){new c(f,d,l.notDeepNestedInclude,!0).not.deep.nested.include(h)},l.ownInclude=function(f,h,d){new c(f,d,l.ownInclude,!0).own.include(h)},l.notOwnInclude=function(f,h,d){new c(f,d,l.notOwnInclude,!0).not.own.include(h)},l.deepOwnInclude=function(f,h,d){new c(f,d,l.deepOwnInclude,!0).deep.own.include(h)},l.notDeepOwnInclude=function(f,h,d){new c(f,d,l.notDeepOwnInclude,!0).not.deep.own.include(h)},l.match=function(f,h,d){new c(f,d,l.match,!0).to.match(h)},l.notMatch=function(f,h,d){new c(f,d,l.notMatch,!0).to.not.match(h)},l.property=function(f,h,d){new c(f,d,l.property,!0).to.have.property(h)},l.notProperty=function(f,h,d){new c(f,d,l.notProperty,!0).to.not.have.property(h)},l.propertyVal=function(f,h,d,v){new c(f,v,l.propertyVal,!0).to.have.property(h,d)},l.notPropertyVal=function(f,h,d,v){new c(f,v,l.notPropertyVal,!0).to.not.have.property(h,d)},l.deepPropertyVal=function(f,h,d,v){new c(f,v,l.deepPropertyVal,!0).to.have.deep.property(h,d)},l.notDeepPropertyVal=function(f,h,d,v){new c(f,v,l.notDeepPropertyVal,!0).to.not.have.deep.property(h,d)},l.ownProperty=function(f,h,d){new c(f,d,l.ownProperty,!0).to.have.own.property(h)},l.notOwnProperty=function(f,h,d){new c(f,d,l.notOwnProperty,!0).to.not.have.own.property(h)},l.ownPropertyVal=function(f,h,d,v){new c(f,v,l.ownPropertyVal,!0).to.have.own.property(h,d)},l.notOwnPropertyVal=function(f,h,d,v){new c(f,v,l.notOwnPropertyVal,!0).to.not.have.own.property(h,d)},l.deepOwnPropertyVal=function(f,h,d,v){new c(f,v,l.deepOwnPropertyVal,!0).to.have.deep.own.property(h,d)},l.notDeepOwnPropertyVal=function(f,h,d,v){new c(f,v,l.notDeepOwnPropertyVal,!0).to.not.have.deep.own.property(h,d)},l.nestedProperty=function(f,h,d){new c(f,d,l.nestedProperty,!0).to.have.nested.property(h)},l.notNestedProperty=function(f,h,d){new c(f,d,l.notNestedProperty,!0).to.not.have.nested.property(h)},l.nestedPropertyVal=function(f,h,d,v){new c(f,v,l.nestedPropertyVal,!0).to.have.nested.property(h,d)},l.notNestedPropertyVal=function(f,h,d,v){new c(f,v,l.notNestedPropertyVal,!0).to.not.have.nested.property(h,d)},l.deepNestedPropertyVal=function(f,h,d,v){new c(f,v,l.deepNestedPropertyVal,!0).to.have.deep.nested.property(h,d)},l.notDeepNestedPropertyVal=function(f,h,d,v){new c(f,v,l.notDeepNestedPropertyVal,!0).to.not.have.deep.nested.property(h,d)},l.lengthOf=function(f,h,d){new c(f,d,l.lengthOf,!0).to.have.lengthOf(h)},l.hasAnyKeys=function(f,h,d){new c(f,d,l.hasAnyKeys,!0).to.have.any.keys(h)},l.hasAllKeys=function(f,h,d){new c(f,d,l.hasAllKeys,!0).to.have.all.keys(h)},l.containsAllKeys=function(f,h,d){new c(f,d,l.containsAllKeys,!0).to.contain.all.keys(h)},l.doesNotHaveAnyKeys=function(f,h,d){new c(f,d,l.doesNotHaveAnyKeys,!0).to.not.have.any.keys(h)},l.doesNotHaveAllKeys=function(f,h,d){new c(f,d,l.doesNotHaveAllKeys,!0).to.not.have.all.keys(h)},l.hasAnyDeepKeys=function(f,h,d){new c(f,d,l.hasAnyDeepKeys,!0).to.have.any.deep.keys(h)},l.hasAllDeepKeys=function(f,h,d){new c(f,d,l.hasAllDeepKeys,!0).to.have.all.deep.keys(h)},l.containsAllDeepKeys=function(f,h,d){new c(f,d,l.containsAllDeepKeys,!0).to.contain.all.deep.keys(h)},l.doesNotHaveAnyDeepKeys=function(f,h,d){new c(f,d,l.doesNotHaveAnyDeepKeys,!0).to.not.have.any.deep.keys(h)},l.doesNotHaveAllDeepKeys=function(f,h,d){new c(f,d,l.doesNotHaveAllDeepKeys,!0).to.not.have.all.deep.keys(h)},l.throws=function(f,h,d,v){(typeof h=="string"||h instanceof RegExp)&&(d=h,h=null);var m=new c(f,v,l.throws,!0).to.throw(h,d);return p(m,"object")},l.doesNotThrow=function(f,h,d,v){(typeof h=="string"||h instanceof RegExp)&&(d=h,h=null),new c(f,v,l.doesNotThrow,!0).to.not.throw(h,d)},l.operator=function(f,h,d,v){var m;switch(h){case"==":m=f==d;break;case"===":m=f===d;break;case">":m=f>d;break;case">=":m=f>=d;break;case"<":m=f<d;break;case"<=":m=f<=d;break;case"!=":m=f!=d;break;case"!==":m=f!==d;break;default:throw v=v&&v+": ",new a.AssertionError(v+'Invalid operator "'+h+'"',void 0,l.operator)}var g=new c(m,v,l.operator,!0);g.assert(p(g,"object")===!0,"expected "+r.inspect(f)+" to be "+h+" "+r.inspect(d),"expected "+r.inspect(f)+" to not be "+h+" "+r.inspect(d))},l.closeTo=function(f,h,d,v){new c(f,v,l.closeTo,!0).to.be.closeTo(h,d)},l.approximately=function(f,h,d,v){new c(f,v,l.approximately,!0).to.be.approximately(h,d)},l.sameMembers=function(f,h,d){new c(f,d,l.sameMembers,!0).to.have.same.members(h)},l.notSameMembers=function(f,h,d){new c(f,d,l.notSameMembers,!0).to.not.have.same.members(h)},l.sameDeepMembers=function(f,h,d){new c(f,d,l.sameDeepMembers,!0).to.have.same.deep.members(h)},l.notSameDeepMembers=function(f,h,d){new c(f,d,l.notSameDeepMembers,!0).to.not.have.same.deep.members(h)},l.sameOrderedMembers=function(f,h,d){new c(f,d,l.sameOrderedMembers,!0).to.have.same.ordered.members(h)},l.notSameOrderedMembers=function(f,h,d){new c(f,d,l.notSameOrderedMembers,!0).to.not.have.same.ordered.members(h)},l.sameDeepOrderedMembers=function(f,h,d){new c(f,d,l.sameDeepOrderedMembers,!0).to.have.same.deep.ordered.members(h)},l.notSameDeepOrderedMembers=function(f,h,d){new c(f,d,l.notSameDeepOrderedMembers,!0).to.not.have.same.deep.ordered.members(h)},l.includeMembers=function(f,h,d){new c(f,d,l.includeMembers,!0).to.include.members(h)},l.notIncludeMembers=function(f,h,d){new c(f,d,l.notIncludeMembers,!0).to.not.include.members(h)},l.includeDeepMembers=function(f,h,d){new c(f,d,l.includeDeepMembers,!0).to.include.deep.members(h)},l.notIncludeDeepMembers=function(f,h,d){new c(f,d,l.notIncludeDeepMembers,!0).to.not.include.deep.members(h)},l.includeOrderedMembers=function(f,h,d){new c(f,d,l.includeOrderedMembers,!0).to.include.ordered.members(h)},l.notIncludeOrderedMembers=function(f,h,d){new c(f,d,l.notIncludeOrderedMembers,!0).to.not.include.ordered.members(h)},l.includeDeepOrderedMembers=function(f,h,d){new c(f,d,l.includeDeepOrderedMembers,!0).to.include.deep.ordered.members(h)},l.notIncludeDeepOrderedMembers=function(f,h,d){new c(f,d,l.notIncludeDeepOrderedMembers,!0).to.not.include.deep.ordered.members(h)},l.oneOf=function(f,h,d){new c(f,d,l.oneOf,!0).to.be.oneOf(h)},l.changes=function(f,h,d,v){arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.changes,!0).to.change(h,d)},l.changesBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.changesBy,!0).to.change(h,d).by(v)},l.doesNotChange=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.doesNotChange,!0).to.not.change(h,d)},l.changesButNotBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.changesButNotBy,!0).to.change(h,d).but.not.by(v)},l.increases=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.increases,!0).to.increase(h,d)},l.increasesBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.increasesBy,!0).to.increase(h,d).by(v)},l.doesNotIncrease=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.doesNotIncrease,!0).to.not.increase(h,d)},l.increasesButNotBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.increasesButNotBy,!0).to.increase(h,d).but.not.by(v)},l.decreases=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.decreases,!0).to.decrease(h,d)},l.decreasesBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.decreasesBy,!0).to.decrease(h,d).by(v)},l.doesNotDecrease=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.doesNotDecrease,!0).to.not.decrease(h,d)},l.doesNotDecreaseBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);return new c(f,m,l.doesNotDecreaseBy,!0).to.not.decrease(h,d).by(v)},l.decreasesButNotBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.decreasesButNotBy,!0).to.decrease(h,d).but.not.by(v)};/*!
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
 */l.ifError=function(f){if(f)throw f},l.isExtensible=function(f,h){new c(f,h,l.isExtensible,!0).to.be.extensible},l.isNotExtensible=function(f,h){new c(f,h,l.isNotExtensible,!0).to.not.be.extensible},l.isSealed=function(f,h){new c(f,h,l.isSealed,!0).to.be.sealed},l.isNotSealed=function(f,h){new c(f,h,l.isNotSealed,!0).to.not.be.sealed},l.isFrozen=function(f,h){new c(f,h,l.isFrozen,!0).to.be.frozen},l.isNotFrozen=function(f,h){new c(f,h,l.isNotFrozen,!0).to.not.be.frozen},l.isEmpty=function(f,h){new c(f,h,l.isEmpty,!0).to.be.empty},l.isNotEmpty=function(f,h){new c(f,h,l.isNotEmpty,!0).to.not.be.empty};/*!
 * Aliases.
 */(function f(h,d){return l[d]=l[h],f})("isOk","ok")("isNotOk","notOk")("throws","throw")("throws","Throw")("isExtensible","extensible")("isNotExtensible","notExtensible")("isSealed","sealed")("isNotSealed","notSealed")("isFrozen","frozen")("isNotFrozen","notFrozen")("isEmpty","empty")("isNotEmpty","notEmpty")}}),"../node_modules/chai/lib/chai/interface/expect.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,r){a.expect=function(c,p){return new a.Assertion(c,p)},a.expect.fail=function(c,p,l,f){throw arguments.length<2&&(l=c,c=void 0),l=l||"expect.fail()",new a.AssertionError(l,{actual:c,expected:p,operator:f},a.expect.fail)}}}),"../node_modules/chai/lib/chai/interface/should.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,r){var c=a.Assertion;function p(){function l(){return this instanceof String||this instanceof Number||this instanceof Boolean||typeof Symbol=="function"&&this instanceof Symbol||typeof BigInt=="function"&&this instanceof BigInt?new c(this.valueOf(),null,l):new c(this,null,l)}function f(d){Object.defineProperty(this,"should",{value:d,enumerable:!0,configurable:!0,writable:!0})}Object.defineProperty(Object.prototype,"should",{set:f,get:l,configurable:!0});var h={};return h.fail=function(d,v,m,g){throw arguments.length<2&&(m=d,d=void 0),m=m||"should.fail()",new a.AssertionError(m,{actual:d,expected:v,operator:g},h.fail)},h.equal=function(d,v,m){new c(d,m).to.equal(v)},h.Throw=function(d,v,m,g){new c(d,g).to.Throw(v,m)},h.exist=function(d,v){new c(d,v).to.exist},h.not={},h.not.equal=function(d,v,m){new c(d,m).to.not.equal(v)},h.not.Throw=function(d,v,m,g){new c(d,g).to.not.Throw(v,m)},h.not.exist=function(d,v){new c(d,v).to.not.exist},h.throw=h.Throw,h.not.throw=h.not.Throw,h}a.should=p,a.Should=p}}),"../node_modules/chai/lib/chai/utils/addChainableMethod.js":((u,a,r)=>{/*!
 * Chai - addChainingMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=r("../node_modules/chai/lib/chai.js"),l=r("../node_modules/chai/lib/chai/utils/flag.js"),f=r("../node_modules/chai/lib/chai/utils/proxify.js"),h=r("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Module variables
 */var d=typeof Object.setPrototypeOf=="function",v=function(){},m=Object.getOwnPropertyNames(v).filter(function(_){var x=Object.getOwnPropertyDescriptor(v,_);return typeof x!="object"?!0:!x.configurable}),g=Function.prototype.call,y=Function.prototype.apply;u.exports=function(x,A,w,S){typeof S!="function"&&(S=function(){});var R={method:w,chainingBehavior:S};x.__methods||(x.__methods={}),x.__methods[A]=R,Object.defineProperty(x,A,{get:function(){R.chainingBehavior.call(this);var b=function(){l(this,"lockSsfi")||l(this,"ssfi",b);var U=R.method.apply(this,arguments);if(U!==void 0)return U;var O=new p.Assertion;return h(this,O),O};if(c(b,A,!0),d){var M=Object.create(this);M.call=g,M.apply=y,Object.setPrototypeOf(b,M)}else{var P=Object.getOwnPropertyNames(x);P.forEach(function(U){if(m.indexOf(U)===-1){var O=Object.getOwnPropertyDescriptor(x,U);Object.defineProperty(b,U,O)}})}return h(this,b),f(b)},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/addLengthGuard.js":(u=>{var a=Object.getOwnPropertyDescriptor(function(){},"length");/*!
 * Chai - addLengthGuard utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(c,p,l){return a.configurable&&Object.defineProperty(c,"length",{get:function(){throw Error(l?"Invalid Chai property: "+p+'.length. Due to a compatibility issue, "length" cannot directly follow "'+p+'". Use "'+p+'.lengthOf" instead.':"Invalid Chai property: "+p+'.length. See docs for proper usage of "'+p+'".')}}),c}}),"../node_modules/chai/lib/chai/utils/addMethod.js":((u,a,r)=>{/*!
 * Chai - addMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=r("../node_modules/chai/lib/chai.js"),l=r("../node_modules/chai/lib/chai/utils/flag.js"),f=r("../node_modules/chai/lib/chai/utils/proxify.js"),h=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(v,m,g){var y=function(){l(this,"lockSsfi")||l(this,"ssfi",y);var _=g.apply(this,arguments);if(_!==void 0)return _;var x=new p.Assertion;return h(this,x),x};c(y,m,!1),v[m]=f(y,m)}}),"../node_modules/chai/lib/chai/utils/addProperty.js":((u,a,r)=>{/*!
 * Chai - addProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),f=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(d,v,m){m=m===void 0?function(){}:m,Object.defineProperty(d,v,{get:function g(){!l()&&!p(this,"lockSsfi")&&p(this,"ssfi",g);var y=m.call(this);if(y!==void 0)return y;var _=new c.Assertion;return f(this,_),_},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/compareByInspect.js":((u,a,r)=>{/*!
 * Chai - compareByInspect utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/inspect.js");u.exports=function(l,f){return c(l)<c(f)?-1:1}}),"../node_modules/chai/lib/chai/utils/expectTypes.js":((u,a,r)=>{/*!
 * Chai - expectTypes utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/assertion-error/index.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/type-detect/type-detect.js");u.exports=function(h,d){var v=p(h,"message"),m=p(h,"ssfi");v=v?v+": ":"",h=p(h,"object"),d=d.map(function(_){return _.toLowerCase()}),d.sort();var g=d.map(function(_,x){var A=~["a","e","i","o","u"].indexOf(_.charAt(0))?"an":"a",w=d.length>1&&x===d.length-1?"or ":"";return w+A+" "+_}).join(", "),y=l(h).toLowerCase();if(!d.some(function(_){return y===_}))throw new c(v+"object tested must be "+g+", but "+y+" given",void 0,m)}}),"../node_modules/chai/lib/chai/utils/flag.js":(u=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r,c,p){var l=r.__flags||(r.__flags=Object.create(null));if(arguments.length===3)l[c]=p;else return l[c]}}),"../node_modules/chai/lib/chai/utils/getActual.js":(u=>{/*!
 * Chai - getActual utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r,c){return c.length>4?c[4]:r._obj}}),"../node_modules/chai/lib/chai/utils/getMessage.js":((u,a,r)=>{/*!
 * Chai - message composition utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/flag.js"),p=r("../node_modules/chai/lib/chai/utils/getActual.js"),l=r("../node_modules/chai/lib/chai/utils/objDisplay.js");u.exports=function(h,d){var v=c(h,"negate"),m=c(h,"object"),g=d[3],y=p(h,d),_=v?d[2]:d[1],x=c(h,"message");return typeof _=="function"&&(_=_()),_=_||"",_=_.replace(/#\{this\}/g,function(){return l(m)}).replace(/#\{act\}/g,function(){return l(y)}).replace(/#\{exp\}/g,function(){return l(g)}),x?x+": "+_:_}}),"../node_modules/chai/lib/chai/utils/getOperator.js":((u,a,r)=>{var c=r("../node_modules/type-detect/type-detect.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js");function l(f){var h=c(f),d=["Array","Object","function"];return d.indexOf(h)!==-1}u.exports=function(h,d){var v=p(h,"operator"),m=p(h,"negate"),g=d[3],y=m?d[2]:d[1];if(v)return v;if(typeof y=="function"&&(y=y()),y=y||"",!!y&&!/\shave\s/.test(y)){var _=l(g);return/\snot\s/.test(y)?_?"notDeepStrictEqual":"notStrictEqual":_?"deepStrictEqual":"strictEqual"}}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js":((u,a,r)=>{/*!
 * Chai - getOwnEnumerableProperties utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");u.exports=function(l){return Object.keys(l).concat(c(l))}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js":(u=>{/*!
 * Chai - getOwnEnumerablePropertySymbols utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r){return typeof Object.getOwnPropertySymbols!="function"?[]:Object.getOwnPropertySymbols(r).filter(function(c){return Object.getOwnPropertyDescriptor(r,c).enumerable})}}),"../node_modules/chai/lib/chai/utils/getProperties.js":(u=>{/*!
 * Chai - getProperties utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r){var c=Object.getOwnPropertyNames(r);function p(f){c.indexOf(f)===-1&&c.push(f)}for(var l=Object.getPrototypeOf(r);l!==null;)Object.getOwnPropertyNames(l).forEach(p),l=Object.getPrototypeOf(l);return c}}),"../node_modules/chai/lib/chai/utils/index.js":((u,a,r)=>{/*!
 * chai
 * Copyright(c) 2011 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Dependencies that are used for multiple exports are required here only once
 */var c=r("../node_modules/pathval/index.js");/*!
 * test utility
 */a.test=r("../node_modules/chai/lib/chai/utils/test.js");/*!
 * type utility
 */a.type=r("../node_modules/type-detect/type-detect.js");/*!
 * expectTypes utility
 */a.expectTypes=r("../node_modules/chai/lib/chai/utils/expectTypes.js");/*!
 * message utility
 */a.getMessage=r("../node_modules/chai/lib/chai/utils/getMessage.js");/*!
 * actual utility
 */a.getActual=r("../node_modules/chai/lib/chai/utils/getActual.js");/*!
 * Inspect util
 */a.inspect=r("../node_modules/chai/lib/chai/utils/inspect.js");/*!
 * Object Display util
 */a.objDisplay=r("../node_modules/chai/lib/chai/utils/objDisplay.js");/*!
 * Flag utility
 */a.flag=r("../node_modules/chai/lib/chai/utils/flag.js");/*!
 * Flag transferring utility
 */a.transferFlags=r("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Deep equal utility
 */a.eql=r("../node_modules/deep-eql/index.js");/*!
 * Deep path info
 */a.getPathInfo=c.getPathInfo;/*!
 * Check if a property exists
 */a.hasProperty=c.hasProperty;/*!
 * Function name
 */a.getName=r("../node_modules/get-func-name/index.js");/*!
 * add Property
 */a.addProperty=r("../node_modules/chai/lib/chai/utils/addProperty.js");/*!
 * add Method
 */a.addMethod=r("../node_modules/chai/lib/chai/utils/addMethod.js");/*!
 * overwrite Property
 */a.overwriteProperty=r("../node_modules/chai/lib/chai/utils/overwriteProperty.js");/*!
 * overwrite Method
 */a.overwriteMethod=r("../node_modules/chai/lib/chai/utils/overwriteMethod.js");/*!
 * Add a chainable method
 */a.addChainableMethod=r("../node_modules/chai/lib/chai/utils/addChainableMethod.js");/*!
 * Overwrite chainable method
 */a.overwriteChainableMethod=r("../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js");/*!
 * Compare by inspect method
 */a.compareByInspect=r("../node_modules/chai/lib/chai/utils/compareByInspect.js");/*!
 * Get own enumerable property symbols method
 */a.getOwnEnumerablePropertySymbols=r("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");/*!
 * Get own enumerable properties method
 */a.getOwnEnumerableProperties=r("../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js");/*!
 * Checks error against a given set of criteria
 */a.checkError=r("../node_modules/check-error/index.js");/*!
 * Proxify util
 */a.proxify=r("../node_modules/chai/lib/chai/utils/proxify.js");/*!
 * addLengthGuard util
 */a.addLengthGuard=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js");/*!
 * isProxyEnabled helper
 */a.isProxyEnabled=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * isNaN method
 */a.isNaN=r("../node_modules/chai/lib/chai/utils/isNaN.js");/*!
 * getOperator method
 */a.getOperator=r("../node_modules/chai/lib/chai/utils/getOperator.js")}),"../node_modules/chai/lib/chai/utils/inspect.js":((u,a,r)=>{r("../node_modules/get-func-name/index.js");var c=r("../node_modules/loupe/loupe.js"),p=r("../node_modules/chai/lib/chai/config.js");u.exports=l;function l(f,h,d,v){var m={colors:v,depth:typeof d>"u"?2:d,showHidden:h,truncate:p.truncateThreshold?p.truncateThreshold:1/0};return c.inspect(f,m)}}),"../node_modules/chai/lib/chai/utils/isNaN.js":(u=>{/*!
 * Chai - isNaN utility
 * Copyright(c) 2012-2015 Sakthipriyan Vairamani <thechargingvolcano@gmail.com>
 * MIT Licensed
 */function a(r){return r!==r}u.exports=Number.isNaN||a}),"../node_modules/chai/lib/chai/utils/isProxyEnabled.js":((u,a,r)=>{var c=r("../node_modules/chai/lib/chai/config.js");/*!
 * Chai - isProxyEnabled helper
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(){return c.useProxy&&typeof Proxy<"u"&&typeof Reflect<"u"}}),"../node_modules/chai/lib/chai/utils/objDisplay.js":((u,a,r)=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/inspect.js"),p=r("../node_modules/chai/lib/chai/config.js");u.exports=function(f){var h=c(f),d=Object.prototype.toString.call(f);if(p.truncateThreshold&&h.length>=p.truncateThreshold){if(d==="[object Function]")return!f.name||f.name===""?"[Function]":"[Function: "+f.name+"]";if(d==="[object Array]")return"[ Array("+f.length+") ]";if(d==="[object Object]"){var v=Object.keys(f),m=v.length>2?v.splice(0,2).join(", ")+", ...":v.join(", ");return"{ Object ("+m+") }"}else return h}else return h}}),"../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js":((u,a,r)=>{/*!
 * Chai - overwriteChainableMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai.js"),p=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(f,h,d,v){var m=f.__methods[h],g=m.chainingBehavior;m.chainingBehavior=function(){var x=v(g).call(this);if(x!==void 0)return x;var A=new c.Assertion;return p(this,A),A};var y=m.method;m.method=function(){var x=d(y).apply(this,arguments);if(x!==void 0)return x;var A=new c.Assertion;return p(this,A),A}}}),"../node_modules/chai/lib/chai/utils/overwriteMethod.js":((u,a,r)=>{/*!
 * Chai - overwriteMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=r("../node_modules/chai/lib/chai.js"),l=r("../node_modules/chai/lib/chai/utils/flag.js"),f=r("../node_modules/chai/lib/chai/utils/proxify.js"),h=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(v,m,g){var y=v[m],_=function(){throw new Error(m+" is not a function")};y&&typeof y=="function"&&(_=y);var x=function(){l(this,"lockSsfi")||l(this,"ssfi",x);var A=l(this,"lockSsfi");l(this,"lockSsfi",!0);var w=g(_).apply(this,arguments);if(l(this,"lockSsfi",A),w!==void 0)return w;var S=new p.Assertion;return h(this,S),S};c(x,m,!1),v[m]=f(x,m)}}),"../node_modules/chai/lib/chai/utils/overwriteProperty.js":((u,a,r)=>{/*!
 * Chai - overwriteProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),f=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(d,v,m){var g=Object.getOwnPropertyDescriptor(d,v),y=function(){};g&&typeof g.get=="function"&&(y=g.get),Object.defineProperty(d,v,{get:function _(){!l()&&!p(this,"lockSsfi")&&p(this,"ssfi",_);var x=p(this,"lockSsfi");p(this,"lockSsfi",!0);var A=m(y).call(this);if(p(this,"lockSsfi",x),A!==void 0)return A;var w=new c.Assertion;return f(this,w),w},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/proxify.js":((u,a,r)=>{var c=r("../node_modules/chai/lib/chai/config.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/chai/lib/chai/utils/getProperties.js"),f=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * Chai - proxify utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var h=["__flags","__methods","_obj","assert"];u.exports=function(m,g){return f()?new Proxy(m,{get:function y(_,x){if(typeof x=="string"&&c.proxyExcludedKeys.indexOf(x)===-1&&!Reflect.has(_,x)){if(g)throw Error("Invalid Chai property: "+g+"."+x+'. See docs for proper usage of "'+g+'".');var A=null,w=4;throw l(_).forEach(function(S){if(!Object.prototype.hasOwnProperty(S)&&h.indexOf(S)===-1){var R=d(x,S,w);R<w&&(A=S,w=R)}}),Error(A!==null?"Invalid Chai property: "+x+'. Did you mean "'+A+'"?':"Invalid Chai property: "+x)}return h.indexOf(x)===-1&&!p(_,"lockSsfi")&&p(_,"ssfi",y),Reflect.get(_,x)}}):m};function d(v,m,g){if(Math.abs(v.length-m.length)>=g)return g;for(var y=[],_=0;_<=v.length;_++)y[_]=Array(m.length+1).fill(0),y[_][0]=_;for(var x=0;x<m.length;x++)y[0][x]=x;for(var _=1;_<=v.length;_++)for(var A=v.charCodeAt(_-1),x=1;x<=m.length;x++){if(Math.abs(_-x)>=g){y[_][x]=g;continue}y[_][x]=Math.min(y[_-1][x]+1,y[_][x-1]+1,y[_-1][x-1]+(A===m.charCodeAt(x-1)?0:1))}return y[v.length][m.length]}}),"../node_modules/chai/lib/chai/utils/test.js":((u,a,r)=>{/*!
 * Chai - test utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/flag.js");u.exports=function(l,f){var h=c(l,"negate"),d=f[0];return h?!d:d}}),"../node_modules/chai/lib/chai/utils/transferFlags.js":(u=>{/*!
 * Chai - transferFlags utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r,c,p){var l=r.__flags||(r.__flags=Object.create(null));c.__flags||(c.__flags=Object.create(null)),p=arguments.length===3?p:!0;for(var f in l)(p||f!=="object"&&f!=="ssfi"&&f!=="lockSsfi"&&f!="message")&&(c.__flags[f]=l[f])}}),"../node_modules/check-error/index.js":(u=>{function a(d,v){return v instanceof Error&&d===v}function r(d,v){return v instanceof Error?d.constructor===v.constructor||d instanceof v.constructor:v.prototype instanceof Error||v===Error?d.constructor===v||d instanceof v:!1}function c(d,v){var m=typeof d=="string"?d:d.message;return v instanceof RegExp?v.test(m):typeof v=="string"?m.indexOf(v)!==-1:!1}var p=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\(\/]+)/;function l(d){var v="";if(typeof d.name>"u"){var m=String(d).match(p);m&&(v=m[1])}else v=d.name;return v}function f(d){var v=d;return d instanceof Error?v=l(d.constructor):typeof d=="function"&&(v=l(d).trim()||l(new d)),v}function h(d){var v="";return d&&d.message?v=d.message:typeof d=="string"&&(v=d),v}u.exports={compatibleInstance:a,compatibleConstructor:r,compatibleMessage:c,getMessage:h,getConstructorName:f}}),"../node_modules/decode-uri-component/index.js":(u=>{var a="%[a-f0-9]{2}",r=new RegExp("("+a+")|([^%]+?)","gi"),c=new RegExp("("+a+")+","gi");function p(h,d){try{return[decodeURIComponent(h.join(""))]}catch{}if(h.length===1)return h;d=d||1;var v=h.slice(0,d),m=h.slice(d);return Array.prototype.concat.call([],p(v),p(m))}function l(h){try{return decodeURIComponent(h)}catch{for(var d=h.match(r)||[],v=1;v<d.length;v++)h=p(d,v).join(""),d=h.match(r)||[];return h}}function f(h){for(var d={"%FE%FF":"��","%FF%FE":"��"},v=c.exec(h);v;){try{d[v[0]]=decodeURIComponent(v[0])}catch{var m=l(v[0]);m!==v[0]&&(d[v[0]]=m)}v=c.exec(h)}d["%C2"]="�";for(var g=Object.keys(d),y=0;y<g.length;y++){var _=g[y];h=h.replace(new RegExp(_,"g"),d[_])}return h}u.exports=function(h){if(typeof h!="string")throw new TypeError("Expected `encodedURI` to be of type `string`, got `"+typeof h+"`");try{return h=h.replace(/\+/g," "),decodeURIComponent(h)}catch{return f(h)}}}),"../node_modules/deep-eql/index.js":((u,a,r)=>{/*!
 * deep-eql
 * Copyright(c) 2013 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/type-detect/type-detect.js");function p(){this._key="chai/deep-eql__"+Math.random()+Date.now()}p.prototype={get:function(I){return I[this._key]},set:function(I,B){Object.isExtensible(I)&&Object.defineProperty(I,this._key,{value:B,configurable:!0})}};var l=typeof WeakMap=="function"?WeakMap:p;/*!
 * Check to see if the MemoizeMap has recorded a result of the two operands
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @returns {Boolean|null} result
*/function f(C,I,B){if(!B||U(C)||U(I))return null;var k=B.get(C);if(k){var X=k.get(I);if(typeof X=="boolean")return X}return null}/*!
 * Set the result of the equality into the MemoizeMap
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @param {Boolean} result
*/function h(C,I,B,k){if(!(!B||U(C)||U(I))){var X=B.get(C);X?X.set(I,k):(X=new l,X.set(I,k),B.set(C,X))}}/*!
 * Primary Export
 */u.exports=d,u.exports.MemoizeMap=l;function d(C,I,B){if(B&&B.comparator)return m(C,I,B);var k=v(C,I);return k!==null?k:m(C,I,B)}function v(C,I){return C===I?C!==0||1/C===1/I:C!==C&&I!==I?!0:U(C)||U(I)?!1:null}/*!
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
*/function m(C,I,B){B=B||{},B.memoize=B.memoize===!1?!1:B.memoize||new l;var k=B&&B.comparator,X=f(C,I,B.memoize);if(X!==null)return X;var oe=f(I,C,B.memoize);if(oe!==null)return oe;if(k){var ae=k(C,I);if(ae===!1||ae===!0)return h(C,I,B.memoize,ae),ae;var ee=v(C,I);if(ee!==null)return ee}var he=c(C);if(he!==c(I))return h(C,I,B.memoize,!1),!1;h(C,I,B.memoize,!0);var ne=g(C,I,he,B);return h(C,I,B.memoize,ne),ne}function g(C,I,B,k){switch(B){case"String":case"Number":case"Boolean":case"Date":return d(C.valueOf(),I.valueOf());case"Promise":case"Symbol":case"function":case"WeakMap":case"WeakSet":return C===I;case"Error":return M(C,I,["name","message","code"],k);case"Arguments":case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float32Array":case"Float64Array":case"Array":return x(C,I,k);case"RegExp":return y(C,I);case"Generator":return A(C,I,k);case"DataView":return x(new Uint8Array(C.buffer),new Uint8Array(I.buffer),k);case"ArrayBuffer":return x(new Uint8Array(C),new Uint8Array(I),k);case"Set":return _(C,I,k);case"Map":return _(C,I,k);case"Temporal.PlainDate":case"Temporal.PlainTime":case"Temporal.PlainDateTime":case"Temporal.Instant":case"Temporal.ZonedDateTime":case"Temporal.PlainYearMonth":case"Temporal.PlainMonthDay":return C.equals(I);case"Temporal.Duration":return C.total("nanoseconds")===I.total("nanoseconds");case"Temporal.TimeZone":case"Temporal.Calendar":return C.toString()===I.toString();default:return P(C,I,k)}}/*!
 * Compare two Regular Expressions for equality.
 *
 * @param {RegExp} leftHandOperand
 * @param {RegExp} rightHandOperand
 * @return {Boolean} result
 */function y(C,I){return C.toString()===I.toString()}/*!
 * Compare two Sets/Maps for equality. Faster than other equality functions.
 *
 * @param {Set} leftHandOperand
 * @param {Set} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function _(C,I,B){if(C.size!==I.size)return!1;if(C.size===0)return!0;var k=[],X=[];return C.forEach(function(ae,ee){k.push([ae,ee])}),I.forEach(function(ae,ee){X.push([ae,ee])}),x(k.sort(),X.sort(),B)}/*!
 * Simple equality for flat iterable objects such as Arrays, TypedArrays or Node.js buffers.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function x(C,I,B){var k=C.length;if(k!==I.length)return!1;if(k===0)return!0;for(var X=-1;++X<k;)if(d(C[X],I[X],B)===!1)return!1;return!0}/*!
 * Simple equality for generator objects such as those returned by generator functions.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function A(C,I,B){return x(R(C),R(I),B)}/*!
 * Determine if the given object has an @@iterator function.
 *
 * @param {Object} target
 * @return {Boolean} `true` if the object has an @@iterator function.
 */function w(C){return typeof Symbol<"u"&&typeof C=="object"&&typeof Symbol.iterator<"u"&&typeof C[Symbol.iterator]=="function"}/*!
 * Gets all iterator entries from the given Object. If the Object has no @@iterator function, returns an empty array.
 * This will consume the iterator - which could have side effects depending on the @@iterator implementation.
 *
 * @param {Object} target
 * @returns {Array} an array of entries from the @@iterator function
 */function S(C){if(w(C))try{return R(C[Symbol.iterator]())}catch{return[]}return[]}/*!
 * Gets all entries from a Generator. This will consume the generator - which could have side effects.
 *
 * @param {Generator} target
 * @returns {Array} an array of entries from the Generator.
 */function R(C){for(var I=C.next(),B=[I.value];I.done===!1;)I=C.next(),B.push(I.value);return B}/*!
 * Gets all own and inherited enumerable keys from a target.
 *
 * @param {Object} target
 * @returns {Array} an array of own and inherited enumerable keys from the target.
 */function T(C){var I=[];for(var B in C)I.push(B);return I}function b(C){for(var I=[],B=Object.getOwnPropertySymbols(C),k=0;k<B.length;k+=1){var X=B[k];Object.getOwnPropertyDescriptor(C,X).enumerable&&I.push(X)}return I}/*!
 * Determines if two objects have matching values, given a set of keys. Defers to deepEqual for the equality check of
 * each key. If any value of the given key is not equal, the function will return false (early).
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Array} keys An array of keys to compare the values of leftHandOperand and rightHandOperand against
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function M(C,I,B,k){var X=B.length;if(X===0)return!0;for(var oe=0;oe<X;oe+=1)if(d(C[B[oe]],I[B[oe]],k)===!1)return!1;return!0}/*!
 * Recursively check the equality of two Objects. Once basic sameness has been established it will defer to `deepEqual`
 * for each enumerable key in the object.
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function P(C,I,B){var k=T(C),X=T(I),oe=b(C),ae=b(I);if(k=k.concat(oe),X=X.concat(ae),k.length&&k.length===X.length)return x(O(k).sort(),O(X).sort())===!1?!1:M(C,I,k,B);var ee=S(C),he=S(I);return ee.length&&ee.length===he.length?(ee.sort(),he.sort(),x(ee,he,B)):k.length===0&&ee.length===0&&X.length===0&&he.length===0}/*!
 * Returns true if the argument is a primitive.
 *
 * This intentionally returns true for all objects that can be compared by reference,
 * including functions and symbols.
 *
 * @param {Mixed} value
 * @return {Boolean} result
 */function U(C){return C===null||typeof C!="object"}function O(C){return C.map(function(B){return typeof B=="symbol"?B.toString():B})}}),"../node_modules/dijkstrajs/dijkstra.js":(u=>{var a={single_source_shortest_paths:function(r,c,p){var l={},f={};f[c]=0;var h=a.PriorityQueue.make();h.push(c,0);for(var d,v,m,g,y,_,x,A,w;!h.empty();){d=h.pop(),v=d.value,g=d.cost,y=r[v]||{};for(m in y)y.hasOwnProperty(m)&&(_=y[m],x=g+_,A=f[m],w=typeof f[m]>"u",(w||A>x)&&(f[m]=x,h.push(m,x),l[m]=v))}if(typeof p<"u"&&typeof f[p]>"u"){var S=["Could not find a path from ",c," to ",p,"."].join("");throw new Error(S)}return l},extract_shortest_path_from_predecessor_list:function(r,c){for(var p=[],l=c;l;)p.push(l),r[l],l=r[l];return p.reverse(),p},find_path:function(r,c,p){var l=a.single_source_shortest_paths(r,c,p);return a.extract_shortest_path_from_predecessor_list(l,p)},PriorityQueue:{make:function(r){var c=a.PriorityQueue,p={},l;r=r||{};for(l in c)c.hasOwnProperty(l)&&(p[l]=c[l]);return p.queue=[],p.sorter=r.sorter||c.default_sorter,p},default_sorter:function(r,c){return r.cost-c.cost},push:function(r,c){var p={value:r,cost:c};this.queue.push(p),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};u.exports=a}),"../node_modules/encode-utf8/index.js":(u=>{u.exports=function(r){for(var c=[],p=r.length,l=0;l<p;l++){var f=r.charCodeAt(l);if(f>=55296&&f<=56319&&p>l+1){var h=r.charCodeAt(l+1);h>=56320&&h<=57343&&(f=(f-55296)*1024+h-56320+65536,l+=1)}if(f<128){c.push(f);continue}if(f<2048){c.push(f>>6|192),c.push(f&63|128);continue}if(f<55296||f>=57344&&f<65536){c.push(f>>12|224),c.push(f>>6&63|128),c.push(f&63|128);continue}if(f>=65536&&f<=1114111){c.push(f>>18|240),c.push(f>>12&63|128),c.push(f>>6&63|128),c.push(f&63|128);continue}c.push(239,191,189)}return new Uint8Array(c).buffer}}),"../node_modules/eventemitter3/index.js":(u=>{var a=Object.prototype.hasOwnProperty,r="~";function c(){}Object.create&&(c.prototype=Object.create(null),new c().__proto__||(r=!1));function p(d,v,m){this.fn=d,this.context=v,this.once=m||!1}function l(d,v,m,g,y){if(typeof m!="function")throw new TypeError("The listener must be a function");var _=new p(m,g||d,y),x=r?r+v:v;return d._events[x]?d._events[x].fn?d._events[x]=[d._events[x],_]:d._events[x].push(_):(d._events[x]=_,d._eventsCount++),d}function f(d,v){--d._eventsCount===0?d._events=new c:delete d._events[v]}function h(){this._events=new c,this._eventsCount=0}h.prototype.eventNames=function(){var v=[],m,g;if(this._eventsCount===0)return v;for(g in m=this._events)a.call(m,g)&&v.push(r?g.slice(1):g);return Object.getOwnPropertySymbols?v.concat(Object.getOwnPropertySymbols(m)):v},h.prototype.listeners=function(v){var m=r?r+v:v,g=this._events[m];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,_=g.length,x=new Array(_);y<_;y++)x[y]=g[y].fn;return x},h.prototype.listenerCount=function(v){var m=r?r+v:v,g=this._events[m];return g?g.fn?1:g.length:0},h.prototype.emit=function(v,m,g,y,_,x){var A=r?r+v:v;if(!this._events[A])return!1;var w=this._events[A],S=arguments.length,R,T;if(w.fn){switch(w.once&&this.removeListener(v,w.fn,void 0,!0),S){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,m),!0;case 3:return w.fn.call(w.context,m,g),!0;case 4:return w.fn.call(w.context,m,g,y),!0;case 5:return w.fn.call(w.context,m,g,y,_),!0;case 6:return w.fn.call(w.context,m,g,y,_,x),!0}for(T=1,R=new Array(S-1);T<S;T++)R[T-1]=arguments[T];w.fn.apply(w.context,R)}else{var b=w.length,M;for(T=0;T<b;T++)switch(w[T].once&&this.removeListener(v,w[T].fn,void 0,!0),S){case 1:w[T].fn.call(w[T].context);break;case 2:w[T].fn.call(w[T].context,m);break;case 3:w[T].fn.call(w[T].context,m,g);break;case 4:w[T].fn.call(w[T].context,m,g,y);break;default:if(!R)for(M=1,R=new Array(S-1);M<S;M++)R[M-1]=arguments[M];w[T].fn.apply(w[T].context,R)}}return!0},h.prototype.on=function(v,m,g){return l(this,v,m,g,!1)},h.prototype.once=function(v,m,g){return l(this,v,m,g,!0)},h.prototype.removeListener=function(v,m,g,y){var _=r?r+v:v;if(!this._events[_])return this;if(!m)return f(this,_),this;var x=this._events[_];if(x.fn)x.fn===m&&(!y||x.once)&&(!g||x.context===g)&&f(this,_);else{for(var A=0,w=[],S=x.length;A<S;A++)(x[A].fn!==m||y&&!x[A].once||g&&x[A].context!==g)&&w.push(x[A]);w.length?this._events[_]=w.length===1?w[0]:w:f(this,_)}return this},h.prototype.removeAllListeners=function(v){var m;return v?(m=r?r+v:v,this._events[m]&&f(this,m)):(this._events=new c,this._eventsCount=0),this},h.prototype.off=h.prototype.removeListener,h.prototype.addListener=h.prototype.on,h.prefixed=r,h.EventEmitter=h,u.exports=h}),"../node_modules/filter-obj/index.js":(u=>{u.exports=function(a,r){for(var c={},p=Object.keys(a),l=Array.isArray(r),f=0;f<p.length;f++){var h=p[f],d=a[h];(l?r.indexOf(h)!==-1:r(h,d,a))&&(c[h]=d)}return c}}),"../node_modules/get-func-name/index.js":(u=>{var a=Function.prototype.toString,r=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function c(p){if(typeof p!="function")return null;var l="";if(typeof Function.prototype.name>"u"&&typeof p.name>"u"){var f=a.call(p).match(r);f&&(l=f[1])}else l=p.name;return l}u.exports=c}),"../node_modules/isarray/index.js":(u=>{var a={}.toString;u.exports=Array.isArray||function(r){return a.call(r)=="[object Array]"}}),"../node_modules/loglevel/lib/loglevel.js":(function(u,a,r){var c,p;(function(l,f){c=f,p=typeof c=="function"?c.call(a,r,a,u):c,p!==void 0&&(u.exports=p)})(this,function(){var l=function(){},f="undefined",h=typeof window!==f&&typeof window.navigator!==f&&/Trident\/|MSIE /.test(window.navigator.userAgent),d=["trace","debug","info","warn","error"];function v(T,b){var M=T[b];if(typeof M.bind=="function")return M.bind(T);try{return Function.prototype.bind.call(M,T)}catch{return function(){return Function.prototype.apply.apply(M,[T,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function g(T){return T==="debug"&&(T="log"),typeof console===f?!1:T==="trace"&&h?m:console[T]!==void 0?v(console,T):console.log!==void 0?v(console,"log"):l}function y(T,b){for(var M=0;M<d.length;M++){var P=d[M];this[P]=M<T?l:this.methodFactory(P,T,b)}this.log=this.debug}function _(T,b,M){return function(){typeof console!==f&&(y.call(this,b,M),this[T].apply(this,arguments))}}function x(T,b,M){return g(T)||_.apply(this,arguments)}function A(T,b,M){var P=this,U;b=b??"WARN";var O="loglevel";typeof T=="string"?O+=":"+T:typeof T=="symbol"&&(O=void 0);function C(X){var oe=(d[X]||"silent").toUpperCase();if(!(typeof window===f||!O)){try{window.localStorage[O]=oe;return}catch{}try{window.document.cookie=encodeURIComponent(O)+"="+oe+";"}catch{}}}function I(){var X;if(!(typeof window===f||!O)){try{X=window.localStorage[O]}catch{}if(typeof X===f)try{var oe=window.document.cookie,ae=oe.indexOf(encodeURIComponent(O)+"=");ae!==-1&&(X=/^([^;]+)/.exec(oe.slice(ae))[1])}catch{}return P.levels[X]===void 0&&(X=void 0),X}}function B(){if(!(typeof window===f||!O)){try{window.localStorage.removeItem(O);return}catch{}try{window.document.cookie=encodeURIComponent(O)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}P.name=T,P.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},P.methodFactory=M||x,P.getLevel=function(){return U},P.setLevel=function(X,oe){if(typeof X=="string"&&P.levels[X.toUpperCase()]!==void 0&&(X=P.levels[X.toUpperCase()]),typeof X=="number"&&X>=0&&X<=P.levels.SILENT){if(U=X,oe!==!1&&C(X),y.call(P,X,T),typeof console===f&&X<P.levels.SILENT)return"No console available for logging"}else throw"log.setLevel() called with invalid level: "+X},P.setDefaultLevel=function(X){b=X,I()||P.setLevel(X,!1)},P.resetLevel=function(){P.setLevel(b,!1),B()},P.enableAll=function(X){P.setLevel(P.levels.TRACE,X)},P.disableAll=function(X){P.setLevel(P.levels.SILENT,X)};var k=I();k==null&&(k=b),P.setLevel(k,!1)}var w=new A,S={};w.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var M=S[b];return M||(M=S[b]=new A(b,w.getLevel(),w.methodFactory)),M};var R=typeof window!==f?window.log:void 0;return w.noConflict=function(){return typeof window!==f&&window.log===w&&(window.log=R),w},w.getLoggers=function(){return S},w.default=w,w})}),"../node_modules/loupe/loupe.js":(function(u,a,r){(function(c,p){p(a)})(this,(function(c){function p(G){"@babel/helpers - typeof";return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?p=function(J){return typeof J}:p=function(J){return J&&typeof Symbol=="function"&&J.constructor===Symbol&&J!==Symbol.prototype?"symbol":typeof J},p(G)}function l(G,J){return f(G)||h(G,J)||d(G,J)||m()}function f(G){if(Array.isArray(G))return G}function h(G,J){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(G)))){var be=[],we=!0,W=!1,ve=void 0;try{for(var Te=G[Symbol.iterator](),Pe;!(we=(Pe=Te.next()).done)&&(be.push(Pe.value),!(J&&be.length===J));we=!0);}catch(He){W=!0,ve=He}finally{try{!we&&Te.return!=null&&Te.return()}finally{if(W)throw ve}}return be}}function d(G,J){if(G){if(typeof G=="string")return v(G,J);var be=Object.prototype.toString.call(G).slice(8,-1);if(be==="Object"&&G.constructor&&(be=G.constructor.name),be==="Map"||be==="Set")return Array.from(G);if(be==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(be))return v(G,J)}}function v(G,J){(J==null||J>G.length)&&(J=G.length);for(var be=0,we=new Array(J);be<J;be++)we[be]=G[be];return we}function m(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var g={bold:["1","22"],dim:["2","22"],italic:["3","23"],underline:["4","24"],inverse:["7","27"],hidden:["8","28"],strike:["9","29"],black:["30","39"],red:["31","39"],green:["32","39"],yellow:["33","39"],blue:["34","39"],magenta:["35","39"],cyan:["36","39"],white:["37","39"],brightblack:["30;1","39"],brightred:["31;1","39"],brightgreen:["32;1","39"],brightyellow:["33;1","39"],brightblue:["34;1","39"],brightmagenta:["35;1","39"],brightcyan:["36;1","39"],brightwhite:["37;1","39"],grey:["90","39"]},y={special:"cyan",number:"yellow",bigint:"yellow",boolean:"yellow",undefined:"grey",null:"bold",string:"green",symbol:"green",date:"magenta",regexp:"red"},_="…";function x(G,J){var be=g[y[J]]||g[J];return be?"\x1B[".concat(be[0],"m").concat(String(G),"\x1B[").concat(be[1],"m"):String(G)}function A(){var G=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},J=G.showHidden,be=J===void 0?!1:J,we=G.depth,W=we===void 0?2:we,ve=G.colors,Te=ve===void 0?!1:ve,Pe=G.customInspect,He=Pe===void 0?!0:Pe,Ue=G.showProxy,st=Ue===void 0?!1:Ue,Ye=G.maxArrayLength,tt=Ye===void 0?1/0:Ye,Tt=G.breakLength,Mt=Tt===void 0?1/0:Tt,ut=G.seen,wt=ut===void 0?[]:ut,vi=G.truncate,ur=vi===void 0?1/0:vi,_i=G.stylize,Ua=_i===void 0?String:_i,V={showHidden:!!be,depth:Number(W),colors:!!Te,customInspect:!!He,showProxy:!!st,maxArrayLength:Number(tt),breakLength:Number(Mt),truncate:Number(ur),seen:wt,stylize:Ua};return V.colors&&(V.stylize=x),V}function w(G,J){var be=arguments.length>2&&arguments[2]!==void 0?arguments[2]:_;G=String(G);var we=be.length,W=G.length;return we>J&&W>we?be:W>J&&W>we?"".concat(G.slice(0,J-we)).concat(be):G}function S(G,J,be){var we=arguments.length>3&&arguments[3]!==void 0?arguments[3]:", ";be=be||J.inspect;var W=G.length;if(W===0)return"";for(var ve=J.truncate,Te="",Pe="",He="",Ue=0;Ue<W;Ue+=1){var st=Ue+1===G.length,Ye=Ue+2===G.length;He="".concat(_,"(").concat(G.length-Ue,")");var tt=G[Ue];J.truncate=ve-Te.length-(st?0:we.length);var Tt=Pe||be(tt,J)+(st?"":we),Mt=Te.length+Tt.length,ut=Mt+He.length;if(st&&Mt>ve&&Te.length+He.length<=ve||!st&&!Ye&&ut>ve||(Pe=st?"":be(G[Ue+1],J)+(Ye?"":we),!st&&Ye&&ut>ve&&Mt+Pe.length>ve))break;if(Te+=Tt,!st&&!Ye&&Mt+Pe.length>=ve){He="".concat(_,"(").concat(G.length-Ue-1,")");break}He=""}return"".concat(Te).concat(He)}function R(G){return G.match(/^[a-zA-Z_][a-zA-Z_0-9]*$/)?G:JSON.stringify(G).replace(/'/g,"\\'").replace(/\\"/g,'"').replace(/(^"|"$)/g,"'")}function T(G,J){var be=l(G,2),we=be[0],W=be[1];return J.truncate-=2,typeof we=="string"?we=R(we):typeof we!="number"&&(we="[".concat(J.inspect(we,J),"]")),J.truncate-=we.length,W=J.inspect(W,J),"".concat(we,": ").concat(W)}function b(G,J){var be=Object.keys(G).slice(G.length);if(!G.length&&!be.length)return"[]";J.truncate-=4;var we=S(G,J);J.truncate-=we.length;var W="";return be.length&&(W=S(be.map(function(ve){return[ve,G[ve]]}),J,T)),"[ ".concat(we).concat(W?", ".concat(W):""," ]")}var M=Function.prototype.toString,P=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function U(G){if(typeof G!="function")return null;var J="";if(typeof Function.prototype.name>"u"&&typeof G.name>"u"){var be=M.call(G).match(P);be&&(J=be[1])}else J=G.name;return J}var O=U,C=function(J){return typeof Buffer=="function"&&J instanceof Buffer?"Buffer":J[Symbol.toStringTag]?J[Symbol.toStringTag]:O(J.constructor)};function I(G,J){var be=C(G);J.truncate-=be.length+4;var we=Object.keys(G).slice(G.length);if(!G.length&&!we.length)return"".concat(be,"[]");for(var W="",ve=0;ve<G.length;ve++){var Te="".concat(J.stylize(w(G[ve],J.truncate),"number")).concat(ve===G.length-1?"":", ");if(J.truncate-=Te.length,G[ve]!==G.length&&J.truncate<=3){W+="".concat(_,"(").concat(G.length-G[ve]+1,")");break}W+=Te}var Pe="";return we.length&&(Pe=S(we.map(function(He){return[He,G[He]]}),J,T)),"".concat(be,"[ ").concat(W).concat(Pe?", ".concat(Pe):""," ]")}function B(G,J){var be=G.toJSON();if(be===null)return"Invalid Date";var we=be.split("T"),W=we[0];return J.stylize("".concat(W,"T").concat(w(we[1],J.truncate-W.length-1)),"date")}function k(G,J){var be=O(G);return be?J.stylize("[Function ".concat(w(be,J.truncate-11),"]"),"special"):J.stylize("[Function]","special")}function X(G,J){var be=l(G,2),we=be[0],W=be[1];return J.truncate-=4,we=J.inspect(we,J),J.truncate-=we.length,W=J.inspect(W,J),"".concat(we," => ").concat(W)}function oe(G){var J=[];return G.forEach(function(be,we){J.push([we,be])}),J}function ae(G,J){var be=G.size-1;return be<=0?"Map{}":(J.truncate-=7,"Map{ ".concat(S(oe(G),J,X)," }"))}var ee=Number.isNaN||function(G){return G!==G};function he(G,J){return ee(G)?J.stylize("NaN","number"):G===1/0?J.stylize("Infinity","number"):G===-1/0?J.stylize("-Infinity","number"):G===0?J.stylize(1/G===1/0?"+0":"-0","number"):J.stylize(w(G,J.truncate),"number")}function ne(G,J){var be=w(G.toString(),J.truncate-1);return be!==_&&(be+="n"),J.stylize(be,"bigint")}function ce(G,J){var be=G.toString().split("/")[2],we=J.truncate-(2+be.length),W=G.source;return J.stylize("/".concat(w(W,we),"/").concat(be),"regexp")}function z(G){var J=[];return G.forEach(function(be){J.push(be)}),J}function j(G,J){return G.size===0?"Set{}":(J.truncate-=7,"Set{ ".concat(S(z(G),J)," }"))}var se=new RegExp("['\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u0600-\\u0604\\u070f\\u17b4\\u17b5\\u200c-\\u200f\\u2028-\\u202f\\u2060-\\u206f\\ufeff\\ufff0-\\uffff]","g"),ue={"\b":"\\b","	":"\\t","\n":"\\n","\f":"\\f","\r":"\\r","'":"\\'","\\":"\\\\"},_e=16;function F(G){return ue[G]||"\\u".concat("0000".concat(G.charCodeAt(0).toString(_e)).slice(-4))}function N(G,J){return se.test(G)&&(G=G.replace(se,F)),J.stylize("'".concat(w(G,J.truncate-2),"'"),"string")}function E(G){return"description"in Symbol.prototype?G.description?"Symbol(".concat(G.description,")"):"Symbol()":G.toString()}var q=function(){return"Promise{…}"};try{var $=process.binding("util"),Y=$.getPromiseDetails,Z=$.kPending,te=$.kRejected;Array.isArray(Y(Promise.resolve()))&&(q=function(J,be){var we=Y(J),W=l(we,2),ve=W[0],Te=W[1];return ve===Z?"Promise{<pending>}":"Promise".concat(ve===te?"!":"","{").concat(be.inspect(Te,be),"}")})}catch{}var Q=q;function L(G,J){var be=Object.getOwnPropertyNames(G),we=Object.getOwnPropertySymbols?Object.getOwnPropertySymbols(G):[];if(be.length===0&&we.length===0)return"{}";if(J.truncate-=4,J.seen=J.seen||[],J.seen.indexOf(G)>=0)return"[Circular]";J.seen.push(G);var W=S(be.map(function(Pe){return[Pe,G[Pe]]}),J,T),ve=S(we.map(function(Pe){return[Pe,G[Pe]]}),J,T);J.seen.pop();var Te="";return W&&ve&&(Te=", "),"{ ".concat(W).concat(Te).concat(ve," }")}var D=typeof Symbol<"u"&&Symbol.toStringTag?Symbol.toStringTag:!1;function H(G,J){var be="";return D&&D in G&&(be=G[D]),be=be||O(G.constructor),(!be||be==="_class")&&(be="<Anonymous Class>"),J.truncate-=be.length,"".concat(be).concat(L(G,J))}function ie(G,J){return G.length===0?"Arguments[]":(J.truncate-=13,"Arguments[ ".concat(S(G,J)," ]"))}var me=["stack","line","column","name","message","fileName","lineNumber","columnNumber","number","description"];function ge(G,J){var be=Object.getOwnPropertyNames(G).filter(function(Te){return me.indexOf(Te)===-1}),we=G.name;J.truncate-=we.length;var W="";typeof G.message=="string"?W=w(G.message,J.truncate):be.unshift("message"),W=W?": ".concat(W):"",J.truncate-=W.length+5;var ve=S(be.map(function(Te){return[Te,G[Te]]}),J,T);return"".concat(we).concat(W).concat(ve?" { ".concat(ve," }"):"")}function Re(G,J){var be=l(G,2),we=be[0],W=be[1];return J.truncate-=3,W?"".concat(J.stylize(we,"yellow"),"=").concat(J.stylize('"'.concat(W,'"'),"string")):"".concat(J.stylize(we,"yellow"))}function Ee(G,J){return S(G,J,Ae,`
`)}function Ae(G,J){var be=G.getAttributeNames(),we=G.tagName.toLowerCase(),W=J.stylize("<".concat(we),"special"),ve=J.stylize(">","special"),Te=J.stylize("</".concat(we,">"),"special");J.truncate-=we.length*2+5;var Pe="";be.length>0&&(Pe+=" ",Pe+=S(be.map(function(st){return[st,G.getAttribute(st)]}),J,Re," ")),J.truncate-=Pe.length;var He=J.truncate,Ue=Ee(G.children,J);return Ue&&Ue.length>He&&(Ue="".concat(_,"(").concat(G.children.length,")")),"".concat(W).concat(Pe).concat(ve).concat(Ue).concat(Te)}var We=typeof Symbol=="function"&&typeof Symbol.for=="function",de=We?Symbol.for("chai/inspect"):"@@chai/inspect",pe=!1;try{var Ie=r("?9a07");pe=Ie.inspect?Ie.inspect.custom:!1}catch{pe=!1}function ke(){this.key="chai/loupe__"+Math.random()+Date.now()}ke.prototype={get:function(J){return J[this.key]},has:function(J){return this.key in J},set:function(J,be){Object.isExtensible(J)&&Object.defineProperty(J,this.key,{value:be,configurable:!0})}};var Se=new(typeof WeakMap=="function"?WeakMap:ke),Ve={},Xe={undefined:function(J,be){return be.stylize("undefined","undefined")},null:function(J,be){return be.stylize(null,"null")},boolean:function(J,be){return be.stylize(J,"boolean")},Boolean:function(J,be){return be.stylize(J,"boolean")},number:he,Number:he,bigint:ne,BigInt:ne,string:N,String:N,function:k,Function:k,symbol:E,Symbol:E,Array:b,Date:B,Map:ae,Set:j,RegExp:ce,Promise:Q,WeakSet:function(J,be){return be.stylize("WeakSet{…}","special")},WeakMap:function(J,be){return be.stylize("WeakMap{…}","special")},Arguments:ie,Int8Array:I,Uint8Array:I,Uint8ClampedArray:I,Int16Array:I,Uint16Array:I,Int32Array:I,Uint32Array:I,Float32Array:I,Float64Array:I,Generator:function(){return""},DataView:function(){return""},ArrayBuffer:function(){return""},Error:ge,HTMLCollection:Ee,NodeList:Ee},et=function(J,be,we){return de in J&&typeof J[de]=="function"?J[de](be):pe&&pe in J&&typeof J[pe]=="function"?J[pe](be.depth,be):"inspect"in J&&typeof J.inspect=="function"?J.inspect(be.depth,be):"constructor"in J&&Se.has(J.constructor)?Se.get(J.constructor)(J,be):Ve[we]?Ve[we](J,be):""},re=Object.prototype.toString;function Ne(G,J){J=A(J),J.inspect=Ne;var be=J,we=be.customInspect,W=G===null?"null":p(G);if(W==="object"&&(W=re.call(G).slice(8,-1)),Xe[W])return Xe[W](G,J);if(we&&G){var ve=et(G,J,W);if(ve)return typeof ve=="string"?ve:Ne(ve,J)}var Te=G?Object.getPrototypeOf(G):!1;return Te===Object.prototype||Te===null?L(G,J):G&&typeof HTMLElement=="function"&&G instanceof HTMLElement?Ae(G,J):"constructor"in G?G.constructor!==Object?H(G,J):L(G,J):G===Object(G)?L(G,J):J.stylize(String(G),W)}function Me(G,J){return Se.has(G)?!1:(Se.set(G,J),!0)}function Ce(G,J){return G in Ve?!1:(Ve[G]=J,!0)}var Fe=de;c.custom=Fe,c.default=Ne,c.inspect=Ne,c.registerConstructor=Me,c.registerStringTag=Ce,Object.defineProperty(c,"__esModule",{value:!0})}))}),"../node_modules/pathval/index.js":(u=>{function a(d,v){return typeof d>"u"||d===null?!1:v in Object(d)}function r(d){var v=d.replace(/([^\\])\[/g,"$1.["),m=v.match(/(\\\.|[^.]+?)+/g);return m.map(function(y){if(y==="constructor"||y==="__proto__"||y==="prototype")return{};var _=/^\[(\d+)\]$/,x=_.exec(y),A=null;return x?A={i:parseFloat(x[1])}:A={p:y.replace(/\\([.[\]])/g,"$1")},A})}function c(d,v,m){var g=d,y=null;m=typeof m>"u"?v.length:m;for(var _=0;_<m;_++){var x=v[_];g&&(typeof x.p>"u"?g=g[x.i]:g=g[x.p],_===m-1&&(y=g))}return y}function p(d,v,m){for(var g=d,y=m.length,_=null,x=0;x<y;x++){var A=null,w=null;if(_=m[x],x===y-1)A=typeof _.p>"u"?_.i:_.p,g[A]=v;else if(typeof _.p<"u"&&g[_.p])g=g[_.p];else if(typeof _.i<"u"&&g[_.i])g=g[_.i];else{var S=m[x+1];A=typeof _.p>"u"?_.i:_.p,w=typeof S.p>"u"?[]:{},g[A]=w,g=g[A]}}}function l(d,v){var m=r(v),g=m[m.length-1],y={parent:m.length>1?c(d,m,m.length-1):d,name:g.p||g.i,value:c(d,m)};return y.exists=a(y.parent,y.name),y}function f(d,v){var m=l(d,v);return m.value}function h(d,v,m){var g=r(v);return p(d,m,g),d}u.exports={hasProperty:a,getPathInfo:l,getPathValue:f,setPathValue:h}}),"../node_modules/qrcode/lib/browser.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/can-promise.js"),p=r("../node_modules/qrcode/lib/core/qrcode.js"),l=r("../node_modules/qrcode/lib/renderer/canvas.js"),f=r("../node_modules/qrcode/lib/renderer/svg-tag.js");function h(d,v,m,g,y){const _=[].slice.call(arguments,1),x=_.length,A=typeof _[x-1]=="function";if(!A&&!c())throw new Error("Callback required as last argument");if(A){if(x<2)throw new Error("Too few arguments provided");x===2?(y=m,m=v,v=g=void 0):x===3&&(v.getContext&&typeof y>"u"?(y=g,g=void 0):(y=g,g=m,m=v,v=void 0))}else{if(x<1)throw new Error("Too few arguments provided");return x===1?(m=v,v=g=void 0):x===2&&!v.getContext&&(g=m,m=v,v=void 0),new Promise(function(w,S){try{const R=p.create(m,g);w(d(R,v,g))}catch(R){S(R)}})}try{const w=p.create(m,g);y(null,d(w,v,g))}catch(w){y(w)}}a.create=p.create,a.toCanvas=h.bind(null,l.render),a.toDataURL=h.bind(null,l.renderToDataURL),a.toString=h.bind(null,function(d,v,m){return f.render(d,m)})}),"../node_modules/qrcode/lib/can-promise.js":(u=>{u.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}}),"../node_modules/qrcode/lib/core/alignment-pattern.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js").getSymbolSize;a.getRowColCoords=function(l){if(l===1)return[];const f=Math.floor(l/7)+2,h=c(l),d=h===145?26:Math.ceil((h-13)/(2*f-2))*2,v=[h-7];for(let m=1;m<f-1;m++)v[m]=v[m-1]-d;return v.push(6),v.reverse()},a.getPositions=function(l){const f=[],h=a.getRowColCoords(l),d=h.length;for(let v=0;v<d;v++)for(let m=0;m<d;m++)v===0&&m===0||v===0&&m===d-1||v===d-1&&m===0||f.push([h[v],h[m]]);return f}}),"../node_modules/qrcode/lib/core/alphanumeric-data.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js"),p=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function l(f){this.mode=c.ALPHANUMERIC,this.data=f}l.getBitsLength=function(h){return 11*Math.floor(h/2)+6*(h%2)},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(h){let d;for(d=0;d+2<=this.data.length;d+=2){let v=p.indexOf(this.data[d])*45;v+=p.indexOf(this.data[d+1]),h.put(v,11)}this.data.length%2&&h.put(p.indexOf(this.data[d]),6)},u.exports=l}),"../node_modules/qrcode/lib/core/bit-buffer.js":(u=>{function a(){this.buffer=[],this.length=0}a.prototype={get:function(r){const c=Math.floor(r/8);return(this.buffer[c]>>>7-r%8&1)===1},put:function(r,c){for(let p=0;p<c;p++)this.putBit((r>>>c-p-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(r){const c=Math.floor(this.length/8);this.buffer.length<=c&&this.buffer.push(0),r&&(this.buffer[c]|=128>>>this.length%8),this.length++}},u.exports=a}),"../node_modules/qrcode/lib/core/bit-matrix.js":(u=>{function a(r){if(!r||r<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=r,this.data=new Uint8Array(r*r),this.reservedBit=new Uint8Array(r*r)}a.prototype.set=function(r,c,p,l){const f=r*this.size+c;this.data[f]=p,l&&(this.reservedBit[f]=!0)},a.prototype.get=function(r,c){return this.data[r*this.size+c]},a.prototype.xor=function(r,c,p){this.data[r*this.size+c]^=p},a.prototype.isReserved=function(r,c){return this.reservedBit[r*this.size+c]},u.exports=a}),"../node_modules/qrcode/lib/core/byte-data.js":((u,a,r)=>{const c=r("../node_modules/encode-utf8/index.js"),p=r("../node_modules/qrcode/lib/core/mode.js");function l(f){this.mode=p.BYTE,typeof f=="string"&&(f=c(f)),this.data=new Uint8Array(f)}l.getBitsLength=function(h){return h*8},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(f){for(let h=0,d=this.data.length;h<d;h++)f.put(this.data[h],8)},u.exports=l}),"../node_modules/qrcode/lib/core/error-correction-code.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/error-correction-level.js"),p=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],l=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];a.getBlocksCount=function(h,d){switch(d){case c.L:return p[(h-1)*4+0];case c.M:return p[(h-1)*4+1];case c.Q:return p[(h-1)*4+2];case c.H:return p[(h-1)*4+3];default:return}},a.getTotalCodewordsCount=function(h,d){switch(d){case c.L:return l[(h-1)*4+0];case c.M:return l[(h-1)*4+1];case c.Q:return l[(h-1)*4+2];case c.H:return l[(h-1)*4+3];default:return}}}),"../node_modules/qrcode/lib/core/error-correction-level.js":((u,a)=>{a.L={bit:1},a.M={bit:0},a.Q={bit:3},a.H={bit:2};function r(c){if(typeof c!="string")throw new Error("Param is not a string");switch(c.toLowerCase()){case"l":case"low":return a.L;case"m":case"medium":return a.M;case"q":case"quartile":return a.Q;case"h":case"high":return a.H;default:throw new Error("Unknown EC Level: "+c)}}a.isValid=function(p){return p&&typeof p.bit<"u"&&p.bit>=0&&p.bit<4},a.from=function(p,l){if(a.isValid(p))return p;try{return r(p)}catch{return l}}}),"../node_modules/qrcode/lib/core/finder-pattern.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js").getSymbolSize,p=7;a.getPositions=function(f){const h=c(f);return[[0,0],[h-p,0],[0,h-p]]}}),"../node_modules/qrcode/lib/core/format-info.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js"),p=1335,l=21522,f=c.getBCHDigit(p);a.getEncodedBits=function(d,v){const m=d.bit<<3|v;let g=m<<10;for(;c.getBCHDigit(g)-f>=0;)g^=p<<c.getBCHDigit(g)-f;return(m<<10|g)^l}}),"../node_modules/qrcode/lib/core/galois-field.js":((u,a)=>{const r=new Uint8Array(512),c=new Uint8Array(256);(function(){let l=1;for(let f=0;f<255;f++)r[f]=l,c[l]=f,l<<=1,l&256&&(l^=285);for(let f=255;f<512;f++)r[f]=r[f-255]})(),a.log=function(l){if(l<1)throw new Error("log("+l+")");return c[l]},a.exp=function(l){return r[l]},a.mul=function(l,f){return l===0||f===0?0:r[c[l]+c[f]]}}),"../node_modules/qrcode/lib/core/kanji-data.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js"),p=r("../node_modules/qrcode/lib/core/utils.js");function l(f){this.mode=c.KANJI,this.data=f}l.getBitsLength=function(h){return h*13},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(f){let h;for(h=0;h<this.data.length;h++){let d=p.toSJIS(this.data[h]);if(d>=33088&&d<=40956)d-=33088;else if(d>=57408&&d<=60351)d-=49472;else throw new Error("Invalid SJIS character: "+this.data[h]+`
Make sure your charset is UTF-8`);d=(d>>>8&255)*192+(d&255),f.put(d,13)}},u.exports=l}),"../node_modules/qrcode/lib/core/mask-pattern.js":((u,a)=>{a.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const r={N1:3,N2:3,N3:40,N4:10};a.isValid=function(l){return l!=null&&l!==""&&!isNaN(l)&&l>=0&&l<=7},a.from=function(l){return a.isValid(l)?parseInt(l,10):void 0},a.getPenaltyN1=function(l){const f=l.size;let h=0,d=0,v=0,m=null,g=null;for(let y=0;y<f;y++){d=v=0,m=g=null;for(let _=0;_<f;_++){let x=l.get(y,_);x===m?d++:(d>=5&&(h+=r.N1+(d-5)),m=x,d=1),x=l.get(_,y),x===g?v++:(v>=5&&(h+=r.N1+(v-5)),g=x,v=1)}d>=5&&(h+=r.N1+(d-5)),v>=5&&(h+=r.N1+(v-5))}return h},a.getPenaltyN2=function(l){const f=l.size;let h=0;for(let d=0;d<f-1;d++)for(let v=0;v<f-1;v++){const m=l.get(d,v)+l.get(d,v+1)+l.get(d+1,v)+l.get(d+1,v+1);(m===4||m===0)&&h++}return h*r.N2},a.getPenaltyN3=function(l){const f=l.size;let h=0,d=0,v=0;for(let m=0;m<f;m++){d=v=0;for(let g=0;g<f;g++)d=d<<1&2047|l.get(m,g),g>=10&&(d===1488||d===93)&&h++,v=v<<1&2047|l.get(g,m),g>=10&&(v===1488||v===93)&&h++}return h*r.N3},a.getPenaltyN4=function(l){let f=0;const h=l.data.length;for(let v=0;v<h;v++)f+=l.data[v];return Math.abs(Math.ceil(f*100/h/5)-10)*r.N4};function c(p,l,f){switch(p){case a.Patterns.PATTERN000:return(l+f)%2===0;case a.Patterns.PATTERN001:return l%2===0;case a.Patterns.PATTERN010:return f%3===0;case a.Patterns.PATTERN011:return(l+f)%3===0;case a.Patterns.PATTERN100:return(Math.floor(l/2)+Math.floor(f/3))%2===0;case a.Patterns.PATTERN101:return l*f%2+l*f%3===0;case a.Patterns.PATTERN110:return(l*f%2+l*f%3)%2===0;case a.Patterns.PATTERN111:return(l*f%3+(l+f)%2)%2===0;default:throw new Error("bad maskPattern:"+p)}}a.applyMask=function(l,f){const h=f.size;for(let d=0;d<h;d++)for(let v=0;v<h;v++)f.isReserved(v,d)||f.xor(v,d,c(l,v,d))},a.getBestMask=function(l,f){const h=Object.keys(a.Patterns).length;let d=0,v=1/0;for(let m=0;m<h;m++){f(m),a.applyMask(m,l);const g=a.getPenaltyN1(l)+a.getPenaltyN2(l)+a.getPenaltyN3(l)+a.getPenaltyN4(l);a.applyMask(m,l),g<v&&(v=g,d=m)}return d}}),"../node_modules/qrcode/lib/core/mode.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/version-check.js"),p=r("../node_modules/qrcode/lib/core/regex.js");a.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},a.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},a.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},a.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},a.MIXED={bit:-1},a.getCharCountIndicator=function(h,d){if(!h.ccBits)throw new Error("Invalid mode: "+h);if(!c.isValid(d))throw new Error("Invalid version: "+d);return d>=1&&d<10?h.ccBits[0]:d<27?h.ccBits[1]:h.ccBits[2]},a.getBestModeForData=function(h){return p.testNumeric(h)?a.NUMERIC:p.testAlphanumeric(h)?a.ALPHANUMERIC:p.testKanji(h)?a.KANJI:a.BYTE},a.toString=function(h){if(h&&h.id)return h.id;throw new Error("Invalid mode")},a.isValid=function(h){return h&&h.bit&&h.ccBits};function l(f){if(typeof f!="string")throw new Error("Param is not a string");switch(f.toLowerCase()){case"numeric":return a.NUMERIC;case"alphanumeric":return a.ALPHANUMERIC;case"kanji":return a.KANJI;case"byte":return a.BYTE;default:throw new Error("Unknown mode: "+f)}}a.from=function(h,d){if(a.isValid(h))return h;try{return l(h)}catch{return d}}}),"../node_modules/qrcode/lib/core/numeric-data.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js");function p(l){this.mode=c.NUMERIC,this.data=l.toString()}p.getBitsLength=function(f){return 10*Math.floor(f/3)+(f%3?f%3*3+1:0)},p.prototype.getLength=function(){return this.data.length},p.prototype.getBitsLength=function(){return p.getBitsLength(this.data.length)},p.prototype.write=function(f){let h,d,v;for(h=0;h+3<=this.data.length;h+=3)d=this.data.substr(h,3),v=parseInt(d,10),f.put(v,10);const m=this.data.length-h;m>0&&(d=this.data.substr(h),v=parseInt(d,10),f.put(v,m*3+1))},u.exports=p}),"../node_modules/qrcode/lib/core/polynomial.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/galois-field.js");a.mul=function(l,f){const h=new Uint8Array(l.length+f.length-1);for(let d=0;d<l.length;d++)for(let v=0;v<f.length;v++)h[d+v]^=c.mul(l[d],f[v]);return h},a.mod=function(l,f){let h=new Uint8Array(l);for(;h.length-f.length>=0;){const d=h[0];for(let m=0;m<f.length;m++)h[m]^=c.mul(f[m],d);let v=0;for(;v<h.length&&h[v]===0;)v++;h=h.slice(v)}return h},a.generateECPolynomial=function(l){let f=new Uint8Array([1]);for(let h=0;h<l;h++)f=a.mul(f,new Uint8Array([1,c.exp(h)]));return f}}),"../node_modules/qrcode/lib/core/qrcode.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js"),p=r("../node_modules/qrcode/lib/core/error-correction-level.js"),l=r("../node_modules/qrcode/lib/core/bit-buffer.js"),f=r("../node_modules/qrcode/lib/core/bit-matrix.js"),h=r("../node_modules/qrcode/lib/core/alignment-pattern.js"),d=r("../node_modules/qrcode/lib/core/finder-pattern.js"),v=r("../node_modules/qrcode/lib/core/mask-pattern.js"),m=r("../node_modules/qrcode/lib/core/error-correction-code.js"),g=r("../node_modules/qrcode/lib/core/reed-solomon-encoder.js"),y=r("../node_modules/qrcode/lib/core/version.js"),_=r("../node_modules/qrcode/lib/core/format-info.js"),x=r("../node_modules/qrcode/lib/core/mode.js"),A=r("../node_modules/qrcode/lib/core/segments.js");function w(C,I){const B=C.size,k=d.getPositions(I);for(let X=0;X<k.length;X++){const oe=k[X][0],ae=k[X][1];for(let ee=-1;ee<=7;ee++)if(!(oe+ee<=-1||B<=oe+ee))for(let he=-1;he<=7;he++)ae+he<=-1||B<=ae+he||(ee>=0&&ee<=6&&(he===0||he===6)||he>=0&&he<=6&&(ee===0||ee===6)||ee>=2&&ee<=4&&he>=2&&he<=4?C.set(oe+ee,ae+he,!0,!0):C.set(oe+ee,ae+he,!1,!0))}}function S(C){const I=C.size;for(let B=8;B<I-8;B++){const k=B%2===0;C.set(B,6,k,!0),C.set(6,B,k,!0)}}function R(C,I){const B=h.getPositions(I);for(let k=0;k<B.length;k++){const X=B[k][0],oe=B[k][1];for(let ae=-2;ae<=2;ae++)for(let ee=-2;ee<=2;ee++)ae===-2||ae===2||ee===-2||ee===2||ae===0&&ee===0?C.set(X+ae,oe+ee,!0,!0):C.set(X+ae,oe+ee,!1,!0)}}function T(C,I){const B=C.size,k=y.getEncodedBits(I);let X,oe,ae;for(let ee=0;ee<18;ee++)X=Math.floor(ee/3),oe=ee%3+B-8-3,ae=(k>>ee&1)===1,C.set(X,oe,ae,!0),C.set(oe,X,ae,!0)}function b(C,I,B){const k=C.size,X=_.getEncodedBits(I,B);let oe,ae;for(oe=0;oe<15;oe++)ae=(X>>oe&1)===1,oe<6?C.set(oe,8,ae,!0):oe<8?C.set(oe+1,8,ae,!0):C.set(k-15+oe,8,ae,!0),oe<8?C.set(8,k-oe-1,ae,!0):oe<9?C.set(8,15-oe-1+1,ae,!0):C.set(8,15-oe-1,ae,!0);C.set(k-8,8,1,!0)}function M(C,I){const B=C.size;let k=-1,X=B-1,oe=7,ae=0;for(let ee=B-1;ee>0;ee-=2)for(ee===6&&ee--;;){for(let he=0;he<2;he++)if(!C.isReserved(X,ee-he)){let ne=!1;ae<I.length&&(ne=(I[ae]>>>oe&1)===1),C.set(X,ee-he,ne),oe--,oe===-1&&(ae++,oe=7)}if(X+=k,X<0||B<=X){X-=k,k=-k;break}}}function P(C,I,B){const k=new l;B.forEach(function(he){k.put(he.mode.bit,4),k.put(he.getLength(),x.getCharCountIndicator(he.mode,C)),he.write(k)});const X=c.getSymbolTotalCodewords(C),oe=m.getTotalCodewordsCount(C,I),ae=(X-oe)*8;for(k.getLengthInBits()+4<=ae&&k.put(0,4);k.getLengthInBits()%8!==0;)k.putBit(0);const ee=(ae-k.getLengthInBits())/8;for(let he=0;he<ee;he++)k.put(he%2?17:236,8);return U(k,C,I)}function U(C,I,B){const k=c.getSymbolTotalCodewords(I),X=m.getTotalCodewordsCount(I,B),oe=k-X,ae=m.getBlocksCount(I,B),ee=k%ae,he=ae-ee,ne=Math.floor(k/ae),ce=Math.floor(oe/ae),z=ce+1,j=ne-ce,se=new g(j);let ue=0;const _e=new Array(ae),F=new Array(ae);let N=0;const E=new Uint8Array(C.buffer);for(let te=0;te<ae;te++){const Q=te<he?ce:z;_e[te]=E.slice(ue,ue+Q),F[te]=se.encode(_e[te]),ue+=Q,N=Math.max(N,Q)}const q=new Uint8Array(k);let $=0,Y,Z;for(Y=0;Y<N;Y++)for(Z=0;Z<ae;Z++)Y<_e[Z].length&&(q[$++]=_e[Z][Y]);for(Y=0;Y<j;Y++)for(Z=0;Z<ae;Z++)q[$++]=F[Z][Y];return q}function O(C,I,B,k){let X;if(Array.isArray(C))X=A.fromArray(C);else if(typeof C=="string"){let ne=I;if(!ne){const ce=A.rawSplit(C);ne=y.getBestVersionForData(ce,B)}X=A.fromString(C,ne||40)}else throw new Error("Invalid data");const oe=y.getBestVersionForData(X,B);if(!oe)throw new Error("The amount of data is too big to be stored in a QR Code");if(!I)I=oe;else if(I<oe)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+oe+`.
`);const ae=P(I,B,X),ee=c.getSymbolSize(I),he=new f(ee);return w(he,I),S(he),R(he,I),b(he,B,0),I>=7&&T(he,I),M(he,ae),isNaN(k)&&(k=v.getBestMask(he,b.bind(null,he,B))),v.applyMask(k,he),b(he,B,k),{modules:he,version:I,errorCorrectionLevel:B,maskPattern:k,segments:X}}a.create=function(I,B){if(typeof I>"u"||I==="")throw new Error("No input text");let k=p.M,X,oe;return typeof B<"u"&&(k=p.from(B.errorCorrectionLevel,p.M),X=y.from(B.version),oe=v.from(B.maskPattern),B.toSJISFunc&&c.setToSJISFunction(B.toSJISFunc)),O(I,X,k,oe)}}),"../node_modules/qrcode/lib/core/reed-solomon-encoder.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/polynomial.js");function p(l){this.genPoly=void 0,this.degree=l,this.degree&&this.initialize(this.degree)}p.prototype.initialize=function(f){this.degree=f,this.genPoly=c.generateECPolynomial(this.degree)},p.prototype.encode=function(f){if(!this.genPoly)throw new Error("Encoder not initialized");const h=new Uint8Array(f.length+this.degree);h.set(f);const d=c.mod(h,this.genPoly),v=this.degree-d.length;if(v>0){const m=new Uint8Array(this.degree);return m.set(d,v),m}return d},u.exports=p}),"../node_modules/qrcode/lib/core/regex.js":((u,a)=>{const r="[0-9]+",c="[A-Z $%*+\\-./:]+";let p="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";p=p.replace(/u/g,"\\u");const l="(?:(?![A-Z0-9 $%*+\\-./:]|"+p+`)(?:.|[\r
]))+`;a.KANJI=new RegExp(p,"g"),a.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),a.BYTE=new RegExp(l,"g"),a.NUMERIC=new RegExp(r,"g"),a.ALPHANUMERIC=new RegExp(c,"g");const f=new RegExp("^"+p+"$"),h=new RegExp("^"+r+"$"),d=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");a.testKanji=function(m){return f.test(m)},a.testNumeric=function(m){return h.test(m)},a.testAlphanumeric=function(m){return d.test(m)}}),"../node_modules/qrcode/lib/core/segments.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js"),p=r("../node_modules/qrcode/lib/core/numeric-data.js"),l=r("../node_modules/qrcode/lib/core/alphanumeric-data.js"),f=r("../node_modules/qrcode/lib/core/byte-data.js"),h=r("../node_modules/qrcode/lib/core/kanji-data.js"),d=r("../node_modules/qrcode/lib/core/regex.js"),v=r("../node_modules/qrcode/lib/core/utils.js"),m=r("../node_modules/dijkstrajs/dijkstra.js");function g(T){return unescape(encodeURIComponent(T)).length}function y(T,b,M){const P=[];let U;for(;(U=T.exec(M))!==null;)P.push({data:U[0],index:U.index,mode:b,length:U[0].length});return P}function _(T){const b=y(d.NUMERIC,c.NUMERIC,T),M=y(d.ALPHANUMERIC,c.ALPHANUMERIC,T);let P,U;return v.isKanjiModeEnabled()?(P=y(d.BYTE,c.BYTE,T),U=y(d.KANJI,c.KANJI,T)):(P=y(d.BYTE_KANJI,c.BYTE,T),U=[]),b.concat(M,P,U).sort(function(C,I){return C.index-I.index}).map(function(C){return{data:C.data,mode:C.mode,length:C.length}})}function x(T,b){switch(b){case c.NUMERIC:return p.getBitsLength(T);case c.ALPHANUMERIC:return l.getBitsLength(T);case c.KANJI:return h.getBitsLength(T);case c.BYTE:return f.getBitsLength(T)}}function A(T){return T.reduce(function(b,M){const P=b.length-1>=0?b[b.length-1]:null;return P&&P.mode===M.mode?(b[b.length-1].data+=M.data,b):(b.push(M),b)},[])}function w(T){const b=[];for(let M=0;M<T.length;M++){const P=T[M];switch(P.mode){case c.NUMERIC:b.push([P,{data:P.data,mode:c.ALPHANUMERIC,length:P.length},{data:P.data,mode:c.BYTE,length:P.length}]);break;case c.ALPHANUMERIC:b.push([P,{data:P.data,mode:c.BYTE,length:P.length}]);break;case c.KANJI:b.push([P,{data:P.data,mode:c.BYTE,length:g(P.data)}]);break;case c.BYTE:b.push([{data:P.data,mode:c.BYTE,length:g(P.data)}])}}return b}function S(T,b){const M={},P={start:{}};let U=["start"];for(let O=0;O<T.length;O++){const C=T[O],I=[];for(let B=0;B<C.length;B++){const k=C[B],X=""+O+B;I.push(X),M[X]={node:k,lastCount:0},P[X]={};for(let oe=0;oe<U.length;oe++){const ae=U[oe];M[ae]&&M[ae].node.mode===k.mode?(P[ae][X]=x(M[ae].lastCount+k.length,k.mode)-x(M[ae].lastCount,k.mode),M[ae].lastCount+=k.length):(M[ae]&&(M[ae].lastCount=k.length),P[ae][X]=x(k.length,k.mode)+4+c.getCharCountIndicator(k.mode,b))}}U=I}for(let O=0;O<U.length;O++)P[U[O]].end=0;return{map:P,table:M}}function R(T,b){let M;const P=c.getBestModeForData(T);if(M=c.from(b,P),M!==c.BYTE&&M.bit<P.bit)throw new Error('"'+T+'" cannot be encoded with mode '+c.toString(M)+`.
 Suggested mode is: `+c.toString(P));switch(M===c.KANJI&&!v.isKanjiModeEnabled()&&(M=c.BYTE),M){case c.NUMERIC:return new p(T);case c.ALPHANUMERIC:return new l(T);case c.KANJI:return new h(T);case c.BYTE:return new f(T)}}a.fromArray=function(b){return b.reduce(function(M,P){return typeof P=="string"?M.push(R(P,null)):P.data&&M.push(R(P.data,P.mode)),M},[])},a.fromString=function(b,M){const P=_(b,v.isKanjiModeEnabled()),U=w(P),O=S(U,M),C=m.find_path(O.map,"start","end"),I=[];for(let B=1;B<C.length-1;B++)I.push(O.table[C[B]].node);return a.fromArray(A(I))},a.rawSplit=function(b){return a.fromArray(_(b,v.isKanjiModeEnabled()))}}),"../node_modules/qrcode/lib/core/utils.js":((u,a)=>{let r;const c=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];a.getSymbolSize=function(l){if(!l)throw new Error('"version" cannot be null or undefined');if(l<1||l>40)throw new Error('"version" should be in range from 1 to 40');return l*4+17},a.getSymbolTotalCodewords=function(l){return c[l]},a.getBCHDigit=function(p){let l=0;for(;p!==0;)l++,p>>>=1;return l},a.setToSJISFunction=function(l){if(typeof l!="function")throw new Error('"toSJISFunc" is not a valid function.');r=l},a.isKanjiModeEnabled=function(){return typeof r<"u"},a.toSJIS=function(l){return r(l)}}),"../node_modules/qrcode/lib/core/version-check.js":((u,a)=>{a.isValid=function(c){return!isNaN(c)&&c>=1&&c<=40}}),"../node_modules/qrcode/lib/core/version.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js"),p=r("../node_modules/qrcode/lib/core/error-correction-code.js"),l=r("../node_modules/qrcode/lib/core/error-correction-level.js"),f=r("../node_modules/qrcode/lib/core/mode.js"),h=r("../node_modules/qrcode/lib/core/version-check.js"),d=7973,v=c.getBCHDigit(d);function m(x,A,w){for(let S=1;S<=40;S++)if(A<=a.getCapacity(S,w,x))return S}function g(x,A){return f.getCharCountIndicator(x,A)+4}function y(x,A){let w=0;return x.forEach(function(S){const R=g(S.mode,A);w+=R+S.getBitsLength()}),w}function _(x,A){for(let w=1;w<=40;w++)if(y(x,w)<=a.getCapacity(w,A,f.MIXED))return w}a.from=function(A,w){return h.isValid(A)?parseInt(A,10):w},a.getCapacity=function(A,w,S){if(!h.isValid(A))throw new Error("Invalid QR Code version");typeof S>"u"&&(S=f.BYTE);const R=c.getSymbolTotalCodewords(A),T=p.getTotalCodewordsCount(A,w),b=(R-T)*8;if(S===f.MIXED)return b;const M=b-g(S,A);switch(S){case f.NUMERIC:return Math.floor(M/10*3);case f.ALPHANUMERIC:return Math.floor(M/11*2);case f.KANJI:return Math.floor(M/13);case f.BYTE:default:return Math.floor(M/8)}},a.getBestVersionForData=function(A,w){let S;const R=l.from(w,l.M);if(Array.isArray(A)){if(A.length>1)return _(A,R);if(A.length===0)return 1;S=A[0]}else S=A;return m(S.mode,S.getLength(),R)},a.getEncodedBits=function(A){if(!h.isValid(A)||A<7)throw new Error("Invalid QR Code version");let w=A<<12;for(;c.getBCHDigit(w)-v>=0;)w^=d<<c.getBCHDigit(w)-v;return A<<12|w}}),"../node_modules/qrcode/lib/renderer/canvas.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/renderer/utils.js");function p(f,h,d){f.clearRect(0,0,h.width,h.height),h.style||(h.style={}),h.height=d,h.width=d,h.style.height=d+"px",h.style.width=d+"px"}function l(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}a.render=function(h,d,v){let m=v,g=d;typeof m>"u"&&(!d||!d.getContext)&&(m=d,d=void 0),d||(g=l()),m=c.getOptions(m);const y=c.getImageWidth(h.modules.size,m),_=g.getContext("2d"),x=_.createImageData(y,y);return c.qrToImageData(x.data,h,m),p(_,g,y),_.putImageData(x,0,0),g},a.renderToDataURL=function(h,d,v){let m=v;typeof m>"u"&&(!d||!d.getContext)&&(m=d,d=void 0),m||(m={});const g=a.render(h,d,m),y=m.type||"image/png",_=m.rendererOpts||{};return g.toDataURL(y,_.quality)}}),"../node_modules/qrcode/lib/renderer/svg-tag.js":((u,a,r)=>{const c=r("../node_modules/qrcode/lib/renderer/utils.js");function p(h,d){const v=h.a/255,m=d+'="'+h.hex+'"';return v<1?m+" "+d+'-opacity="'+v.toFixed(2).slice(1)+'"':m}function l(h,d,v){let m=h+d;return typeof v<"u"&&(m+=" "+v),m}function f(h,d,v){let m="",g=0,y=!1,_=0;for(let x=0;x<h.length;x++){const A=Math.floor(x%d),w=Math.floor(x/d);!A&&!y&&(y=!0),h[x]?(_++,x>0&&A>0&&h[x-1]||(m+=y?l("M",A+v,.5+w+v):l("m",g,0),g=0,y=!1),A+1<d&&h[x+1]||(m+=l("h",_),_=0)):g++}return m}a.render=function(d,v,m){const g=c.getOptions(v),y=d.modules.size,_=d.modules.data,x=y+g.margin*2,A=g.color.light.a?"<path "+p(g.color.light,"fill")+' d="M0 0h'+x+"v"+x+'H0z"/>':"",w="<path "+p(g.color.dark,"stroke")+' d="'+f(_,y,g.margin)+'"/>',S='viewBox="0 0 '+x+" "+x+'"',T='<svg xmlns="http://www.w3.org/2000/svg" '+(g.width?'width="'+g.width+'" height="'+g.width+'" ':"")+S+' shape-rendering="crispEdges">'+A+w+`</svg>
`;return typeof m=="function"&&m(null,T),T}}),"../node_modules/qrcode/lib/renderer/utils.js":((u,a)=>{function r(c){if(typeof c=="number"&&(c=c.toString()),typeof c!="string")throw new Error("Color should be defined as hex string");let p=c.slice().replace("#","").split("");if(p.length<3||p.length===5||p.length>8)throw new Error("Invalid hex color: "+c);(p.length===3||p.length===4)&&(p=Array.prototype.concat.apply([],p.map(function(f){return[f,f]}))),p.length===6&&p.push("F","F");const l=parseInt(p.join(""),16);return{r:l>>24&255,g:l>>16&255,b:l>>8&255,a:l&255,hex:"#"+p.slice(0,6).join("")}}a.getOptions=function(p){p||(p={}),p.color||(p.color={});const l=typeof p.margin>"u"||p.margin===null||p.margin<0?4:p.margin,f=p.width&&p.width>=21?p.width:void 0,h=p.scale||4;return{width:f,scale:f?4:h,margin:l,color:{dark:r(p.color.dark||"#000000ff"),light:r(p.color.light||"#ffffffff")},type:p.type,rendererOpts:p.rendererOpts||{}}},a.getScale=function(p,l){return l.width&&l.width>=p+l.margin*2?l.width/(p+l.margin*2):l.scale},a.getImageWidth=function(p,l){const f=a.getScale(p,l);return Math.floor((p+l.margin*2)*f)},a.qrToImageData=function(p,l,f){const h=l.modules.size,d=l.modules.data,v=a.getScale(h,f),m=Math.floor((h+f.margin*2)*v),g=f.margin*v,y=[f.color.light,f.color.dark];for(let _=0;_<m;_++)for(let x=0;x<m;x++){let A=(_*m+x)*4,w=f.color.light;if(_>=g&&x>=g&&_<m-g&&x<m-g){const S=Math.floor((_-g)/v),R=Math.floor((x-g)/v);w=y[d[S*h+R]?1:0]}p[A++]=w.r,p[A++]=w.g,p[A++]=w.b,p[A]=w.a}}}),"../node_modules/query-string/index.js":((u,a,r)=>{const c=r("../node_modules/strict-uri-encode/index.js"),p=r("../node_modules/decode-uri-component/index.js"),l=r("../node_modules/split-on-first/index.js"),f=r("../node_modules/filter-obj/index.js"),h=T=>T==null;function d(T){switch(T.arrayFormat){case"index":return b=>(M,P)=>{const U=M.length;return P===void 0||T.skipNull&&P===null||T.skipEmptyString&&P===""?M:P===null?[...M,[g(b,T),"[",U,"]"].join("")]:[...M,[g(b,T),"[",g(U,T),"]=",g(P,T)].join("")]};case"bracket":return b=>(M,P)=>P===void 0||T.skipNull&&P===null||T.skipEmptyString&&P===""?M:P===null?[...M,[g(b,T),"[]"].join("")]:[...M,[g(b,T),"[]=",g(P,T)].join("")];case"comma":case"separator":return b=>(M,P)=>P==null||P.length===0?M:M.length===0?[[g(b,T),"=",g(P,T)].join("")]:[[M,g(P,T)].join(T.arrayFormatSeparator)];default:return b=>(M,P)=>P===void 0||T.skipNull&&P===null||T.skipEmptyString&&P===""?M:P===null?[...M,g(b,T)]:[...M,[g(b,T),"=",g(P,T)].join("")]}}function v(T){let b;switch(T.arrayFormat){case"index":return(M,P,U)=>{if(b=/\[(\d*)\]$/.exec(M),M=M.replace(/\[\d*\]$/,""),!b){U[M]=P;return}U[M]===void 0&&(U[M]={}),U[M][b[1]]=P};case"bracket":return(M,P,U)=>{if(b=/(\[\])$/.exec(M),M=M.replace(/\[\]$/,""),!b){U[M]=P;return}if(U[M]===void 0){U[M]=[P];return}U[M]=[].concat(U[M],P)};case"comma":case"separator":return(M,P,U)=>{const O=typeof P=="string"&&P.includes(T.arrayFormatSeparator),C=typeof P=="string"&&!O&&y(P,T).includes(T.arrayFormatSeparator);P=C?y(P,T):P;const I=O||C?P.split(T.arrayFormatSeparator).map(B=>y(B,T)):P===null?P:y(P,T);U[M]=I};default:return(M,P,U)=>{if(U[M]===void 0){U[M]=P;return}U[M]=[].concat(U[M],P)}}}function m(T){if(typeof T!="string"||T.length!==1)throw new TypeError("arrayFormatSeparator must be single character string")}function g(T,b){return b.encode?b.strict?c(T):encodeURIComponent(T):T}function y(T,b){return b.decode?p(T):T}function _(T){return Array.isArray(T)?T.sort():typeof T=="object"?_(Object.keys(T)).sort((b,M)=>Number(b)-Number(M)).map(b=>T[b]):T}function x(T){const b=T.indexOf("#");return b!==-1&&(T=T.slice(0,b)),T}function A(T){let b="";const M=T.indexOf("#");return M!==-1&&(b=T.slice(M)),b}function w(T){T=x(T);const b=T.indexOf("?");return b===-1?"":T.slice(b+1)}function S(T,b){return b.parseNumbers&&!Number.isNaN(Number(T))&&typeof T=="string"&&T.trim()!==""?T=Number(T):b.parseBooleans&&T!==null&&(T.toLowerCase()==="true"||T.toLowerCase()==="false")&&(T=T.toLowerCase()==="true"),T}function R(T,b){b=Object.assign({decode:!0,sort:!0,arrayFormat:"none",arrayFormatSeparator:",",parseNumbers:!1,parseBooleans:!1},b),m(b.arrayFormatSeparator);const M=v(b),P=Object.create(null);if(typeof T!="string"||(T=T.trim().replace(/^[?#&]/,""),!T))return P;for(const U of T.split("&")){if(U==="")continue;let[O,C]=l(b.decode?U.replace(/\+/g," "):U,"=");C=C===void 0?null:["comma","separator"].includes(b.arrayFormat)?C:y(C,b),M(y(O,b),C,P)}for(const U of Object.keys(P)){const O=P[U];if(typeof O=="object"&&O!==null)for(const C of Object.keys(O))O[C]=S(O[C],b);else P[U]=S(O,b)}return b.sort===!1?P:(b.sort===!0?Object.keys(P).sort():Object.keys(P).sort(b.sort)).reduce((U,O)=>{const C=P[O];return C&&typeof C=="object"&&!Array.isArray(C)?U[O]=_(C):U[O]=C,U},Object.create(null))}a.extract=w,a.parse=R,a.stringify=(T,b)=>{if(!T)return"";b=Object.assign({encode:!0,strict:!0,arrayFormat:"none",arrayFormatSeparator:","},b),m(b.arrayFormatSeparator);const M=C=>b.skipNull&&h(T[C])||b.skipEmptyString&&T[C]==="",P=d(b),U={};for(const C of Object.keys(T))M(C)||(U[C]=T[C]);const O=Object.keys(U);return b.sort!==!1&&O.sort(b.sort),O.map(C=>{const I=T[C];return I===void 0?"":I===null?g(C,b):Array.isArray(I)?I.reduce(P(C),[]).join("&"):g(C,b)+"="+g(I,b)}).filter(C=>C.length>0).join("&")},a.parseUrl=(T,b)=>{b=Object.assign({decode:!0},b);const[M,P]=l(T,"#");return Object.assign({url:M.split("?")[0]||"",query:R(w(T),b)},b&&b.parseFragmentIdentifier&&P?{fragmentIdentifier:y(P,b)}:{})},a.stringifyUrl=(T,b)=>{b=Object.assign({encode:!0,strict:!0},b);const M=x(T.url).split("?")[0]||"",P=a.extract(T.url),U=a.parse(P,{sort:!1}),O=Object.assign(U,T.query);let C=a.stringify(O,b);C&&(C=`?${C}`);let I=A(T.url);return T.fragmentIdentifier&&(I=`#${g(T.fragmentIdentifier,b)}`),`${M}${C}${I}`},a.pick=(T,b,M)=>{M=Object.assign({parseFragmentIdentifier:!0},M);const{url:P,query:U,fragmentIdentifier:O}=a.parseUrl(T,M);return a.stringifyUrl({url:P,query:f(U,b),fragmentIdentifier:O},M)},a.exclude=(T,b,M)=>{const P=Array.isArray(b)?U=>!b.includes(U):(U,O)=>!b(U,O);return a.pick(T,P,M)}}),"../node_modules/split-on-first/index.js":(u=>{u.exports=(a,r)=>{if(!(typeof a=="string"&&typeof r=="string"))throw new TypeError("Expected the arguments to be of type `string`");if(r==="")return[a];const c=a.indexOf(r);return c===-1?[a]:[a.slice(0,c),a.slice(c+r.length)]}}),"../node_modules/strict-uri-encode/index.js":(u=>{u.exports=a=>encodeURIComponent(a).replace(/[!'()*]/g,r=>`%${r.charCodeAt(0).toString(16).toUpperCase()}`)}),"./src/debugging.ts":((u,a,r)=>{r.r(a),r.d(a,{DEV:()=>p});var c=r("../node_modules/loglevel/lib/loglevel.js");const p=!0;c.enableAll()}),"./src/defaultinput.ts":((u,a,r)=>{r.r(a),r.d(a,{DefaultInput:()=>f,DefaultInputReader:()=>h});var c=r("./src/types.ts"),p=r("./src/utils.ts"),l=r("./src/vec2.ts");class f extends c.NetplayInput{constructor(){super(...arguments),this.keysPressed={},this.keysHeld={},this.keysReleased={},this.touches=[]}arrowKeys(){return new l.Vec2((this.keysHeld.ArrowLeft?-1:0)+(this.keysHeld.ArrowRight?1:0),(this.keysHeld.ArrowDown?-1:0)+(this.keysHeld.ArrowUp?1:0))}wasd(){return new l.Vec2((this.keysHeld.a?-1:0)+(this.keysHeld.d?1:0),(this.keysHeld.s?-1:0)+(this.keysHeld.w?1:0))}}class h{getCanvasScale(){const v=this.canvas.getBoundingClientRect();return{x:this.canvas.width/v.width,y:this.canvas.height/v.height}}projectClientPosition(v,m){const g=this.canvas.getBoundingClientRect(),y=this.getCanvasScale();return{x:(v-g.left)*y.x,y:(m-g.top)*y.y}}constructor(v=document.body,m,g,y){this.keysPressed={},this.keysHeld={},this.keysReleased={},this.mousePosition=null,this.mouseDelta=null,this.touches=[],this.canvas=m,this.touchControls=y,v.addEventListener("keydown",_=>{this.keysHeld[_.key]=!0,this.keysPressed[_.key]=!0},!1),v.addEventListener("keyup",_=>{this.keysHeld[_.key]=!1,this.keysReleased[_.key]=!0},!1),m.addEventListener("mouseenter",_=>this.updateMousePosition(_),!1),m.addEventListener("mousemove",_=>this.updateMousePosition(_),!1),m.addEventListener("mouseleave",_=>{this.mousePosition=null},!1),m.addEventListener("touchstart",_=>this.updateTouches(_),!1),m.addEventListener("touchmove",_=>this.updateTouches(_),!1),m.addEventListener("touchend",_=>this.updateTouches(_),!1),m.addEventListener("mousedown",()=>{g&&m.requestPointerLock()})}updateMousePosition(v){if(document.pointerLockElement===this.canvas)if(!this.mousePosition)this.mousePosition=this.projectClientPosition(v.clientX,v.clientY);else{const m=this.getCanvasScale();this.mousePosition.x+=v.movementX*m.x,this.mousePosition.y+=v.movementY*m.y}else this.mousePosition=this.projectClientPosition(v.clientX,v.clientY)}updateTouches(v){this.touches.length=v.targetTouches.length;for(let m=0;m<v.targetTouches.length;++m)this.touches[m]=this.projectClientPosition(v.targetTouches[m].clientX,v.targetTouches[m].clientY)}getInput(){let v=new f;for(let m in this.keysPressed)this.keysPressed[m]&&(v.keysPressed[m]=!0,v.keysHeld[m]=!0);for(let m in this.keysHeld)this.keysHeld[m]&&(v.keysHeld[m]=!0);for(let m in this.keysReleased)this.keysReleased[m]&&(v.keysReleased[m]=!0);this.mousePosition&&(v.mousePosition=p.clone(this.mousePosition)),v.touches=p.clone(this.touches);for(let[m,g]of Object.entries(this.touchControls))v.touchControls=v.touchControls||{},v.touchControls[m]=p.clone(g.getValue());return this.keysPressed={},this.keysReleased={},v}}}),"./src/ewmasd.ts":((u,a,r)=>{r.r(a),r.d(a,{default:()=>c});class c{constructor(l){this.discount=l,this.est_average=0,this.est_variance=0,this.initialized=!1}update(l){if(!this.initialized)this.est_average=l,this.initialized=!0;else{let f=l-this.est_average;this.est_variance=(1-this.discount)*(this.est_variance+this.discount*f*f),this.est_average=this.discount*l+(1-this.discount)*this.est_average}}average(){return this.est_average}variance(){return this.est_variance}stddev(){return Math.sqrt(this.est_variance)}}}),"./src/game.ts":((u,a,r)=>{r.r(a),r.d(a,{Game:()=>p});var c=r("./src/types.ts");class p extends c.NetplayState{}}),"./src/matchmaking/client.ts":((u,a,r)=>{r.r(a),r.d(a,{DEFAULT_SERVER_URL:()=>h,MatchmakingClient:()=>v});var c=r("../node_modules/loglevel/lib/loglevel.js"),p=r.n(c),l=r("../netplayjs-common/typedevent.ts"),f=r("./src/matchmaking/peerconnection.ts");const h="https://netplayjs.varunramesh.net";function d(m){const g=new URL(m);if(g.protocol==="http:")return`ws://${g.hostname}/`;if(g.protocol==="https:")return`wss://${g.hostname}/`;throw new Error(`Unknown protocol: ${g.protocol}`)}class v{constructor(g=h){this.connections=new Map,this.onHostMatch=new l.TypedEvent,this.onJoinMatch=new l.TypedEvent,this.onConnection=new l.TypedEvent,this.onRegistered=new l.TypedEvent,this.serverURL=g,this.ws=new WebSocket(d(this.serverURL)),this.ws.onmessage=y=>{p().debug(`Server -> Client: ${y.data}`),this.onServerMessage(JSON.parse(y.data))}}send(g){const y=JSON.stringify(g);p().debug(`Client -> Server: ${y}`),this.ws.send(y)}onServerMessage(g){if(g.kind==="registration-success")this.clientID=g.clientID,this.iceServers=g.iceServers,this.onRegistered.emit(this.clientID);else if(g.kind==="peer-message"){if(!this.connections.has(g.sourceID)){const y=new f.PeerConnection(this,g.sourceID,!1);this.connections.set(g.sourceID,y),this.onConnection.emit(y)}this.connections.get(g.sourceID).onSignalingMessage(g.type,g.payload)}else g.kind==="host-match"?this.onHostMatch.emit({clientIDs:g.clientIDs}):g.kind==="join-match"&&this.onJoinMatch.emit({hostID:g.hostID})}connectPeer(g){const y=new f.PeerConnection(this,g,!0);return this.connections.set(g,y),this.onConnection.emit(y),y}sendMatchRequest(g,y,_){this.send({kind:"match-request",gameID:g,minPlayers:y,maxPlayers:_})}}}),"./src/matchmaking/peerconnection.ts":((u,a,r)=>{r.r(a),r.d(a,{PeerConnection:()=>m});var c=r("../node_modules/eventemitter3/index.mjs"),p=r("../node_modules/loglevel/lib/loglevel.js"),l=r.n(p),f=r("./node_modules/msgpack-lite/lib/browser.js"),h=r("./src/matchmaking/stats.ts"),d=r("../netplayjs-common/typedevent.ts"),v=function(g,y,_,x){function A(w){return w instanceof _?w:new _(function(S){S(w)})}return new(_||(_=Promise))(function(w,S){function R(M){try{b(x.next(M))}catch(P){S(P)}}function T(M){try{b(x.throw(M))}catch(P){S(P)}}function b(M){M.done?w(M.value):A(M.value).then(R,T)}b((x=x.apply(g,y||[])).next())})};class m extends c.default{constructor(y,_,x){super(),this.sendStats=new h.ConnectionStats,this.receiveStats=new h.ConnectionStats,this.onClose=new d.TypedEvent,this.closed=!1,this.client=y,this.peerID=_,this.peerConnection=new RTCPeerConnection({iceServers:y.iceServers}),window.addEventListener("beforeunload",A=>{var w;this.peerConnection.close(),(w=this.dataChannel)===null||w===void 0||w.close()}),this.peerConnection.onicecandidate=A=>{A.candidate&&this.client.send({kind:"send-message",type:"candidate",destinationID:_,payload:A.candidate})},this.peerConnection.onconnectionstatechange=A=>{l().debug(`ConnectionStateChange: ${this.peerConnection.connectionState}`),this.peerConnection.connectionState==="disconnected"&&this.close()},x?(this.peerConnection.onnegotiationneeded=()=>v(this,void 0,void 0,function*(){const A=yield this.peerConnection.createOffer();this.client.send({kind:"send-message",type:"offer",destinationID:_,payload:A}),yield this.peerConnection.setLocalDescription(A)}),this.setDataChannel(this.peerConnection.createDataChannel("data",{ordered:!0}))):this.peerConnection.ondatachannel=A=>{this.setDataChannel(A.channel)}}close(){var y;closed||(this.closed=!0,this.peerConnection.close(),(y=this.dataChannel)===null||y===void 0||y.close(),this.onClose.emit())}setDataChannel(y){this.dataChannel=y,this.dataChannel.binaryType="arraybuffer",this.dataChannel.onopen=_=>{this.emit("open")},this.dataChannel.onmessage=_=>{this.receiveStats.onMessage(_.data.byteLength),this.emit("data",f.decode(new Uint8Array(_.data)))},this.dataChannel.onclose=_=>{l().debug("Data channel closed..."),this.close()}}onSignalingMessage(y,_){return v(this,void 0,void 0,function*(){if(l().debug(`onSignalingMessage: ${y}, ${JSON.stringify(_)}`),y==="offer"){yield this.peerConnection.setRemoteDescription(_),l().debug("Generating answer...");const x=yield this.peerConnection.createAnswer();yield this.peerConnection.setLocalDescription(x),this.client.send({kind:"send-message",type:"answer",destinationID:this.peerID,payload:x})}else y==="answer"?yield this.peerConnection.setRemoteDescription(_):y==="candidate"&&(yield this.peerConnection.addIceCandidate(_))})}send(y){var _;if(((_=this.dataChannel)===null||_===void 0?void 0:_.readyState)!=="open")return;let x=f.encode(y);this.sendStats.onMessage(x.byteLength),this.dataChannel.send(x)}}}),"./src/matchmaking/stats.ts":((u,a,r)=>{r.r(a),r.d(a,{ConnectionStats:()=>c});class c{constructor(l=5e3){this.window=[],this.windowDuration=l}updateWindow(){const l=performance.now()-this.windowDuration;for(;this.window.length>0&&this.window[0].timestamp<l;)this.window.shift()}onMessage(l){this.window.push({timestamp:performance.now(),bytes:l}),this.updateWindow()}getPacketsPerSecond(){return this.updateWindow(),1e3*this.window.length/this.windowDuration}getAveragePacketSize(){return this.updateWindow(),this.window.reduce((f,h)=>f+h.bytes,0)/this.window.length}getBytesPerSecond(){return this.updateWindow(),1e3*this.window.reduce((f,h)=>f+h.bytes,0)/this.windowDuration}formatStats(){return`${this.getPacketsPerSecond().toFixed(2)} msgs/sec, ${this.getAveragePacketSize().toFixed(2)} bytes/msg, ${this.getBytesPerSecond()} bytes/sec`}}}),"./src/netcode/lockstep.ts":((u,a,r)=>{r.r(a),r.d(a,{LockstepNetcode:()=>f});var c=r("./src/debugging.ts"),p=r("../node_modules/chai/index.mjs"),l=r("./src/utils.ts");class f{constructor(d,v,m,g,y,_,x,A){this.frame=0,this.inputs=new Map,this.missedFrames=0,this.stateSyncsReceived=0,this.stateSyncsSent=0,this.isHost=d,this.state=v,this.players=m,this.timestep=g,this.pollInput=_,this.broadcastInput=x,this.stateSyncPeriod=y;for(let w of this.players)this.inputs.set(w,[]);if(this.isHost&&this.stateSyncPeriod>0)if(A)this.broadcastState=A;else throw new Error("Expected a broadcastState argument")}getLocalPlayer(){return this.players.filter(d=>d.isLocalPlayer())[0]}checkAllInputsReady(){for(let d of this.players)if((0,l.get)(this.inputs,d).length===0)return!1;return!0}tryAdvanceState(){if(!this.checkAllInputsReady()){this.missedFrames++;return}let d=new Map;for(let v of this.players){let m=(0,l.get)(this.inputs,v),g=(0,l.shift)(m);c.DEV&&p.assert.equal(g.frame,this.frame),d.set(v,g.input)}this.state.tick(d),this.frame++,this.tryStateSync(),this.processLocalInput()}start(){this.tryStateSync(),this.processLocalInput(),setInterval(()=>{this.tryAdvanceState()},this.timestep)}onStateSync(d,v){c.DEV&&p.assert.equal(d,this.frame,"Unexpected state sync frame."),this.state.deserialize(v),this.stateSyncsReceived++}tryStateSync(){this.isHost&&this.stateSyncPeriod>0&&this.frame%this.stateSyncPeriod==0&&(this.broadcastState(this.frame,this.state.serialize()),this.stateSyncsSent++)}processLocalInput(){let d=this.getLocalPlayer(),v=this.pollInput();c.DEV&&p.assert.isEmpty(this.inputs.get(d),"Local player already has input stored."),(0,l.get)(this.inputs,d).push({frame:this.frame,input:this.pollInput()}),this.broadcastInput(this.frame,v)}onRemoteInput(d,v,m){c.DEV&&p.assert.isTrue(v.isRemotePlayer(),"'player' must be remote.");const g=(0,l.get)(this.inputs,v),y=g.length===0?this.frame:g[g.length-1].frame+1;c.DEV&&p.assert.equal(d,y,"Unexpected Frame"),g.push({frame:d,input:m})}}}),"./src/netcode/rollback.ts":((u,a,r)=>{r.r(a),r.d(a,{RollbackNetcode:()=>d});var c=r("./src/utils.ts"),p=r("../node_modules/loglevel/lib/loglevel.js"),l=r("./src/debugging.ts"),f=r("../node_modules/chai/index.mjs");class h{constructor(m,g,y){this.frame=m,this.state=g,this.inputs=y}isPlayerInputPredicted(m){return(0,c.get)(this.inputs,m).isPrediction}anyInputPredicted(){for(const[m,{isPrediction:g}]of this.inputs.entries())if(g)return!0;return!1}allInputsSynced(){return!this.anyInputPredicted()}}class d{onStateSync(m,g){l.DEV&&f.assert.isFalse(this.isHost,"Only clients recieve state syncs.");let y=0;for(;this.history.length>1&&(l.DEV&&f.assert.isTrue(this.history[0].allInputsSynced()),this.history[0].frame<m);)(0,c.shift)(this.history),y++;l.DEV&&p.debug(`Cleaned up ${y} states.`),l.DEV&&f.assert.equal(this.history[0].frame,m),this.history[0].state=g,this.state.deserialize(g);for(let _=1;_<this.history.length;++_){let x=this.history[_];this.state.tick(this.getStateInputs(x.inputs)),x.state=(0,c.clone)(this.state.serialize())}l.DEV&&p.debug(`Resimulated ${this.history.length-1} states after state sync.`)}onRemoteInput(m,g,y){l.DEV&&f.assert.isTrue(g.isRemotePlayer(),"'player' must be a remote player."),l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty.");let _=(0,c.get)(this.highestFrameReceived,g)+1;if(l.DEV&&f.assert.equal(_,m),this.highestFrameReceived.set(g,_),m>this.history[this.history.length-1].frame){(0,c.get)(this.future,g).push({frame:m,input:y});return}let x=null;for(let w=0;w<this.history.length;++w)if(this.history[w].isPlayerInputPredicted(g)){x=w;break}l.DEV&&f.assert.exists(x),l.DEV&&f.assert.equal(this.history[x].frame,m);let A=this.history[x-1];this.state.deserialize(A.state);for(let w=x;w<this.history.length;++w){let S=this.history[w],R=(0,c.get)(S.inputs,g);if(l.DEV&&f.assert.isTrue(R.isPrediction),w===x)l.DEV&&f.assert.equal(S.frame,m),R.isPrediction=!1,R.input=y;else{let T=this.history[w-1],b=(0,c.get)(T.inputs,g);R.input=b.input.predictNext()}this.state.tick(this.getStateInputs(S.inputs)),S.state=(0,c.clone)(this.state.serialize())}if(l.DEV&&p.debug(`Resimulated ${this.history.length-x} states after rollback.`),this.isHost){let w=0;for(;this.history.length>=2;){let S=this.history[0],R=this.history[1];if(l.DEV&&f.assert.isTrue(S.allInputsSynced()),R.allInputsSynced()){let T=(0,c.shift)(this.history);w++,this.broadcastState(T.frame,T.state)}else break}l.DEV&&p.debug(`Cleaned up ${w} states.`)}}constructor(m,g,y,_,x,A,w,S,R,T){if(this.isHost=m,this.state=g,this.players=y,this.maxPredictedFrames=x,this.broadcastInput=R,this.pingMeasure=A,this.timestep=w,this.pollInput=S,m)if(T)this.broadcastState=T;else throw new Error("Expected a broadcast state function.");let b=new Map;for(const[M,P]of _.entries())b.set(M,{input:P,isPrediction:!1});this.history=[new h(0,(0,c.clone)(this.state.serialize()),b)],this.future=new Map,this.highestFrameReceived=new Map;for(let M of this.players)this.future.set(M,[]),this.highestFrameReceived.set(M,0)}currentFrame(){return l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.history[this.history.length-1].frame}largestFutureSize(){return Math.max(...Array.from(this.future.values()).map(m=>m.length))}predictedFrames(){for(let m=0;m<this.history.length;++m)if(!this.history[m].allInputsSynced())return this.history.length-m;return 0}shouldStall(){return this.predictedFrames()>this.maxPredictedFrames}tick(){if(l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.shouldStall())return;const m=this.history[this.history.length-1],g=new Map;for(const[y,_]of m.inputs.entries())if(y.isLocalPlayer()){let x=this.pollInput();g.set(y,{input:x,isPrediction:!1}),this.broadcastInput(m.frame+1,x)}else if((0,c.get)(this.future,y).length>0){let x=(0,c.shift)((0,c.get)(this.future,y));l.DEV&&f.assert.equal(m.frame+1,x.frame),g.set(y,{input:x.input,isPrediction:!1})}else g.set(y,{input:_.input.predictNext(),isPrediction:!0});this.state.tick(this.getStateInputs(g)),this.history.push(new h(m.frame+1,(0,c.clone)(this.state.serialize()),g))}getStateInputs(m){let g=new Map;for(const[y,{input:_}]of m.entries())g.set(y,_);return g}start(){setInterval(()=>{let m=1;this.largestFutureSize()>0&&(m=2);for(let g=0;g<m;++g)this.tick()},this.timestep)}}}),"./src/serialization/autoserialize.ts":((u,a,r)=>{r.r(a),r.d(a,{deserialize:()=>l,serialize:()=>p});var c=r("./src/serialization/serialize.ts");function p(f){const h={};for(let d of Object.keys(f))h[d]=c.serialize(f[d]);return h}function l(f,h){for(const[d,v]of Object.entries(f))h[d]=c.deserialize(f[d])}}),"./src/serialization/serialize.ts":((u,a,r)=>{r.r(a),r.d(a,{CUSTOM_TYPES:()=>c,deserialize:()=>f,registerCustomType:()=>p,serialize:()=>l});const c=[];function p(h,d,v,m){c.push({klass:h,typeName:d,serializer:v,deserializer:m})}function l(h){if(typeof h=="number"||typeof h=="string"||typeof h=="boolean"||h===null)return h;if(h===void 0)return{__type:"undefined"};if(Array.isArray(h))return h.map(l);if(typeof h=="object"){for(let v of c)if(h instanceof v.klass)return{__type:v.typeName,data:v.serializer(h)};const d={};for(let v of Object.keys(h))d[v]=l(h[v]);return d}else throw new Error("Failed to serialize unknown type.")}function f(h){if(typeof h=="number"||typeof h=="string"||typeof h=="boolean"||h===null)return h;if(Array.isArray(h))return h.map(f);if(typeof h=="object")if(h.__type){if(h.__type==="undefined")return;for(let d of c)if(h.__type===d.typeName)return d.deserializer(h.data)}else{const d={};for(let v of Object.keys(h))d[v]=f(h[v]);return d}else throw new Error("Failed to deserialize unknown type.")}}),"./src/touchcontrols.ts":((u,a,r)=>{r.r(a),r.d(a,{TouchControl:()=>c,VirtualJoystick:()=>p});class c{}class p extends c{constructor(){super(),this.value={x:0,y:0},this.base=document.createElement("div"),this.base.style.width="1.5in",this.base.style.height="1.5in",this.base.style.backgroundColor="rgba(255, 255, 255, 0.5)",this.base.style.zIndex="3",this.base.style.borderRadius="50%",this.base.style.position="absolute",this.base.style.left="10px",this.base.style.bottom="10px",this.base.style.display="none",this.nub=document.createElement("div"),this.nub.style.width="0.5in",this.nub.style.height="0.5in",this.nub.style.backgroundColor="rgba(255, 255, 255, 1.0)",this.nub.style.zIndex="4",this.nub.style.borderRadius="50%",this.nub.style.pointerEvents="none",this.nub.style.position="absolute",this.nub.style.transform="translate(-50%, -50%)",this.nub.style.display="none",document.body.appendChild(this.base),document.body.appendChild(this.nub),this.base.addEventListener("touchstart",f=>{let h=f.targetTouches[0];this.updateTouch(h)}),this.base.addEventListener("touchmove",f=>{let h=f.targetTouches[0];this.updateTouch(h)}),this.base.addEventListener("touchend",f=>{f.targetTouches[0],this.updateTouch()})}show(){this.base.style.display="inherit",this.nub.style.display="inherit",this.updateTouch()}updateTouch(f){let h=this.base.getBoundingClientRect();if(f){let d={x:2*((f.clientX-h.left)/h.width-.5),y:2*((f.clientY-h.top)/h.height-.5)},v=Math.sqrt(d.x*d.x+d.y*d.y);v>1&&(d.x=d.x/v,d.y=d.y/v),this.value={x:d.x,y:-d.y},this.nub.style.left=`${(d.x/2+.5)*h.width+h.left}px`,this.nub.style.top=`${(d.y/2+.5)*h.height+h.top}px`}else this.nub.style.left=`${.5*h.width+h.left}px`,this.nub.style.top=`${.5*h.height+h.top}px`,this.value={x:0,y:0}}getValue(){return this.value}}}),"./src/types.ts":((u,a,r)=>{r.r(a),r.d(a,{NetplayInput:()=>l,NetplayPlayer:()=>f,NetplayState:()=>p});var c=r("./src/serialization/autoserialize.ts");class p{serialize(){return c.serialize(this)}deserialize(d){c.deserialize(d,this)}}class l{predictNext(){return this}serialize(){return c.serialize(this)}deserialize(d){c.deserialize(d,this)}}class f{constructor(d,v,m){this.id=d,this.isLocal=v,this.isHost=m}isLocalPlayer(){return this.isLocal}isRemotePlayer(){return!this.isLocal}isServer(){return this.isHost}isClient(){return!this.isHost}getID(){return this.id}}}),"./src/ui/gamemenu.ts":((u,a,r)=>{r.r(a),r.d(a,{GameMenu:()=>d});var c=r("../node_modules/lit-html/development/lit-html.js"),p=r("./src/matchmaking/client.ts"),l=r("../node_modules/query-string/index.js"),f=r("../node_modules/qrcode/lib/browser.js"),h=r("../netplayjs-common/typedevent.ts");class d{connectToHost(m){this.updateState({kind:"connecting-to-host"});const g=this.matchmaker.connectPeer(m);g.on("open",()=>{this.onClientStart.emit(g),this.updateState({kind:"game-in-progress"}),g.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})}constructor(){this.state={kind:"connecting-to-server"},this.onClientStart=new h.TypedEvent,this.onHostStart=new h.TypedEvent,this.root=this.createRootElement(),this.gameURL=window.location.href.split("#")[0];const m=l.parse(window.location.hash),g=m.server||this.getLocalStorageServerOverride()||p.DEFAULT_SERVER_URL;this.matchmaker=new p.MatchmakingClient(g),this.matchmaker.onRegistered.once(()=>{if(m.room){const y=m.room;this.connectToHost(y)}else{const y=this.matchmaker.clientID,_=this.getJoinURL(y),x=document.createElement("canvas");f.toCanvas(x,_),this.updateState({kind:"registered",clientID:y,joinURL:_,qrCanvas:x}),this.startHostListening()}}),this.render()}startHostListening(){this.hostListeningHandle=this.matchmaker.onConnection.on(m=>{m.on("open",()=>{this.onHostStart.emit(m),this.updateState({kind:"game-in-progress"}),m.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})})}stopHostListening(){this.hostListeningHandle.dispose()}startMatchmaking(){this.stopHostListening(),this.matchmaker.sendMatchRequest(this.gameURL,2,2),this.updateState({kind:"searching-for-matches"}),this.matchmaker.onHostMatch.once(m=>{this.updateState({kind:"hosting-public-match"}),this.startHostListening()}),this.matchmaker.onJoinMatch.once(m=>{this.connectToHost(m.hostID)})}updateState(m){this.state=m,this.render()}getLocalStorageServerOverride(){try{return window.localStorage.getItem("NETPLAYJS_SERVER_OVERRIDE")}catch{return null}}getJoinURL(m){let g={room:m};return this.matchmaker.serverURL!==p.DEFAULT_SERVER_URL&&(g.server=this.matchmaker.serverURL),`${this.gameURL}#${l.stringify(g)}`}centeredText(m){return c.html`<div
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
          <a target="_blank" style="text-decoration: none; color: black;" href="https://github.com/rameshvarun/netplayjs">NetplayJS v${r("./package.json").version}</a>
        </div>
      `,this.root),this.state.kind==="game-in-progress"?this.root.style.display="none":this.root.style.display="inherit"}createRootElement(){const m=document.createElement("div");return m.style.zIndex="1",m.style.position="absolute",m.style.backgroundColor="white",m.style.padding="10px",m.style.left="50%",m.style.top="50%",m.style.boxShadow="0px 0px 10px black",m.style.transform="translate(-50%, -50%)",m.style.boxSizing="border-box",m.style.borderRadius="5px",m.style.width="960px",m.style.height="400px",m.style.maxWidth="95%",m.style.maxHeight="95%",m.style.fontFamily="sans-serif",document.body.appendChild(m),m}}}),"./src/utils.ts":((u,a,r)=>{r.r(a),r.d(a,{clone:()=>p,createElementFromHTML:()=>f,get:()=>c,shift:()=>l});function c(h,d){let v=h.get(d);if(v!==void 0)return v;throw new Error(`Key ${String(d)} not in Map ${h.toString()}`)}function p(h){return JSON.parse(JSON.stringify(h))}function l(h){let d=h.shift();if(d!==void 0)return d;throw new Error(`Shift returned undefined from Array ${h.toString()}`)}function f(h){const d=document.createElement("div");return d.innerHTML=h,d.firstChild}}),"./src/vec2.ts":((u,a,r)=>{r.r(a),r.d(a,{Vec2:()=>p});var c=r("./src/serialization/serialize.ts");class p{constructor(f=0,h=0){this.x=f,this.y=h}multiplyScalar(f){return new p(this.x*f,this.y*f)}add(f){return new p(this.x+f.x,this.y+f.y)}subtract(f){return new p(this.x-f.x,this.y-f.y)}}c.registerCustomType(p,"netplayjs.Vec2",l=>[l.x,l.y],l=>new p(l[0],l[1]))}),"./src/wrappers/gamewrapper.ts":((u,a,r)=>{r.r(a),r.d(a,{GameWrapper:()=>m});var c=r("./src/defaultinput.ts"),p=r("./src/types.ts"),l=r("../node_modules/loglevel/lib/loglevel.js"),f=r("../node_modules/chai/index.mjs"),h=r("../node_modules/lit-html/development/lit-html.js"),d=r("./src/ui/gamemenu.ts"),v=function(g,y,_,x){function A(w){return w instanceof _?w:new _(function(S){S(w)})}return new(_||(_=Promise))(function(w,S){function R(M){try{b(x.next(M))}catch(P){S(P)}}function T(M){try{b(x.throw(M))}catch(P){S(P)}}function b(M){M.done?w(M.value):A(M.value).then(R,T)}b((x=x.apply(g,y||[])).next())})};class m{isChannelOrdered(y){return y.ordered}isChannelReliable(y){return y.maxPacketLifeTime===null&&y.maxRetransmits===null}checkChannel(y){f.assert.isTrue(this.isChannelOrdered(y),"Data Channel must be ordered."),f.assert.isTrue(this.isChannelReliable(y),"Channel must be reliable.")}constructor(y){if(this.gameClass=y,this.canvas=document.createElement("canvas"),this.canvas.width=y.canvasSize.width,this.canvas.height=y.canvasSize.height,this.canvas.style.backgroundColor="black",this.canvas.style.position="absolute",this.canvas.style.zIndex="0",this.canvas.style.boxShadow="0px 0px 10px black",this.resize(),window.addEventListener("resize",()=>this.resize()),document.body.appendChild(this.canvas),this.stats=document.createElement("div"),this.stats.style.zIndex="1",this.stats.style.position="absolute",this.stats.style.backgroundColor="rgba(0, 0, 0, 0.5)",this.stats.style.color="white",this.stats.style.padding="5px",this.stats.style.display="none",document.body.appendChild(this.stats),this.playerPausedIndicator=(()=>{const _=document.createElement("div");return _.style.zIndex="1",_.style.position="absolute",_.style.backgroundColor="rgba(0, 0, 0, 0.5)",_.style.color="white",_.style.padding="10px",_.style.left="50%",_.style.top="50%",_.style.transform="translate(-50%, -50%)",_.style.boxSizing="border-box",_.style.fontFamily="sans-serif",_.innerHTML=`
      <p align="center" style="margin: 3px">The other player has minimized or hidden their tab.</p>
      <p align="center" style="margin: 3px">The game may run slowly until they return.</p>
      `,_.style.display="none",document.body.appendChild(_),_})(),this.gameClass.touchControls&&window.navigator.userAgent.toLowerCase().includes("mobile"))for(let[_,x]of Object.entries(this.gameClass.touchControls))x.show();this.inputReader=new c.DefaultInputReader(document.body,this.canvas,this.gameClass.pointerLock||!1,this.gameClass.touchControls||{})}calculateLayout(y,_){const x=y.width/_.width,A=y.height/_.height,w=_.width*A>=y.width,S=w?x:A;let R=_.width*S,T=_.height*S,b=0,M=0;return w?M=y.height/2-T/2:b=y.width/2-R/2,{width:R,height:T,left:b,top:M}}resize(){const y=this.calculateLayout({width:window.innerWidth,height:window.innerHeight},this.gameClass.canvasSize);l.debug("Calculating new layout: %o",y),this.canvas.style.width=`${y.width}px`,this.canvas.style.height=`${y.height}px`,this.canvas.style.top=`${y.top}px`,this.canvas.style.left=`${y.left}px`}start(){return v(this,void 0,void 0,function*(){const y=new d.GameMenu;y.onClientStart.once(_=>{const x=[new p.NetplayPlayer(0,!1,!0),new p.NetplayPlayer(1,!0,!1)];this.watchRTCStats(_.peerConnection),this.startClient(x,_),this.startVisibilityWatcher(_)}),y.onHostStart.once(_=>{const x=[new p.NetplayPlayer(0,!0,!0),new p.NetplayPlayer(1,!1,!1)];this.watchRTCStats(_.peerConnection),this.startHost(x,_),this.startVisibilityWatcher(_)})})}startVisibilityWatcher(y){y.send({type:"visibility-state",value:document.visibilityState}),document.addEventListener("visibilitychange",()=>{l.debug(`My visibility state changed to: ${document.visibilityState}.`),y.send({type:"visibility-state",value:document.visibilityState})}),y.on("data",_=>{_.type==="visibility-state"&&(_.value==="hidden"?this.playerPausedIndicator.style.display="inherit":this.playerPausedIndicator.style.display="none")})}renderRTCStats(y){return h.html`
      <details>
        <summary>WebRTC Stats</summary>
        ${[...y.values()].map(_=>h.html`<div style="margin-left: 10px;">
            <details>
              <summary>${_.type}</summary>
              ${Object.entries(_).map(([x,A])=>{if(x!=="type")return h.html`<div style="margin-left: 10px;">${x}: ${_[x]}</div>`})}
            </details>
          </div>`)}
      </details>
    `}watchRTCStats(y){return v(this,void 0,void 0,function*(){const _=yield y.getStats();this.rtcStats=this.renderRTCStats(_),setTimeout(()=>v(this,void 0,void 0,function*(){yield this.watchRTCStats(y)}),1e3)})}}}),"./src/wrappers/localwrapper.ts":((u,a,r)=>{r.r(a),r.d(a,{LocalWrapper:()=>l});var c=r("./src/defaultinput.ts"),p=r("./src/types.ts");class l{getPlayers(h){return h==0?[new p.NetplayPlayer(0,!0,!0),new p.NetplayPlayer(1,!1,!1)]:[new p.NetplayPlayer(0,!1,!0),new p.NetplayPlayer(1,!0,!1)]}constructor(h){this.instances=[],this.gameClass=h,document.body.style.padding="5px";for(let d=0;d<2;++d){const v=document.createElement("canvas");v.width=h.canvasSize.width,v.height=h.canvasSize.height,v.tabIndex=0,v.style.backgroundColor="black",v.style.boxShadow="0px 0px 10px black",v.style.margin="5px",document.body.appendChild(v);const m=new c.DefaultInputReader(v,v,this.gameClass.pointerLock||!1,{}),g=this.getPlayers(d),y=new this.gameClass(v,g);this.instances.push({canvas:v,inputReader:m,game:y,players:g})}}start(){let h=performance.now(),d=v=>{if(v>=h+this.gameClass.timestep){let m=this.instances.map(g=>g.inputReader.getInput());for(let g of this.instances){let y=new Map;g.players.forEach((_,x)=>{y.set(_,m[x])}),g.game.tick(y),g.game.draw(g.canvas)}}requestAnimationFrame(d)};requestAnimationFrame(d)}}}),"./src/wrappers/lockstepwrapper.ts":((u,a,r)=>{r.r(a),r.d(a,{LockstepWrapper:()=>m});var c=r("./src/defaultinput.ts"),p=r("./src/ewmasd.ts"),l=r("./src/netcode/lockstep.ts"),f=r("../node_modules/loglevel/lib/loglevel.js"),h=r("./src/wrappers/gamewrapper.ts"),d=r("../node_modules/chai/index.mjs");const v=100;class m extends h.GameWrapper{constructor(y){super(y),this.pingMeasure=new p.default(.2)}getStateSyncPeriod(){return this.gameClass.deterministic?0:1}startHost(y,_){var x;(0,d.assert)(((x=_.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),f.info("Starting a lockstep host."),this.game=new this.gameClass(this.canvas,y),this.lockstepNetcode=new l.LockstepNetcode(!0,this.game,y,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(A,w)=>{_.send({type:"input",frame:A,input:w.serialize()})},(A,w)=>{_.send({type:"state",frame:A,state:w})}),_.on("data",A=>{if(A.type==="input"){let w=new c.DefaultInput;w.deserialize(A.input),this.lockstepNetcode.onRemoteInput(A.frame,y[1],w)}else A.type=="ping-req"?_.send({type:"ping-resp",sent_time:A.sent_time}):A.type=="ping-resp"&&this.pingMeasure.update(Date.now()-A.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{_.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startClient(y,_){var x;(0,d.assert)(((x=_.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),f.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,y),this.lockstepNetcode=new l.LockstepNetcode(!1,this.game,y,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(A,w)=>{_.send({type:"input",frame:A,input:w.serialize()})}),_.on("data",A=>{if(A.type==="input"){let w=new c.DefaultInput;w.deserialize(A.input),this.lockstepNetcode.onRemoteInput(A.frame,y[0],w)}else A.type==="state"?this.lockstepNetcode.onStateSync(A.frame,A.state):A.type=="ping-req"?_.send({type:"ping-resp",sent_time:A.sent_time}):A.type=="ping-resp"&&this.pingMeasure.update(Date.now()-A.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{_.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.lockstepNetcode.start();let y=_=>{this.game.draw(this.canvas),this.stats.innerHTML=`
      <div>Netcode Algorithm: Lockstep</div>
      <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
      <div>Frame Number: ${this.lockstepNetcode.frame}</div>
      <div>Missed Frames: ${this.lockstepNetcode.missedFrames}</div>

      <div>State Syncs: ${this.lockstepNetcode.stateSyncsSent} sent, ${this.lockstepNetcode.stateSyncsReceived} received</div>
      `,requestAnimationFrame(y)};requestAnimationFrame(y)}}}),"./src/wrappers/rollbackwrapper.ts":((u,a,r)=>{r.r(a),r.d(a,{RollbackWrapper:()=>g});var c=r("./src/defaultinput.ts"),p=r("./src/ewmasd.ts"),l=r("../node_modules/loglevel/lib/loglevel.js"),f=r("./src/wrappers/gamewrapper.ts"),h=r("./src/netcode/rollback.ts"),d=r("../node_modules/chai/index.mjs"),v=r("../node_modules/lit-html/development/lit-html.js");const m=100;class g extends f.GameWrapper{constructor(_){super(_),this.pingMeasure=new p.default(.2)}getInitialInputs(_){let x=new Map;for(let A of _)x.set(A,new c.DefaultInput);return x}startHost(_,x){var A;(0,d.assert)(((A=x.dataChannel)===null||A===void 0?void 0:A.readyState)==="open","DataChannel must be open."),l.info("Starting a lcokstep host."),this.game=new this.gameClass(this.canvas,_),this.rollbackNetcode=new h.RollbackNetcode(!0,this.game,_,this.getInitialInputs(_),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(w,S)=>{x.send({type:"input",frame:w,input:S.serialize()})},(w,S)=>{x.send({type:"state",frame:w,state:S})}),x.on("data",w=>{if(w.type==="input"){let S=new c.DefaultInput;S.deserialize(w.input),this.rollbackNetcode.onRemoteInput(w.frame,_[1],S)}else w.type=="ping-req"?x.send({type:"ping-resp",sent_time:w.sent_time}):w.type=="ping-resp"&&this.pingMeasure.update(Date.now()-w.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startClient(_,x){var A;(0,d.assert)(((A=x.dataChannel)===null||A===void 0?void 0:A.readyState)==="open","DataChannel must be open."),l.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,_),this.rollbackNetcode=new h.RollbackNetcode(!1,this.game,_,this.getInitialInputs(_),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(w,S)=>{x.send({type:"input",frame:w,input:S.serialize()})}),x.on("data",w=>{if(w.type==="input"){let S=new c.DefaultInput;S.deserialize(w.input),this.rollbackNetcode.onRemoteInput(w.frame,_[0],S)}else w.type==="state"?this.rollbackNetcode.onStateSync(w.frame,w.state):w.type=="ping-req"?x.send({type:"ping-resp",sent_time:w.sent_time}):w.type=="ping-resp"&&this.pingMeasure.update(Date.now()-w.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.rollbackNetcode.start();let _=x=>{this.game.draw(this.canvas);const A=v.html`
        <div>Netcode Algorithm: Rollback</div>
        <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
        <div>History Size: ${this.rollbackNetcode.history.length}</div>
        <div>Frame Number: ${this.rollbackNetcode.currentFrame()}</div>
        <div>Largest Future Size: ${this.rollbackNetcode.largestFutureSize()}</div>
        <div>Predicted Frames: ${this.rollbackNetcode.predictedFrames()}</div>
        <div title="If true, then the other player is running slow, so we wait for them.">Stalling: ${this.rollbackNetcode.shouldStall()}</div>
        ${this.rtcStats}`;v.render(A,this.stats),requestAnimationFrame(_)};requestAnimationFrame(_)}}}),"../netplayjs-common/typedevent.ts":((u,a,r)=>{r.r(a),r.d(a,{TypedEvent:()=>c});class c{constructor(){this.listeners=[],this.listenersOncer=[],this.on=l=>(this.listeners.push(l),{dispose:()=>this.off(l)}),this.once=l=>{this.listenersOncer.push(l)},this.off=l=>{var f=this.listeners.indexOf(l);f>-1&&this.listeners.splice(f,1)},this.emit=l=>{if(this.listeners.forEach(f=>f(l)),this.listenersOncer.length>0){const f=this.listenersOncer;this.listenersOncer=[],f.forEach(h=>h(l))}},this.pipe=l=>this.on(f=>l.emit(f))}}}),"../node_modules/type-detect/type-detect.js":(function(u,a,r){(function(c,p){u.exports=p()})(this,(function(){var c=typeof Promise=="function",p=typeof self=="object"?self:r.g,l=typeof Symbol<"u",f=typeof Map<"u",h=typeof Set<"u",d=typeof WeakMap<"u",v=typeof WeakSet<"u",m=typeof DataView<"u",g=l&&typeof Symbol.iterator<"u",y=l&&typeof Symbol.toStringTag<"u",_=h&&typeof Set.prototype.entries=="function",x=f&&typeof Map.prototype.entries=="function",A=_&&Object.getPrototypeOf(new Set().entries()),w=x&&Object.getPrototypeOf(new Map().entries()),S=g&&typeof Array.prototype[Symbol.iterator]=="function",R=S&&Object.getPrototypeOf([][Symbol.iterator]()),T=g&&typeof String.prototype[Symbol.iterator]=="function",b=T&&Object.getPrototypeOf(""[Symbol.iterator]()),M=8,P=-1;function U(O){var C=typeof O;if(C!=="object")return C;if(O===null)return"null";if(O===p)return"global";if(Array.isArray(O)&&(y===!1||!(Symbol.toStringTag in O)))return"Array";if(typeof window=="object"&&window!==null){if(typeof window.location=="object"&&O===window.location)return"Location";if(typeof window.document=="object"&&O===window.document)return"Document";if(typeof window.navigator=="object"){if(typeof window.navigator.mimeTypes=="object"&&O===window.navigator.mimeTypes)return"MimeTypeArray";if(typeof window.navigator.plugins=="object"&&O===window.navigator.plugins)return"PluginArray"}if((typeof window.HTMLElement=="function"||typeof window.HTMLElement=="object")&&O instanceof window.HTMLElement){if(O.tagName==="BLOCKQUOTE")return"HTMLQuoteElement";if(O.tagName==="TD")return"HTMLTableDataCellElement";if(O.tagName==="TH")return"HTMLTableHeaderCellElement"}}var I=y&&O[Symbol.toStringTag];if(typeof I=="string")return I;var B=Object.getPrototypeOf(O);return B===RegExp.prototype?"RegExp":B===Date.prototype?"Date":c&&B===Promise.prototype?"Promise":h&&B===Set.prototype?"Set":f&&B===Map.prototype?"Map":v&&B===WeakSet.prototype?"WeakSet":d&&B===WeakMap.prototype?"WeakMap":m&&B===DataView.prototype?"DataView":f&&B===w?"Map Iterator":h&&B===A?"Set Iterator":S&&B===R?"Array Iterator":T&&B===b?"String Iterator":B===null?"Object":Object.prototype.toString.call(O).slice(M,P)}return U}))}),"?9a07":(()=>{}),"../node_modules/chai/index.mjs":((u,a,r)=>{r.r(a),r.d(a,{Assertion:()=>f,AssertionError:()=>h,assert:()=>y,config:()=>v,core:()=>_,default:()=>x,expect:()=>p,should:()=>g,use:()=>m,util:()=>d,version:()=>l});var c=r("../node_modules/chai/index.js");const p=c.expect,l=c.version,f=c.Assertion,h=c.AssertionError,d=c.util,v=c.config,m=c.use,g=c.should,y=c.assert,_=c.core,x=c}),"../node_modules/eventemitter3/index.mjs":((u,a,r)=>{r.r(a),r.d(a,{EventEmitter:()=>c,default:()=>p});var c=r("../node_modules/eventemitter3/index.js");const p=c}),"../node_modules/lit-html/development/lit-html.js":((u,a,r)=>{r.r(a),r.d(a,{_$LH:()=>G,html:()=>ge,noChange:()=>Ee,nothing:()=>Ae,render:()=>be,svg:()=>Re});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var c,p,l,f;const h=window,d=we=>{h.emitLitDebugLogEvents&&h.dispatchEvent(new CustomEvent("lit-debug",{detail:we}))};let v=0,m;(c=h.litIssuedWarnings)!==null&&c!==void 0||(h.litIssuedWarnings=new Set),m=(we,W)=>{W+=we?` See https://lit.dev/msg/${we} for more information.`:"",h.litIssuedWarnings.has(W)||(console.warn(W),h.litIssuedWarnings.add(W))},m("dev-mode","Lit is in dev mode. Not recommended for production!");const g=!((p=h.ShadyDOM)===null||p===void 0)&&p.inUse&&((l=h.ShadyDOM)===null||l===void 0?void 0:l.noPatch)===!0?h.ShadyDOM.wrap:we=>we,y=h.trustedTypes,_=y?y.createPolicy("lit-html",{createHTML:we=>we}):void 0,x=we=>we,A=(we,W,ve)=>x,w=we=>{if(pe!==A)throw new Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");pe=we},S=()=>{pe=A},R=(we,W,ve)=>pe(we,W,ve),T="$lit$",b=`lit$${String(Math.random()).slice(9)}$`,M="?"+b,P=`<${M}>`,U=document,O=()=>U.createComment(""),C=we=>we===null||typeof we!="object"&&typeof we!="function",I=Array.isArray,B=we=>I(we)||typeof(we==null?void 0:we[Symbol.iterator])=="function",k=`[ 	
\f\r]`,X=`[^ 	
\f\r"'\`<>=]`,oe=`[^\\s"'>=/]`,ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ee=1,he=2,ne=3,ce=/-->/g,z=/>/g,j=new RegExp(`>|${k}(?:(${oe}+)(${k}*=${k}*(?:${X}|("|')|))|$)`,"g"),se=0,ue=1,_e=2,F=3,N=/'/g,E=/"/g,q=/^(?:script|style|textarea|title)$/i,$=1,Y=2,Z=1,te=2,Q=3,L=4,D=5,H=6,ie=7,me=we=>(W,...ve)=>(W.some(Te=>Te===void 0)&&console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`),{_$litType$:we,strings:W,values:ve}),ge=me($),Re=me(Y),Ee=Symbol.for("lit-noChange"),Ae=Symbol.for("lit-nothing"),We=new WeakMap,de=U.createTreeWalker(U,129,null,!1);let pe=A;const Ie=(we,W)=>{const ve=we.length-1,Te=[];let Pe=W===Y?"<svg>":"",He,Ue=ae;for(let Ye=0;Ye<ve;Ye++){const tt=we[Ye];let Tt=-1,Mt,ut=0,wt;for(;ut<tt.length&&(Ue.lastIndex=ut,wt=Ue.exec(tt),wt!==null);)if(ut=Ue.lastIndex,Ue===ae){if(wt[ee]==="!--")Ue=ce;else if(wt[ee]!==void 0)Ue=z;else if(wt[he]!==void 0)q.test(wt[he])&&(He=new RegExp(`</${wt[he]}`,"g")),Ue=j;else if(wt[ne]!==void 0)throw new Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else Ue===j?wt[se]===">"?(Ue=He??ae,Tt=-1):wt[ue]===void 0?Tt=-2:(Tt=Ue.lastIndex-wt[_e].length,Mt=wt[ue],Ue=wt[F]===void 0?j:wt[F]==='"'?E:N):Ue===E||Ue===N?Ue=j:Ue===ce||Ue===z?Ue=ae:(Ue=j,He=void 0);console.assert(Tt===-1||Ue===j||Ue===N||Ue===E,"unexpected parse state B");const vi=Ue===j&&we[Ye+1].startsWith("/>")?" ":"";Pe+=Ue===ae?tt+P:Tt>=0?(Te.push(Mt),tt.slice(0,Tt)+T+tt.slice(Tt)+b+vi):tt+b+(Tt===-2?(Te.push(void 0),Ye):vi)}const st=Pe+(we[ve]||"<?>")+(W===Y?"</svg>":"");if(!Array.isArray(we)||!we.hasOwnProperty("raw")){let Ye="invalid template strings array";throw Ye=`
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
`),new Error(Ye)}return[_!==void 0?_.createHTML(st):st,Te]};class ke{constructor({strings:W,["_$litType$"]:ve},Te){this.parts=[];let Pe,He=0,Ue=0;const st=W.length-1,Ye=this.parts,[tt,Tt]=Ie(W,ve);if(this.el=ke.createElement(tt,Te),de.currentNode=this.el.content,ve===Y){const Mt=this.el.content,ut=Mt.firstChild;ut.remove(),Mt.append(...ut.childNodes)}for(;(Pe=de.nextNode())!==null&&Ye.length<st;){if(Pe.nodeType===1){{const Mt=Pe.localName;if(/^(?:textarea|template)$/i.test(Mt)&&Pe.innerHTML.includes(b)){const ut=`Expressions are not supported inside \`${Mt}\` elements. See https://lit.dev/msg/expression-in-${Mt} for more information.`;if(Mt==="template")throw new Error(ut);m("",ut)}}if(Pe.hasAttributes()){const Mt=[];for(const ut of Pe.getAttributeNames())if(ut.endsWith(T)||ut.startsWith(b)){const wt=Tt[Ue++];if(Mt.push(ut),wt!==void 0){const ur=Pe.getAttribute(wt.toLowerCase()+T).split(b),_i=/([.?@])?(.*)/.exec(wt);Ye.push({type:Z,index:He,name:_i[2],strings:ur,ctor:_i[1]==="."?re:_i[1]==="?"?Me:_i[1]==="@"?Ce:et})}else Ye.push({type:H,index:He})}for(const ut of Mt)Pe.removeAttribute(ut)}if(q.test(Pe.tagName)){const Mt=Pe.textContent.split(b),ut=Mt.length-1;if(ut>0){Pe.textContent=y?y.emptyScript:"";for(let wt=0;wt<ut;wt++)Pe.append(Mt[wt],O()),de.nextNode(),Ye.push({type:te,index:++He});Pe.append(Mt[ut],O())}}}else if(Pe.nodeType===8)if(Pe.data===M)Ye.push({type:te,index:He});else{let ut=-1;for(;(ut=Pe.data.indexOf(b,ut+1))!==-1;)Ye.push({type:ie,index:He}),ut+=b.length-1}He++}d==null||d({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:W})}static createElement(W,ve){const Te=U.createElement("template");return Te.innerHTML=W,Te}}function Se(we,W,ve=we,Te){var Pe,He,Ue,st;if(W===Ee)return W;let Ye=Te!==void 0?(Pe=ve.__directives)===null||Pe===void 0?void 0:Pe[Te]:ve.__directive;const tt=C(W)?void 0:W._$litDirective$;return(Ye==null?void 0:Ye.constructor)!==tt&&((He=Ye==null?void 0:Ye._$notifyDirectiveConnectionChanged)===null||He===void 0||He.call(Ye,!1),tt===void 0?Ye=void 0:(Ye=new tt(we),Ye._$initialize(we,ve,Te)),Te!==void 0?((Ue=(st=ve).__directives)!==null&&Ue!==void 0?Ue:st.__directives=[])[Te]=Ye:ve.__directive=Ye),Ye!==void 0&&(W=Se(we,Ye._$resolve(we,W.values),Ye,Te)),W}class Ve{constructor(W,ve){this._parts=[],this._$disconnectableChildren=void 0,this._$template=W,this._$parent=ve}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(W){var ve;const{el:{content:Te},parts:Pe}=this._$template,He=((ve=W==null?void 0:W.creationScope)!==null&&ve!==void 0?ve:U).importNode(Te,!0);de.currentNode=He;let Ue=de.nextNode(),st=0,Ye=0,tt=Pe[0];for(;tt!==void 0;){if(st===tt.index){let Tt;tt.type===te?Tt=new Xe(Ue,Ue.nextSibling,this,W):tt.type===Z?Tt=new tt.ctor(Ue,tt.name,tt.strings,this,W):tt.type===H&&(Tt=new Fe(Ue,this,W)),this._parts.push(Tt),tt=Pe[++Ye]}st!==(tt==null?void 0:tt.index)&&(Ue=de.nextNode(),st++)}return He}_update(W){let ve=0;for(const Te of this._parts)Te!==void 0&&(d==null||d({kind:"set part",part:Te,value:W[ve],valueIndex:ve,values:W,templateInstance:this}),Te.strings!==void 0?(Te._$setValue(W,Te,ve),ve+=Te.strings.length-2):Te._$setValue(W[ve])),ve++}}class Xe{constructor(W,ve,Te,Pe){var He;this.type=te,this._$committedValue=Ae,this._$disconnectableChildren=void 0,this._$startNode=W,this._$endNode=ve,this._$parent=Te,this.options=Pe,this.__isConnected=(He=Pe==null?void 0:Pe.isConnected)!==null&&He!==void 0?He:!0,this._textSanitizer=void 0}get _$isConnected(){var W,ve;return(ve=(W=this._$parent)===null||W===void 0?void 0:W._$isConnected)!==null&&ve!==void 0?ve:this.__isConnected}get parentNode(){let W=g(this._$startNode).parentNode;const ve=this._$parent;return ve!==void 0&&(W==null?void 0:W.nodeType)===11&&(W=ve.parentNode),W}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(W,ve=this){var Te;if(this.parentNode===null)throw new Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(W=Se(this,W,ve),C(W))W===Ae||W==null||W===""?(this._$committedValue!==Ae&&(d==null||d({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear()),this._$committedValue=Ae):W!==this._$committedValue&&W!==Ee&&this._commitText(W);else if(W._$litType$!==void 0)this._commitTemplateResult(W);else if(W.nodeType!==void 0){if(((Te=this.options)===null||Te===void 0?void 0:Te.host)===W){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",W,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(W)}else B(W)?this._commitIterable(W):this._commitText(W)}_insert(W){return g(g(this._$startNode).parentNode).insertBefore(W,this._$endNode)}_commitNode(W){var ve;if(this._$committedValue!==W){if(this._$clear(),pe!==A){const Te=(ve=this._$startNode.parentNode)===null||ve===void 0?void 0:ve.nodeName;if(Te==="STYLE"||Te==="SCRIPT"){let Pe="Forbidden";throw Te==="STYLE"?Pe="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and make do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.":Pe="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.",new Error(Pe)}}d==null||d({kind:"commit node",start:this._$startNode,parent:this._$parent,value:W,options:this.options}),this._$committedValue=this._insert(W)}}_commitText(W){if(this._$committedValue!==Ae&&C(this._$committedValue)){const ve=g(this._$startNode).nextSibling;this._textSanitizer===void 0&&(this._textSanitizer=R(ve,"data","property")),W=this._textSanitizer(W),d==null||d({kind:"commit text",node:ve,value:W,options:this.options}),ve.data=W}else{const ve=U.createTextNode("");this._commitNode(ve),this._textSanitizer===void 0&&(this._textSanitizer=R(ve,"data","property")),W=this._textSanitizer(W),d==null||d({kind:"commit text",node:ve,value:W,options:this.options}),ve.data=W}this._$committedValue=W}_commitTemplateResult(W){var ve;const{values:Te,["_$litType$"]:Pe}=W,He=typeof Pe=="number"?this._$getTemplate(W):(Pe.el===void 0&&(Pe.el=ke.createElement(Pe.h,this.options)),Pe);if(((ve=this._$committedValue)===null||ve===void 0?void 0:ve._$template)===He)d==null||d({kind:"template updating",template:He,instance:this._$committedValue,parts:this._$committedValue._parts,options:this.options,values:Te}),this._$committedValue._update(Te);else{const Ue=new Ve(He,this),st=Ue._clone(this.options);d==null||d({kind:"template instantiated",template:He,instance:Ue,parts:Ue._parts,options:this.options,fragment:st,values:Te}),Ue._update(Te),d==null||d({kind:"template instantiated and updated",template:He,instance:Ue,parts:Ue._parts,options:this.options,fragment:st,values:Te}),this._commitNode(st),this._$committedValue=Ue}}_$getTemplate(W){let ve=We.get(W.strings);return ve===void 0&&We.set(W.strings,ve=new ke(W)),ve}_commitIterable(W){I(this._$committedValue)||(this._$committedValue=[],this._$clear());const ve=this._$committedValue;let Te=0,Pe;for(const He of W)Te===ve.length?ve.push(Pe=new Xe(this._insert(O()),this._insert(O()),this,this.options)):Pe=ve[Te],Pe._$setValue(He),Te++;Te<ve.length&&(this._$clear(Pe&&g(Pe._$endNode).nextSibling,Te),ve.length=Te)}_$clear(W=g(this._$startNode).nextSibling,ve){var Te;for((Te=this._$notifyConnectionChanged)===null||Te===void 0||Te.call(this,!1,!0,ve);W&&W!==this._$endNode;){const Pe=g(W).nextSibling;g(W).remove(),W=Pe}}setConnected(W){var ve;if(this._$parent===void 0)this.__isConnected=W,(ve=this._$notifyConnectionChanged)===null||ve===void 0||ve.call(this,W);else throw new Error("part.setConnected() may only be called on a RootPart returned from render().")}}class et{constructor(W,ve,Te,Pe,He){this.type=Z,this._$committedValue=Ae,this._$disconnectableChildren=void 0,this.element=W,this.name=ve,this._$parent=Pe,this.options=He,Te.length>2||Te[0]!==""||Te[1]!==""?(this._$committedValue=new Array(Te.length-1).fill(new String),this.strings=Te):this._$committedValue=Ae,this._sanitizer=void 0}get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}_$setValue(W,ve=this,Te,Pe){const He=this.strings;let Ue=!1;if(He===void 0)W=Se(this,W,ve,0),Ue=!C(W)||W!==this._$committedValue&&W!==Ee,Ue&&(this._$committedValue=W);else{const st=W;W=He[0];let Ye,tt;for(Ye=0;Ye<He.length-1;Ye++)tt=Se(this,st[Te+Ye],ve,Ye),tt===Ee&&(tt=this._$committedValue[Ye]),Ue||(Ue=!C(tt)||tt!==this._$committedValue[Ye]),tt===Ae?W=Ae:W!==Ae&&(W+=(tt??"")+He[Ye+1]),this._$committedValue[Ye]=tt}Ue&&!Pe&&this._commitValue(W)}_commitValue(W){W===Ae?g(this.element).removeAttribute(this.name):(this._sanitizer===void 0&&(this._sanitizer=pe(this.element,this.name,"attribute")),W=this._sanitizer(W??""),d==null||d({kind:"commit attribute",element:this.element,name:this.name,value:W,options:this.options}),g(this.element).setAttribute(this.name,W??""))}}class re extends et{constructor(){super(...arguments),this.type=Q}_commitValue(W){this._sanitizer===void 0&&(this._sanitizer=pe(this.element,this.name,"property")),W=this._sanitizer(W),d==null||d({kind:"commit property",element:this.element,name:this.name,value:W,options:this.options}),this.element[this.name]=W===Ae?void 0:W}}const Ne=y?y.emptyScript:"";class Me extends et{constructor(){super(...arguments),this.type=L}_commitValue(W){d==null||d({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(W&&W!==Ae),options:this.options}),W&&W!==Ae?g(this.element).setAttribute(this.name,Ne):g(this.element).removeAttribute(this.name)}}class Ce extends et{constructor(W,ve,Te,Pe,He){if(super(W,ve,Te,Pe,He),this.type=D,this.strings!==void 0)throw new Error(`A \`<${W.localName}>\` has a \`@${ve}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(W,ve=this){var Te;if(W=(Te=Se(this,W,ve,0))!==null&&Te!==void 0?Te:Ae,W===Ee)return;const Pe=this._$committedValue,He=W===Ae&&Pe!==Ae||W.capture!==Pe.capture||W.once!==Pe.once||W.passive!==Pe.passive,Ue=W!==Ae&&(Pe===Ae||He);d==null||d({kind:"commit event listener",element:this.element,name:this.name,value:W,options:this.options,removeListener:He,addListener:Ue,oldListener:Pe}),He&&this.element.removeEventListener(this.name,this,Pe),Ue&&this.element.addEventListener(this.name,this,W),this._$committedValue=W}handleEvent(W){var ve,Te;typeof this._$committedValue=="function"?this._$committedValue.call((Te=(ve=this.options)===null||ve===void 0?void 0:ve.host)!==null&&Te!==void 0?Te:this.element,W):this._$committedValue.handleEvent(W)}}class Fe{constructor(W,ve,Te){this.element=W,this.type=H,this._$disconnectableChildren=void 0,this._$parent=ve,this.options=Te}get _$isConnected(){return this._$parent._$isConnected}_$setValue(W){d==null||d({kind:"commit to element binding",element:this.element,value:W,options:this.options}),Se(this,W)}}const G={_boundAttributeSuffix:T,_marker:b,_markerMatch:M,_HTML_RESULT:$,_getTemplateHtml:Ie,_TemplateInstance:Ve,_isIterable:B,_resolveDirective:Se,_ChildPart:Xe,_AttributePart:et,_BooleanAttributePart:Me,_EventPart:Ce,_PropertyPart:re,_ElementPart:Fe},J=h.litHtmlPolyfillSupportDevMode;J==null||J(ke,Xe),((f=h.litHtmlVersions)!==null&&f!==void 0?f:h.litHtmlVersions=[]).push("2.7.0"),h.litHtmlVersions.length>1&&m("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.");const be=(we,W,ve)=>{var Te,Pe;if(W==null)throw new TypeError(`The container to render into may not be ${W}`);const He=v++,Ue=(Te=ve==null?void 0:ve.renderBefore)!==null&&Te!==void 0?Te:W;let st=Ue._$litPart$;if(d==null||d({kind:"begin render",id:He,value:we,container:W,options:ve,part:st}),st===void 0){const Ye=(Pe=ve==null?void 0:ve.renderBefore)!==null&&Pe!==void 0?Pe:null;Ue._$litPart$=st=new Xe(W.insertBefore(O(),Ye),Ye,void 0,ve??{})}return st._$setValue(we),d==null||d({kind:"end render",id:He,value:we,container:W,options:ve,part:st}),st};be.setSanitizer=w,be.createSanitizer=R,be._testOnlyClearSanitizerFactoryDoNotCallOrElse=S}),"./package.json":(u=>{u.exports=JSON.parse(`{"name":"netplayjs","version":"0.4.0","main":"dist/netplay.js","types":"./dist/types/index.d.ts","description":"A framework for making P2P multiplayer games in Javascript.","repository":{"type":"git","url":"https://github.com/rameshvarun/netplayjs.git"},"keywords":["multiplayer","webrtc","typescript","p2p","javascript","rtc"],"homepage":"https://rameshvarun.github.io/netplayjs/","dependencies":{"@types/msgpack-lite":"^0.1.8","@vramesh/netplayjs-common":"^0.0.1","chai":"^4.3.0","eventemitter3":"^5.0.0","lit-html":"^2.7.0","loglevel":"^1.7.1","msgpack-lite":"^0.1.26","qrcode":"^1.5.1","query-string":"^6.14.0","react":"^18.2.0","react-dom":"^18.2.0","type-fest":"^0.8.1"},"scripts":{"build":"rm -rf dist/ && npm run typegen && webpack --env production && webpack --env development","build:watch":"watch 'npm run build' src/","format":"prettier --write src/**/*.ts src/*.ts","typecheck":"tsc --noEmit","check-format":"prettier-check src/**/*.ts","test":"jest","typegen":"tsc --declaration --emitDeclarationOnly","prepublish":"cp ../README.md . && cp -r ../media ."},"license":"ISC","devDependencies":{"@types/chai":"^4.2.15","@types/jest":"^26.0.20","jest":"^26.6.3","madge":"^4.0.2","prettier":"^2.2.1","prettier-check":"^2.0.0","ts-jest":"^26.5.1","ts-loader":"^9.4.2","typescript":"^4.5.5","watch":"^1.0.2","webpack":"^5.77.0","webpack-cli":"^5.0.1","webpack-merge":"^5.8.0"}}`)})},i={};function s(u){var a=i[u];if(a!==void 0)return a.exports;var r=i[u]={exports:{}};return t[u].call(r.exports,r,r.exports,s),r.exports}s.n=u=>{var a=u&&u.__esModule?()=>u.default:()=>u;return s.d(a,{a}),a},s.d=(u,a)=>{for(var r in a)s.o(a,r)&&!s.o(u,r)&&Object.defineProperty(u,r,{enumerable:!0,get:a[r]})},s.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})(),s.o=(u,a)=>Object.prototype.hasOwnProperty.call(u,a),s.r=u=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(u,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(u,"__esModule",{value:!0})};var o={};return(()=>{/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/s.r(o),s.d(o,{DefaultInput:()=>a.DefaultInput,DefaultInputReader:()=>a.DefaultInputReader,Game:()=>l.Game,GameWrapper:()=>r.GameWrapper,LocalWrapper:()=>h.LocalWrapper,LockstepWrapper:()=>c.LockstepWrapper,NetplayInput:()=>u.NetplayInput,NetplayPlayer:()=>u.NetplayPlayer,NetplayState:()=>u.NetplayState,RollbackWrapper:()=>p.RollbackWrapper,TouchControl:()=>f.TouchControl,Vec2:()=>d.Vec2,VirtualJoystick:()=>f.VirtualJoystick});var u=s("./src/types.ts"),a=s("./src/defaultinput.ts"),r=s("./src/wrappers/gamewrapper.ts"),c=s("./src/wrappers/lockstepwrapper.ts"),p=s("./src/wrappers/rollbackwrapper.ts"),l=s("./src/game.ts"),f=s("./src/touchcontrols.ts"),h=s("./src/wrappers/localwrapper.ts"),d=s("./src/vec2.ts")})(),o})())})(Ol)),Ol.exports}var Er=iS();const sS="wss://netplayjs.varunramesh.net/";class rS{constructor(e,t,i=eS()){Ge(this,"wrapper");Ge(this,"socket");Ge(this,"peer");Ge(this,"channel");Ge(this,"credentialAbort",new AbortController);Ge(this,"credentialTimer");Ge(this,"remote","");Ge(this,"self","");Ge(this,"isHost",!0);Ge(this,"candidates",[]);Ge(this,"listeners",[]);Ge(this,"timers",[]);Ge(this,"libraryListeners",[]);Ge(this,"timer");Ge(this,"closed",!1);Ge(this,"lastPacket",0);Ge(this,"lastPing",0);Ge(this,"update",{status:"offline",invite:"",message:"",localId:0,ping:0});Ge(this,"simulation");Ge(this,"confirmed");this.input=e,this.changed=t,this.ice=i}publish(e){Object.assign(this.update,e),this.changed({...this.update})}async connect(e="",t=""){this.isHost=!e,this.publish({status:"connecting",message:"Connecting to the signaling service…",localId:this.isHost?0:1});try{const i=this.ice.credentialsUrl?await tS(this.ice.credentialsUrl,t,this.credentialAbort.signal):void 0;if(this.closed)return;i&&(this.credentialTimer=setTimeout(()=>this.fail("Relay credentials expired. Return to the lobby and reconnect to continue."),Math.max(0,i.expiresAt-Date.now())));const s=this.socket=new WebSocket(sS);this.timer=setTimeout(()=>this.fail("The signaling service did not answer. Solo racing is available; retry or configure VITE_SIGNALING_URL."),15e3),s.onerror=()=>this.fail("Cannot reach the signaling service. Try again or play solo racing."),s.onclose=()=>{!this.closed&&this.update.status!=="connected"&&this.fail("The signaling service closed the connection.")},s.onmessage=async o=>{try{const u=JSON.parse(o.data);if(u.kind==="registration-success"){if(clearTimeout(this.timer),this.self=u.clientID,typeof this.self!="string")throw new Error("Invalid signaling registration");const a=(i==null?void 0:i.iceServers)??Ep(Array.isArray(u.iceServers)?u.iceServers:[]);if(this.ice.policy==="relay"&&!Tp(a))throw new Error("Relay-only mode requires configured TURN credentials.");if(e){if(!/^[a-f0-9-]{36}$/i.test(e))throw new Error("Invalid invite room");this.remote=e,this.createPeer(a,!0),this.publish({status:"joining",message:"Establishing the peer connection…"}),await this.offer()}else{const r=new URL(location.href);r.hash=`room=${this.self}`,this.publish({status:"hosting",invite:r.href,message:"Share this invite with your opponent."}),this.createPeer(a,!1)}}else if(u.kind==="peer-message"){if(this.remote&&u.sourceID!==this.remote)return;if(!this.remote){if(u.type!=="offer"||!this.isHost)return;this.remote=u.sourceID,this.publish({status:"joining",message:"A player is joining…"})}await this.signal(u.type,u.payload)}else if(u.kind==="send-message-failure"||u.kind==="server-error")throw new Error(u.reason??"The invite is no longer available.")}catch(u){this.fail(u instanceof Error?u.message:"Connection setup failed.")}}}catch(i){this.closed||this.fail(i instanceof Error&&i.name!=="AbortError"&&i.name!=="TimeoutError"?i.message:"Relay connection setup was cancelled or timed out.")}}createPeer(e,t){const i=this.peer=new RTCPeerConnection({iceServers:e,iceTransportPolicy:this.ice.policy});i.onicecandidate=s=>{s.candidate&&this.sendSignal("candidate",s.candidate.toJSON())},i.ondatachannel=s=>this.attach(s.channel),i.onconnectionstatechange=()=>{i.connectionState==="connected"&&this.inspectRoute(),i.connectionState==="failed"&&this.fail("Peer-to-peer connection failed. Some networks require a TURN relay; rehost or use solo racing."),(i.connectionState==="disconnected"||i.connectionState==="closed")&&(this.closed||this.fail("The other player disconnected. The online round has ended; no winner was awarded."))},t&&this.attach(i.createDataChannel("diggity",{ordered:!0})),t&&(this.timer=setTimeout(()=>this.fail("Peer connection timed out. Check the invite, firewall, or TURN configuration."),45e3))}async offer(){const e=this.peer;await e.setLocalDescription(await e.createOffer()),this.sendSignal("offer",e.localDescription)}sendSignal(e,t){var i;((i=this.socket)==null?void 0:i.readyState)===WebSocket.OPEN&&this.remote&&this.socket.send(JSON.stringify({kind:"send-message",destinationID:this.remote,type:e,payload:t}))}async signal(e,t){const i=this.peer;if(i)if(e==="offer"){this.timer=setTimeout(()=>this.fail("The joining peer did not complete the connection."),45e3),await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[],await i.setLocalDescription(await i.createAnswer()),this.sendSignal("answer",i.localDescription)}else if(e==="answer"){await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[]}else e==="candidate"&&(i.remoteDescription?await i.addIceCandidate(t):this.candidates.push(t))}async inspectRoute(){try{if(this.peer){const e=nS(await this.peer.getStats());this.closed||this.publish({route:e})}}catch{}}attach(e){this.channel=e,e.onopen=()=>{this.inspectRoute(),clearTimeout(this.timer),this.lastPacket=performance.now(),this.beginRollback(),this.publish({status:"connected",message:"P2P connected. Both players must ready up."})},e.onclose=()=>{this.closed||this.fail("The peer connection closed. Return to the lobby to rehost.")},e.onerror=()=>this.fail("The peer data channel failed."),e.onmessage=t=>{try{if(typeof t.data!="string"||t.data.length>15e5)throw new Error("Invalid network packet");const i=JSON.parse(t.data);if(this.lastPacket=performance.now(),i.type==="ping"){this.send({type:"pong",time:i.time});return}if(i.type==="pong"){this.publish({ping:Math.max(0,Math.round(performance.now()-Number(i.time)))});return}for(const s of this.listeners)s(i)}catch{this.fail("Invalid peer data. The session was ended safely.")}}}send(e){var t;((t=this.channel)==null?void 0:t.readyState)==="open"&&this.channel.send(JSON.stringify(e))}beginRollback(){const e=this;class t extends Er.Game{constructor(u,a){super();Ge(this,"sim",new Zl);e.simulation=this.sim}tick(u){var r;const a=[Ki(),Ki()];for(const[c,p]of u)a[c.getID()]=a0((r=p.touchControls)==null?void 0:r.diggity);this.sim.step(a)}serialize(){return this.sim.snapshot()}deserialize(u){this.sim.restore(u)}draw(){}}Ge(t,"timestep",1e3/60),Ge(t,"canvasSize",{width:1280,height:720}),Ge(t,"deterministic",!0);class i extends Er.RollbackWrapper{startGameLoop(){this.rollbackNetcode.start()}}this.trackLibraryLifecycle(()=>{const s=this.wrapper=new i(t);s.canvas.hidden=!0,s.canvas.style.display="none",s.stats.remove(),s.playerPausedIndicator.remove(),s.inputReader.getInput=()=>{const r=new Er.DefaultInput;return r.touchControls={diggity:this.input()},r};const o=[new Er.NetplayPlayer(0,this.isHost,!0),new Er.NetplayPlayer(1,!this.isHost,!1)],u={dataChannel:this.channel,peerConnection:this.peer,on:(r,c)=>{this.listeners.push(c)},send:r=>this.send(r)};this.isHost?s.startHost(o,u):s.startClient(o,u);const a=s.rollbackNetcode;if(this.isHost&&a){const r=a.broadcastState;a.broadcastState=(c,p)=>{this.confirmed=p,c%6===0&&(r==null||r(c,p))}}else if(a){const r=a.onStateSync.bind(a);a.onStateSync=(c,p)=>{this.confirmed=p,r(c,p)}}})}trackLibraryLifecycle(e){const t=globalThis.setInterval,i=[window,document.body],s=i.map(o=>o.addEventListener);globalThis.setInterval=((...o)=>{const u=t(...o);return this.timers.push(u),u}),i.forEach((o,u)=>{o.addEventListener=((a,r,c)=>{r&&this.libraryListeners.push({target:o,type:a,callback:r,options:c}),s[u].call(o,a,r,c)})});try{e()}finally{globalThis.setInterval=t,i.forEach((o,u)=>o.addEventListener=s[u])}}advance(e){if(this.update.status==="connected"){if(performance.now()-this.lastPacket>2e4){this.fail("The other peer stopped responding. The match was ended without a result.");return}performance.now()-this.lastPing>1e3&&(this.lastPing=performance.now(),this.send({type:"ping",time:performance.now()}))}}fail(e){this.closed||(this.publish({status:"failed",message:e}),this.dispose(!1))}dispose(e=!0){var t,i,s,o,u,a;this.closed=!0,this.credentialAbort.abort(),clearTimeout(this.credentialTimer),clearTimeout(this.timer);for(const r of this.timers)clearInterval(r);this.timers=[];for(const r of this.libraryListeners)r.target.removeEventListener(r.type,r.callback,r.options);this.libraryListeners=[],(t=this.channel)==null||t.close(),(i=this.peer)==null||i.close(),(s=this.socket)==null||s.close(),this.listeners=[],(o=this.wrapper)==null||o.canvas.remove(),(u=this.wrapper)==null||u.stats.remove(),(a=this.wrapper)==null||a.playerPausedIndicator.remove(),e&&this.publish({status:"closed",message:"Disconnected."})}}const oS={class:"turn-access",role:"status","aria-live":"polite"},aS=Qf({__name:"TurnAccess",setup(n,{expose:e}){const t=tn(),i=tn(!1);let s,o,u,a;function r(){return window.turnstile?Promise.resolve():s||(s=new Promise((f,h)=>{const d=document.createElement("script");d.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",d.async=!0,d.defer=!0,d.onload=()=>f(),d.onerror=()=>{d.remove(),s=void 0,h(new Error("Connection verification could not load. Please try again."))},document.head.appendChild(d)}),s)}function c(){clearTimeout(a),o&&window.turnstile&&window.turnstile.remove(o),o=void 0,i.value=!1}function p(){u==null||u(new Error("Connection verification cancelled.")),u=void 0,c()}async function l(){p(),i.value=!0;const f=new Promise((h,d)=>{u=d});try{if(await Promise.race([f,r(),new Promise((d,v)=>{a=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),15e3)})]),clearTimeout(a),await Wf(),!window.turnstile||!t.value)throw new Error("Connection verification is unavailable.");const h=void 0;if(!h)throw new Error("Online connection verification has not been configured.");return await Promise.race([f,new Promise((d,v)=>{a=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),12e4),o=window.turnstile.render(t.value,{sitekey:h,action:"royale-turn",theme:"dark",callback:d,"error-callback":()=>v(new Error("Connection verification failed. Please try again.")),"expired-callback":()=>v(new Error("Connection verification expired. Please try again."))})})])}finally{u=void 0,c()}}return nu(p),e({verify:l,cancel:p}),(f,h)=>bm((ft(),dt("div",oS,[h[0]||(h[0]=De("p",null,"CHECKING YOUR ONLINE CONNECTION…",-1)),De("div",{ref_key:"container",ref:t},null,512),De("button",{class:"secondary",onClick:p},"CANCEL")],512)),[[Lg,i.value]])}}),lS=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},cS=lS(aS,[["__scopeId","data-v-95de6459"]]),uS={class:"masthead"},hS=["aria-pressed"],fS={class:"mast-stat"},dS={class:"layout"},pS={class:"viewport","aria-label":"3D race view"},mS={key:0,class:"view-meta"},gS={key:1,class:"view-caption"},vS={class:"view-layout"},_S={key:2,class:"hud"},yS={class:"readout"},xS={class:"readout"},bS={class:"readout"},MS={class:"readout speed"},SS={key:3,class:"recovery-status",role:"status"},wS={key:4,class:"countdown"},ES={key:5,class:"touch-controls"},TS={key:6,class:"finish"},AS={class:"view-label"},CS={key:0},PS={key:1},RS=["disabled"],DS=["disabled"],IS={key:7,class:"error",role:"alert"},LS={class:"garage"},NS={class:"garage-head"},US={class:"number","aria-hidden":"true"},OS={class:"tabs","aria-label":"Garage sections"},FS=["aria-pressed"],BS=["aria-pressed"],zS={key:0,class:"settings"},kS={class:"field"},VS={class:"choices"},HS=["aria-pressed","disabled"],GS=["aria-pressed","disabled"],WS={class:"field"},jS={class:"choices"},XS=["aria-pressed","disabled"],$S=["aria-pressed","disabled"],YS={class:"field"},qS={class:"course-list"},KS=["aria-pressed","disabled","onClick"],JS={viewBox:"0 0 108 76","aria-hidden":"true"},ZS=["points"],QS={key:0,class:"selection-dot","aria-label":"Selected"},e1={key:1,class:"settings topping-settings"},t1={class:"unlock"},n1={class:"course-list"},i1=["aria-pressed","disabled","onClick"],s1={key:0},r1={key:0,class:"selection-dot","aria-label":"Selected"},o1={class:"garage-actions"},a1={key:0,class:"network",role:"status"},l1={key:1,class:"invite"},c1=["value"],u1=["disabled"],h1={class:"live"},f1=["aria-label"],d1=["points"],p1=["cx","cy","fill"],m1={key:0},g1=Qf({__name:"App",setup(n){const e=tn(),t=tn(),i=tn(0),s=tn(!1),o=tn(0),u=tn(!1),a=tn(!1),r=tn("solo"),c=tn("setup"),p=new URLSearchParams(location.hash.slice(1)).get("room")??"";p&&(r.value="friend");const l=tn(0);try{l.value=Math.max(0,Number.parseInt(localStorage.getItem("diggity-wins")??"0",10)||0);const de=Number.parseInt(localStorage.getItem("diggity-topping")??"0",10);$i[de]&&l.value>=$i[de].wins&&(o.value=de)}catch{}const f=de=>de*3.25/Mn+54,h=de=>de*3.9/Mn+38,d=ou.map(de=>de.map(pe=>[f(pe.x),h(pe.z)].join(",")).join(" ")),v=tn({status:"offline",invite:"",message:"",localId:0,ping:0}),m=tn(!1);let g;const y=tn(""),_=tn("Copy invite"),x=new Set,A=new Map;let w=!1,S,R,T;const b=new Zl,M=cm(b.snapshot());let P=0,U=0,O=0,C=0,I=-1,B="";const k=dn(()=>v.value.status==="connected"?v.value.localId:0),X=dn(()=>M.value.course),oe=dn(()=>Ui[X.value]),ae=dn(()=>M.value.phase!=="lobby"),ee=dn(()=>["connecting","hosting","joining","connected"].includes(v.value.status)),he=dn(()=>r.value==="friend"&&(!!p||v.value.localId===1)),ne=dn(()=>!he.value&&!u.value),ce=dn(()=>M.value.cars[k.value]),z=dn(()=>M.value.cars[1-k.value]),j=dn(()=>s0(Math.hypot(ce.value.vx,ce.value.vz)).toFixed(1)),se=dn(()=>Math.min(Go,Math.max(1,Math.floor(ce.value.progress/Rt)+1))),ue=dn(()=>{const de=M.value.phase==="countdown"?0:M.value.courseTime/60;return Math.floor(de/60)+":"+(de%60).toFixed(2).padStart(5,"0")}),_e=dn(()=>$i.find(de=>de.wins>l.value)),F=dn(()=>r.value==="solo"?"Start race":v.value.status==="connected"?u.value?"Unready":"Ready to race":ee.value?"Waiting for opponent":he.value?"Join race":"Create invite"),N=de=>x.has(de)||Array.from(A.values()).includes(de);function E(){const de=w||N("boost");return w=!1,{...Ki(),throttle:Number(N("up"))-Number(N("down")),steer:Number(N("right"))-Number(N("left")),brake:N("brake"),boost:de,ready:u.value,rematch:a.value,rear:s.value,course:i.value,topping:o.value}}function q(de){if(!(l.value<$i[de].wins||u.value)){o.value=de;try{localStorage.setItem("diggity-topping",String(de))}catch{}}}function $(){l.value++;try{localStorage.setItem("diggity-wins",String(l.value))}catch{}}function Y(de){var ke;const pe=U?Math.min((de-U)/1e3,.15):Bt;for(U=de,O+=pe;O>=Bt;)T?T.step([E()]):R!=null&&R.simulation||b.step([{...E(),ready:!1}]),O-=Bt;R==null||R.advance(pe),M.value=((R==null?void 0:R.simulation)??T??b).snapshot();const Ie=R?R.confirmed:M.value;g==null||g.update(M.value,R||T?Ie:void 0,k.value),(Ie==null?void 0:Ie.phase)==="lobby"&&(a.value=!1),((Ie==null?void 0:Ie.phase)==="countdown"||(Ie==null?void 0:Ie.phase)==="race")&&(u.value=!1),(Ie==null?void 0:Ie.phase)==="finished"&&Ie.resultFrame>I&&(I=Ie.resultFrame,B="",Ie.winner===k.value&&($(),B=((ke=$i.find(Se=>Se.wins===l.value))==null?void 0:ke.name)??""));try{S==null||S.draw(M.value,k.value,de,v.value.status==="connected")}catch(Se){y.value=Se instanceof Error?Se.message:"The 3D renderer stopped.",S==null||S.dispose(),S=void 0}P=requestAnimationFrame(Y)}const Z={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"brake",ShiftLeft:"boost"};function te(de){!Z[de.code]||!ae.value||de.target instanceof HTMLButtonElement&&de.code==="Space"||(de.preventDefault(),de.code==="ShiftLeft"&&!de.repeat&&(w=!0),x.add(Z[de.code]))}function Q(de){x.delete(Z[de.code])}function L(){x.clear(),A.clear(),w=!1}function D(de,pe){de.currentTarget.setPointerCapture(de.pointerId),pe==="boost"&&(w=!0),A.set(de.pointerId,pe)}function H(de){A.delete(de.pointerId)}nd(()=>{if(e.value)try{S=new QM(e.value)}catch{y.value="WebGL is unavailable. Enable hardware acceleration to race."}window.addEventListener("keydown",te),window.addEventListener("keyup",Q),window.addEventListener("blur",L),P=requestAnimationFrame(Y)}),nu(()=>{cancelAnimationFrame(P),window.removeEventListener("keydown",te),window.removeEventListener("keyup",Q),window.removeEventListener("blur",L),C++,R==null||R.dispose(),S==null||S.dispose(),g==null||g.dispose()});function ie(){try{g??(g=new u0),g.resume(),g.mute(m.value)}catch{}}function me(){m.value=!m.value,ie()}async function ge(){if(!S)return;if(ie(),r.value==="solo"){I=-1,g==null||g.reset(),B="",T=new Zl(!0),u.value=!0;return}if(v.value.status==="connected"){u.value=!u.value;return}if(ee.value)return;I=-1,B="",_.value="Copy invite",g==null||g.reset();const de=++C;v.value={status:"connecting",invite:"",message:"Preparing online connection…",localId:p?1:0,ping:0};try{if(de!==C)return;R=new rS(E,ke=>{de===C&&(v.value=ke,ke.status==="failed"&&(R=void 0,u.value=!1,L()))}),await R.connect(p,"")}catch(Ie){if(de!==C)return;v.value={...v.value,status:"failed",message:Ie instanceof Error?Ie.message:"Online setup failed."}}}function Re(){var de;C++,(de=t.value)==null||de.cancel(),R==null||R.dispose(),R=void 0,T=void 0,u.value=!1,a.value=!1,L(),v.value={status:"offline",invite:"",message:"",localId:0,ping:0}}function Ee(){L(),R?a.value=!0:(T=void 0,u.value=!1)}function Ae(){i.value=(i.value+1)%Ui.length,Ee()}async function We(){try{await navigator.clipboard.writeText(v.value.invite),_.value="Copied"}catch{_.value="Select and copy link"}}return(de,pe)=>{var Ie,ke;return ft(),dt("main",{class:Vr({racing:ae.value})},[De("header",uS,[pe[14]||(pe[14]=De("a",{class:"brand",href:"./","aria-label":"Diggity home"},[De("span",{class:"brand-symbol","aria-hidden":"true"},"◒"),Gn(" DIGGITY"),De("span",{class:"brand-period"},".")],-1)),pe[15]||(pe[15]=De("span",{class:"mast-label"},"COUNTERTOP RACING",-1)),De("button",{class:"secondary sound-toggle","aria-pressed":m.value,onClick:me},ct(m.value?"Sound off":"Sound on"),9,hS),De("span",fS,[pe[13]||(pe[13]=De("span",{"aria-hidden":"true"},"✦",-1)),Gn(" "+ct(l.value)+" "+ct(l.value===1?"win":"wins"),1)])]),De("div",dS,[De("section",pS,[De("div",{ref_key:"surface",ref:e,class:"surface"},null,512),pe[24]||(pe[24]=De("div",{class:"view-shade"},null,-1)),ae.value?Zt("",!0):(ft(),dt("div",mS,[...pe[16]||(pe[16]=[De("span",{class:"view-label"},[De("i"),Gn(" GARAGE PREVIEW")],-1),De("h1",null,[Gn("Hot dog."),De("br"),Gn("Hot laps"),De("span",null,".")],-1)])])),ae.value?Zt("",!0):(ft(),dt("div",gS,[De("span",null,[De("b",null,ct(oe.value.name),1),De("small",null,ct(oe.value.surface),1)]),De("span",vS,[Gn(ct(hn(Go))+" LAPS ",1),pe[17]||(pe[17]=De("span",null,"·",-1)),pe[18]||(pe[18]=Gn(" 1V1",-1))])])),ae.value?(ft(),dt("div",_S,[De("div",yS,[pe[19]||(pe[19]=De("span",null,"LAP",-1)),De("b",null,[Gn(ct(se.value),1),De("small",null," / "+ct(hn(Go)),1)])]),De("div",xS,[pe[20]||(pe[20]=De("span",null,"POSITION",-1)),De("b",null,ct(ce.value.progress>=z.value.progress?"1st":"2nd"),1)]),De("div",bS,[pe[21]||(pe[21]=De("span",null,"TIME",-1)),De("b",null,ct(ue.value),1)]),De("div",{class:Vr(["readout boost",{engaged:ce.value.boostTicks>0}])},[pe[22]||(pe[22]=De("span",null,"BOOST",-1)),De("b",null,ct(ce.value.boostTicks>0?"Active":ce.value.boostCooldown>0?"Cooling":"Ready"),1)],2),De("div",MS,[pe[23]||(pe[23]=De("span",null,"KM/H",-1)),De("b",null,ct(j.value),1)])])):Zt("",!0),M.value.phase==="race"&&ce.value.fallTicks?(ft(),dt("div",SS,"Recovering…")):Zt("",!0),M.value.phase==="countdown"?(ft(),dt("div",wS,ct(Math.max(1,Math.ceil((180-M.value.courseTime)/60))),1)):Zt("",!0),M.value.phase==="race"?(ft(),dt("div",ES,[De("div",null,[De("button",{"aria-label":"Steer left",onPointerdown:pe[0]||(pe[0]=Se=>D(Se,"left")),onPointerup:H,onPointercancel:H,onLostpointercapture:H},"◀",32),De("button",{"aria-label":"Steer right",onPointerdown:pe[1]||(pe[1]=Se=>D(Se,"right")),onPointerup:H,onPointercancel:H,onLostpointercapture:H},"▶",32)]),De("div",null,[De("button",{onPointerdown:pe[2]||(pe[2]=Se=>D(Se,"down")),onPointerup:H,onPointercancel:H,onLostpointercapture:H},"Reverse",32),De("button",{onPointerdown:pe[3]||(pe[3]=Se=>D(Se,"brake")),onPointerup:H,onPointercancel:H,onLostpointercapture:H},"Brake",32),De("button",{onPointerdown:pe[4]||(pe[4]=Se=>D(Se,"boost")),onPointerup:H,onPointercancel:H,onLostpointercapture:H},"Boost",32),De("button",{onPointerdown:pe[5]||(pe[5]=Se=>D(Se,"up")),onPointerup:H,onPointercancel:H,onLostpointercapture:H},"Gas",32)])])):Zt("",!0),M.value.phase==="finished"?(ft(),dt("div",TS,[De("span",AS,"FINISH · "+ct(oe.value.name),1),De("h2",null,ct(M.value.winner===k.value?"You win!":"Second place"),1),M.value.winner===k.value&&hn(B)?(ft(),dt("p",CS,"Unlocked "+ct(hn(B))+".",1)):(ft(),dt("p",PS,"Race time "+ct(ue.value),1)),he.value?Zt("",!0):(ft(),dt("button",{key:2,class:"primary",disabled:!!hn(R)&&((Ie=hn(R).confirmed)==null?void 0:Ie.phase)!=="finished",onClick:Ae},"Next course",8,RS)),De("button",{class:"secondary",disabled:!!hn(R)&&((ke=hn(R).confirmed)==null?void 0:ke.phase)!=="finished",onClick:Ee},"Back to garage",8,DS)])):Zt("",!0),y.value?(ft(),dt("div",IS,ct(y.value),1)):Zt("",!0)]),De("aside",LS,[De("div",NS,[De("div",null,[pe[25]||(pe[25]=De("span",{class:"eyebrow"},"DIGGITY MOTOR CLUB",-1)),De("h2",null,ct(M.value.phase==="finished"?"Race results":ae.value?"Race live":"The garage"),1)]),De("span",US,"№"+ct(k.value+1),1)]),ae.value?(ft(),dt(on,{key:1},[De("div",h1,[(ft(),dt("svg",{viewBox:"0 0 108 76",role:"img","aria-label":oe.value.name+" course map"},[De("polygon",{points:hn(d)[X.value]},null,8,d1),(ft(!0),dt(on,null,Ya(M.value.cars,(Se,Ve)=>(ft(),dt("circle",{key:Ve,cx:f(Se.x),cy:h(Se.z),r:"3.5",fill:Ve===k.value?"#ffba38":"#e5604e"},null,8,p1))),128))],8,f1)),De("h3",null,ct(oe.value.name),1),De("p",null,ct(oe.value.description),1),hn(R)?(ft(),dt("p",m1,ct(v.value.ping)+" ms · "+ct(v.value.route==="relay"?"Relay":"Peer connection"),1)):Zt("",!0)]),De("button",{class:"secondary garage-exit",onClick:Re},ct(hn(R)?"Disconnect":"Quit race"),1)],64)):(ft(),dt(on,{key:0},[De("div",OS,[De("button",{"aria-pressed":c.value==="setup",onClick:pe[6]||(pe[6]=Se=>c.value="setup")},"Race setup",8,FS),De("button",{"aria-pressed":c.value==="toppings",onClick:pe[7]||(pe[7]=Se=>c.value="toppings")},"Toppings",8,BS)]),c.value==="setup"?(ft(),dt("div",zS,[De("div",kS,[pe[26]||(pe[26]=De("span",{class:"field-label"},"OPPONENT",-1)),De("div",VS,[De("button",{"aria-pressed":r.value==="solo",disabled:ee.value,onClick:pe[8]||(pe[8]=Se=>r.value="solo")},"Bot race",8,HS),De("button",{"aria-pressed":r.value==="friend",disabled:ee.value,onClick:pe[9]||(pe[9]=Se=>r.value="friend")},"Online 1v1",8,GS)])]),De("div",WS,[pe[27]||(pe[27]=De("span",{class:"field-label"},"DRIVETRAIN",-1)),De("div",jS,[De("button",{"aria-pressed":!s.value,disabled:u.value,onClick:pe[10]||(pe[10]=Se=>s.value=!1)},"Front-wheel",8,XS),De("button",{"aria-pressed":s.value,disabled:u.value,onClick:pe[11]||(pe[11]=Se=>s.value=!0)},"Rear-wheel",8,$S)])]),De("div",YS,[pe[28]||(pe[28]=De("span",{class:"field-label"},"COURSE",-1)),De("div",qS,[(ft(!0),dt(on,null,Ya(hn(Ui),(Se,Ve)=>(ft(),dt("button",{key:Se.name,"aria-pressed":X.value===Ve,disabled:!ne.value,onClick:Xe=>i.value=Ve},[(ft(),dt("svg",JS,[De("polygon",{points:hn(d)[Ve]},null,8,ZS)])),De("span",null,[Gn(ct(Se.name),1),De("small",null,ct(Se.surface),1)]),X.value===Ve?(ft(),dt("span",QS)):Zt("",!0)],8,KS))),128))])])])):(ft(),dt("div",e1,[De("p",t1,ct(_e.value?"Win "+(_e.value.wins-l.value)+" more "+(_e.value.wins-l.value===1?"race":"races")+" to unlock "+_e.value.name+".":"All toppings unlocked."),1),De("div",n1,[(ft(!0),dt(on,null,Ya(hn($i),(Se,Ve)=>(ft(),dt("button",{key:Se.name,"aria-pressed":o.value===Ve,disabled:l.value<Se.wins||u.value,onClick:Xe=>q(Ve)},[De("span",{class:"swatch",style:xa({background:"#"+Se.color.toString(16).padStart(6,"0")})},null,4),De("span",null,[Gn(ct(Se.name),1),l.value<Se.wins?(ft(),dt("small",s1,ct(Se.wins)+" "+ct(Se.wins===1?"win":"wins")+" to unlock",1)):Zt("",!0)]),o.value===Ve?(ft(),dt("span",r1)):Zt("",!0)],8,i1))),128))])])),De("div",o1,[Zn(cS,{ref_key:"turn",ref:t},null,512),r.value==="friend"&&v.value.message?(ft(),dt("div",a1,ct(v.value.message),1)):Zt("",!0),r.value==="friend"&&v.value.invite&&["hosting","joining"].includes(v.value.status)?(ft(),dt("div",l1,[De("input",{value:v.value.invite,readonly:"","aria-label":"Race invite link",onFocus:pe[12]||(pe[12]=Se=>Se.target.select())},null,40,c1),De("button",{class:"secondary",onClick:We},ct(_.value),1)])):Zt("",!0),De("button",{class:"primary",disabled:!!y.value||ee.value&&v.value.status!=="connected",onClick:ge},ct(F.value),9,u1),ee.value?(ft(),dt("button",{key:2,class:"secondary",onClick:Re},"Disconnect")):Zt("",!0)])],64))])]),pe[29]||(pe[29]=gg("<footer><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> <span>or arrow keys</span> Drive</span><span><kbd>Space</kbd> Brake</span><span><kbd>Left Shift</kbd> Boost</span></footer>",1))],2)}}});Qg(g1).mount("#app");
